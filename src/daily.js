import { deck, streak } from "./bugs.js";
import { trackPage } from "./traffic.js";
import { oauthOptions } from "./auth-options.js";
const game = document.querySelector("#game"),
  notice = document.querySelector("#notice");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const today = Math.floor(Date.now() / 86400000),
  params = new URLSearchParams(location.search);
let seed = /^\d{1,10}$/.test(params.get("day"))
  ? Number(params.get("day"))
  : today;
let target = /^[0-5]$/.test(params.get("beat"))
  ? Number(params.get("beat"))
  : null;
let qs, answers, end, interval, score, client, user;
const key = "rc.daily.guest.v1";
function read() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}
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
function merge(a, b) {
  const result = {};
  for (let day = today - 365; day <= today; day++) {
    const v = Math.max(a?.[day] ?? -1, b?.[day] ?? -1);
    if (Number.isInteger(v) && v >= 0 && v <= 5) result[day] = v;
  }
  return result;
}
async function sync() {
  const scores = merge(user.user_metadata?.dailyBugs, read());
  const {
    data: { session },
  } = await client.auth.getSession();
  if (!session || session.user.id !== user.id) throw Error("Session changed");
  const { error } = await client.auth.updateUser({
    data: { dailyBugs: scores },
  });
  if (error) throw error;
  user.user_metadata.dailyBugs = scores;
  localStorage.removeItem(key);
  notice.textContent =
    "Saved to your profile · " + streak(scores, today) + " day streak";
}
function finish() {
  if (!interval) return;
  clearInterval(interval);
  interval = null;
  const complete = answers.length === 5;
  trackPage(complete ? "bug-finish" : "bug-timeout");
  let scores = merge(user?.user_metadata?.dailyBugs, read());
  const daily = complete && seed === today;
  if (daily) {
    scores = merge(scores, { [today]: score });
    try {
      localStorage.setItem(
        key,
        JSON.stringify(merge(read(), { [today]: score })),
      );
    } catch {
      notice.textContent =
        "Storage unavailable. Keep this tab open to see results.";
    }
    if (user)
      sync().catch(
        () =>
          (notice.textContent = "Cloud save failed. Retry after signing in."),
      );
  }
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
      : "Complete all five daily questions to count today.") +
    "</p>";
  button("Challenge a friend", async () => {
    const url = location.origin + "/challenge?day=" + seed + "&beat=" + score;
    trackPage("bug-share");
    try {
      if (navigator.share)
        await navigator.share({
          title: "Spot the bug",
          text: "I scored " + score + "/5. Your turn!",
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
  if (user) {
    if (params.has("saved") && Object.keys(read()).length) await sync();
    else
      notice.textContent =
        "Daily streak · " +
        streak(user.user_metadata.dailyBugs || {}, today) +
        " days";
  }
}
trackPage("bug-open");
intro();
const ready = account().catch(
  () => (notice.textContent = "Account sync unavailable. You can still play."),
);
