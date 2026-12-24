import { companies } from "./companies.js";
import { independentSolve, results } from "./evidence.js";
import { validSummary } from "./mock-coach.js";
import catalog from "./catalog-data.js";

const byId = new Map(catalog.map((q) => [q.id, q]));
export const validCatalogId = (id) => byId.has(id);
const dayMs = 86400000;
export const tracks = {
  "General SDE": [
    "Array",
    "Hash map",
    "Binary search",
    "Sliding window",
    "Graph",
    "Dynamic programming",
    "Binary tree",
  ],
  "Backend SDE": [
    "Hash map",
    "Heap",
    "Graph",
    "Design",
    "Queue",
    "Binary tree",
    "Intervals",
  ],
  "Frontend SDE": [
    "String",
    "Stack",
    "Binary tree",
    "Array",
    "Sliding window",
    "Hash map",
  ],
  "Full-stack SDE": ["Array", "String", "Hash map", "Stack", "Graph", "Heap"],
};
export const levels = ["Student / new grad", "1–3 years", "4+ years"];
export const budgets = [15, 30, 45, 60, 90, 120];
export const outcomes = {
  accepted: "Accepted on hidden cases",
  verified: "Verified on samples",
  solo: "Self-assessed solve",
  helped: "Needed help",
  missed: "Couldn’t solve",
  timeout: "Time expired",
};
export const dateKey = (now = Date.now(), offset = 0) => {
  const d = new Date(now);
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + offset))
    .toISOString()
    .slice(0, 10);
};
const daysBetween = (start, end) =>
  (Date.parse(end) - Date.parse(start)) / dayMs;
export function validPlan(p) {
  return (
    !!p &&
    Object.hasOwn(tracks, p.role) &&
    typeof p.role === "string" &&
    (p.priority === undefined || ["company", "role"].includes(p.priority)) &&
    levels.includes(p.experience) &&
    budgets.includes(p.minutes) &&
    typeof p.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(p.date) &&
    Number.isFinite(Date.parse(p.date)) &&
    new Date(p.date).toISOString().slice(0, 10) === p.date
  );
}
export function validAttempt(a) {
  return (
    !!a &&
    byId.has(a.id) &&
    Number.isSafeInteger(a.at) &&
    a.at > 0 &&
    a.at < 8e15 &&
    Number.isInteger(a.minutes) &&
    a.minutes >= 1 &&
    a.minutes <= 120 &&
    Number.isInteger(a.seconds) &&
    a.seconds >= 0 &&
    (a.limitSeconds === undefined ||
      (Number.isInteger(a.limitSeconds) &&
        Math.ceil(a.limitSeconds / 60) === a.minutes)) &&
    a.seconds <= (a.limitSeconds ?? a.minutes * 60) &&
    typeof a.outcome === "string" &&
    Object.hasOwn(outcomes, a.outcome) &&
    typeof a.hint === "boolean" &&
    (a.verdict === undefined || results.includes(a.verdict)) &&
    (a.mockReport === undefined ||
      (validSummary(a.mockReport, a.hint) &&
        (a.verdict === undefined || a.verdict === a.mockReport.verdict))) &&
    (!["accepted", "verified"].includes(a.outcome) || independentSolve(a)) &&
    !(a.hint && ["solo", "verified", "accepted"].includes(a.outcome))
  );
}
export { promptFor } from "./briefs.js";
const tags = (q) => q.tags.split(", ");
const topic = (q) => tags(q)[0];
export function readiness(attempts = [], now = Date.now()) {
  const latest = new Map(),
    completed = new Set(),
    groups = new Map(),
    times = [];
  let kept = 0,
    retests = 0;
  for (const a of attempts) {
    const q = byId.get(a.id),
      prior = latest.get(a.id);
    const day = dateKey(a.at),
      verified = independentSolve(a);
    const group = groups.get(topic(q)) ?? {
      name: topic(q),
      total: 0,
      solved: 0,
    };
    group.total++;
    if (verified) {
      completed.add(a.id);
      times.push(a.seconds);
      group.solved++;
    }
    groups.set(group.name, group);
    // Count only the first retest on a later day after an independent solve.
    if (independentSolve(prior) && day > dateKey(prior.at)) {
      retests++;
      if (verified) kept++;
    }
    const streak = verified
      ? (prior?.streak ?? 0) +
        Number(!prior || day > dateKey(prior.at) || !prior.streak)
      : 0;
    const interval = [1, 3, 7, 14, 30][Math.min(streak, 4)];
    latest.set(a.id, { ...a, q, streak, due: dateKey(a.at, interval) });
  }
  const today = dateKey(now);
  const schedule = [...latest.values()].sort(
    (a, b) =>
      Number(!!a.streak) - Number(!!b.streak) || a.due.localeCompare(b.due),
  );
  const due = schedule.filter((a) => a.due <= today);
  const groupsByScore = [...groups.values()].sort(
    (a, b) => a.solved / a.total - b.solved / b.total || b.total - a.total,
  );
  return {
    latest,
    due,
    schedule,
    groups: groupsByScore,
    kept,
    retests,
    solved: times.length,
    selfAssessed: attempts.filter((a) => a.outcome === "solo").length,
    total: attempts.length,
    completed: completed.size,
    retained: schedule.filter((a) => a.streak >= 2).length,
    independent: [...latest.values()].filter((a) => a.streak).length,
    average: times.length
      ? Math.round(times.reduce((a, b) => a + b, 0) / times.length)
      : null,
  };
}

export function dailyPlan(data, now = Date.now()) {
  const { plan, attempts = [] } = data,
    today = dateKey(now);
  const stats = readiness(attempts, now);
  const days = daysBetween(today, plan.date);
  const done = attempts.filter((a) => dateKey(a.at) === today);
  const elapsed = done.reduce((sum, a) => sum + a.seconds, 0);
  const remainingSeconds = Math.max(0, plan.minutes * 60 - elapsed);
  const mode = days >= 4 && days <= 10 ? "mock" : "practice";
  const focus = tracks[plan.role];
  const weak = stats.groups
    .filter((g) => g.solved / g.total < 0.7)
    .map((g) => g.name);
  const difficulty = levels.indexOf(plan.experience);
  const phase =
    days <= 3
      ? "Final review"
      : days <= 10
        ? "Mock interviews"
        : "Pattern practice";
  const target =
    difficulty === 0 && stats.independent < 5
      ? "Easy"
      : difficulty === 2 && days <= 10 && plan.minutes >= 45
        ? "Hard"
        : "Medium";
  const imported = new Set(data.imported ?? []);
  const candidates = catalog.filter((q) => !stats.latest.has(q.id));
  const lastMiss = stats.schedule.find((a) => !a.streak);
  const patterns = lastMiss ? tags(lastMiss.q).slice(1) : [];
  const recentTopics = new Set(done.map((a) => topic(byId.get(a.id))));
  const related = (q) => tags(q).some((tag) => patterns.includes(tag));
  const score = (q) => {
    const rank = focus.findIndex((tag) => tags(q).includes(tag));
    return (
      (q.difficulty === target ? 20 : q.difficulty === "Hard" ? -10 : 0) +
      (rank === -1 ? 0 : focus.length - rank) +
      (weak.includes(topic(q)) ? 9 : 0) +
      (imported.has(q.id) ? 8 : 0) +
      (related(q) ? 12 : 0) -
      (recentTopics.has(topic(q)) ? 6 : 0)
    );
  };
  const scores = new Map(candidates.map((q) => [q, score(q)]));
  const ordered = candidates.sort((a, b) => scores.get(b) - scores.get(a));
  const finalReview =
    days <= 3
      ? stats.schedule.filter((a) => a.due > today && dateKey(a.at) < today)
      : [];
  const company = companies[data.company];
  const nextStep =
    company &&
    plan.priority !== "role" &&
    [...company.steps, ...company.practice].find(
      (step) => step.kind === "coding" && !stats.latest.has(step.id),
    );
  const roleReason = (q) => {
    const tag = focus.find((t) => tags(q).includes(t));
    return tag
      ? plan.role + " focus · " + tag
      : "Difficulty practice · " + q.difficulty;
  };
  const options = [
    ...stats.due.map((a) => ({
      q: a.q,
      reason: a.streak ? "Retention check" : "Retry a missed problem",
    })),
    ...(nextStep
      ? [
          {
            q: byId.get(nextStep.id),
            reason: company.name + " · " + nextStep.goal,
          },
        ]
      : []),
    ...finalReview.map((a) => ({ q: a.q, reason: "Before your interview" })),
    ...ordered
      .filter((q) => q.id !== nextStep?.id)
      .map((q) => ({
        q,
        reason: imported.has(q.id)
          ? "Previous problem revision"
          : related(q)
            ? "Related to your last miss · " +
              tags(q).find((tag) => patterns.includes(tag))
            : weak.includes(topic(q))
              ? "Practice a weak topic · " + topic(q)
              : roleReason(q),
      })),
  ];
  const tasks = [];
  let left = remainingSeconds;
  const slot = (days <= 10 ? 45 : difficulty === 0 ? 20 : 30) * 60;
  for (const item of options) {
    if (left <= 0 || days < 0) break;
    const seconds = left < slot + 15 * 60 ? left : slot;
    tasks.push({ ...item, mode, seconds, minutes: Math.ceil(seconds / 60) });
    left -= seconds;
  }
  return {
    stats,
    days,
    phase,
    done,
    elapsed,
    remainingSeconds,
    used: elapsed / 60,
    remaining: remainingSeconds / 60,
    tasks,
    focus,
    target,
  };
}
