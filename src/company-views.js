import { readiness } from "./prep.js";
import { topics, completeStory } from "./behavior.js";
import { companies, stepDone } from "./companies.js";
import { exercises, designStatus } from "./design-core.js";
import { catalogById } from "./catalog.js";

function describe(data, step) {
  if (step.kind === "coding")
    return {
      label: `Coding · ${catalogById.get(step.id).difficulty} · ${step.minutes} min`,
      title: catalogById.get(step.id).title,
      action: "start-round",
      value: step.minutes,
      button: "Start round",
    };
  if (step.kind === "design") {
    const exercise = exercises.find((e) => e.id === step.id);
    return {
      label:
        exercise.kind +
        " · " +
        designStatus(data.designs?.find((d) => d.id === step.id)),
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

function count(data, steps) {
  return steps.filter((s) => stepDone(data, s)).length;
}
export function phases(company) {
  return [
    ["Core plan", company.steps],
    ["Coding drills", company.practice.slice(0, 5)],
    ["Mock loop", company.practice.slice(5)],
  ];
}
function roadmap(data, company) {
  const { latest } = readiness(data.attempts);
  const groups = phases(company);
  const all = groups.flatMap(([, steps]) => steps);
  const next = all.find((step) => !stepDone(data, step));
  const intro = next
    ? "Next up · " + describe(data, next).title
    : "Roadmap complete · revisit any step";
  const sections = groups
    .map(([title, steps], index) => {
      const items = steps
        .map((step, i) => {
          const item = describe(data, step);
          const done = stepDone(data, step);
          const last = step.kind === "coding" && latest.get(step.id);
          const status = !last
            ? ""
            : !last.streak
              ? "Retry due · " + last.due
              : last.streak > 1
                ? "Retained"
                : "Verified independently";
          const mock = index === 2 && step.kind === "coding";
          return `<article class="task company-step${step === next ? " recommended" : ""}">
  <span class="badge ${done ? "easy" : ""}">${done ? "✓ Done" : "Step " + (i + 1)}</span>
  <div><small>${item.label}${status ? " · " + status : ""}</small><h3>${item.title}</h3><p>${step.goal}</p></div>
  <button data-action="${item.action}" data-mode="${mock ? "mock" : "practice"}" data-value="${item.value || ""}" data-id="${item.id || step.id}">${mock ? "Start timed mock" : item.button}</button>
 </article>`;
        })
        .join("");
      return `<details class="track-phase" ${index === 0 || steps.includes(next) ? "open" : ""}>
 <summary>${index + 1} · ${title} <span>${count(data, steps)}/${steps.length} complete</span></summary>
 ${items}</details>`;
    })
    .join("");
  return `<p class="next-step"><strong>${intro}</strong><span>${count(data, all)}/${all.length} complete</span></p>${sections}`;
}
export function practiceSummary(data) {
  if (!data.company && !data.stories?.length) return "";
  const company = companies[data.company];
  return `<aside class="prep sheet split practice-summary">
    ${
      company
        ? `<div><div class="eyebrow kicker">COMPANY TRACK</div><strong>${company.name} · ${count(data, company.steps)}/${company.steps.length} core · ${count(data, company.practice)}/${company.practice.length} additional</strong></div>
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
    <p class="muted">Choose a target, practice five extra coding drills and finish with a mock loop. Each track links to employer guidance. RecallCode selects the exercises and timings. Actual interviews vary by role and team.</p></header>
    <div class="company-grid">${Object.entries(companies)
      .map(
        ([
          key,
          c,
        ]) => `<button data-action="choose-company" data-value="${key}" aria-pressed="${key === data.company}">
      <strong>${c.name}</strong><span>${c.role}</span>
      <progress value="${count(data, [...c.steps, ...c.practice])}" max="${c.steps.length + c.practice.length}" aria-label="${c.name} progress"></progress>
      <small>${count(data, [...c.steps, ...c.practice])}/${c.steps.length + c.practice.length} complete</small>
    </button>`,
      )
      .join("")}</div>
    ${
      current
        ? `<section class="sheet" id="active-company">
      <div class="split"><h2>${current.name} · ${current.role}</h2><a href="${current.url}" target="_blank" rel="noopener noreferrer">Employer guidance ↗</a></div>
      <p>${current.format}</p>
      <p class="small muted">Progress carries across tracks. Each step needs a hint-free solve verified on both original examples, a self-reviewed design or a saved story with all four STAR parts. Coding rounds also count toward your daily plan.</p>
      ${roadmap(data, current)}
      <button class="quiet" data-action="choose-company" data-value="">Clear target</button>
    </section>`
        : '<p class="sheet">Choose a company above to save your target and see the practice steps. You can switch at any time without losing your work.</p>'
    }
  </div>`;
}
