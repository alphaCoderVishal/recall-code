import {
  results,
  verdictFor,
  independentSolve as success,
} from "./evidence.js";
export { results, resultOf } from "./evidence.js";
const levels = ["Easy", "Medium", "Hard"];
const tag = (q) => q.tags.split(", ")[0];
const timeFor = { Easy: 20, Medium: 30, Hard: 45 };

// Repetitions of a single problem cannot move someone up a level.
export function calibration(
  data,
  catalog,
  level = "Adaptive",
  imported = false,
) {
  const byId = new Map(catalog.map((q) => [q.id, q]));
  const latest = new Map();
  for (const a of (data.attempts ?? []).slice().reverse()) {
    if (a.outcome === "solo" || !byId.has(a.id) || latest.has(a.id)) continue;
    latest.set(a.id, a);
    if (latest.size === 5) break;
  }
  const recent = [...latest.values()];
  const base = data.plan?.experience === "4+ years" ? 1 : 0;
  const tier = (a) => levels.indexOf(byId.get(a.id).difficulty);
  const wins = recent.filter(success);
  const solid = levels.reduce(
    (best, _, i) => (wins.filter((a) => tier(a) >= i).length >= 2 ? i : best),
    -1,
  );
  const struggling =
    recent.length >= 2 && recent.slice(0, 2).every((a) => !success(a));
  const index = struggling
    ? Math.max(0, tier(recent[0]) - 1)
    : Math.max(base, Math.min(2, solid + 1));
  const reason = struggling
    ? "Two recent rounds needed another attempt. Rebuild consistency before moving up."
    : solid >= 0
      ? "You solved two different problems at " +
        levels[solid] +
        " or above without hints."
      : base
        ? "Start at Medium based on your experience."
        : "Build a baseline with two different hint-free solves.";
  const available = catalog.filter(
    (q) => !imported || data.imported?.includes(q.id),
  );
  const nearest = levels
    .filter((d) => available.some((q) => q.difficulty === d))
    .sort(
      (a, b) =>
        Math.abs(levels.indexOf(a) - index) -
        Math.abs(levels.indexOf(b) - index),
    )[0];
  const chosen = level === "Adaptive" ? nearest : level;
  const pool = available.filter(
    (q) => chosen === "Mixed" || q.difficulty === chosen,
  );
  const minutes = timeFor[chosen] ?? 30;
  const explanation =
    level === "Adaptive"
      ? chosen !== levels[index] && chosen
        ? "Closest available level in this collection. " + reason
        : reason
      : "You chose this difficulty. Switch to Adaptive for a recommendation.";
  return { pool, chosen, minutes, explanation, recent };
}

export function chooseProblem(plan, data, catalog, random = Math.random) {
  const { pool, recent } = plan;
  if (!pool.length) return;
  const tried = new Set(data.attempts?.map((a) => a.id));
  const fresh = pool.filter((q) => !tried.has(q.id));
  let options = fresh.length ? fresh : pool;
  const previous = data.attempts?.at(-1)?.id;
  if (options.length > 1) options = options.filter((q) => q.id !== previous);
  const weak = new Set(
    recent
      .filter((a) => !success(a))
      .map((a) => tag(catalog.find((q) => q.id === a.id))),
  );
  const practice = options.filter((q) => weak.has(tag(q)));
  if (practice.length) options = practice;
  return options[Math.floor(random() * options.length)];
}

export function recommendation(plan, minutes) {
  if (!plan.pool.length)
    return "No questions match this selection. Choose another source or difficulty.";
  return (
    plan.chosen +
    " · " +
    (Number(minutes) || plan.minutes) +
    " min · " +
    plan.pool.length +
    " available. " +
    plan.explanation
  );
}

export function hintSteps(q) {
  return [
    ["Pattern hint", q.clue ? q.pattern + " — " + q.clue : q.tags],
    ["Watch for", q.pitfall],
    ["Approach", q.solution],
  ];
}

export function hintPanel(q, r, esc) {
  const count = r.hint ? r.hintCount || 1 : 0;
  const steps = hintSteps(q);
  return `<div class="hint-steps">${steps
    .slice(0, count)
    .map(
      ([label, body], i) =>
        `<p class="hint"><strong>${i + 1}. ${label}</strong> · ${esc(body)}</p>`,
    )
    .join("")}
 ${count < 3 ? `<button data-action="hint">${count ? "Reveal " + (count === 1 ? "pitfall" : "approach") : "Reveal hint"}</button>` : ""}
 <p class="small muted">${count}/3 hints used. ${count ? "This round counts as assisted practice." : "The first hint explains the pattern. Revealing any hint rules out independent credit."}</p></div>`;
}

export function openingFor(q) {
  return {
    Easy: "Talk me through your approach. What do you need to remember as you process the input?",
    Medium:
      "Compare a simple approach with your plan. Which constraint drives your choice, and what must stay true as you work?",
    Hard: "Start with a baseline and identify its bottleneck. What invariant makes your improvement correct, and what input would stress it?",
  }[q.difficulty];
}

const prompts = {
  sort: "You sort the data here. What ordering does the next step assume, and how does sorting change the time bound?",
  map: "What does each entry represent? Walk through a repeated key and bound the number of entries.",
  set: "Which duplicates can you safely discard here? What is the maximum number of distinct entries?",
  heap: "What should be at the top of this heap after each update? Bound the cost of one update.",
  queue:
    "What order must these elements leave the queue in? How large could the queue get?",
  search:
    "Which part of the search range can you discard, and how do you ensure the range shrinks?",
  dp: "Define one state and its base case. Which earlier states must still be available when it changes?",
  loop: "What stays true after each iteration? Give a worst-case bound on how often this loop runs.",
  branch:
    "Show an input on each side of this condition. What happens exactly at the boundary?",
  return:
    "Trace the values that reach this return. Which input makes the result hardest to justify?",
  output:
    "Trace how the printed value is computed. Does the output format handle a boundary input?",
  general:
    "Which operation dominates your implementation? Trace it on a boundary input and predict the output.",
};
const patterns = [
  ["sort", /\b(?:sort|sorted|stable_sort)\s*\(/],
  ["heap", /\b(?:PriorityQueue|priority_queue|heapq|heappush|heappop)\b/],
  ["queue", /\b(?:deque|ArrayDeque|Queue|queue|popleft|offer)\b/],
  [
    "map",
    /\b(?:HashMap|Map|unordered_map|map|dict|defaultdict|Counter)\b|=\s*\{\s*\}/,
  ],
  ["set", /\b(?:HashSet|Set|unordered_set|set)\b/],
  ["search", /\b(?:mid|middle|bisect_left|lower_bound|binarySearch)\b/],
  ["dp", /\b(?:dp|memo|cache)\s*[\[.=]/],
  ["loop", /\b(?:for|while)\s*(?:\(|\s)/],
  ["branch", /\bif\s*(?:\(|\s)/],
  ["return", /\breturn\s+[^;]+/],
  ["output", /\b(?:print|println|cout)\b/],
];

// These are discussion prompts from recognizable constructs, not code execution.
export function codeQuestion(r) {
  if (!r.draft?.trim()) return null;
  const source = r.draft.split("\n");
  const marker = source.findIndex((line) =>
    /^\s*(?:#|\/\/) RC solution/.test(line),
  );
  const generated = marker >= 0 || r.draft.includes("RC_METRICS");
  const solve = source.findIndex((line) =>
    /^\s*(?:def|static String|string) solve\(/.test(line),
  );
  const main = source.findIndex((line) =>
    /^\s*(?:public static void main|int main\(|if __name__ ==)/.test(line),
  );
  const lines = source.map((s, i) => {
    if (
      generated &&
      solve >= 0 &&
      (i <= (marker >= 0 ? marker : solve) ||
        i === solve ||
        (main >= 0 && i >= main) ||
        /^\s*return "";?\s*$/.test(s))
    )
      return "";
    const clean = s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "");
    if (
      /^\s*(?:#include\b|import\b|from\s+\S+\s+import\b|if __name__\b)/.test(
        clean,
      )
    )
      return "";
    if (/^\s*for\s*\(int x; row >> x;/.test(clean)) return "";
    return (
      r.language === "Python" ? clean.split("#")[0] : clean.split("//")[0]
    ).trim();
  });
  const prefix =
    {
      hidden: "The examples passed but a hidden check failed. ",
      incorrect: "An example failed. ",
      error: "Execution failed. Start with the diagnostic. ",
      accepted: "All four checks passed. ",
    }[verdictFor(r)] ?? "";
  for (const [kind, re] of patterns) {
    const line = lines.findIndex(
      (s) =>
        re.test(s) &&
        !/\b(?:RC_METRICS|istringstream|getline|lines\.push_back|Scanner|System\.nanoTime|String\[\] lines|Arrays\.stream\(lines|map\(int,\s*lines)\b/.test(
          s,
        ),
    );
    if (line !== -1)
      return {
        kind,
        line: line + 1,
        excerpt: source[line].trim().slice(0, 150),
        question: prefix + prompts[kind],
      };
  }
  return {
    kind: "general",
    question:
      prefix +
      (generated
        ? "Describe your algorithm. What invariant makes it correct?"
        : prompts.general),
  };
}

// Preserve the actual matches only while displaying this tab's draft.
export function excerpts(text) {
  const reason = text.match(
    /\b(?:because|therefore|invariant|ensures?|guarantees?|always|maintain|induction|so that|since|implies|otherwise)\b[ \t]+(?!example\b)(?:[a-z_]\w*[ \t]+){2}[a-z_]\w*[^.!?\n]{0,90}/i,
  )?.[0];
  const example = text.match(
    /\[[^\]\n]{0,80}\]|\b(?:empty|zero|duplicates?|negative|overflow|single|minimum|maximum)\b(?:[ \t]+\w+){0,3}|(?:input|example)[ \t]*[:=][ \t]*[^\n.]{1,75}/i,
  )?.[0];
  const trace = text.match(
    /(?:\[[^\]\n]{0,80}\]|\b(?:empty|zero|duplicates?|negative|overflow|single|minimum|maximum)\b|(?:input|example)\s*[:=])[^.!?\n]{0,85}?(?:→|->|\b(?:returns?|prints?|outputs?|expect(?:ed)?)\b)[ \t:=]+(?:-?\d+|true|false|null|none|\[[^\]\n]{0,60}\]|"[^"\n]{0,60}")/i,
  )?.[0];
  const bound = String.raw`(?:O\s*\([^)\n]{1,45}\)|constant|linear|quadratic|logarithmic)`;
  const stated = (label) =>
    text.match(
      new RegExp(
        String.raw`(?:\b${bound}\s+(?:extra\s+|auxiliary\s+)?${label}\b|\b${label}\s*(?:(?:complexity|is|takes|of|costs?|=|:)\s*){0,3}${bound})`,
        "i",
      ),
    )?.[0];
  return {
    reason,
    example,
    trace,
    time: stated("(?:time|runtime|operations?)"),
    space: stated("(?:space|memory|storage)"),
  };
}

export function communication(text) {
  return Object.fromEntries(
    Object.entries(excerpts(text)).map(([key, value]) => [key, !!value]),
  );
}

export function discussionText(r) {
  return [
    ...r.turns.map((t) => t.answer),
    r.codeDiscussed ? r.codeAnswer : "",
  ].join("\n");
}

export function summary(r) {
  const text = discussionText(r);
  return {
    verdict: verdictFor(r),
    hints: r.hint ? r.hintCount || 1 : 0,
    replies: r.turns.length,
    discussion: !!r.codeDiscussed,
    focus: codeQuestion(r)?.kind ?? "none",
    ...communication(text),
  };
}
export function validSummary(m, hint) {
  return (
    !!m &&
    Object.keys(m).length === 10 &&
    results.includes(m.verdict) &&
    Number.isInteger(m.hints) &&
    m.hints >= 0 &&
    m.hints <= 3 &&
    Boolean(m.hints) === hint &&
    Number.isInteger(m.replies) &&
    m.replies >= 0 &&
    m.replies <= 3 &&
    typeof m.focus === "string" &&
    (m.focus === "none" || Object.hasOwn(prompts, m.focus)) &&
    ["discussion", "reason", "example", "trace", "time", "space"].every(
      (k) => typeof m[k] === "boolean",
    )
  );
}
