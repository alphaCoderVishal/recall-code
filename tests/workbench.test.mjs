import test from "node:test";
import assert from "node:assert/strict";
import catalog from "../src/catalog-data.js";
import bank from "../judge/cases.json" with { type: "json" };
import { judge } from "../judge/check.js";
import { starter } from "../src/starters.js";
import { submit } from "../src/submit.js";
import { verdict, casesFor, languages, resultsText } from "../src/runner.js";
import { assessment, startRound, finishRound } from "../src/round.js";
import { readiness } from "../src/prep.js";
import { readRoute } from "../src/routes.js";

const origin = "https://example.test",
  id = "rc-001";
const request = (body, from = origin) =>
  new Request(origin + "/api/judge", {
    method: "POST",
    headers: { "Content-Type": "application/json", origin: from },
    body: JSON.stringify(body),
  });
const body = { id, code: "print(7)", language: "Python" };
const list = [{ name: "cpython-3.12.1", language: "Python" }];
const match = (cases, stdin) => cases.find((c) => c.input === stdin)?.expected;
test("all 250 exercises have distinct unseen cases and three starter programs", () => {
  assert.deepEqual(Object.keys(bank).sort(), catalog.map((q) => q.id).sort());
  for (const q of catalog) {
    const entries = bank[q.id];
    assert.equal(entries.length, 2);
    assert.equal(
      new Set([
        ...entries.map((r) => r[0]),
        ...casesFor(q.id).map((c) => c.input),
      ]).size,
      4,
      q.id,
    );
    for (const [input, output] of entries) assert.ok(input && output);
    for (const language of languages) {
      const code = starter(q, language);
      assert.match(code, /solve\(/);
      assert.match(code, /RC_METRICS/);
      assert.match(code, /Return:/);
    }
  }
});
test("server grades both cases, never echoing hidden inputs or diagnostics", async () => {
  for (const state of ["Wrong answer", "Execution error", "Accepted"]) {
    let calls = 0;
    const res = await judge(request(body), async (url, opts) => {
      if (url.endsWith("list.json")) return Response.json(list);
      const { code, stdin, save } = JSON.parse(opts.body);
      assert.equal(code, body.code);
      assert.equal(save, false);
      const [input, answer] = bank[id][calls++];
      assert.equal(stdin, input);
      return Response.json({
        status: state === "Execution error" ? "1" : "0",
        program_output: state === "Accepted" ? answer : "private",
        program_error: stdin,
      });
    });
    assert.deepEqual(await res.json(), {
      state,
      total: 2,
      passed: state === "Accepted" ? 2 : 0,
    });
    assert.equal(calls, state === "Accepted" ? 2 : 1);
  }
});
test("judge rejects bad requests and reports provider outages separately", async () => {
  let calls = 0;
  const offline = async () => {
    calls++;
    throw Error("offline");
  };
  for (const invalid of [
    { id: "__proto__" },
    { code: " " },
    { language: "JS" },
    { code: "x".repeat(50001) },
  ])
    assert.equal(
      (await judge(request({ ...body, ...invalid }), offline)).status,
      400,
    );
  assert.equal(
    (await judge(request(body, "https://elsewhere.test"), offline)).status,
    403,
  );
  assert.equal(calls, 0);
  assert.equal((await judge(request(body), offline)).status, 503);
});
test("submitting ignores edited tests and requires both stages for hidden credit", async () => {
  const r = startRound(id, 5);
  r.language = "Python";
  r.draft = body.code;
  r.cases = [{ input: "fake", expected: "7" }];
  let calls = 0,
    mode = "fail";
  const mock = async (url, opts) => {
    if (url.endsWith("list.json")) return Response.json(list);
    if (url === "/api/judge") {
      calls++;
      return Response.json(
        mode === "bad"
          ? { state: "Accepted", total: 2, passed: 1 }
          : { state: "Accepted", total: 2, passed: 2 },
      );
    }
    const answer = match(casesFor(id), JSON.parse(opts.body).stdin);
    assert.ok(answer);
    return Response.json({
      status: "0",
      program_output: mode === "fail" ? "7" : answer,
    });
  };
  const run = () => submit(r, undefined, () => {}, mock);
  assert.equal((await run()).state, "Wrong answer");
  assert.equal(calls, 0);
  mode = "bad";
  await assert.rejects(run(), /Invalid judge/);
  mode = "ok";
  const result = await run();
  finishRound(r);
  assert.throws(() => assessment(r, "accepted"));
  r.sampleCheck = result.check;
  assert.equal(readiness([assessment(r, "accepted")]).independent, 1);
  r.hint = true;
  assert.throws(() => assessment(r, "accepted"));
});
test("unknown routes safely fall back and failed samples explain mismatches", () => {
  assert.equal(readRoute("#/other").screen, "dashboard");
  assert.equal(readRoute("#/catalog?page=-1").page, 0);
  assert.match(
    resultsText({
      compiler: "demo",
      results: [{ state: "Failed", expected: "3 4", output: "3 9" }],
    }),
    /value 2/,
  );
});

test("judge uses Workers-compatible manual redirects and stops on a 3xx", async () => {
  const calls = [];
  const result = await judge(request(body), async (url, options) => {
    // Workers only accepts manual and follow. Redirects must never receive code.
    calls.push([new URL(url).pathname, options.redirect]);
    if (!options.body) return Response.json(list);
    return Response.redirect("https://elsewhere.test/", 307);
  });
  assert.equal(result.status, 503);
  assert.deepEqual(calls, [
    ["/api/list.json", "manual"],
    ["/api/compile.json", "manual"],
  ]);
});

test("ordered group mutations agree through sample runner and hidden judge", async () => {
  let changed = 0,
    mutants = 0,
    missed = 0;
  for (const id of ["rc-198", "rc-201", "rc-208"]) {
    const cases = [
      ...bank[id],
      ...casesFor(id).map((c) => [c.input, c.expected]),
    ];
    for (const [input, expected] of cases) {
      const a = JSON.parse(expected);
      if (a.some((g) => new Set(g).size > 1)) changed++;
      const i = a.findIndex((g) => new Set(g).size > 1);
      const faults = [
        a.slice(1),
        [...a, a[0]],
        ...(i < 0 ? [] : [a.map((g, j) => (j === i ? [...g].reverse() : g))]),
      ];
      if (!a.length) faults.splice(0, 1);
      for (const [rows, pass] of [
        [[...a].reverse(), true],
        ...faults.map((r) => [r, false]),
      ]) {
        const output = JSON.stringify(rows);
        const ok =
          verdict(
            { status: "0", program_output: output },
            expected,
            id,
            input,
            "Python",
          ).state === "Passed";
        if (!pass) {
          mutants++;
          if (ok) missed++;
        }
        assert.equal(ok, pass, id);
        if (!bank[id].some(([x]) => x === input)) continue;
        const res = await judge(request({ ...body, id }), async (url, opts) => {
          if (url.endsWith("list.json")) return Response.json(list);
          const { stdin } = JSON.parse(opts.body);
          return Response.json({
            status: "0",
            program_output:
              stdin === input ? output : bank[id].find(([x]) => x === stdin)[1],
          });
        });
        assert.equal(
          (await res.json()).state,
          pass ? "Accepted" : "Wrong answer",
        );
      }
    }
  }
  console.log("Ordered group faults", mutants, "missed", missed);
  assert.equal(changed, 7);
});
