import { test } from "node:test";
import assert from "node:assert/strict";
import { seedData } from "../src/seed.js";
import {
  catalogById,
  enrollQuestion,
  packData,
  unpackData,
} from "../src/catalog.js";
import { companies, stepDone } from "../src/companies.js";
import { dailyPlan, dateKey, readiness, validPlan } from "../src/prep.js";
import {
  rememberMistake,
  recallAnswer,
  reviewTarget,
} from "../src/mistakes.js";
import { communication, excerpts } from "../src/mock-coach.js";
import { designStatus, validDesign } from "../src/design.js";
import { interactiveIds } from "../src/lesson-index.js";
import { labs } from "../src/learning.js";
const now = new Date(2026, 10, 10, 12).getTime();
const plan = {
  role: "Backend SDE",
  experience: "1–3 years",
  minutes: 60,
  date: dateKey(now, 20),
};
const attempt = (offset, outcome, id = "rc-066") => ({
  id,
  at: new Date(dateKey(now, offset) + "T12:00:00").getTime(),
  seconds: 60,
  minutes: 30,
  hint: false,
  outcome,
});

test("due retries precede one target coding slot, then role practice without duplicates", () => {
  for (const [company, expected] of [
    ["amazon", "rc-066"],
    ["microsoft", "rc-001"],
    ["shopify", "rc-005"],
  ]) {
    const { tasks } = dailyPlan({ plan, company }, now);
    assert.equal(tasks[0].q.id, expected);
    assert.match(tasks[0].reason, new RegExp(companies[company].name));
    assert.equal(new Set(tasks.map((t) => t.q.id)).size, 2);
    const retry = dailyPlan(
      { plan, company, attempts: [attempt(-1, "missed", "rc-002")] },
      now,
    );
    assert.deepEqual(
      retry.tasks.map((t) => t.q.id),
      ["rc-002", expected],
    );
    const role = dailyPlan(
      { plan: { ...plan, priority: "role" }, company },
      now,
    );
    assert.deepEqual(role.tasks, dailyPlan({ plan }, now).tasks);
  }
  assert.equal(validPlan({ ...plan, priority: "bad" }), false);
  const active = dailyPlan(
    { plan, company: "amazon", attempts: [attempt(0, "missed")] },
    now,
  );
  assert.equal(active.tasks[0].q.id, "rc-168");
  assert.equal(
    active.tasks.reduce((n, t) => n + t.seconds, 0),
    3540,
  );
});

test("completion survives misses while retention requires a second day of independent evidence", () => {
  const attempts = [attempt(-2, "accepted"), attempt(-2, "verified")];
  assert.equal(readiness(attempts, now).retained, 0);
  attempts.push(attempt(-1, "accepted"));
  assert.equal(readiness(attempts, now).retained, 1);
  attempts.push(attempt(0, "missed"));
  const stats = readiness(attempts, now);
  assert.deepEqual(
    [stats.completed, stats.retained, stats.independent],
    [1, 0, 0],
  );
  assert.equal(stepDone({ attempts }, companies.amazon.steps[0]), true);
  assert.equal(stats.latest.get("rc-066").due, dateKey(now, 1));
});

test("notebook preserves schedules and personal edits on guest and catalog cards", () => {
  for (const id of ["rc-001", "rc-066"]) {
    const q = catalogById.get(id);
    const data = enrollQuestion(seedData(), id);
    const original = reviewTarget(data, q);
    Object.assign(original, {
      front: "Edited",
      back: "My notes",
      reviews: 4,
      interval: 6,
      suspended: true,
    });
    const first = rememberMistake(data, q, "why", "input", now);
    const saved = unpackData(
      packData(rememberMistake(first, q, "cause", "case", now)),
    );
    assert.deepEqual(reviewTarget(saved, q), {
      ...original,
      mistake: { cause: "cause", boundary: "case" },
    });
    assert.match(
      recallAnswer(reviewTarget(saved, q)),
      /My notes[\s\S]*cause[\s\S]*case/,
    );
    assert.equal(saved.cards.length, data.cards.length);
    assert.deepEqual(saved.questions, data.questions);
    assert.throws(() => rememberMistake(first, q, " ", "test"));
    reviewTarget(saved, q).mistake.cause = "x".repeat(801);
    assert.throws(() => unpackData(packData(saved)));
  }
});
test("a new mistake creates just one next-day card and survives a backup", () => {
  const q = catalogById.get("rc-066");
  const data = rememberMistake(seedData(), q, "miss", "end", now);
  const saved = unpackData(
    packData(rememberMistake(data, q, "miss", "end", now)),
  );
  assert.equal(saved.cards.length, 7);
  assert.equal(saved.questions.length, 3);
  const full = enrollQuestion(saved, q.id);
  assert.equal(full.questions.length, 3);
  assert.equal(full.cards.length, 6 + q.cards.length);
  assert.equal(reviewTarget(full, q), reviewTarget(saved, q));
  assert.equal(enrollQuestion(full, q.id), full);
  assert.equal(dateKey(reviewTarget(saved, q).due), dateKey(now, 1));
});
test("unsupported complexity mentions do not imply reasoning, an example or a trace", () => {
  assert.deepEqual(communication("because example 1. O(1) time, O(1) space."), {
    reason: false,
    example: false,
    trace: false,
    time: true,
    space: true,
  });
  assert.equal(communication("empty input O(1) time").trace, false);
  assert.equal(
    excerpts("because I insert after checking. [3,3] returns 6").trace,
    "[3,3] returns 6",
  );
});
test("review labels depend on explicit self-checks and feedback acknowledgement", () => {
  const record = {
    id: "links",
    answers: ["a", "b", "c"],
    checks: [false, false, false],
    complete: true,
  };
  assert.equal(designStatus(record), "Submitted");
  assert.equal(validDesign([{ ...record, feedbackReviewed: true }]), false);
  record.checks.fill(true);
  assert.equal(designStatus(record), "Self-reviewed");
  record.feedbackReviewed = true;
  assert.ok(validDesign([record]));
  assert.equal(designStatus(record), "Reviewed with feedback");
});
test("lazy lesson index matches available walkthroughs", () =>
  assert.deepEqual(interactiveIds, new Set(Object.keys(labs))));
