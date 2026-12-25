import { independentSolve } from "./evidence.js";
import { dateKey } from "./prep.js";

// Browser-wide counters only. Never persist an event payload or a learner identifier.
const key = "recallcode.health.v1";
const names = [
  "syncErrors","exceptions","paints","paintMs","shift","interactions","inputMs","runMs","imports","importErrors",
  "modelReady",
  "modelUnavailable",
  "starts",
  "reports",
  "startupMs",
  "runs",
  "wandbox",
  "judge",
  "save",
  "restore",
  "load",
  "simulationSave",
  "simulationRestore",
  "simulationStart",
  "simulationComplete",
];
export function counters() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {}
  return Object.fromEntries(
    names.map((k) => [
      k,
      Number.isSafeInteger(saved?.[k]) && saved[k] >= 0 ? saved[k] : 0,
    ]),
  );
}
export function count(name, value = 1) {
  if (!names.includes(name) || !Number.isSafeInteger(value) || value < 0)
    return;
  try {
    const totals = counters();
    totals[name] += value;
    localStorage.setItem(key, JSON.stringify(totals));
  } catch {
    /* Diagnostics must never interrupt practice. */
  }
}

// One cohort entry per problem. Use only closed seven-calendar-day windows.
export function recovery(attempts = [], now = Date.now()) {
  const missed = new Map();
  let eligible = 0,
    retried = 0,
    samples = 0,
    accepted = 0;
  for (const a of attempts) {
    const day = dateKey(a.at);
    const previous = missed.get(a.id);
    if (previous) {
      if (!previous.checked && day > previous.day && day <= previous.until) {
        previous.checked = true;
        retried++;
        if (independentSolve(a)) {
          if (a.outcome === "accepted") accepted++;
          else samples++;
        }
      }
    } else if (
      ["timeout", "missed", "helped"].includes(a.outcome) &&
      dateKey(a.at, 7) < dateKey(now)
    ) {
      eligible++;
      missed.set(a.id, { day, until: dateKey(a.at, 7) });
    }
  }
  return { eligible, retried, samples, accepted };
}
export function reliabilityPanel(data) {
  const { eligible, retried, samples, accepted } = recovery(data.attempts);
  const h = counters();
  const rate = (n, d) =>
    d ? Math.round((100 * n) / d) + "% (" + n + "/" + d + ")" : "—";
  return `<section class="sheet"><h2>Seven-day recovery</h2>
 <p>First later-day retry after each problem’s first missed, assisted or expired round. Only complete seven-day windows count.</p>
 <p>Independent recovery across all eligible misses · ${rate(samples + accepted, eligible)}</p>
 <p>Returned to retry · ${rate(retried, eligible)} · No retry · ${eligible - retried}</p>
 <p>Independent solves among retries · ${rate(samples + accepted, retried)} · Samples only · ${samples} · Hidden accepted · ${accepted}</p>
 <details><summary>Practice reliability on this browser</summary>
 <p>All sessions on this device since tracking began. Mock reports saved · ${h.reports} of ${h.starts} starts · Mean mock startup · ${h.starts ? Math.round(h.startupMs / h.starts) + " ms" : "—"}</p>
 <p>Interrupted runs · ${rate(h.wandbox + h.judge, h.runs)} · Wandbox · ${h.wandbox} · Hidden judge · ${h.judge}</p>
 <p>Simulations · ${h.simulationStart} started · ${h.simulationComplete} completed · ${h.simulationSave} save errors · ${h.simulationRestore} restore errors</p>
 <p>On-device feedback · ${h.modelReady} completed · ${h.modelUnavailable} unavailable or download required</p>
 <p>Mean run time · ${h.runs?Math.round(h.runMs/h.runs)+" ms":"—"} · JavaScript errors ${h.exceptions} · Sync errors ${h.syncErrors} · Failed import previews ${h.importErrors}/${h.imports}</p><p>Device estimates across page visits · Mean LCP ${h.paints?Math.round(h.paintMs/h.paints)+" ms":"—"} · CLS ${h.paints?(h.shift/h.paints/1000).toFixed(3):"—"} · INP ${h.interactions?Math.round(h.inputMs/h.interactions)+" ms":"—"}</p>
 <p>Material load errors · ${h.load} · Save errors · ${h.save} · Restore errors · ${h.restore}</p></details></section>`;
}
