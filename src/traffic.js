const origin = typeof __SUPABASE_URL__ === "undefined" ? "" : __SUPABASE_URL__;
const key = typeof __SUPABASE_KEY__ === "undefined" ? "" : __SUPABASE_KEY__;
const storageKey = "recallcode.traffic.v1";
const preference = "recallcode.skipTraffic";
let lastPage;

export function trackPage(page) {
  if (
    !origin ||
    !key ||
    navigator.doNotTrack === "1" ||
    navigator.globalPrivacyControl ||
    navigator.webdriver
  )
    return;
  try {
    if (localStorage.getItem(preference)) return;
    const now = Date.now();
    let state = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!state || now >= state.expires)
      state = { browser: crypto.randomUUID(), expires: now + 30 * 86400000 };
    if (!state.visit || now - state.at >= 1800000)
      state.visit = crypto.randomUUID();
    else if (page === lastPage) return;
    state.at = now;
    lastPage = page;
    localStorage.setItem(storageKey, JSON.stringify(state));
    void fetch(new URL("/rest/v1/rpc/record_view", origin), {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
      body: JSON.stringify({
        p_browser: state.browser,
        p_visit: state.visit,
        p_page: page,
        p_mobile: innerWidth <= 760,
      }),
    }).catch(() => {});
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
