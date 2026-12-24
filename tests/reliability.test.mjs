import test from "node:test";
import assert from "node:assert/strict";
import { matchesOutput } from "../src/grading.js";
import { catalog } from "../src/catalog.js";
import { casesFor } from "../src/briefs.js";
import { runCases, sampleVerified, verdict } from "../src/runner.js";
import { startRound, finishRound, assessment } from "../src/round.js";
import { readiness, validAttempt } from "../src/prep.js";
import { SyncStore } from "../src/sync-store.js";
import { seedData } from "../src/seed.js";
import { validateData } from "../src/model.js";

test("the grader accepts both published outputs for every exercise", () => {
  for (const { id } of catalog)
    for (const { input, expected } of casesFor(id))
      assert.ok(matchesOutput(id, input, expected, expected), id);
});
test("output comparison respects multiplicity, row boundaries and ordered paths", () => {
  for (const [n, expected, accepted, rejected] of [
    ["rc-135", "2 1", "1 2", "1 1"],
    ["rc-244", "3 5", "5 3", "3 5 3"],
    ["rc-018", "1 2", "2 1", "1"],
    ["rc-004", "eat tea;foo", "foo; tea eat", "eat;tea foo"],
    ["rc-030", "-1 -1 2\n-1 0 1", "-1 0 1\n-1 -1 2", "-1 0 1\n2 -1 -1"],
    ["rc-202", "[[],[1,2]]", "[[2, 1], []]", "[[1,2],[1,2]]"],
    ["rc-190", "[[0,1,3],[0,2,3]]", "[[0,2,3],[0,1,3]]", "[[0,3,1],[0,2,3]]"],
    [
      "rc-136",
      "[[1,3],[2,2],[2,3]]",
      "[[2,2],[1,3],[2,3]]",
      "[[2,3],[2,2],[1,3]]",
    ],
    ["rc-147", "[[1],[2,3]]", "[[1], [2,3]]", "[[1],[3,2]]"],
    ["rc-001", "0 1", "0 1\r\n", "1 0"],
  ]) {
    assert.ok(matchesOutput(n, "", accepted, expected), String(n));
    assert.equal(matchesOutput(n, "", rejected, expected), false, String(n));
  }
});
test("decimal comparisons require all finite numbers in order and within tolerance", () => {
  for (const actual of ["2.500000", "2.5e0", "2.500001"])
    assert.ok(matchesOutput("rc-065", "", actual, "2.5"));
  for (const actual of [
    "2.501",
    "2.5ms",
    "2.5 2.5",
    "NaN",
    "Infinity",
    "1e999",
    "0x2",
  ])
    assert.equal(matchesOutput("rc-065", "", actual, "2.5"), false);
  assert.equal(matchesOutput("rc-134", "", "1.5 1.0", "1 1.5"), false);
  assert.ok(matchesOutput("rc-173", "", "0.2500 -1.0", "0.25 -1"));
  assert.equal(
    verdict({ status: "1", program_output: "2.5" }, "2.5", "rc-065", "").state,
    "Error",
  );
});
test("alternative answers still satisfy the actual problem", () => {
  for (const [n, input, expected, good, bad] of [
    ["rc-227", "babad", "bab", "aba", "bad"],
    ["rc-057", "2 1 3", "0", "2", "1"],
    ["rc-171", "3\n[[1,0]]", "0 1 2", "2 0 1", "2 1 0"],
    [
      "rc-152",
      "1 2 3 4",
      "2 1 3 null null null 4",
      "3 2 4 1",
      "1 null 2 null 3 null 4",
    ],
    ["rc-140", "aabb", "abab", "baba", "abba"],
    ["rc-131", "(a(b)c", "a(b)c", "(ab)c", "(ac)b"],
  ]) {
    assert.ok(matchesOutput(n, input, good, expected), String(n));
    assert.equal(matchesOutput(n, input, bad, expected), false, String(n));
  }
});
test("only successful original runs for this code and language earn verified credit", async () => {
  const r = startRound("rc-135", 5);
  r.draft = "program";
  const request = async (_, opts) => ({
    ok: true,
    json: async () =>
      opts.method
        ? {
            status: "0",
            program_output:
              JSON.parse(opts.body).stdin === "6 9 6 8\n1" ? "6" : "7 5",
          }
        : [{ language: "Java", name: "openjdk-jdk-21" }],
  });
  r.sampleCheck = (await runCases(r, undefined, request)).sampleCheck;
  assert.ok(sampleVerified(r));
  finishRound(r, r.start + 1000);
  const saved = assessment(r, "verified");
  for (const patch of [
    { hint: true },
    { draft: "changed" },
    { language: "Python" },
    { cases: r.cases.slice(1) },
    { timeout: true },
    { sampleCheck: null },
  ])
    assert.throws(() => assessment({ ...r, ...patch }, "verified"));
  assert.ok(!validAttempt({ ...saved, hint: true }));
  for (const cases of [
    r.cases.slice(1),
    [r.cases[1], r.cases[1]],
    r.cases.map((c) => ({ ...c, expected: "" })),
    r.cases.map((c) => ({ ...c, input: "changed" })),
  ])
    assert.equal(
      (await runCases({ ...r, cases }, undefined, request)).sampleCheck,
      null,
    );
  const legacy = { ...saved, outcome: "solo" };
  assert.ok(validAttempt(legacy));
  const stats = readiness([legacy]);
  assert.equal(stats.average, null);
  assert.equal(stats.independent, 0);
  assert.equal(stats.selfAssessed, 1);
  assert.equal(stats.groups[0].solved, 0);
  assert.equal(readiness([saved]).independent, 1);
});
async function sharedTabs() {
  const map = new Map(),
    storage = {
      getItem: (k) => map.get(k) ?? null,
      setItem: (k, v) => map.set(k, v),
    };
  const remote = {
    revision: 1,
    document: seedData(),
    async read() {
      return {
        revision: this.revision,
        document: structuredClone(this.document),
      };
    },
    async write(_, data, rev) {
      if (!this.online) throw Error("offline");
      assert.equal(rev, this.revision);
      this.document = data;
      return ++this.revision;
    },
  };
  const connect = async () => {
    const s = new SyncStore({ storage, remote, validate: validateData });
    await s.connect("account", seedData());
    return s;
  };
  const a = await connect(),
    b = await connect();
  return {
    a,
    b,
    remote,
    connect,
    cached: () => JSON.parse(storage.getItem(a.key())),
  };
}
test("another tab cannot roll back offline progress and a reload can sync it", async () => {
  const { a, b, remote, connect, cached } = await sharedTabs();
  a.save({ ...a.envelope.data, company: "amazon" });
  await a.sync();
  assert.equal(a.status, "offline");
  await b.sync();
  assert.equal(cached().dirty, true);
  assert.equal(cached().data.company, "amazon");
  remote.online = true;
  const reopened = await connect();
  assert.equal(remote.document.company, "amazon");
  assert.equal(reopened.status, "saved");
  a.storageChanged();
  assert.equal(a.envelope.dirty, false);
});
test("a stale direct edit is rejected and the latest snapshot is loaded", async () => {
  const { a, b, cached } = await sharedTabs();
  a.save({ ...a.envelope.data, company: "amazon" });
  await a.sync();
  assert.throws(
    () => b.save({ ...b.envelope.data, company: "spotify" }),
    /another tab/,
  );
  assert.equal(cached().data.company, "amazon");
  assert.equal(b.envelope.data.company, "amazon");
});
test("late reads and conflict decisions recheck shared storage", async () => {
  for (const resolve of [false, true]) {
    const { a, b, remote, cached } = await sharedTabs();
    const read = remote.read.bind(remote);
    const { promise, resolve: release } = Promise.withResolvers();
    remote.read = () => promise;
    const task = resolve ? b.resolve("remote") : b.sync();
    remote.read = read;
    a.save({ ...a.envelope.data, company: "amazon" });
    await a.sync();
    release(await read());
    if (resolve) await assert.rejects(task, /changed/);
    else await task;
    assert.equal(cached().dirty, true);
    assert.equal(cached().data.company, "amazon");
  }
});
test("a late cloud acknowledgement cannot clear another tab's newer edits", async () => {
  const { a, b, remote, cached } = await sharedTabs();
  const started = Promise.withResolvers(),
    pending = Promise.withResolvers();
  remote.write = async () => {
    started.resolve();
    return pending.promise;
  };
  a.save({ ...a.envelope.data, company: "amazon" });
  await started.promise;
  b.storageChanged();
  remote.write = async () => {
    throw Error("offline");
  };
  b.save({ ...b.envelope.data, company: "spotify" });
  await b.sync();
  pending.resolve(2);
  await a.sync();
  assert.equal(cached().dirty, true);
  assert.equal(cached().data.company, "spotify");
});
