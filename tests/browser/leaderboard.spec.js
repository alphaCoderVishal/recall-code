import { test, expect } from "@playwright/test";

test("guest leaderboard explains scores and remains usable on mobile", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("More", { exact: true }).click();
  await page.getByRole("button", { name: "Leaderboard", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "A little practice adds up." }),
  ).toBeVisible();
  await expect(page.getByText("1 card = 1 point")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Join the practice community" }),
  ).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/leaderboard-mobile.png",
    fullPage: true,
  });
});

test("ten demo profiles expand on a narrow leaderboard", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#/leaderboard");
  const demos = page.getByRole("region", { name: "Demo rankings" });
  await expect(demos.getByText("Demo", { exact: true })).toHaveCount(10);
  const cards = demos.locator("details");
  await expect(cards).toHaveCount(10);
  for (const card of await cards.all()) {
    await card.locator("summary").click();
    await expect(card.getByRole("progressbar")).toBeVisible();
    await expect(card).toContainText("reviewed");
    await expect(card).toContainText("day streak");
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
