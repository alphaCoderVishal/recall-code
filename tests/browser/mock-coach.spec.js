import { expect, test } from "@playwright/test";
import { casesFor } from "../../src/briefs.js";

const btn = (page, name) => page.getByRole("button", { name, exact: true });
const current = (page) =>
  page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("recallcode.round.guest")),
  );
async function start(page) {
  await page.goto("/");
  if (page.viewportSize().width === 360) await btn(page, "Menu").click();
  await btn(page, "Interviews").click();
  await expect(page.locator("#round-recommendation")).toContainText(
    "Easy · 20 min",
  );
  await page.locator("#round-level").selectOption("Hard");
  await expect(page.locator("#round-recommendation")).toContainText(
    "Hard · 45 min",
  );
  await page.locator("#round-length").selectOption("15");
  await expect(page.locator("#round-recommendation")).toContainText(
    "Hard · 15 min",
  );
  await btn(page, "Start mock interview").click();
  await expect(page.locator(".mock")).toContainText("bottleneck");
  expect((await current(page)).minutes).toBe(15);
  await page.locator("#language").selectOption("Python");
  await page.locator(".cm-content").fill("seen = {} # PRIVATE");
}
test("code follow-up, feedback and saved mock report use the latest submission", async ({
  page,
}) => {
  await start(page);
  const examples = casesFor((await current(page)).id);
  await page.route("https://wandbox.org/api/**", (route) => {
    const request = route.request();
    if (request.url().endsWith("list.json"))
      return route.fulfill({
        json: [{ name: "cpython-3.12.16", language: "Python" }],
      });
    const example = examples.find(
      (x) => x.input === request.postDataJSON().stdin,
    );
    return route.fulfill({
      json: { status: "0", program_output: example.expected },
    });
  });
  await page.route("**/api/judge", (route) =>
    route.fulfill({ json: { passed: 2, total: 2, state: "Accepted" } }),
  );
  await btn(page, "Submit solution").click();
  await expect(page.locator("#code-discussion")).toContainText(
    "All four checks passed",
  );
  await expect(page.locator("#code-discussion")).toContainText("repeated key");
  await page
    .locator("#code-answer")
    .fill(
      "Because PRIVATE stores seen values, [2,2] returns 2. O(n) time and O(n) space.",
    );
  await btn(page, "Check explanation").click();
  await expect(page.locator("#code-feedback")).toContainText("Both bounds");
  await page.reload();
  await expect(page.locator("#code-feedback")).toContainText("Both bounds");
  await btn(page, "Finish round").click();
  const report = page.locator(".mock-report");
  await expect(report).toContainText(
    "Both examples and two hidden cases passed",
  );
  await expect(report).toContainText("Code discussed");
  await expect(report).toContainText("2/2 bounds");
  await expect(report.locator("mark")).toContainText([
    "Because PRIVATE",
    "[2,2]",
    "returns 2",
    "O(n) time",
    "O(n) space",
  ]);
  await expect(report).toContainText("What operation accounts for that bound?");
  await expect(report).toContainText("seen = {}");
  await page
    .getByLabel("Explain an alternative approach")
    .fill("PRIVATE sorting trade-off");
  await page.reload();
  await expect(page.locator("#alternative")).toHaveValue(
    "PRIVATE sorting trade-off",
  );
  await btn(page, "Accepted on hidden cases").click();
  await btn(page, "Progress").click();
  await page.reload();
  await page.locator(".saved-report summary").click();
  await expect(report).toContainText("2/2 bounds");
  expect(
    await page.evaluate(() => localStorage.getItem("recallcode.v1")),
  ).not.toContain("PRIVATE");
});
test("mobile hints are progressive, persist on reload and exclude independent credit", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await start(page);
  await btn(page, "Discuss my code").click();
  await expect(page.locator("#code-discussion")).toContainText("repeated key");
  await page.locator(".cm-content").fill("items.sort()");
  await expect(page.locator("#code-answer")).toHaveCount(0);
  await btn(page, "Discuss my code").click();
  await expect(page.locator("#code-discussion")).toContainText("sort the data");
  await btn(page, "Reveal hint").click();
  await expect(page.locator(".hint-steps .hint")).toHaveCount(1);
  await btn(page, "Reveal pitfall").click();
  await page.reload();
  await expect(page.locator(".hint-steps .hint")).toHaveCount(2);
  await btn(page, "Reveal approach").click();
  await expect(page.locator(".hint-steps .hint")).toHaveCount(3);
  await btn(page, "Finish round").click();
  await expect(page.locator(".mock-report")).toContainText("3/3 hints used");
  await expect(btn(page, "Verified on samples")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await btn(page, "Needed help").click();
  await expect(page.locator("#round-recommendation")).toContainText(
    "Easy · 20 min",
  );
});
