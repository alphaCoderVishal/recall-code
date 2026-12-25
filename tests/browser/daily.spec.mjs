import { test, expect } from "@playwright/test";
test("Mobile guest completes daily challenge and opens a friend link", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await context.addInitScript(()=>Object.defineProperty(navigator,"share",{value:async ({url})=>window.sharedLink=url}));
  await page.goto("/challenge?utm_source=instagram");
  await page.getByText(/Start 60-second/).click();
  for (let i = 0; i < 5; i++) await page.locator("button").first().click();
  await expect(page.getByText(/1 day streak/)).toBeVisible();
  await page.getByText("Challenge a friend").click();
  const url = await page.evaluate(() => window.sharedLink);
  expect(url).toContain("beat=");
  expect(url).not.toContain("utm_source");
  await page.goto(url);
  await expect(page.getByText(/A friend scored/)).toBeVisible();
  await page.goto("/problems");
  await page.locator("input").fill("Target Pair");
  await page.getByText("Target Pair", { exact: true }).first().click();
  await expect(page.getByRole("heading", { name: "Example" })).toBeVisible();
});
