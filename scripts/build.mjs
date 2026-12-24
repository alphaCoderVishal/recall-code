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
  "index.html",
  "admin.html",
  "terms.html",
  "privacy.html",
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
  entryPoints: ["src/app.js", "src/contact.js", "src/admin.js", "src/traffic.js"],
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
if (bytes > 400000)
  throw Error("Initial JS exceeds the 400 kB budget: " + bytes);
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
