import { scoreStore, utcDay, mergeScores as merge } from "./daily-store.js";
import { downloadCard } from "./share.js";
import { deck, streak } from "./bugs.js";
import { trackRecall, trackPage } from "./traffic.js";
import { oauthOptions } from "./auth-options.js";
const game = document.querySelector("#game"),
  notice = document.querySelector("#notice");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
let today = utcDay(),
  params = new URLSearchParams(location.search);
let seed = /^\d{1,10}$/.test(params.get("day"))
  ? Number(params.get("day"))
  : today;
let target = /^[0-5]$/.test(params.get("beat"))
  ? Number(params.get("beat"))
  : null;
let qs, answers, end, interval, score, client, user;
let owner,
  followDay = !params.has("day");
const store = scoreStore({
  getItem: (k) => localStorage.getItem(k),
  setItem: (k, v) => localStorage.setItem(k, v),
  removeItem: (k) => localStorage.removeItem(k),
});
const read = () => store.read(user?.id);
function button(label, act) {
  const el = document.createElement("button");
  el.textContent = label;
  el.onclick = act;
  game.append(el);
}
function intro() {
  qs = deck(seed);
  answers = [];
  score = 0;
  game.innerHTML =
    "<p>" +
    (target === null
      ? "Five questions. Pick the output or spot the mistake."
      : "A friend scored " +
        target +
        "/5 (self-reported). Can you " +
        (target === 5 ? "match" : "beat") +
        " it?") +
    "</p><aside>" +
    qs[0].q[0] +
    " · First question</aside><pre>" +
    esc(qs[0].q[2]) +
    "</pre>";
  button("Start 60-second challenge →", () => {
    today = utcDay();
    if (followDay && seed !== today) {
      seed = today;
      return intro();
    }
    owner = user?.id;
    trackPage("bug-start");
    end = Date.now() + 60000;
    interval = setInterval(tick, 200);
    show();
  });
  game.insertAdjacentHTML(
    "beforeend",
    "<p>No account needed. The clock starts when you tap Start. Daily questions change at midnight UTC.</p>",
  );
}
function tick() {
  const left = Math.ceil((end - Date.now()) / 1000);
  if (left <= 0) {
    finish();
    return;
  }
  document.querySelector("#clock").textContent = left + "s";
}
function show() {
  const { q, choices } = qs[answers.length];
  game.innerHTML =
    "<aside>" +
    q[0] +
    " · " +
    (answers.length + 1) +
    '/5 <span id="clock"></span></aside><progress max="5" value="' +
    answers.length +
    '"></progress><h2 tabindex="-1">' +
    esc(q[1]) +
    "</h2><pre>" +
    esc(q[2]) +
    "</pre>";
  game.querySelector("h2").focus();
  tick();
  if (!interval) return;
  choices.forEach((c) =>
    button(q[c], () => {
      if (Date.now() >= end) return finish();
      answers.push(c);
      if (c === 3) score++;
      if (answers.length === 5) finish();
      else show();
    }),
  );
}
async function sync() {
  const id = user?.id;
  if (!id) return;
  let claim = false;
  try {
    claim = sessionStorage.getItem("rc.daily.claim") === id;
  } catch {}
  const scores = await store.sync(
    client,
    id,
    user.user_metadata?.dailyBugs,
    claim,
  );
  if (user?.id !== id) return;
  if (claim) sessionStorage.removeItem("rc.daily.claim");
  notice.textContent = "Daily streak · " + streak(scores, utcDay()) + " days";
}
function retry() {
  sync().catch(
    () => (notice.textContent = "Cloud save pending. Reconnect to retry."),
  );
}
function finish() {
  if (!interval) return;
  clearInterval(interval);
  interval = null;
  const complete = answers.length === 5;
  trackPage(complete ? "bug-finish" : "bug-timeout");
  today = utcDay();
  const duration = Math.min(60, Math.ceil((Date.now() - end + 60000) / 1000));
  if (complete) trackRecall("daily");
  let scores = merge(user?.user_metadata?.dailyBugs, read());
  const daily = complete && seed === today && owner === user?.id;
  if (daily) {
    scores = merge(scores, { [today]: score });
    try {
      store.save(owner, scores);
      if (user) retry();
    } catch {
      notice.textContent =
        "Storage unavailable. Keep this tab open to see results.";
    }
  } else if (owner !== user?.id)
    notice.textContent = "Account changed. Start a fresh round to save.";
  const result =
    target === null
      ? ""
      : score === target
        ? " · Tie"
        : score > target
          ? " · You won"
          : " · Friend won";
  game.innerHTML =
    "<small>" +
    (complete ? "ROUND COMPLETE" : "TIME UP") +
    "</small><h1>" +
    score +
    "/5" +
    result +
    "</h1><p>" +
    streak(scores, today) +
    " day streak · " +
    (daily
      ? "Today’s best " + scores[today] + "/5"
      : seed !== today
        ? "Practice only · Today’s best is unchanged."
        : "Complete today’s five under one profile for streak credit.") +
    "</p>";
  const topic = (qs.find((_, i) => answers[i] !== 3) || qs[4]).q[0];
  const [id, label] = {
    Graphs: ["170", "Prerequisite feasibility"],
    "Dynamic programming": ["212", "Dynamic programming"],
    "Binary search": ["051", "Insertion boundary"],
    Concurrency: ["070", "Overlapping schedules"],
    Transactions: ["067", "Booking conflicts"],
    "Distributed systems": ["174", "Network components"],
    SQL: ["135", "Frequency leaders"],
    Caching: ["135", "Frequency leaders"],
    Python: ["010", "Slice sums"],
    Java: ["062", "Capacity by deadline"],
  }[topic] || ["004", "Grouping by signature"];
  game.insertAdjacentHTML(
    "beforeend",
    '<p><a href="/#/practice/rc-' +
      id +
      '">Timed retest · ' +
      label +
      " →</a> · 30 minutes, then schedule revision</p>",
  );
  button("Download result card", () =>
    downloadCard(score, answers, duration, streak(scores, today)),
  );
  button("Challenge a friend", async () => {
    const url = location.origin + "/challenge?day=" + seed + "&beat=" + score;
    trackPage("bug-share");
    try {
      if (navigator.share)
        await navigator.share({
          title: "Spot the bug",
          text:
            "I scored " +
            score +
            "/5 in " +
            duration +
            "s · " +
            streak(scores, today) +
            " day streak " +
            qs
              .map((_, i) =>
                answers[i] === 3 ? "🟩" : answers[i] ? "🟥" : "⬜",
              )
              .join(""),
          url,
        });
      else {
        await navigator.clipboard.writeText(url);
        notice.textContent = "Challenge link copied.";
      }
    } catch (e) {
      if (e.name !== "AbortError") notice.textContent = url;
    }
  });
  button(
    seed === today && complete
      ? "Another round · Practice"
      : "Try today’s round",
    () => {
      today = utcDay();
      followDay = !(seed === today && complete);
      seed =
        seed === today && complete
          ? crypto.getRandomValues(new Uint32Array(1))[0]
          : today;
      target = null;
      notice.textContent = "";
      intro();
    },
  );
  if (!user && Object.keys(read()).length && __SUPABASE_URL__)
    for (const provider of ["google", "github"])
      button(
        "Save score and streak with " +
          (provider === "google" ? "Google" : "GitHub"),
        async () => {
          try {
            await ready;
            if (user) return await sync();
            sessionStorage.setItem("rc.daily.return", "1");
            const { error } = await client.auth.signInWithOAuth(
              oauthOptions(provider, location.origin + "/"),
            );
            if (error) throw error;
          } catch {
            sessionStorage.removeItem("rc.daily.return");
            notice.textContent =
              "Sign-in unavailable. Your result stays on this device.";
          }
        },
      );
  game.insertAdjacentHTML(
    "beforeend",
    "<h2>Review the answers</h2>" +
      qs
        .map(
          ({ q }, i) =>
            "<details><summary>" +
            (answers[i] === 3
              ? "✓ "
              : answers[i]
                ? "Missed · "
                : "Skipped · ") +
            esc(q[1]) +
            "</summary><pre>" +
            esc(q[2]) +
            "</pre><strong>" +
            esc(q[3]) +
            "</strong><p>" +
            esc(q[6]) +
            "</p></details>",
        )
        .join("") +
      '<a href="/problems">Practice full interview questions →</a>',
  );
}
async function account() {
  if (!__SUPABASE_URL__) return;
  const { createClient } = await import("@supabase/supabase-js");
  client = createClient(__SUPABASE_URL__, __SUPABASE_KEY__, {
    auth: { flowType: "pkce" },
  });
  const { data } = await client.auth.getSession();
  user = data.session?.user;
  client.auth.onAuthStateChange((event, session) => {
    if (user?.id === session?.user.id) return;
    user = session?.user;
    notice.textContent = "";
    if (!interval) intro();
    setTimeout(retry, 0);
  });
  window.addEventListener("online", retry);
  retry();
}
trackPage("bug-open");
game.textContent = "Loading challenge…";
const ready = account()
  .catch(
    () =>
      (notice.textContent = "Account sync unavailable. You can still play."),
  )
  .finally(intro);
document.addEventListener("visibilitychange", () => {
  if (
    !document.hidden &&
    followDay &&
    !interval &&
    !answers?.length &&
    seed !== utcDay()
  ) {
    today = seed = utcDay();
    intro();
  }
});
