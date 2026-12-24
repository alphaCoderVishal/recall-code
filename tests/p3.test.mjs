import assert from "node:assert/strict";
import test from "node:test";
import { catalogById, packData, unpackData } from "../src/catalog.js";
import { companies, stepDone } from "../src/companies.js";
import { phases, companyView } from "../src/company-views.js";
import { topics } from "../src/behavior.js";
import { cases } from "../src/design-cases.js";
import {
  estimates,
  estimateCheck,
  diagramReview,
  contractReview,
} from "../src/design-lab.js";
import { designExercise, exercises, validDesign } from "../src/design.js";
import { emptyDiagram, place, connect } from "../src/diagram.js";
import { escapeHTML } from "../src/prep-views.js";
import { validateData } from "../src/model.js";

const base = { version: 1, cards: [], questions: [], history: [] };
test("each company has a complete roadmap, stable practice IDs and shared completion", () => {
  const ids = new Set();
  assert.ok(Object.keys(companies).length >= 8);
  for (const [company, c] of Object.entries(companies)) {
    const groups = phases(c);
    assert.deepEqual(
      groups.map(([, g]) => g.length),
      [c.steps.length, 5, 3],
    );
    assert.deepEqual(
      groups[2][1].map((s) => s.kind),
      ["coding", "design", "story"],
    );
    const all = groups.flatMap(([, g]) => g);
    assert.equal(new Set(all.map((s) => s.kind + s.id)).size, all.length);
    for (const s of all) {
      assert.ok(s.goal?.length >= 20);
      if (s.kind === "coding") {
        ids.add(s.id);
        assert.ok(catalogById.has(s.id) && s.minutes > 0 && s.minutes <= 120);
        assert.equal(
          stepDone({ attempts: [{ id: s.id, outcome: "helped" }] }, s),
          false,
        );
        assert.equal(
          stepDone(
            { attempts: [{ id: s.id, outcome: "accepted", hint: true }] },
            s,
          ),
          false,
        );
        assert.equal(
          stepDone({ attempts: [{ id: s.id, outcome: "accepted" }] }, s),
          true,
        );
      } else if (s.kind === "story") assert.ok(topics[s.id]);
      else assert.ok(exercises.some((e) => e.id === s.id));
    }
    const data = validateData({ ...base, company });
    assert.equal(unpackData(packData(data)).company, company);
    assert.doesNotMatch(companyView(data), /undefined/);
  }
  assert.ok(ids.size >= 46);
});
test("every system exercise has a working drill, example path and two trade-offs", () => {
  assert.equal(exercises.length, new Set(exercises.map((t) => t.id)).size);
  for (const t of exercises) {
    assert.equal(t.steps.length, 3);
    assert.ok(
      t.steps.every((step) => step.length === 4 && step.every(Boolean)),
    );
    const s = cases[t.id];
    if (t.kind === "Low-level design") {
      assert.equal(s, undefined);
      continue;
    }
    assert.equal(s.path.length, 5);
    assert.equal(s.choices.length, 2);
    assert.notEqual(s.choices[0][1], s.choices[1][1]);
    const normal = estimates(t.id),
      surge = estimates(t.id, { surge: "double", copies: "one" });
    assert.equal(normal.rps * 2, surge.rps);
    assert.ok(Math.abs(normal.gb - 3 * surge.gb) < 1e-6);
  }
});
test("capacity compares decimal GB and peak rates, including minute windows and near misses", () => {
  assert.equal(estimates("links").gb, 450);
  assert.equal(Math.round(estimates("links").rps), 57870);
  assert.equal(Math.round(estimates("queue").rps), 16667);
  assert.equal(estimateCheck("105", 100), "Within 5% of the estimate.");
  assert.equal(estimateCheck("94", 100), "Too low.");
  assert.equal(estimateCheck("106", 100), "Too high.");
  for (const v of ["-100", "Infinity", "0", "12GB", ""])
    assert.doesNotMatch(estimateCheck(v, 100), /Within/);
});
test("diagram traversal respects edge direction, ignores notes and terminates on cycles", () => {
  const g = emptyDiagram();
  for (const kind of ["client", "service", "database", "note"])
    place(g, kind, 100, 200);
  connect(g, 1, 2);
  connect(g, 2, 1);
  connect(g, 3, 2);
  connect(g, 1, 4);
  connect(g, 4, 3);
  assert.match(diagramReview(g), /1 component is unreachable/);
  connect(g, 2, 3);
  assert.match(diagramReview(g), /All components/);
  assert.match(diagramReview(null), /Draw/);
});
test("contract feedback checks coverage without treating sample wording as required", () => {
  const r = contractReview(cases.feed, {
    endpoint: "POST /timeline",
    response: "200 OK",
    key: "id",
  });
  assert.match(r.api, /differs/);
  assert.match(r.response, /failure/);
  assert.match(r.model, /lookup/);
  const good = contractReview(cases.feed, {
    endpoint: "GET /timeline",
    response: "200 or 400",
    key: "id",
    index: "id,ts",
  });
  assert.match(good.api, /matches/);
  assert.match(good.response, /included/);
});
test("bounded drill fields survive snapshots and old records remain valid", () => {
  const record = {
    id: "links",
    answers: ["", "", ""],
    checks: [false, false, false],
    complete: false,
  };
  const lab = {
    endpoint: '"><script>bad()</script>',
    rps: "59000",
    choice: "1",
    copies: "one",
  };
  const data = validateData({ ...base, designs: [{ ...record, lab }] });
  assert.deepEqual(unpackData(packData(data)).designs, data.designs);
  assert.doesNotMatch(designExercise(data, "links", escapeHTML), /<script>/);
  assert.ok(validDesign([record]));
  for (const invalid of [
    null,
    [],
    { foo: "1" },
    { choice: "2" },
    { copies: 1 },
    { rps: "1".repeat(19) },
    { endpoint: "x".repeat(401) },
  ])
    assert.equal(validDesign([{ ...record, lab: invalid }]), false);
  assert.equal(validDesign([{ ...record, id: "cache", lab }]), false);
});
