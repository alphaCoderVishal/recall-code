import test from "node:test";
import assert from "node:assert/strict";
import { bugs, deck } from "../src/bugs.js";
import { scoreStore, utcDay, mergeScores } from "../src/daily-store.js";
import { retention, patterns, prioritize } from "../src/retention.js";
import { dateKey } from "../src/prep.js";
test("150 unique challenges rotate with a two-week cooldown and progress in difficulty", () => {
  assert.ok(new Set(bugs.map((q) => q[2])).size >= 150);
  for (const q of bugs) assert.equal(new Set(q.slice(3, 6)).size, 3);
  const seen = new Map();
  for (let day = 21000; day < 21365; day++) {
    const batch = deck(day);
    assert.deepEqual(
      batch.map((c) => c.tier),
      [0, 0, 1, 1, 2],
    );
    for (const { q } of batch) {
      assert.ok(day - (seen.get(q) || 0) >= 14);
      seen.set(q, day);
    }
  }
  assert.equal(seen.size, bugs.length);
});
test("offline scores stay scoped to their owner through switches and simultaneous saves", async () => {
  const map = new Map(),
    store = scoreStore({
      getItem: (k) => map.get(k),
      setItem: (k, v) => map.set(k, v),
      removeItem: (k) => map.delete(k),
    });
  const day = utcDay(),
    scores = (n) => ({ [day]: n });
  let id = "a";
  const client = {
    auth: { getSession: async () => ({ data: { session: { user: { id } } } }) },
    rpc: async () => {
      throw Error("offline");
    },
  };
  store.save(id, scores(2));
  store.save(null, scores(4));
  await assert.rejects(store.sync(client, id), /offline/);
  assert.deepEqual(store.read("b"), {});
  client.rpc = async () => {
    id = "b";
    return { data: scores(3) };
  };
  await assert.rejects(store.sync(client, id), /Session changed/);
  assert.deepEqual(store.read("a"), scores(2));
  assert.deepEqual(store.read("b"), {});
  id = "a";
  client.rpc = async (_, params) => {
    assert.equal(params.p_account, id);
    assert.deepEqual(params.p_scores, scores(2));
    store.save(id, scores(5));
    return { data: scores(3) };
  };
  assert.deepEqual(await store.sync(client, id), scores(5));
  assert.deepEqual(store.read(), scores(4));
  assert.deepEqual(mergeScores({}, scores(4), day - 1), {});
});
test("retention uses one observation per solved problem and prioritizes later misses", () => {
  const now = Date.now(),
    a = (n, outcome) => ({ id: "rc-001", at: now + n * 86400000, outcome });
  const attempts = [
    a(-35, "verified"),
    a(-34, "verified"),
    a(-25, "missed"),
    a(-4, "verified"),
    a(-2, "helped"),
  ];
  assert.deepEqual(retention(attempts, 7), [attempts[2]]);
  assert.deepEqual(retention(attempts, 30), [attempts[3]]);
  assert.deepEqual(patterns(attempts), []);
  const pick = prioritize(
    { attempts },
    [{ ...attempts.at(-1), due: dateKey(now) }],
    now,
  );
  assert.match(pick.reason, /miss after/);
  assert.match(pick.reason, /assisted/);
});
