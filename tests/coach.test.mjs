import { test } from "node:test";
import assert from "node:assert/strict";
import { forecast, weekly } from "../src/insights.js";
import { technical } from "../src/coach.js";
import { readSignal } from "../src/peer.js";
import { reviewSubmission } from "../src/submission-coach.js";
import { catalogById } from "../src/catalog.js";
import { readSimulation } from "../src/simulation.js";
const now = new Date(2026, 10, 15, 12).getTime();
function row(id, days, outcome = "verified") {
  return {
    id: "rc-" + String(id).padStart(3, "0"),
    at: new Date(2026, 10, 15 - days, 10).getTime(),
    outcome,
    seconds: 90,
  };
}
test("forecast uses the first attempt per problem in the last 28 days with an evidence threshold", () => {
  const attempts = [
    row(5, 28),
    row(1, 27, "missed"),
    row(1, 20),
    row(2, 14, "solo"),
    row(3, 2, "accepted"),
    row(4, 1, "helped"),
  ];
  assert.equal(forecast({ attempts }, now).estimate, undefined);
  attempts.push(row(5, 0));
  const result = forecast({ attempts }, now);
  assert.equal(result.n, 5);
  assert.equal(result.estimate, 40);
  assert.ok(result.low < 40 && result.high > 40);
  // RC-001 appears in the drills, even though it is outside the core track.
  const amazon = forecast({ attempts, company: "amazon" }, now);
  assert.deepEqual([amazon.n, amazon.solved], [1, 0]);
  assert.equal(
    forecast({ attempts: [row(66, 1)], company: "amazon" }, now).n,
    1,
  );
});
test("weekly reports split calendar boundaries, assisted rounds, review and mock activity", () => {
  const attempts = [
    row(1, 7),
    row(1, 6, "accepted"),
    { ...row(2, 0, "helped"), mockReport: {} },
  ];
  const [current, previous] = weekly({ attempts, history: [row(1, 3)] }, now);
  assert.deepEqual(
    [
      current.rounds,
      current.rate,
      current.accepted,
      current.mocks,
      current.reviews,
      current.minutes,
    ],
    [2, 50, 1, 1, 1, 3],
  );
  assert.equal(previous.rate, 100);
  assert.equal(weekly({}, now)[0].rate, null);
});
test("project follow-ups use the chosen project and first response", () => {
  const q = technical(
    "Implemented a Redis cache for the website",
    "Our Kafka consumer processed 100 events",
  );
  assert.equal(q.area, "Caching");
  assert.match(q.questions[1], /duplicate/);
  assert.match(q.questions[2], /baseline/);
});
test("peer signaling rejects media and mismatched or malformed codes", () => {
  for (const raw of [
    "no",
    JSON.stringify({ type: "answer", sdp: "m=application" }),
    JSON.stringify({ type: "offer", sdp: "m=application\nm=audio" }),
  ])
    assert.throws(() => readSignal(raw, "offer"));
});
test("device review requires a separate download choice and releases model on failure", async (t) => {
  let destroyed = 0;

  const previous = Object.getOwnPropertyDescriptor(globalThis, "LanguageModel");
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "LanguageModel", previous);
    else delete globalThis.LanguageModel;
  });
  const args = [
    catalogById.get("rc-001"),
    { code: "x" },
    new AbortController().signal,
  ];
  globalThis.LanguageModel = { availability: async () => "unavailable" };
  await assert.rejects(reviewSubmission(...args), /unavailable/);
  globalThis.LanguageModel = {
    availability: async () => "downloadable",
    create: async () => ({
      prompt: async () => {
        throw Error("failed");
      },
      destroy() {
        destroyed++;
      },
    }),
  };
  await assert.rejects(reviewSubmission(...args), /download/);
  await assert.rejects(reviewSubmission(...args, true), /failed/);
  assert.equal(destroyed, 1);
});
test("corrupt simulation drafts cannot break the studio", () => {
  assert.equal(
    readSimulation(
      '{"stage":3,"id":"rc-001","outcome":"verified","design":[],"story":[]}',
    ),
    null,
  );
  assert.equal(readSimulation("broken"), null);
});
