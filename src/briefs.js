import arrays from "./catalog/arrays-briefs.js";
import structures from "./catalog/structures-briefs.js";
import graph from "./catalog/graph-dp-briefs.js";

const briefs = { ...arrays, ...structures, ...graph };

export function briefFor(q) {
  const brief = q.brief ?? briefs[q.number];
  if (!brief) throw Error(`Missing interview brief for ${q.id}`);
  return { ...brief, task: q.context };
}

// Immutable examples in the problem statement and editable copies in the runner.
export function casesFor(id) {
  return (briefs[Number(id.slice(3))]?.examples ?? [["", ""]]).map(
    ([input, expected]) => ({ input, expected }),
  );
}

export function promptFor(q) {
  const { task, input, output, limits, examples, why } = briefFor(q);
  return [
    task,
    "Input (one line per item unless specified)",
    ...input,
    "Output",
    output,
    "Constraints",
    limits,
    ...examples.flatMap(([stdin, stdout], i) => [
      `Example ${i + 1}`,
      "Input",
      stdin,
      "Output",
      stdout,
      ...(i ? (q.secondExplanation ? [q.secondExplanation] : []) : [why]),
    ]),
  ].join("\n");
}

export function renderPattern(q, esc) {
  if (!q.pattern) return "";
  return `<section class="pattern-note"><strong>Pattern · ${esc(q.pattern)}</strong><p><b>How to recognize it</b> · ${esc(q.clue)}</p></section>`;
}

export function renderBrief(q, esc, showExamples = true, expand = false) {
  const { task, input, output, limits, examples, why } = briefFor(q);
  const example = ([stdin, stdout]) => `<div class="sample-io">
    <div><span>Input</span><samp>${stdin === "" ? "<em>Empty line</em>" : esc(stdin)}</samp></div>
    <div><span>Output</span><samp>${stdout === "" ? "<em>Empty line</em>" : esc(stdout)}</samp></div>
  </div>`;
  return `<section class="interview-brief">
    <p class="brief-task">${esc(task)}</p>
    <h3>Input format</h3>
    ${input.length === 1 ? `<p>${esc(input[0])}</p>` : `<p class="line-order">Read these fields in order, one per line unless specified.</p><ol>${input.map((field) => `<li>${esc(field)}</li>`).join("")}</ol>`}
    <h3>Expected output</h3><p>${esc(output)}</p>

    ${
      showExamples
        ? `<h3>Example 1</h3>${example(examples[0])}
    <p class="sample-reason"><strong>Explanation</strong> · ${esc(why)}</p>
    <details ${expand ? "open" : ""}><summary>Example 2</summary>${example(examples[1])}<p class="sample-reason"><strong>Explanation</strong> · ${esc(q.secondExplanation || "")}</p></details>`
        : ""
    }
    <h3>Constraints</h3><p>${esc(limits)}</p>
  </section>`;
}
