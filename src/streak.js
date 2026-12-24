import { dateKey } from "./prep.js";

export const weeklyGoals = [1, 2, 3, 4, 5, 6, 7];
const milestones = [3, 7, 14, 30, 60, 100, 180, 365];
const restCost = 3;
// Use UTC only to subtract calendar dates. Local days can last 23 or 25 hours.
const ordinal = (day) => Date.parse(day) / 86400000;

export function validDays(days) {
  return (
    Array.isArray(days) &&
    days.length <= 50000 &&
    days.every(
      (day, i) =>
        typeof day === "string" &&
        /^\d{4}-\d\d-\d\d$/.test(day) &&
        (!i || day > days[i - 1]) &&
        Number.isFinite(Date.parse(day)) &&
        new Date(day).toISOString().slice(0, 10) === day,
    )
  );
}

// Old saves only have timestamps for rated rounds and cards. Store their local
// dates once on the next practice save so a change of time zone won't move them.
export function practiceDays(data, now = Date.now()) {
  if (data.practiceDays) return data.practiceDays;
  const days = new Set();
  for (const events of [data.history, data.attempts ?? []])
    for (const { at } of events) if (at <= now) days.add(dateKey(at));
  return [...days].sort();
}

export function recordPractice(days, at = Date.now()) {
  const day = dateKey(at);
  return days.includes(day) ? days : [...days, day].sort();
}

export function streakSummary(data, now = Date.now()) {
  const today = dateKey(now);
  const days = practiceDays(data, now).filter((day) => day <= today);
  const active = new Set(days),
    rested = new Set();
  let last,
    current = 0,
    best = 0,
    charge = 0,
    earnedRest = false;

  // A rest day can bridge one missed day. It never earns practice credit.
  function bridge(next) {
    if (!last || ordinal(next) - ordinal(last) <= 1) return;
    if (charge === restCost && ordinal(next) - ordinal(last) === 2) {
      rested.add(ordinal(last) + 1);
    } else {
      current = 0;
    }
    charge = 0;
  }
  for (const day of days) {
    bridge(day);
    current++;
    best = Math.max(best, current);
    earnedRest = charge === restCost - 1;
    charge = Math.min(restCost, charge + 1);
    last = day;
  }
  // Today remains open until local midnight.
  bridge(today);
  const offset = (new Date(now).getDay() + 6) % 7;
  const week = Array.from({ length: 7 }, (_, i) => {
    const day = dateKey(now, i - offset);
    return {
      day,
      today: day === today,
      state: active.has(day)
        ? "practiced"
        : rested.has(ordinal(day))
          ? "rest"
          : day < today
            ? "missed"
            : "open",
    };
  });
  return {
    today,
    current,
    best,
    week,
    done: active.has(today),
    count: week.filter((d) => d.state === "practiced").length,
    goal: data.weeklyGoal ?? 3,
    untilRest: restCost - charge,
    restedYesterday: rested.has(ordinal(today) - 1),
    earnedRest: active.has(today) && earnedRest,
    milestone:
      milestones.includes(current) || (current > 365 && current % 100 === 0),
    next:
      milestones.find((n) => n > current) ??
      (Math.floor(current / 100) + 1) * 100,
  };
}

export function practiceFeedback(summary) {
  const { current, count, goal, milestone, earnedRest } = summary;
  const result = [
    current === 1
      ? "Streak started!"
      : milestone
        ? `Milestone reached! ${current}-day streak.`
        : `${current}-day streak!`,
  ];
  if (count === goal) result.push("Weekly goal reached!");
  if (earnedRest) result.push("Rest day earned.");
  return result.join(" ");
}
