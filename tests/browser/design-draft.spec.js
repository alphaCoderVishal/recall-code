import { expect, test } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
async function openDesign(page) {
  await button(page, "Design").click();
  await page
    .locator(".design-grid article")
    .first()
    .getByRole("button")
    .click();
}
test("design autosave survives another tab and a reload without awarding practice", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await openDesign(page);
  const notes = page.locator("#design-form textarea").first();
  const check = page.getByRole("checkbox").first();
  await notes.fill("Keep <draft> & checks");
  await check.check();
  await expect(page.locator("#design-autosave")).toContainText("Autosaved");
  const other = await context.newPage();
  await other.goto("/");
  await button(other, "Tracks").click();
  await other.getByRole("button", { name: /Amazon/ }).click();
  await expect(page.getByText("Updated from another tab.")).toBeVisible();
  await expect(notes).toHaveValue("Keep <draft> & checks");
  await expect(check).toBeChecked();
  await page.reload();
  await openDesign(page);
  await expect(notes).toHaveValue("Keep <draft> & checks");
  await expect(check).toBeChecked();
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("recallcode.v1")),
  );
  expect(state.designs ?? []).toHaveLength(0);
  expect(state.practiceDays ?? []).toHaveLength(0);
  await openDesign(other);
  await expect(other.locator("#design-form textarea").first()).toHaveValue("");
  await other.locator("#design-form textarea").first().fill("Newer answer");
  await button(other, "Save draft").click();
  await expect(page.getByText("Updated from another tab.")).toBeVisible();
  await button(page, "Save draft").click();
  await expect(page.getByRole("dialog")).toContainText(
    "Exercise changed elsewhere",
  );
  await button(page, "Replace answers").click();
  await page.reload();
  await openDesign(page);
  await expect(notes).toHaveValue("Keep <draft> & checks");
  await expect(page.locator("#design-autosave")).not.toContainText("Restored");
});
