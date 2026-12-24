import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const state = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const button = (page, name) => page.getByRole("button", { name, exact: true });
async function drag(page, target, dx, dy) {
  const box = await target.boundingBox();
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, { steps: 5 });
  await page.mouse.up();
}

test("draw, connect, edit and export a design with answers and notes", async ({
  page,
}) => {
  const click = (name) => button(page, name).click();
  const editor = page.locator(".drawing-dialog");
  const answers = page.locator("#design-form textarea");
  const client = editor.locator('[data-node="1"]');
  const explanation = "GET /key → check cache & verify expiry.";
  await page.goto("/#/design/links");
  await answers.first().fill("Keep the answer with my diagram.");
  await click("Draw diagram");
  await click("Add Client");
  await editor.getByLabel("Component label").fill("Mobile client");
  await editor.getByLabel("Component notes").fill("Retry <once> & stop.");
  await click("Color violet");
  await drag(page, client, 10, 100);
  await drag(page, editor.locator("[data-resize]"), 20, 10);
  await click("Add Service");
  await client.click();
  await click("Connect");
  await editor.locator('[data-node="2"]').click();
  await editor.getByLabel("Connection label").fill("GET /key");
  await editor.getByLabel("Connection notes").fill("Use HTTPS.");
  await editor.getByLabel("Diagram explanation").fill(explanation);
  await click("Reverse direction");
  await click("Undo");
  await client.click();
  await click("Delete selected");
  await expect(editor.locator("[data-edge]")).toHaveCount(0);
  await click("Undo");
  await click("Redo");
  await click("Undo");
  await expect(editor.locator("[data-edge]")).toHaveCount(1);
  await page.reload();
  await expect(page.locator("#diagram-preview")).toContainText(
    "Retry <once> & stop.",
  );
  await expect(answers.first()).toHaveValue("Keep the answer with my diagram.");
  expect((await state(page)).designs ?? []).toHaveLength(0);
  await click("Edit diagram");
  await expect(editor.getByLabel("Diagram explanation")).toHaveValue(
    explanation,
  );
  const download = page.waitForEvent("download");
  await click("Download SVG");
  const file = await readFile(await (await download).path(), "utf8");
  const content = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, "image/svg+xml");
    return doc.querySelector("parsererror,script,once")
      ? null
      : doc.documentElement.textContent;
  }, file);
  expect(content).toContain(explanation);
  expect(content).toContain("Retry <once> & stop.");
  expect(content).toContain("Use HTTPS.");
  await click("Save diagram");
  const saved = await state(page);
  expect(saved.practiceDays ?? []).toHaveLength(0);
  expect(saved.designs[0]).toMatchObject({
    complete: false,
    answers: ["Keep the answer with my diagram.", "", ""],
    diagram: {
      explanation,
      nodes: [
        {
          color: "violet",
          x: 50,
          y: 160,
          w: 180,
          h: 100,
          label: "Mobile client",
        },
        { kind: "service" },
      ],
      edges: [{ from: 1, to: 2, label: "GET /key", note: "Use HTTPS." }],
    },
  });
  await page.reload();
  await expect(page.locator("#diagram-preview")).toContainText(explanation);
  await answers.nth(1).fill("Read from cache");
  await answers.nth(2).fill("Fail over");
  await click("Finish exercise");
  await page.goto("/#/design/links");
  await click("Edit diagram");
  await editor.getByLabel("Diagram explanation").fill("Updated explanation.");
  await click("Save diagram");
  expect((await state(page)).designs[0]).toMatchObject({
    complete: true,
    diagram: { explanation: "Updated explanation." },
  });
});

test("the example fits a narrow dark screen and can be edited after closing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/#/design/links");
  await button(page, "Draw diagram").click();
  await button(page, "Use example").click();
  const editor = page.locator(".drawing-dialog");
  await expect(editor.locator("[data-node]")).toHaveCount(3);
  expect(await editor.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(
    true,
  );
  await editor.locator('[data-node="2"]').click();
  await editor.getByLabel("Component label").fill("Redirect service");
  await button(page, "Close editor").click();
  await expect(page.locator("#diagram-preview")).toContainText(
    "Redirect service",
  );
  await button(page, "Save draft").click();
  await page.reload();
  await button(page, "Edit diagram").click();
  await expect(editor.locator('[data-node="2"]')).toContainText(
    "Redirect service",
  );
});

test("low-level diagrams support dropping components and keyboard edits independently", async ({
  page,
}) => {
  const click = (name) => button(page, name).click();
  const editor = page.locator(".drawing-dialog");
  await page.goto("/#/design/parking");
  await click("Draw diagram");
  await click("Use example");
  await expect(editor.locator('[data-node="2"]')).toContainText("Controller");
  await button(page, "Add Note").dragTo(editor.locator(".dg-scroll"), {
    targetPosition: { x: 170, y: 360 },
  });
  const note = editor.locator('[data-node="4"]');
  await expect(note).toBeVisible();
  await note.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowRight");
  await editor.getByLabel("Component label").fill("Reserve a spot");
  await editor.locator('[data-edge-label="1"]').click();
  await expect(editor.getByLabel("Connection label")).toHaveValue("Request");
  await click("Save diagram");
  await page.goto("/#/design/links");
  await expect(button(page, "Draw diagram")).toBeVisible();
  await page.goto("/#/design/parking");
  await expect(page.locator("#diagram-preview")).toContainText(
    "Reserve a spot",
  );
});
