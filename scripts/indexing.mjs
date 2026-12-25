const siteUrl = "https://recall-code.pages.dev/";
async function get(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw Error("HTTP " + response.status + " for " + url);
  return response;
}
const xml = await (await get(siteUrl + "sitemap.xml")).text();
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
if (
  new Set(urls).size !== urls.length ||
  urls.some((u) => !u.startsWith(siteUrl)) ||
  urls.length < 269
)
  throw Error("Incomplete sitemap");
const problems = urls.filter((u) => u.includes("/problems/"));
const week = Math.floor(Date.now() / 604800000);
const sample = [
  ...urls.filter((u) => !problems.includes(u)),
  ...Array.from(
    { length: 10 },
    (_, i) => problems[(week * 10 + i) % problems.length],
  ),
];
for (const u of sample) {
  const html = await (await get(u)).text();
  if (
    !html.includes("<title>") ||
    /name="robots" content="noindex/i.test(html) ||
    ((u.includes("/topics/") || problems.includes(u)) &&
      !html.includes('rel="canonical" href="' + u + '"'))
  )
    throw Error("Invalid page " + u);
}
console.log("Sitemap URLs", urls.length, "checked pages", sample.length);
const {
  GSC_CLIENT_ID: client_id,
  GSC_CLIENT_SECRET: client_secret,
  GSC_REFRESH_TOKEN: refresh_token,
} = process.env;
if (!client_id || !client_secret || !refresh_token) {
  console.warn(
    "::warning::Search Console credentials missing. Public crawl checks only.",
  );
} else {
  const { access_token } = await (
    await get("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id,
        client_secret,
        refresh_token,
        grant_type: "refresh_token",
      }),
    })
  ).json();
  let failures = 0;
  for (const inspectionUrl of sample) {
    const { inspectionResult } = await (
      await get(
        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + access_token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ inspectionUrl, siteUrl }),
        },
      )
    ).json();
    const result = inspectionResult.indexStatusResult;
    console.log(inspectionUrl, result?.verdict, result?.coverageState);
    if (result?.verdict !== "PASS") failures++;
  }
  if (failures) throw Error(failures + " sampled pages need indexing review");
}
