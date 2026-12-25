import {progress} from "./retention.js";
import { independentSolve } from "./evidence.js";
import { dateKey, tracks, readiness } from "./prep.js";
import { companies } from "./companies.js";
import { catalogById } from "./catalog.js";

const rate = (n, total) => (total ? Math.round((n * 100) / total) : null);
const pct = (n) => (n == null ? "—" : n + "%");
export function weekly(data, now = Date.now()) {
  return Array.from({ length: 4 }, (_, i) => {
    const start = dateKey(now, -6 - i * 7),
      end = dateKey(now, -7 * i);
    const from = new Date(start + "T00:00:00").getTime(),
      until = new Date(dateKey(now, 1 - i * 7) + "T00:00:00").getTime();
    const within = (x) => x.at >= from && x.at < until && x.at <= now;
    const rounds = (data.attempts ?? []).filter(within);
    const solved = rounds.filter(independentSolve);
    return {
      start,
      end,
      rounds: rounds.length,
      verified: solved.length,
      accepted: solved.filter((a) => a.outcome === "accepted").length,
      minutes: Math.round(rounds.reduce((n, a) => n + a.seconds, 0) / 60),
      mocks: rounds.filter((a) => a.mockReport).length,
      reviews: (data.history ?? []).filter(within).length,
      rate: rate(solved.length, rounds.length),
    };
  });
}

// Use only first observations per problem in this window to limit repeat bias.
export function forecast(data, now = Date.now()) {
  const company = companies[data.company];
  const ids =
    company && data.plan?.priority !== "role"
      ? new Set(
          [...company.steps, ...company.practice]
            .filter((s) => s.kind === "coding")
            .map((s) => s.id),
        )
      : null;
  const focus = tracks[data.plan?.role];
  const label = ids ? company.name : focus ? data.plan.role : "All topics";
  const cohort = [];
  const seen = new Set(),
    gaps = new Map();
  const since = new Date(dateKey(now, -27) + "T00:00:00").getTime();
  let solved = 0;
  for (const a of [...(data.attempts ?? [])].sort((a, b) => a.at - b.at)) {
    if (a.at < since || a.at > now) continue;
    const q = catalogById.get(a.id);
    if (!q) continue;
    const tags = q.tags.split(", ");
    if (ids ? !ids.has(a.id) : focus && !tags.some((t) => focus.includes(t)))
      continue;
    cohort.push(a);
    if (seen.has(a.id)) continue;
    seen.add(a.id);
    if (independentSolve(a)) solved++;
    else gaps.set(tags[0], (gaps.get(tags[0]) ?? 0) + 1);
  }
  const n = seen.size;
  const gap = [...gaps].sort((a, b) => b[1] - a[1])[0]?.[0];
  const stats = readiness(cohort, now);
  const current = {
    latest: stats.independent,
    accepted: stats.schedule.filter((a) => a.streak && a.outcome === "accepted")
      .length,
    retained: stats.retained,
    due: stats.due.length,
    retry: stats.due[0]?.q,
  };
  if (n < 5) return { label, n, solved, gap, ...current };
  // Wilson score interval for the observed proportion.
  const p = solved / n,
    z = 1.96,
    d = 1 + (z * z) / n;
  const center = (p + (z * z) / (2 * n)) / d;
  const margin = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return {
    label,
    n,
    solved,
    gap,
    ...current,
    estimate: rate(solved, n),
    low: Math.round(100 * (center - margin)),
    high: Math.round(100 * (center + margin)),
  };
}
export function followup(attempts = []) {
  const assigned = new Map(),
    checked = new Set();
  let solved = 0;
  for (const a of attempts) {
    if (
      assigned.has(a.id) &&
      dateKey(a.at) > assigned.get(a.id) &&
      !checked.has(a.id)
    ) {
      checked.add(a.id);
      if (independentSolve(a)) solved++;
    }
    if (a.recommended === true && !assigned.has(a.id))
      assigned.set(a.id, dateKey(a.at));
  }
  return { started: assigned.size, retested: checked.size, solved };
}
export function insights(data, esc) {
  const later = followup(data.attempts);
  const f = forecast(data),
    rows = weekly(data),
    [a, b] = rows;
  const trend =
    a.rounds < 5 || b.rounds < 5
      ? "Complete five rounds in each of two consecutive weeks to compare solve rates."
      : a.rate === b.rate
        ? "Independent solve rate unchanged from the prior week."
        : `Independent solve rate ${a.rate > b.rate ? "up" : "down"} ${Math.abs(a.rate - b.rate)} percentage points from the prior week.`;
  return `${progress(data)}<section class="sheet weekly"><div class="split"><h2>First-attempt solve rate · 28 days</h2><span class="badge">${esc(f.label)}</span></div>
 <p>${f.estimate == null ? `${f.n} of 5 distinct problems. Try ${5 - f.n} more in this focus area to show the observed rate.` : `<strong>${f.estimate}%</strong> first attempts solved independently. ${f.solved} of ${f.n} verified without help. Approximate 95% interval · ${f.low}–${f.high}%.`}</p>
 <p class="small muted">Based on the first try per problem over 28 days. Difficulty and topic mix affect this rate. It cannot predict a hiring decision.</p>
 <p>Latest independent solves · ${f.latest}/${f.n} · ${f.accepted} hidden accepted · ${f.retained} retained · ${f.due} due</p><p>${f.retry ? `<button data-action="start-round" data-id="${f.retry.id}" data-value="30" data-mode="practice" data-recommended="yes">Retry ${esc(f.retry.title)}</button>` : f.gap ? `Next practice · Revisit ${esc(f.gap)} without hints and test the boundary case.` : "Next practice · Try a new problem under interview conditions."}</p>
 ${later.started ? `<p>Recommended retries saved · ${later.started} distinct problems. First later-day retests · ${later.retested}, including ${later.solved} independent solves. Observed outcomes only.</p>` : ""}<div class="split"><h2>Weekly preparation report</h2><button data-action="weekly-export">Download report</button></div>
 <p>${trend}</p><p>This week · ${a.minutes} min coding · ${a.mocks} mock reports · ${a.reviews} card reviews</p>
 <div class="week-bars">${rows.map((w) => `<div><small>${w.start} – ${w.end}</small><progress aria-label="Solve rate ending ${w.end}" value="${w.rate ?? 0}" max="100"></progress><span>${pct(w.rate)} · ${w.verified}/${w.rounds} verified · ${w.accepted} hidden accepted</span></div>`).join("")}</div>
 <small>Rolling seven-day windows ending today. Each saved coding round counts once. Hidden acceptances are included in verified solves.</small></section>`;
}
export function downloadReport(data) {
  const rows = weekly(data);
  const csv = [
    "Start,End,Timed rounds,Verified,Hidden accepted,Minutes,Mock reports,Card reviews,Independent percent",
    ...rows.map((r) =>
      [
        r.start,
        r.end,
        r.rounds,
        r.verified,
        r.accepted,
        r.minutes,
        r.mocks,
        r.reviews,
        r.rate,
      ].join(","),
    ),
  ].join("\r\n");
  const a = document.createElement("a");
  a.download = "RecallCode-" + rows[0].end + ".csv";
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
