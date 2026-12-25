import { setTimeout as wait } from "node:timers/promises";
import { createHash } from "node:crypto";
const base = "https://recall-code.pages.dev";
const sha = process.env.GITHUB_SHA;
if (!sha) throw Error("Missing expected revision");
async function get(path) {
  const res = await fetch(base + path + "?revision=" + sha, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error(path + " " + res.status);
  return Buffer.from(await res.arrayBuffer());
}
for (let n = 0; ; n++) {
  try {
    const marker = JSON.parse(await get("/version.json"));
    if (marker.revision !== sha)
      throw Error("Unexpected revision " + marker.revision);
    if (!String(await get("/")).includes("/src/app.js"))
      throw Error("Missing entry point");
    if (
      createHash("sha256")
        .update(await get("/src/app.js"))
        .digest("hex") !== marker.app
    )
      throw Error("Entry mismatch");
    if(!String(await get("/sitemap.xml")).includes("/topics/graph</loc>")||!String(await get("/topics/graph")).includes("BreadcrumbList")||!String(await get("/challenge")).includes("game"))throw Error("Missing practice pages");
    console.log("Production verified", sha);
    break;
  } catch (e) {
    if (n >= 23) throw e;
    console.log(e.message);
    await wait(5000);
  }
}
