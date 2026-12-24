import { test, expect } from "@playwright/test";
test("narrow progress report and local download", async ({ page }) => {
  await page.goto("/#/progress");
  const file = page.waitForEvent("download");
  await page.getByText("Download report", { exact: true }).click();
  expect((await file).suggestedFilename()).toMatch(/\.csv$/);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("resume a simulation draft after reload", async ({ page }) => {
  await page.goto("/#/coach");
  await page.evaluate(() =>
    sessionStorage.setItem(
      "recallcode.loop.v1.guest",
      JSON.stringify({
        id: "rc-066",
        stage: 1,
        outcome: "missed",
        seconds: 42,
        start: Date.now(),
        design: ["draft", "", ""],
        story: ["", "", "", ""],
      }),
    ),
  );
  await page.reload();
  const field = page.locator(".stage textarea").first();
  await expect(field).toHaveValue("draft");
  await field.fill("updated");
  await page.reload();
  await expect(field).toHaveValue("updated");
});
test("offline quiz", async ({ page, context }) => {
  await page.goto("/#/quiz");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await page.locator(".answers button").first().click();
  await expect(page.locator(".quiz-note")).toContainText("It prints");
});
