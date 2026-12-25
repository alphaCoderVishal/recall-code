import test from "node:test";
import assert from "node:assert/strict";
import { bugs, deck, streak } from "../src/bugs.js";
test("Daily challenges are reproducible and contain five distinct bugs", () => {
  for (let seed = 20000; seed < 20365; seed++) {
    const cards = deck(seed);
    assert.deepEqual(cards, deck(seed));
    assert.equal(new Set(cards.map((c) => c.q)).size, 5);
    for (const { choices, q } of cards) {
      assert.deepEqual(choices.sort(), [3, 4, 5]);
      assert.equal(q.length, 7);
    }
  }
  assert.equal(streak({ 4: 0, 5: 1, 7: 2 }, 6), 2);
  assert.equal(streak({ 1: 5, 3: 0 }, 3), 1);
  assert.equal(streak({}, 3), 0);
});
