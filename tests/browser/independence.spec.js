import { test, expect } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });

test("policy links, contact and independence statement are accessible on small screens", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  for (const [name, route] of [
    ["Terms of Service", "/terms"],
    ["Privacy Policy", "/privacy"],
  ]) {
    const link = page.getByRole("link", { name });
    await expect(link).toHaveAttribute("href", route);
    await page.goto(route);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#101c1f",
    );
    expect(errors).toEqual([]);
    await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.getByRole("link", {name:"Contact RecallCode"})).toHaveAttribute("href", /^\/contact\?topic=(Privacy|Copyright)$/);
    if (route === "/terms")
      await expect(page.getByText(/no affiliation/)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
    await page.getByRole("link", { name: "Back to RecallCode" }).click();
  }
});

test("the native curriculum and multi-platform import work without contacting coding sites", async ({
  page,
}) => {
  const calls = [];
  page.on("request", (r) => {
    if (/leetcode|cses\.fi|hackerrank/i.test(r.url())) calls.push(r.url());
  });
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText(/leetcode/i);
  await button(page, "Explore 250").click();
  await page.getByLabel("Search collection").fill("RC-001");
  await expect(page.locator(".catalog-summary")).toContainText(
    "1 question · Page",
  );
  await expect(page.locator(".question-title")).toHaveText(
    "RC-001 Target Pair",
  );
  await button(page, "Study guide").click();
  await expect(page.getByRole("dialog")).toContainText(
    "Optional practice resources",
  );
  await expect(page.locator("a[href*='leetcode']")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await button(page, "Import solved problems").click();
  await page
    .getByLabel("Solved problems", { exact: true })
    .fill(
      "RC-001\nhttps://cses.fi/problemset/task/1634/\nhttps://www.hackerrank.com/challenges/balanced-brackets/problem",
    );
  await button(page, "Preview matches").click();
  await expect(page.locator("#import-preview")).toContainText("3 matched");
  await button(page, "Import matched problems").click();
  await button(page, "Interviews").click();
  await expect(page.getByLabel("Problem source")).toContainText(
    "Previous problem revision (3)",
  );
  expect(calls).toEqual([]);
  await page.screenshot({ path: "test-results/independent-import.png" });
});

test("a returning guest keeps the old schedule, notes and streak on the first save", async ({
  page,
}) => {
  await page.clock.install({ time: new Date(2026, 11, 24, 12) });
  await page.goto("/");
  await page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem("recallcode.v1"));
    data.questions.forEach((q) => delete q.catalogId);
    Object.assign(data.questions[0], {
      title: "Two Sum",
      url: "https://leetcode.com/problems/two-sum/",
      notes: "My personal notes",
    });
    data.leetcode = ["lc-1"];
    data.practiceDays = ["2026-12-21", "2026-12-22", "2026-12-23"];
    data.weeklyGoal = 5;
    data.attempts = [
      {
        id: "lc-1",
        at: Date.now() - 86400000,
        minutes: 5,
        seconds: 90,
        outcome: "solo",
        hint: false,
      },
    ];
    Object.assign(data.cards[0], {
      reviews: 2,
      interval: 7,
      due: Date.now() + 86400000,
    });
    data.history = [
      { cardId: data.cards[0].id, rating: "Good", at: Date.now() - 86400000 },
    ];
    localStorage.setItem("recallcode.v1", JSON.stringify(data));
  });
  await page.reload();
  await expect(page.locator(".habit")).toContainText("3-day streak");
  await expect(page.locator(".habit")).toContainText("3 / 5 days");
  await page.getByRole("button", { name: /Review a card/ }).click();
  await button(page, "Reveal answer").click();
  await page.getByRole("button", { name: /3 Good/ }).click();
  await page.reload();
  await expect(page).toHaveURL(/#\/review$/);
  await button(page, "Progress").click();
  await expect(page.locator(".habit")).toContainText("4-day streak");
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("recallcode.v1")),
  );
  expect(state.imported).toEqual(["rc-001"]);
  expect(state.attempts[0].id).toBe("rc-001");
  expect(state.questions[0]).toMatchObject({
    title: "Target Pair",
    notes: "My personal notes",
    url: "",
  });
  expect(state.cards[0]).toMatchObject({ reviews: 2, interval: 7 });
  expect(state.history).toHaveLength(2);
});
