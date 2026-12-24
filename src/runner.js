import { matchesOutput } from "./grading.js";
import { casesFor } from "./briefs.js";
export { casesFor };
export const languages = ["Java", "Python", "C++"];
const flavors = {
  Java: /^openjdk-jdk-(\d+)/,
  Python: /^cpython-3\.(\d+)\./,
  "C++": /^gcc-(\d+)/,
};
const api = "https://wandbox.org/api/";
export const starters = {
  Java: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        // Read input and print the result\n    }\n}",
  Python:
    "import sys\n\ndef solve(data):\n    # Return the result\n    pass\n\nprint(solve(sys.stdin.read()))",
  "C++":
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Read input and print the result\n    return 0;\n}",
};
export function compilerFor(list, language) {
  const re = flavors[language];
  const supported = list.filter(
    (c) => c.language === language && re.test(c.name),
  );
  const compiler = supported.sort(
    (a, b) => Number(b.name.match(re)[1]) - Number(a.name.match(re)[1]),
  )[0];
  if (!compiler)
    throw Error(
      "The compiler is unavailable. Try another language or retry later.",
    );
  return compiler.name;
}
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
    originalCases(r.id, r.cases)
  );
}
export function verdict(result, expected, id, input) {
  const output = String(result.program_output ?? "");
  const ok = String(result.status) === "0" && !result.signal;
  const details = [result.compiler_error, result.program_error, result.signal]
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
    const result = verdict(response, expected, id, input);
    results.push(result);
    if (result.state === "Error" && response.compiler_error) break;
  }
  const sampleCheck =
    originalCases(id, cases) &&
    results.length === cases.length &&
    results.every((result) => result.state === "Passed")
      ? { id, language, draft }
      : null;
  return { compiler, results, sampleCheck };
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
 <p class="small muted">Run sends your code and test inputs to Wandbox for execution. Keep private data out. Pass both original examples without hints for sample verification. Custom runs count as practice only.</p><p class="small" id="check-status" aria-live="polite">${sampleVerified(r) ? "Verified on samples" : ""}</p>
 <div class="split"><button data-action="run">Run on Wandbox</button><button class="primary" data-action="finish">Finish round</button></div>
 <div id="run-output" aria-live="polite"></div></section>`;
}
export function resultsText({ compiler, results }) {
  return [
    compiler,
    ...results.map(({ state, details, output, expected }, i) =>
      [
        `Case ${i + 1} · ${state}`,
        state === "Failed" ? "Expected " + expected : "",
        output ? "Output " + output : "",
        details,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  ].join("\n\n");
}
