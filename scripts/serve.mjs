import { judge } from "../judge/check.js";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const root = resolve(process.argv.includes("--dist") ? "dist" : ".");
const port = Number(process.env.PORT || 4173);
const types = {
  ".woff2": "font/woff2",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
};
http
  .createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      if (path === "/api/judge") {
        const result = await judge(
          new Request("http://" + req.headers.host + path, {
            method: req.method,
            headers: req.headers,
            ...(req.method === "POST" ? { body: req, duplex: "half" } : {}),
          }),
        );
        res.writeHead(result.status, Object.fromEntries(result.headers));
        res.end(await result.text());
        return;
      }
      const file = resolve(
        root,
        "." +
          (path === "/"
            ? "/index.html"
            : /^\/(?:problems|topics)\/[a-z0-9-]+$/.test(path) || ["/challenge","/problems","/admin", "/terms", "/privacy", "/contact"].includes(path)
              ? path + ".html"
              : path),
      );
      const rel = file.slice(root.length + 1).replaceAll(sep, "/");
      if (
        !file.startsWith(root + sep) ||
        !/^(daily\.css|filter\.js|sitemap\.xml|robots\.txt|(?:challenge|problems|(?:problems|topics)\/[a-z0-9-]+|index|admin|terms|privacy|contact)\.html|share\.png|favicon\.svg|sw\.js|manifest\.webmanifest|icon-(192|512)\.png|src\/[a-zA-Z0-9/_.-]+)$/.test(
          rel,
        )
      ) {
        res.writeHead(404).end();
        return;
      }
      const content = await readFile(file);
      res.writeHead(200, {
        "Content-Type": types[extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(content);
    } catch {
      if (!res.headersSent) res.writeHead(404);
      res.end("Not found");
    }
  })
  .listen(port, "127.0.0.1", () =>
    console.log(`RecallCode: http://127.0.0.1:${port}`),
  );
