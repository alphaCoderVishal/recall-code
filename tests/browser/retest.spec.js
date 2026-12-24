import { test, expect } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
test("homepage import opens a timed blind retest and schedules an assisted retry", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".pitch .primary")).toContainText(
    "Import solved problems",
  );
  await button(page, "Import solved problems").click();
  await page
    .locator("#solved-input")
    .fill("https://leetcode.com/problems/binary-search/");
  await button(page, "Preview matches").click();
  await expect(page.locator("#import-preview")).toContainText("1 matched");
  await button(page, "Import and start blind retest").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Binary Search");
  await expect(page.getByRole("timer")).toHaveText(/30:00|29:5\d/);
  await button(page, "Reveal hint").click();
  await button(page, "Finish round").click();
  await button(page, "Needed help").click();
  await expect(page.locator(".revision")).toContainText("1 assisted");
  await expect(page.locator(".revision")).toContainText("Review on");
  await page.clock.install();
  await page.clock.fastForward(86400000);
  await page.reload();
  await expect(page.locator(".revision")).toContainText("1 due");
  await button(page, "Start 30-minute blind retest").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Binary Search");
});
test("import only preserves schedule and offers a first retry after reload", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Import solved problems").click();
  await page.locator("#solved-input").fill("RC-171");
  await button(page, "Preview matches").click();
  await button(page, "Import only").click();
  await page.reload();
  await expect(page.locator(".revision")).toContainText("1 ready");
  await expect(page.locator(".revision")).toContainText("0 total attempts");
});
