import { cases } from "./design-cases.js";

const number = (value) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 2 });

export function estimates(id, values = {}) {
  const [, traffic, interval, peak, records, bytes] = cases[id].load;
  const multiplier = values.surge === "double" ? 2 : 1;
  const copies = values.copies === "one" ? 1 : 3;
  return {
    rps: (traffic / interval) * peak * multiplier,
    gb: (records * bytes * 30 * copies) / 1e9,
    copies,
    multiplier,
  };
}
export function estimateCheck(value, expected) {
  if (!value?.trim()) return "No estimate entered.";
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(value.trim()) || Number(value) <= 0)
    return "Use a positive number without separators.";
  const ratio = Number(value) / expected;
  return Math.abs(ratio - 1) <= 0.0500000001
    ? "Within 5% of the estimate."
    : ratio < 1
      ? "Too low."
      : "Too high.";
}

export function diagramReview(graph) {
  const nodes = graph?.nodes.filter((n) => n.kind !== "note") || [];
  if (!nodes.length)
    return "Draw a request path in the architecture diagram, then check the flow again.";
  const seen = new Set(
    nodes.filter((n) => n.kind === "client").map((n) => n.id),
  );
  if (!seen.size)
    return "Add a client to identify the entry point for a request.";
  const ids = new Set(nodes.map((n) => n.id));
  const outgoing = new Map(nodes.map((n) => [n.id, []]));
  for (const edge of graph.edges)
    if (ids.has(edge.to)) outgoing.get(edge.from)?.push(edge.to);
  for (const id of seen) for (const to of outgoing.get(id)) seen.add(to);
  const count = nodes.length - seen.size;
  if (count)
    return (
      count +
      " component" +
      (count === 1 ? " is" : "s are") +
      " unreachable from a client. Check arrow directions or explain the independent path."
    );
  if (!nodes.some((n) => n.kind === "service"))
    return "Where is the service that validates requests and enforces ownership?";
  if (!nodes.some((n) => ["database", "queue"].includes(n.kind)))
    return "Where is state retained if a service restarts? Mark a store or queue, or justify a stateless path.";
  return "All components are reachable from a client. Trace the first timeout and show where a retry could repeat work. Reachability alone cannot establish correctness.";
}

export function contractReview(s, v) {
  const endpoint = v.endpoint?.trim() || "";
  const method = s.api.split(" ")[0];
  const parts = /^([A-Z]+)\s+\/\S+$/i.exec(endpoint);
  const api = !parts
    ? "Write an HTTP method and resource path."
    : parts[1].toUpperCase() !== method
      ? "Your method differs from the example. Defend its retry and caching semantics."
      : "The method matches the example. Explain how your path identifies the resource.";
  const response =
    /\b[2]\d\d\b/.test(v.response) && /\b[45]\d\d\b/.test(v.response)
      ? "You included success and error codes. Check the retry contract."
      : "Add a success code and a failure code with their meanings.";
  const model = !v.key?.trim()
    ? "Identify the fields that make each record unique."
    : !v.index?.trim()
      ? "Give the ordered lookup fields or explain why the key is enough."
      : "Trace the lookup using the leading index fields. Explain the write cost of this index.";
  return { api, response, model };
}

export function mountDesignLab(form) {
  const root = form.querySelector("#design-lab");
  const id = form.dataset.id;
  const s = cases[id];
  if (!s || !root) return;
  const [unit, total, interval, peak, writes, size] = s.load;
  const input = (key, label, decimal = false) =>
    `<label>${label}<input data-field="${key}" maxlength="${decimal ? 18 : 400}" ${decimal ? 'inputmode="decimal"' : ""}></label>`;
  root.innerHTML = `<div class="eyebrow kicker">SYSTEM DESIGN PRACTICE</div><h2>Test your assumptions</h2>
 <p class="muted small">Optional drills save with this exercise. Use your conclusions in the three answers below.</p>
 <details><summary>Estimate traffic and storage</summary>
 <p>${number(total)} ${unit}. Use a peak factor of ${peak}×. Store ${number(writes)} new records per day at ${number(size)} bytes each for 30 days. Ignore indexes and compression.</p>
 <div class="lab-fields">
 <label>Traffic scenario<select data-field="surge"><option value="base">Base traffic</option><option value="double">Double peak only</option></select></label>
 <label>Storage copies<select data-field="copies"><option value="three">3 total copies</option><option value="one">1 total copy</option></select></label>
 ${input("rps", "Peak requests per second", true)}${input("gb", "Storage in GB (decimal)", true)}</div>
 <button type="button" data-review="capacity">Check estimates</button><div class="lab-response" aria-live="polite"></div></details>
 <details><summary>Design the API and database</summary>
 <p>${s.operation}</p>
 ${input("endpoint", "Method and path")}${input("payload", "Request fields and retry behavior")}${input("response", "Response codes and meanings")}
 <p>${s.lookup}</p>${input("key", "Record and primary key")}${input("index", "Index fields in order and lookup plan")}
 <button type="button" data-review="contract">Compare contract</button><div class="lab-response" aria-live="polite"></div></details>
 <details><summary>Defend a trade-off</summary><p>${s.event}</p>
 <label>Decision<select data-field="choice"><option value="">Choose an approach</option>${s.choices.map(([label], i) => `<option value="${i}">${label}</option>`).join("")}</select></label>
 ${input("reason", "What do you gain and what could fail?")}${input("signal", "Which metric and threshold would change your decision?")}
 <button type="button" data-review="choice">Challenge my decision</button><div class="lab-response" aria-live="polite"></div></details>
 <details><summary>Trace the architecture</summary><p>Follow arrows from clients to services and storage. Notes are excluded.</p>
 <button type="button" data-review="graph">Check diagram flow</button><div class="lab-response" aria-live="polite"></div></details>`;
  const values = JSON.parse(form.dataset.lab) || {};
  for (const el of root.querySelectorAll("[data-field]")) {
    const key = el.dataset.field;
    if (Object.hasOwn(values, key)) el.value = values[key];
  }
  root.addEventListener("input", (e) => {
    const field = e.target.dataset.field;
    if (!field) return;
    values[field] = e.target.value;
    form.dataset.lab = JSON.stringify(values);
    e.target
      .closest("details")
      .querySelector(".lab-response")
      .replaceChildren();
  });
  root.addEventListener("click", (e) => {
    const review = e.target.dataset.review;
    if (!review) return;
    const target = e.target.nextElementSibling;
    target.replaceChildren();
    function line(label, content) {
      const p = document.createElement("p"),
        title = document.createElement("strong");
      title.textContent = label;
      p.append(title, " · ", content);
      target.append(p);
    }
    if (review === "capacity") {
      const { rps, gb, multiplier, copies } = estimates(id, values);
      line(
        estimateCheck(values.rps, rps),
        `${number(total)} ÷ ${number(interval)} seconds × ${peak * multiplier} = ${number(rps)} requests/s`,
      );
      line(
        estimateCheck(values.gb, gb),
        `${number(writes)} × ${size} bytes × 30 days × ${copies} ÷ 1,000,000,000 = ${number(gb)} GB`,
      );
    } else if (review === "contract") {
      const feedback = contractReview(s, values);
      line(
        "API",
        feedback.api +
          " " +
          (values.payload?.trim()
            ? feedback.response
            : "Add request fields and retry behavior. " + feedback.response),
      );
      line("Example contract", s.api);
      line("Storage", feedback.model);
      line("Example schema", s.db);
      line(
        "Self-review",
        "These checks look at format and coverage. Compare the behavior yourself.",
      );
    } else if (review === "choice") {
      const decision = s.choices[values.choice];
      if (!decision)
        return line("Decision", "Select an approach to explore its cost.");
      line(decision[0], decision[1]);
      if (!values.reason?.trim())
        line(
          "Justification",
          "Explain the user impact and one downside you accept.",
        );
      if (!/\d/.test(values.signal || ""))
        line(
          "Measurement",
          "Add a concrete limit, including units and a time window.",
        );
      line(
        "Alternative",
        "What would make you switch to “" +
          s.choices[1 - Number(values.choice)][0] +
          "”?",
      );
    } else
      line("Request path", diagramReview(JSON.parse(form.dataset.diagram)));
  });
}
