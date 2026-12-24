import { emptyDiagram, place, connect, removeItem } from "../src/diagram.js";
import { exportSVG } from "../src/diagram-view.js";
import { briefFor, promptFor } from "../src/briefs.js";
import test from "node:test";
import assert from "node:assert/strict";
import {
  practiceCard,
  catalog,
  enrollQuestion,
  packData,
  unpackData,
} from "../src/catalog.js";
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
    const brief = briefFor(q);
    assert.ok(brief.task.length >= 30 && brief.output.length >= 10, q.title);
    assert.ok(
      brief.input.length && brief.input.every((field) => field.trim()),
      q.title,
    );
    assert.match(brief.limits, /\d/, q.title);
    assert.ok(brief.why.length > 20, q.title);
    assert.equal(tests.length, 2, q.title);
    assert.notEqual(tests[0].input, tests[1].input, q.title);
    const prompt = promptFor(q);
    assert.ok(
      prompt.includes(brief.why) && prompt.includes(brief.limits),
      q.title,
    );
    for (const [i, sample] of tests.entries()) {
      assert.deepEqual(
        [sample.input, sample.expected],
        brief.examples[i],
        q.title,
      );
      assert.ok(
        prompt.includes(sample.input) && prompt.includes(sample.expected),
        q.title,
      );
    }
    assert.doesNotMatch(
      prompt,
      /This solution|the shown|the supplied routine|on LeetCode|the standalone class/i,
      q.title,
    );
    assert.ok(
      tests.length && tests.every((t) => t.input && t.expected),
      q.title,
    );
    tests[0].input = "changed";
    assert.notEqual(casesFor(q.id)[0].input, "changed");
  }
});
test("review cards use concrete cases and preserve custom wording, IDs and due dates", () => {
  for (const q of catalog) {
    const enrolled = enrollQuestion(empty, q.id, 5);
    const card = enrolled.cards.find((c) => c.type === "Edge case");
    const [input, expected] = briefFor(q).examples[1];
    const shown = practiceCard(card);
    assert.ok(shown.front.endsWith(input), q.title);
    assert.ok(shown.back.includes(expected), q.title);
    assert.equal(shown.due, card.due);
    assert.equal(shown.id, card.id);
    assert.deepEqual(practiceCard({ ...card, front: "My own prompt" }), {
      ...card,
      front: "My own prompt",
    });
    assert.deepEqual(practiceCard({ ...card, back: "My own explanation" }), {
      ...card,
      back: "My own explanation",
    });
    assert.equal(card.front, q.cards.find((c) => c.type === "Edge case").front);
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
    { language: "C++", draft: "bad", cases: casesFor("rc-072") },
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
    [1, 112, 34],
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
  assert.deepEqual(unpackData(packData(replay)).imported, [
    "rc-001",
    "rc-112",
    "rc-034",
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
  const first = interviewTurn("rc-001", [], "I will use a map.");
  const second = interviewTurn(
    "rc-001",
    [first],
    "Only earlier indices are present because I insert after checking.",
  );
  assert.notEqual(first.key, second.key);
  assert.match(second.question, /space/);
  const r = restoreTools(startRound("rc-001", 30), {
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

test("design backups preserve editable diagrams and reject invalid shapes and links", () => {
  const diagram = emptyDiagram();
  const a = place(diagram, "service", 12, 33),
    b = place(diagram, "database", 7000, 3000);
  a.label = '"><script>bad</script>';
  diagram.explanation = "A < B & B > C";
  const arrow = connect(diagram, a.id, b.id);
  arrow.note = "Read by key";
  const design = {
    id: "links",
    answers: ["", "", ""],
    checks: [false, false, false],
    complete: false,
    diagram,
  };
  const data = validateData({ ...empty, designs: [design] });
  assert.deepEqual(unpackData(packData(data)).designs, [design]);
  assert.doesNotMatch(designExercise(data, "links", escapeHTML), /<script>/);
  assert.doesNotMatch(exportSVG(diagram, "Links"), /<script>/);
  assert.equal(connect(diagram, 1, 1), undefined);
  for (const patch of [
    { nodes: [a, a, b] },
    { nodes: [{ ...a, kind: "constructor" }, b] },
    { nodes: [{ ...a, x: -1 }, b] },
    { nodes: [{ ...a, color: "url(#bad)" }, b] },
    { nodes: [{ ...a, w: Infinity }, b] },
    { explanation: "x".repeat(4001) },
    { edges: [{ ...arrow, to: 3 }] },
    { edges: [arrow, arrow] },
    { edges: [{ ...arrow, note: "x".repeat(1001) }] },
  ])
    assert.throws(() =>
      validateData({
        ...empty,
        designs: [{ ...design, diagram: { ...diagram, ...patch } }],
      }),
    );
  removeItem(diagram, "nodes", a.id);
  assert.deepEqual(diagram.edges, []);
});
