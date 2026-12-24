import {
  completeStory,
  interviewPrompt,
  resumePrompts,
  reviewStory,
  stages,
  storyLimit,
  topics,
} from "./behavior.js";
import { duration, escapeHTML as esc } from "./prep-views.js";

export function storyBank({ stories = [] }) {
  const count = stories.filter(completeStory).length;
  return `<div class="prep stacked">
    <header><div class="eyebrow kicker">BEHAVIORAL INTERVIEWS</div><h1>Build your story bank</h1>
    <p class="muted">Practice one specific experience at a time. Cover the situation, task, action and result, then try telling it without notes.</p></header>
    <div class="prep-grid">
      <section class="sheet resume-start"><div class="eyebrow kicker">FROM YOUR RESUME</div><h2>Turn project bullets into questions</h2>
      <p>Paste experience or load a text file. Pick a project and get a question and follow-up tailored to your work.</p>
      <button class="primary" data-action="story-resume">Use my resume</button>
      <p class="small muted">Processed in this tab. Only saved answers and excerpts you choose to keep go into backups and account sync.</p></section>
      <section class="sheet"><h2>Or choose a topic</h2><div class="actions">
      ${Object.entries(topics)
        .map(
          ([key, t]) =>
            `<button data-action="story-start" data-value="${key}">${t.name}</button>`,
        )
        .join("")}</div></section>
    </div>
    <section class="sheet"><div class="split"><h2>Saved stories</h2><span class="badge">${count} complete · ${stories.length - count} drafts</span></div>
    ${
      stories
        .map(
          (s) => `<article class="task">
      <div class="story-preview"><span class="badge ${completeStory(s) ? "easy" : "medium"}">${completeStory(s) ? "Complete" : "Draft"}</span> <strong>${topics[s.topic].name}</strong>
      <p class="muted">${esc((s.cue || s.parts.find((p) => p.trim())).slice(0, 150))}</p></div>
      <div class="actions">${completeStory(s) ? `<button class="primary" data-action="story-rehearse" data-id="${s.id}">Rehearse</button>` : ""}
      <button data-action="story-edit" data-id="${s.id}">Edit story</button>
      <button class="quiet danger" data-action="story-delete" data-id="${s.id}">Delete</button></div>
    </article>`,
        )
        .join("") ||
      '<p class="muted">Save a draft to come back later. Fill in all four parts to unlock a two-minute rehearsal.</p>'
    }</section></div>`;
}

function resumePicker({ openModal, modal }, pick) {
  openModal(
    "Practice from your resume",
    `<p class="muted">Use one achievement per line. Leave out contact details and confidential information. This text stays in the dialog.</p>
    <label>Resume text<textarea rows="6" id="resume-text" maxlength="50000" placeholder="Built a cache that cut search latency by 35%"></textarea></label>
    <label>Or load a text file (.txt or .md, up to 50 KB)<input id="resume-file" type="file" accept=".txt,.md"></label>
    <button type="button" id="generate-prompts">Generate questions</button>
    <div id="resume-results" aria-live="polite"></div>`,
    () => {},
  );
  modal.querySelector('[type="submit"]').hidden = true;
  const text = modal.querySelector("#resume-text"),
    results = modal.querySelector("#resume-results"),
    file = modal.querySelector("#resume-file");
  const clear = () => results.replaceChildren();
  text.oninput = () => {
    file.value = "";
    clear();
  };
  file.onchange = async () => {
    const selected = file.files[0];
    if (!selected) return;
    clear();
    text.value = "";
    if (selected.size > 50000 || !/\.(txt|md)$/i.test(selected.name)) {
      results.textContent =
        "Choose a .txt or .md file up to 50 KB or paste your experience.";
      return;
    }
    try {
      const value = await selected.text();
      if (file.files[0] === selected) text.value = value;
    } catch {
      results.textContent =
        "Could not read that file. Paste your experience instead.";
    }
  };
  modal.querySelector("#generate-prompts").onclick = () => {
    const prompts = resumePrompts(text.value);
    results.innerHTML =
      prompts
        .map(
          ({ cue, topic }, i) =>
            `<article class="candidate"><span class="badge">${topics[topic].name}</span><p>${esc(interviewPrompt(topic, cue).question)}</p><button type="button" data-pick="${i}">Practice this question</button></article>`,
        )
        .join("") ||
      "<p>Try a specific achievement beginning with a verb like Built, Led or Improved. Add a few words about the project.</p>";
    for (const b of results.querySelectorAll("[data-pick]"))
      b.onclick = () => pick(prompts[b.dataset.pick]);
  };
}

function editor({ modal, openModal, getData, save }, initial) {
  const parts = initial.parts || ["", "", "", ""];
  openModal(
    initial.id ? "Edit your story" : "Practice a STAR answer",
    `<label>Interview topic<select name="topic">${Object.entries(topics)
      .map(
        ([key, t]) =>
          `<option value="${key}" ${key === initial.topic ? "selected" : ""}>${t.name}</option>`,
      )
      .join("")}</select></label>
  <div class="candidate story-question"></div>
  ${initial.cue ? `<label class="keep-cue"><input type="checkbox" name="keep" ${initial.id ? "checked" : ""}> Keep this resume excerpt with my story</label>` : ""}
  <p class="muted small">Saved answers and any selected excerpt are included in backups and synced when signed in. Leave out confidential details.</p>
  ${stages.map(([name, help], i) => `<label>${name}<textarea name="part" rows="3" maxlength="1500" placeholder="${help}" aria-describedby="coach-${i}">${esc(parts[i])}</textarea></label><p class="small coach" id="coach-${i}"></p>`).join("")}
  <div class="candidate"><strong>Follow-up</strong><p class="story-probe"></p></div>
  <p class="small muted">Writing tips use simple English text checks. Timing assumes 130 words per minute.</p>
  <strong id="story-summary" aria-live="polite"></strong>`,
    (form) => {
      const stories = getData().stories || [];
      if (!initial.id && stories.length >= storyLimit)
        throw Error(
          `You have ${storyLimit} stories. Delete one before adding another.`,
        );
      if (
        initial.id &&
        !stories.some(
          (s) =>
            s.id === initial.id &&
            s.topic === initial.topic &&
            s.cue === initial.cue &&
            s.parts.every((p, i) => p === initial.parts[i]),
        )
      )
        throw Error(
          "This story changed elsewhere. Reopen it to see the latest version.",
        );
      const story = {
        id: initial.id || crypto.randomUUID(),
        topic: form.get("topic"),
        cue: form.has("keep") ? initial.cue : "",
        parts: form.getAll("part").map((p) => p.trim()),
      };
      if (!story.parts.some(Boolean))
        throw Error("Write at least one part of your story to save a draft.");
      save(
        [story, ...stories.filter((s) => s.id !== story.id)],
        completeStory(story)
          ? "Story saved. Rehearse it from Behavioral."
          : "Story draft saved.",
      );
    },
  );
  const form = modal.querySelector("form");
  function update() {
    const prompt = interviewPrompt(form.elements.topic.value, initial.cue);
    form.querySelector(".story-question").textContent = prompt.question;
    form.querySelector(".story-probe").textContent = prompt.probe;
    const review = reviewStory(new FormData(form).getAll("part"));
    review.tips.forEach(
      (tip, i) => (form.querySelector("#coach-" + i).textContent = tip),
    );
    form.querySelector("#story-summary").textContent =
      `${review.filled}/4 parts · ${review.total} words · ${duration(review.seconds)} estimated${review.seconds > 120 ? " · Trim to two minutes." : ""}`;
    form.querySelector('[type="submit"]').textContent =
      review.filled === 4 ? "Save story" : "Save draft";
  }
  form.oninput = update;
  form.elements.topic.focus();
  update();
  modal.scrollTop = 0;
}

function rehearsal({ openModal, modal, finishRehearsal }, story) {
  const prompt = interviewPrompt(story.topic, story.cue);
  openModal(
    "Two-minute rehearsal",
    `<p class="candidate">${esc(prompt.question)}</p>
    <p>Speak aloud without notes. No audio is recorded.</p>
    <strong class="story-clock" role="timer">02:00</strong>
    <div id="notes" hidden><h3>Follow-up</h3><p>${esc(prompt.probe)}</p>
    ${story.parts.map((part, i) => `<strong>${stages[i][0]}</strong><p class="prose">${esc(part)}</p>`).join("")}</div>`,
    () => {
      if (!deadline) {
        deadline = Date.now() + 120000;
        submit.textContent = "Reveal notes";
        timer = setInterval(tick, 250);
      } else if (notes.hidden) reveal();
      else if (finishRehearsal()) modal.close();
    },
  );
  const submit = modal.querySelector('[type="submit"]'),
    clock = modal.querySelector(".story-clock"),
    notes = modal.querySelector("#notes");
  let deadline, timer;
  function tick() {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    clock.textContent = duration(left);
    if (!left) reveal();
  }
  function reveal() {
    clearInterval(timer);
    notes.hidden = false;
    submit.textContent = "Done";
  }
  modal.addEventListener("close", () => clearInterval(timer), { once: true });
  submit.textContent = "Start rehearsal";
}

export function storyAction(name, value, id, ctx) {
  const { modal, getData, confirmAction, save } = ctx;
  const stories = getData().stories || [];
  const story = stories.find((s) => s.id === id);
  if (name === "story-delete" && story)
    return confirmAction(
      "Delete story?",
      "This removes the saved answer and excerpt from your story bank.",
      () =>
        save(
          (getData().stories || []).filter((s) => s.id !== id),
          "Story deleted.",
        ),
    );
  // Clear private inputs even when the user cancels with Escape.
  modal.addEventListener(
    "close",
    () => {
      if (!modal.open) modal.replaceChildren();
    },
    { once: true },
  );
  if (name === "story-resume")
    return resumePicker(ctx, (chosen) => editor(ctx, chosen));
  if (name === "story-start") return editor(ctx, { topic: value });
  if (name === "story-edit" && story) return editor(ctx, story);
  if (name === "story-rehearse" && story && completeStory(story))
    return rehearsal(ctx, story);
}
