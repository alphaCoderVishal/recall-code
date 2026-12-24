import { test, expect } from "@playwright/test";
const button = (page, name) => page.getByRole("button", { name, exact: true });
test("failed handoff, both transitions and clear preserve learner work", async ({
  page,
}) => {
  await page.addInitScript(() => {
    for (const name of ["setItem", "removeItem"]) {
      const original = Storage.prototype[name];
      Storage.prototype[name] = function (k, ...args) {
        if (window.blockLoop && k.startsWith("recallcode.loop."))
          throw new DOMException("full", "QuotaExceededError");
        return original.call(this, k, ...args);
      };
    }
  });
  const fail = (flag) => page.evaluate((v) => (window.blockLoop = v), flag);
  await page.goto("/#/coach");
  await button(page, "Start 50-minute simulation").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await button(page, "Finish round").click();
  await fail(true);
  await button(page, "Couldn’t solve").click();
  await expect(page.locator(".stage")).toContainText("Coding saved");
  const retry = async () => {
    await fail(false);
    await button(page, "Retry save").click();
  };
  await retry();
  expect(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("recallcode.v1")).attempts.length,
    ),
  ).toBe(1);
  for (const name of ["Continue to behavioral", "Finish simulation"]) {
    const fields = page.locator(".stage textarea");
    await expect(fields.first()).toBeVisible();
    for (const f of await fields.all()) await f.fill("old");
    const before = await page.evaluate(() =>
      sessionStorage.getItem("recallcode.loop.v1.guest"),
    );
    await fail(true);
    await fields.first().fill("new private answer");
    await button(page, name).click();
    await expect(fields.first()).toHaveValue("new private answer");
    await expect(page.locator(".pace")).toBeVisible();
    await expect(button(page, "Copy answers")).toBeVisible();
    expect(
      await page.evaluate(() =>
        sessionStorage.getItem("recallcode.loop.v1.guest"),
      ),
    ).toEqual(before);
    await retry();
  }
  await button(page, "Save this summary").click();
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "new private answer",
  );
  await page.reload();
  await expect(button(page, "Save this summary")).toBeDisabled();
  await button(page, "Delete summaries").click();
  await fail(true);
  await button(page, "Clear simulation").click();
  await expect(page.locator(".save-warning")).toBeVisible();
  await retry();
  await expect(button(page, "Replay last set")).toBeVisible();
});
test("peer timeout releases the connection and permits same-device practice", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/#/coach");
  await button(page, "Peer mock").click();
  await page.locator(".stage select").selectOption({ label: "Reservations" });
  await button(page, "Create interviewer invitation").click();
  await expect(page.getByLabel("Your code to share")).toBeVisible({
    timeout: 12000,
  });
  await page.clock.fastForward(91000);
  await expect(page.locator(".peer-state")).toContainText("timed out");
  await button(page, "Retry connection").click();
  await button(page, "Practice on one device").click();
  await button(page, "Next question").click();
  await expect(page.locator(".conversation")).toContainText("Traffic doubles");
});
test("native model capability without simulated provider or downloads", async ({
  page,
}) => {
  await page.goto("/");
  const support = await page.evaluate(
    async () =>
      (await globalThis.LanguageModel?.availability()) ?? "unsupported",
  );
  console.log("Native LanguageModel", support);
  expect([
    "unsupported",
    "unavailable",
    "available",
    "downloadable",
    "downloading",
  ]).toContain(support);
  if (support === "available") {
    const result = await page.evaluate(async () => {
      const model = await LanguageModel.create();
      try {
        return await model.prompt("Identify one test for an empty list.");
      } finally {
        model.destroy();
      }
    });
    expect(result.trim()).toBeTruthy();
  }
});
test("mobile editor readiness under throttling", async ({ page, context }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 390, height: 844 });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 120,
    downloadThroughput: 400000,
    uploadThroughput: 100000,
  });
  await page.goto("/#/coach", { waitUntil: "domcontentloaded" });
  const start = button(page, "Start 50-minute simulation");
  await expect(start).toBeVisible({ timeout: 20000 });
  const begin = Date.now();
  await start.click();
  await expect(page.locator(".cm-content")).toBeVisible({ timeout: 25000 });
  console.log("Throttled editor ready ms", Date.now() - begin);
});
