import test from "node:test";
import assert from "node:assert/strict";
import { readCatalog } from "../scripts/catalog.mjs";
import {
  catalog,
  catalogQuestion,
  enrollQuestion,
  packData,
  unpackData,
} from "../src/catalog.js";
import { legacyIds } from "../src/legacy-ids.js";
import { practiceDays, streakSummary } from "../src/streak.js";
import { parseSolved, importSolved } from "../src/import-solved.js";
import { validateData } from "../src/model.js";
import { loadRound } from "../src/round.js";
import { briefFor, casesFor } from "../src/briefs.js";
import { SyncStore } from "../src/sync-store.js";

const empty = { version: 1, questions: [], cards: [], history: [] };
const at = new Date(2026, 11, 24, 10).getTime();

function oldProgress() {
  let state = empty;
  const ids = new Map();
  for (const [n, slug, id] of legacyIds) {
    ids.set(id, "lc-" + n);
    state = enrollQuestion(state, id, at);
  }
  const questions = state.questions.map((q, i) => {
    const [number, slug] = legacyIds[i];
    return {
      ...q,
      id: "lc-" + number,
      catalogId: "lc-" + number,
      catalogVersion: "2026-10-20",
      title: slug.split("-").join(" "),
      url: "https://leetcode.com/problems/" + slug + "/",
    };
  });
  questions[0].notes = "my private note";
  questions[1].title = "My own name";
  questions[2].url = "https://example.com/my-notes";
  const cards = state.cards.map((c, i) => {
    const old = ids.get(c.questionId);
    return {
      ...c,
      questionId: old,
      id: c.id.replace(c.questionId, old),
      catalogCard: c.catalogCard.replace(c.questionId, old),
      reviews: 2,
      lapses: i % 2,
      interval: i + 1,
      due: at + i * 1000,
      suspended: i % 7 === 0,
    };
  });
  cards[1].front = "Custom recall question";
  cards[2].back = "Custom answer";
  const attempts = questions.map((q, i) => ({
    id: q.id,
    minutes: 5,
    seconds: 60,
    at: at + i,
    hint: false,
    outcome: "solo",
  }));
  const history = cards.map((c, i) => ({
    cardId: c.id,
    at: at + i,
    rating: "Good",
  }));
  return {
    ...state,
    questions,
    cards,
    attempts,
    history,
    leetcode: questions.map((q) => q.id),
    practiceDays: ["2026-12-22", "2026-12-23", "2026-12-24"],
    weeklyGoal: 5,
  };
}
test("all 250 native exercises are self-contained and have unambiguous migration keys", async () => {
  const source = await readCatalog();
  assert.equal(new Set(legacyIds.map(([n]) => n)).size, 250);
  assert.equal(new Set(legacyIds.map(([, s]) => s)).size, 250);
  assert.equal(new Set(legacyIds.map(([, , id]) => id)).size, 250);
  assert.deepEqual(
    legacyIds.map(([, , id]) => id),
    source.map((q) => q.id),
  );
  for (const q of source) {
    assert.doesNotMatch(
      JSON.stringify([q, briefFor(q)]),
      /leetcode|https?:\/\/|\blc-\d/i,
    );
    assert.equal(catalogQuestion(q).url, "");
    assert.deepEqual(
      casesFor(q.id).map(({ input, expected }) => [input, expected]),
      briefFor(q).examples,
    );
    assert.equal(parseSolved(q.id, empty).matches[0].id, q.id);
    assert.equal(parseSolved(q.title, empty).matches[0].id, q.id);
  }
});
test("legacy full backups and compact snapshots retain all schedules, user edits, attempts and streaks", () => {
  const original = oldProgress();
  const compact = {
    ...original,
    format: "catalog-snapshot-v1",
    catalogVersion: "2026-10-20",
    questions: original.questions.map(
      ({ catalogId, notes, title, url }, i) => ({
        $catalog: catalogId,
        ...(i === 0 ? { notes } : i === 1 ? { title } : i === 2 ? { url } : {}),
      }),
    ),
    cards: original.cards.map(({ front, back, type, ...c }, i) => ({
      ...c,
      ...(i === 1 ? { front } : i === 2 ? { back } : {}),
    })),
  };
  for (const migrated of [validateData(original), unpackData(compact)]) {
    assert.equal(migrated.cards.length, 916);
    assert.deepEqual(
      migrated.questions.map((q) => q.catalogId),
      catalog.map((q) => q.id),
    );
    assert.deepEqual(
      migrated.imported,
      catalog.map((q) => q.id),
    );
    assert.deepEqual(
      migrated.attempts.map((a) => a.id),
      migrated.imported,
    );
    assert.equal(migrated.questions[0].title, "Target Pair");
    assert.equal(migrated.questions[0].url, "");
    assert.equal(migrated.questions[0].notes, "my private note");
    assert.equal(migrated.questions[1].title, "My own name");
    assert.equal(migrated.questions[2].url, "https://example.com/my-notes");
    assert.equal(migrated.cards[1].front, "Custom recall question");
    assert.equal(migrated.cards[2].back, "Custom answer");
    assert.deepEqual(migrated.history, original.history);
    assert.deepEqual(streakSummary(migrated, at), streakSummary(original, at));
    assert.deepEqual(practiceDays(migrated), original.practiceDays);
    for (const [i, c] of migrated.cards.entries()) {
      const before = original.cards[i];
      for (const k of [
        "id",
        "questionId",
        "due",
        "interval",
        "lapses",
        "reviews",
        "ease",
        "suspended",
      ])
        assert.equal(c[k], before[k]);
      assert.equal(
        c.catalogCard.split(":")[0],
        migrated.questions.find((q) => q.id === c.questionId).catalogId,
      );
    }
    const restored = unpackData(JSON.parse(JSON.stringify(packData(migrated))));
    for (const key of [
      "questions",
      "cards",
      "history",
      "attempts",
      "practiceDays",
      "weeklyGoal",
      "imported",
    ])
      assert.deepEqual(restored[key], migrated[key]);
    assert.equal(importSolved(migrated, catalog).cards.length, 916);
    assert.deepEqual(validateData(migrated), migrated);
  }
  assert.equal(original.questions[0].catalogId, "lc-1");
  assert.throws(() => validateData({ ...original, leetcode: ["lc-99999"] }));
});
test("saved offline account cache and an active interview upgrade independently", async () => {
  const data = oldProgress();
  const storage = {
    getItem: () => JSON.stringify({ data, revision: 1, dirty: false }),
    setItem: () => {},
  };
  let local;
  const store = new SyncStore({
    storage,
    validate: validateData,
    remote: {
      read: async () => {
        throw Error("offline");
      },
    },
    onData: (s) => (local = s),
  });
  await store.connect("test", empty);
  assert.equal(local.attempts[0].id, "rc-001");
  assert.equal(local.history.length, 916);
  const before = globalThis.sessionStorage;
  try {
    globalThis.sessionStorage = {
      getItem: () =>
        JSON.stringify({
          id: "lc-704",
          minutes: 30,
          start: Date.now(),
          hint: true,
          draft: "user work",
        }),
    };
    const draft = loadRound(null);
    assert.equal(draft.id, "rc-050");
    assert.equal(draft.draft, "user work");
    assert.equal(draft.hint, true);
  } finally {
    if (before) globalThis.sessionStorage = before;
    else delete globalThis.sessionStorage;
  }
});
test("imports support multiple sites, previous URLs, native IDs and safe unknowns", () => {
  const list = [
    "https://cses.fi/problemset/task/1634/",
    "https://www.hackerrank.com/challenges/balanced-brackets/problem",
    "https://leetcode.com/problems/two-sum/",
    "RC-050",
    "RC-001",
    "https://unknown.example/problems/two-sum",
    "https://cses.fi/problemset/task/99999/",
  ];
  const result = parseSolved(list.join("\n"), empty);
  assert.deepEqual(
    result.matches.map((q) => q.id),
    ["rc-212", "rc-112", "rc-001", "rc-050"],
  );
  assert.equal(result.unmatched, 2);
  assert.equal(result.duplicates, 1);
  const foreign = parseSolved(
    "platform,id,title,status\nOther,1,Unrelated,Accepted\nOther,1,Balanced Brackets,AC",
    empty,
  );
  assert.deepEqual(
    foreign.matches.map((q) => q.id),
    ["rc-112"],
  );
  assert.deepEqual(
    legacyIds.map(
      ([n, slug]) =>
        parseSolved("https://leetcode.com/problems/" + slug + "/", empty)
          .matches[0]?.id,
    ),
    catalog.map((q) => q.id),
  );
});
