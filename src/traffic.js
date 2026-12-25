const origin = typeof __SUPABASE_URL__ === "undefined" ? "" : __SUPABASE_URL__;
const key = typeof __SUPABASE_KEY__ === "undefined" ? "" : __SUPABASE_KEY__;
const storageKey = "recallcode.traffic.v1";
const preference = "recallcode.skipTraffic";
let lastPage;
const sources = {
  youtube: ["youtube.com","youtu.be"],
  instagram: ["instagram.com"],
  x: ["x.com","twitter.com","t.co"],
  reddit: ["reddit.com","redd.it"],
  upwork: ["upwork.com"],
};
function landing() {
  const tag = new URL(location.search || "/", "https://recall-code.pages.dev").searchParams.get("utm_source")?.toLowerCase();
  if (Object.hasOwn(sources,tag)) return tag;
  if (document.referrer) {
    try {
      const host = new URL(document.referrer).hostname;
      return Object.keys(sources).find(k=>sources[k].some(d=>host===d || host.endsWith("."+d)));
    } catch { return; }
  }
}
const entry = landing();
function excluded() {
  return navigator.doNotTrack === "1" || navigator.globalPrivacyControl || navigator.webdriver || localStorage.getItem(preference);
}
export async function attributeSignup(client) {
  try {
    if (excluded()) return;
    const state = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!state?.visit || Date.now() >= state.expires || Date.now()-state.at >= 1800000) return;
    await client.rpc("attribute_signup",{p_browser:state.browser,p_visit:state.visit});
  } catch { /* Analytics never block sign-in. */ }
}
function beacon() {
  if (location.hostname !== "recall-code.pages.dev" || /[?&](code|error)=|access_token=/.test(location.search+location.hash)) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.dataset.cfBeacon = JSON.stringify({token:"49d57a26ab1949b194b0a54ab3b3583f",spa:false});
  document.head.append(script);
}

export function trackPage(page) {
  if (!origin || !key) return;
  try {
    if (excluded()) return;
    const now = Date.now();
    let state = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!state || now >= state.expires)
      state = { browser: crypto.randomUUID(), expires: now + 30 * 86400000 };
    if (!state.visit || !state.source || now - state.at >= 1800000 || (!lastPage && entry && entry !== state.source)) {
      state.visit = crypto.randomUUID();
      state.source = !lastPage && entry || "direct";
    }
    else if (page === lastPage) return;
    state.at = now;
    const first = !lastPage;
    lastPage = page;
    localStorage.setItem(storageKey, JSON.stringify(state));
    void fetch(new URL("/rest/v1/rpc/record_landing", origin), {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
      body: JSON.stringify({
        p_browser: state.browser,
        p_visit: state.visit,
        p_page: page,
        p_source: state.source,
        p_mobile: innerWidth <= 760,
      }),
    }).catch(() => {});
    if (first) beacon();
  } catch {
    // Blocked storage or unavailable metrics must never interrupt practice.
  }
}

const optOut = document.querySelector("#skip-traffic");
if (optOut) {
  try {
    optOut.checked = !!localStorage.getItem(preference);
    optOut.onchange = () => {
      if (optOut.checked) {
        localStorage.setItem(preference, "1");
        localStorage.removeItem(storageKey);
      } else localStorage.removeItem(preference);
    };
  } catch {
    optOut.disabled = true;
  }
}
const page = location.pathname.replace(/^\//, "").replace(/\.html$/, "");
if (["contact", "terms", "privacy", "founding-member"].includes(page))
  trackPage(page);

// Serialize milestones so a fast retest cannot overtake its import request.
let pending=Promise.resolve();
export function trackRecall(step){
 if(!origin||!key||!["home","import","completed","independent","practice","review","daily"].includes(step))return;
 try{
 if(excluded())return;
 const state=JSON.parse(localStorage.getItem(storageKey));
 if(!state?.browser||Date.now()>=state.expires)return;
 return pending=pending.then(()=>{
 if(excluded())return;
 return fetch(new URL("/rest/v1/rpc/"+(["home","import"].includes(step)?"record_recall":"practice_event"),origin),{
 method:"POST",credentials:"omit",headers:{apikey:key,"Content-Type":"application/json"},
 keepalive:true,referrerPolicy:"no-referrer",signal:globalThis.AbortSignal?.timeout?.(8000),
 body:JSON.stringify({p_browser:state.browser,p_step:step})});
 }).catch(()=>{});
 }catch{}
}
let lastExposure;
export function trackHero(action) {
  try {
    if (!origin || !key || excluded()) return;
    const state = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!state?.visit || state.expires <= Date.now()) return;
    const exposure = state.visit + new Date().toISOString().slice(0,10);
    if (action==="shown" && lastExposure===exposure) return;
    lastExposure = exposure;
    void fetch(new URL("/rest/v1/rpc/record_hero",origin),{
      method:"POST", headers:{apikey:key,"Content-Type":"application/json"},
      credentials:"omit", referrerPolicy:"no-referrer",keepalive:true,
      body:JSON.stringify({p_visit:state.visit,p_action:action}),
    }).catch(()=>{});
  } catch { /* Optional reporting must not interrupt the round. */ }
}
if (page === "problems" || page.startsWith("problems/")||page.startsWith("topics/")) trackPage("catalog");
