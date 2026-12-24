import { casesFor, runCases, resultsText } from "./runner.js";
export async function submit(round, signal, progress, request = fetch) {
  const { id, draft: code, language } = round;
  progress("Checking both original examples…", "wandbox");
  const visible = await runCases(
    { ...round, cases: casesFor(id) },
    signal,
    request,
  );
  const passed = visible.results.filter((r) => r.state === "Passed").length;
  const report = resultsText(visible);
  if (!visible.sampleCheck)
    return {
      state: visible.results.some((r) => r.state === "Error")
        ? "Execution error"
        : "Wrong answer",
      summary: passed + "/2 examples passed. Hidden checks skipped.",
      report,
    };
  progress("Examples passed. Checking hidden cases…", "judge");
  const response = await request("/api/judge", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, language, code }),
    signal,
    credentials: "omit",
  });
  if (!response.ok) throw Error("Hidden checks unavailable. Please retry.");
  const { passed: count, total, state } = await response.json();
  if (
    total !== 2 ||
    !Number.isInteger(count) ||
    count < 0 ||
    count > total ||
    !["Accepted", "Execution error", "Wrong answer"].includes(state) ||
    (state === "Accepted") !== (count === total)
  )
    throw Error("Invalid judge response.");
  const summary = `2/2 examples · ${count}/${total} hidden cases passed`;
  return {
    state,
    summary,
    report:
      report +
      "\n\n" +
      summary +
      (state === "Accepted"
        ? ""
        : state === "Execution error"
          ? "\nCheck input parsing, bounds and termination on edge cases."
          : "\nYour program passed the examples but missed an unseen input. Recheck the constraints and try boundary cases."),
    hiddenChecked: true,
    check:
      state === "Accepted" ? { ...visible.sampleCheck, hidden: true } : null,
  };
}
