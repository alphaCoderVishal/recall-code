import { test, expect } from "@playwright/test";
const click = (page, name) =>
  page.getByRole("button", { name, exact: typeof name === "string" }).click();
const saved = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));

test("a rating starts a streak, weekly goals persist, and a rest day bridges midnight", async ({
  page,
}) => {
  await page.clock.install({ time: new Date(2026, 2, 2, 12) });
  await page.goto("/");
  await click(page, "Progress");
  const panel = page.locator(".habit");
  await panel.locator("summary").click();
  await page.getByLabel("Weekly practice goal").selectOption("5");
  await expect(panel).toContainText("0 / 5 days");
  await click(page, /Review a card/);
  for (let i = 0; i < 4; i++) {
    await click(page, "Reveal answer");
    await click(page, /3 Good/);
    if (i === 0)
      await expect(page.getByRole("status")).toContainText("Streak started");
    if (i === 1)
      await expect(page.getByRole("status")).not.toContainText(
        "Streak started",
      );
    if (i === 1 || i === 2) await page.clock.fastForward(86400000);
  }
  await expect(page.getByRole("status")).toContainText("Rest day earned");
  await page.reload();
  await expect(page).toHaveURL(/#\/review$/);
  await click(page, "Progress");
  await expect(panel).toContainText("3-day streak");
  await expect(panel).toContainText("3 / 5 days");
  await page.clock.fastForward(2 * 86400000);
  await expect(panel).toContainText("Yesterday was protected");
  await expect(panel.locator(".rest")).toHaveCount(1);
  await expect(panel.locator(".practiced")).toHaveCount(3);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "test-results/streak-desktop.png" });
  for (const width of [901, 768, 621, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width === 390)
      await page.screenshot({ path: "test-results/streak-mobile.png" });
  }
  await click(page, /Review a card/);
  await click(page, "Reveal answer");
  await click(page, /1 Again/);
  await page.reload();
  await expect(page).toHaveURL(/#\/review$/);
  await click(page, "Menu");
  await click(page, "Progress");
  await expect(panel).toContainText("4-day streak");
  expect((await saved(page)).practiceDays).toHaveLength(4);
});

test("discarded rounds and design drafts do not count, completed design does", async ({
  page,
}) => {
  await page.goto("/");
  await click(page, "Try a 5-Minute Blind Round");
  await click(page, "End early");
  await click(page, "Discard");
  expect((await saved(page)).practiceDays).toBeUndefined();
  await click(page, "Design");
  await page.locator('[data-action="design-open"]').first().click();
  await page.locator("#design-form textarea").first().fill("Test draft");
  await page.locator('[data-action="design-save"]').click();
  expect((await saved(page)).practiceDays).toBeUndefined();
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const field of await page.locator("#design-form textarea").all())
    await field.fill("Answered checkpoint");
  await click(page, "Finish exercise");
  expect((await saved(page)).practiceDays).toHaveLength(1);
  await click(page, "Progress");
  await expect(page.locator(".habit")).toContainText("1-day streak");
});

test("an older backup restores activity and offers a five-minute round with no cards due", async ({
  page,
}) => {
  await page.goto("/");
  const data = await saved(page);
  data.cards.forEach((card) => {
    card.suspended = true;
  });
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  data.history.push({
    at: yesterday.getTime(),
    cardId: data.cards[0].id,
    rating: "Good",
  });
  await click(page, "Data & backup");
  await page.locator("#import-file").setInputFiles({
    name: "progress.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(data)),
  });
  await click(page, "Replace & restore");
  await click(page, "Progress");
  await expect(page.locator(".habit")).toContainText("1-day streak");
  await click(page, /Start a 5-minute round/);
  await expect(page.getByRole("timer")).toHaveText(/05:00|04:5\d/);
  await click(page, "Finish round");
  await click(page, "Couldn’t solve");
  expect((await saved(page)).practiceDays).toHaveLength(2);
  await expect(page.locator(".habit")).toContainText("2-day streak");
});
