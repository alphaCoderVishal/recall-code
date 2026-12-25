import { catalogById } from "./catalog.js";
import { dailyPlan, readiness, dateKey } from "./prep.js";
import { companies } from "./companies.js";
import { exercises } from "./design-core.js";
import { topics } from "./behavior.js";
const historyKey = (user) => "recallcode.summary.v1." + (user ?? "guest");
export const recentKey = (user) =>
  "recallcode.rotation.v1." + (user ?? "guest");
export function pick(data, recent = []) {
  const target = companies[data.company],
    steps = target ? [...target.steps, ...target.practice] : [];
  const tracked = (k) => steps.filter((s) => s.kind === k).map((s) => s.id);
  const stats = readiness(data.attempts);
  const weak = stats.groups
    .filter((g) => g.solved / g.total < 0.7)
    .map((g) => g.name);
  const related = [...catalogById.values()].filter(
    (q) => weak.includes(q.tags.split(", ")[0]) && !stats.latest.has(q.id),
  );
  const pool = [
    ...(data.plan
      ? dailyPlan(data).tasks.map((t) => [t.q.id, "Study plan"])
      : []),
    ...stats.due.filter((a) => !a.streak).map((a) => [a.id, "Due retry"]),
    ...tracked("coding").map((id) => [id, target.name + " track"]),
    ...related.map((q) => [q.id, "Weak topic · " + q.tags.split(", ")[0]]),
    ...["rc-066", "rc-149", "rc-001", "rc-168", "rc-198"].map((id) => [
      id,
      "Mixed practice",
    ]),
  ];
  const choose = (items, k) =>
    items.find((v) => !recent.some((r) => r?.[k] === v));
  const [id, reason] =
    pool.find(([v]) => catalogById.has(v) && choose([v], "id")) ?? pool[0];
  const design = choose(
    [...tracked("design"), ...exercises.map((e) => e.id)].filter((v) =>
      exercises.some((e) => e.id === v),
    ),
    "design",
  );
  const topic = choose(
    [...tracked("story"), ...Object.keys(topics)].filter((v) =>
      Object.hasOwn(topics, v),
    ),
    "topic",
  );
  return { id, reason, design, topic };
}
export function gapsFor(s) {
  return [
    ...(!["accepted", "verified"].includes(s.outcome) ? ["coding"] : []),
    ...(!/fail|retry|outage|timeout|down|replica/i.test(s.design.join(" "))
      ? ["resilience"]
      : []),
    ...(!/\d|reduced|increased|improved/i.test(s.story[3]) ? ["impact"] : []),
  ];
}
export function summaries(user) {
  try {
    const rows = JSON.parse(localStorage.getItem(historyKey(user)));
    return Array.isArray(rows)
      ? rows.filter(
          (r) =>
            /^\d{4}-\d\d-\d\d$/.test(r?.date) &&
            Array.isArray(r.gaps) &&
            r.gaps.every((g) => ["coding", "impact", "resilience"].includes(g)),
        )
      : null;
  } catch {
    return null;
  }
}
export function remember(user, state, rows) {
  if (rows === null) return localStorage.removeItem(historyKey(user));
  const row = {
    date: dateKey(state.start),
    completed: 3,
    gaps: gapsFor(state),
  };
  localStorage.setItem(
    historyKey(user),
    JSON.stringify([...rows, row].slice(-20)),
  );
}
