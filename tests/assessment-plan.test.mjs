import assert from "node:assert/strict";
import test from "node:test";
import {
  startRound,
  finishRound,
  assessment,
  saveRound,
  loadRound,
} from "../src/round.js";
import {
  creditFor,
  recordEvidence,
  verdictFor,
  checkStatus,
  clearEvidence,
} from "../src/evidence.js";
import { dailyPlan, dateKey, readiness, validAttempt } from "../src/prep.js";
import { roundView } from "../src/prep-views.js";
import { companies, stepDone } from "../src/companies.js";
import { calibration } from "../src/mock-coach.js";
import { catalog, packData, unpackData } from "../src/catalog.js";

const now = new Date(2026, 9, 12, 12).getTime();
const plan = {
  role: "General SDE",
  experience: "Student / new grad",
  minutes: 45,
  date: dateKey(now, 6),
};
const data = { version: 1, questions: [], cards: [], history: [], plan };
const id = "rc-066";
const attempt = (seconds, patch = {}) => ({
  id,
  at: now,
  seconds,
  minutes: 45,
  hint: false,
  outcome: "missed",
  ...patch,
});
const samples = { sampleCheck: {}, original: true };
const custom = { original: false };
const hidden = (state) => ({ state, hiddenChecked: true });
const draft = () => ({ ...startRound(id, 45), draft: "private program" });
function tab(t) {
  const cache = new Map();

  const previous = globalThis.sessionStorage;
  globalThis.sessionStorage = {
    getItem: (k) => cache.get(k),
    setItem: (k, v) => cache.set(k, v),
  };
  t.after(() => {
    if (previous === undefined) delete globalThis.sessionStorage;
    else globalThis.sessionStorage = previous;
  });
  return (r) => {
    assert.equal(saveRound(null, r), true);
    return loadRound(null);
  };
}

test("hidden failures survive public reruns, custom tests and outages, with one decision across progress, tracks and calibration", (t) => {
  const restore = tab(t);
  for (const state of ["Wrong answer", "Execution error"]) {
    let r = draft();
    recordEvidence(r, hidden(state), true);
    for (const run of [samples, custom, null]) {
      recordEvidence(r, run);
      r = restore(r);
      assert.equal(creditFor(r), undefined);
      assert.equal(
        verdictFor(r),
        state === "Wrong answer" ? "hidden" : "error",
      );
    }
    finishRound(r);
    const a = assessment(r, "missed");
    for (const name of ["solo", "accepted", "verified"])
      assert.throws(() => assessment(r, name));
    assert.doesNotMatch(roundView(r), /data-value="(accepted|verified|solo)"/);
    assert.equal(readiness([a]).independent, 0);
    assert.equal(readiness([a]).latest.get(id).due, dateKey(a.at, 1));
    assert.equal(stepDone({ attempts: [a] }, companies.amazon.steps[0]), false);
    const good = attempt(31, { outcome: "verified", id: "rc-001" });
    assert.equal(calibration({ attempts: [good, a] }, catalog).chosen, "Easy");
    const backup = packData({ ...data, attempts: [a] });
    assert.doesNotMatch(JSON.stringify(backup), /private program/);
    assert.deepEqual(unpackData(backup).attempts, [a]);
    assert.equal(validAttempt({ ...a, outcome: "verified" }), false);
  }
});
test("accepted evidence survives changed tests and outages, expires on revision changes and respects assisted rounds", (t) => {
  const restore = tab(t);
  const r = draft();
  recordEvidence(r, hidden("Accepted"), true);
  r.cases = [{ input: "custom", expected: "1" }];
  recordEvidence(r, custom);
  recordEvidence(r, null, true);
  const same = restore(r);
  assert.equal(creditFor(same), "accepted");
  assert.equal(verdictFor(same), "accepted");
  for (const patch of [
    { draft: "changed" },
    { language: "Python" },
    { id: "rc-002" },
    { hint: true },
    { timeout: true },
    { evidence: { ...same.evidence, suite: 0 } },
  ]) {
    assert.equal(creditFor({ ...same, ...patch }), undefined);
  }
  assert.equal(
    creditFor(restore({ ...r, evidence: { ...r.evidence, suite: 0 } })),
    undefined,
  );
  finishRound(same);
  assert.equal(assessment(same, "accepted").outcome, "accepted");
  assert.throws(() => assessment(same, "verified"));
  clearEvidence(same);
  assert.equal(verdictFor(same), "unchecked");
  assert.throws(() => assessment(same, "accepted"));
});
test("infrastructure trouble stays separate from wrong answers and a new submission can replace a failed verdict", () => {
  const r = draft();
  recordEvidence(r, null, true);
  assert.equal(verdictFor(r), "unavailable");
  assert.equal(creditFor(r), undefined);
  assert.match(checkStatus(r), /unavailable/);
  recordEvidence(r, samples);
  assert.equal(creditFor(r), "verified");
  recordEvidence(r, hidden("Wrong answer"), true);
  recordEvidence(r, samples);
  assert.equal(r.evidence.examples, "examples");
  assert.equal(r.evidence.hidden, "hidden");
  assert.equal(creditFor(r), undefined);
  recordEvidence(r, hidden("Accepted"), true);
  assert.equal(creditFor(r), "accepted");
});
test("earlier attempts and in-progress rounds are readable, including sample-only outcomes", (t) => {
  const restore = tab(t);
  const legacy = attempt(120, { outcome: "verified" });
  assert.deepEqual(
    unpackData(packData({ ...data, attempts: [legacy] })).attempts,
    [legacy],
  );
  const r = draft();
  r.sampleCheck = { id, language: r.language, draft: r.draft };
  assert.equal(creditFor(restore(r)), "verified");
  const rejected = restore({ ...r, verdict: "hidden", sampleCheck: null });
  recordEvidence(rejected, samples);
  assert.equal(creditFor(rejected), undefined);
});
test("the mock window is explicit for new problems and retries, and survives a reload", (t) => {
  const restore = tab(t);
  for (const [days, mode] of [
    [11, "practice"],
    [10, "mock"],
    [4, "mock"],
    [3, "practice"],
    [0, "practice"],
  ]) {
    for (const retry of [false, true]) {
      const input = {
        ...data,
        plan: { ...plan, date: dateKey(now, days) },
        attempts: retry ? [attempt(120, { at: now - 86400000 })] : [],
      };
      const task = dailyPlan(input, now).tasks[0];
      assert.equal(task.mode, mode);
      if (retry) assert.equal(task.q.id, id);
      const r = restore(
        startRound(task.q.id, task.minutes, Date.now(), {
          mode: task.mode,
          limitSeconds: task.seconds,
        }),
      );
      assert.equal(r.mock, mode === "mock");
      finishRound(r);
      assert.equal(!!assessment(r, "missed").mockReport, mode === "mock");
    }
  }
});
test("saved seconds accumulate exactly and the final timer uses only the remaining seconds", (t) => {
  const restore = tab(t);
  const planFor = (...attempts) => dailyPlan({ ...data, attempts }, now);
  const first = planFor(attempt(1));
  assert.equal(first.remainingSeconds, 2699);
  assert.equal(first.tasks[0].seconds, 2699);
  const fast = planFor(
    attempt(30, { outcome: "verified" }),
    attempt(31, { id: "rc-001" }),
  );
  assert.equal(fast.elapsed, 61);
  assert.equal(fast.stats.independent, 1);
  assert.equal(fast.done.length, 2);
  assert.equal(
    fast.tasks.reduce((sum, x) => sum + x.seconds, 0),
    2639,
  );
  const { minutes, seconds, mode } = planFor(attempt(2683)).tasks[0];
  assert.equal(seconds, 17);
  const r = restore(
    startRound(id, minutes, Date.now(), { mode, limitSeconds: seconds }),
  );
  assert.equal(r.end - r.start, 17000);
  finishRound(r, r.end + 100);
  const saved = assessment(r, "timeout");
  assert.equal(saved.seconds, 17);
  assert.equal(validAttempt({ ...saved, seconds: 18 }), false);
  assert.equal(planFor(attempt(2683), { ...saved, at: now }).tasks.length, 0);
  assert.equal(
    planFor(attempt(2700, { outcome: "timeout" })).remainingSeconds,
    0,
  );
});
