import { createClient } from "@supabase/supabase-js";
const report = document.querySelector("#report");
const status = document.querySelector("[role=status]");
const controls = document.querySelector("#controls");
const login = document.querySelector("#login");
const period = controls.querySelector("select");
const format = (n) => Number(n).toLocaleString();
const labels = {
  "bug-open":"Challenge opened","bug-start":"Challenge started","bug-finish":"Challenge completed","bug-timeout":"Time expired","bug-share":"Share tapped",
  dashboard: "Home",
  round: "Interview round",
  review: "Flashcards",
  behavior: "Behavioral",
  studio: "Card studio",
  tracks: "Company tracks",
  "founding-member": "Founding member",
};
function draw(data) {
  const cards = [
    ["Unique browsers", format(data.visitors)],
    ["Visits", format(data.visits)],
    ["Page views", format(data.views)],
    ["Returning browsers", format(data.returning)],
    [
      "Mobile views",
      data.views
        ? Math.round((100 * data.mobileViews) / data.views) + "%"
        : "—",
    ],
  ];
  const peak = Math.max(1, ...data.daily.map((d) => d.visitors));
  report.innerHTML = `<div class="metrics">${cards.map(([name, value]) => `<article>${name}<strong>${value}</strong></article>`).join("")}</div>
    <section style="overflow:auto;margin-bottom:20px"><h2>Homepage actions</h2>
    <p id="hero-total"></p>
    <table><thead><tr><th>Button</th><th>Clicks</th><th>Visits with click</th><th>Click rate</th></tr></thead><tbody id="hero-actions"></tbody></table>
    <p class="muted">Click rate is the share of visits to the homepage introduction that clicked each button at least once. Clicks include repeat taps. Signups and completed rounds are separate outcomes.</p></section>
    <section style="overflow:auto"><h2>Acquisition by platform</h2>
    <table><thead><tr><th>Source</th><th>Browsers</th><th>Visits</th><th>Signups</th><th>Share</th></tr></thead><tbody id="sources"></tbody></table>
    <p class="muted">Signups count confirmed accounts created in this UTC period. A tagged or recognized referral starts a new visit when the platform changes. Signups are credited to the active visit. Unmatched signups and older traffic appear under Unknown.</p></section>
    <div class="breakdown"><section><h2>Daily browsers</h2>
    <div class="bars">${data.daily.map((d) => `<div><span>${format(d.visitors)}</span><i style="height:${(100 * d.visitors) / peak}%"></i></div>`).join("")}</div>
    <div class="range"></div>
    <details><summary>Daily totals</summary><table><thead><tr><th>Date</th><th>Browsers</th><th>Views</th></tr></thead><tbody id="days"></tbody></table></details>
    </section><section><h2>Top pages</h2><table><thead><tr><th>Page</th><th>Browsers</th><th>Views</th></tr></thead><tbody id="pages"></tbody></table></section></div>
    <p class="muted">One person can use multiple browsers. A new visit starts after 30 minutes without a page view. Returning browsers have at least two visits in the selected period. Mobile counts views up to 760 pixels wide.</p>`;
  const f=data.recall;
  if(f){
    const rate=(a,b)=>b?Math.round(a*100/b)+"% ("+format(a)+"/"+format(b)+")":"Awaiting data";
    report.insertAdjacentHTML("afterbegin",`<section><h2>Browsers with any independent success · ${rate(f.solved,f.completed)}</h2><p>${format(f.home)} first homepage visits → ${format(f.imports)} imported → ${format(f.completed)} finished an imported retest → ${format(f.solved)} verified without hints</p><p>Site activity within seven days · ${rate(f.returned,f.eligible)}</p><p class="muted">Distinct browsers first seen on Home in this UTC period. An independent solve requires a sample or hidden-test pass without help. Returns count practice site visits on days 1–7 after the first completed retest, once all seven days have elapsed.</p></section>`);
  }
  const p=data.practice;
 if(p){
 const pct=(a,b)=>b?Math.round(100*a/b)+"% ("+format(a)+"/"+format(b)+")":"Awaiting data";
 report.insertAdjacentHTML("afterbegin",'<section><h2>Imported retest accuracy · '+pct(p.passes,p.attempts)+'</h2><p>Verified without hints across all completed rounds launched from imported practice in this period.</p><p>Seven-day practice return · '+pct(p.returned,p.eligible)+'</p><small>Browsers with their first recorded imported retest in this period and a complete seven-day window. A saved coding attempt, card review or completed daily challenge counts on days 1–7 UTC.</small></section>');
 }
  function row(id, values) {
    const tr = report.querySelector(id).insertRow();
    for (const value of values) tr.insertCell().textContent = value;
  }
  report.querySelector("#hero-total").textContent = data.heroVisits == null ? "Tracking unavailable" : format(data.heroVisits)+" visits saw the introduction";
  if (data.heroVisits != null) {
    for (const [action,label] of Object.entries({round:"Blind round",import:"Import solved problems",demo:"Start demo",signup:"Sign up free"})) {
      const item=data.heroActions.find(a=>a.action===action) || {clicks:0,visits:0};
      row("#hero-actions",[label,format(item.clicks),format(item.visits),data.heroVisits ? (100*item.visits/data.heroVisits).toFixed(1)+"%" : "—"]);
    }
  }
  const names = {youtube:"YouTube",instagram:"Instagram",x:"X",reddit:"Reddit",upwork:"Upwork",direct:"Direct / other",unknown:"Unknown"};
  for (const s of data.sources || []) {
    row("#sources",[names[s.source], format(s.browsers), format(s.visits),format(s.signups),""]);
    if (["direct","unknown"].includes(s.source)) continue;
    const link=document.createElement("a");
    link.href="https://recall-code.pages.dev/challenge?utm_source="+s.source;
    link.textContent="Link";
    link.title="Copy link address for "+names[s.source];
    report.querySelector("#sources").rows[data.sources.indexOf(s)].cells[4].append(link);
  }
  for (const d of data.daily)
    row("#days", [d.day, format(d.visitors), format(d.views)]);
  for (const p of data.pages)
    row("#pages", [
      labels[p.page] || p.page,
      format(p.visitors),
      format(p.views),
    ]);
  for (const d of [data.daily[0], data.daily.at(-1)])
    report
      .querySelector(".range")
      .append(
        Object.assign(document.createElement("span"), { textContent: d.day }),
      );
}
let ticket = 0;
function clear(message) {
  ticket++;
  report.replaceChildren();
  controls.hidden = true;
  login.hidden = true;
  status.textContent = message;
}
if (__SUPABASE_URL__ && __SUPABASE_KEY__) {
  const client = createClient(__SUPABASE_URL__, __SUPABASE_KEY__, {
    auth: { detectSessionInUrl: false },
  });
  async function load() {
    const id = ++ticket;
    status.textContent = "Loading traffic…";
    report.replaceChildren();
    try {
      const { data, error } = await client.rpc("traffic_report", {
        p_days: Number(period.value),
      });
      if (id !== ticket) return;
      if (error?.code === "42501")
        return clear("This account does not have admin access.");
      if (error || !data) throw Error();
      controls.hidden = false;
      draw(data);
      status.textContent = data.views
        ? "Updated at " + new Date().toISOString().slice(11, 16) + " UTC"
        : "No views recorded for this period.";
    } catch {
      if (id === ticket) clear("Traffic unavailable. Reload to retry.");
    }
  }
  period.onchange = load;
  controls.querySelector("button").onclick = load;
  client.auth.onAuthStateChange((event, session) => {
    clear("Checking admin access…");
    if (!session) {
      status.textContent =
        "Sign in with an admin account, then return to this page.";
      login.hidden = false;
    } else {
      const current = ticket;
      setTimeout(() => {
        if (current === ticket) void load();
      }, 0);
    }
  });
  window.addEventListener("pagehide", () => clear(""));
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
} else clear("Traffic reporting is not configured in this build.");
