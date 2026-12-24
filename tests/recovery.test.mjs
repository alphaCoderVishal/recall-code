import { test } from "node:test";
import assert from "node:assert/strict";
import catalog from "../src/catalog-data.js";
import { codeQuestion } from "../src/mock-coach.js";
import { starter } from "../src/starters.js";
import { forecast, followup } from "../src/insights.js";
import { backtest } from "../scripts/backtest.mjs";
import { pick, remember, summaries } from "../src/coaching-history.js";
import {
  advanceSimulation,
  restoreSimulation,
  clearSimulation,
  key,
} from "../src/simulation.js";
import { creditFor } from "../src/evidence.js";
import { matchesOutput } from "../src/grading.js";
test("750 unedited starters ask about an algorithm, helpers and standalone code still count", () => {
  for (const q of catalog)
    for (const language of ["Python", "Java", "C++"]) {
      const draft = starter(q, language);
      assert.equal(
        codeQuestion({ draft, language }).kind,
        "general",
        q.id + language,
      );
      assert.notEqual(
        codeQuestion({
          draft: draft.replace(
            'return ""',
            language === "Python"
              ? "for item in items: pass"
              : "for(int i=0;i<n;i++){}",
          ),
          language,
        }).kind,
        "general",
      );
    }
  for (const draft of [
    "def helper(a):\n    for x in a: print(x)",
    starter(catalog[0], "Python").replace(
      "if __name__",
      "def helper(a):\n    for x in a: print(x)\nif __name__",
    ),
  ])
    assert.notEqual(
      codeQuestion({ draft, language: "Python" }).kind,
      "general",
    );
});
test("strict numeric groups and scoped legacy evidence", () => {
  for (const id of ["rc-198", "rc-201", "rc-208"]) {
    assert.ok(matchesOutput(id, "", "[[2,10], [1]]", "[[1],[2,10]]"));
    assert.ok(!matchesOutput(id, "", "[[10,2]]", "[[2,10]]"));
    assert.equal(matchesOutput(id, "", "[[2, 2]]", "[[2,2]]"), id === "rc-198");
    const r = { id, draft: "code", language: "Python" };
    r.evidence = { ...r, suite: 1, hidden: "accepted" };
    assert.equal(creditFor(r), undefined);
  }
});
test("closed storage does not mutate simulation or clock, malformed records are isolated", (t) => {
  const state = {
    stage: 1,
    id: "rc-066",
    outcome: "missed",
    seconds: 10,
    start: 42,
    design: ["a", "b", "c"],
    story: ["", "", "", ""],
  };
  const prior = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  t.after(() =>
    prior
      ? Object.defineProperty(globalThis, "sessionStorage", prior)
      : delete globalThis.sessionStorage,
  );
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    get() {
      throw Error();
    },
  });
  assert.equal(advanceSimulation(null, state, 55), false);
  assert.equal(clearSimulation(null), false);
  assert.equal(restoreSimulation(null), null);
  assert.deepEqual([state.stage, state.start], [1, 42]);
  const records = new Map([[key(null), "broken"]]);
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: (k) => records.get(k),
      setItem: (k, v) => records.set(k, v),
    },
  });
  assert.equal(restoreSimulation(null), null);
  assert.ok(advanceSimulation(null, state, 55));
  assert.equal(restoreSimulation(null).designMs, 13);
});
test("selection rotates and summaries exclude answer text", (t) => {
  const first = pick({}),
    next = pick({}, [first]);
  for (const k of ["id", "design", "topic"]) assert.notEqual(first[k], next[k]);
  const records = new Map(),
    prior = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  t.after(() =>
    prior
      ? Object.defineProperty(globalThis, "localStorage", prior)
      : delete globalThis.localStorage,
  );
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k) => records.get(k),
      setItem: (k, v) => records.set(k, v),
      removeItem: (k) => records.delete(k),
    },
  });
  remember(
    "a",
    {
      start: Date.now(),
      design: ["PRIVATE"],
      story: ["", "", "", "PRIVATE"],
      outcome: "missed",
    },
    [],
  );
  assert.equal(summaries("b"), null);
  assert.ok(![...records.values()][0].includes("PRIVATE"));
  assert.equal(summaries("a")[0].completed, 3);
  remember("a", null, null);
  assert.equal(records.size, 0);
});
test("later misses override perfect historical performance for recommendations", () => {
  const now = Date.now(),
    rows = catalog
      .filter((q) => q.difficulty === "Easy")
      .slice(0, 6)
      .map((q) => ({
        id: q.id,
        seconds: 30,
        at: now - 9 * 86400000,
        outcome: "verified",
      }));
  const attempts = [
    ...rows.slice(0, 5),
    ...rows
      .slice(0, 5)
      .map((a) => ({
        ...a,
        at: now - 2 * 86400000,
        outcome: "missed",
        recommended: true,
      })),
  ];
  const f = forecast({ attempts }, now);
  assert.deepEqual([f.estimate, f.latest, f.retained, f.due], [100, 0, 0, 5]);
  assert.ok(f.retry);
  assert.deepEqual(followup([...attempts, { ...rows[0], at: now }]), {
    started: 5,
    retested: 1,
    solved: 1,
  });
  const [b] = backtest({
    attempts: [...attempts, { ...rows[5], at: now, outcome: "missed" }],
  });
  assert.deepEqual([b.n, b.firstBrier, b.recentBrier], [1, 1, 0]);
});
