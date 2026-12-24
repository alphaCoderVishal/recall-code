import { test, expect } from "@playwright/test";
const button = (p, name) => p.getByRole("button", { name, exact: true });
test("blind question explains the task and keeps the public examples independent of the editor", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Try a 5-Minute Blind Round").click();
  const brief = page.locator(".interview-brief");
  await expect(brief).toContainText("sell it on a later day");
  await expect(brief).toContainText("Expected output");
  await expect(brief).toContainText("Constraints");
  await expect(brief).toContainText("Buying at 4 and selling at 12");
  await expect(brief).not.toContainText(
    /Best Single Trade|greedy|dynamic programming/i,
  );
  await page.screenshot({
    path: "test-results/brief-round.png",
    fullPage: true,
  });
  await brief.locator("summary").click();
  await page.locator(".cases summary").click();
  for (const i of [0, 1]) {
    const sample = brief.locator(".sample-io").nth(i).locator("samp");
    await expect(sample.nth(0)).toHaveText(
      await page.getByLabel("Input " + (i + 1)).inputValue(),
    );
    await expect(sample.nth(1)).toHaveText(
      await page.locator("textarea[data-field=expected]").nth(i).inputValue(),
    );
  }
  await page.getByLabel("Input 1").fill("custom");
  await expect(brief).not.toContainText("custom");
  await page.setViewportSize({ width: 360, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("study guide explains prerequisite direction and examples on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 820 });
  await page.goto("/");
  await button(page, "Menu").click();
  await button(page, "Explore 250").click();
  await page.getByLabel("Search collection").fill("Prerequisite Feasibility");
  await button(page, "Study guide").first().click();
  const brief = page.getByRole("dialog").locator(".interview-brief");
  await expect(brief).toContainText("requires b to finish before a");
  await expect(brief).toContainText("None can be the first to finish");
  await expect(brief.locator("samp").first()).toHaveText(
    "5\n[[2,1],[3,2],[1,3],[4,0]]",
    {
      useInnerText: true,
    },
  );
  await expect(page.getByText("Reveal approach & reasoning")).toBeVisible();
  expect(
    await page
      .getByRole("dialog")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  await page.screenshot({ path: "test-results/brief-mobile.png" });
});
