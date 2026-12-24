import { test, expect } from "@playwright/test";
import { build } from "esbuild";

test("admin report changes period and clears on sign-out", async ({ page }) => {
  const { outputFiles } = await build({
    entryPoints: ["src/admin.js"],
    bundle: true,
    format: "esm",
    write: false,
    define: {
      __SUPABASE_URL__: '"https://traffic-test.invalid"',
      __SUPABASE_KEY__: '"fixture"',
    },
    plugins: [
      {
        name: "fixture",
        setup(b) {
          b.onResolve({ filter: /^@supabase\/supabase-js$/ }, () => ({
            path: "admin",
            namespace: "fixture",
          }));
          b.onLoad({ filter: /.*/, namespace: "fixture" }, () => ({
            contents: `
      export function createClient(){
        return {auth:{onAuthStateChange(fn){window.authEvent=fn;fn("INITIAL_SESSION",null)}},
          rpc:async(name,{p_days})=>({data:{
            heroVisits:20,heroActions:[{action:"round",clicks:8,visits:5}],visitors:125, visits:166,views:420,mobileViews:210,returning:28,
            daily:Array.from({length:p_days},(_,i)=>({day:"2026-11-"+String(i+1).padStart(2,"0"),visitors:10+(i*13)%24,views:40})),
            pages:[{page:"dashboard",visitors:100,views:220},{page:"review",visitors:80,views:156},{page:"quiz",visitors:24,views:44}]
          }})};
      }`,
          }));
        },
      },
    ],
  });
  await page.route("**/src/admin.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: outputFiles[0].text,
    }),
  );
  await page.goto("/admin");
  await expect(page.locator("#login")).toBeVisible();
  await page.evaluate(() => window.authEvent("SIGNED_IN", { user: {} }));
  await expect(page.locator("#hero-actions")).toContainText("25.0%");
  await expect(page.locator(".metrics")).toContainText("50%");
  await expect(page.locator(".bars i")).toHaveCount(7);
  await page.screenshot({ path: "test-results/traffic.png", fullPage: true });
  await page.getByLabel("Reporting period").selectOption("30");
  await expect(page.locator(".bars i")).toHaveCount(30);
  await page.setViewportSize({ width: 360, height: 780 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
  await page.evaluate(() => window.authEvent("SIGNED_OUT", null));
  await expect(page.locator("#report")).toBeEmpty();
});
