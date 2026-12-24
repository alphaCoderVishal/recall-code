import test from "node:test";
import assert from "node:assert/strict";
import {
  levels,
  tracks,
  budgets,
  readiness,
  dateKey,
  dailyPlan,
  promptFor,
} from "../src/prep.js";
import { validateData } from "../src/model.js";
import { catalog, packData, unpackData } from "../src/catalog.js";
import { startRound, finishRound, assessment } from "../src/round.js";
import { roundView } from "../src/prep-views.js";

const now = new Date(2026, 11, 20, 23, 55).getTime();
const plan = {
  role: "General SDE",
  experience: levels[0],
  minutes: 45,
  date: dateKey(now, 30),
};
const data = { version: 1, questions: [], cards: [], history: [], plan };
const attempt = (offset, outcome = "verified", id = "rc-001") => ({
  id,
  outcome,
  minutes: 20,
  seconds: 70,
  hint: false,
  at: now + offset * 86400000,
});

test("plans respond to time, role, experience and deadline", () => {
  for (const minutes of budgets) {
    const result = dailyPlan({ ...data, plan: { ...plan, minutes } }, now);
    assert.equal(
      result.tasks.reduce((sum, t) => sum + t.minutes, 0),
      minutes,
    );
    assert.ok(result.tasks.every((t) => t.minutes >= 15));
  }
  assert.ok(
    new Set(
      Object.keys(tracks).map(
        (role) =>
          dailyPlan({ ...data, plan: { ...plan, role } }, now).tasks[0].q.id,
      ),
    ).size > 1,
  );
  assert.equal(dailyPlan(data, now).tasks[0].q.difficulty, "Easy");
  assert.equal(
    dailyPlan({ ...data, plan: { ...plan, experience: levels[1] } }, now)
      .tasks[0].q.difficulty,
    "Medium",
  );
  assert.equal(dailyPlan(data, attempt(25).at).phase, "Mock interviews");
  assert.equal(dailyPlan(data, attempt(29).at).phase, "Final review");
  assert.equal(dailyPlan(data, attempt(31).at).tasks.length, 0);
  assert.equal(
    dailyPlan({ ...data, attempts: [attempt(0)] }, now).remaining,
    (45 * 60 - 70) / 60,
  );
});
test("scheduled retries win over new problems and weak patterns recur", () => {
  const attempts = [
    attempt(-1, "helped", "rc-168"),
    attempt(-3),
    attempt(-1, "missed", "rc-112"),
  ];
  const result = dailyPlan({ ...data, attempts }, now);
  assert.deepEqual(
    result.tasks.map((t) => t.q.id),
    ["rc-168", "rc-112"],
  );
  const next = dailyPlan(
    { ...data, attempts: [attempt(0, "missed", "rc-168")] },
    now,
  );
  assert.match(next.tasks[0].q.tags, /BFS|Grid|Graph/);
  assert.notEqual(next.tasks[0].q.id, "rc-168");
});
test("retention excludes same-day repeats, resets on failure and caps intervals", () => {
  const attempts = [
    attempt(0),
    attempt(0),
    attempt(3),
    attempt(10),
    attempt(24),
    attempt(54),
  ];
  for (const [index, offset] of [3, 3, 10, 24, 54, 84].entries()) {
    assert.equal(
      readiness(attempts.slice(0, index + 1), now).schedule[0].due,
      dateKey(now, offset),
    );
  }
  const stats = readiness([...attempts, attempt(84, "timeout")], now);
  assert.equal(stats.retests, 5);
  assert.equal(stats.kept, 4);
  assert.equal(stats.independent, 0);
  assert.equal(stats.average, 70);
  assert.equal(stats.schedule[0].due, dateKey(now, 85));
  assert.equal(readiness([], now).average, null);
});
test("plans and results round-trip through backups and packed cloud snapshots", () => {
  const saved = { ...data, attempts: [attempt(-2), attempt(0, "missed")] };
  const restored = unpackData(JSON.parse(JSON.stringify(packData(saved))));
  assert.deepEqual(restored.plan, saved.plan);
  assert.deepEqual(restored.attempts, saved.attempts);
  for (const invalid of [
    { plan: { ...plan, date: "2026-02-30" } },
    { plan: { ...plan, role: "constructor" } },
    { attempts: [attempt(0, "solo", "lc-53")] },
    { attempts: [{ ...attempt(0), hint: true }] },
    { attempts: [attempt(0), attempt(-1)] },
  ]) {
    assert.throws(
      () => validateData({ ...data, ...invalid }),
      /Invalid backup/,
    );
  }
});
test("round timings are capped and hinted, blank, and unfinished answers cannot be solo", () => {
  const r = startRound("rc-001", 5, now);
  assert.throws(() => assessment(r, "solo"));
  finishRound(r, now + 8000);
  assert.throws(() => assessment(r, "solo"));
  r.draft = "code";
  assert.equal(assessment(r, "solo").seconds, 8);
  r.hint = true;
  assert.throws(() => assessment(r, "solo"));
  const expired = startRound("rc-112", 15, now);
  finishRound(expired, now + 9999999);
  assert.equal(assessment(expired, "timeout").seconds, 900);
  assert.throws(() => assessment(expired, "helped"));
});
test("blind rounds omit reference solutions and worked examples across the catalog", () => {
  for (const q of catalog) {
    const r = startRound(q.id, 30, now);
    r.draft = "</textarea><script>alert(1)</script>";
    const html = roundView(r);
    assert.ok(promptFor(q).length > 20);
    assert.doesNotMatch(
      html,
      /Reference Java solution|Worked example|<script>|the shown top-down|This implementation consumes|This solution marks/,
    );
    assert.ok(!html.includes(q.code));
  }
});
