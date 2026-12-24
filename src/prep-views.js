import { renderBrief } from "./briefs.js";
import { editorPanel } from "./runner.js";
import { interviewPanel } from "./interviewer.js";
import {
  tracks,
  levels,
  budgets,
  dateKey,
  dailyPlan,
  readiness,
  outcomes,
} from "./prep.js";
import { catalogById } from "./catalog.js";
export const escapeHTML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const duration = (s) =>
  [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
const shortDate = (d) =>
  new Date(d + "T12:00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
const start = (q, minutes, label = "Start round", style = "primary") =>
  `<button class="${style}" data-action="start-round" data-id="${q.id}" data-value="${minutes}">${label}</button>`;
const navigate = (key, label, style = "") =>
  `<button class="${style}" data-action="navigate" data-value="${key}">${label}</button>`;
const choose = (values, current, unit = "") =>
  values
    .map(
      (value) =>
        `<option value="${value}" ${value === current ? "selected" : ""}>${value}${unit}</option>`,
    )
    .join("");
const editPlan = `<button data-action="plan">Edit plan</button>`;
export function planForm(p) {
  return `<p>Choose a target and we’ll build a daily coding schedule. You can adjust it anytime.</p>
  <div class="form-grid">
  <label>Target role<select name="role">${choose(Object.keys(tracks), p?.role)}</select></label>
  <label>Experience<select name="experience">${choose(levels, p?.experience)}</select></label>
  <label>Interview date<input type="date" name="date" required min="${dateKey()}" value="${p?.date ?? dateKey(Date.now(), 30)}"></label>
  <label>Daily coding time<select name="minutes">${choose(budgets, p?.minutes ?? 45, " minutes")}</select></label></div>
  <p class="muted small">Your role guides topic selection. Your experience sets the starting difficulty. In the final ten days, the plan shifts toward timed mock interviews.</p>`;
}
export function landing() {
  return `<div class="prep landing"><section class="intro">
  <div><div class="eyebrow kicker">SDE INTERVIEW PREP</div>
  <h1>Stop forgetting the problems <em>you solve.</em></h1>
  <p>Practice coding interviews against the clock. RecallCode brings back the problems you missed and tracks what you can solve on your own.</p>
  <div class="actions"><button class="primary" data-action="plan">Build my plan <span aria-hidden="true">→</span></button>${start(catalogById.get("lc-121"), 5, "Try a 5-minute interview", "")}</div>
  <small>Start as a guest. No sign-up required.</small></div>
  <article class="challenge">
  <div class="split"><span class="eyebrow">QUICK CHALLENGE</span><span class="terminal-dots" aria-hidden="true">● ● ●</span></div>
  <h2>Can you spot the bug?</h2>
  <p>Find two distinct indices whose values add up to 6.</p>
  <div class="array" aria-label="Input array 3, 3, 7, 9">${[3, 3, 7, 9].map((n, i) => `<span>${n}<small>${i}</small></span>`).join("")}</div>
  <pre><span>01</span>  <b>for</b> i, x in enumerate(nums):
<span>02</span>    seen[x] = i
<span>03</span>    <b>if</b> 6 - x in seen:
<span>04</span>      <b>return</b> [seen[6 - x], i]</pre>
  <p>Starting with an empty map, what does this return?</p>
  <div class="answers">${["[0, 1]", "[0, 0]", "[1, 2]"].map((a, i) => `<button data-action="quiz" data-value="${i}">${a}</button>`).join("")}</div>
  <div class="quiz-note" aria-live="polite"></div></article></section>
  <section class="benefits">${[
    [
      "01",
      "Plan around your interview",
      "Pick a role, date and daily time budget. Start each day with a short list.",
    ],
    [
      "02",
      "Solve without clues",
      "Write Java, Python or C++ in a timed round. Run test cases and explain your decisions.",
    ],
    [
      "03",
      "Revisit weak spots",
      "Retry missed problems tomorrow. Check your recall again after 3, 7, 14 and 30 days.",
    ],
  ]
    .map(
      ([num, title, copy]) =>
        `<article><span>${num}</span><h2>${title}</h2><p>${copy}</p></article>`,
    )
    .join("")}</section></div>`;
}
export function quiz(button) {
  const box = button.closest(".challenge");
  for (const b of box.querySelectorAll("button"))
    b.setAttribute("aria-pressed", String(b === button));
  box.querySelector(".quiz-note").textContent =
    (button.dataset.value === "1" ? "Correct! " : "It returns [0, 0]. ") +
    "The first 3 finds itself. Look up the complement before inserting the current index.";
}
const pct = (count, total) =>
  total ? Math.round((count * 100) / total) + "%" : "—";
export function metrics(stats) {
  const items = [
    [
      "Independent solves",
      stats.independent,
      "Problems solved solo on the latest try",
    ],
    [
      "Solo rate",
      pct(stats.solved, stats.total),
      `${stats.solved} of ${stats.total} timed attempts`,
    ],
    [
      "Retention",
      pct(stats.kept, stats.retests),
      `${stats.kept} of ${stats.retests} later-day retests after a solo solve`,
    ],
    [
      "Average solve time",
      stats.average === null ? "—" : duration(stats.average),
      "Independent attempts · mm:ss",
    ],
  ];
  return `<div class="metrics">${items.map(([title, value, note]) => `<article><div>${title}</div><strong>${value}</strong><small>${note}</small></article>`).join("")}</div>`;
}
function topicPanel(stats) {
  return `<section class="sheet"><h2>Topic performance</h2><p class="muted small">Independent solves by primary topic, weakest first.</p>
    ${stats.groups.map((g) => `<div class="topic-line"><div class="split"><strong>${g.name}</strong><span>${g.solved}/${g.total} · ${pct(g.solved, g.total)}</span></div><progress aria-label="${g.name}" value="${g.solved}" max="${g.total}"></progress></div>`).join("") || `<p>Finish a round to see where you need more practice.</p>`}</section>`;
}
function revisionPanel(stats) {
  return `<section class="sheet"><h2>Smart revision</h2><p class="muted small">${stats.due.length} due · Missed and assisted problems come back first.</p>
   ${
     [...stats.schedule]
       .sort((a, b) => a.due.localeCompare(b.due))
       .map(
         (a) =>
           `<div class="task"><div><strong>${escapeHTML(a.q.title)}</strong><small>${a.streak ? "Retention check" : "Retry"} · ${a.due <= dateKey() ? "Due now" : shortDate(a.due)}</small></div>${a.due <= dateKey() ? start(a.q, a.minutes, "Retry") : ""}</div>`,
       )
       .join("") || "Your next review dates will appear here."
   }</section>`;
}
export function dashboard(data, due) {
  if (!data.plan) return landing();
  const p = data.plan,
    { days, phase, done, stats, tasks, used, focus, target } = dailyPlan(data);
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">${p.role} · ${p.experience}</div>
    <h1>${days < 0 ? "Set your next interview" : days === 0 ? "Interview day" : `${days} day${days === 1 ? "" : "s"} until your interview`}</h1>
    <p class="muted">${shortDate(p.date)} · ${p.minutes} min/day · ${days < 0 ? "Plan ended" : phase}</p></div>${editPlan}</div>
    ${metrics(stats)}<div class="prep-grid"><div class="stacked"><section class="sheet">
    <div class="split"><h2>Today’s coding plan</h2><span class="badge">${Math.min(used, p.minutes)} / ${p.minutes} min</span></div>
    <p class="muted small">Each completed round counts its full time slot.</p>
    ${done.map((a) => `<div class="task done"><div>✓ ${escapeHTML(catalogById.get(a.id).title)}<small>${outcomes[a.outcome]}</small></div><span>${a.minutes} min</span></div>`).join("")}
    ${tasks.map(({ q, reason, minutes }, i) => `<div class="task"><div><strong>${reason}</strong><small>${q.difficulty} · ${minutes} min</small></div>${start(q, minutes, i ? "Start round" : "Start practice")}</div>`).join("") || `<p>${days < 0 ? "Update your interview date to continue." : used >= p.minutes ? "Daily goal complete. Come back tomorrow for your next round." : "All available problems are scheduled for later review."}</p>`}
    <div class="task"><div>Flashcard warm-up<small>${due} due · Optional, outside coding time</small></div>${navigate("review", "Review cards")}</div>
    </section><section class="sheet"><h2>Your preparation path</h2><p>${focus.slice(0, 4).join(" · ")}</p>
    <p class="muted small">Aim for ${target} problems. Weak topics and due retries take priority.</p>
    ${["Pattern practice", "Mock interviews", "Final review"].map((label, i) => `<div class="task ${phase === label && days >= 0 ? "current" : ""}"><strong>${label}</strong><small>${["11+ days left", "4–10 days left", "Last 3 days"][i]}</small></div>`).join("")}</section></div>
    <div class="stacked">${topicPanel(stats)}${revisionPanel(stats)}</div></div>
    <p class="muted small">Readiness is based on self-assessed timed rounds. View Progress for details.</p></div>`;
}

export function interviewLobby(data) {
  const stats = readiness(data.attempts);
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">INTERVIEW MODE</div>
  <h1>Practice under pressure</h1><p class="muted">One problem. A running clock. Your choice of language.</p></div>
  ${data.plan ? editPlan : '<button data-action="plan">Build my plan</button>'}</div>
  <div class="prep-grid"><div class="stacked"><section class="sheet"><h2>Blind coding round</h2>
  <p>Explain your approach, write code and check edge cases. The title, topic and solution stay hidden until you finish.</p>
  ${data.leetcode?.length ? `<label>Problem source<select id="round-source"><option value="all">All catalog problems</option><option value="leetcode">Imported LeetCode solves (${data.leetcode.length})</option></select></label>` : '<button class="quiet" data-action="leetcode">Import LeetCode solves</button>'}
  <div class="form-grid"><label>Difficulty<select id="round-level">${choose(["Mixed", "Easy", "Medium", "Hard"], "Mixed")}</select></label>
  <label>Time limit<select id="round-length">${choose([5, 15, 20, 30, 45, 60], 30, " minutes")}</select></label></div>
  <p class="muted small">The timer keeps running on reload. Run sample tests with Wandbox or keep your code in this tab. The mock interviewer adds three rounds of reasoning questions.</p>
  <div class="actions"><button class="primary" data-action="random-round">Start interview</button><button data-action="random-round" data-value="mock">Start mock interview</button></div></section>
  <section class="sheet"><h2>Practice beyond algorithms</h2><p>Sketch scalable systems, model classes and defend your design decisions.</p><button data-action="navigate" data-value="design">Explore design exercises</button></section>
  ${revisionPanel(stats)}</div>${topicPanel(stats)}</div></div>`;
}
export function report(data) {
  const stats = readiness(data.attempts);
  return `<div class="prep report"><div class="page-heading"><div><div class="eyebrow kicker">TIMED INTERVIEWS</div><h1>Interview readiness</h1>
  <p class="muted">Based on self-assessed coding rounds, separate from flashcard ratings.</p></div>${navigate("interviews", "Take an interview", "primary")}</div>
  ${metrics(stats)}<div class="prep-grid">${topicPanel(stats)}<section class="sheet"><h2>Recent rounds</h2>
  ${
    (data.attempts ?? [])
      .slice(-10)
      .reverse()
      .map(
        (a) =>
          `<div class="task"><div><strong>${escapeHTML(catalogById.get(a.id).title)}</strong><small>${outcomes[a.outcome]} · ${duration(a.seconds)} · ${shortDate(dateKey(a.at))}</small></div><button data-action="preview-catalog" data-id="${a.id}">Study guide</button></div>`,
      )
      .join("") || "No timed rounds yet."
  }</section></div></div>`;
}
export function roundView(r) {
  const q = catalogById.get(r.id);
  const finished = r.finished != null;
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">${finished ? "ROUND REVIEW" : "TIMED INTERVIEW"} · ${q.difficulty}</div><h1>${finished ? escapeHTML(q.title) : "Coding challenge"}</h1></div>
    ${finished ? `<span class="badge">${r.timeout ? "Time expired" : duration(r.seconds) + " elapsed"}</span>` : `<div class="actions"><span role="timer" class="clock">${duration(Math.max(0, Math.ceil((r.end - Date.now()) / 1000)))}</span><button data-action="leave-round">End early</button></div>`}</div>
    <div class="prep-grid solving"><div class="stacked"><section class="sheet"><h2>Problem</h2>${renderBrief(q, escapeHTML)}
    ${
      finished
        ? `<h3>Worked example</h3><p>${escapeHTML(q.examples)}</p><h3>Approach</h3><p>${escapeHTML(q.solution)}</p>
      <p><strong>Time</strong> ${escapeHTML(q.timeComplexity)} · <strong>Space</strong> ${escapeHTML(q.spaceComplexity)}</p><h3>Common mistake</h3><p>${escapeHTML(q.pitfall)}</p>
      <details><summary>Reference Java solution</summary><p class="small muted">This shows the core method. Your standalone program also needs input parsing and output formatting.</p><pre class="code">${escapeHTML(q.code)}</pre></details>
      <h3>Interview follow-up</h3><p>${escapeHTML(q.followUp)}</p>`
        : `<h3>Before you finish</h3><ol><li>Restate the task and clarify any assumptions.</li><li>Write a standalone program that reads standard input and prints the requested output.</li><li>Test a boundary case and explain time and space costs.</li></ol>
    ${r.hint ? `<p class="hint">Pattern hint · ${escapeHTML(q.tags)}</p>` : '<button data-action="hint">Reveal hint</button><p class="muted small">Using a hint rules out an independent solve.</p>'}`
    }</section>
    ${r.mock ? interviewPanel(r, escapeHTML) : finished ? "" : '<button data-action="enable-mock">Add mock interviewer</button>'}</div>
    <div class="stacked">${finished ? `<section class="sheet"><label>Your answer · ${escapeHTML(r.language)}<textarea id="draft" readonly>${escapeHTML(r.draft)}</textarea></label></section>` : editorPanel(r, escapeHTML)}
    ${
      finished
        ? `<section class="sheet"><h2>${r.timeout ? "Time’s up" : "How did you do?"}</h2><p>${r.timeout ? "Save this timeout to schedule a retry tomorrow." : "Compare your answer with the guide. Check correctness, complexity and edge cases before rating yourself."}</p>
    <div class="actions">${(r.timeout ? ["timeout"] : r.hint ? ["helped", "missed"] : r.draft.trim() ? ["solo", "helped", "missed"] : ["missed"]).map((key, i) => `<button class="${i === 0 ? "primary" : ""}" data-action="assess" data-value="${key}">${key === "timeout" ? "Save timeout" : outcomes[key]}</button>`).join("")}</div>
    <p class="muted small">Only your result and timing are saved. Saving closes the draft.</p><button class="quiet" data-action="leave-round">Discard round</button></section>`
        : ""
    }</div></div></div>`;
}
