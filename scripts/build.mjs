import { catalogChunks } from "./catalog-chunks.mjs";
import { mkdir, copyFile, readFile, writeFile, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { build } from "esbuild";
import { buildCatalog } from "./catalog.mjs";
// Local .env is ignored by git; deployment reads Cloudflare environment variables.
try {
  for (const line of (await readFile(".env", "utf8")).split(/\r?\n/)) {
    const match = line.match(/^([A-Z_]+)=(.*)$/);
    if (match && !process.env[match[1]])
      process.env[match[1]] = match[2].trim();
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const url = process.env.SUPABASE_URL || "",
  key = process.env.SUPABASE_PUBLISHABLE_KEY || "";
if (Boolean(url) !== Boolean(key))
  throw new Error("Set both Supabase public URL and publishable key.");
if (key.startsWith("sb_secret_"))
  throw new Error("Secret Supabase keys must never enter a frontend build.");
if (key.startsWith("eyJ")) {
  const payload = JSON.parse(
    Buffer.from(key.split(".")[1], "base64url").toString(),
  );
  if (payload.role !== "anon")
    throw new Error("Only the Supabase anon or publishable key is allowed.");
}
if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url))
  throw new Error("Use the HTTPS Supabase project URL.");
if (process.env.REQUIRE_CLOUD === "1" && (!url || !key))
  throw new Error("Production deploy requires Supabase configuration.");
if (
  process.env.REMINDERS_URL &&
  !/^https:\/\/[a-z0-9.-]+\.workers\.dev$/.test(process.env.REMINDERS_URL)
)
  throw new Error("Use the HTTPS reminders Worker origin.");
await mkdir(".generated", { recursive: true });
await writeFile(".generated/reminders.js", "export const remindersOrigin = " + JSON.stringify(process.env.REMINDERS_URL || "") + ";\n");
const questions = await buildCatalog({
  allowPartial: process.env.ALLOW_PARTIAL_CATALOG === "1",
});
const output = resolve("dist");
if (dirname(output) !== process.cwd())
  throw new Error("Unsafe build output directory");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of [
  "challenge.html","daily.css","index.html",
  "admin.html",
  "terms.html",
  "privacy.html",
  "google3e94600bc5a58dc3.html",
  "contact.html",
  "share.png",
  "founding-member.html",
  "founding-member.png",
  "favicon.svg",
  "sw.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
])
  await copyFile(file, `dist/${file}`);
await mkdir("dist/src", { recursive: true });
await copyFile("src/admin.css", "dist/src/admin.css");
await copyFile("src/styles.css", "dist/src/styles.css");
await copyFile("src/prep.css", "dist/src/prep.css");
await copyFile("src/diagram.css","dist/src/diagram.css");
await copyFile("src/practice.css", "dist/src/practice.css");
await copyFile("src/launch.css", "dist/src/launch.css");
await copyFile("src/theme.js", "dist/src/theme.js");
await copyFile("src/theme.css", "dist/src/theme.css");
const inter = "node_modules/@fontsource-variable/inter";
await copyFile(
  inter + "/files/inter-latin-wght-normal.woff2",
  "dist/src/inter.woff2",
);
await copyFile(inter + "/LICENSE", "dist/src/inter-LICENSE.txt");
const { metafile } = await build({
  metafile: true,
  entryPoints: ["src/daily.js", "src/app.js", "src/contact.js", "src/admin.js", "src/traffic.js"],
  outdir: "dist/src",
  splitting: true,
  plugins: [catalogChunks(questions)],
  chunkNames: "modules/[name]-[hash]",
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  define: {
    __SUPABASE_URL__: JSON.stringify(url),
    __SUPABASE_KEY__: JSON.stringify(key),
    __AUTH_MODE__: JSON.stringify(process.env.AUTH_MODE || "github"),
    __REMINDERS_URL__: JSON.stringify(process.env.REMINDERS_URL ? "/api/reminders" : ""),
  },
});
const initial = new Set();
function include(path) {
  if (initial.has(path)) return;
  initial.add(path);
  for (const mod of metafile.outputs[path].imports) {
    if (!mod.external && mod.kind !== "dynamic-import") include(mod.path);
  }
}
include("dist/src/app.js");
import {gzipSync} from "node:zlib";
async function compressed(files){
 let total=0;for(const f of files)total+=gzipSync(await readFile(f)).length;return total;
}
console.log("Initial JS gzip bytes",await compressed(initial));
const bytes = [...initial].reduce(
  (sum, path) => sum + metafile.outputs[path].bytes,
  0,
);
if (bytes > 320000)
  throw Error("Initial JS exceeds the 320 kB budget: " + bytes);
if (Object.keys(metafile.inputs).some((path) => path.includes("judge/")))
  throw Error("Judge files must stay out of the browser build");
console.log("Initial JS: " + bytes + " bytes before compression.");
await writeFile(
  "dist/_headers",
  `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://cloudflareinsights.com https://wandbox.org https://*.supabase.co wss://*.supabase.co; worker-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'\n`,
);
console.log(
  `Built ${questions.length} catalog questions. Cloud login: ${url ? "configured" : "not configured (local mode)"}.`,
);

import { createHash } from "node:crypto";
// Walkthroughs remain available in offline reviews.
for (const [path, output] of Object.entries(metafile.outputs))
  if (output.entryPoint === "src/learning.js") include(path);
const paths = [
  "/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/favicon.svg",
  ...["theme.js","inter.woff2","styles.css","prep.css","diagram.css","practice.css","launch.css","theme.css"].map(file => "/src/" + file),
  ...Object.keys(metafile.outputs)
    .filter(file => initial.has(file) || file.includes("/question-group-"))
    .map(file => file.slice("dist".length)),
];
const digest = createHash("sha256").update(JSON.stringify(paths));
for (const path of paths)
  digest.update(await readFile(path === "/" ? "dist/index.html" : "dist" + path));
const shell = { name: "recall-shell-" + digest.digest("hex").slice(0,20), paths };
await writeFile("dist/sw.js", "self.RECALL_SHELL=" + JSON.stringify(shell) + ";\n" + await readFile("sw.js","utf8"));

console.log("Offline shell gzip bytes including initial assets",await compressed(paths.map(p=>p==="/"?"dist/index.html":"dist"+p)));
await writeFile("dist/version.json",JSON.stringify({revision:process.env.GITHUB_SHA||"local",app:createHash("sha256").update(await readFile("dist/src/app.js")).digest("hex")}));

const site="https://recall-code.pages.dev"
const escapeHTML=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")
const problemPath=q=>"/problems/"+q.id+"-"+q.slug
const frame=(path,title,description,content)=>`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHTML(title)} | RecallCode</title><meta name="description" content="${escapeHTML(description)}"><link rel="canonical" href="${site+path}"><link rel="stylesheet" href="/daily.css"><header><a href="/">RecallCode</a><a href="/challenge">60-second challenge →</a></header><main>${content}</main><script type="module" src="/src/traffic.js"></script></html>`
import {topics,breadcrumbs} from "./topics.mjs";
const groups=topics(questions);
const links=items=>items.map(q=>'<li><a href="'+problemPath(q)+'">'+escapeHTML(q.title)+'</a> · '+q.difficulty+'</li>').join("");
const rootLinks=[["RecallCode","/"],["Problems","/problems"]];
await mkdir("dist/topics");
for(const g of groups){
 const title=g.name+" interview guide";
 await writeFile("dist"+g.path+".html",frame(g.path,title,g.guide,breadcrumbs(site,[...rootLinks,[g.name,g.path]])+"<h1>"+title+"</h1><p>"+g.guide+'</p><a href="/#/practice/'+g.items[0].id+'">Start a timed retest →</a><h2>Practice problems</h2><ol>'+links(g.items)+"</ol>"))
}
await mkdir("dist/problems")
await writeFile("dist/problems.html",frame("/problems","Coding interview problems","Explore coding interview questions with examples, common mistakes and follow-up prompts.",`<h1>Coding interview problems</h1><details><summary>Topic interview guides</summary>${groups.map(g=>`<a href="${g.path}">${g.name}</a>`).join(" · ")}</details><label>Search by title or topic<input id="filter" type="search" placeholder="Try binary search"></label><ol>${questions.map(q=>`<li><a href="${problemPath(q)}">${escapeHTML(q.title)}</a> · ${escapeHTML(q.tags)}</li>`).join("")}</ol><script src="/filter.js" defer></script>`))
await writeFile("dist/filter.js",`document.querySelector("#filter").oninput=e=>document.querySelectorAll("li").forEach(li=>li.hidden=!li.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()))`)
for(const q of questions){
 if(!/^[-a-z0-9]+$/.test(q.slug))throw Error(q.slug)
 const path=problemPath(q),g=groups.find(t=>t.items.includes(q));
 const related=g.items.filter(p=>p!==q).sort((a,b)=>Number(b.difficulty===q.difficulty)-Number(a.difficulty===q.difficulty)).slice(0,3);
 await writeFile("dist"+path+".html",frame(path,q.title+" interview question",q.context,`${breadcrumbs(site,[...rootLinks,[g.name,g.path],[escapeHTML(q.title),path]])}<h1>${escapeHTML(q.title)}</h1><small>${escapeHTML(q.tags)} · ${escapeHTML(q.difficulty)}</small><p>${escapeHTML(q.context)}</p><h2>Example</h2><pre>${escapeHTML(q.examples)}</pre><p><a href="/#/practice/${q.id}">Practice this problem →</a></p><details><summary>Common mistake</summary>${escapeHTML(q.pitfall)}</details><details><summary>Solution and complexity</summary>${escapeHTML(q.solution)}<p>Time ${escapeHTML(q.timeComplexity)} · Space ${escapeHTML(q.spaceComplexity)}</p></details><h2>Interview follow-up</h2><p>${escapeHTML(q.followUp)}</p>${related.length?"<h2>Related practice</h2><ul>"+links(related)+"</ul>":""}`))
}
await writeFile("dist/sitemap.xml",`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/","/challenge","/problems",...groups.map(g=>g.path),...questions.map(problemPath)].map(p=>"<url><loc>"+site+p+"</loc></url>").join("")}</urlset>`)
await writeFile("dist/robots.txt","User-agent: *\nAllow: /\nSitemap: "+site+"/sitemap.xml\n")
