import test from "node:test";
import assert from "node:assert/strict";
import { readCatalog } from "../scripts/catalog.mjs";
import { problemPage } from "../scripts/problem-page.mjs";
import { briefFor, casesFor, promptFor, renderBrief } from "../src/briefs.js";
import { hintPanel } from "../src/mock-coach.js";
import { patterns } from "../src/catalog/patterns.js";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
test("Every guide explains both runner cases and names its pattern only in study or assisted mode", async () => {
  const questions = await readCatalog();
  assert.equal(Object.keys(patterns).length, questions.length);
  assert.equal(new Set(questions.map((q) => q.secondExplanation)).size, 250);
  for (const q of questions) {
    const brief = briefFor(q),
      page = problemPage(q, esc);
    assert.ok(
      q.pattern.length > 2 &&
        q.clue.length >= 25 &&
        q.secondExplanation.length >= 20,
      q.id,
    );
    assert.equal((page.match(/class="sample-reason"/g) || []).length, 2, q.id);
    for (const value of [
      brief.task,
      brief.output,
      brief.limits,
      brief.why,
      q.secondExplanation,
      q.pattern,
      q.clue,
      q.code,
      q.timeComplexity,
      q.spaceComplexity,
      q.pitfall,
    ])
      assert.ok(page.includes(esc(value)), q.id + " " + value);
    for (const { input, expected } of casesFor(q.id)) {
      assert.ok(
        page.includes(esc(input)) && page.includes(esc(expected)),
        q.id,
      );
    }
    assert.ok(promptFor(q).includes(q.secondExplanation));
    assert.ok(!renderBrief(q, esc, false).includes(q.secondExplanation));
    assert.ok(!hintPanel(q, {}, esc).includes(esc(q.clue)));
    assert.ok(hintPanel(q, { hint: true }, esc).includes(esc(q.clue)));
  }
});
