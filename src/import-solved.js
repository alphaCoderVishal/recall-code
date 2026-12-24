import Papa from "papaparse";
import { catalog, enrolledQuestion, enrollQuestion } from "./catalog.js";

const normalize = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const index = new Map();
for (const q of catalog) {
  for (const key of [q.number, q.title, q.slug, q.id])
    index.set(normalize(key), q);
}
function findProblem(value) {
  if (typeof value !== "string" && typeof value !== "number") return;
  const text = String(value).trim();
  if (/^https?:/i.test(text)) {
    try {
      const url = new URL(text);
      return /^(www\.)?leetcode\.(com|cn)$/.test(url.hostname)
        ? index.get(
            normalize(url.pathname.match(/^\/problems\/([^/]+)/)?.[1] ?? ""),
          )
        : undefined;
    } catch {
      return;
    }
  }
  const num = text.match(/^#?(\d+)(?:[.)\s:-]|$)/);
  return index.get(normalize(text)) || (num && index.get(num[1]));
}
const fields = [
  "problemid",
  "questionfrontendid",
  "frontendquestionid",
  "frontendid",
  "problemnumber",
  "number",
  "titleslug",
  "slug",
  "url",
  "link",
  "title",
  "problem",
  "question",
  "name",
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
      q = keys.length
        ? keys.map((k) => findProblem(values[k])).find(Boolean)
        : findProblem(values.id);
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
    leetcode: [
      ...new Set([...(data.leetcode ?? []), ...matches.map((q) => q.id)]),
    ],
  };
}
export function openSolvedImport({ openModal, modal, getData, save }) {
  let preview;
  openModal(
    "Import solved LeetCode problems",
    `<p>Paste problem numbers, titles or LeetCode URLs, or choose a CSV, JSON or text file. Only problems in RecallCode’s catalog can be added.</p>
  <label>Solved problems<textarea id="solved-input" placeholder="1. Two Sum&#10;https://leetcode.com/problems/valid-parentheses/&#10;704" maxlength="1000000"></textarea></label>
  <label>Choose a file<input id="solved-file" type="file" accept=".csv,.txt,.json,.tsv"></label>
  <p class="small muted">Use one problem per line or a CSV with title, slug or number and an optional status column. Rows without status are treated as solved. No password or cookies needed. Your file stays on this device. Only matched catalog entries and their IDs enter your practice data.</p>
  <div id="import-preview" aria-live="polite"></div>`,
    () => {
      if (preview?.matches.length) {
        if (save(importSolved(getData(), preview.matches))) modal.close();
        return;
      }
      preview = parseSolved(input.value, getData());
      const { matches, skipped, duplicates, unmatched, existing } = preview;
      result.textContent = `${matches.length} matched · ${existing} already in practice · ${duplicates} duplicates · ${unmatched} unmatched · ${skipped} without accepted status. ${matches
        .map((q) => q.title)
        .slice(0, 10)
        .join(", ")}${matches.length > 10 ? "…" : ""}`;
      if (matches.length) {
        submit.textContent = "Import matched problems";
        result.append(document.createElement("p"));
        result.lastChild.textContent =
          "Existing cards and schedules stay intact. Imported solves are available for retesting and do not count toward your sample pass rate.";
      }
    },
  );
  const input = modal.querySelector("#solved-input"),
    result = modal.querySelector("#import-preview"),
    submit = modal.querySelector('[type="submit"]');
  const reset = () => {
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
