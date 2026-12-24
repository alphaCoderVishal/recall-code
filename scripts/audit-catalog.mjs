import { strict as assert } from "node:assert";
import { readFile, writeFile } from "node:fs/promises";
import { readCatalog } from "./catalog.mjs";
import { briefFor, casesFor } from "../src/briefs.js";
import { legacyIds } from "../src/legacy-ids.js";

const rows = await readCatalog();
assert.equal(rows.length, 250);
const seen = new Map();
const checked = [];
const actions = new Map([
  [1, "New target-pair examples"],
  [8, "Removed submission instructions"],
  [9, "Removed submission instructions"],
  [61, "Queue capacity scenario"],
  [64, "Sensor placement scenario"],
  [69, "Service windows scenario"],
  [78, "Memory allocation scenario"],
  [176, "Network propagation scenario"],
  [210, "Slot allocation scenario"],
  [211, "Circular slot allocation scenario"],
  [231, "Token removal scenario"],
]);
for (const [i, q] of rows.entries()) {
  const b = briefFor(q);
  const [, slug, id] = legacyIds[i];
  assert.equal(q.id, id);
  assert.equal(q.number, i + 1);
  assert.equal(id, "rc-" + String(q.number).padStart(3, "0"));
  assert.notEqual(q.slug, slug);
  assert.ok(!("url" in q || "sourceUrl" in q));
  assert.doesNotMatch(
    JSON.stringify([q, b]),
    /https?:\/\/|leetcode|neetcode|premium editorial|\blc-\d+|submit (?:it |this )?to |platform judge/i,
    q.id,
  );
  assert.equal(b.examples.length, 2);
  assert.deepEqual(
    casesFor(q.id).map((c) => [c.input, c.expected]),
    b.examples,
  );
  assert.ok(b.input.length && b.output && b.limits && b.why);
  assert.ok(
    q.cards.length >= 3 &&
      q.cards.every((c) => c.front.startsWith(q.title + ":") && c.back.trim()),
  );
  const fields = {
    id,
    title: q.title,
    slug: q.slug,
    context: q.context,
    task: b.task,
    examples: JSON.stringify(b.examples),
    why: b.why,
    solution: q.solution,
    followUp: q.followUp,
    pitfall: q.pitfall,
    code: q.code,
    test: q.testCode,
  };
  for (const [key, value] of Object.entries(fields)) {
    assert.ok(value?.trim(), q.id + " missing " + key);
    const signature =
      key + " " + value.toLowerCase().replace(/\s+/g, " ").trim();
    assert.ok(
      !seen.has(signature),
      q.id + " repeats " + key + " from " + seen.get(signature),
    );
    seen.set(signature, id);
  }
  checked.push(
    [
      id.toUpperCase(),
      q.title,
      q.difficulty,
      q.cards.length,
      b.examples.length,
      actions.get(q.number) ?? "Retitled",
    ].join(" | "),
  );
}
const report = [
  "# RecallCode curriculum audit",
  "",
  "The release review covers all " +
    rows.length +
    " exercises, " +
    rows.reduce((n, q) => n + q.cards.length, 0) +
    " recall cards and " +
    rows.length * 2 +
    " practice examples. Every row received a new title, native ID and slug. Platform URLs were removed from the curriculum. The last column highlights additional changes.",
  "",
  "## Scope and limitations",
  "",
  "The automated check inspects each guide, interview brief, prompt collection, Java implementation and local test program for external links, platform identifiers and submission instructions. It checks that each ID maps to the expected exercise, each card has the current title, and runner examples match the brief. It rejects exact duplicates within the collection after case and whitespace normalization for titles, slugs, tasks, context, paired examples, example explanations, approaches, pitfalls, follow-ups, programs and Java test bodies.",
  "",
  "The [original research record](research.md) describes sources consulted and the limits of the earlier review. The migration table retains historical identifiers and slugs for restoring progress and matching user-provided input. The shipped exercises run without a third-party problem service. External resources are optional.",
  "",
  "This is an internal content and provenance review. It cannot establish copyright ownership or licensing, exclude similarity to outside material, or verify that every earlier author wrote independently. No third-party bank was scraped for comparison. Before relying on commercial rights, review the provenance of any disputed material with counsel. Remove or replace content when rights cannot be established.",
  "",
  "Run `npm run audit:catalog` to regenerate the table. CI runs `npm run audit:catalog -- --check` and checks the Java programs separately.",
  "",
  "ID | Exercise | Level | Cards | Examples | Review",
  "--- | --- | --- | ---: | ---: | ---",
  ...checked,
  "",
].join("\n");
const path = new URL("../docs/catalog-audit.md", import.meta.url);
if (process.argv.includes("--check")) {
  if ((await readFile(path, "utf8")).replaceAll("\r\n", "\n") !== report)
    throw Error(
      "Catalog report changed. Run npm run audit:catalog and inspect the differences.",
    );
} else await writeFile(path, report);
console.log(report.split("\n")[2]);
