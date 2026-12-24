import { codeDiscussion } from "./mock-views.js";
import { matchesOutput } from "./grading.js";
import { casesFor } from "./briefs.js";
export { casesFor };
import { languages, compilerFor } from "./compilers.js";
export { languages, compilerFor };
const api = "https://wandbox.org/api/";
function originalCases(id, cases) {
  if (!/^rc-\d{3}$/.test(id)) return false;
  const originals = casesFor(id);
  return (
    originals.length === cases.length &&
    originals.every(
      ({ input, expected }, i) =>
        expected !== "" &&
        expected === cases[i].expected &&
        input === cases[i].input,
    )
  );
}
export function sampleVerified(r) {
  const check = r.sampleCheck;
  return (
    !!check &&
    !r.hint &&
    !r.timeout &&
    !!r.draft.trim() &&
    check.id === r.id &&
    check.language === r.language &&
    check.draft === r.draft &&
    (check.hidden === true || originalCases(r.id, r.cases))
  );
}
export function verdict(result, expected, id, input, language) {
  const output = String(result.program_output ?? "");
  const ok = String(result.status) === "0" && !result.signal;
  const metrics = String(result.program_error ?? "").match(
    /^RC_METRICS (\d{1,16}) (\d{1,12})$/m,
  );
  const timing = metrics
    ? "Solve " +
      (Number(metrics[1]) / 1e6).toFixed(3) +
      " ms · " +
      (Number(metrics[2]) / 1024).toFixed(1) +
      " MiB " +
      (language === "Java" ? "JVM heap in use" : "peak process RSS") +
      " (starter estimate)"
    : "";
  const details = [
    result.compiler_error,
    metrics
      ? result.program_error.replace(metrics[0], "").trim()
      : result.program_error,
    result.signal,
    timing,
  ]
    .filter(Boolean)
    .join("\n");
  const state = !ok
    ? "Error"
    : expected === ""
      ? "Ran"
      : matchesOutput(id, input, output, expected)
        ? "Passed"
        : "Failed";
  return {
    state,
    output: output.slice(0, 4000),
    details: details.slice(0, 2000),
    expected,
  };
}
export async function runCases(
  { id, language, draft, cases },
  signal,
  request = fetch,
) {
  if (
    !languages.includes(language) ||
    !draft.trim() ||
    draft.length > 50000 ||
    !cases.length ||
    cases.length > 5
  )
    throw Error("Enter a program and one to five test cases.");
  async function send(path, options) {
    const res = await request(api + path, {
      ...options,
      signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!res.ok)
      throw Error("Wandbox is unavailable (" + res.status + "). Retry later.");
    return res.json();
  }
  cases = cases.map(({ input, expected }) => ({ input, expected }));
  const compiler = compilerFor(await send("list.json"), language);
  const results = [];
  for (const { input, expected } of cases) {
    const response = await send("compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        compiler,
        code: draft,
        stdin: input,
        save: false,
      }),
    });
    const result = verdict(response, expected, id, input, language);
    results.push(result);
    if (result.state === "Error" && response.compiler_error) break;
  }
  const original = originalCases(id, cases);
  const sampleCheck =
    original &&
    results.length === cases.length &&
    results.every((result) => result.state === "Passed")
      ? { id, language, draft }
      : null;
  return { compiler, results, sampleCheck, original };
}
export function restoreTools(r, saved) {
  r.casesOpen = saved.casesOpen === true;
  r.language = languages.includes(saved.language) ? saved.language : "Java";
  r.cases =
    Array.isArray(saved.cases) &&
    saved.cases.length >= 1 &&
    saved.cases.length <= 5 &&
    saved.cases.every(
      (c) =>
        c &&
        typeof c.input === "string" &&
        typeof c.expected === "string" &&
        c.input.length <= 4000 &&
        c.expected.length <= 4000,
    )
      ? saved.cases
      : casesFor(r.id);
  if (saved.sampleCheck) r.sampleCheck = saved.sampleCheck;
  r.mock = saved.mock === true;
  r.reasoning =
    typeof saved.reasoning === "string" ? saved.reasoning.slice(0, 1800) : "";
  r.turns =
    Array.isArray(saved.turns) &&
    saved.turns.length <= 3 &&
    saved.turns.every(
      (t) =>
        t &&
        ["key", "question", "answer", "feedback"].every(
          (k) => typeof t[k] === "string" && t[k].length <= 2000,
        ),
    )
      ? saved.turns
      : [];
  r.deviceFeedback =
    typeof saved.deviceFeedback === "string"
      ? saved.deviceFeedback.slice(0, 2500)
      : "";
  return r;
}
export function editorPanel(r, esc) {
  return `<section class="sheet workbench"><div class="split"><h2>Code editor</h2><select aria-label="Language" id="language">${languages.map((l) => `<option ${l === r.language ? "selected" : ""}>${l}</option>`).join("")}</select></div>
 <div class="actions editor-tools"><button data-action="focus-editor" aria-pressed="false">Expand editor</button><button data-action="wrap-code" aria-pressed="true">Wrap lines</button><label>Font size <select id="editor-font">${[14, 16, 18, 20, 22].map((n) => "<option>" + n + "</option>").join("")}</select></label></div>
 <div id="editor"></div>
 <div class="split editor-actions"><button data-action="template">Insert starter</button><small>${r.language === "Java" ? "Use class Main with a main method." : "Read stdin and print to stdout."}</small></div>
 <details class="cases" ${r.casesOpen ? "open" : ""}><summary>Test cases (${r.cases.length})</summary>
 <p class="small muted">Read standard input and print only the requested output. Checks follow the question’s ordering rules. Decimal answers allow a tolerance of 1e-6 (absolute or relative). Leave expected output blank to inspect stdout.</p>
 ${r.cases
   .map(
     (
       { input, expected },
       i,
     ) => `<div class="test-case"><div class="split"><strong>Case ${i + 1}</strong>${r.cases.length > 1 ? `<button class="quiet" data-action="remove-case" data-value="${i}">Remove</button>` : ""}</div>
 <div class="form-grid"><label>Input ${i + 1}<textarea data-case="${i}" data-field="input" maxlength="4000">${esc(input)}</textarea></label><label>Expected output ${i + 1}<textarea data-case="${i}" data-field="expected" maxlength="4000">${esc(expected)}</textarea></label></div></div>`,
   )
   .join("")}
 ${r.cases.length < 5 ? '<button data-action="add-case">Add test case</button>' : ""} <button data-action="restore-cases">Restore original examples</button></details>
 <p class="small muted">Run sends code and inputs to Wandbox. Submit checks the original examples and sends code through RecallCode to Wandbox for two hidden cases. Submitted code is saved in this browser. Keep private data out. Use a starter for time and memory estimates.</p><p class="small" id="check-status" aria-live="polite">${sampleVerified(r) ? (r.sampleCheck.hidden ? "Accepted on hidden cases" : "Verified on samples") : ""}</p>
 <div class="split"><button data-action="run" title="Ctrl or Command + Enter">Run on Wandbox</button><button class="primary" data-action="submit-code" title="Ctrl or Command + Shift + Enter">Submit solution</button><button data-action="finish">Finish round</button></div>
 <p class="small muted">Ctrl/⌘ + Enter runs tests. Add Shift to submit.</p><div id="run-output" aria-live="polite"></div>${r.mock ? `<div id="code-discussion">${codeDiscussion(r, esc)}</div>` : ""}</section>`;
}
function difference(expected, output) {
  if (!output.trim())
    return "Expected " + expected + "\nNo output. Print the answer to stdout.";
  const a = output.trimEnd().split(/\s+/),
    b = expected.trimEnd().split(/\s+/);
  const index = b.findIndex((value, i) => a[i] !== value);
  const hint =
    a.length !== b.length
      ? "Expected " + b.length + " values, received " + a.length + "."
      : index < 0
        ? "Check row breaks and whitespace."
        : "First difference at value " +
          (index + 1) +
          ". Expected " +
          b[index] +
          ", received " +
          a[index] +
          ".";
  return "Expected " + expected + "\n" + hint;
}
export function resultsText({ compiler, results }) {
  return [
    compiler,
    ...results.map(({ state, details, output, expected }, i) =>
      [
        `Case ${i + 1} · ${state}`,
        state === "Failed" ? difference(expected, output) : "",
        output ? "Output " + output : "",
        details,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  ].join("\n\n");
}
