import { expect, test } from "@playwright/test";
const btn = (page, name) => page.getByRole("button", { name, exact: true });
const open = async (page) => {
  await page.goto("/");
  await btn(page, "Try a 5-Minute Blind Round").click();
};
const state = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const fits = async (page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
const programs = {
  Java: "class Main { public static void main(String[] args){System.out.println(new java.util.Scanner(System.in).nextInt()+1);} }",
  Python: "print(int(input())+1)",
  "C++":
    "#include <iostream>\nint main(){int x;std::cin >> x;std::cout << x+1;}",
};
test("CodeMirror editor, language switch, test cases and execution", async ({
  page,
}) => {
  test.setTimeout(120000);
  const live = process.env.LIVE_RUNNER === "1";
  if (!live)
    await page.route("https://wandbox.org/api/**", (route) => {
      const request = route.request();
      if (request.url().endsWith("list.json"))
        return route.fulfill({
          json: [
            { name: "gcc-13.2.0", language: "C++" },
            { name: "openjdk-jdk-21+35", language: "Java" },
            { name: "cpython-3.12.16", language: "Python" },
          ],
        });
      expect(request.postDataJSON()).toMatchObject({
        stdin: "41",
        save: false,
      });
      return route.fulfill({ json: { status: "0", program_output: "42\n" } });
    });
  await open(page);
  await page.locator(".cm-content").waitFor();
  await page.locator(".cases summary").click();
  await page
    .locator(".test-case")
    .last()
    .getByRole("button", { name: "Remove" })
    .click();
  await page.getByLabel("Input 1").fill("41");
  await page.getByLabel("Expected output 1").fill("42");
  for (const [language, code] of Object.entries(programs)) {
    await page.getByLabel("Language", { exact: true }).selectOption(language);
    const editor = page.getByLabel("Coding scratchpad");
    await editor.fill(code);
    await expect(page.locator(".cm-content")).toContainText(
      code.split("\n")[0],
    );
    await btn(page, "Run on Wandbox").click();
    await expect(page.locator("#run-output")).toContainText("Passed", {
      timeout: live ? 50000 : 5000,
    });
  }
  await page.screenshot({ path: "test-results/workbench.png", fullPage: true });
  await page.reload();
  await expect(page.getByLabel("Language", { exact: true })).toHaveValue("C++");
  await expect(page.getByLabel("Input 1")).toHaveValue("41");
  await btn(page, "Add test case").click();
  await expect(page.getByLabel("Input 2")).toBeVisible();
  await page.setViewportSize({ width: 360, height: 820 });
  await fits(page);
});
test("mock asks follow-ups, survives reload and handles the optional AI provider", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "LanguageModel", {
      value: {
        availability: async () => "available",
        create: async () => ({
          prompt: async (message) =>
            JSON.parse(message).dialogue.length < 3
              ? "Check the invariant.\nWhat changes after the last step?"
              : "Simulated model feedback",
          destroy() {},
        }),
      },
      configurable: true,
    });
  });
  await page.goto("/");
  await btn(page, "Interviews").click();
  await btn(page, "Start mock interview").click();
  await page
    .getByLabel("Your explanation")
    .fill(
      "I track an invariant because the minimum so far is always available.",
    );
  await btn(page, "Send answer").click();
  await page.reload();
  await expect(page.locator(".mock")).toContainText("1/3 replies");
  await expect(page.locator(".mock")).toContainText("auxiliary space");
  await btn(page, "Ask device AI").click();
  await expect(page.locator(".mock")).toContainText(
    "What changes after the last step?",
  );
  await page
    .getByLabel("Your explanation")
    .fill("I use O(n) time and O(1) space.");
  await btn(page, "Send answer").click();
  await page
    .getByLabel("Your explanation")
    .fill("A boundary example is a single item.");
  await btn(page, "Get feedback").click();
  await expect(page.locator(".mock")).toContainText("3/3 replies");
  await btn(page, "Ask device AI").click();
  await expect(page.locator("#device-feedback")).toHaveText(
    "Simulated model feedback",
  );
  await page.screenshot({
    path: "test-results/interviewer.png",
    fullPage: true,
  });
  await btn(page, "Finish round").click();
  await btn(page, "Couldn’t solve").click();
  expect((await state(page)).attempts[0]).not.toHaveProperty("turns");
});
test("preview solved problem import, skip unaccepted, preserve guest cards", async ({
  page,
}) => {
  await page.goto("/");
  const original = await state(page);
  await btn(page, "Explore 250").click();
  await btn(page, "Import solved problems").click();
  await page.getByLabel("Choose a file").setInputFiles({
    name: "solves.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(
      "title,status\nTarget Pair,Accepted\nBinary Search,AC\nBinary Search,AC\nCoin Change,Wrong Answer",
    ),
  });
  await expect(page.getByLabel("Solved problems", { exact: true })).toHaveValue(
    /Target Pair/,
  );
  await btn(page, "Preview matches").click();
  await expect(page.locator("#import-preview")).toContainText("2 matched");
  expect(await state(page)).toEqual(original);
  await btn(page, "Import matched problems").click();
  await page.reload();
  const saved = await state(page);
  expect(saved.imported).toEqual(["rc-001", "rc-050"]);
  expect(saved.cards.slice(0, 6)).toEqual(original.cards);
  expect(saved.history).toEqual([]);
  expect(saved.attempts).toBeUndefined();
  await btn(page, "Explore 250").click();
  await expect(
    page.getByText("Previously solved", { exact: true }),
  ).toBeVisible();
  await btn(page, "Interviews").click();
  await page.getByLabel("Problem source").selectOption("imported");
  await page.getByLabel("Difficulty").selectOption("Hard");
  await btn(page, "Start interview").click();
  await expect(page.getByRole("status")).toContainText("No imported problems");
  await page.getByLabel("Difficulty").selectOption("Mixed");
  await btn(page, "Start mock interview").click();
  await expect(page.getByLabel("Your explanation")).toBeVisible();
  await btn(page, "Finish round").click();
  await expect(page.locator("main h1")).toHaveText(/^(Target Pair|Binary Search in Sorted Data)$/);
});
test("import from interviews starts a blind retest with local feedback when AI is absent", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "LanguageModel", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.goto("/");
  await btn(page, "Interviews").click();
  await btn(page, "Import solved problems").click();
  await page
    .locator("#solved-input")
    .fill("https://leetcode.com/problems/binary-search/");
  await btn(page, "Preview matches").click();
  await btn(page, "Import matched problems").click();
  await expect(page.getByLabel("Problem source")).toHaveValue("imported");
  await btn(page, "Start mock interview").click();
  await expect(page.locator("main")).not.toContainText("Binary Search");
  await page
    .getByLabel("Your explanation")
    .fill("I will reduce the search interval each time.");
  await btn(page, "Send answer").click();
  await expect(page.locator(".mock")).toContainText("1/3 replies");
  await expect(page.locator(".mock")).toContainText("no device AI");
  await expect(btn(page, "Ask device AI")).toHaveCount(0);
  await btn(page, "Finish round").click();
  await expect(page.locator("main h1")).toHaveText("Binary Search in Sorted Data");
});
test("both design tracks persist drafts, self-checks and completed answers", async ({
  page,
}) => {
  await page.goto("/");
  for (const title of ["Short links", "LRU cache"]) {
    await btn(page, "Design").click();
    const row = page.locator(".design-grid article").filter({ hasText: title });
    await row.getByRole("button").click();
    await btn(page, "Finish exercise").click();
    await expect(page.getByRole("status")).toContainText("all three");
    await page.locator("textarea").first().fill("Draft <notes>");
    await btn(page, "Save draft").click();
    await page.reload();
    await btn(page, "Design").click();
    await row.getByRole("button").click();
    await expect(page.locator("textarea").first()).toHaveValue("Draft <notes>");
    await page.locator("textarea").nth(1).fill("State and behavior");
    await page.locator("textarea").last().fill("Failure modes");
    await page.getByRole("checkbox").first().check();
    await btn(page, "Finish exercise").click();
    await expect(row).toContainText("1/3 self-checks");
  }
  await page.screenshot({ path: "test-results/design.png", fullPage: true });
  await page.setViewportSize({ width: 360, height: 820 });
  await fits(page);
  expect((await state(page)).designs).toHaveLength(2);
});
