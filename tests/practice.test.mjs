import test from "node:test";
import assert from "node:assert/strict";
import { catalog, packData, unpackData } from "../src/catalog.js";
import { validateData } from "../src/model.js";
import {
  casesFor,
  compilerFor,
  runCases,
  verdict,
  restoreTools,
} from "../src/runner.js";
import { parseSolved, importSolved } from "../src/import-solved.js";
import { interviewTurn, deviceReview } from "../src/interviewer.js";
import { exercises, designExercise } from "../src/design.js";
import { roundView, escapeHTML } from "../src/prep-views.js";
import { startRound } from "../src/round.js";
const empty = { version: 1, questions: [], cards: [], history: [] };
test("all problems include editable standalone examples without mutating the source", () => {
  for (const q of catalog) {
    const tests = casesFor(q.id);
    assert.ok(
      tests.length && tests.every((t) => t.input && t.expected),
      q.title,
    );
    tests[0].input = "changed";
    assert.notEqual(casesFor(q.id)[0].input, "changed");
  }
});
test("compiler selection, exact output, empty expectations and diagnostics", async () => {
  const list = [
    { language: "C++", name: "gcc-head" },
    { language: "C++", name: "gcc-14.1.1" },
    { language: "C++", name: "gcc-9.0.0" },
  ];
  assert.equal(compilerFor(list, "C++"), "gcc-14.1.1");
  assert.throws(() => compilerFor(list, "Java"));
  assert.equal(
    verdict({ status: "0", program_output: "42\r\n" }, "42").state,
    "Passed",
  );
  assert.equal(
    verdict({ status: "0", program_output: "42" }, "43").state,
    "Failed",
  );
  assert.equal(verdict({ status: "0", program_output: "42" }, "").state, "Ran");
  const calls = [];
  const request = async (url, opts) => {
    calls.push({ url, opts });
    return {
      ok: true,
      json: async () =>
        opts.method ? { compiler_error: "syntax error", status: "1" } : list,
    };
  };
  const result = await runCases(
    { language: "C++", draft: "bad", cases: casesFor("lc-121") },
    undefined,
    request,
  );
  assert.equal(result.results[0].state, "Error");
  assert.equal(calls.length, 2);
  assert.deepEqual(Object.keys(JSON.parse(calls[1].opts.body)).sort(), [
    "code",
    "compiler",
    "save",
    "stdin",
  ]);
  assert.equal(calls[1].opts.credentials, "omit");
});
test("solved imports match by number, URL, slug, title or status records and deduplicate", () => {
  const p = parseSolved(
    "1. Two Sum\nhttps://leetcode.com/problems/two-sum/description/\nvalid-parentheses\n42\nno match",
    empty,
  );
  assert.deepEqual(
    p.matches.map((q) => q.number),
    [1, 20, 42],
  );
  assert.equal(p.duplicates, 1);
  assert.equal(p.unmatched, 1);
  const j = parseSolved(
    JSON.stringify({
      stat_status_pairs: [
        { stat: { frontend_question_id: 1 }, status: "ac" },
        { stat: { frontend_question_id: 20 }, status: null },
      ],
    }),
    empty,
  );
  assert.deepEqual(
    j.matches.map((q) => q.number),
    [1],
  );
  const data = importSolved(empty, p.matches);
  data.cards[0].front = "personal";
  const replay = importSolved(data, p.matches);
  assert.deepEqual(replay, data);
  assert.equal(replay.history.length, 0);
  assert.equal(replay.attempts, undefined);
  assert.deepEqual(unpackData(packData(replay)).leetcode, [
    "lc-1",
    "lc-20",
    "lc-42",
  ]);
  assert.throws(() => validateData({ ...empty, leetcode: ["lc-0"] }));
  assert.throws(() => parseSolved('{"user":"other"}', empty));
});
test("design checkpoints persist separately, reject malformed data, and escape text", () => {
  const designs = exercises.map((t) => ({
    id: t.id,
    answers: t.steps.map(() => "</textarea><script>"),
    checks: t.steps.map(() => false),
    complete: true,
  }));
  const record = validateData({ ...empty, designs });
  assert.deepEqual(unpackData(packData(record)).designs, designs);
  assert.ok(
    !designExercise(record, designs[0].id, escapeHTML).includes("<script>"),
  );
  assert.throws(() =>
    validateData({ ...empty, designs: [{ ...designs[0], answers: [] }] }),
  );
});
test("interview questions adapt, prompts are escaped and bad session data is ignored", async () => {
  const first = interviewTurn("lc-1", [], "I will use a map.");
  const second = interviewTurn(
    "lc-1",
    [first],
    "Only earlier indices are present because I insert after checking.",
  );
  assert.notEqual(first.key, second.key);
  assert.match(second.question, /space/);
  const r = restoreTools(startRound("lc-1", 30), {
    language: "unsupported",
    mock: true,
    turns: [{ ...first, answer: "</p><script>" }],
    cases: [],
  });
  assert.equal(r.language, "Java");
  assert.ok(r.cases.length);
  assert.doesNotMatch(roundView(r), /<script>/);
  await assert.rejects(deviceReview(r.id, r.turns), /unavailable/);
});
