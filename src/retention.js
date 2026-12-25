import { independentSolve } from "./evidence.js";
import { catalogById } from "./catalog.js";
import { dateKey, tracks, readiness } from "./prep.js";
import { companies } from "./companies.js";
import { recovery } from "./reliability.js";
const topic = (id) => catalogById.get(id)?.tags.split(",")[0];
const rate = (rows) => rows.filter(independentSolve).length / rows.length;
export function retention(attempts, days) {
  const solved = new Map(),
    checked = new Map();
  for (const a of attempts) {
    if (!solved.has(a.id)) {
      if (independentSolve(a)) solved.set(a.id, dateKey(a.at, days));
    } else if (!checked.has(a.id) && dateKey(a.at) >= solved.get(a.id))
      checked.set(a.id, a);
  }
  return [...checked.values()];
}
export function patterns(attempts) {
  const groups = new Map();
  for (const a of attempts) {
    const t = topic(a.id);
    if (!t) continue;
    if (!groups.has(t)) groups.set(t, new Map());
    const group = groups.get(t);
    group.delete(a.id);
    group.set(a.id, a);
  }
  return [...groups]
    .filter(([, g]) => g.size >= 5)
    .map(([name, g]) => {
      const rows = [...g.values()],
        score = rate(rows.slice(-5));
      return {
        name,
        score,
        declining: rows.length >= 10 && score < rate(rows.slice(-10, -5)),
      };
    })
    .sort((a, b) => a.score - b.score);
}
export function prioritize(data, schedule, now = Date.now()) {
  const profile = patterns(data.attempts || []),
    company = companies[data.company],
    focus = tracks[data.plan?.role] || [];
  const solved = new Set(
    (data.attempts || []).filter(independentSolve).map((a) => a.id),
  );
  const urgent =
    data.plan?.date >= dateKey(now) && data.plan.date <= dateKey(now, 7);
  return schedule
    .filter((a) => a.due <= dateKey(now, urgent ? 2 : 0))
    .map((a) => {
      const t = topic(a.id),
        why = [];
      let weight = 0;
      function boost(n, text) {
        weight += n;
        why.push(text);
      }
      if (a.due <= dateKey(now)) boost(20, "due " + a.due);
      else boost(1, "due soon · " + a.due);
      if (!independentSolve(a) && solved.has(a.id))
        boost(8, "miss after an independent solve");
      if (a.hint || a.outcome === "helped") boost(6, "assisted last time");
      if (profile.find((p) => p.name === t)?.declining)
        boost(4, "declining accuracy");
      if (profile[0]?.name === t && profile[0].score < 1)
        boost(2, "weakest recent topic");
      if (
        company &&
        [...company.steps, ...company.practice].some(
          (s) => s.kind === "coding" && s.id === a.id,
        )
      )
        boost(data.plan?.priority === "role" ? 1 : 5, "company track");
      if (a.q?.tags.split(", ").some((tag) => focus.includes(tag)))
        boost(data.plan?.priority === "role" ? 5 : 1, "role focus");
      if (urgent) boost(2, "interview within seven days");
      return { id: a.id, weight, reason: why.join(" · ") };
    })
    .sort((a, b) => b.weight - a.weight)[0];
}
export function progress(data) {
  const a = data.attempts || [],
    weak = patterns(a)[0],
    r = recovery(a);
  const pct = (n, d) =>
    d ? Math.round((100 * n) / d) + "% (" + n + "/" + d + ")" : "—";
  const solves = (rows) =>
    pct(rows.filter(independentSolve).length, rows.length);
  return `<section class="sheet"><h2>Recall progress</h2>
 <p>Seven-day independent recovery · ${pct(r.samples + r.accepted, r.eligible)} · ${readiness(a).due.length} due</p>
 <p>Independent solves · ${solves(a)} · Hint use · ${pct(a.filter((x) => x.hint).length, a.length)}</p>
 <p>7-day retention · ${solves(retention(a, 7))} · 30-day retention · ${solves(retention(a, 30))}</p>
 <p>Each problem counts once per window, on its first retry at least that many days after an independent solve. Untried problems are excluded.</p>
 <p>${weak && weak.score < 1 ? "Lowest accuracy · " + weak.name + " · " + Math.round(100 * weak.score) + "%" : "No weak pattern identified"} · Latest attempts on five distinct problems per topic.</p></section>`;
}
