import test from "node:test";
import assert from "node:assert/strict";
import { catalog, packData, unpackData } from "../src/catalog.js";
import {
  startRound,
  finishRound,
  assessment,
  saveRound,
  loadRound,
} from "../src/round.js";
import { validAttempt } from "../src/prep.js";
import { escapeHTML, roundView } from "../src/prep-views.js";
import {
  calibration,
  chooseProblem,
  codeQuestion,
  communication,
  openingFor,
  resultOf,
  summary,
  validSummary,
  hintSteps,
} from "../src/mock-coach.js";

const [e1, e2] = catalog.filter((q) => q.difficulty === "Easy");
const [m1, m2] = catalog.filter((q) => q.difficulty === "Medium");
const h = catalog.find((q) => q.difficulty === "Hard");
const win = (q) => ({ id: q.id, outcome: "verified", hint: false });
test("adaptive rounds use distinct results, experience, recent struggles and source availability", () => {
  const plan = (...attempts) => calibration({ attempts }, catalog);
  assert.equal(plan().minutes, 20);
  assert.equal(
    calibration({ plan: { experience: "4+ years" } }, catalog).chosen,
    "Medium",
  );
  assert.equal(
    plan(win(e1), win(e1), { id: e2.id, outcome: "solo" }).chosen,
    "Easy",
  );
  assert.equal(plan(win(e1), win(e2)).chosen, "Medium");
  assert.equal(plan(win(m1), win(m2)).minutes, 45);
  assert.equal(
    plan(
      win(m1),
      win(m2),
      { id: m1.id, outcome: "timeout" },
      { id: m2.id, outcome: "helped", hint: true },
    ).chosen,
    "Easy",
  );
  const data = { imported: [h.id] };
  assert.deepEqual(calibration(data, catalog, "Adaptive", true).pool, [h]);
  assert.equal(calibration(data, catalog, "Easy", true).pool.length, 0);
  assert.equal(calibration({}, catalog, "Mixed").pool.length, catalog.length);
  assert.notEqual(openingFor(e1), openingFor(h));
});
test("unseen related problems come first and repeat rounds avoid the previous question", () => {
  const questions = [
    e1,
    { ...e2, tags: "Other" },
    { ...e2, id: "new", tags: e1.tags },
  ];
  const data = { attempts: [{ id: e1.id, outcome: "missed" }] };
  assert.equal(
    chooseProblem(calibration(data, questions), data, questions, () => 0).id,
    "new",
  );
  data.attempts.push(win(e2), win(questions[2]));
  assert.notEqual(
    chooseProblem(
      calibration(data, questions, "Easy"),
      data,
      questions,
      () => 0.99,
    ).id,
    "new",
  );
});
test("local follow-ups identify a code line, ignore strings and respond to the verdict", () => {
  const q = codeQuestion({
    language: "Python",
    draft: '# sorted(items)\nprint("heapq")\nseen = {}',
    verdict: "hidden",
  });
  assert.equal(q.kind, "map");
  assert.equal(q.line, 3);
  assert.match(q.question, /hidden check failed/);
  for (const [draft, kind] of [
    ["Arrays.sort(values);", "sort"],
    ["priority_queue<int> tasks;", "heap"],
    ["while (x < y) {", "loop"],
    ["if (ready)", "branch"],
    ["x=1", "general"],
  ]) {
    assert.equal(codeQuestion({ draft }).kind, kind);
  }
  assert.equal(codeQuestion({ draft: " " }), null);
});
test("coverage requires explicit bounds and keeps sample, hidden, custom and failed results distinct", () => {
  assert.deepEqual(
    communication(
      "Because we keep the minimum, [3] returns 3. O(n) time, space is O(1).",
    ),
    { reason: true, example: true, trace: true, time: true, space: true },
  );
  assert.equal(communication("we use O(n) time and some space").space, false);
  assert.equal(communication("memory is linear").space, true);
  assert.equal(
    resultOf({ state: "Wrong answer", hiddenChecked: true }, true),
    "hidden",
  );
  assert.equal(resultOf({ state: "Execution error" }, true), "error");
  assert.equal(resultOf({ state: "Wrong answer" }, true), "incorrect");
  assert.equal(resultOf({ sampleCheck: {} }, false), "examples");
  assert.equal(resultOf({ original: false, results: [] }, false), "custom");
});
test("reports survive backup without text and reject inconsistent or unexpected fields", () => {
  const r = startRound(e1.id, 20);
  Object.assign(r, {
    draft: "seen = {} # PRIVATE",
    mock: true,
    codeReview: true,
    codeAnswer: "Because PRIVATE stores prior values",
    codeDiscussed: true,
    turns: [{ answer: "PRIVATE" }],
    deviceFeedback: "PRIVATE",
    verdict: "accepted",
  });
  r.sampleCheck = {
    id: r.id,
    language: r.language,
    draft: r.draft,
    hidden: true,
  };
  finishRound(r);
  const a = assessment(r, "accepted");
  assert.ok(validAttempt(a));
  assert.equal(a.mockReport.reason, true);
  const backup = packData({
    version: 1,
    questions: [],
    cards: [],
    history: [],
    attempts: [a],
  });
  assert.doesNotMatch(JSON.stringify(backup), /PRIVATE/);
  assert.deepEqual(unpackData(backup).attempts, [a]);
  assert.ok(validAttempt({ ...a, mockReport: undefined }));
  for (const change of [
    { hints: 1 },
    { verdict: "custom" },
    { replies: 4 },
    { focus: "<script>" },
    { draft: "secret" },
  ]) {
    assert.equal(
      validAttempt({ ...a, mockReport: { ...a.mockReport, ...change } }),
      false,
    );
  }
});
test("all hints persist through refresh, timeout keeps a report and old rounds remain readable", (t) => {
  let raw;
  globalThis.sessionStorage = {
    setItem: (_, s) => (raw = s),
    getItem: () => raw,
  };
  t.after(() => delete globalThis.sessionStorage);
  const r = startRound(e1.id, 5);
  Object.assign(r, {
    mock: true,
    hint: true,
    codeReview: true,
    draft: "sorted(x) # </pre><script>",
    codeAnswer: "</textarea><script>",
    codeDiscussed: true,
  });
  assert.equal(hintSteps(e1).length, 3);
  saveRound(null, r);
  assert.equal(loadRound(null).hintCount, 1);
  r.hintCount = 3;
  saveRound(null, r);
  const restored = loadRound(null);
  assert.equal(summary(restored).hints, 3);
  assert.ok(validSummary(summary(restored), true));
  assert.doesNotMatch(roundView(restored), /<script>|Reveal hint/);
  finishRound(restored, restored.end);
  assert.equal(assessment(restored, "timeout").mockReport.discussion, true);
  assert.throws(() => assessment(restored, "accepted"));
  assert.match(roundView(restored), /Mock interview report/);
});
