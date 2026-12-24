import { strict as assert } from "node:assert";
import { readFile, writeFile } from "node:fs/promises";
import { readCatalog } from "./catalog.mjs";
import { briefFor, casesFor } from "../src/briefs.js";
import { legacyIds } from "../src/legacy-ids.js";

const rows = await readCatalog();
assert.equal(rows.length, 250);
const seen = new Map();
const checked = [];
// Editorial review of the c015ff1 release. These flags indicate where to
// investigate provenance. They are not findings that anyone copied a work.
const familiarExamples = new Set([
  2, 3, 4, 10, 13, 15, 18, 20, 26, 27, 28, 30, 31, 32, 34, 37, 39, 40, 41, 42,
  43, 44, 45, 48, 49, 50, 61, 63, 64, 65, 66, 67, 72, 74, 75, 76, 77, 78, 80,
  81, 82, 83, 84, 85, 90, 96, 97, 98, 99, 106, 107, 109, 115, 117, 122, 124,
  125, 126, 130, 133, 135, 136, 138, 140, 141, 142, 160, 174, 176, 178, 183,
  184, 187, 190, 191, 197, 200, 208, 210, 211, 212, 213, 214, 215, 216, 217,
  218, 219, 220, 221, 222, 223, 225, 226, 227, 228, 230, 231, 232, 233, 234,
  235, 236, 241, 242, 243, 244, 245, 248, 250,
]);
const themeReview = new Map([
  [47, "fruit baskets"],
  [61, "eating-rate method"],
  [63, "bouquets"],
  [64, "placement API"],
  [69, "arrow method"],
  [77, "candy allocation"],
  [78, "child-matching method"],
  [79, "height queue"],
  [81, "rescue boats"],
  [142, "stone collision"],
  [174, "province story"],
  [176, "orange method"],
  [177, "mutation narrative"],
  [178, "ladder method"],
  [179, "snakes and ladders"],
  [180, "lock narrative"],
  [193, "named oceans"],
  [210, "robbery method"],
  [211, "robbery method"],
  [231, "coin method"],
  [246, "external public problem reference"],
]);
const opened = new Set();
for (const section of ["arrays", "structures", "graph-dp"]) {
  const history = await readFile(
    new URL("../docs/research-" + section + ".md", import.meta.url),
    "utf8",
  );
  for (const [, slug] of history.matchAll(
    /leetcode\.com\/problems\/([^/\s)]+)/g,
  )) {
    const record = legacyIds.find(
      ([, key]) => key.replaceAll("-", "") === slug.replaceAll("-", ""),
    );
    assert.ok(record, "Unmapped research reference " + slug);
    opened.add(record[2]);
  }
}
assert.equal(opened.size, 119);
const direct = new Set([...familiarExamples, ...themeReview.keys()]);
const remaining = rows.filter(
  (q) => !direct.has(q.number) && opened.has(q.id),
).length;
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
  assert.equal(q.context, b.task);
  const [[input, expected]] = b.examples;
  assert.equal(
    q.examples,
    ["Input", input, "Output", expected, b.why].join("\n"),
    q.id + " guide example",
  );
  for (const card of q.cards.filter((c) => c.type === "Algorithm steps")) {
    assert.ok(card.front.endsWith("\n" + input), q.id + " trace input");
    assert.equal(card.back, expected + "\n\n" + b.why, q.id + " trace result");
  }
  assert.doesNotMatch(
    JSON.stringify([q, b]),
    /\bLC \d+|ADOBECODEBANC|abcabcbb|AABABBA|eidbaooo|cbaebabacd|nagaram|abbaca|rabbbit|catsandog|ababcbacadefegdehijhklij|1432219|snakesAndLadders|orangesRotting|pacificAtlantic|minEatingSpeed|lastStoneWeight|current public problem/i,
    q.id,
  );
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
      opened.has(id) ? "Yes" : "Unrecorded",
      [
        familiarExamples.has(q.number) ? "Familiar sample" : null,
        themeReview.get(q.number),
      ]
        .filter(Boolean)
        .join(" + ") ||
        (opened.has(id) ? "Source history only" : "General review"),
      "Rewritten",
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
    " practice examples. All 250 task statements, 500 sample inputs and their answers, and 250 worked explanations were prepared afresh. Guides and trace cards share those examples. Stable IDs, core algorithms, compatible input formats, applicable constraints and project-authored reference implementations were retained. Selected narratives, methods and labs also changed.",
  "",
  "## What needed attention in the previous release?",
  "",
  "Baseline [c015ff1](https://github.com/alphaCoderVishal/recall-code/tree/c015ff1). The review used the local curriculum, prior research notes and editorial recognition of familiar examples. No external question bank was fetched or used as a rewrite template.",
  "",
  "- " +
    direct.size +
    " exercises were prioritized for recognizable example patterns or distinctive story and API references. Short numeric examples can coincide independently. A flag is a precaution.",
  "- " +
    remaining +
    " further exercises had a documented source-page visit without a specific example or story flag.",
  "- " +
    (rows.length - direct.size - remaining) +
    " others received the same rewrite. Unrecorded means that the research notes do not document an individual page visit.",
  "",
  "The source column records " +
    opened.size +
    " historical page visits, including visits returning only limited metadata. It overlaps the editorial flags. The previous authors describe writing the explanations and solutions for RecallCode. This review did not independently verify each contribution or compare all third-party solutions.",
  "",
  "## Commercial review still needed",
  "",
  "[WIPO’s copyright overview](https://www.wipo.int/en/web/copyright) distinguishes ideas from expression. [LeetCode’s terms](https://leetcode.com/terms/) separately address questions, solutions, automated collection and direct competition. Review applicability, past access, the selection and ordering of the collection, and contributor rights with counsel before charging customers. The historical mapping still supports personal imports and restores. This is a revision of the existing collection, not an independently sourced selection of 250 algorithms.",
  "",
  "## Scope and limitations",
  "",
  "The automated check inspects each guide, interview brief, prompt collection, Java implementation and local test program for external links, platform identifiers and submission instructions. It checks that each ID maps to the expected exercise, each card has the current title, and runner examples match the brief. It rejects exact duplicates within the collection after case and whitespace normalization for titles, slugs, tasks, context, paired examples, example explanations, approaches, pitfalls, follow-ups, programs and Java test bodies.",
  "",
  "The [original research record](research.md) describes sources consulted and the limits of the earlier review. The migration table retains historical identifiers and slugs for restoring progress and matching user-provided input. The shipped exercises run without a third-party problem service. External resources are optional.",
  "",
  "This is an internal content and provenance review. It cannot establish copyright ownership or licensing, exclude similarity to outside material, or verify that every earlier author wrote independently. No third-party bank was scraped for comparison. Before relying on commercial rights, review the provenance of any disputed material with counsel. Remove or replace content when rights cannot be established.",
  "",
  "Run `npm run audit:catalog` to regenerate the table. CI runs `npm run audit:catalog -- --check` and `npm run test:java`. The Java checks exercise the two published samples per question through method adapters and run separate edge cases. They do not prove general correctness.",
  "",
  "ID | Exercise | Level | Cards | Examples | Source page opened | Earlier review signal | Task and samples",
  "--- | --- | --- | ---: | ---: | --- | --- | ---",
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
