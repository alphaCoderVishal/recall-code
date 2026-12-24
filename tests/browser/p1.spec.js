import { test, expect } from "@playwright/test";
import { casesFor } from "../../src/briefs.js";
const button = (page, name) => page.getByRole("button", { name, exact: true });
test("routing restores filters and design drafts, supports browser history and defers questions", async ({
  page,
}) => {
  const modules = [];
  page.on("request", (r) => {
    if (r.url().includes("/modules/")) modules.push(r.url());
  });
  await page.goto("/");
  const starterQuestions = await page.evaluate(
    () => JSON.parse(localStorage.getItem("recallcode.v1")).questions,
  );
  expect(starterQuestions.map((q) => q.catalogId)).toEqual([
    "rc-001",
    "rc-112",
  ]);
  expect(
    starterQuestions.every(
      (q) =>
        q.code?.includes("class Solution") && !q.context.includes("undefined"),
    ),
  ).toBe(true);
  await button(page, "Explore 250").click();
  await page.getByLabel("Search collection").fill("Target Pair");
  await expect(page).toHaveURL(/#\/catalog\?q=Target\+Pair/);
  await page.reload();
  await expect(page.getByLabel("Search collection")).toHaveValue("Target Pair");
  expect(
    modules.some((url) => /question-group-|editor-|import-solved-/.test(url)),
  ).toBe(false);
  await button(page, "Study guide").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(modules.filter((url) => url.includes("question-group-"))).toHaveLength(
    1,
  );
  await page.keyboard.press("Escape");
  await button(page, "Design").click();
  await page
    .locator(".design-grid article")
    .first()
    .getByRole("button")
    .click();
  await page.locator("#design-form textarea").first().fill("Queue details");
  await expect(page).toHaveURL(/#\/design\//);
  await page.reload();
  await expect(page.locator("#design-form textarea").first()).toHaveValue(
    "Queue details",
  );
  await page.goBack();
  await expect(page.locator(".design-grid")).toBeVisible();
  await page.goBack();
  await expect(page.getByLabel("Search collection")).toHaveValue("Target Pair");
  await page.goForward();
  await expect(page.locator(".design-grid")).toBeVisible();
});
test("editor controls, hidden checks, previous code and deletion across reloads", async ({
  page,
}) => {
  await page.goto("/");
  await button(page, "Try a 5-Minute Blind Round").click();
  await page.locator(".cm-content").waitFor();
  const id = await page.evaluate(
    () => JSON.parse(sessionStorage.getItem("recallcode.round.guest")).id,
  );
  const cases = casesFor(id);
  await page.route("https://wandbox.org/api/**", (route) => {
    const req = route.request();
    if (req.url().endsWith("list.json"))
      return route.fulfill({
        json: [{ name: "cpython-3.12.1", language: "Python" }],
      });
    const { stdin } = req.postDataJSON();
    return route.fulfill({
      json: {
        status: "0",
        program_output: cases.find((c) => c.input === stdin).expected,
        program_error: "RC_METRICS 1234000 5120",
      },
    });
  });
  let calls = 0;
  await page.route("**/api/judge", (route) => {
    expect(Object.keys(route.request().postDataJSON()).sort()).toEqual([
      "code",
      "id",
      "language",
    ]);
    return route.fulfill({
      json:
        ++calls === 1
          ? { state: "Wrong answer", passed: 1, total: 2 }
          : { state: "Accepted", passed: 2, total: 2 },
    });
  });
  await page.getByLabel("Language", { exact: true }).selectOption("Python");
  await button(page, "Insert starter").click();
  const editor = page.locator(".cm-content");
  await expect(editor).toContainText("def solve(");
  await button(page, "Expand editor").click();
  await page.keyboard.press("Escape");
  await expect(button(page, "Expand editor")).toBeVisible();
  await button(page, "Wrap lines").click();
  await page.getByLabel("Font size").selectOption("18");
  await expect(page.locator(".cm-editor")).toHaveCSS("font-size", "18px");
  await editor.fill("print('<trial>')");
  await editor.press("Control+Shift+Enter");
  await expect(page.locator("#check-status")).toHaveText("Wrong answer");
  await expect(page.locator("#run-output")).toContainText("1/2 hidden");
  await expect(page.locator("#run-output")).toContainText("1.234 ms");
  await expect(button(page, "Submit solution")).toBeEnabled();
  await editor.fill("print('revision')");
  await button(page, "Submit solution").click();
  await expect(page.locator("#check-status")).toHaveText("Accepted");
  await expect(button(page, "Submit solution")).toBeEnabled();
  await page.reload();
  await button(page, "Finish round").click();
  await expect(page.locator(".submission")).toHaveCount(2);
  await button(page, "Accepted on hidden cases").click();
  await button(page, "Progress").click();
  await button(page, "Submission history").click();
  await page.reload();
  await expect(page.locator(".submission")).toHaveCount(2);
  await page.locator(".submission summary").last().click();
  await expect(page.locator(".submission code").last()).toHaveText(
    "print('<trial>')",
  );
  expect(
    await page.evaluate(() => localStorage.getItem("recallcode.v1")),
  ).not.toContain("revision')");
  await button(page, "Delete submission").click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Delete", exact: true })
    .click();
  await expect(page.locator(".submission")).toHaveCount(1);
});
