import {count} from "./reliability.js";
import Papa from "papaparse";
import { catalog, enrolledQuestion, enrollQuestion } from "./catalog.js";
import { legacyIds } from "./legacy-ids.js";
import { keyOf as normalize, oldNumber } from "./migration.js";

const index = new Map();
const byId = new Map(catalog.map((q) => [q.id, q]));
for (const q of catalog) {
  for (const key of [q.title, q.slug, q.id]) index.set(normalize(key), q);
}
for (const [number, slug, id] of legacyIds) {
  index.set(normalize(slug), byId.get(id));
  index.set("lc" + number, byId.get(id));
}
// User-provided references only. No network requests or account credentials.
const tasks = new Map([
  ["1634", "rc-212"],
  ["1636", "rc-213"],
  ["1640", "rc-001"],
  ["1639", "rc-216"],
]);
const challengeSlugs = new Map([["balanced-brackets", "rc-112"]]);
function findProblem(value) {
  if (typeof value !== "string" && typeof value !== "number") return;
  const text = String(value).trim();
  if (/^https?:/i.test(text)) {
    try {
      const url = new URL(text);
      const host = url.hostname.replace(/^www\./, "");
      const parts = url.pathname.split("/").filter(Boolean);
      if (
        host === "cses.fi" &&
        parts[0] === "problemset" &&
        parts[1] === "task"
      )
        return byId.get(tasks.get(parts[2]));
      const slug = parts[1];
      if (host === "hackerrank.com" && parts[0] === "challenges")
        return byId.get(challengeSlugs.get(slug)) ?? index.get(normalize(slug));
      if (
        (host === "leetcode.com" ||
          host === "leetcode.cn" ||
          host === "neetcode.io" ||
          host === "geeksforgeeks.org") &&
        parts[0] === "problems" &&
        slug
      )
        return (
          index.get(normalize(slug)) ??
          index.get(normalize(slug.replace(/\d{4}$/, "")))
        );
      return undefined;
    } catch {
      return;
    }
  }
  const native = text.match(/^rc[- ]?(\d{1,3})(?:$|\s|[.:])/i);
  if (native) return byId.get("rc-" + native[1].padStart(3, "0"));
  const num = text.match(/^#?(\d+)(?:[.)\s:-]+(.*))?$/);
  return (
    index.get(normalize(text)) ??
    (num &&
      (num[2] ? index.get(normalize(num[2])) : byId.get(oldNumber(num[1]))))
  );
}
const fields = [
  "recallcodeid",
  "url",
  "link",
  "title",
  "name",
  "slug",
  "problemid",
  "questionfrontendid",
  "frontendquestionid",
  "frontendid",
  "problemnumber",
  "number",
  "titleslug",
  "problem",
  "question",
  "id",
];
const accepted = /^(accepted|ac|solved|completed|true|yes|10|1|✓|✅)$/i;
function rowsOf(source) {
  if (/^[\[{]/.test(source)) {
    const obj = JSON.parse(source);
    const list = Array.isArray(obj)
      ? obj
      : (obj.solved ??
        obj.problems ??
        obj.submissions ??
        obj.stat_status_pairs ??
        obj.data?.recentAcSubmissionList);
    if (!Array.isArray(list))
      throw Error("Choose a list of solved problems or submissions.");
    return list;
  }
  const rows = Papa.parse(source, {
    delimiter: source.split(/\r?\n/)[0].includes("\t") ? "\t" : ",",
    skipEmptyLines: "greedy",
  });
  if (rows.errors.length) throw Error("Check the CSV quotes and try again.");
  if (!rows.data.length) return [];
  const headers = rows.data[0].map(normalize);
  if (headers.some((h) => fields.includes(h))) {
    return rows.data
      .slice(1)
      .map((values) =>
        Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""])),
      );
  }
  return rows.data.flatMap((values) => {
    if (
      values.length === 2 &&
      /^(AC|accepted|solved|wrong answer|runtime error|time limit exceeded|failed|attempted|WA|TLE|unsolved)$/i.test(
        values[1].trim(),
      )
    )
      return [{ title: values[0], status: values[1] }];
    return values;
  });
}
export function parseSolved(raw, data) {
  const source = raw.trim();
  if (!source || source.length > 1000000)
    throw Error("Choose a nonempty list up to 1 MB.");
  const rows = rowsOf(source);
  if (rows.length > 25000) throw Error("Use at most 25,000 rows at a time.");
  const found = new Map();
  let skipped = 0,
    unmatched = 0,
    duplicates = 0;
  for (const row of rows) {
    let q;
    if (row && typeof row === "object") {
      const values = Object.fromEntries(
        Object.entries({ ...row.stat, ...row.question, ...row }).map(
          ([k, v]) => [normalize(k), v],
        ),
      );
      const status = [
        "status",
        "statusdisplay",
        "statuscode",
        "verdict",
        "solved",
        "accepted",
      ].find((k) => k in values);
      if (status && !accepted.test(String(values[status]).trim())) {
        skipped++;
        continue;
      }
      const keys = fields.slice(0, -1).filter((k) => values[k] !== undefined);
      const named = keys.filter(
        (k) => !/^#?\d+$/.test(String(values[k]).trim()),
      );
      q = named.length
        ? named.map((k) => findProblem(values[k])).find(Boolean)
        : values.platform
          ? undefined
          : findProblem(values[keys[0] ?? "id"]);
    } else q = findProblem(row);
    if (!q) unmatched++;
    else if (found.has(q.id)) duplicates++;
    else found.set(q.id, q);
  }
  const matches = [...found.values()];
  return {
    matches,
    skipped,
    unmatched,
    duplicates,
    existing: matches.filter((q) => enrolledQuestion(data, q)).length,
  };
}
export function importSolved(data, matches) {
  const next = matches.reduce((state, q) => enrollQuestion(state, q.id), data);
  return {
    ...next,
    imported: [
      ...new Set([...(data.imported ?? []), ...matches.map((q) => q.id)]),
    ],
  };
}
export function openSolvedImport({ openModal, modal, getData, save, direct=false }) {
  let preview;
  openModal(
    "Import solved problems",
    `<p>Paste RecallCode IDs, problem titles or links. You can also import a CSV, TSV, JSON or text file. Check the matches before saving. Related exercises can have different inputs and constraints.</p>
  <label>Solved problems<textarea id="solved-input" placeholder="RC-001&#10;Balanced Brackets&#10;RC-050" maxlength="1000000"></textarea></label>
  <label>Choose a file<input id="solved-file" type="file" accept=".csv,.txt,.json,.tsv"></label>
  <p class="small muted">Use one item per line or columns such as title, url and status. Rows without status count as solved. Use the RC- prefix for RecallCode IDs. Bare numbers use the previous catalog numbering.</p>
  <details><summary>Supported links and privacy</summary><p>Selected CSES and HackerRank links and matching problem slugs from other practice sites are supported. A match suggests a related practice exercise. Inputs and constraints can differ. No site is contacted. Only matched exercises and IDs enter your practice data. Never include credentials.</p></details>
  <div id="import-preview" aria-live="polite"></div>`,
    () => {
      if (preview?.matches.length) {
        finish(direct);
        return;
      }
      count("imports");try{preview=parseSolved(input.value,getData());if(!preview.matches.length)count("importErrors")}catch(e){count("importErrors");throw e}
      const { matches, skipped, duplicates, unmatched, existing } = preview;
      result.textContent = `${matches.length} matched · ${existing} already in practice · ${duplicates} duplicates · ${unmatched} unmatched · ${skipped} without accepted status. ${matches
        .map((q) => q.title)
        .slice(0, 10)
        .join(", ")}${matches.length > 10 ? "…" : ""}`;
      if (matches.length) {
        submit.textContent = direct?"Import and start blind retest":"Import matched problems";
        if(direct){
          const only=document.createElement("button");
          only.type="button";only.id="save-only";only.textContent="Import only";
          only.onclick=()=>finish(false);
          submit.before(only);
        }
        result.append(document.createElement("p"));
        result.lastChild.textContent =
          (direct?'Start a 30-minute round from these matches or save them for later. ':'')+"Existing cards and schedules stay intact. Imported solves are available for retesting and do not count toward your sample pass rate.";
      }
    },
  );
  const input = modal.querySelector("#solved-input"),
    result = modal.querySelector("#import-preview"),
    submit = modal.querySelector('[type="submit"]');
  const finish=launch=>{
    const matches=preview.matches;
    if(save(importSolved(getData(),matches),launch?matches.map(q=>q.id):null))modal.close();
  };
  const reset = () => {
    modal.querySelector("#save-only")?.remove();
    preview = null;
    submit.textContent = "Preview matches";
    result.textContent = "";
    modal.querySelector("#form-error").textContent = "";
  };
  reset();
  input.oninput = reset;
  modal.querySelector("#solved-file").onchange = async (e) => {
    reset();
    input.value = "";
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1000000) {
      result.textContent = "File too large. Use up to 1 MB.";
      return;
    }
    try {
      const text = await file.text();
      if (e.target.files[0] === file) {
        reset();
        input.value = text;
      }
    } catch {
      result.textContent = "Could not read the file.";
    }
  };
}
