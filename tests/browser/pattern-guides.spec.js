import { test, expect } from "@playwright/test";
test("public problem shows two explained examples, a pattern, complexity and reference code", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/problems/rc-001-target-pair");
  await expect(page.locator(".sample-reason")).toHaveCount(2);
  await expect(page.locator(".sample-reason").last()).toContainText(
    "indices 0 and 3",
  );
  await expect(page.locator(".pattern-note")).toContainText(
    "complement lookup",
  );
  await page.getByText("Reference Java solution", { exact: true }).click();
  await expect(page.locator("pre code")).toContainText("class Solution");
  await expect(page.locator("main")).toContainText("O(n)");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByText("Practice this problem →").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("complement lookup");
  await page.getByRole("button", { name: "Reveal hint", exact: true }).click();
  await expect(page.locator(".hint-steps")).toContainText("complement lookup");
  await expect(page.locator(".hint-steps")).toContainText("assisted practice");
  await page.getByRole("button", { name: "Finish round", exact: true }).click();
  await expect(page.locator(".pattern-note")).toContainText("missing partner");
});
test("Explore finds a technique beyond topic tags", async ({ page }) => {
  await page.goto("/#/catalog");
  await page.getByLabel("Search collection").fill("complement lookup");
  await expect(page.locator(".question-title")).toHaveText(
    "RC-001 Target Pair",
  );
  await page.getByRole("button", { name: "Study guide", exact: true }).click();
  await expect(page.getByRole("dialog").locator(".pattern-note")).toContainText(
    "How to recognize it",
  );
  await expect(page.locator("dialog .sample-reason").last()).toBeVisible();
});
