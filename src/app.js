import { beginDesign, clearSimulation } from "./simulation.js";

import {openPlanner} from "./planner.js";
import {queueRound,editorReady,remainingTime,roundResult,returnScreen} from "./round-lifecycle.js";
import {count} from "./reliability.js";
import { rememberMistake, reviewTarget, recallAnswer } from "./mistakes.js";
import { clearEvidence, recordEvidence, checkStatus } from "./evidence.js";
import { calibration, chooseProblem, recommendation } from "./mock-coach.js";
import { codeDiscussion } from "./mock-views.js";
import {revision} from "./revision.js";
import {independentSolve} from "./evidence.js";
import { trackPage,trackRecall } from "./traffic.js";
import { mountDemo } from "./hero.js";

import { starter } from "./starters.js";
import {
  submissionPanel,
  showSubmissions,
  submissions,
} from "./submissions.js";
import { submit } from "./submit.js";
import { prepare } from "./catalog-data.js";
import { readRoute, routeURL } from "./routes.js";
import { renderBrief } from "./briefs.js";
import { companyView, practiceSummary } from "./company-views.js";
import { storyAction, storyBank } from "./story-views.js";
import {
  header,
  mark,
  themeToggle,
  quiz,
  drillView,
  topicPreview,
} from "./launch.js";
import {
  designExercise,
  scoreDesign,
  saveDesign,
  exercises,
  readDesign,
  validDesign,
} from "./design.js";

import { runCases, resultsText, casesFor } from "./runner.js";
import { interviewTurn, deviceReview } from "./interviewer.js";
import {
  dashboard,
  report,
  interviewLobby,
  roundView,
  duration,
} from "./prep-views.js";
import { dateKey } from "./prep.js";
import {
  finishRound,
  loadRound,
  saveRound,
} from "./round.js";

import { profileView } from "./profile.js";
import { signInButtons } from "./auth-options.js";
import {
  STORAGE_KEY,
  TYPES,
  RATINGS,
  DAY,
  id,
  newCard,
  schedule,
  dueCards,
  removeQuestion,
  validateData,
  saveData,
} from "./model.js";
import { leaderboardView, fetchLeaderboard } from "./leaderboard.js";
import { progressSummary, questionProgress } from "./progress.js";
import {
  practiceDays,
  practiceFeedback,
  recordPractice,
  streakSummary,
} from "./streak.js";
import { streakView } from "./streak-view.js";
import { seedData } from "./seed.js";
import {
  catalog,
  catalogById,
  catalogQuestion,
  practiceCard,
  enrolledQuestion,
  enrollQuestion,
  packData,
  unpackData,
} from "./catalog.js";
import {
  hasSession,
  createCloud,
  cloudConfigured,
  remainingFounderSpots,
  cloudAuthMode,
} from "./cloud.js";

import {
  readFeedback,
  saveFeedback,
  playFeedback,
  feedbackMessage,
} from "./feedback.js";
import {
  reminderState,
  pushSupported,
  remindersConfigured,
  enableReminders,
  disableReminders,
  testReminder,
} from "./reminders.js";
let feedback = readFeedback();
import { installPanel, setupMobile } from "./mobile.js";
setupMobile();
function practicePreferences() {
  const r = reminderState();
  return `<section class="settings-panel">${installPanel()}<h2>Make practice a habit</h2><p>Sounds and reminders are optional and apply to this browser, for both guest and signed-in practice.</p><label class="preference-toggle"><input id="sound-enabled" type="checkbox" ${feedback.sound ? "checked" : ""}> Play recall sounds</label><label>Sound volume<input id="sound-volume" type="range" min="0" max="100" value="${Math.round(feedback.volume * 100)}"></label><div class="actions"><button data-action="preview-sound" data-value="good">Preview success</button><button data-action="preview-sound" data-value="again">Preview try again</button></div><p class="small muted">Good/Easy: a bright chime. Hard: a gentle cue. Again: a soft retry sound. These reflect your self-rating; answers are not automatically graded.</p><hr><h2>Daily reminder</h2><p id="reminder-setup-status" aria-live="polite"></p><p>A friendly nudge even when the app is closed. No email needed. Delivery depends on your browser, device notification settings, and connection.</p><label>Reminder time<input id="reminder-time" type="time" value="${esc(r.time || "20:00")}"></label><p class="small muted">Time zone: ${esc(r.zone || Intl.DateTimeFormat().resolvedOptions().timeZone)}. Delivery is approximate. On iPhone/iPad, install to your Home Screen first.</p><p>${r.enabled ? "Daily reminder enabled on this browser." : "Daily reminders are off."}${typeof Notification !== "undefined" && Notification.permission === "denied" ? " Notifications are blocked in browser settings." : ""}</p><div class="actions"><button data-action="enable-reminders" ${!remindersConfigured || !pushSupported() ? "disabled" : ""}>${r.enabled ? "Save reminder time" : "Enable daily reminders"}</button>${r.enabled ? '<button data-action="test-reminder">Send test notification</button><button data-action="disable-reminders">Turn off reminders</button>' : ""}</div>${!remindersConfigured ? '<p class="small muted">The reminder backend has not been connected to this build.</p>' : !pushSupported() ? '<p class="small muted">Push notifications are unavailable in this browser context.</p>' : ""}${r.pendingRemoval ? '<button data-action="disable-reminders">Retry server removal</button>' : ""}<p class="small muted">Enabling stores this device’s push subscription, time, and time zone on our reminder service. Turning off removes it. Reminders are device-wide and continue after sign-out until disabled.</p></section>`;
}
const app = document.querySelector("#app"),
  modal = document.querySelector("#modal");
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const date = (n) =>
  new Date(n).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
const options = (values, selected) =>
  values
    .map(
      (v) => `<option ${v === selected ? "selected" : ""}>${esc(v)}</option>`,
    )
    .join("");
let data,
  blocked = false,
  cloud = null,
  cloudUser = null,
  founder = false,
  cloudStatus = cloudConfigured ? "checking" : "unconfigured",
  cloudMessage = "";
let board = { rows: [], profile: null, loading: false, error: false };
let boardRequest = 0;
async function loadLeaderboard() {
  if (!cloudUser || !cloud) return;
  const request = ++boardRequest;
  board = { ...board, loading: true, error: false };
  render();
  try {
    const result = await fetchLeaderboard(cloud.client);
    if (request === boardRequest) board = result;
  } catch {
    if (request === boardRequest)
      board = { ...board, loading: false, error: true };
  }
  if (request === boardRequest && screen === "leaderboard") render();
}
let catalogSearch = "",
  catalogDifficulty = "",
  catalogTopic = "",
  catalogPage = 0;
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  data = stored ? validateData(JSON.parse(stored)) : seedData();
  if (!stored) saveData(localStorage, data);
} catch {
  count("restore");
  data = { version: 1, questions: [], cards: [], history: [] };
  blocked = true;
}
let screen = "dashboard",
  selected = data.questions[0]?.id,
  query = "",
  difficulty = "",
  contextOpen = true,
  contextTab = "problem",
  revealed = false;
let queue = dueCards(data).map((c) => c.id),
  completed = 0,
  sessionTotal = queue.length;
let noticeTimer;
function notify(message) {
  const el = document.querySelector("#notice");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    el.hidden = true;
  }, 6500);
}
function commit(next) {
  if (blocked) {
    notify(
      "Restore a valid backup from Data & backup before editing. Existing data has not been overwritten.",
    );
    return false;
  }
  try {
    if (cloudUser) cloud.store.save(next);
    else saveData(localStorage, next);
    data = next;
    return true;
  } catch (error) {
    count("save");
    if (error.code === "STALE_TAB") {
      notify(error.message);
      return false;
    }
    notify(
      "Could not save. Browser storage may be full or unavailable. Export a backup before continuing.",
    );
    return false;
  }
}
// Update the activity log in the same write as the exercise. Only celebrate
// after storage succeeds, and only once per local calendar day.
function commitPractice(next, message, at = Date.now()) {
  const existing = practiceDays(data);
  const days = recordPractice(existing, at);
  const first = days.length > existing.length;
  if (!commit({ ...next, practiceDays: days })) return false;
  const celebrate = first && dateKey(at) === dateKey();
  notify(
    celebrate ? message + " " + practiceFeedback(streakSummary(data)) : message,
  );
  return true;
}
const activeCard = () => data.cards.find((c) => c.id === queue[0]);
function resetSession() {
  queue = dueCards(data).map((c) => c.id);
  completed = 0;
  sessionTotal = queue.length;
  revealed = false;
}
function refreshQueue() {
  queue = queue.filter((cid) =>
    data.cards.some((c) => c.id === cid && !c.suspended),
  );
  if (!activeCard()) revealed = false;
}
let renderLesson;
async function loadLessons() {
  const lessons = await import("./learning.js");
  if (!renderLesson) {
    lessons.installLessonInteractions();
    renderLesson = lessons.renderLesson;
  }
}

function contextPanel(question) {
  if (!contextOpen) return "";
  if (!revealed) contextTab = "problem";
  const entry = catalogById.get(question.catalogId || question.id);
  let content = "";
  if (contextTab === "code")
    content = `<div class="code-head"><span>${esc(question.language || "Code")}</span><button data-action="copy-code" class="quiet">Copy code</button></div><pre class="code"><code>${esc(question.code || "No code saved yet. Add a solution in Edit question.")}</code></pre>`;
  else if (contextTab === "solution") {
    content =
      (entry ? renderLesson(entry) : "") +
      `<details class="guide-section" ${entry ? "" : "open"}><summary>Your saved solution & notes</summary><div class="prose">${esc(question.solution || "Add your explanation in Edit question.")}</div></details>`;
  } else if (contextTab === "problem" && entry) {
    const original = catalogQuestion(entry).context;
    const custom = question.context && question.context !== original;
    content = custom
      ? `<div class="prose">${esc(question.context)}</div><details class="guide-section"><summary>Interview brief & examples</summary>${renderBrief(entry, esc, revealed)}</details>`
      : renderBrief(entry, esc, revealed);
  } else
    content = `<div class="prose">${esc(question[contextTab === "problem" ? "context" : contextTab] || "Nothing here yet. Add it in Edit question.")}</div>`;
  return `<aside class="context"><div class="eyebrow context-head">QUESTION CONTEXT <button class="quiet" data-action="context" aria-label="Close question context">×</button></div><h2>${esc(question.title)}</h2><span class="badge ${question.difficulty.toLowerCase()}">${esc(question.difficulty)}</span> <span class="muted small">${revealed ? esc(question.tags) : ""}</span><div class="tabs" role="group" aria-label="Question context sections">${(revealed
    ? [
        ["problem", "Problem"],
        ["notes", "Notes"],
        ["solution", "Solution"],
        ["code", "Full code"],
      ]
    : [["problem", "Problem"]]
  )
    .map(
      ([key, label]) =>
        `<button data-action="context-tab" data-value="${key}" aria-pressed="${contextTab === key}" class="${contextTab === key ? "active" : ""}">${label}</button>`,
    )
    .join(
      "",
    )}</div>${content}<div class="context-bottom">${question.url ? `<a href="${esc(question.url)}" target="_blank" rel="noopener noreferrer">Open saved link ↗</a>` : ""}<button class="quiet" data-action="edit-question" data-id="${question.id}">Edit question</button></div></aside>`;
}
function reviewView() {
  const card = practiceCard(activeCard()),
    question = card && data.questions.find((q) => q.id === card.questionId);
  if (!card || !question)
    return `<div class="page-heading"><div><div class="eyebrow">DAILY REVIEW</div><h1>${completed ? "A little stronger than before." : "You’re all caught up."}</h1><p class="muted">${completed ? `${completed} cards reviewed this session.` : "No cards are due right now."}</p></div></div><section class="empty"><div class="empty-icon">✓</div><h2>${data.cards.length ? "Give your memory some breathing room." : "Start with a question you’ve solved."}</h2><p>${nextDue()}</p><div class="actions"><button class="primary" data-action="check-due">Check for due cards</button><button data-action="navigate" data-value="library">Browse questions</button></div></section>`;
  return `<div class="page-heading"><div><div class="eyebrow">YOUR DAILY PRACTICE</div><h1>A little recall. A stronger intuition.</h1><p class="muted">Focus on the reasoning, one idea at a time.</p></div><button data-action="context" aria-expanded="${contextOpen}">${contextOpen ? "Hide context" : "Open question context"}</button></div><div class="workspace ${!contextOpen ? "closed" : ""} ${["code", "solution"].includes(contextTab) ? "code-open" : ""}"><section class="review"><div class="flash"><div class="flash-meta"><span class="badge">${esc(card.type)}</span><span class="muted small">${completed + 1} / ${sessionTotal}</span></div><div class="question-label">${esc(question.title)} <span class="dot">·</span> ${esc(question.difficulty)}</div><h2 class="prompt">${esc(card.front)}</h2>${revealed ? `<div class="answer"><div class="eyebrow">THE IDEA</div><div class="prose">${esc(recallAnswer(card))}</div></div>` : '<div class="recall-space"><span>Take a moment. Explain it in your own words.</span></div>'}<div class="flash-footer"><span class="small muted">${revealed ? "How well did you recall it?" : "<span class=keyboard-tip>Space to reveal · 1–4 to rate</span>"}</span><button class="${revealed ? "" : "primary"}" data-action="reveal">${revealed ? "Hide answer" : "Reveal answer"}</button></div></div>${revealed ? `<div class="ratings">${RATINGS.map((rating, i) => `<button data-action="rate" data-value="${rating}"><span><kbd>${i + 1}</kbd> ${rating}</span><small>${intervalLabel(schedule(card, rating).due - Date.now())}</small></button>`).join("")}</div>` : ""}<div class="progress" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${sessionTotal}" aria-valuenow="${completed}"><div style="width:${sessionTotal ? (completed / sessionTotal) * 100 : 0}%"></div></div><div class="review-bottom muted small"><span>${completed} of ${sessionTotal} reviewed</span><button class="quiet" data-action="edit-card" data-id="${card.id}">Edit this card</button></div></section>${contextPanel(question)}</div>`;
}
function intervalLabel(ms) {
  return ms < 120000
    ? "1 minute"
    : `${Math.max(1, Math.round(ms / DAY))} day${Math.round(ms / DAY) === 1 ? "" : "s"}`;
}
function nextDue() {
  const next = data.cards
    .filter((c) => !c.suspended)
    .sort((a, b) => a.due - b.due)[0];
  return next
    ? `Next review: ${date(next.due)}. You can also add a new question.`
    : "Add your question context, then create a few focused flashcards.";
}
function questionRows() {
  const matches = data.questions.filter(
    (q) =>
      `${q.title} ${q.tags}`.toLowerCase().includes(query.toLowerCase()) &&
      (!difficulty || q.difficulty === difficulty),
  );
  return matches.length
    ? matches
        .map((q) => {
          const cards = data.cards.filter((c) => c.questionId === q.id),
            due = cards.filter(
              (c) => !c.suspended && c.due <= Date.now(),
            ).length;
          return `<article class="question-row progress-${questionProgress(data, q.id).state}"><div class="question-main"><div class="question-title">${esc(q.title)}</div>${progressBadge(q.id)}<div class="muted small">${esc(q.tags || "No tags yet")}</div></div><span class="badge ${q.difficulty.toLowerCase()}">${esc(q.difficulty)}</span><div class="counts">${cards.length} cards<span class="small muted">${due} due</span></div><button data-action="manage" data-id="${q.id}">Manage cards →</button><button class="quiet" data-action="edit-question" data-id="${q.id}" aria-label="Edit ${esc(q.title)}">Edit</button></article>`;
        })
        .join("")
    : '<div class="empty"><h2>No questions found</h2><p>Add a question or change your filters.</p></div>';
}
function libraryView() {
  return `<div class="page-heading"><div><div class="eyebrow">QUESTION LIBRARY</div><h1>One problem. Several insights.</h1><p class="muted">Save the context once. Recall each idea separately.</p></div><button class="primary" data-action="new-question">+ Add question</button></div><div class="filters"><label class="search-label">Search questions<input id="search" type="search" placeholder="Search titles or tags…" value="${esc(query)}"></label><label>Difficulty<select id="difficulty"><option value="">All difficulties</option>${options(["Easy", "Medium", "Hard"], difficulty)}</select></label></div><div class="list" id="question-list">${questionRows()}</div>`;
}
function catalogMatches() {
  return catalog.filter(
    (q) =>
      `${q.title} ${q.tags} ${q.id}`
        .toLowerCase()
        .includes(catalogSearch.toLowerCase()) &&
      (!catalogDifficulty || q.difficulty === catalogDifficulty) &&
      (!catalogTopic ||
        q.tags
          .split(",")
          .map((t) => t.trim())
          .includes(catalogTopic)),
  );
}
function catalogResults() {
  const matches = catalogMatches(),
    pages = Math.max(1, Math.ceil(matches.length / 20));
  catalogPage = Math.min(catalogPage, pages - 1);
  return `<div class="catalog-summary muted small">${matches.length} ${matches.length === 1 ? "question" : "questions"} · Page ${catalogPage + 1} of ${pages}</div><div class="list">${
    matches
      .slice(catalogPage * 20, catalogPage * 20 + 20)
      .map((q) => {
        const enrolled = enrolledQuestion(data, q);
        return `<article class="question-row"><div class="question-main"><div class="question-title"><span class="small muted">${q.id.toUpperCase()}</span> ${esc(q.title)}</div>${data.imported?.includes(q.id) ? '<span class="badge easy">Previously solved</span>' : ""}${enrolled ? progressBadge(enrolled.id) : '<span class="recall-badge new">Not in practice</span>'}<div class="muted small">${esc(q.tags)}</div></div><span class="badge ${q.difficulty.toLowerCase()}">${q.difficulty}</span><span class="small muted">${q.cards.length} cards</span><button data-action="preview-catalog" data-id="${q.id}">Study guide</button><button class="${enrolled ? "quiet" : "primary"}" data-action="${enrolled ? "manage" : "enroll"}" data-id="${enrolled?.id || q.id}">${enrolled ? "In my practice" : "Add to practice"}</button></article>`;
      })
      .join("") ||
    '<div class="empty">No matches. Try a different topic or search.</div>'
  }</div><div class="pagination"><button data-action="catalog-page" data-value="-1" ${catalogPage === 0 ? "disabled" : ""}>Previous</button><button data-action="catalog-page" data-value="1" ${catalogPage >= pages - 1 ? "disabled" : ""}>Next</button></div>`;
}
const resources = `<details class="guide-section"><summary>Optional practice resources</summary><p>For more practice, try <a href="https://cses.fi/problemset/" target="_blank" rel="noopener noreferrer">CSES Problem Set ↗</a> or study <a href="https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" target="_blank" rel="noopener noreferrer">MIT’s Introduction to Algorithms ↗</a>. These independent sites have their own terms.</p></details>`;
function catalogView() {
  const topics = [
    ...new Set(catalog.flatMap((q) => q.tags.split(",").map((t) => t.trim()))),
  ].sort();
  return `<div class="page-heading"><div><div class="eyebrow">RECALLCODE CURRICULUM</div><h1>${catalog.length} problems. Learn the patterns.</h1><p class="muted">Interview study guides, complete Java solutions, and focused recall cards.</p></div><button data-action="imported">Import solved problems</button></div><div class="catalog-intro"><p>Start with Easy foundations, build breadth with Medium problems, then use Hard problems for stretch practice. Add only what you want to study; new cards are limited to ${data.settings?.newCardsPerDay ?? 10} per day.</p><details><summary>About this curriculum</summary><p>Practice 250 exercises organized by algorithm and data structure. Each has a RecallCode ID, interview brief, worked examples and recall prompts. Difficulty is a study guide, not a ranking of interview frequency.</p></details>${resources}</div><div class="filters"><label class="search-label">Search collection<input type="search" id="catalog-search" value="${esc(catalogSearch)}" placeholder="Title, pattern or RC-001"></label><label>Difficulty<select id="catalog-difficulty" aria-label="Catalog difficulty"><option value="">All difficulties</option>${options(["Easy", "Medium", "Hard"], catalogDifficulty)}</select></label><label>Topic<select id="catalog-topic" aria-label="Catalog topic"><option value="">All topics</option>${options(topics, catalogTopic)}</select></label></div><div id="catalog-results">${catalogResults()}</div>`;
}
function previewCatalog(catalogId) {
  const q = catalogById.get(catalogId);
  if (!q) return;
  openModal(
    `${q.id.toUpperCase()} · ${esc(q.title)}`,
    `<span class="badge">${esc(q.difficulty)}</span> <span class="small muted">${esc(q.tags)}</span><h3>Understand the task</h3>${renderBrief(q, esc)}<details class="guide-section"><summary>Worked example</summary><div class="prose">${esc(q.examples)}</div></details><details class="guide-section"><summary>Reveal approach & reasoning</summary>${renderLesson(q)}</details><details class="guide-section"><summary>Reveal full Java solution</summary><pre class="code"><code>${esc(q.code)}</code></pre></details><details class="guide-section"><summary>${q.cards.length} recall prompts</summary><ol>${q.cards.map((c) => `<li class="prose">${esc(practiceCard(c, q).front)}</li>`).join("")}</ol></details>${resources}`,
    () => {
      const existing = enrolledQuestion(data, q);
      if (existing && !existing.mistakeOnly) {
        selected = existing.id;
        screen = "studio";
        modal.close();
        render();
        return;
      }
      if (commit(enrollQuestion(data, catalogId))) {
        modal.close();
        resetSession();
        render();
        notify("Added to your practice.");
      }
    },
  );
  const existing = enrolledQuestion(data, q);
  modal.querySelector('[type="submit"]').textContent = existing?.mistakeOnly
    ? "Add remaining cards"
    : existing ? "View my cards" : "Add to practice";
}
function accountSection() {
  if (!cloudConfigured)
    return '<section class="account-panel"><h2>Login & sync</h2><p>Cloud login is not configured on this local build. Your browser-only practice still works.</p></section>';
  if (!cloudUser)
    return (
      '<section class="account-panel"><h2>Take your progress with you.</h2><p>Sign in to keep your study progress available on your other devices. Your guest practice stays separate until you choose to import it.</p>' +
      signInButtons() +
      (cloudAuthMode === "email"
        ? '<button data-action="email-login">Email sign in</button>'
        : "") +
      "</section>"
    );
  return `<section class="account-panel"><h2>Account & sync</h2><p>Signed in as ${esc(cloudUser.email || cloudUser.user_metadata?.user_name || "your account")}</p><p class="sync-label">${esc(syncLabel())}${cloudMessage ? ` · ${esc(cloudMessage)}` : ""}</p><div class="actions"><button data-action="sync">Sync now</button><button data-action="import-guest">Import guest practice</button><button data-action="signout">Sign out</button></div>${cloudStatus === "conflict" ? '<div class="warning"><p>Both copies have changes. Export a backup before choosing.</p><button data-action="resolve-sync" data-value="remote">Use cloud copy</button> <button data-action="resolve-sync" data-value="local">Keep this device’s copy</button></div>' : ""}</section>`;
}
function syncLabel() {
  return (
    {
      checking: "Checking login…",
      syncing: "Syncing…",
      saved: "Synced",
      offline: "Saved on device · sync pending",
      conflict: "Sync conflict",
      error: "Account needs attention",
      signedout: "Guest · saved on device",
      unconfigured: "Local mode",
    }[cloudStatus] || "Saved on device"
  );
}
function studioView() {
  const question =
    data.questions.find((q) => q.id === selected) || data.questions[0];
  if (!question)
    return `<div class="empty"><h1>Your card studio starts with a question.</h1><button class="primary" data-action="new-question">+ Add question</button></div>`;
  selected = question.id;
  const cards = data.cards
    .filter((c) => c.questionId === selected)
    .map((c) => practiceCard(c));
  return `<div class="page-heading"><div><div class="eyebrow">CARD STUDIO</div><h1>Break the solution into ideas.</h1><p class="muted">Each card has its own review schedule.</p></div><button class="primary" data-action="new-card">+ New flashcard</button></div><div class="studio-toolbar"><label>Question<select id="question-select" aria-label="Question">${data.questions.map((q) => `<option value="${q.id}" ${q.id === selected ? "selected" : ""}>${esc(q.title)}</option>`).join("")}</select></label><button data-action="edit-question" data-id="${selected}">Edit question & code</button><button class="danger quiet" data-action="delete-question" data-id="${selected}">Delete question</button></div><div class="card-grid">${cards.length ? cards.map((c) => `<article class="study-card"><div class="flash-meta"><span class="badge">${esc(c.type)}</span><span class="small muted">${c.suspended ? "Paused" : c.due <= Date.now() ? "Due now" : "Scheduled"}</span></div><h2>${esc(c.front)}</h2><details><summary>Show answer</summary><div class="prose">${esc(c.back)}</div></details><div class="small muted card-schedule">${c.reviews} reviews · ${c.lapses} lapses<br>Next: ${date(c.due)}</div><div class="actions"><button data-action="edit-card" data-id="${c.id}">Edit</button><button data-action="suspend-card" data-id="${c.id}">${c.suspended ? "Resume" : "Pause"}</button><button class="quiet danger" data-action="delete-card" data-id="${c.id}">Delete</button></div></article>`).join("") : '<div class="empty"><h2>No flashcards yet</h2><p>Start with the key insight that made this problem click.</p></div>'}</div>`;
}
function historyView() {
  const history = data.history.slice().reverse();
  return `<div class="page-heading"><div><div class="eyebrow">YOUR PROGRESS</div><h1>Small steps, remembered.</h1><p class="muted">${history.length} reviews recorded · ${dueCards(data).length} cards due now</p></div></div><div class="list">${
    history.length
      ? history
          .slice(0, 100)
          .map((r) => {
            const c = practiceCard(data.cards.find((c) => c.id === r.cardId)),
              q = data.questions.find((q) => q.id === c.questionId);
            return `<div class="history-row"><div><strong>${esc(q.title)}</strong><div class="muted small">${esc(c.front)}</div></div><span class="badge">${r.rating}</span><time class="muted small">${date(r.at)}</time></div>`;
          })
          .join("")
      : '<div class="empty"><h2>Your first review starts here.</h2><p>Reveal an answer and rate your recall to record progress.</p></div>'
  }</div>${history.length > 100 ? '<p class="muted small">Showing the latest 100 reviews. Export includes your complete history.</p>' : ""}`;
}
function progressBadge(questionId) {
  const p = questionProgress(data, questionId);
  return `<span class="recall-badge ${p.state}">${p.label} · ${p.reviewed}/${p.total} cards reviewed</span>`;
}
function progressView() {
  const p = progressSummary(data),
    percent = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
  return `<div class="page-heading"><div><div class="eyebrow">YOUR PROGRESS</div><h1>See how far you’ve come.</h1><p class="muted">Your latest self-ratings show what is sticking and what needs another pass.</p></div></div><section class="progress-stats">${[
    [p.reviewed + "/" + p.total, "Cards reviewed at least once"],
    [p.strong, "Cards with strong recall"],
    [p.retry, "Cards needing another try"],
    [p.attempts, "Total review attempts"],
    [p.today, "Review attempts today"],
  ]
    .map(
      ([n, label]) =>
        `<article><strong>${n}</strong><span>${label}</span></article>`,
    )
    .join(
      "",
    )}</section><section class="settings-panel"><h2>${percent}% of your flashcards reviewed</h2><progress max="${p.total || 1}" value="${p.reviewed}" aria-label="Flashcards reviewed"></progress><p class="small muted">Reviewed means you rated a card at least once. Strong recall means its latest rating is Good or Easy—not permanent mastery. Spaced reviews still become due.</p></section><div class="progress-legend"><span class="recall-badge strong">Green: all active cards Good/Easy</span><span class="recall-badge retry">Red: at least one Again</span><span class="recall-badge learning">Amber: partial recall or Hard</span><span class="recall-badge new">Gray: unreviewed</span></div><div class="list">${p.questions.map((q) => `<article class="question-row progress-${q.state}"><div class="question-main"><div class="question-title">${esc(q.title)}</div>${progressBadge(q.id)}</div><button data-action="manage" data-id="${q.id}">Practice cards</button></article>`).join("") || '<div class="empty">Add questions from Explore 250 to start tracking progress.</div>'}</div><p class="small muted">Question colors exclude paused cards. Overall card totals include them.</p>`;
}
function appearancePanel() {
  const selected = document.documentElement.dataset.appearance;
  return `<section class="settings-panel appearance-panel">
    <div><h2>Appearance</h2><p class="muted">Choose how RecallCode looks in this browser.</p></div>
    <label>Theme<select id="appearance">${[
      ["system", "Use device setting"],
      ["light", "Light"],
      ["dark", "Dark"],
    ]
      .map(
        ([value, label]) =>
          `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`,
      )
      .join("")}</select></label>
  </section>`;
}

function settingsView() {
  return `<div class="page-heading"><div><div class="eyebrow">DATA & BACKUP</div><h1>Your practice, under your control.</h1><p class="muted">${esc(syncLabel())}. Export a backup whenever you want.</p></div></div>${appearancePanel()}${accountSection()}${practicePreferences()}<section class="settings-panel"><h2>Keep a copy of your progress</h2><p>Export includes design notes, imported problem IDs, your plan, timed results, questions, code, flashcards, schedules, and review history. Interview drafts stay in this tab. Clearing browser data removes the local copy.</p><div class="actions"><button class="primary" data-action="export">Export backup</button><button data-action="import">Restore backup</button></div><input id="import-file" type="file" accept="application/json,.json" hidden><hr><h2>Review scheduling</h2><label>New cards per day<input id="daily-limit" type="number" min="0" max="100" value="${data.settings?.newCardsPerDay ?? 10}"></label><p class="small muted">Due reviews come first. Set 0 to pause introducing new cards.</p><p>Again: retry after 1 minute. Hard: a short interval. Good: a normal interval. Easy: a longer interval. Each card’s interval adapts independently to your ratings.</p><p class="muted small">This app uses a simple SM-2-inspired scheduler. It does not claim Anki or FSRS compatibility. Question siblings are interleaved when possible. Solutions and full code are hidden behind their tabs.</p><hr><h2>Keyboard shortcuts</h2><p><kbd>Space</kbd> Reveal answer &nbsp; <kbd>1</kbd> Again &nbsp; <kbd>2</kbd> Hard &nbsp; <kbd>3</kbd> Good &nbsp; <kbd>4</kbd> Easy</p></section>`;
}

let trackDesign = false;
let designId, editor, execution, reviewRequest;
function clearRun() {
  execution?.abort();
  execution = null;
  const output = app.querySelector("#run-output"),
    button = app.querySelector('[data-action="run"]');
  if (output) output.textContent = "";
  if (button) button.disabled = false;
  const submitButton = app.querySelector('[data-action="submit-code"]');
  if (submitButton) submitButton.disabled = false;
}
function updateDiscussion() {
  const panel = app.querySelector("#code-discussion");
  if (panel) panel.innerHTML = codeDiscussion(round, esc);
}
function recordCheck(run, submitted) {
  recordEvidence(round, run, submitted);
  if (round.mock && submitted) round.codeReview = true;
  if (round.codeReview) updateDiscussion();
  persistRound();
}
function resetRun(draftChanged = true) {
  if (draftChanged) clearEvidence(round);
  if (draftChanged && round.codeReview) {
    delete round.codeReview;
    delete round.codeAnswer;
    delete round.codeDiscussed;
    updateDiscussion();
  }
  clearRun();
  const status = app.querySelector("#check-status");
  if (status) status.textContent = checkStatus(round);
}
function changeDraft(draft) {
  if (!round || round.finished != null || Date.now() >= round.end) return;
  if (draft === round.draft) return;
  resetRun();
  round.draft = draft;
  persistRound();
}
let editorModule;
async function preloadEditor() {
  try { editorModule = await import("./editor.js"); }
  catch { editorModule = {}; count("load"); }
}
async function attachEditor(current) {
  const host = app.querySelector("#editor");
  if (!host) return;
  const cases = app.querySelector(".cases");
  cases.ontoggle = () => {
    if (cases.isConnected) {
      current.casesOpen = cases.open;
      persistRound();
    }
  };
  try {
    const { mount } = editorModule || await import("./editor.js");
    if (host.isConnected && current === round)
      editor = mount(host, current, changeDraft);
  } catch {
    if (!host.isConnected) return;
    host.innerHTML =
      '<textarea id="draft" aria-label="Coding scratchpad" maxlength="50000"></textarea>';
    host.firstChild.value = current.draft;
  }
}
async function executeRound(submitting = false) {
  if (execution) return;
  if (!round.draft.trim())
    return notify("Write a program before running tests.");
  resetRun(false);
  if (round.codeReview) updateDiscussion();
  persistRound();
  const controller = (execution = new AbortController());
  const output = app.querySelector("#run-output"),
    button = app.querySelector('[data-action="run"]');
  const submitButton = app.querySelector('[data-action="submit-code"]');
  button.disabled = submitButton.disabled = true;
  output.textContent = "Running on Wandbox…";
  const timeout = setTimeout(
    () => controller.abort(),
    submitting ? 95000 : 45000,
  );
  const active = () =>
    execution === controller &&
    !controller.signal.aborted &&
    Date.now() < round.end;
  const started = performance.now();
  let provider = "wandbox";
  count("runs");
  try {
    if (submitting) {
      const result = await submit(round, controller.signal, (message, stage) => {
        provider = stage;
        if (active()) output.textContent = message;
      });
      if (!active()) return;
      recordCheck(result, true);
      app.querySelector("#check-status").textContent =
        result.state + (round.hint ? " · Assisted" : "");
      output.textContent =
        result.report +
        "\nTotal with compilation and network: " +
        ((performance.now() - started) / 1000).toFixed(2) +
        " s";
      const record = {
        id: round.id,
        at: Date.now(),
        language: round.language,
        code: round.draft,
        hint: round.hint,
        key: crypto.randomUUID(),
        state: result.state,
        summary: result.summary,
      };
      const account = cloudUser?.id;
      try {
        await submissions(account, (list) => [record, ...list]);
      } catch {
        count("save");
        if (account === cloudUser?.id)
          notify(
            "Verdict received. Local submission history could not be saved.",
          );
      }
      return;
    }
    const result = await runCases(round, controller.signal);
    if (
      execution === controller &&
      !controller.signal.aborted &&
      Date.now() < round.end
    ) {
      output.textContent = resultsText(result);
      recordCheck(result, false);
      app.querySelector("#check-status").textContent = checkStatus(round);
    }
  } catch (error) {
    if (execution === controller) {
      count(provider);
      recordCheck(null, submitting);
      app.querySelector("#check-status").textContent = checkStatus(round);
      output.textContent = controller.signal.aborted
        ? "Execution timed out. Try fewer cases."
        : "Could not run. " + error.message;
    }
  } finally {
    clearTimeout(timeout);
    if (execution === controller) {
      button.disabled = submitButton.disabled = false;
      execution = null;
    }
  }
}
async function askDevice() {
  const current = round,
    output = app.querySelector("#device-feedback");
  const controller = (reviewRequest = new AbortController());
  const button = app.querySelector('[data-action="device-review"]');
  button.disabled = true;
  output.textContent = "Requesting on-device feedback…";
  const download = button.dataset.download === "yes";
  const timeout = setTimeout(
    () => controller.abort(),
    download ? 300000 : 60000,
  );
  try {
    const result = await deviceReview(
      current.id,
      current.turns,
      controller.signal,
      download,
    );
    count("modelReady");
    if (output.isConnected && round === current) {
      if (result.question && current.finished == null) {
        Object.assign(current.turns.at(-1), result);
        current.deviceFeedback =
          "Device AI updated the feedback and next question.";
        persistRound();
        render();
        return;
      }
      current.deviceFeedback = result.feedback;
      output.textContent = result.feedback;
      persistRound();
    }
  } catch (error) {
    if(!controller.signal.aborted) count("modelUnavailable");
    if (output.isConnected && error.message === "download") {
      button.dataset.download = "yes";
      button.textContent = "Download model and review";
      output.textContent =
        "Your browser needs to download a model, which can use several GB. You can continue with local feedback instead.";
      return;
    }
    if (output.isConnected)
      output.textContent =
        "Device AI could not run here. Use the local feedback or try a browser with an installed language model.";
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}

const designDrafts = new Map();
const draftKey = (id) => `recallcode.design.${cloudUser?.id ?? "guest"}.${id}`;
const savedDesign = () =>
  JSON.stringify(data.designs?.find((item) => item.id === designId) ?? null);
let designBase;
function restoreDesign() {
  if (!designId) return;
  designBase = savedDesign();
  const key = draftKey(designId);
  try {
    const pending =
      designDrafts.get(key) ?? JSON.parse(sessionStorage.getItem(key));
    if (
      pending?.draft?.id === designId &&
      validDesign([pending.draft]) &&
      typeof pending.base === "string"
    ) {
      designDrafts.set(key, pending);
      designBase = pending.base;
      return pending.draft;
    }
  } catch {
    /* The saved exercise remains available. */
  }
}
function autosaveDesign(form) {
  scoreDesign(form);
  const draft = readDesign(form);
  if (!draft) return;
  const key = draftKey(draft.id),
    pending = { draft, base: designBase };
  designDrafts.set(key, pending);
  const status = form.querySelector("#design-autosave");
  try {
    sessionStorage.setItem(key, JSON.stringify(pending));
    status.textContent = "Autosaved in this tab.";
  } catch {
    status.textContent =
      "Tab storage unavailable. Save draft before reloading.";
  }
}
function clearDesignDraft(id) {
  const key = draftKey(id);
  designDrafts.delete(key);
  try {
    sessionStorage.removeItem(key);
  } catch {
    /* Tab storage unavailable. */
  }
}
function saveExercise(complete, base = designBase, diagramOnly = false) {
  const current = savedDesign();
  if (base !== current)
    return confirmAction(
      "Exercise changed elsewhere",
      "Saving will replace the answers, practice drills and diagram for this exercise with the draft from this tab.",
      () => saveExercise(complete, current, diagramOnly),
      "Replace answers",
    );

  const form = app.querySelector("#design-form");
  const keepCompleted =
    diagramOnly &&
    data.designs?.some((d) => d.id === designId && d.complete) &&
    [...form.querySelectorAll(`[name="answer"]`)].every((answer) =>
      answer.value.trim(),
    );
  const next = saveDesign(data, form, complete || Boolean(keepCompleted));
  if (!next)
    return notify("Respond to all three checkpoints before finishing.");
  if (complete) {
    if (
      !commitPractice(next, "Exercise saved. See your self-checks in Design.")
    )
      return;
    clearDesignDraft(designId);
    designId = null;
    screen = trackDesign ? "tracks" : "design";
    trackDesign = false;
    window.scrollTo(0, 0);
  } else {
    if (!commit(next)) return;
    clearDesignDraft(designId);
    notify(diagramOnly ? "Diagram and answers saved." : "Draft saved.");
  }
  render();
}

let round = loadRound(null);
let timer;
function persistRound() {
  if (!saveRound(cloudUser?.id, round))
    notify(
      "Tab storage unavailable. Keep this page open to preserve your draft.",
    );
}
function tick() {
  const remaining = remainingTime(round);
  if (remaining === undefined) return;
  if (remaining <= 0) {
    if (modal.open) modal.close();
    persistRound();
    render();
    window.scrollTo(0, 0);
    return;
  }
  const clock = app.querySelector(".clock");
  if (clock) clock.textContent = duration(remaining);
}
function endRound() {
  screen = returnScreen(data, round);
  round = null;
  persistRound();
  window.scrollTo(0, 0);
}
function roundPlan() {
  return calibration(
    data,
    catalog,
    app.querySelector("#round-level").value,
    app.querySelector("#round-source")?.value === "imported",
  );
}
function refreshRecommendation() {
  app.querySelector("#round-recommendation").textContent = recommendation(
    roundPlan(),
    app.querySelector("#round-length").value,
  );
}
function interviewAction(name, value, targetId, roundOptions) {
  if (name === "quiz") {
    quiz(app.querySelector(`[data-action="quiz"][data-value="${value}"]`));
    return;
  }
  if (name === "plan") return openPlanner({
    data, modal, openModal, save(plan) {
      if (!commit({...data, plan})) return false;
      screen = "dashboard";
      render();
      window.scrollTo(0,0);
      return true;
    },
  });
  if (["start-round", "random-round"].includes(name)) {
    if (round || blocked)
      return notify("Resolve the storage issue before starting a round.");
    if (name === "random-round") {
      const plan = roundPlan();
      const question = chooseProblem(plan, data, catalog);
      if (!question)
        return notify(
          "No imported problems at this difficulty. Choose Mixed or change the problem source.",
        );
      targetId = question.id;
      value = Number(app.querySelector("#round-length").value) || plan.minutes;
    }
    round = queueRound(targetId, Number(value), roundOptions, screen === "tracks");
    persistRound();
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (!round) return;
  tick();
  if (name === "leave-round") {
    confirmAction(
      "Discard this round?",
      "Your draft and timer will be lost. This round will not affect your results.",
      endRound,
      "Discard",
    );
    return;
  }
  if (name === "assess") {
    const { updated, due, at } = roundResult(data, round, value);
    if (!commitPractice(updated, `Result saved. Next review on ${due}.`, at)) return;
    const imported=data.imported?.includes(round.id);
    if(imported)trackRecall(independentSolve(updated.attempts.find(a=>a.at===at&&a.id===round.id))?"independent":"completed");
    if (round.mock) count("reports");
    const simulate = round.simulation;
    if(simulate && !beginDesign(cloudUser?.id, {
      id: round.id, outcome: value, seconds: round.seconds,
    },simulate))
      notify("Coding saved. Could not start design because tab storage is full.");
    endRound();
    if (simulate) screen = "coach";
    else if(imported&&screen==="interviews")screen="dashboard";
    render();
    return;
  }
  if (name === "device-review") return askDevice();
  if (round.finished != null) return;
  if (name === "submit-code") return executeRound(true);
  if (round.mock && ["review-code", "discuss"].includes(name)) {
    if (!round.draft.trim()) return notify("Write some code first.");
    round.codeReview = true;
    if (name === "discuss") {
      if (!round.codeAnswer?.trim())
        return notify("Explain the code before checking.");
      round.codeDiscussed = true;
    }
    persistRound();
    updateDiscussion();
    app
      .querySelector(name === "discuss" ? "#code-feedback" : "#code-answer")
      ?.scrollIntoView({ block: "nearest" });
    return;
  }
  if (name === "focus-editor") {
    const panel = app.querySelector(".workbench");
    const expanded = panel.classList.toggle("expanded");
    const button = panel.querySelector('[data-action="focus-editor"]');
    button.setAttribute("aria-pressed", String(expanded));
    button.textContent = expanded ? "Restore layout" : "Expand editor";
    if (!expanded) panel.scrollIntoView({ block: "nearest" });
    return;
  }
  if (name === "wrap-code") {
    const button = app.querySelector('[data-action="wrap-code"]');
    const enabled = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(enabled));
    editor?.wrap(enabled);
    return;
  }
  if (name === "run") return executeRound();
  if (name === "enable-mock" && !round.mock) {
    round.mock = true;
    count("starts");
  }
  if (name === "reply") {
    if (!round.reasoning.trim())
      return notify("Explain your reasoning before sending.");
    if (round.turns.length >= 3) return;
    round.turns.push(
      interviewTurn(round.id, round.turns, round.reasoning.trim()),
    );
    round.reasoning = "";
    round.deviceFeedback = "";
  }
  if (name === "template") {
    if (round.draft.trim())
      return confirmAction(
        "Replace your current code?",
        "This replaces your code with a starter program for the selected language.",
        () => {
          if (round && round.finished == null)
            changeDraft(starter(catalogById.get(round.id), round.language));
        },
        "Replace code",
      );
    changeDraft(starter(catalogById.get(round.id), round.language));
  }
  if (["add-case", "remove-case", "restore-cases"].includes(name))
    resetRun(false);
  if (name === "restore-cases") {
    round.cases = casesFor(round.id);
    round.casesOpen = true;
  }
  if (name === "add-case" && round.cases.length < 5) {
    round.cases.push({ input: "", expected: "" });
    round.casesOpen = true;
  }
  if (name === "remove-case" && round.cases.length > 1) {
    round.cases.splice(Number(value), 1);
    round.casesOpen = true;
  }
  if (name === "finish") finishRound(round);
  if (name === "hint") {
    clearRun();
    round.hintCount = Math.min(3, (round.hintCount || 0) + 1);
    round.hint = true;
  }
  persistRound();
  render();
  if (name === "finish") window.scrollTo(0, 0);
}
function loadSubmissions(id) {
  const host = app.querySelector("#submissions");
  if (host) void showSubmissions(host, cloudUser?.id, id, esc, catalogById);
}
function habitPanel(due) {
  const s = streakSummary(data);
  return streakView(s, due, remindersConfigured && pushSupported());
}

function restoreRoute() {
  const route = readRoute(location.hash);
  screen = route.screen;
  // Only the history entry created from Tracks carries the return destination.
  trackDesign =
    screen === "design" && !!route.id && history.state?.trackExercise === route.id;
  designId =
    screen === "design" && exercises.some((e) => e.id === route.id)
      ? route.id
      : null;
  if (screen === "studio")
    selected = data.questions.find((q) => q.id === route.id)?.id ?? selected;
  if (screen === "catalog") {
    catalogSearch = route.search.slice(0, 100);
    catalogTopic = catalog.some((q) => q.tags.split(", ").includes(route.topic))
      ? route.topic
      : "";
    catalogDifficulty = ["Easy", "Medium", "Hard"].includes(route.difficulty)
      ? route.difficulty
      : "";
    catalogPage = route.page;
  }
}
function syncRoute(replace = false) {
  if (round || (location.hash && !location.hash.startsWith("#/"))) return;
  const id =
    screen === "design"
      ? designId
      : screen === "studio" && /^rc-\d{3}$/.test(selected)
        ? selected
        : null;
  const hash = routeURL(
    screen,
    id,
    screen === "catalog"
      ? {
          q: catalogSearch,
          topic: catalogTopic,
          level: catalogDifficulty,
          page: catalogPage ? catalogPage + 1 : 0,
        }
      : {},
  );
  if (hash !== location.hash)
    history[replace ? "replaceState" : "pushState"](
      screen === "design" && trackDesign && id ? { trackExercise: id } : null,
      "",
      location.pathname + location.search + hash,
    );
}
let paint = 0;
import { founderInvitation } from "./founder.js";

let spotsTimer;
function refreshInvitation() {
  clearTimeout(spotsTimer);
  const target = app.querySelector(".founder-invite");
  if (!target || !cloudConfigured || cloudUser || hasSession()) return;
  remainingFounderSpots().catch(() => null).then((n) => {
    if (!target.isConnected || cloudUser || hasSession()) return;
    const html = founderInvitation(n);
    if (target.innerHTML !== html) target.innerHTML = html;
    if (n !== 0) spotsTimer = setTimeout(refreshInvitation, 60000);
  });
}

let releaseCoach;
function render() {
  app.querySelectorAll(".review-host").forEach(h=>h.dispatchEvent(new Event("cancel-review")));
  releaseCoach?.();
  releaseCoach = null;
  const ticket = ++paint;
  // A reload during an offline module load must restore the requested screen.
  syncRoute();
  const ids = round
    ? [round.id]
    : ["review", "studio", "history"].includes(screen)
      ? data.questions.map((q) => q.catalogId)
      : [];
  const missing = ids.filter(
    (id) => catalogById.has(id) && !catalogById.get(id).code,
  );
  const lessons = !round && screen === "review" && !renderLesson;
  const needEditor = round?.pendingEditor && !editorModule;
  if (missing.length || lessons || needEditor) {
    app.innerHTML = '<main aria-busy="true">Loading practice material…</main>';
    Promise.all([prepare(missing), lessons && loadLessons(), needEditor && preloadEditor()])
      .then(() => {
        if (ticket === paint) render();
      })
      .catch(() => {
        if (ticket !== paint) return;
        count("load");
        app.innerHTML = `<main>Could not load practice material. <button data-action="retry-load">Retry</button>${round ? '<button data-action="leave-round">End early</button>' : ""}</main>`;
      });
    return;
  }
  trackPage(round ? "round" : screen === "coach" ? "interviews" : screen);
  clearInterval(timer);
  clearRun();
  reviewRequest?.abort();
  editor?.destroy();
  editor = null;
  if (round) {
    app.innerHTML =
      `<header class="app-header"><span class="brand">${mark}</span>${themeToggle()}</header><main id="main">` +
      roundView(round) +
      "</main>";
    if (round.finished == null) {
      timer = setInterval(tick, 250);
      void attachEditor(round);
      if (editorReady(round)) {
        persistRound();
        tick();
      }
    } else {
      app
        .querySelector(".solving > .stacked:last-child")
        ?.insertAdjacentHTML("beforeend", submissionPanel(true));
      loadSubmissions(round.id);
    }
    return;
  }
  refreshQueue();
  const due = dueCards(data).length;
  // Don't expose a guest form or a recovery warning while restoring an account.
  // Cached exercises and tab drafts remain usable during the network request.
  if (
    designId &&
    (cloudStatus === "checking" || cloudStatus === "syncing") &&
    (!cloudUser || blocked || (savedDesign() === "null" && !restoreDesign()))
  ) {
    app.innerHTML =
      header(screen, Boolean(data.plan), Boolean(cloudUser), due) +
      '<main id="main" aria-busy="true" data-loading-design>Loading saved exercise…</main>';
    return;
  }
  const showHabit =
    !blocked &&
    (screen === "progress" ||
      (screen === "dashboard" &&
        (data.plan ||
          data.practiceDays?.length ||
          data.history.length ||
          data.attempts?.length)) ||
      (screen === "interviews" && data.attempts?.length) ||
      (screen === "review" && !activeCard() && completed));
  app.innerHTML = `${header(screen, Boolean(data.plan), Boolean(cloudUser), due)}<main id="main">${blocked ? '<div class="warning" role="alert">Saved data could not be loaded. It has not been overwritten. Open Data & backup to export the original data or restore a valid backup.</div>' : ""}${screen === "coach" ? '<div id="coach">Loading interview studio…</div>' : screen === "submissions" ? submissionPanel() : screen === "tracks" ? companyView(data) : screen === "behavior" ? storyBank(data) : screen === "design" ? designExercise(data, designId, esc, restoreDesign()) : screen === "dashboard" ? (data.plan?revision(data):"")+dashboard(data, due)+practiceSummary(data) : screen === "interviews" ? interviewLobby(data) : screen === "profile" ? profileView(cloudUser, progressSummary(data), data.questions.length, accountSection(), founder) : screen === "quiz" ? `<section class="prep solo-quiz"><h1>Quick quiz</h1><article class="challenge" data-index="0">${drillView()}</article><button data-action="navigate" data-value="review">Review flashcards</button></section>` : screen === "review" ? reviewView() : screen === "catalog" ? catalogView() : screen === "library" ? libraryView() : screen === "studio" ? studioView() : screen === "history" ? historyView() : screen === "progress" ? practiceSummary(data) + '<div id=insights></div>' + report(data) + progressView() : screen === "leaderboard" ? leaderboardView(board, Boolean(cloudUser), cloudConfigured, progressSummary(data).strong) : settingsView()}</main><footer><span>RecallCode · Independent interview practice</span><span class="legal-links"><a href="/terms" target="_blank" rel="noopener">Terms of Service</a><a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a><a href="/contact" target="_blank" rel="noopener">Contact</a></span><span><span id="sync-label">${esc(syncLabel())}</span> · <button class="quiet" data-action="navigate" data-value="settings">Manage data</button></span></footer>`;
  const panel=app.querySelector("#insights");
  if(panel)import("./insights.js").then(m=>{if(panel.isConnected)panel.innerHTML=m.insights(data,esc)}).catch(()=>{panel.textContent="Report unavailable. Reload to retry."});
  if (screen === "dashboard") {
    trackRecall("home");
    const quick = '<section class="mobile-practice" aria-label="Mobile practice"><button data-action="navigate" data-value="review">Flashcards</button><button data-action="navigate" data-value="quiz">Quick quiz</button><button data-action="reminder-settings">Daily reminder</button><button data-action="install-help">Install app</button></section>';
    (app.querySelector(".demo-frame") || app.querySelector("main")).insertAdjacentHTML(data.plan ? "afterbegin" : "beforeend", quick);
  }
  mountDemo(app.querySelector(".intro"));
  refreshInvitation();
  if (screen === "coach") {
    const host = app.querySelector("#coach");
    import("./coach.js").then(({ mountCoach }) => {
      if (!host.isConnected) return;
      releaseCoach = mountCoach(host, data, cloudUser?.id, (id,selection) => {
        if (blocked) return notify("Resolve the storage issue before starting.");
        round = queueRound(id, 30, { mode: "mock" }, false);
        round.simulation = selection; count("simulationStart");
        persistRound();
        render();
        window.scrollTo(0, 0);
      });
    }).catch(() => {
      if (host.isConnected) host.innerHTML = 'Could not load interview studio. <button data-action="retry-load">Retry</button>';
    });
  }
  if (screen === "submissions") loadSubmissions();
  if (showHabit)
    app.querySelector("main").insertAdjacentHTML("afterbegin", habitPanel(due));
  const exerciseForm = app.querySelector("#design-form");
  if (exerciseForm) {
    scoreDesign(exerciseForm);
    const lab = exerciseForm.querySelector("#design-lab");
    if (lab)
      import("./design-lab.js")
        .then(({ mountDesignLab }) => {
          if (exerciseForm.isConnected) mountDesignLab(exerciseForm);
        })
        .catch(() => {
          lab.textContent = "Practice drills could not load. Reload to retry. Your saved work is intact.";
        });
    if (exerciseForm.dataset.diagram !== "null") {
      import("./diagram-editor.js")
        .then(({ preview }) => {
          if (exerciseForm.isConnected) preview(exerciseForm);
        })
        .catch(() =>
          notify("Diagram preview could not load. Your saved work is intact."),
        );
    }
  }
}
function openModal(title, body, onSubmit) {
  modal.innerHTML = `<form id="modal-form"><div class="modal-header"><h2 id="modal-title">${title}</h2><button type="button" class="quiet" data-close aria-label="Close dialog">×</button></div>${body}<p class="form-error" role="alert" id="form-error"></p><div class="modal-footer"><button type="button" data-close>Cancel</button><button type="submit" class="primary">Save</button></div></form>`;
  modal
    .querySelectorAll("[data-close]")
    .forEach((b) => (b.onclick = () => modal.close()));
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    try {
      onSubmit(new FormData(e.currentTarget));
    } catch (error) {
      modal.querySelector("#form-error").textContent = error.message;
    }
  };
  modal.showModal();
}
function field(
  label,
  name,
  value = "",
  { area = false, required = false, type = "text", max = 100000 } = {},
) {
  return `<label>${label}${area ? `<textarea name="${name}" ${required ? "required" : ""} maxlength="${max}" ${name === "code" ? 'class="code-input" spellcheck="false"' : ""}>${esc(value)}</textarea>` : `<input name="${name}" type="${type}" value="${esc(value)}" ${required ? "required" : ""} maxlength="${max}">`}</label>`;
}
function editQuestion(questionId) {
  const q = data.questions.find((q) => q.id === questionId) || {
    id: id(),
    title: "",
    difficulty: "Easy",
    tags: "",
    url: "",
    context: "",
    notes: "",
    solution: "",
    code: "",
    language: "Java",
  };
  openModal(
    questionId ? "Edit question" : "Add question",
    `<div class="form-grid">${field("Question title", "title", q.title, { required: true, max: 200 })}<label>Difficulty<select name="difficulty">${options(["Easy", "Medium", "Hard"], q.difficulty)}</select></label>${field("Topics / tags", "tags", q.tags, { max: 500 })}${field("Personal reference URL (optional)", "url", q.url, { type: "url", max: 2000 })}</div>${field("Problem context · examples & constraints", "context", q.context, { area: true, required: true })}${field("Personal notes", "notes", q.notes, { area: true })}${field("Solution explanation", "solution", q.solution, { area: true })}${field("Code language", "language", q.language, { max: 30 })}${field("Full solution code", "code", q.code, { area: true })}`,
    (form) => {
      const updated = { ...q, ...Object.fromEntries(form.entries()) };
      for (const k of Object.keys(updated))
        if (typeof updated[k] === "string") updated[k] = updated[k].trim();
      if (!updated.title || !updated.context)
        throw new Error("Add a title and question context.");
      if (
        updated.url &&
        !["http:", "https:"].includes(new URL(updated.url).protocol)
      )
        throw new Error("Use an http or https URL.");
      const questions = questionId
        ? data.questions.map((x) => (x.id === q.id ? updated : x))
        : [...data.questions, updated];
      if (commit({ ...data, questions })) {
        selected = q.id;
        modal.close();
        if (!questionId) screen = "studio";
        render();
        notify("Question saved.");
      }
    },
  );
}
function editCard(cardId) {
  const card = practiceCard(data.cards.find((c) => c.id === cardId)),
    questionId = card?.questionId || selected;
  if (!questionId) return editQuestion();
  openModal(
    card ? "Edit flashcard" : "New flashcard",
    `<p class="muted">Linked to ${esc(data.questions.find((q) => q.id === questionId).title)}</p><label>Card type<select name="type">${options(TYPES, card?.type || "Key insight")}</select></label>${field("Front · recall prompt", "front", card?.front, { area: true, required: true })}${field("Back · explanation", "back", card?.back, { area: true, required: true })}`,
    (form) => {
      const front = String(form.get("front")).trim(),
        back = String(form.get("back")).trim(),
        type = String(form.get("type"));
      if (!front || !back) throw new Error("Add both a prompt and an answer.");
      const updated = card
        ? { ...card, front, back, type }
        : newCard(questionId, front, back, type);
      if (
        commit({
          ...data,
          cards: card
            ? data.cards.map((c) => (c.id === cardId ? updated : c))
            : [...data.cards, updated],
        })
      ) {
        modal.close();
        if (!card) resetSession();
        render();
        notify("Flashcard saved.");
      }
    },
  );
}
function confirmAction(title, text, action, label = "Delete") {
  openModal(title, `<p>${esc(text)}</p>`, () => {
    if (action() !== false) {
      modal.close();
      render();
    }
  });
  modal.querySelector('[type="submit"]').textContent = label;
}
function rate(rating) {
  const card = activeCard();
  if (!revealed || !card) return;
  const now = Date.now(),
    updated = schedule(card, rating, now);
  if (
    commitPractice(
      {
        ...data,
        cards: data.cards.map((c) => (c.id === card.id ? updated : c)),
        history: [...data.history, { cardId: card.id, rating, at: now }],
      },
      feedbackMessage(rating),
      now,
    )
  ) {
    void playFeedback(rating.toLowerCase(), feedback);
    queue.shift();
    completed++;
    revealed = false;
    contextTab = "problem";
    render();
  }
}
function setMenu(open) {
  const btn = app.querySelector(".menu-toggle");
  if (!btn) return;
  btn.setAttribute("aria-expanded", String(open));
  app.querySelector("#site-nav").classList.toggle("expanded", open);
  if (!open) app.querySelector(".tools").open = false;
  else app.querySelector("#site-nav button").focus();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && app.querySelector(".workbench.expanded")) {
    app.querySelector('[data-action="focus-editor"]').click();
    return;
  }
  if (e.key !== "Escape" || modal.open) return;
  const tools = app.querySelector(".tools[open]");
  if (tools) {
    tools.open = false;
    tools.querySelector("summary").focus();
  } else if (app.querySelector("#site-nav.expanded")) {
    setMenu(false);
    app.querySelector(".menu-toggle").focus();
  }
});
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#site-nav,.menu-toggle")) setMenu(false);
  else if (!e.target.closest(".tools") && app.querySelector(".tools[open]"))
    app.querySelector(".tools").open = false;
});
async function editMistake(id) {
  const ticket = paint;
  await prepare([id]);
  if (ticket !== paint) return;
  const entry = catalogById.get(id);
  const card = reviewTarget(data, entry);
  const options = { required: true, area: true, max: 800 };
  openModal("Mistake notebook",
    `<h3>${esc(entry.title)}</h3><p>${esc(entry.pitfall)}</p>
    <p class="small">${card ? "Attach to your existing card and keep its schedule and text." : "Add one edge case card for tomorrow."}</p>
    ${card ? `<blockquote>${esc(practiceCard(card).front)}</blockquote>` : ""}
    ${field("What caused the mistake?", "cause", card?.mistake?.cause, options)}
    ${field("Boundary input and expected output", "boundary", card?.mistake?.boundary, options)}`,
    form => {
      if (reviewTarget(data, entry) !== card) throw Error("This card changed. Reopen it to review your latest notes.");
      if (!commit(rememberMistake(data,entry,form.get("cause"),form.get("boundary")))) return;
      modal.close();
      notify("Saved to your mistake notebook in Progress.");
      render();
    });
  modal.querySelector('[type="submit"]').textContent = "Save mistake";
}

async function action(name, value, targetId, roundOptions) {
  if (name === "weekly-export") return import("./insights.js").then(m=>m.downloadReport(data));
  if (name === "mistake") return editMistake(targetId);
  if (name === "delete-submission") {
    const account = cloudUser?.id;
    return confirmAction(
      "Delete submission?",
      "This removes the saved code from this browser. Your practice results stay in place.",
      () => {
        void submissions(account, (list) =>
          list.filter((item) => item.key !== value),
        )
          .then(() => {
            if (account === cloudUser?.id) render();
          })
          .catch(() => notify("Could not delete this submission."));
      },
    );
  }
  if (name === "retry-load") {
    // Failed module imports can remain cached for this document.
    if (round && saveRound(cloudUser?.id, round)) return location.reload();
    return render();
  }
  if (["preview-catalog", "show-lab", "enroll"].includes(name)) {
    const ticket = paint;
    await Promise.all([prepare([targetId]), name !== "enroll" && loadLessons()]);
    if (ticket !== paint) return;
  }
  if (["login", "email-login"].includes(name)) await connectCloud();
  if (name === "install-help") {
    await action("navigate", "settings");
    app.querySelector("#install-help").open = true;
    app.querySelector("#install-help").scrollIntoView({block:"center"});
    return;
  }
  if (name === "reminder-settings") {
    await action("navigate", "settings");
    app.querySelector("#reminder-time").focus();
    return;
  }
  if (name === "menu") return setMenu(!app.querySelector("#site-nav.expanded"));
  if (name === "drill") {
    const box = app.querySelector(".challenge");
    box.dataset.index = value;
    box.innerHTML = drillView(Number(value));
    box.querySelector("h2").focus({ preventScroll: true });
    if (matchMedia("(max-width: 760px)").matches) box.scrollIntoView({block:"start"});
    return;
  }
  if (name === "topic-preview") {
    const panel = app.querySelector("#topic-preview");
    panel.innerHTML = topicPreview(Number(value));
    panel.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
    return;
  }
  if (name === "show-lab") {
    previewCatalog(targetId);
    const lab = modal.querySelector(".algorithm-lab");
    if (lab) {
      lab.closest("details").open = true;
      lab.querySelector("select")?.focus({ preventScroll: true });
      lab.scrollIntoView({ block: "center" });
    }
    return;
  }
  if (name === "open-topic") {
    catalogSearch = catalogDifficulty = "";
    catalogPage = 0;
    catalogTopic = value;
    return action("navigate", "catalog");
  }
  if (round || ["plan", "start-round", "random-round", "quiz"].includes(name))
    return interviewAction(name, value, targetId, roundOptions);
  if (name === "imported") {
    const [{ openSolvedImport }] = await Promise.all([
      import("./import-solved.js"),
      prepare(),
    ]);
    return openSolvedImport({
      openModal,
      modal,
      getData: () => data,
      direct:screen==="dashboard",
      save: (next,ids) => {
        const home=screen==="dashboard";
        const fromInterviews = screen === "interviews";
        if (!commit(next)) return false;
        resetSession();
        trackRecall("import");
        if(ids?.length){
          const id=ids[Math.floor(Math.random()*ids.length)];
          interviewAction("start-round",30,id,{mode:"practice"});
          return true;
        }
        screen = home?"dashboard":fromInterviews ? "interviews" : "catalog";
        catalogPage = 0;
        catalogSearch = "";
        catalogDifficulty = "";
        catalogTopic = "";
        render();
        if (fromInterviews) {
          app.querySelector("#round-source").value = "imported";
          refreshRecommendation();
        }
        notify("Imported solved problems. Existing schedules were preserved.");
        return true;
      },
    });
  }
  if (name === "choose-company") {
    const next = { ...data };
    if (value) next.company = value;
    else delete next.company;
    if (commit(next)) {
      render();
      app
        .querySelector("#active-company")
        ?.scrollIntoView({ block: "start" });
    }
    return;
  }
  if (name.startsWith("story-")) {
    return storyAction(name, value, targetId, {
      openModal,
      modal,
      confirmAction,
      getData: () => data,
      finishRehearsal() {
        if (!commitPractice(data, "Rehearsal complete.")) {
          modal.querySelector("#form-error").textContent =
            "Could not save your practice day.";
          return false;
        }
        return true;
      },
      save(stories, message) {
        if (!commit({ ...data, stories }))
          throw Error("Could not save. Check your storage or sync status.");
        if (name !== "story-delete") {
          modal.close();
          render();
        }
        notify(message);
      },
    });
  }
  if (name === "diagram-open") {
    const form = app.querySelector("#design-form");
    const { openDiagram } = await import("./diagram-editor.js");
    if (form?.isConnected && !app.querySelector(".drawing-dialog")) {
      openDiagram(
        form,
        exercises.find((t) => t.id === designId),
        () => autosaveDesign(form),
        () => saveExercise(false, designBase, true),
      );
      app.querySelector(".drawing-dialog").addEventListener(
        "close",
        () => {
          if (form.isConnected && cloudUser) refreshSavedDesign();
        },
        { once: true },
      );
    }
    return;
  }
  if (name === "design-open") {
    trackDesign = screen === "tracks";
    designId = targetId;
    screen = "design";
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (name === "design-save" || name === "design-complete")
    return saveExercise(name === "design-complete");
  if (name === "leaderboard-refresh") return loadLeaderboard();
  if (name === "leaderboard-join" || name === "leaderboard-leave") {
    if (!cloudUser || !cloud) return;
    const displayName =
      name === "leaderboard-leave"
        ? board.profile?.display_name
        : document.querySelector("#leaderboard-name").value.trim();
    if (!displayName || displayName.length < 2 || displayName.length > 30)
      return notify("Choose a display name between 2 and 30 characters.");
    const account = cloudUser.id;
    document
      .querySelectorAll('[data-action^="leaderboard-"]')
      .forEach((b) => (b.disabled = true));
    try {
      const { error } = await cloud.client.rpc("set_leaderboard_profile", {
        p_display_name: displayName,
        p_participating: name === "leaderboard-join",
      });
      if (error) throw error;
      if (cloudUser?.id !== account) return;
      await loadLeaderboard();
      notify(
        name === "leaderboard-leave"
          ? "You left the leaderboard."
          : "Leaderboard profile saved.",
      );
    } catch {
      if (cloudUser?.id === account) {
        render();
        notify("Could not save leaderboard preferences. Please try again.");
      }
    }
    return;
  }
  if (name === "navigate" && value === "leaderboard") {
    designId = null;
    screen = "leaderboard";
    render();
    return loadLeaderboard();
  }
  if (name === "preview-sound") {
    const played = await playFeedback(value, { ...feedback, sound: true });
    if (!played) notify("Audio is unavailable in this browser.");
  }
  if (
    name === "enable-reminders" ||
    name === "disable-reminders" ||
    name === "test-reminder"
  ) {
    const button = document.querySelector(`[data-action="${name}"]`);
    if (button) button.disabled = true;
    try {
      if (name === "enable-reminders") {
        await enableReminders(
          document.querySelector("#reminder-time").value,
          (message) => {
            const status = document.querySelector("#reminder-setup-status");
            if (status) status.textContent = message;
          },
        );
        notify("Daily reminder saved.");
      } else if (name === "disable-reminders") {
        await disableReminders();
        notify("Daily reminders turned off.");
      } else {
        await testReminder();
        notify("Test notification sent. Check your device notifications.");
      }
    } catch (error) {
      notify(error.message);
    } finally {
      render();
    }
  }
  if (name === "preview-catalog") previewCatalog(targetId);
  if (name === "enroll") {
    if (commit(enrollQuestion(data, targetId))) {
      resetSession();
      render();
      notify("Added to your practice.");
    }
  }
  if (name === "catalog-page") {
    catalogPage += Number(value);
    document.querySelector("#catalog-results").innerHTML = catalogResults();
    syncRoute(true);
  }
  if (name === "login") {
    if (cloud) await cloud.login(value || "github");
    else notify("Cloud login is not configured yet.");
  }
  if (name === "sync") {
    await cloud?.store.sync();
    render();
  }
  if (name === "signout") {
    if (cloud.store.envelope?.dirty) {
      notify(
        "You have unsynced changes. Sync or export them before signing out.",
      );
      return;
    }
    await cloud.signout();
  }
  if (name === "resolve-sync")
    confirmAction(
      "Resolve sync conflict?",
      value === "remote"
        ? "Replace this device’s progress with the cloud copy? A local recovery copy is kept."
        : "Replace cloud progress with this device’s copy? Export first if you need both copies.",
      () => {
        void cloud.store.resolve(value).catch((e) => notify(e.message));
      },
      "Use selected copy",
    );
  if (name === "import-guest") {
    let guest;
    try {
      guest = validateData(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
      notify("No valid guest practice to import.");
      return;
    }
    confirmAction(
      "Import guest practice?",
      `Replace your account’s practice, plan and interview results with ${guest.questions.length} guest questions? Export account progress first if you need both.`,
      () => {
        const saved = commit(guest);
        if (saved) resetSession();
        return saved;
      },
      "Import & sync",
    );
  }
  if (name === "email-login") {
    openModal(
      "Email sign in",
      `${field("Email", "email", "", { type: "email", required: true, max: 254 })}${field("Password", "password", "", { type: "password", required: true, max: 128 })}<label><input type="checkbox" name="signup" class="inline-check"> Create a new account</label><p class="small muted">New accounts may require email confirmation. Email delivery must be configured by the site owner.</p>`,
      (form) => {
        void cloud
          .password(
            String(form.get("email")),
            String(form.get("password")),
            form.has("signup"),
          )
          .then((result) => {
            modal.close();
            notify(
              result.data.session
                ? "Signed in."
                : "Check your email to confirm your account.",
            );
          })
          .catch((error) => {
            modal.querySelector("#form-error").textContent = error.message;
          });
      },
    );
    modal.querySelector('[type="submit"]').textContent = "Continue";
  }
  if (name === "navigate") {
    designId = null;
    screen = value;
    window.scrollTo(0, 0);
    if (screen === "review" && !queue.length) resetSession();
    render();
  }
  if (name === "context") {
    contextOpen = !contextOpen;
    render();
  }
  if (name === "context-tab") {
    contextTab = value;
    render();
  }
  if (name === "reveal") {
    revealed = !revealed;
    render();
    if (matchMedia("(max-width: 760px)").matches) {
      const answer = app.querySelector(".answer");
      const ratings = app.querySelector(".ratings");
      const fits = answer && ratings && ratings.getBoundingClientRect().bottom - answer.getBoundingClientRect().top < innerHeight - 32;
      (fits ? ratings : answer || app.querySelector(".flash"))?.scrollIntoView({ block: fits ? "nearest" : "start" });
    }
  }
  if (name === "rate") rate(value);
  if (name === "check-due") {
    resetSession();
    render();
  }
  if (name === "new-question") editQuestion();
  if (name === "edit-question") editQuestion(targetId);
  if (name === "manage") {
    selected = targetId;
    screen = "studio";
    render();
  }
  if (name === "new-card") editCard();
  if (name === "edit-card") editCard(targetId);
  if (name === "suspend-card") {
    if (
      commit({
        ...data,
        cards: data.cards.map((c) =>
          c.id === targetId ? { ...c, suspended: !c.suspended } : c,
        ),
      })
    ) {
      resetSession();
      render();
    }
  }
  if (name === "delete-question")
    confirmAction(
      "Delete question?",
      "This removes the question, its flashcards, and their review history. Export a backup first if you need to keep a copy.",
      () => {
        if (!commit(removeQuestion(data, targetId))) return false;
        resetSession();
      },
    );
  if (name === "delete-card")
    confirmAction(
      "Delete flashcard?",
      "This removes the card and its review history.",
      () => {
        if (
          !commit({
            ...data,
            cards: data.cards.filter((c) => c.id !== targetId),
            history: data.history.filter((r) => r.cardId !== targetId),
          })
        )
          return false;
        resetSession();
      },
    );
  if (name === "copy-code") {
    const c = activeCard(),
      q = data.questions.find((q) => q.id === c?.questionId);
    try {
      await navigator.clipboard.writeText(q?.code || "");
      notify("Code copied.");
    } catch {
      notify("Clipboard unavailable. Select the code to copy it.");
    }
  }
  if (name === "export") {
    let raw;
    try {
      raw = blocked
        ? localStorage.getItem(cloudUser ? cloud.store.key() : STORAGE_KEY)
        : JSON.stringify(data, null, 2);
    } catch {
      notify("Browser storage cannot be read.");
      return;
    }
    if (!raw) {
      notify("No stored data available to export.");
      return;
    }
    const url = URL.createObjectURL(
        new Blob([raw], { type: "application/json" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = `recallcode-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  if (name === "import") document.querySelector("#import-file").click();
}
app.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b) return;
  e.preventDefault();
  if (b.dataset.action === "copy-submission") {
    const program = b.closest(".submission").querySelector("code").textContent;
    void navigator.clipboard
      .writeText(program)
      .then(() => notify("Code copied."))
      .catch(() => notify("Select the code to copy it."));
    return;
  }
  if (b.closest("#site-nav")) setMenu(false);
  action(b.dataset.action, b.dataset.value, b.dataset.id, {
    recommended: b.dataset.recommended==='yes',
    mode: b.dataset.mode,
    limitSeconds: b.dataset.seconds ? Number(b.dataset.seconds) : undefined,
  }).catch(() =>
    notify("That action could not be completed. Your saved data is unchanged."),
  );
});
app.addEventListener("input", (e) => {
  if (e.target.id === "draft" && round && round.finished == null) {
    if (Date.now() >= round.end) return tick();
    changeDraft(e.target.value);
  }
  if (e.target.closest("#design-form")) {
    if (e.target.name === "answer")
      e.target.form.querySelector("[name=feedback-reviewed]").checked = false;
    autosaveDesign(e.target.form);
  }
  if (round?.finished != null && e.target.id === "alternative") {
    round.alternative = e.target.value;
    persistRound();
  }
  if (round && round.finished == null && e.target.id === "code-answer") {
    round.codeAnswer = e.target.value;
    round.codeDiscussed = false;
    app.querySelector("#code-feedback").textContent = "";
    persistRound();
  }
  if (round && round.finished == null && e.target.id === "reasoning") {
    round.reasoning = e.target.value;
    persistRound();
  }
  if (round && round.finished == null && e.target.dataset.case !== undefined) {
    round.cases[Number(e.target.dataset.case)][e.target.dataset.field] =
      e.target.value;
    resetRun(false);
    if (round.codeReview) updateDiscussion();
    persistRound();
  }
  if (e.target.id === "search") {
    query = e.target.value;
    document.querySelector("#question-list").innerHTML = questionRows();
  }
  if (e.target.id === "catalog-search") {
    catalogSearch = e.target.value;
    catalogPage = 0;
    document.querySelector("#catalog-results").innerHTML = catalogResults();
    syncRoute(true);
  }
});
app.addEventListener("change", async (e) => {
  if (["round-level", "round-length", "round-source"].includes(e.target.id))
    return refreshRecommendation();
  if (e.target.id === "editor-font") {
    const content =
      app.querySelector(".cm-editor") ?? app.querySelector("#draft");
    if (content) content.style.fontSize = Number(e.target.value) + "px";
    return;
  }
  if (e.target.id === "weekly-goal") {
    if (!commit({ ...data, weeklyGoal: Number(e.target.value) })) {
      e.target.value = data.weeklyGoal ?? 3;
      return;
    }
    app.querySelector(".habit").outerHTML = habitPanel(dueCards(data).length);
    app.querySelector(".habit-options").open = true;
    app.querySelector("#weekly-goal").focus({ preventScroll: true });
    notify("Weekly goal saved.");
    return;
  }
  if (e.target.id === "language" && round && round.finished == null) {
    resetRun();
    round.language = e.target.value;
    persistRound();
    render();
    return;
  }
  if (e.target.id === "sound-enabled" || e.target.id === "sound-volume") {
    const next = {
      ...feedback,
      ...(e.target.id === "sound-enabled"
        ? { sound: e.target.checked }
        : { volume: Number(e.target.value) / 100 }),
    };
    try {
      saveFeedback(next);
      feedback = next;
      if (feedback.sound) void playFeedback("good", feedback);
    } catch {
      notify("Could not save sound preferences.");
      render();
    }
  }
  if (e.target.id === "catalog-difficulty") {
    catalogDifficulty = e.target.value;
    catalogPage = 0;
    document.querySelector("#catalog-results").innerHTML = catalogResults();
    syncRoute(true);
  }
  if (e.target.id === "catalog-topic") {
    catalogTopic = e.target.value;
    catalogPage = 0;
    document.querySelector("#catalog-results").innerHTML = catalogResults();
    syncRoute(true);
  }
  if (e.target.id === "daily-limit") {
    const limit = Number(e.target.value);
    if (!Number.isInteger(limit) || limit < 0 || limit > 100) {
      notify("Choose a whole number from 0 to 100.");
      return;
    }
    if (
      commit({ ...data, settings: { ...data.settings, newCardsPerDay: limit } })
    ) {
      resetSession();
      notify("Daily limit saved.");
    }
  }
  if (e.target.id === "difficulty") {
    difficulty = e.target.value;
    document.querySelector("#question-list").innerHTML = questionRows();
  }
  if (e.target.id === "question-select") {
    selected = e.target.value;
    render();
  }
  if (e.target.id === "import-file") {
    const file = e.target.files[0];
    if (!file) return;
    try {
      if (file.size > 20 * 1024 * 1024)
        throw new Error("Backup is too large (maximum 20 MB).");
      const incoming = validateData(JSON.parse(await file.text()));
      confirmAction(
        "Restore this backup?",
        `Replace current data, including your plan and interview results, with ${incoming.questions.length} questions and ${incoming.cards.length} cards? Export your current data first if needed.`,
        () => {
          try {
            if (cloudUser) {
              cloud.store.save(incoming);
            } else {
              saveData(localStorage, incoming);
            }
            data = incoming;
            blocked = false;
            selected = data.questions[0]?.id;
            resetSession();
            notify("Backup restored.");
          } catch {
            notify("Restore failed. Existing data is unchanged.");
            return false;
          }
        },
        "Replace & restore",
      );
    } catch (error) {
      notify(
        error instanceof SyntaxError
          ? "This file is not valid JSON. No data was changed."
          : error.message,
      );
    } finally {
      e.target.value = "";
    }
  }
});
document.addEventListener("keydown", (e) => {
  if (
    round ||
    modal.open ||
    screen !== "review" ||
    e.target.closest(".learning-guide") ||
    /INPUT|TEXTAREA|SELECT|BUTTON|A/.test(e.target.tagName) ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey
  )
    return;
  if (e.code === "Space" && activeCard()) {
    e.preventDefault();
    revealed = !revealed;
    render();
  }
  if (revealed && ["1", "2", "3", "4"].includes(e.key))
    rate(RATINGS[Number(e.key) - 1]);
});
window.addEventListener("storage", (e) => {
  if (cloudUser && e.key === cloud?.store.key())
    return cloud.store.storageChanged();
  if (cloudUser || e.key !== STORAGE_KEY) return;
  try {
    if (!e.newValue) throw new Error();
    data = validateData(JSON.parse(e.newValue));
    blocked = false;
    resetSession();
    if (!designId && !round && screen !== "coach") render();
    notify("Updated from another tab.");
  } catch {
    blocked = true;
    render();
    notify(
      "Stored data changed unexpectedly. Restore a valid backup before editing.",
    );
  }
});
restoreRoute();
window.addEventListener("popstate", () => {
  if (modal.open) modal.close();
  if (round) return;
  restoreRoute();
  render();
  if (screen === "leaderboard") void loadLeaderboard();
  window.scrollTo(0, 0);
});
let connecting;
async function connectCloud() {
  if (!cloudConfigured) return;
  if (!connecting)
    connecting = prepare()
      .then(() => createCloud(cloudOptions))
      .then((client) => (cloud = client))
      .catch((error) => {
        connecting = null;
        throw error;
      });
  return connecting;
}
function refreshSavedDesign() {
  if (
    designId &&
    savedDesign() !== designBase &&
    !designDrafts.has(draftKey(designId)) &&
    !app.querySelector(".drawing-dialog")
  )
    render();
}
const cloudOptions = {
  pack: packData,
  unpack: unpackData,
  onUser(user) {
    if (user?.id !== cloudUser?.id) {
      if (modal.open) modal.close();
      if (cloudUser) {
        saveRound(cloudUser.id, null);
        clearSimulation(cloudUser.id);
        for (const { id } of exercises) clearDesignDraft(id);
      }
      designId = null;
      round = loadRound(user?.id);
      if (user) restoreRoute();
      else screen = "dashboard";
    }
    cloudUser = user;
    founder = false;
    if (user) queueMicrotask(async () => {
      try {
        const result = await cloud.client.from("founding_members").select("slot").eq("user_id", user.id).maybeSingle();
        if (cloudUser?.id !== user.id || result.error || !result.data) return;
        founder = true;
        if (screen === "profile" && !round && !modal.open) render();
      } catch {
        // Optional recognition must never block sign-in or practice.
      }
    });
    ++boardRequest;
    board = { rows: [], profile: null, loading: false, error: false };
    if (user) {
      data = { version: 1, questions: [], cards: [], history: [] };
      cloudStatus = "checking";
      blocked = true;
    } else {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        data = raw ? validateData(JSON.parse(raw)) : seedData();
        blocked = false;
      } catch {
        data = { version: 1, questions: [], cards: [], history: [] };
        blocked = true;
      }
    }
    selected = data.questions[0]?.id;
    resetSession();
    render();
  },
  onData(next, source) {
    data = next;
    blocked = false;
    selected = data.questions[0]?.id;
    resetSession();
    if (round || (screen === "coach" && source !== "account")) return;
    if (!designId || source === "account") render();
    else refreshSavedDesign();
  },
  onStatus(status, message) {
    cloudStatus = status;
    cloudMessage = message;
    const syncLabelNode = app.querySelector("#sync-label");
    if (syncLabelNode && (designId || screen === "coach" || screen === "submissions" || app.querySelector(".landing")))
      syncLabelNode.textContent = syncLabel();
    else if (!round && (!designId || app.querySelector("[data-loading-design]")))
      render();
    if (screen === "leaderboard" && status === "saved") void loadLeaderboard();
  },
};
if (!hasSession() && cloudConfigured) cloudStatus = "signedout";
render();
function resumeCloud() {
  if (hasSession() && !cloud)
    void connectCloud().catch(() => {
      const message = "Unable to load cloud sync. Try reconnecting.";
      if (app.querySelector("[data-loading-design]"))
        cloudOptions.onStatus("error", message);
      notify(message);
    });
}
resumeCloud();
window.addEventListener("storage", (e) => {
  if (e.key?.endsWith("-auth-token")) resumeCloud();
});
window.addEventListener("online", resumeCloud);
window.addEventListener("online", () => void cloud?.store.sync());
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    refreshPracticeDay();
    void cloud?.store.sync();
  }
});
function refreshPracticeDay() {
  const panel = app.querySelector(".habit");
  if (!panel || panel.dataset.day === dateKey() || modal.open || round) return;
  if (screen === "dashboard" && (data.plan||data.attempts?.length)) render();
  else panel.outerHTML = habitPanel(dueCards(data).length);
}
setInterval(refreshPracticeDay, 60000);
