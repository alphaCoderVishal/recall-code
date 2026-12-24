import { test, expect } from "@playwright/test";
const click = (page, name) =>
  page.getByRole("button", { name, exact: true }).click();
test("three challenges explain answers without changing the learner's history", async ({
  page,
}) => {
  await page.goto("/");
  const before = await page.evaluate(() =>
    localStorage.getItem("recallcode.v1"),
  );
  await click(page, "[0, 1]");
  await expect(page.locator(".quiz-note")).toContainText("It prints [0, 0]");
  await expect(page.locator(".key-line")).toContainText("seen[x] = i");
  await click(page, "Next challenge");
  await expect(page.locator(".quiz-note")).toBeEmpty();
  await click(page, "2");
  await expect(page.locator(".quiz-note")).toContainText("Correct!");
  await click(page, "Next challenge");
  await click(page, "4");
  await expect(page.locator(".quiz-note")).toContainText("Correct!");
  await click(page, "See the solution");
  await expect(page.getByRole("dialog")).toContainText(
    "Best Time to Buy and Sell Stock",
  );
  await page.keyboard.press("Escape");
  await click(page, "Next challenge");
  await expect(page.locator(".challenge")).toContainText("spot the bug");
  expect(await page.evaluate(() => localStorage.getItem("recallcode.v1"))).toBe(
    before,
  );
});
test("topic preview opens an interactive guide and a matching filtered library", async ({
  page,
}) => {
  await page.goto("/");
  await click(page, "Graphs");
  const panel = page.locator("#topic-preview");
  const count = Number(
    (await panel.locator(".all-topic").innerText()).match(/\d+/)[0],
  );
  await panel.getByRole("button", { name: /Number of Islands/ }).click();
  await expect(
    page.getByRole("dialog").locator(".algorithm-lab"),
  ).toBeInViewport();
  await page.keyboard.press("Escape");
  await panel.locator(".all-topic").click();
  await expect(page.getByLabel("Catalog topic")).toHaveValue("Graph");
  await expect(page.locator(".catalog-summary")).toContainText(
    count + " questions",
  );
});
test("responsive navigation, keyboard dismissal, and first-visit widths", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 360, 390, 430, 768, 861, 1024, 1152, 1366, 1920]) {
    await page.setViewportSize({ width, height: 860 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      String(width),
    ).toBeLessThanOrEqual(width);
    if (width === 1366 || width === 390)
      await page.screenshot({ path: `test-results/launch-${width}.png` });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await click(page, "Menu");
  await expect(page.locator("#site-nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-toggle")).toBeFocused();
  await click(page, "Menu");
  await page.getByText("More", { exact: true }).click();
  await click(page, "History");
  await expect(page.locator("#site-nav")).not.toBeVisible();
  await page.getByRole("link", { name: "RecallCode home" }).click();
  await page.getByText("What happens when I run code?").click();
  await expect(page.locator(".info details[open]")).toContainText("Wandbox");
});
