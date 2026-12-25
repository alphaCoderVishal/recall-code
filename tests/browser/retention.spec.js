import { expect, test } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
const saved = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const exercise = (page) => page.locator("#design-form");
async function fillAnswers(page) {
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const answer of await exercise(page).locator("[name=answer]").all())
    await answer.fill("x");
}
test("track draft keeps its return destination and distinguishes submitted from reviewed", async ({
  page,
}) => {
  await page.goto("/#/tracks");
  await page.getByRole("button", { name: /Microsoft/ }).click();
  const step = page
    .locator(".company-step")
    .filter({ hasText: "Feature flag rollout" });
  await step.getByRole("button").click();
  await fillAnswers(page);
  await page.reload();
  await expect(exercise(page).locator("[name=answer]").first()).toHaveValue(
    "x",
  );
  await button(page, "Finish exercise").click();
  await expect(page).toHaveURL(/#\/tracks$/);
  await expect(step).toContainText("Submitted");
  await expect(step).not.toContainText("✓ Done");
  await step.getByRole("button").click();
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const check of await exercise(page).locator("[name=check]").all())
    await check.check();
  await button(page, "Finish exercise").click();
  await expect(step).toContainText("Self-reviewed");
  await expect(step).toContainText("✓ Done");
});
test("direct design links return to Design and changing answers invalidates feedback", async ({
  page,
}) => {
  await page.goto("/#/design/config");
  await fillAnswers(page);
  await page.reload();
  const feedback = page.locator("#design-feedback");
  await feedback.locator("summary").click();
  await expect(feedback.locator("li")).toHaveCount(3);
  await expect(feedback).toContainText("No shared rubric terms");
  const acknowledge = feedback.getByRole("checkbox");
  await expect(acknowledge).toBeDisabled();
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const check of await exercise(page).locator("[name=check]").all())
    await check.check();
  await acknowledge.check();
  await exercise(page).locator("[name=answer]").first().fill("Cache by tenant");
  await expect(acknowledge).not.toBeChecked();
  await acknowledge.check();
  await page.reload();
  await expect(acknowledge).toBeChecked();
  await button(page, "Finish exercise").click();
  await expect(page).toHaveURL(/#\/design$/);
  await expect(page.locator(".design-grid")).toContainText(
    "Reviewed with feedback",
  );
});
test("a hint offers an existing card, editable notes and a fresh next-day retest", async ({
  page,
}) => {
  await page.goto("/#/tracks");
  await page.getByRole("button", { name: /Microsoft/ }).click();
  await page.locator('.company-step button[data-id="rc-001"]').first().click();
  await button(page, "Reveal hint").click();
  await button(page, "Finish round").click();
  await button(page, "Add to mistake notebook").click();
  await expect(page.locator("dialog")).toContainText("existing card");
  await page.getByLabel("What caused the mistake?").fill("I reused an index");
  await page
    .getByLabel("Boundary input and expected output")
    .fill("[3,3] → 0 1");
  await button(page, "Save mistake").click();
  await button(page, "Needed help").click();
  await button(page, "Progress").click();
  await page.reload();
  await button(page, "Edit mistake").click();
  await expect(page.getByLabel("What caused the mistake?")).toHaveValue(
    "I reused an index",
  );
  await page
    .getByLabel("What caused the mistake?")
    .fill("Check before inserting");
  await button(page, "Save mistake").click();
  const data = await saved(page);
  expect(data.cards).toHaveLength(6);
  expect(data.cards.filter((c) => c.mistake)).toHaveLength(1);
  await page.locator(".notebook summary").click();
  await expect(page.locator(".notebook")).toContainText(
    "Check before inserting",
  );
  await expect(button(page, "Retest")).toHaveCount(0);
  await page.clock.install();
  await page.clock.fastForward(86400000);
  await page.reload();
  await button(page, "Retest").click();
  await expect(page.locator(".cm-placeholder")).toBeVisible();
  expect(
    await page.evaluate(() =>
      JSON.parse(sessionStorage.getItem("recallcode.round.guest")),
    ),
  ).toMatchObject({ id: "rc-001", draft: "", hint: false });
});
test("target priority is editable and a later miss marks an earned track step for retry", async ({
  page,
}) => {
  await page.goto("/#/tracks");
  await page.getByRole("button", { name: /Amazon/ }).click();
  await button(page, "Interviews").click();
  await button(page, "Build my plan").click();
  await page.getByLabel("Target role").selectOption("Backend SDE");
  await page.getByLabel("Experience").selectOption("1–3 years");
  await page.getByLabel("Daily coding time").selectOption("60");
  await expect(page.locator(".plan-preview")).toContainText("Amazon");
  await button(page, "Create plan").click();
  const first = page.locator(".agenda-item button").first();
  await expect(first).toHaveAttribute("data-id", "rc-066");
  await button(page, "Edit plan").click();
  await page.getByLabel("After due reviews").selectOption("role");
  await button(page, "Save plan").click();
  await page.reload();
  await expect(first).not.toHaveAttribute("data-id", "rc-066");
  await page.evaluate(() => {
    const key = "recallcode.v1",
      data = JSON.parse(localStorage.getItem(key));
    data.attempts = ["accepted", "missed"].map((outcome, i) => ({
      id: "rc-066",
      outcome,
      minutes: 30,
      seconds: 15,
      at: Date.now() - 86400000 * (1 - i),
      hint: false,
    }));
    localStorage.setItem(key, JSON.stringify(data));
  });
  await page.reload();
  await button(page, "Tracks").click();
  const step = page.locator(".company-step").first();
  await expect(step).toContainText("✓ Done");
  await expect(step).toContainText("Retry due");
});
