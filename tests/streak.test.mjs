import test from "node:test";
import assert from "node:assert/strict";
import {
  practiceDays,
  recordPractice,
  streakSummary,
  practiceFeedback,
} from "../src/streak.js";
import { packData, unpackData } from "../src/catalog.js";
import { validateData } from "../src/model.js";
import { seedData } from "../src/seed.js";

const ms = (date) => new Date(date + "T12:00:00").getTime();
const march = (d) => "2026-03-" + String(d).padStart(2, "0");
const check = (days, today) =>
  streakSummary({ practiceDays: days.map(march) }, ms(march(today)));

test("legacy interviews and ratings earn one local date, ignoring future timestamps", () => {
  const data = {
    history: [{ at: ms(march(1)) }, { at: ms(march(2)) }],
    attempts: [{ at: ms(march(2)) }, { at: ms(march(5)) }],
  };
  assert.deepEqual(practiceDays(data, ms(march(3))), [march(1), march(2)]);
  const saved = { practiceDays: [march(1), march(2)] };
  assert.deepEqual(
    recordPractice(saved.practiceDays, ms(march(2))),
    saved.practiceDays,
  );
  assert.deepEqual(recordPractice(saved.practiceDays, ms(march(3))), [
    march(1),
    march(2),
    march(3),
  ]);
  assert.equal(check([1, 2, 4], 3).current, 2);
});
test("today stays open, a lapse preserves best and a fresh start counts", () => {
  assert.equal(check([], 1).current, 0);
  assert.equal(check([1, 2], 3).current, 2);
  assert.equal(check([1, 2], 4).current, 0);
  const s = check([1, 2, 4], 4);
  assert.equal(s.best, 2);
  assert.equal(s.current, 1);
  assert.equal(s.done, true);
});
test("one rest protects a single day without inflating totals, then recharges", () => {
  const s = check([2, 3, 4], 6);
  assert.equal(s.restedYesterday, true);
  assert.equal(s.week[3].state, "rest");
  assert.equal(s.current, 3);
  assert.equal(s.count, 3);
  assert.equal(s.done, false);
  assert.equal(s.untilRest, 3);
  assert.equal(check([2, 3, 4], 7).current, 0);
  assert.equal(check([2, 3, 4, 6], 6).current, 4);
  assert.equal(check([2, 3, 4, 6, 8], 8).current, 1);
  assert.equal(check([2, 3, 4, 6, 7, 8, 10], 10).current, 7);
  assert.match(
    practiceFeedback(check([2, 3, 4, 6, 7, 8], 8)),
    /Rest day earned/,
  );
  assert.equal(check([1, 2, 3, 4, 5, 6, 8, 10], 10).current, 1);
});
test("Monday resets weekly progress independently of streaks and milestones", () => {
  const s = check([6, 7, 8], 8);
  assert.match(practiceFeedback(s), /Milestone.*Weekly goal.*Rest day/);
  const monday = check([6, 7, 8], 9);
  assert.equal(monday.current, 3);
  assert.equal(monday.count, 0);
  assert.equal(monday.week[0].today, true);
  assert.equal(monday.next, 7);
});
test("calendar arithmetic spans leap days, new year and daylight saving changes", () => {
  for (const dates of [
    ["2024-02-28", "2024-02-29", "2024-03-01"],
    ["2025-12-31", "2026-01-01", "2026-01-02"],
    [7, 8, 9].map(march),
    ["2026-10-31", "2026-11-01", "2026-11-02"],
  ]) {
    assert.equal(
      streakSummary({ practiceDays: dates }, ms(dates[2])).current,
      3,
    );
  }
});
test("backup and cloud snapshots preserve streaks and reject invalid goals and dates", () => {
  const data = {
    ...seedData(),
    weeklyGoal: 5,
    practiceDays: [march(2), march(3)],
  };
  const restored = unpackData(JSON.parse(JSON.stringify(packData(data))));
  assert.deepEqual(restored.practiceDays, data.practiceDays);
  assert.equal(restored.weeklyGoal, 5);
  for (const practiceDays of [
    null,
    ["2026-02-30"],
    [march(1), march(1)],
    [march(3), march(2)],
    [1],
  ]) {
    assert.throws(() => validateData({ ...data, practiceDays }));
  }
  for (const weeklyGoal of [0, 8, "2", 2.2])
    assert.throws(() => validateData({ ...data, weeklyGoal }));
});
