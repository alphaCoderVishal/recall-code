import { test, expect } from "@playwright/test";

const button = (page, name) => page.getByRole("button", { name, exact: true });
const field = (page, key) =>
  page.locator('#design-lab [data-field="' + key + '"]');
const open = (page, label) =>
  page.locator("#design-lab summary").filter({ hasText: label }).click();
const state = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("recallcode.v1")));
const fits = async (page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);

test("capacity, API, database and trade-off drills persist independently of rubric checks", async ({
  page,
}) => {
  await page.goto("/#/design/links");
  const lab = page.locator("#design-lab");
  await open(page, "Estimate traffic");
  await field(page, "rps").fill("57870");
  await field(page, "gb").fill("450");
  await button(page, "Check estimates").click();
  await expect(lab.getByText(/Within 5%/)).toHaveCount(2);
  await field(page, "surge").selectOption("double");
  await field(page, "copies").selectOption("one");
  await expect(lab.getByText(/Within 5%/)).toHaveCount(0);
  await button(page, "Check estimates").click();
  await expect(lab).toContainText("Too low");
  await expect(lab).toContainText("Too high");
  await open(page, "Design the API");
  await field(page, "endpoint").fill("POST /links");
  await field(page, "response").fill("201 created, 409 conflict");
  await field(page, "payload").fill("url, expiresAt, replay by request ID");
  await field(page, "key").fill("code");
  await field(page, "index").fill("owner, request ID");
  await button(page, "Compare contract").click();
  await expect(lab).toContainText("method matches");
  await expect(lab).toContainText("unique key");
  await open(page, "Defend");
  await field(page, "choice").selectOption("0");
  await field(page, "reason").fill("Faster reads but redirects can be stale.");
  await button(page, "Challenge my decision").click();
  await expect(lab).toContainText("revoked link");
  await expect(lab).toContainText("concrete limit");
  await field(page, "signal").fill("stale for over 30s");
  await expect(page.locator("#design-score")).toContainText(
    "0/3 answered · 0/3 criteria met",
  );
  await page.reload();
  await expect(field(page, "reason")).toHaveValue(/Faster reads/);
  await expect(field(page, "copies")).toHaveValue("one");
  await button(page, "Save draft").click();
  await expect(page.getByText("Draft saved.", { exact: true })).toBeVisible();
  const data = await state(page);
  expect(data.designs[0].lab).toMatchObject({
    endpoint: "POST /links",
    rps: "57870",
    signal: "stale for over 30s",
  });
  expect(data.designs[0].complete).toBe(false);
  expect(data.designs[0].checks).toEqual([false, false, false]);
  await page.reload();
  await expect(field(page, "key")).toHaveValue("code");
});
test("new dispatch scenario checks the current diagram in dark mode on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/#/design/dispatch");
  await open(page, "Trace the architecture");
  await button(page, "Check diagram flow").click();
  await expect(page.locator("#design-lab")).toContainText(
    "Draw a request path",
  );
  await button(page, "Draw diagram").click();
  await button(page, "Use example").click();
  await expect(page.locator(".drawing-dialog")).toContainText("Assignment API");
  await button(page, "Close editor").click();
  await expect(page.locator("#design-lab")).not.toContainText(
    "Draw a request path",
  );
  await button(page, "Check diagram flow").click();
  await expect(page.locator("#design-lab")).toContainText(
    "All components are reachable",
  );
  await open(page, "Estimate traffic");
  await open(page, "Design the API");
  await open(page, "Defend");
  await field(page, "choice").selectOption("1");
  await button(page, "Challenge my decision").click();
  await expect(page.locator("#design-lab")).toContainText("competing claims");
  await fits(page);
  await expect(page.locator("#design-form [name=answer]")).toHaveCount(3);
  for (const answer of await page.locator("[name=answer]").all())
    await answer.fill("Use conditional assignment");
  await button(page, "Finish exercise").click();
  await expect(page.locator(".design-grid")).toBeVisible();
  const saved = (await state(page)).designs[0];
  expect(saved.lab.choice).toBe("1");
  expect(saved.diagram.nodes).toHaveLength(3);
  expect(saved.complete).toBe(true);
});
test("expanded roadmaps link to coding drills and a timed mock, keeping the target after reload", async ({
  page,
}) => {
  await page.goto("/#/tracks");
  await expect(page.locator(".company-grid button")).toHaveCount(8);
  for (const name of ["DoorDash", "Deliveroo", "Shopify", "Microsoft"]) {
    await page.getByRole("button", { name: new RegExp(name) }).click();
    await expect(page.locator("#active-company h2")).toContainText(name);
    await expect(page.locator(".track-phase")).toHaveCount(3);
    await expect(page.locator(".company-step.recommended")).toHaveCount(1);
  }
  await page.reload();
  await expect(page.locator("#active-company h2")).toContainText("Microsoft");
  const phases = page.locator(".track-phase");
  await phases.nth(1).locator("summary").click();
  await expect(phases.nth(1).locator(".company-step")).toHaveCount(5);
  await phases.nth(2).locator("summary").click();
  await button(page, "Start timed mock").click();
  await expect(page.locator(".mock")).toBeVisible();
  const round = await page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("recallcode.round.guest")),
  );
  expect(round).toMatchObject({
    id: "rc-160",
    minutes: 45,
    mock: true,
    fromTrack: true,
  });
  await page.reload();
  await button(page, "Finish round").click();
  await button(page, "Couldn’t solve").click();
  await expect(page.locator("#active-company h2")).toContainText("Microsoft");
  await expect(page.locator(".next-step")).toContainText("0/13 complete");
  await page.setViewportSize({ width: 360, height: 820 });
  await phases.nth(2).locator("summary").click();
  await fits(page);
});
