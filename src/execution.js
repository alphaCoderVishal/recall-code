import { submit } from "./submit.js";
import { runCases, resultsText } from "./runner.js";
import { checkStatus } from "./evidence.js";
import { count } from "./reliability.js";
import { submissions } from "./submissions.js";
export async function runInterview(
  {
    round,
    app,
    resetRun,
    updateDiscussion,
    persistRound,
    notify,
    recordCheck,
    session,
  },
  submitting,
) {
  if (session.execution) return;
  if (!round.draft.trim())
    return notify("Write a program before running tests.");
  resetRun(false);
  if (round.codeReview) updateDiscussion();
  persistRound();
  const controller = (session.execution = new AbortController());
  const output = app.querySelector("#run-output"),
    button = app.querySelector('[data-action="run"]');
  const submitButton = app.querySelector('[data-action="submit-code"]');
  button.disabled = submitButton.disabled = true;
  output.textContent = "Running on Wandbox…";
  const timeout = setTimeout(
    () => controller.abort(),
    submitting ? 95000 : 45000,
  );
  const active = () =>
    session.execution === controller &&
    !controller.signal.aborted &&
    Date.now() < round.end;
  const started = performance.now();
  let provider = "wandbox";
  count("runs");
  try {
    if (submitting) {
      const result = await submit(
        round,
        controller.signal,
        (message, stage) => {
          provider = stage;
          if (active()) output.textContent = message;
        },
      );
      if (!active()) return;
      recordCheck(result, true);
      app.querySelector("#check-status").textContent =
        result.state + (round.hint ? " · Assisted" : "");
      output.textContent =
        result.report +
        "\nTotal with compilation and network: " +
        ((performance.now() - started) / 1000).toFixed(2) +
        " s";
      const record = {
        id: round.id,
        at: Date.now(),
        language: round.language,
        code: round.draft,
        hint: round.hint,
        key: crypto.randomUUID(),
        state: result.state,
        summary: result.summary,
      };
      const account = session.user?.id;
      try {
        await submissions(account, (list) => [record, ...list]);
      } catch {
        count("save");
        if (account === session.user?.id)
          notify(
            "Verdict received. Local submission history could not be saved.",
          );
      }
      return;
    }
    const result = await runCases(round, controller.signal);
    if (
      session.execution === controller &&
      !controller.signal.aborted &&
      Date.now() < round.end
    ) {
      output.textContent = resultsText(result);
      recordCheck(result, false);
      app.querySelector("#check-status").textContent = checkStatus(round);
    }
  } catch (error) {
    if (session.execution === controller) {
      count(provider);
      recordCheck(null, submitting);
      app.querySelector("#check-status").textContent = checkStatus(round);
      output.textContent = controller.signal.aborted
        ? "Execution timed out. Try fewer cases."
        : "Could not run. " + error.message;
    }
  } finally {
    count("runMs", Math.round(performance.now() - started));
    clearTimeout(timeout);
    if (session.execution === controller) {
      button.disabled = submitButton.disabled = false;
      session.execution = null;
    }
  }
}
