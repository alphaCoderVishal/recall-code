import { resumePrompts, stages, reviewStory, topics } from "./behavior.js";
import { exercises, designFeedback } from "./design.js";
import { companies } from "./companies.js";
import { dailyPlan, outcomes } from "./prep.js";
import { catalogById } from "./catalog.js";
import { escapeHTML as esc } from "./prep-views.js";
import { mountPeer } from "./peer.js";

const areas = [
  [
    /sql|database|postgres|mongo|index|query/i,
    "Data storage",
    "Which query or access pattern dictated the schema? Explain the index and its write cost.",
  ],
  [
    /cache|redis|memcached/i,
    "Caching",
    "How did you choose the cache key and TTL? Walk through a stale read and a cache stampede.",
  ],
  [
    /kafka|queue|event|stream/i,
    "Messaging",
    "What delivery guarantee did you use? How does a consumer handle duplicate or late events?",
  ],
  [
    /react|frontend|angular|vue|render/i,
    "Frontend",
    "Trace a user action through state updates and rendering. Where could stale data appear?",
  ],
  [
    /model|training|inference|embedding/i,
    "Machine learning",
    "How did you prevent leakage and detect drift after release?",
  ],
  [
    /deploy|kubernetes|docker|pipeline/i,
    "Delivery",
    "How did you roll out a change safely? Which signal would trigger rollback?",
  ],
  [
    /api|service|http|backend/i,
    "Service design",
    "Trace a request across dependencies. How would you prevent duplicate work during retries?",
  ],
];
export function technical(cue, answer = "") {
  const [, area, probe] = areas.find(([pattern]) => pattern.test(cue)) ?? [
    null,
    "Architecture",
    "Draw the data flow in words. Which component limits throughput, and why?",
  ];
  const next = areas.find(
    ([pattern, name]) => name !== area && pattern.test(answer),
  );
  return {
    area,
    questions: [
      "What did you personally build? Describe the data flow and one constraint that shaped it.",
      next ? next[2] : probe,
      /\d/.test(cue + " " + answer)
        ? "How did you measure the impact? Describe the baseline, workload and a possible confounder."
        : "What failure would you inject to test this design, and what metric would reveal it?",
    ],
  };
}
function resume(root) {
  root.innerHTML = `<section class="sheet stacked"><h2>Technical project interview</h2>
 <p>Paste project bullets without confidential details. Your résumé and replies stay in memory on this page. Leaving clears them.</p>
 <label>Résumé project bullets<textarea maxlength="50000" rows="6" placeholder="Built a Redis cache for the catalog API and cut p95 latency by 30%"></textarea></label>
 <button>Find projects</button><div class="choices stacked"></div></section>`;
  const list = root.querySelector(".choices");
  root.querySelector("button").onclick = () => {
    const choices = resumePrompts(root.querySelector("textarea").value);
    list.textContent = choices.length
      ? "Choose a project to discuss."
      : "Add a project bullet describing something you built, improved or measured.";
    for (const { cue } of choices) {
      const b = document.createElement("button");
      b.textContent = cue;
      b.onclick = () => ask(cue, []);
      list.append(b);
    }
  };
  function ask(cue, answers) {
    const { area, questions } = technical(cue, answers[0]);
    const answer = answers.join(" ");
    const tips = [
      /\b(I|my)\b/i.test(answer)
        ? "Explain where your responsibility ended."
        : "Separate your own decision from the team’s work.",
      /because|trade.off|instead|chose/i.test(answer)
        ? "Defend the rejected alternative under a different constraint."
        : "Name the alternative and explain why you rejected it.",
      /\d/.test(answer)
        ? "Validate the numbers against a comparable workload."
        : "Identify a measurable outcome or an observable failure.",
    ];
    root.innerHTML = `<section class="sheet stacked"><div class="eyebrow">${area} · Project deep dive</div><blockquote>${esc(cue)}</blockquote>
 ${answers.map((v, i) => `<details><summary>${questions[i]}</summary><p class="prose">${esc(v)}</p></details>`).join("")}
 ${answers.length < 3 ? `<h2>Question ${answers.length + 1} of 3</h2><label>${questions[answers.length]}<textarea maxlength="3000" rows="5"></textarea></label><button class="primary">${answers.length === 2 ? "Review answers" : "Next question"}</button><small aria-live="polite"></small>` : `<h2>Project debrief</h2><p>Local coaching prompts based on phrases in your answers. Check each suggestion against your actual work.</p><ul>${tips.map((t) => "<li>" + t + "</li>").join("")}</ul><button>Clear and restart</button>`}</section>`;
    root.querySelector("button").onclick = () => {
      if (answers.length === 3) return resume(root);
      const reply = root.querySelector("textarea").value.trim();
      if (!reply) {
        root.querySelector("small").textContent = "Add your answer first.";
        return;
      }
      ask(cue, [...answers, reply]);
    };
  }
}

import { key, readSimulation, clearSimulation } from "./simulation.js";
function simulation(root, data, user, start) {
  let state;
  try {
    state = readSimulation(sessionStorage.getItem(key(user)));
  } catch {}
  if (!state) {
    const target = companies[data.company];
    const id =
      (data.plan && dailyPlan(data).tasks[0]?.q.id) ||
      target?.steps.find((s) => s.kind === "coding")?.id ||
      "rc-066";
    root.innerHTML = `<section class="sheet stacked"><h2>Full interview simulation</h2>
 <p>Practice three rounds in sequence. Save your coding verdict to move to design. You’ll get a debrief after the behavioral round.</p>
 <ol><li>30 min · Blind coding mock</li><li>15 min · System design</li><li>5 min · Behavioral interview</li></ol>
 <p class="small">Coding counts toward your regular progress. Design and behavioral responses stay in this tab until cleared. Their timers are pacing guides.</p>
 <button class="primary">Start 50-minute simulation</button><small aria-live="polite"></small></section>`;
    root.querySelector("button").onclick = () => {
      try {
        sessionStorage.setItem(key(user), "null");
      } catch {
        root.querySelector("small").textContent =
          "Enable tab storage to continue.";
        return;
      }
      start(id);
    };
    return;
  }
  const exercise = exercises.find((e) => e.id === "links");
  const fields = state.stage === 1 ? exercise.steps : stages;
  const values = state.stage === 1 ? state.design : state.story;
  const save = () => {
    try {
      sessionStorage.setItem(key(user), JSON.stringify(state));
    } catch {
      root.querySelector("small").textContent =
        "Tab storage is full. Keep this page open.";
    }
  };
  const report = state.stage === 3;
  root.innerHTML = `<section class="sheet stacked"><div class="eyebrow">Full interview · ${report ? "Debrief" : "Round " + (state.stage + 1) + " of 3"}</div>
 <h2>${report ? "Interview debrief" : state.stage === 1 ? "System design · Short links" : "Behavioral · Ownership"}</h2>
 <p>Coding · ${esc(catalogById.get(state.id).title)} · ${esc(outcomes[state.outcome])} · ${Math.ceil(Number(state.seconds) / 60)} min</p>
 ${
   report
     ? `<p>${["accepted", "verified"].includes(state.outcome) ? "Defend the runtime and test a new edge case." : "Retry the coding problem without hints on a later day."}</p>
 <h3>Design feedback · ${Math.ceil(state.designMs / 60000)} min</h3><ol>${designFeedback(exercise, state.design)}</ol>
 <h3>Behavioral feedback · ${Math.ceil(state.storyMs / 60000)} min</h3>
 <ul>${reviewStory(state.story)
   .tips.map((t) => `<li>${esc(t)}</li>`)
   .join("")}</ul>
 <details><summary>Read your responses</summary>${[...state.design, ...state.story].map((v) => `<p class="prose">${esc(v)}</p>`).join("")}</details>
 <p class="small">Feedback uses local rubric and phrase checks. Only the coding result affects readiness.</p>`
     : `<strong class="pace"></strong><p>${state.stage === 1 ? exercise.brief : topics.ownership.question}</p>
 ${fields.map(([title, prompt], i) => `<label>${title} · ${prompt}<textarea maxlength="4000" rows="3">${esc(values[i])}</textarea></label>`).join("")}
 <button class="primary">${state.stage === 1 ? "Continue to behavioral" : "Finish simulation"}</button>`
 }
 <small aria-live="polite"></small><button class="clear">${report ? "Clear simulation" : "Abandon simulation"}</button></section>`;
  const restart = () => {
    clearInterval(timer);
    simulation(root, data, user, start);
  };
  const clock = root.querySelector(".pace");
  const tick = () => {
    if (!clock?.isConnected) {
      clearInterval(timer);
      return;
    }
    const s =
      (state.stage === 1 ? 900 : 300) -
      Math.floor((Date.now() - state.start) / 1000);
    clock.textContent =
      (s < 0 ? "Over time · " : "Time remaining · ") +
      Math.floor(Math.abs(s) / 60) +
      ":" +
      String(Math.abs(s) % 60).padStart(2, "0");
  };
  const timer = report ? null : setInterval(tick, 1000);
  if (!report) {
    tick();
    const boxes = [...root.querySelectorAll("textarea")];
    boxes.forEach(
      (box, i) =>
        (box.oninput = () => {
          values[i] = box.value;
          save();
        }),
    );
    root.querySelector(".primary").onclick = () => {
      const blank = boxes.find((b) => !b.value.trim());
      if (blank) {
        blank.focus();
        root.querySelector("small").textContent =
          "Respond to each prompt before moving on.";
        return;
      }
      state[state.stage === 1 ? "designMs" : "storyMs"] =
        Date.now() - state.start;
      state.start = Date.now();
      state.stage++;
      save();
      restart();
    };
  }
  root.querySelector(".clear").onclick = () => {
    if (!report && !confirm("Discard your design and behavioral responses?"))
      return;
    clearSimulation(user);
    restart();
  };
}

export function mountCoach(root, data, user, start) {
  root.innerHTML = `<div class="prep stacked workshop"><div><div class="eyebrow kicker">INTERVIEW PRACTICE</div><h1>Interview studio</h1><p>Choose a format and practice one interview at a time.</p></div>
 <div class="actions formats"><button>Full simulation</button><button>Résumé interview</button><button>Peer mock</button><button data-action="navigate" data-value="submissions">Review submissions</button></div>
 <div class="stage"></div><div><button data-action="navigate" data-value="interviews">Back to interviews</button></div></div>`;
  const stage = root.querySelector(".stage");
  let stop;
  const buttons = [...root.querySelectorAll(".formats button")].slice(0, 3);
  function open(i) {
    stop?.();
    stage.onclick = null;
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    if (i === 0) simulation(stage, data, user, start);
    if (i === 1) resume(stage);
    if (i === 2) stop = mountPeer(stage);
  }
  buttons.forEach((b, i) => (b.onclick = () => open(i)));
  open(0);
  return () => stop?.();
}
