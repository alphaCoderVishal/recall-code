import { weeklyGoals } from "./streak.js";
import { catalog } from "./catalog.js";

const warmups = catalog.filter((q) => q.difficulty === "Easy");

const flame = `<svg aria-hidden="true" viewBox="0 0 32 36" width="30" height="34">
  <path fill="#db571b" d="M16 1c1 10-9 12-8 19-2-1-3-3-3-5C-3 30 12 35 16 35c15 0 19-16 10-24 0 4-2 6-3 6C24 10 21 5 16 1Z"/>
  <path fill="#ffce66" d="M16 33c-7 0-9-8-3-12 0 2 1 3 2 3 3-3 4-6 3-8 9 9 5 17-2 17Z"/>
</svg>`;
const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const states = {
  practiced: "Practiced",
  rest: "Protected rest day",
  missed: "No practice",
  open: "Open",
};

export function streakView(s, due, reminder) {
  const warmup = warmups[(Date.parse(s.today) / 86400000) % warmups.length];
  const prompt = s.done
    ? "Streak secured for today"
    : s.restedYesterday && s.current
      ? "Yesterday was protected. Practice today to continue."
      : s.current
        ? "One session keeps your streak going."
        : s.best
          ? "Welcome back. Start a new streak today."
          : "One session starts your streak.";
  const goalMet = s.count >= s.goal;
  return `<section class="habit" aria-label="Practice streak" data-day="${s.today}">
    <div class="habit-score"><span class="habit-icon">${flame}</span>
      <div><h2>${s.current ? s.current + "-day streak" : "Daily streak"}</h2>
      <span>${s.best ? `Best ${s.best} ${s.best === 1 ? "day" : "days"} · Next milestone ${s.next}` : "Earn a rest day in 3 days"}</span></div></div>
    <div class="habit-calendar">
      <div class="habit-label"><strong>${goalMet ? "Weekly goal met" : "Weekly goal"}</strong><span>${s.count} / ${s.goal} ${s.goal === 1 ? "day" : "days"}</span></div>
      <ol>${s.week
        .map(({ day, today, state }, i) => {
          const text = `${day} · ${states[state]}`;
          return `<li class="${state}" ${today ? 'aria-current="date"' : ""} title="${text}" aria-label="${text}">
          <span>${labels[i]}</span><b aria-hidden="true">${state === "practiced" ? "✓" : state === "rest" ? "Ⅱ" : Number(day.slice(-2))}</b></li>`;
        })
        .join("")}</ol>
    </div>
    <div class="habit-next">
      <strong>${prompt}</strong>
      ${
        s.done
          ? `<span>${s.untilRest ? `${s.untilRest} more practice ${s.untilRest === 1 ? "day" : "days"} to earn a rest day` : "1 automatic rest day available"}</span>`
          : due
            ? '<button data-action="navigate" data-value="review">Review a card →</button>'
            : `<button data-action="start-round" data-value="5" data-id="${warmup.id}">Start a 5-minute round →</button>`
      }
    </div>
    <details class="habit-options">
      <summary>Streak rules &amp; weekly goal</summary>
      <p>Rate a card or interview round, finish a design exercise, or complete a behavioral rehearsal. Every outcome counts, once per local day. Your weekly goal resets on Monday and is separate from planned minutes.</p>
      <p>Three practice days earn one automatic rest day. It protects your streak for one missed day without adding to your totals. Practice three more days after using it to earn another. You can hold one at a time.</p>
      <div><label>Weekly practice goal<select id="weekly-goal">${weeklyGoals
        .map(
          (n) =>
            `<option value="${n}" ${n === s.goal ? "selected" : ""}>${n} ${n === 1 ? "day" : "days"}</option>`,
        )
        .join("")}</select></label>
      ${reminder ? '<button data-action="reminder-settings">Reminder settings</button>' : ""}</div>
    </details>
  </section>`;
}
