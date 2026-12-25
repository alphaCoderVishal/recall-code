import { catalog } from "./catalog.js";
import { exercises } from "./design-core.js";
import { interactiveIds } from "./lesson-index.js";
import { languages } from "./runner.js";

const paths = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  play: "M7 4l13 8-13 8z",
  check: "m5 12 4 4 10-10",

  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18",
  repeat: "M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l4 2",
  design: "M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4m-7 4v-4h14v4",
  cards: "M3 8h18v13H3zM6 5h12M9 2h6",

  moon: "M20.7 14A9 9 0 0 1 10 3.3a9 9 0 1 0 10.7 10.7Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  settings:
    "M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  next: "m9 6 6 6-6 6",
  spark: "m13 2-10 12h8l-1 8 11-13h-9z",
  import: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
};
const icon = (name) =>
  `<svg class="ico i-${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
export const mark = `<img src="./favicon.svg" alt="" width="35" height="35">Recall<span>Code</span>`;

export function themeToggle() {
  return `<button type="button" class="quiet theme-toggle" aria-label="Dark mode" aria-pressed="${document.documentElement.dataset.theme === "dark"}" title="Toggle dark mode">${icon("moon")}${icon("sun")}</button>`;
}

export function header(screen, hasPlan, loggedIn, due) {
  const links = [
    ...(hasPlan ? [["dashboard", "Dashboard"]] : []),
    ["catalog", "Explore 250"],
    ["interviews", "Interviews"],
    ["design", "Design"],
    ["behavior", "Behavioral"],
    ["tracks", "Tracks"],
    ["review", "Daily review"],
    ["progress", "Progress"],
  ];
  const nav = ([key, label]) =>
    `<button class="nav-button ${key === screen ? "active" : ""}" data-action="navigate" data-value="${key}" ${screen === key ? 'aria-current="page"' : ""}>${label}${key === "review" && due ? `<span class="nav-count">${due}</span>` : ""}</button>`;
  return `<header class="app-header"><a class="brand" href="#" data-action="navigate" data-value="dashboard" aria-label="RecallCode home">${mark}</a>
  <nav id="site-nav" aria-label="Main navigation">${links.map(nav).join("")}
  <details class="tools"><summary>More</summary><div>
    <button data-action="imported">Import solved problems</button>
    ${[
      ["quiz", "Quick quiz"],
      ["library", "Questions"],
      ["studio", "Card studio"],
      ["history", "History"],
      ["submissions","Submission history"],
      ["leaderboard", "Leaderboard"],
    ]
      .map(nav)
      .join("")}
  </div></details></nav>
  ${themeToggle()}
  <button class="quiet backup-button" data-action="navigate" data-value="settings" title="Data &amp; backup"  ${screen === "settings" ? 'aria-current="page"' : ""}>${icon("settings")}</button>
  <button class="account-button" data-action="navigate" data-value="profile" ${screen === "profile" ? 'aria-current="page"' : ""}>${loggedIn ? "Profile" : "Login"}</button>
  <button class="menu-toggle quiet" data-action="menu" aria-controls="site-nav" aria-expanded="false" aria-label="Menu">${icon("menu")}${icon("close")}</button>
  </header>`;
}

const drills = [
  {
    title: "Can you spot the bug?",
    name: "ledger.py",
    prompt:
      "A ledger needs two separate entries totaling 12. Which positions does this code print?",
    lines: [
      "nums, seen = [6, 12, 9, 6], {}",
      "for i, x in enumerate(nums):",
      "    seen[x] = i",
      "    if 12 - x in seen:",
      "        print([seen[12 - x], i])",
      "        break",
    ],
    answers: ["[0, 3]", "[0, 0]", "[1, 2]"],
    correct: 1,
    line: 3,
    why: "The first 6 finds itself. Look up the complement before storing the current index.",
    id: "rc-001",
  },
  {
    title: "Where does the search stop?",
    name: "search.py",
    prompt:
      "The target is missing from this sorted list. Which index does the loop print?",
    lines: [
      "a, target = [2, 5, 8, 9], 6",
      "lo, hi = 0, len(a)",
      "while lo < hi:",
      "    mid = (lo + hi) // 2",
      "    if a[mid] < target: lo = mid + 1",
      "    else: hi = mid",
      "print(lo)",
    ],
    answers: ["2", "3", "1"],
    correct: 0,
    line: 5,
    why: "The pointers meet at index 2. That’s the first value at least as large as 6, where you could insert it.",
    id: "rc-051",
  },
  {
    title: "Which price counts?",
    name: "profit.py",
    prompt:
      "Buy once and sell later. What is the largest profit the loop finds?",
    lines: [
      "prices = [8, 3, 7, 2, 5]",
      "low, best = prices[0], 0",
      "for price in prices:",
      "    best = max(best, price - low)",
      "    low = min(low, price)",
      "print(best)",
    ],
    answers: ["6", "5", "4"],
    correct: 2,
    line: 4,
    why: "Buy at 3 and sell at 7 for a profit of 4. The lower price of 2 comes after 7, so it cannot be paired with it.",
    id: "rc-072",
  },
];
const paint = (line) =>
  line
    .replaceAll("<", "&lt;")
    .replace(
      /\b(for|in|if|break|while|else|len|max|min|enumerate|print|\d+)\b/g,
      (word) =>
        `<b class="${/^\d/.test(word) ? "num" : /len|max|min|enumerate|print/.test(word) ? "fn" : "kw"}">${word}</b>`,
    );
export function drillView(index = 0) {
  const d = drills[index];
  return `<div class="split drill-head"><span>${icon("spark")} Quick challenge</span>
    <div class="cycle"><button data-action="drill" data-value="${(index + drills.length - 1) % drills.length}" aria-label="Previous challenge">${icon("next")}</button>
    <span>${index + 1} / ${drills.length}</span><button data-action="drill" data-value="${(index + 1) % drills.length}" aria-label="Next challenge">${icon("next")}</button></div></div>
    <h2 tabindex="-1">${d.title}</h2><p>${d.prompt}</p>
    <div class="snippet"><div><i></i><i></i><i></i><span>${d.name}</span></div>
    <pre><code>${d.lines.map((line, i) => `<span class="code-row" data-line="${i + 1}">${paint(line)}</span>`).join("")}</code></pre></div>
    <div class="answers">${d.answers.map((a, i) => `<button data-action="quiz" data-value="${i}"><span aria-hidden="true">${"ABC"[i]}</span>${a}</button>`).join("")}</div>
    <div class="quiz-note" aria-live="polite"></div>`;
}
export function quiz(button) {
  const box = button.closest(".challenge"),
    d = drills[Number(box.dataset.index)];
  const correct = Number(button.dataset.value) === d.correct;
  for (const b of box.querySelectorAll(".answers button")) {
    b.setAttribute("aria-pressed", String(b === button));
    b.classList.toggle("right", Number(b.dataset.value) === d.correct);
  }
  box.querySelector(`[data-line="${d.line}"]`).classList.add("key-line");
  box.querySelector(".quiz-note").innerHTML =
    `<strong>${correct ? "Correct!" : `It prints ${d.answers[d.correct]}.`}</strong> ${d.why}
    <button data-action="preview-catalog" data-id="${d.id}">See the solution ${icon("arrow")}</button>
    <button class="continue-quiz" data-action="drill" data-value="${(Number(box.dataset.index) + 1) % drills.length}">Continue quiz</button>`;
}

const guides = catalog.filter((q) => interactiveIds.has(q.id)).length;
const counts = [
  ["code", catalog.length, "Coding problems"],
  ["cards", catalog.reduce((n, q) => n + q.cards.length, 0), "Recall cards"],
  ["design", exercises.length, "Design exercises"],
  ["repeat", guides, "Interactive walkthroughs"],
];
const topics = [
  ["Array", "Arrays"],
  ["Sliding window", "Sliding windows"],
  ["Binary search", "Binary search"],
  ["Graph", "Graphs"],
  ["Dynamic programming", "Dynamic programming"],
];
export function topicPreview(index = 0) {
  const [tag] = topics[index];
  const matches = catalog.filter((q) => q.tags.split(", ").includes(tag));
  return `<div class="topic-tabs" aria-label="Practice topics" role="group">${topics.map(([, name], i) => `<button data-action="topic-preview" data-value="${i}" aria-pressed="${index === i}">${name}</button>`).join("")}</div>
 <div class="samples">${matches
   .slice()
   .sort((a, b) => Number(interactiveIds.has(b.id)) - Number(interactiveIds.has(a.id)))
   .slice(0, 4)
   .map(
     (
       q,
     ) => `<button data-action="${interactiveIds.has(q.id) ? "show-lab" : "preview-catalog"}" data-id="${q.id}">
 <span class="sample-title">${icon(interactiveIds.has(q.id) ? "play" : "code")}${q.title}</span>
 <span class="badge ${q.difficulty.toLowerCase()}">${q.difficulty}</span>
 <span class="sample-kind">${interactiveIds.has(q.id) ? "Interactive walkthrough" : "Study guide"}</span>${icon("arrow")}</button>`,
   )
   .join("")}</div>
 <button class="all-topic" data-action="open-topic" data-value="${tag}">See all ${matches.length} problems in this topic ${icon("arrow")}</button>`;
}
const questions = [
  [
    "How do I start a practice streak?",
    "Rate a flashcard or a timed round, complete a design exercise, or finish a behavioral rehearsal. Three days of practice earn a rest day. Open Progress to choose your weekly goal.",
  ],
  [
    "What else can I practice?",
    "Try a system design or low-level design exercise, rehearse a behavioral answer from your own experience, or select a company track for a mix of interview tasks.",
  ],
  [
    "Can I practice without an account?",
    "Yes. Guest plans, review history and saved results stay in this browser. Export a backup before clearing browser data. Sign in for sync across devices. Importing guest data replaces the account’s practice after confirmation.",
  ],
  [
    "What happens when I run code?",
    `Write ${languages.slice(0, -1).join(", ")} or ${languages.at(-1)} in a timed round. Running a program sends your code and test inputs to Wandbox. Submitting also runs hidden cases through RecallCode and saves your code in this browser. Keep private data out of your code. You can also finish without running it. Study guides include Java reference solutions.`,
  ],
  [
    "How does RecallCode measure progress?",
    "You rate each round after comparing your answer with the guide. For verified credit, pass both original examples without hints. Retention measures how often you repeat that on a later day. Flashcard ratings are tracked separately.",
  ],
  [
    "Can I bring my practice history?",
    "Paste titles, links or RecallCode IDs into Import solved problems. Check the matches before adding them, then select your imports as the source for a blind interview.",
  ],
];
export function landing() {
  return `<div class="prep landing"><section class="intro">
 <div class="pitch"><div class="eyebrow"><i></i> Coding interview prep</div>
 <h1>You solved it last week. <em>Can you solve it today?</em></h1>
 <p>Import solved problems and try a timed retest with the topic hidden. See what you can solve without hints and when to try again.</p>
 <div class="actions"><button class="primary" data-hero="import" data-action="imported">${icon("import")}Import Solved Problems</button><button data-hero="round" data-action="start-round" data-id="rc-072" data-value="5">${icon("play")}Try a 5-Minute Blind Round</button></div>
 <small>Free • No sign-up required • Java, Python &amp; C++</small>
 <p><a href="/challenge">Spot the bug in 60 seconds →</a> · <a href="/problems">Browse interview problems</a></p><div class="founder-invite" aria-live="polite"></div>
 <div class="hero-extra">Also includes System Design diagram drills, written follow-up mocks, and STAR behavioral prep.</div></div>
 <div class="demo-frame"><article class="recall-demo" aria-label="Interactive recall demo">
 <div class="demo-top"><span>${icon("spark")} Interactive demo</span><span>Sample round</span></div>
 <div class="demo-body" aria-live="polite"></div>
 <div class="demo-legend"><span>✓ Verified Independent</span><span>Assisted · Used hint</span></div>
 </article></div>
 </section>
 <section class="hero-quiz"><div><div class="eyebrow">Quick challenge</div><h2>Can you spot the mistake?</h2><p>Trace the code, pick an answer and see why it works.</p><button data-action="plan">Build my plan ${icon("arrow")}</button></div>
 <article aria-label="Quick challenge" class="challenge" data-index="0">${drillView()}</article></section>
 <section class="inventory" aria-label="Practice library">${counts.map(([glyph, n, name]) => `<div>${icon(glyph)}<span><strong>${n}</strong>${name}</span></div>`).join("")}</section>
 <section class="discover"><div class="eyebrow kicker">Practice library</div><div class="split"><h2>Pick a pattern to practice</h2><button class="text-link" data-action="navigate" data-value="catalog">Browse all problems ${icon("arrow")}</button></div>
 <div id="topic-preview">${topicPreview()}</div></section>
 <section class="rhythm"><div><div class="eyebrow">Spaced revision</div><h2>Could you solve it again next week?</h2><p>Start a timed round with the topic hidden. Once you rate your answer, RecallCode picks a date for your next attempt.</p>
 <button data-action="imported">${icon("import")} Choose problems to retest</button></div>
 <div class="timeline"><div class="example-title">${icon("repeat")} Example review schedule</div>
 ${[
   ["Today", "Needed a hint", "Retry tomorrow"],
   ["Day 2", "Solved on your own", "Review in 3 days"],
   ["Day 5", "Solved again", "Review in 7 days"],
 ]
   .map(
     ([day, result, next]) =>
       `<div class="milestone"><span>${day}</span><div><strong>${result}</strong><small>${next}</small></div></div>`,
   )
   .join("")}</div></section>
 <section class="info"><div><div class="eyebrow kicker">Before you start</div><h2>Common questions</h2></div><div>${questions.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>
 <section class="closing"><h2>When’s your next interview?</h2><button class="primary" data-action="plan">Create my schedule ${icon("arrow")}</button></section>
 </div>`;
}
