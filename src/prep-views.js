import {orderedGroups,suiteVersion} from "./evidence.js";
import { reliabilityPanel } from "./reliability.js";
import { companies } from "./companies.js";
import {
  calibration,
  hintPanel,
  recommendation,
  summary,
} from "./mock-coach.js";
import { renderReport, codeDiscussion } from "./mock-views.js";
import { renderBrief, renderPattern } from "./briefs.js";
import {revision} from "./revision.js";
import { landing } from "./launch.js";
import { creditFor, verdictFor, checkStatus } from "./evidence.js";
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
import { catalog, catalogById } from "./catalog.js";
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
const timeLabel = (seconds) =>
  seconds % 60 ? duration(seconds) + " min:sec" : seconds / 60 + " min";
const taskLabel = (task) =>
  task.mode === "mock" && task.reason !== "Mock interview"
    ? "Mock interview · " + task.reason
    : task.reason;
const start = (
  q,
  minutes,
  label = "Start round",
  style = "primary",
  task = {},
) =>
  `<button class="${style}" data-action="start-round" data-mode="${task.mode ?? "practice"}" data-seconds="${task.seconds ?? minutes * 60}" data-id="${q.id}" data-value="${minutes}">${label}</button>`;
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
  return `<p>Set your target to see what you’ll practice today.</p>
  <div class="form-grid">
  <label>Target role<select name="role">${choose(Object.keys(tracks), p?.role)}</select></label>
  <label>Experience<select name="experience">${choose(levels, p?.experience)}</select></label>
  <label>Interview date<input type="date" name="date" required min="${dateKey()}" value="${p?.date ?? dateKey(Date.now(), 30)}"></label>
  <label>Daily coding time<select name="minutes">${choose(budgets, p?.minutes ?? 45, " minutes")}</select></label></div>
  <label>After due reviews<select name="priority"><option value="company">Prioritize my company track when selected</option><option value="role" ${p?.priority === "role" ? "selected" : ""}>Prioritize my role</option></select></label>
  <div class="plan-preview" aria-live="polite"></div><p class="muted small">Your schedule adjusts after each round. You can change your date or time budget anytime.</p>`;
}
export function planPreview(data, plan) {
  const { days, phase, tasks, remaining, focus } = dailyPlan({ ...data, plan });
  const description = tasks.length
    ? tasks
        .map((task) =>
          [taskLabel(task), task.q.difficulty, timeLabel(task.seconds)].join(
            " · ",
          ),
        )
        .map((label) => "<li>" + label + "</li>")
        .join("")
    : "<li>" +
      (remaining
        ? "All available problems are scheduled for later review."
        : "You’ve completed today’s planned minutes.") +
      "</li>";
  return `<div class="split"><strong>Today’s preview</strong><span>${days === 0 ? "Interview day" : days + " day" + (days === 1 ? "" : "s") + " left"}</span></div>
    <ol>${description}</ol><small>${phase} · ${focus.slice(0, 3).join(", ")}</small>`;
}
const pct = (count, total) =>
  total ? Math.round((count * 100) / total) + "%" : "—";
export function metrics(stats) {
  const items = [
    [
      "Completed",
      stats.completed,
      "Distinct problems ever verified without hints",
    ],
    [
      "Retained",
      stats.retained,
      "Verified again on a later day with no subsequent miss or help",
    ],
    [
      "Verified solves",
      stats.independent,
      "Passed original examples without hints on the latest try",
    ],
    [
      "Sample pass rate",
      pct(stats.solved, stats.total),
      `${stats.solved} of ${stats.total} timed attempts · ${stats.selfAssessed} self-assessed solves`,
    ],
    [
      "Retest pass rate",
      pct(stats.kept, stats.retests),
      `${stats.kept} of ${stats.retests} later-day retests after a verified solve`,
    ],
    [
      "Average solve time",
      stats.average === null ? "—" : duration(stats.average),
      "Verified solves · mm:ss",
    ],
  ];
  return `<div class="metrics">${items.map(([title, value, note]) => `<article><div>${title}</div><strong>${value}</strong><small>${note}</small></article>`).join("")}</div>`;
}
function topicPanel(stats) {
  return `<section class="sheet"><h2>Topic performance</h2><p class="muted small">Sample-verified solves by primary topic, weakest first.</p>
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
  if (!data.plan) return revision(data)||landing();
  const p = data.plan,
    {
      days,
      phase,
      done,
      stats,
      tasks,
      elapsed,
      remainingSeconds,
      focus,
      target,
    } = dailyPlan(data);
  return `<div class="prep dashboard"><div class="page-heading"><div><div class="eyebrow kicker">${p.role} · ${p.experience}</div>
    <h1>${days < 0 ? "Set your next interview" : days === 0 ? "Interview day" : `${days} day${days === 1 ? "" : "s"} until your interview`}</h1>
    <p class="muted">${shortDate(p.date)} · ${p.minutes} min/day · ${days < 0 ? "Plan ended" : phase}</p></div>${editPlan}</div>
    <div class="prep-grid"><div class="stacked"><section class="sheet agenda">
    <div class="split"><h2>Today’s coding plan</h2><span class="badge">${elapsed % 60 ? duration(elapsed) + " / " + duration(p.minutes * 60) : elapsed / 60 + " / " + p.minutes + " min"}</span></div>
    ${data.company ? `<p class="small">Due reviews first, then ${p.priority === "role" ? p.role : companies[data.company].name + " coding steps"}. Change priority in Edit plan.</p>` : ""}
    <progress class="plan-progress" aria-label="Time practiced" max="${p.minutes * 60}" value="${Math.min(elapsed, p.minutes * 60)}"></progress><p class="muted small">${done.length} ${done.length === 1 ? "round" : "rounds"} completed · ${timeLabel(elapsed)} elapsed · ${timeLabel(remainingSeconds)} remaining</p>
    ${done.map((a) => `<div class="task done"><div>✓ ${escapeHTML(catalogById.get(a.id).title)}<small>${outcomes[a.outcome]}</small></div><span>${timeLabel(a.seconds)} of ${timeLabel(a.limitSeconds ?? a.minutes * 60)}</span></div>`).join("")}
    ${tasks.map((task, i) => `<div class="task agenda-item"><span class="sequence">${i + done.length + 1}</span><div><strong>${taskLabel(task)}</strong><small>${escapeHTML(task.q.title)} · ${task.q.difficulty} · ${timeLabel(task.seconds)}</small></div>${start(task.q, task.minutes, i ? "Start round" : "Start practice", i ? "" : "primary", task)}</div>`).join("") || `<p>${days < 0 ? "Update your interview date to continue." : remainingSeconds === 0 ? "Daily goal complete. Come back tomorrow for your next round." : "All available problems are scheduled for later review."}</p>`}
    <div class="task"><div>Flashcard warm-up<small>${due} due · Optional, outside coding time</small></div>${navigate("review", "Review cards")}</div>
    </section>${stats.total ? topicPanel(stats) : ""}</div><div class="stacked"><section class="sheet path"><h2>Your preparation path</h2><p>${focus.slice(0, 4).join(" · ")}</p>
    <p class="muted small">Aim for ${target} problems. Weak topics and due retries take priority.</p>
    ${["Pattern practice", "Mock interviews", "Final review"].map((label, i) => `<div class="task ${phase === label && days >= 0 ? "current" : ""}"><strong>${label}</strong><small>${["11+ days left", "4–10 days left", "Last 3 days"][i]}</small></div>`).join("")}</section></div>
    ${stats.total ? revisionPanel(stats) : ""}</div></div>${stats.total ? metrics(stats) : '<p class="first-practice">After your first round, you’ll see your results and next review date here.</p>'}
    <p class="muted small">Solve credit requires both original examples to pass without hints. View Progress for details.</p></div>`;
}

export function interviewLobby(data) {
  const stats = readiness(data.attempts);
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">INTERVIEW MODE</div>
  <h1>Practice under pressure</h1><p class="muted">One problem. A running clock. Your choice of language.</p></div>
  ${data.plan ? editPlan : '<button data-action="plan">Build my plan</button>'}</div>
  <section class="sheet split studio-intro"><div><h2>Interview studio</h2><p>Try a full simulation, a technical résumé interview or a live peer mock. Review submitted code with optional device AI.</p></div><button data-action="navigate" data-value="coach">Open interview studio</button></section>
  <div class="prep-grid"><div class="stacked"><section class="sheet"><h2>Blind coding round</h2>
  <p>Explain your approach, write code and check edge cases. The title stays hidden until review. Hints reveal the pattern, pitfall and approach in order.</p>
  ${data.imported?.length ? `<label>Problem source<select id="round-source"><option value="all">All catalog problems</option><option value="imported">Previous problem revision (${data.imported.length})</option></select></label>` : '<button class="quiet" data-action="imported">Import solved problems</button>'}
  <div class="form-grid"><label>Difficulty<select id="round-level">${choose(["Adaptive", "Mixed", "Easy", "Medium", "Hard"], "Adaptive")}</select></label>
  <label>Time limit<select id="round-length"><option value="auto">Automatic</option>${choose([5, 15, 20, 30, 45, 60], null, " minutes")}</select></label></div>
  <p id="round-recommendation" aria-live="polite">${escapeHTML(recommendation(calibration(data, catalog)))}</p>
  <p class="muted small">The timer keeps running on reload. Run sample tests with Wandbox or keep your code in this tab. The mock interviewer adds three reasoning questions, a code follow-up and a report.</p>
  <div class="actions"><button class="primary" data-action="random-round">Start interview</button><button data-action="random-round" data-mode="mock">Start mock interview</button></div></section>
  <section class="sheet"><h2>Practice beyond algorithms</h2><p>Sketch scalable systems, model classes and defend your design decisions.</p><button data-action="navigate" data-value="design">Explore design exercises</button></section>
  ${revisionPanel(stats)}</div>${topicPanel(stats)}</div></div>`;
}
function notebook(data, stats) {
  const questions = new Map(
    data.questions.map((q) => [q.id, q.catalogId ?? q.id]),
  );
  const notes = new Map(
    data.cards
      .filter((c) => c.mistake)
      .map((c) => [questions.get(c.questionId), c.mistake]),
  );
  const ids = new Set([
    ...stats.schedule
      .filter((a) => !a.streak && a.outcome !== "solo")
      .map((a) => a.id),
    ...notes.keys(),
  ]);
  const rows = [...ids]
    .filter((id) => catalogById.has(id))
    .map((id) => {
      const note = notes.get(id);
      const last = stats.latest.get(id);
      const due = last && last.due <= dateKey();
      return `<article class="task"><div><strong>${escapeHTML(catalogById.get(id).title)}</strong>
    <small>${last?.streak ? "Verified independently" : (last?.verdict ?? last?.mockReport?.verdict) === "hidden" ? "Hidden check failed" : last?.hint ? "Used a hint" : "Revisit the edge case"}${last ? " · Retest without hints on " + shortDate(last.due) : ""}</small>
    ${note ? `<details><summary>My notes</summary><p class="prose">${escapeHTML(note.cause)}</p><strong>Boundary case</strong><p class="prose">${escapeHTML(note.boundary)}</p></details>` : ""}
    </div><div class="actions"><button data-action="mistake" data-id="${id}">${note ? "Edit mistake" : "Add mistake"}</button>${due ? start(last.q, last.minutes, "Retest") : ""}</div></article>`;
    });
  return rows.length
    ? `<section class="sheet notebook"><h2>Mistake notebook</h2>${rows.join("")}</section>`
    : "";
}

export function report(data) {
  const stats = readiness(data.attempts);
  return `<div class="prep report"><div class="page-heading"><div><div class="eyebrow kicker">TIMED INTERVIEWS</div><h1>Interview readiness</h1>
  <p class="muted">Run checks two examples. Submit adds two hidden cases. Self-assessments, including earlier solves, count as practice.</p></div>${navigate("interviews", "Take an interview", "primary")}</div>
  ${metrics(stats)}${reliabilityPanel(data)}${notebook(data, stats)}<div class="prep-grid">${topicPanel(stats)}<section class="sheet"><h2>Recent rounds</h2><button data-action="navigate" data-value="submissions">Submission history</button>
  ${
    (data.attempts ?? [])
      .slice(-10)
      .reverse()
      .map(
        (a) =>
          `<div class="task"><div><strong>${escapeHTML(catalogById.get(a.id).title)}</strong><small>${outcomes[a.outcome]}${orderedGroups(a.id) && a.gradingVersion !== suiteVersion ? " · Earlier grading rules" : ""}${(a.verdict ?? a.mockReport?.verdict) === "hidden" ? " · Hidden check failed" : ""} · ${duration(a.seconds)} · ${shortDate(dateKey(a.at))}</small></div><button data-action="preview-catalog" data-id="${a.id}">Study guide</button></div>${a.mockReport ? `<details class="saved-report"><summary>Mock interview report · ${escapeHTML(catalogById.get(a.id).title)}</summary>${renderReport(a.mockReport, catalogById.get(a.id), escapeHTML)}</details>` : ""}`,
      )
      .join("") || "No timed rounds yet."
  }</section></div></div>`;
}
export function roundView(r) {
  const q = catalogById.get(r.id);
  const finished = r.finished != null;
  const credit = creditFor(r);
  const failed = ["incorrect", "hidden", "error"].includes(verdictFor(r));
  const choices = r.timeout
    ? ["timeout"]
    : r.hint
      ? ["helped", "missed"]
      : !r.draft.trim()
        ? ["missed"]
        : failed
          ? ["missed", "helped"]
          : [credit ?? "solo", "helped", "missed"];
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">${finished ? "ROUND REVIEW" : "TIMED INTERVIEW"} · ${q.difficulty}</div><h1>${finished ? escapeHTML(q.title) : "Coding challenge"}</h1></div>
    ${finished ? `<span class="badge">${r.timeout ? "Time expired" : duration(r.seconds) + " elapsed"}</span>` : `<div class="actions"><span role="timer" class="clock">${duration(Math.max(0, Math.ceil((r.end - Date.now()) / 1000)))}</span><button data-action="leave-round">End early</button></div>`}</div>
    ${finished && r.mock ? renderReport(summary(r), q, escapeHTML, r) : ""}
    <div class="prep-grid solving"><div class="stacked"><section class="sheet"><h2>Problem</h2>${renderBrief(q, escapeHTML, true, finished)}
    ${
      finished
        ? `${renderPattern(q, escapeHTML)}<h3>Approach</h3><p>${escapeHTML(q.solution)}</p>
      <p><strong>Time</strong> ${escapeHTML(q.timeComplexity)} · <strong>Space</strong> ${escapeHTML(q.spaceComplexity)}</p><h3>Common mistake</h3><p>${escapeHTML(q.pitfall)}</p>
      <details><summary>Reference Java solution</summary><p class="small muted">This shows the core method. Your standalone program also needs input parsing and output formatting.</p><pre class="code">${escapeHTML(q.code)}</pre></details>
      <h3>Interview follow-up</h3><p>${escapeHTML(q.followUp)}</p>`
        : `<h3>Before you finish</h3><ol><li>Restate the task and clarify any assumptions.</li><li>Write a standalone program that reads standard input and prints the requested output.</li><li>Test a boundary case and explain time and space costs.</li></ol>
    ${hintPanel(q, r, escapeHTML)}`
    }</section>
    ${r.mock ? interviewPanel(r, escapeHTML) : finished ? "" : '<button data-action="enable-mock">Add mock interviewer</button>'}</div>
    <div class="stacked">${finished ? `<section class="sheet"><label>Your answer · ${escapeHTML(r.language)}<textarea id="draft" readonly>${escapeHTML(r.draft)}</textarea></label>${r.mock ? codeDiscussion(r, escapeHTML) : ""}</section>` : editorPanel(r, escapeHTML)}
    ${
      finished
        ? `<section class="sheet"><h2>${r.timeout ? "Time’s up" : "How did you do?"}</h2><p>${r.timeout ? "Save this timeout to schedule a retry tomorrow." : "Compare your answer with the guide. Check correctness, complexity and edge cases before rating yourself."}</p>
    ${!credit ? `<p>${verdictFor(r) === "hidden" ? "Hidden check failed. " : r.hint ? "Used a hint? " : ""}Capture the cause and a boundary case before saving this round.</p><button data-action="mistake" data-id="${r.id}">Add to mistake notebook</button>` : ""}
    <div class="actions">${choices.map((key, i) => `<button class="${i === 0 ? "primary" : ""}" data-action="assess" data-value="${key}">${key === "timeout" ? "Save timeout" : outcomes[key]}</button>`).join("")}</div>
    <p class="muted small">${credit === "accepted" ? "All four cases passed. Check complexity and any remaining edge cases." : credit === "verified" ? "Both original examples passed. Hidden cases were not tested." : checkStatus(r) || "Only hint-free runs that pass both original examples earn verified credit."} Saving closes the draft. Submitted programs stay in local submission history.</p><button class="quiet" data-action="leave-round">Discard round</button></section>`
        : ""
    }</div></div></div>`;
}
