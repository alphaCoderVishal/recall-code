import { casesFor } from "../../src/briefs.js";
import { expect, test } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
const state = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const fits = async (page) =>
  expect(
    await page.evaluate(() =>
      [
        document.documentElement,
        ...document.querySelectorAll("dialog[open]"),
      ].every((el) => el.scrollWidth <= el.clientWidth),
    ),
  ).toBe(true);

test("resume questions stay private by default and drafts become rehearsal cards", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Behavioral").click();
  await page.screenshot({ path: "test-results/behavior.png", fullPage: true });
  await button(page, "Use my resume").click();
  await page.getByLabel("Resume text").fill("Just a name");
  await button(page, "Generate questions").click();
  await expect(page.locator("#resume-results")).toContainText(
    "specific achievement",
  );
  await page.locator("#resume-file").setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(
      "private@example.test\nBuilt <img src=x> cache that cut latency by 36%\nLed the secret dashboard project",
    ),
  });
  await expect(page.getByLabel("Resume text")).toHaveValue(/private@/);
  await button(page, "Generate questions").click();
  await expect(page.locator("#resume-results img")).toHaveCount(0);
  await button(page, "Practice this question").first().click();
  await expect(page.locator(".story-probe")).toContainText("36%");
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  await button(page, "Save draft").click();
  await expect(page.locator("#form-error")).toContainText("at least one");
  await page
    .getByLabel("Situation", { exact: true })
    .fill("The client was blocked by <script> tags.");
  await button(page, "Save draft").click();
  const saved = JSON.stringify(await state(page));
  expect(saved).not.toMatch(/private@example|secret dashboard|36%/);
  await page.reload();
  await expect(page).toHaveURL(/#\/behavior$/);
  await expect(page.locator(".story-preview")).toContainText("<script>");
  await button(page, "Edit story").click();
  await page
    .getByLabel("Task", { exact: true })
    .fill("I owned the fix for a broken template");
  await page
    .getByLabel("Action", { exact: true })
    .fill("We changed our escaping logic");
  await expect(page.locator("#coach-2")).toContainText("your contribution");
  await page
    .getByLabel("Action", { exact: true })
    .fill("I chose text nodes instead of HTML");
  await page
    .getByLabel("Result", { exact: true })
    .fill("The client confirmed the fix");
  await expect(page.locator("#story-summary")).toContainText("4/4 parts");
  await button(page, "Save story").click();
  await button(page, "Rehearse").click();
  await expect(page.locator("#notes")).toBeHidden();
  await button(page, "Start rehearsal").click();
  await button(page, "Reveal notes").click();
  await expect(page.locator("#notes")).toContainText("The client confirmed");
  await button(page, "Done").click();
  expect((await state(page)).practiceDays).toHaveLength(1);
  await button(page, "Delete").click();
  await button(page.getByRole("dialog"), "Delete").click();
  expect((await state(page)).stories).toEqual([]);
});
test("mobile resume excerpt opt-in and timed reveal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.clock.install();
  await page.goto("/");
  await button(page, "Menu").click();
  await button(page, "Behavioral").click();
  await fits(page);
  await button(page, "Use my resume").click();
  await page
    .getByLabel("Resume text")
    .fill(
      "Mentored six engineers on deployment tooling\nBuilt a second private system",
    );
  await button(page, "Generate questions").click();
  await fits(page);
  await button(page, "Practice this question").first().click();
  await page.getByRole("checkbox").check();
  for (const part of await page.getByRole("textbox").all())
    await part.fill("A concrete engineering example");
  await fits(page);
  await button(page, "Save story").click();
  const data = await state(page);
  expect(data.stories[0].cue).toBe(
    "Mentored six engineers on deployment tooling",
  );
  expect(JSON.stringify(data)).not.toContain("second private");
  await button(page, "Rehearse").click();
  await button(page, "Start rehearsal").click();
  await page.clock.fastForward(121000);
  await expect(page.locator("#notes")).toBeVisible();
  await expect(page.locator(".story-clock")).toHaveText("00:00");
});
test("company plans launch rounds, designs and stories and preserve shared progress", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Tracks").click();
  await page.getByRole("button", { name: /Amazon/ }).click();
  const active = page.locator("#active-company");
  await expect(active.getByRole("link")).toHaveAttribute("href", /atoz.amazon/);
  await page.screenshot({ path: "test-results/tracks.png", fullPage: true });
  await button(page, "Start round").first().click();
  await page.route("https://wandbox.org/api/**", (route) => {
    if (route.request().url().endsWith("list.json"))
      return route.fulfill({
        json: [{ name: "openjdk-jdk-21+35", language: "Java" }],
      });
    const stdin = route.request().postDataJSON().stdin;
    const example = casesFor("rc-066").find((c) => c.input === stdin);
    return route.fulfill({
      json: { status: "0", program_output: example?.expected ?? "custom" },
    });
  });
  const editor = page.getByLabel("Coding scratchpad");
  await editor.fill("class Main {}");
  const run = button(page, "Run on Wandbox"),
    status = page.locator("#check-status");
  await run.click();
  await expect(status).toContainText("Verified on samples");
  await editor.fill("class Main { }");
  await expect(status).toBeEmpty();
  await page.locator(".cases summary").click();
  await page.getByLabel("Input 1").fill("custom");
  await page.getByLabel("Expected output 1").fill("custom");
  await run.click();
  await expect(page.locator("#run-output")).toContainText("Case 2 · Passed");
  await expect(status).toContainText("Practice only");
  await button(page, "Restore original examples").click();
  await run.click();
  await expect(status).toContainText("Verified on samples");
  await page.reload();
  await button(page, "Finish round").click();
  await button(page, "Verified on samples").click();
  expect((await state(page)).attempts[0].outcome).toBe("verified");
  await expect(active).toContainText("✓ Done");
  await button(page, "Open design").click();
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const part of await page.locator("#design-form textarea").all())
    await part.fill("Answer");
  await expect(page.locator("#design-form [name=check]")).toHaveCount(3);
  for (const check of await page.locator("#design-form [name=check]").all())
    await check.check();
  await button(page, "Finish exercise").click();
  await expect(active.locator(".badge.easy")).toHaveCount(2);
  await button(page, "Write story").first().click();
  await expect(page.getByLabel("Interview topic")).toHaveValue("ownership");
  await page
    .getByLabel("Situation", { exact: true })
    .fill("An unowned project");
  await button(page, "Save draft").click();
  await button(page, "Resume story").click();
  await expect(page.getByRole("textbox", { name: "Situation" })).toHaveValue("An unowned project");
  for (const part of await page.getByRole("textbox").all())
    await part.fill("My specific contribution");
  await button(page, "Save story").click();
  await page.reload();
  await expect(page).toHaveURL(/#\/tracks$/);
  await button(page, "Progress").click();
  await expect(page.locator(".practice-summary")).toContainText("Amazon · 3/5");
  await button(page, "View track").click();
  await page.setViewportSize({ width: 360, height: 820 });
  for (const name of [/Atlassian/, /Monzo/, /Spotify/]) {
    await page.getByRole("button", { name }).click();
    await fits(page);
  }
  await expect(active.locator(".badge.easy")).toHaveCount(1);
  await button(page, "Rehearse").click();
  await button(page, "Cancel").click();
  await button(page, "Clear target").click();
  expect((await state(page)).company).toBeUndefined();
  expect((await state(page)).stories).toHaveLength(1);
});
