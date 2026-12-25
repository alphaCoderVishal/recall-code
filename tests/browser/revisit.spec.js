import { test, expect } from "@playwright/test";
test("topic guide to blind retest to revision", async ({ page }) => {
  await page.goto("/topics/graph");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Graph");
  await page.getByText("Start a timed retest").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await page.getByRole("button", { name: "Reveal hint" }).click();
  await page.getByRole("button", { name: "Finish round" }).click();
  await page.getByRole("button", { name: "Needed help" }).click();
  await expect(page.locator(".revision")).toContainText("Review on");
});
test("daily card downloads and practice links open a timed round", async ({
  page,
}) => {
  await page.goto("/challenge");
  await page.getByText(/Start 60-second/).click();
  for (let i = 0; i < 5; i++) await page.locator("button").first().click();
  const download = page.waitForEvent("download");
  await page.getByText("Download result card").click();
  expect((await download).suggestedFilename()).toBe("recallcode.png");
  await page.getByText("Timed retest ·").click();
  await expect(page.locator(".cm-content")).toBeVisible();
});
