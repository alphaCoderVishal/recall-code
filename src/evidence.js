import { casesFor } from "./briefs.js";

// Increment when the published examples, hidden suite or grading rules change.
export const suiteVersion = 2;
export const orderedGroups = (id) =>
  ["rc-198", "rc-201", "rc-208"].includes(id);
export const results = [
  "unchecked",
  "custom",
  "examples",
  "accepted",
  "incorrect",
  "hidden",
  "error",
  "unavailable",
];
const publicResults = ["examples", "incorrect", "error"];
const hiddenResults = ["accepted", "hidden", "error"];

export function originalCases(id, cases) {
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
function sameDraft(r, check) {
  return (
    check &&
    check.id === r.id &&
    check.language === r.language &&
    check.draft === r.draft &&
    !!r.draft.trim()
  );
}

function evidence(r) {
  const e = r.evidence;
  if (e !== undefined) {
    if (
      !sameDraft(r, e) ||
      (e.suite !== suiteVersion && !(e.suite === 1 && !orderedGroups(r.id))) ||
      (e.examples !== undefined && !publicResults.includes(e.examples)) ||
      (e.hidden !== undefined && !hiddenResults.includes(e.hidden))
    )
      return;
    return e;
  }
  if (orderedGroups(r.id)) return;
  // Rounds opened before versioned evidence used a single check and verdict.
  if (r.verdict === "hidden") return { examples: "examples", hidden: "hidden" };
  if (sameDraft(r, r.sampleCheck))
    return {
      examples: "examples",
      hidden: r.sampleCheck.hidden === true ? "accepted" : undefined,
    };
}

export function resultOf(run, submitting) {
  if (submitting) {
    if (run.state === "Accepted") return "accepted";
    if (run.state === "Execution error") return "error";
    return run.hiddenChecked ? "hidden" : "incorrect";
  }
  if (run.sampleCheck) return "examples";
  if (!run.original) return "custom";
  return run.results.some((t) => t.state === "Error") ? "error" : "incorrect";
}

// Store one snapshot only in this tab. Custom runs and outages are not grades.
export function recordEvidence(r, run, submitting = false) {
  const previous = evidence(r);
  const last = run ? resultOf(run, submitting) : "unavailable";
  const hiddenChecked = submitting && run?.hiddenChecked;
  r.evidence = {
    id: r.id,
    language: r.language,
    draft: r.draft,
    suite: suiteVersion,
    examples: hiddenChecked
      ? "examples"
      : publicResults.includes(last)
        ? last
        : previous?.examples,
    hidden: hiddenChecked ? last : previous?.hidden,
    last,
  };
  delete r.sampleCheck;
  delete r.verdict;
}

export function clearEvidence(r) {
  delete r.evidence;
  delete r.sampleCheck;
  delete r.verdict;
}

export function verdictFor(r) {
  const check = evidence(r);
  if (check)
    return (
      check.hidden ??
      check.examples ??
      (["custom", "unavailable"].includes(check.last)
        ? check.last
        : "unchecked")
    );
  return r.evidence === undefined && results.includes(r.verdict)
    ? r.verdict
    : "unchecked";
}

export function creditFor(r) {
  if (r.hint || r.timeout) return;
  const check = evidence(r);
  if (check?.hidden)
    return check.hidden === "accepted" ? "accepted" : undefined;
  if (check?.examples === "examples" && originalCases(r.id, r.cases))
    return "verified";
}

export function checkStatus(r) {
  const verdict = verdictFor(r);
  const labels = {
    accepted: "Accepted on hidden cases",
    hidden: "Hidden check failed. Revise your code and submit again.",
    error: "Execution error",
    incorrect: "Wrong answer",
    examples: creditFor(r)
      ? "Verified on samples"
      : "Examples passed · Practice only",
    custom: "Practice only. Run both original examples to verify.",
    unavailable: "Runner unavailable. Retry when connected.",
  };
  const status = labels[verdict] ?? "";
  return status && r.hint ? status + " · Assisted" : status;
}

// All progress consumers use the same interpretation, including old backups
// where the outcome is the only available evidence.
export function independentSolve(a) {
  if (!a || a.hint) return false;
  const verdict = a.verdict ?? a.mockReport?.verdict;
  if (a.outcome === "accepted")
    return verdict === undefined || verdict === "accepted";
  return (
    a.outcome === "verified" &&
    (verdict === undefined || verdict === "examples" || verdict === "accepted")
  );
}
