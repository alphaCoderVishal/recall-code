import { test, expect } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
const open = async (page) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /You solved it last week/ }),
  ).toBeVisible();
};
const data = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const fits = async (page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);

test("interactive homepage and personalized plan survive reload and edits", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 970 });
  await open(page);
  await page.screenshot({ path: "test-results/landing.png", fullPage: true });
  await button(page, "[0, 0]").click();
  await expect(page.locator(".quiz-note")).toContainText("Correct");
  await button(page, "Build my plan").click();
  await page.getByLabel("Target role").selectOption("Backend SDE");
  await page.getByLabel("Experience").selectOption("1–3 years");
  await page.getByLabel("Daily coding time").selectOption("60");
  await expect(page.locator(".plan-preview li")).toHaveCount(2);
  await expect(page.locator(".plan-preview")).toContainText(
    "Hash map, Heap, Graph",
  );
  await page.screenshot({ path: "test-results/onboarding.png" });
  await button(page, "Create plan").click();
  await page.reload();
  await expect(page.getByText(/Backend SDE · 1–3 years/)).toBeVisible();
  await page.screenshot({ path: "test-results/plan.png", fullPage: true });
  await button(page, "Edit plan").click();
  await page.getByLabel("Daily coding time").selectOption("15");
  await expect(page.locator(".plan-preview li")).toHaveCount(1);
  await expect(page.locator(".plan-preview")).toContainText("15 min");
  await button(page, "Save plan").click();
  await expect(page.getByText("0 / 15 min")).toBeVisible();
  await button(page, "Start practice").click();
  await expect(page.getByRole("timer")).toHaveText(/1[45]:/);
  await page.getByLabel("Coding scratchpad").fill("return result;");
  await button(page, "Finish round").click();
  await expect(page.getByText("Reference Java solution")).toBeVisible();
  await expect(button(page, "Verified on samples")).toHaveCount(0);
  await button(page, "Self-assessed solve").click();
  await expect(page.getByText(/Daily goal complete/)).toHaveCount(0);
  await expect(page.locator(".agenda")).toContainText("1 round completed");
  await expect(button(page, "Start practice")).toBeVisible();
  await page.reload();
  await expect(page.locator(".metrics")).toContainText(
    "0 of 1 timed attempts · 1 self-assessed",
  );
  expect((await data(page)).attempts[0].outcome).toBe("solo");
  await button(page, "Progress").click();
  await expect(page.getByText("Recent rounds")).toBeVisible();
  await expect(page.locator(".report")).toContainText("Self-assessed solve");
});
test("blind round hides clues, retains a tab draft and records an assisted result", async ({
  page,
}) => {
  await open(page);
  await button(page, "Try a 5-Minute Blind Round").click();
  await expect(page.locator("main")).not.toContainText(
    /Target Pair|Hash map|complement|class Solution/i,
  );
  await page
    .getByLabel("Coding scratchpad")
    .fill("Map<Integer, Integer> seen;");
  await page.reload();
  await expect(page.getByLabel("Coding scratchpad")).toHaveText(
    "Map<Integer, Integer> seen;",
  );
  await button(page, "Reveal hint").click();
  await expect(page.getByText(/Pattern hint/)).toBeVisible();
  await button(page, "Finish round").click();
  await expect(button(page, "Verified on samples")).toHaveCount(0);
  await button(page, "Needed help").click();
  await expect(page.locator("main")).toContainText("Smart revision");
  const state = await data(page);
  expect(state.attempts[0]).toMatchObject({ outcome: "helped", hint: true });
  await expect(page.locator(".habit")).toContainText("1-day streak");
  expect(JSON.stringify(state.attempts)).not.toContain("seen");
  expect(state.history).toEqual([]);
  await page.clock.install();
  await page.clock.fastForward(86400000);
  await page.reload();
  await button(page, "Interviews").click();
  await button(page, "Retry").click();
  await expect(page.locator(".cm-placeholder")).toBeVisible();
  expect(
    await page.evaluate(
      () => JSON.parse(sessionStorage.getItem("recallcode.round.guest")).draft,
    ),
  ).toBe("");
});
test("timer expires across inactivity, draft is locked and timeout saved once", async ({
  page,
}) => {
  await page.clock.install();
  await open(page);
  await button(page, "Try a 5-Minute Blind Round").click();
  await page.getByLabel("Coding scratchpad").fill("draft");
  await page.clock.fastForward(301000);
  await expect(page.locator("#draft")).toHaveAttribute("readonly", "");
  await page.reload();
  await button(page, "Save timeout").click();
  const state = await data(page);
  expect(state.attempts).toHaveLength(1);
  expect(state.attempts[0]).toMatchObject({ seconds: 300, outcome: "timeout" });
});
test("mobile interview setup, discard and flashcards without spoilers", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await open(page);
  await fits(page);
  await page.screenshot({
    path: "test-results/landing-mobile.png",
    fullPage: true,
  });
  await button(page, "Menu").click();
  await button(page, "Interviews").click();
  await page.getByLabel("Difficulty").selectOption("Hard");
  await fits(page);
  await button(page, "Start interview").click();
  await expect(page.locator("main")).toContainText("Hard");
  await fits(page);
  await page.screenshot({
    path: "test-results/round-mobile.png",
    fullPage: true,
  });
  await button(page, "End early").click();
  await button(page, "Discard").click();
  expect((await data(page)).attempts).toBeUndefined();
  await button(page, "Menu").click();
  await page.getByRole("button", { name: /Daily review/ }).click();
  await expect(page.locator("aside")).not.toContainText(
    /hash map|solution|full code/i,
  );
  await button(page, "Reveal answer").click();
  await expect(button(page, "Full code")).toBeVisible();
});
