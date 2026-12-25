import {
  validDesign,
  exercises,
  designStatus,
  designFeedback,
} from "./design-core.js";
export * from "./design-core.js";
export function designList(data) {
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">DESIGN STUDIO</div><h1>Practice design interviews</h1><p>Build a diagram, test your estimates and explain what happens when a system fails.</p></div></div>
 <div class="design-grid">${["System design", "Low-level design"]
   .map(
     (kind) =>
       `<section><h2>${kind}</h2>${exercises
         .filter((t) => t.kind === kind)
         .map((t) => {
           const saved = data.designs?.find((x) => x.id === t.id);
           return `<article class="sheet"><div class="split"><h2>${t.title}</h2><span class="badge">${saved?.complete ? `${designStatus(saved)} · ${saved.checks.filter(Boolean).length}/3 self-checks` : saved ? "In progress" : "3 checkpoints"}</span></div><p>${t.brief}</p>${t.kind === "System design" ? `<small class="design-drills">${saved?.lab ? "Drills started" : "Capacity · API · Database · Trade-offs"}</small>` : ""}<button data-action="design-open" data-id="${t.id}">${saved?.complete ? "Review exercise" : saved ? "Resume exercise" : "Start exercise"}</button></article>`;
         })
         .join("")}</section>`,
   )
   .join("")}</div></div>`;
}
export function designExercise(data, id, esc, draft) {
  const task = exercises.find((t) => t.id === id);
  if (!task) return designList(data);
  const saved = draft ?? data.designs?.find((x) => x.id === id);
  return `<div class="prep exercise"><div class="page-heading"><div><div class="eyebrow kicker">${task.kind}</div><h1>${task.title}</h1><p>${task.brief}</p></div><button data-action="navigate" data-value="design">All exercises</button></div>
 <section class="sheet"><h2>What to deliver</h2><p>${esc(task.goal)}</p><p class="muted small">State any assumptions. Use the three prompts below to describe your design, justify one trade-off and test a failure case.</p></section>
 <form id="design-form" data-id="${task.id}" data-lab="${esc(JSON.stringify(saved?.lab ?? null))}" data-diagram="${esc(JSON.stringify(saved?.diagram ?? null))}">
 <section class="sheet diagram-panel">
 <div class="diagram-heading"><span class="diagram-mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="2" width="8" height="6" rx="1.5"/><path d="M12 8v4M5 16v-4h14v4"/><rect x="1.5" y="16" width="7" height="6" rx="1.5"/><rect x="15.5" y="16" width="7" height="6" rx="1.5"/></svg></span>
 <div><h2>Architecture diagram</h2><span class="muted small" id="diagram-info">Connect components and explain how they work together.</span></div>
 <button type="button" data-action="diagram-open">${saved?.diagram ? "Edit diagram" : "Draw diagram"}</button></div>
 <div id="diagram-preview"></div></section>
 ${task.kind === "System design" ? `<section class="sheet" id="design-lab">Loading practice drills…</section>` : ""}
 ${task.steps
   .map(
     (
       [title, prompt, criterion, example],
       i,
     ) => `<section class="sheet"><h2>${i + 1}. ${title}</h2><label>${prompt}<textarea maxlength="4000" name="answer" placeholder="Sketch interfaces, data flow or pseudocode…">${esc(saved?.answers[i])}</textarea></label>
 <details ${saved?.complete ? "open" : ""}><summary>Compare with a sample answer</summary><p>${example}</p></details>
 <label class="check"><input type="checkbox" name="check" value="${i}" ${saved?.checks[i] ? "checked" : ""}>${criterion}</label></section>`,
   )
   .join("")}
 <div class="sheet"><h2 id="design-score" aria-live="polite"></h2><details id="design-feedback" ${saved?.feedbackReviewed ? "open" : ""}><summary>Review checkpoint feedback</summary>
 <p class="small muted">Local word matching can miss alternative designs. Compare each answer with its sample, then tick the criteria you meet. All three checks earn track credit.</p>
 <ol></ol><label class="check"><input type="checkbox" name="feedback-reviewed" ${saved?.feedbackReviewed ? "checked" : ""}>I reviewed this feedback against all three answers</label></details><p id="design-autosave" class="small muted" aria-live="polite">${draft ? "Restored a draft from this tab." : "Changes autosave in this tab."}</p><div class="actions"><button data-action="design-save">Save draft</button><button class="primary" data-action="design-complete">Finish exercise</button></div></div></form></div>`;
}
export function scoreDesign(form) {
  const done = [...form.querySelectorAll('[name="answer"]')].filter((t) =>
    t.value.trim(),
  ).length;
  const checks = form.querySelectorAll("[name=check]:checked").length;
  const review = form.querySelector("[name=feedback-reviewed]");
  review.disabled = done !== 3 || checks !== 3;
  if (review.disabled) review.checked = false;
  const task = exercises.find((t) => t.id === form.dataset.id);
  form.querySelector("#design-feedback ol").innerHTML = designFeedback(
    task,
    [...form.querySelectorAll("[name=answer]")].map((t) => t.value),
  );
  form.querySelector("#design-score").textContent =
    `${done}/3 answered · ${checks}/3 criteria met`;
}
export function readDesign(form, complete = false) {
  const result = {
    id: form.dataset.id,
    ...(form.dataset.lab && form.dataset.lab !== "null"
      ? { lab: JSON.parse(form.dataset.lab) }
      : {}),
    ...(form.dataset.diagram && form.dataset.diagram !== "null"
      ? { diagram: JSON.parse(form.dataset.diagram) }
      : {}),
    answers: [...form.querySelectorAll("[name=answer]")].map((t) => t.value),
    checks: [...form.querySelectorAll("[name=check]")].map((t) => t.checked),
    ...(form.querySelector("[name=feedback-reviewed]")?.checked
      ? { feedbackReviewed: true }
      : {}),
    complete,
  };
  return validDesign([result]) ? result : null;
}
export function saveDesign(data, form, complete) {
  const result = readDesign(form, complete);
  if (!result) return null;
  return {
    ...data,
    designs: [
      ...(data.designs ?? []).filter((x) => x.id !== result.id),
      result,
    ],
  };
}
