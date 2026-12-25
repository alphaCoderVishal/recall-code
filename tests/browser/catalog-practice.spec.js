import { test, expect } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });

test("Explore opens the selected unsaved problem in Wandbox and preserves the filtered list", async ({
  page,
}) => {
  test.setTimeout(90000);
  if (process.env.LIVE_RUNNER !== "1") {
    await page.route("https://wandbox.org/api/**", (route) => {
      if (route.request().url().endsWith("list.json"))
        return route.fulfill({
          json: [{ name: "cpython-3.12.16", language: "Python" }],
        });
      const { stdin, save } = route.request().postDataJSON();
      expect(save).toBe(false);
      expect(["81 9 0 9 -8", "3 -3 30 0"]).toContain(stdin.trim());
      return route.fulfill({
        json: {
          status: "0",
          program_output: stdin.includes("81") ? "true" : "false",
        },
      });
    });
  }
  await page.goto("/#/catalog");
  await page.getByLabel("Search collection").fill("RC-002");
  await expect(button(page, "Add to practice")).toBeVisible();
  await button(page, "Practice now").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveText(/30:00|29:\d\d/);
  await expect(page.locator("main .interview-brief")).toContainText("81 9 0 9 -8");
  await page.getByLabel("Language", { exact: true }).selectOption("Python");
  await page
    .getByLabel("Coding scratchpad")
    .fill("a = input().split()\nprint(str(len(set(a)) != len(a)).lower())");
  await button(page, "Run on Wandbox").click();
  await expect(page.locator("#run-output")).toContainText("Case 2 · Passed", {
    timeout: 48000,
  });
  await expect(page.locator("#run-output")).toContainText("Case 1 · Passed");
  await page.reload();
  await button(page, "End early").click();
  await button(page, "Discard").click();
  await expect(page.getByLabel("Search collection")).toHaveValue("RC-002");
  await expect(button(page, "Add to practice")).toBeVisible();
});
test("Saved problems support immediate practice from the mobile study guide", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#/catalog");
  await page.getByLabel("Search collection").fill("RC-001");
  await expect(button(page, "In my practice")).toBeVisible();
  await expect(button(page, "Practice now")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await button(page, "Study guide").click();
  await button(page.getByRole("dialog"), "Practice now").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await expect(page.locator("main .interview-brief")).toContainText("17 -5 8 3");
  await button(page, "Reveal hint").click();
  await button(page, "Finish round").click();
  await button(page, "Needed help").click();
  await expect(page.getByLabel("Search collection")).toHaveValue("RC-001");
});
