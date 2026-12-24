import { test, expect } from "@playwright/test";
import { casesFor } from "../../src/briefs.js";

const button = (page, name) => page.getByRole("button", { name, exact: true });
const current = (page) =>
  page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("recallcode.round.guest")),
  );
const state = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
async function openTrack(page, accepted) {
  const samples = casesFor("rc-066");
  await page.route("https://wandbox.org/api/**", (route) => {
    const request = route.request();
    if (request.url().endsWith("list.json"))
      return route.fulfill({
        json: [{ name: "openjdk-jdk-21+35", language: "Java" }],
      });
    const sample = samples.find(
      (x) => x.input === request.postDataJSON().stdin,
    );
    return route.fulfill({
      json: { status: "0", program_output: sample?.expected ?? "custom" },
    });
  });
  await page.route("**/api/judge", (route) =>
    route.fulfill({
      json: {
        passed: accepted ? 2 : 0,
        total: 2,
        state: accepted ? "Accepted" : "Wrong answer",
      },
    }),
  );
  await page.goto("/#/tracks");
  await page.getByRole("button", { name: /Amazon/ }).click();
  await button(page, "Start round").first().click();
  await page.locator(".cm-content").fill("class Main {}");
  await button(page, "Submit solution").click();
  await expect(page.locator("#check-status")).toHaveText(
    accepted ? "Accepted" : "Wrong answer",
  );
  await expect(button(page, "Run on Wandbox")).toBeEnabled();
}
test("an unchanged draft that fails hidden tests cannot earn readiness or track credit on a public rerun", async ({
  page,
}) => {
  await openTrack(page, false);
  await button(page, "Run on Wandbox").click();
  await expect(page.locator("#run-output")).toContainText("Case 2 · Passed");
  await expect(page.locator("#check-status")).toContainText(
    "Hidden check failed",
  );
  await page.reload();
  await expect(page.locator("#check-status")).toContainText(
    "Hidden check failed",
  );
  await button(page, "Finish round").click();
  await expect(button(page, "Verified on samples")).toHaveCount(0);
  await expect(button(page, "Self-assessed solve")).toHaveCount(0);
  await button(page, "Add to mistake notebook").click();
  await expect(page.locator("dialog")).toContainText(
    "one edge case card for tomorrow",
  );
  await page
    .getByLabel("What caused the mistake?")
    .fill("Closed the interval too early");
  await page
    .getByLabel("Boundary input and expected output")
    .fill("Touching intervals merge");
  await button(page, "Save mistake").click();
  await button(page, "Couldn’t solve").click();
  await expect(page.locator(".next-step")).toContainText("0/13 complete");
  const result = (await state(page)).attempts.at(-1);
  expect(result).toMatchObject({ outcome: "missed", verdict: "hidden" });
  expect(JSON.stringify(result)).not.toContain("class Main");
  await button(page, "Progress").click();
  await expect(page.locator(".metrics")).toContainText("0 of 1 timed attempts");
  await expect(page.locator(".notebook")).toContainText("Hidden check failed");
  expect((await state(page)).cards).toHaveLength(7);
  await button(page, "Study guide").click();
  await button(page, "Add remaining cards").click();
  const cards = (await state(page)).cards.filter(
    (c) => c.questionId === "rc-066",
  );
  expect(cards.length).toBeGreaterThan(1);
  expect(cards.filter((c) => c.type === "Edge case")).toHaveLength(1);
});
test("a hidden acceptance survives custom input, an outage and reload until code changes", async ({
  page,
}) => {
  await openTrack(page, true);
  await page.locator(".cases summary").click();
  await page.getByLabel("Input 1").fill("custom");
  await page.getByLabel("Expected output 1").fill("custom");
  await button(page, "Run on Wandbox").click();
  await expect(page.locator("#run-output")).toContainText("Case 2 · Passed");
  await expect(page.locator("#check-status")).toContainText("Accepted");
  await page.route("**/api/judge", (route) =>
    route.fulfill({ status: 503, json: { error: "Unavailable" } }),
  );
  await button(page, "Submit solution").click();
  await expect(page.locator("#run-output")).toContainText("unavailable");
  await page.reload();
  await expect(page.locator("#check-status")).toContainText("Accepted");
  await page.locator(".cm-content").fill("class Revised {}");
  await expect(page.locator("#check-status")).toBeEmpty();
  await button(page, "Finish round").click();
  await expect(button(page, "Accepted on hidden cases")).toHaveCount(0);
  await expect(button(page, "Self-assessed solve")).toBeVisible();
});
test("scheduled mocks keep their interviewer, save reports and budget the next round to the second", async ({
  page,
}) => {
  const now = new Date("2027-01-11T12:00:00Z");
  await page.clock.setFixedTime(now);
  await page.goto("/");
  await button(page, "Build my plan").click();
  await page.getByLabel("Interview date").fill("2027-01-17");
  await page.getByLabel("Daily coding time").selectOption("45");
  await button(page, "Create plan").click();
  await expect(page.locator(".agenda-item").first()).toContainText(
    "Mock interview",
  );
  await button(page, "Start practice").click();
  await expect(page.locator(".mock")).toBeVisible();
  await page.reload();
  await expect(page.locator(".mock")).toBeVisible();
  expect((await current(page)).mock).toBe(true);
  await page.clock.setFixedTime(new Date(now.getTime() + 1000));
  await button(page, "Finish round").click();
  await expect(page.locator(".mock-report")).toBeVisible();
  await button(page, "Couldn’t solve").click();
  const agenda = page.locator(".agenda");
  await expect(agenda).toContainText("1 round completed");
  await expect(agenda).toContainText("44:59");
  await expect(agenda).not.toContainText("Daily goal complete");
  await expect(page.locator(".plan-progress")).toHaveAttribute("value", "1");
  expect((await state(page)).attempts[0]).toMatchObject({
    seconds: 1,
    mockReport: { verdict: "unchecked" },
  });
  await button(page, "Start practice").click();
  await expect(page.getByRole("timer")).toHaveText("44:59");
  await page.reload();
  await expect(page.getByRole("timer")).toHaveText("44:59");
});
