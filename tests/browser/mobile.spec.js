import { test, expect } from "@playwright/test";
test.use({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true });

test("mobile practice installs and works offline without caching account or API data", async ({page, context}) => {
  await page.goto("/");
  const quick = page.getByRole("region", {name:"Mobile practice"});
  await expect(quick).toBeVisible();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    const event = new Event("beforeinstallprompt", {cancelable:true});
    event.prompt = () => { window.installRequested = true; };
    window.dispatchEvent(event);
  });
  await quick.getByText("Install app").tap();
  await expect(page.locator("#install-help")).toContainText("Add to Home Screen");
  await page.locator("#install-now").tap();
  expect(await page.evaluate(() => window.installRequested)).toBe(true);
  await page.goto("/");
  await quick.getByText("Daily reminder").tap();
  await expect(page.locator("#reminder-time")).toBeFocused();
  await page.goto("/");
  await quick.getByText("Quick quiz").tap();
  await expect(page).toHaveURL(/#\/quiz$/);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const urls = await page.evaluate(async () => {
    const cache = await caches.open((await caches.keys()).find(k => k.startsWith("recall-shell-")));
    return (await cache.keys()).map(r=>new URL(r.url).pathname);
  });
  expect(urls).toContain("/src/app.js");
  expect(urls.every(url => /^\/(src\/|icon-|favicon|manifest|$)/.test(url))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await page.locator(".answers button").first().tap();
  await expect(page.locator(".quiz-note")).toContainText("It prints");
  await page.getByText("Continue quiz").tap();
  await expect(page.locator(".quiz-note")).toBeEmpty();
  await page.getByText("Review flashcards").tap();
  await page.reload();
  await expect(page).toHaveURL(/#\/review$/);
  await page.getByText("Reveal answer",{exact:true}).tap();
  await expect(page.locator(".answer")).toBeVisible();
  await expect(page.locator(".ratings button")).toHaveCount(4);
  for (const button of await page.locator(".ratings button").all())
    expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await page.locator('[data-value="Good"]').tap();
  await expect(page.locator(".review-bottom")).toContainText("1 of 6");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
