import { resumePrompts, stages, reviewStory, topics } from "./behavior.js";
import { exercises, designFeedback } from "./design-core.js";
import {
  pick,
  recentKey,
  summaries,
  remember,
  gapsFor,
} from "./coaching-history.js";
import { outcomes } from "./prep.js";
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
export function technical(cue, answer = "", decision = "") {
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
      "For “" +
        cue.slice(0, 100) +
        "”, what did you personally build? Describe the data flow and one constraint that shaped it.",
      (next ? next[2] : probe) +
        (/instead|alternative|versus/i.test(answer)
          ? " When would the rejected design win?"
          : " Compare one alternative and its cost."),
      "Test “" +
        (decision || answer || cue).slice(0, 100) +
        "”. " +
        (/fail|crash|outage/i.test(decision)
          ? "How would you verify recovery?"
          : "Which failure would you inject?") +
        (/\d/.test(cue + answer + decision)
          ? " Compare the result with a baseline under equal load and name a confounder."
          : " Define the metric, baseline and pass threshold."),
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
    const { area, questions } = technical(cue, answers[0], answers[1]);
    const answer = answers.join(" ");
    const tips = [
      /from|through|reads?|writes?|sends?|→/i.test(answer)
        ? "Trace the same flow under load."
        : "Trace input through each component to output.",
      /fail|inject|crash|outage|timeout/i.test(answer)
        ? "Name the expected recovery signal."
        : "Inject a dependency failure and define success.",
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
 ${answers.map((v, i) => `<details><summary>${esc(questions[i])}</summary><p class="prose">${esc(v)}</p></details>`).join("")}
 ${answers.length < 3 ? `<h2>Question ${answers.length + 1} of 3</h2><label>${esc(questions[answers.length])}<textarea maxlength="3000" rows="5"></textarea></label><button class="primary">${answers.length === 2 ? "Review answers" : "Next question"}</button><small aria-live="polite"></small>` : `<h2>Project debrief</h2><p>Local coaching prompts based on phrases in your answers. Check each suggestion against your actual work.</p><ul>${tips.map((t) => "<li>" + t + "</li>").join("")}</ul><button>Clear and restart</button>`}</section>`;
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

import {
  restoreSimulation,
  beginDesign,
  handoff,
  saveSimulation,
  advanceSimulation,
  clearSimulation,
} from "./simulation.js";
function simulation(root, data, user, start) {
  const stalled = handoff(user);
  if (stalled) {
    root.innerHTML =
      '<p role="alert">Coding saved. Keep this tab open and free tab storage to start design.</p><button>Retry save</button>';
    root.querySelector("button").onclick = () => {
      if (beginDesign(user, stalled, stalled.selection))
        simulation(root, data, user, start);
    };
    return;
  }
  const state = restoreSimulation(user);
  if (!state) {
    let recent = [];
    try {
      const rows = JSON.parse(sessionStorage.getItem(recentKey(user)));
      if (Array.isArray(rows))
        recent = rows.filter((r) => catalogById.has(r?.id)).slice(0, 3);
    } catch {}
    const choice = pick(data, recent);
    root.innerHTML = `<section class="sheet stacked"><h2>Full interview simulation</h2>
 <p>Practice three rounds in sequence. Save your coding verdict to move to design. You’ll get a debrief after the behavioral round.</p>
 <ol><li>30 min · Blind coding mock (enforced)</li><li>15 min · System design</li><li>5 min · Behavioral interview</li></ol>
 <p class="small">Coding counts toward your regular progress. Design and behavioral responses stay in this tab until cleared. Their timers are pacing guides.</p>
 <p>${esc(choice.reason)} · Rotates coding, design and behavioral prompts across recent rounds in this tab.</p><button class="primary">Start 50-minute simulation</button>${recent.length ? "<button class=replay>Replay last set</button>" : ""}<small aria-live="polite"></small></section>`;
    const launch = (selection) => {
      try {
        sessionStorage.setItem(
          recentKey(user),
          JSON.stringify([selection, ...recent].slice(0, 3)),
        );
      } catch {
        root.querySelector("small").textContent =
          "Enable tab storage to continue.";
        return;
      }
      start(selection.id, selection);
    };
    root.querySelector("button").onclick = () => launch(choice);
    if (recent.length)
      root.querySelector(".replay").onclick = () => launch(recent[0]);
    return;
  }
  const exercise =
    exercises.find((e) => e.id === state.selection?.design) ?? exercises[0];
  const topic = Object.hasOwn(topics, state.selection?.topic)
    ? topics[state.selection.topic]
    : topics.ownership;
  const fields = state.stage === 1 ? exercise.steps : stages;
  const values = state.stage === 1 ? state.design : state.story;
  const attempt = (action, move = true) => {
    const warning = root.querySelector(".save-warning");
    if (action()) {
      warning.hidden = true;
      if (move) restart();
      return;
    }
    warning.hidden = false;
    warning.querySelector(".copy").textContent = "Copy answers";
    warning.querySelector(".retry").onclick = () => attempt(action, move);
    warning.querySelector(".copy").onclick = async () => {
      const text = [...state.design, ...state.story].join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        warning.querySelector(".copy").textContent = "Copied";
      } catch {
        const field = warning.querySelector("pre");
        field.textContent = text;
        window.getSelection().selectAllChildren(field);
      }
    };
  };
  const report = state.stage === 3;
  root.innerHTML = `<section class="sheet stacked"><div class="eyebrow">Full interview · ${report ? "Debrief" : "Round " + (state.stage + 1) + " of 3"}</div>
 <h2>${report ? "Interview debrief" : state.stage === 1 ? "System design · " + exercise.title : "Behavioral · " + topic.name}</h2>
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
     : `<strong class="pace"></strong><p>${state.stage === 1 ? exercise.brief : topic.question}</p>
 ${fields.map(([title, prompt], i) => `<label>${title} · ${prompt}<textarea maxlength="4000" rows="3">${esc(values[i])}</textarea></label>`).join("")}
 <button class="primary">${state.stage === 1 ? "Continue to behavioral" : "Finish simulation"}</button>`
 }
 <small aria-live="polite"></small><div hidden role="alert" class="warning save-warning">Changes could not be saved. Stay here and free tab storage. <button class="retry">Retry save</button><button class="copy">Copy answers</button><pre></pre></div><button class="clear">${report ? "Clear simulation" : "Abandon simulation"}</button></section>`;
  const restart = () => {
    clearInterval(timer);
    simulation(root, data, user, start);
  };
  if (report) {
    const box = document.createElement("div");
    root.querySelector("section").append(box);
    const gaps = gapsFor(state);
    const show = () => {
      const rows = summaries(user);
      const saved = rows?.length && state.summarySaved === true;
      const earlier = saved ? rows.slice(0, -1) : rows;
      const repeated = gaps.filter((g) =>
        earlier?.some((r) => r.gaps.includes(g)),
      );
      box.innerHTML =
        (gaps.includes("coding")
          ? '<button data-action="start-round" data-id="' +
            state.id +
            '" data-value="30" data-mode="practice" data-recommended="yes">Retry coding without hints</button>'
          : gaps.includes("impact")
            ? '<button data-action="navigate" data-value="behavior">Practice explaining impact</button>'
            : '<button data-action="design-open" data-id="' +
              exercise.id +
              '">Practice failure handling</button>') +
        "<p>Possible gaps · " +
        (gaps.join(", ") || "none flagged") +
        "</p>" +
        (rows
          ? "<p>Earlier simulations · " +
            earlier.length +
            " · Repeated gaps · " +
            (repeated.join(", ") || "none") +
            '</p><button class="forget">Delete summaries</button>'
          : "") +
        '<p>Save up to 20 dates, completed stage counts and gap labels on this device only.</p><button class="remember">Save this summary</button><p role="status"></p>';
      if (saved) {
        box.querySelector(".remember").disabled = true;
        box.querySelector("[role=status]").textContent =
          "Saved on this device.";
      }
      const update = (remove) => {
        try {
          remember(user, state, remove ? null : (rows ?? []));
          state.summarySaved = !remove;
          if (!saveSimulation(user, state))
            attempt(() => saveSimulation(user, state), false);
          if (remove) show();
          else {
            box.querySelector(".remember").disabled = true;
            box.querySelector("[role=status]").textContent =
              "Saved on this device.";
            if (!rows) {
              const b = document.createElement("button");
              b.textContent = "Delete summaries";
              b.onclick = () => update(true);
              box.append(b);
            }
          }
        } catch {
          box.querySelector("[role=status]").textContent =
            "Storage unavailable.";
        }
      };
      box.querySelector(".remember").onclick = () => update(false);
      if (rows) box.querySelector(".forget").onclick = () => update(true);
    };
    show();
  }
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
          attempt(() => saveSimulation(user, state), false);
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
      attempt(() => advanceSimulation(user, state));
    };
  }
  root.querySelector(".clear").onclick = () => {
    if (!report && !confirm("Discard your design and behavioral responses?"))
      return;
    attempt(() => clearSimulation(user));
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
