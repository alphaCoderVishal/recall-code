import { topics, completeStory } from "./behavior.js";
import { companies, stepDone } from "./companies.js";
import { exercises } from "./design.js";
import { catalogById } from "./catalog.js";

function describe(data, step) {
  if (step.kind === "coding")
    return {
      label: `Coding · ${step.minutes} min`,
      title: catalogById.get(step.id).title,
      action: "start-round",
      value: step.minutes,
      button: "Start round",
    };
  if (step.kind === "design") {
    const exercise = exercises.find((e) => e.id === step.id);
    return {
      label: exercise.kind,
      title: exercise.title,
      action: "design-open",
      button: "Open design",
    };
  }
  const matches = data.stories?.filter((s) => s.topic === step.id);
  const completed = matches?.find(completeStory);
  if (completed)
    return {
      label: "Behavioral",
      title: topics[step.id].name,
      action: "story-rehearse",
      id: completed.id,
      button: "Rehearse",
    };
  return {
    label: "Behavioral",
    title: topics[step.id].name,
    action: matches?.length ? "story-edit" : "story-start",
    id: matches?.[0]?.id,
    value: step.id,
    button: matches?.length ? "Resume story" : "Write story",
  };
}

function count(data, company) {
  return company.steps.filter((s) => stepDone(data, s)).length;
}

export function practiceSummary(data) {
  if (!data.company && !data.stories?.length) return "";
  const company = companies[data.company];
  return `<aside class="prep sheet split practice-summary">
    ${
      company
        ? `<div><div class="eyebrow kicker">COMPANY TRACK</div><strong>${company.name} · ${count(data, company)}/${company.steps.length} complete</strong></div>
    <button data-action="navigate" data-value="tracks">View track</button>`
        : ""
    }
    ${
      data.stories?.length
        ? `<div><div class="eyebrow kicker">STORY BANK</div><strong>${data.stories.filter(completeStory).length} of ${data.stories.length} complete</strong></div>
    <button data-action="navigate" data-value="behavior">View stories</button>`
        : ""
    }
    </aside>`;
}

export function companyView(data) {
  const current = companies[data.company];
  return `<div class="prep stacked">
    <header><div class="eyebrow kicker">COMPANY TRACKS</div><h1>Prepare for a specific interview</h1>
    <p class="muted">Each track links to official hiring guidance. RecallCode selects the practice questions and timings. Actual interviews vary by role and team.</p></header>
    <div class="company-grid">${Object.entries(companies)
      .map(
        ([
          key,
          c,
        ]) => `<button data-action="choose-company" data-value="${key}" aria-pressed="${key === data.company}">
      <strong>${c.name}</strong><span>${c.role}</span>
      <progress value="${count(data, c)}" max="${c.steps.length}" aria-label="${c.name} progress"></progress>
      <small>${count(data, c)}/${c.steps.length} complete</small>
    </button>`,
      )
      .join("")}</div>
    ${
      current
        ? `<section class="sheet" id="active-company">
      <div class="split"><h2>${current.name} · ${current.role}</h2><a href="${current.url}" target="_blank" rel="noopener noreferrer">Official hiring guide ↗</a></div>
      <p>${current.format}</p>
      <p class="small muted">Progress carries across tracks. Each step needs a hint-free solve verified on both original examples, a finished design or a saved story with all four STAR parts. Coding rounds also count toward your daily plan.</p>
      ${current.steps
        .map((step, i) => {
          const item = describe(data, step),
            done = stepDone(data, step);
          return `<article class="task company-step">
        <span class="badge ${done ? "easy" : ""}">${done ? "✓ Done" : `Step ${i + 1}`}</span>
        <div><small>${item.label}</small><h3>${item.title}</h3><p>${step.goal}</p></div>
        <button data-action="${item.action}" data-value="${item.value || ""}" data-id="${item.id || step.id}">${item.button}</button>
        </article>`;
        })
        .join("")}
      <button class="quiet" data-action="choose-company" data-value="">Clear target</button>
    </section>`
        : '<p class="sheet">Choose a company above to save your target and see the practice steps. You can switch at any time without losing your work.</p>'
    }
  </div>`;
}
