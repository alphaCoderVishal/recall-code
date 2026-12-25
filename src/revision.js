import { prioritize } from "./retention.js";
import { readiness, outcomes } from "./prep.js";
import { independentSolve } from "./evidence.js";
export function revision(data) {
  const attempts = data.attempts ?? [],
    imported = data.imported ?? [];
  if (!attempts.length && !imported.length) return "";
  const stats = readiness(attempts),
    last = attempts.at(-1);
  const untested = imported.filter((id) => !stats.latest.has(id));
  const pick = prioritize(data, stats.schedule);
  const next = pick?.id ?? untested[0];
  const helped = (a) => a.hint || a.outcome === "helped";
  const recent = last
    ? helped(last)
      ? "Assisted"
      : independentSolve(last)
        ? "Independent"
        : outcomes[last.outcome]
    : "";
  const earliest = stats.schedule.map((a) => a.due).sort()[0];
  return `<section class="prep sheet revision" aria-label="Today’s revision">
 <div class="eyebrow kicker">Today’s revision</div>
 <h2>${stats.due.length ? stats.due.length + " due for a blind retry" : pick ? "Upcoming interview · early retry" : untested.length ? untested.length + " ready for a first retest" : "Next retry on " + earliest}</h2>
 <p>${attempts.filter(independentSolve).length} verified independently · ${attempts.filter(helped).length} assisted · ${attempts.length} total attempts</p>
 ${last ? `<p>Last round · <strong>${recent}</strong> · Review on ${stats.latest.get(last.id).due}</p>` : ""}
 ${pick ? "<p>Recommended because · " + pick.reason + "</p>" : ""}<div class="actions">${next ? `<button class="primary" data-action="start-round" data-value="30" data-id="${next}" data-imported="${imported.includes(next) ? "yes" : "no"}">Start 30-minute blind retest</button>` : '<button class="primary" data-action="navigate" data-value="review">Review flashcards</button>'}
 <button data-action="imported">Import solved problems</button>${data.plan ? "" : '<button data-action="plan">Build my plan</button>'}</div></section>`;
}
