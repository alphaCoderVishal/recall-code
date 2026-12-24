import { test, expect } from "@playwright/test";

const button = (page, name) => page.getByRole("button", { name, exact: true });
async function checkTheme(page, theme) {
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await expect(button(page, "Dark mode")).toHaveAttribute(
    "aria-pressed",
    String(theme === "dark"),
  );
  await expect(page.locator("html")).toHaveCSS("color-scheme", theme);
}
test("device theme, keyboard override, reload and return to device preference", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await checkTheme(page, "dark");
  await page.screenshot({ path: "test-results/theme-landing.png" });
  const data = () => page.evaluate(() => localStorage.getItem("recallcode.v1"));
  const before = await data();
  await button(page, "Dark mode").press("Space");
  await checkTheme(page, "light");
  await page.reload();
  await checkTheme(page, "light");
  await button(page, "Data & backup").click();
  const select = page.getByRole("combobox", { name: "Theme", exact: true });
  await expect(select).toHaveValue("light");
  await select.selectOption("dark");
  await page.emulateMedia({ colorScheme: "light" });
  await checkTheme(page, "dark");
  await select.selectOption("system");
  await checkTheme(page, "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await checkTheme(page, "dark");
  expect(await data()).toBe(before);
});
test("switching theme in a running interview preserves the program, test cases and clock", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await button(page, "Try a 5-Minute Blind Round").click();
  const editor = page.getByLabel("Coding scratchpad");
  await editor.fill("class Main {}");
  await page.locator(".cases summary").click();
  await page.getByLabel("Input 1").fill("1 2 3");
  const round = () =>
    page.evaluate(() => sessionStorage.getItem("recallcode.round.guest"));
  const before = await round();
  expect(before).toContain("class Main");
  await button(page, "Dark mode").click();
  await checkTheme(page, "dark");
  await expect(editor).toHaveText("class Main {}");
  await expect(page.getByLabel("Input 1")).toHaveValue("1 2 3");
  await expect(page.locator(".cm-editor")).toHaveCSS(
    "background-color",
    "rgb(16, 32, 58)",
  );
  expect(await round()).toBe(before);
  await page.screenshot({ path: "test-results/theme-round.png" });
  await page.reload();
  await checkTheme(page, "dark");
  await button(page, "Dark mode").click();
  await expect(page.locator(".cm-editor")).toHaveCSS(
    "background-color",
    "rgb(251, 253, 252)",
  );
  await expect(editor).toHaveText("class Main {}");
});
test("dark layout fits narrow headers, dialogs, menus, and the dashboard", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await button(page, "Build my plan").click();
  await expect(page.getByRole("dialog")).toHaveCSS(
    "background-color",
    "rgb(22, 36, 40)",
  );
  await button(page, "Create plan").click();
  await expect(page.locator(".dashboard")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [
    320, 360, 375, 390, 768, 1101, 1152, 1231, 1366, 1381, 1440,
  ]) {
    await page.setViewportSize({ width, height: 860 });
    await expect(button(page, "Dark mode")).toBeInViewport();
    const dims = await page
      .locator(".app-header")
      .evaluate((el) => [
        el.scrollWidth,
        document.documentElement.scrollWidth,
        el.getBoundingClientRect().right,
      ]);
    expect(Math.max(...dims), String(width)).toBeLessThanOrEqual(width);
    if (width === 375 || width === 1366)
      await page.screenshot({ path: `test-results/theme-plan-${width}.png` });
  }
  await page.setViewportSize({ width: 360, height: 820 });
  await button(page, "Menu").click();
  await button(page, "Tracks").click();
  await page.getByRole("button", { name: /Amazon/ }).click();
  await expect(page.locator("#active-company")).toHaveCSS(
    "background-color",
    "rgb(22, 36, 40)",
  );
  await page.screenshot({ path: "test-results/theme-tracks.png" });
});
