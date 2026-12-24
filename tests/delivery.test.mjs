import test from "node:test";
import assert from "node:assert/strict";
import {
  queueRound,
  editorReady,
  remainingTime,
} from "../src/round-lifecycle.js";
import { recovery } from "../src/reliability.js";
import { pilot } from "../scripts/assessment-pilot.mjs";
import { structured } from "../src/structured-input.js";
import { starter } from "../src/starters.js";
import { catalog } from "../src/catalog.js";

test("timer starts once and expires even when its tab has been idle", () => {
  const r = queueRound("rc-066", 1, { limitSeconds: 19 }, true, 1000);
  assert.equal(remainingTime(r, 90000), undefined);
  assert.equal(editorReady(r, 90000), true);
  assert.equal(editorReady(r, 96000), false);
  assert.equal(remainingTime(r, 96000), 13);
  assert.equal(remainingTime(r, 109000), 0);
  assert.equal(r.timeout, true);
  assert.equal(r.seconds, 19);
});
test("recovery includes non-returners and only the first later day in closed windows", () => {
  const time = (d) => new Date(2026, 1, d, 12).getTime();
  const a = (id, d, outcome) => ({ id, at: time(d), outcome });
  const rows = [1, 2, 3, 4, 5].map((i) => a(i, 1, "missed"));
  rows.push(
    a(1, 1, "verified"),
    a(1, 2, "helped"),
    a(1, 3, "accepted"),
    a(2, 3, "verified"),
    a(3, 8, "accepted"),
    a(4, 9, "accepted"),
    a(6, 10, "missed"),
  );
  assert.deepEqual(recovery(rows, time(11)), {
    eligible: 5,
    retried: 3,
    samples: 1,
    accepted: 1,
  });
});
test("seeded cases expose each faulty implementation and remain reproducible", () => {
  const cases = pilot();
  assert.equal(cases.size, 20);
  assert.deepEqual(cases, pilot());
  for (const row of cases.values())
    assert.ok(row.caught > 0 && row.cases.length >= 8);
});
test("structured starter arguments are named consistently across all languages", () => {
  for (const q of catalog) {
    const args = structured(q.number);
    if (!args) continue;
    for (const lang of ["Python", "Java", "C++"]) {
      const code = starter(q, lang);
      assert.ok(
        code.includes("solve(" + args.map((a) => a[0]).join(", ") + ")"),
      );
    }
  }
});
