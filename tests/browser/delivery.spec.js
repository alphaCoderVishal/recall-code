import { expect, test } from "@playwright/test";
test.use({ serviceWorkers: "block", viewport: { width: 390, height: 844 } });
const state = (page) =>
  page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("recallcode.round.guest")),
  );
async function mock(page) {
  await page.goto("/#/tracks");
  await page.getByRole("button", { name: /Amazon/ }).click();
  const phase = page.locator(".track-phase").last();
  await phase.locator("summary").click();
  await phase.getByRole("button", { name: "Start timed mock" }).click();
}
test("slow mobile mock loads only its own group and times from editor readiness", async ({
  page,
}) => {
  const now = Date.now();
  await page.clock.setFixedTime(now);
  let unblock;
  const gate = new Promise((resolve) => (unblock = resolve));
  const groups = [];
  await page.route("**/question-group-*.js", (route) => {
    groups.push(route.request().url());
    return route.continue();
  });
  await page.route("**/editor-*.js", async (route) => {
    await gate;
    await route.continue();
  });
  await mock(page);
  await expect(page.getByText("Loading practice material…")).toBeVisible();
  await page.clock.setFixedTime(now + 120000);
  unblock();
  await expect(page.locator(".cm-content")).toBeVisible();
  expect(groups).toHaveLength(1);
  expect((await state(page)).start).toBe(now + 120000);
  await expect(page.getByRole("timer")).toHaveText("45:00");
  await page.clock.setFixedTime(now + 130000);
  await page.reload();
  await expect(page.getByRole("timer")).toHaveText("44:50");
  await page.route("https://wandbox.org/api/**", (route) =>
    route.fulfill({ status: 503 }),
  );
  await page.locator(".cm-content").fill("PRIVATE_CODE");
  await page.getByRole("button", { name: "Run on Wandbox" }).click();
  await expect(page.locator("#run-output")).toContainText("unavailable");
  const health = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("recallcode.health.v1")),
  );
  expect(health).toMatchObject({
    starts: 1,
    startupMs: 120000,
    runs: 1,
    wandbox: 1,
    judge: 0,
  });
  expect(Object.values(health).every(Number.isSafeInteger)).toBeTruthy();
});
test("failed problem group retries the same mock with the entire budget", async ({
  page,
}) => {
  await page.route("**/question-group-*.js", (route) => route.abort(), {
    times: 1,
  });
  await mock(page);
  await expect(
    page.getByText(/Could not load practice material/),
  ).toBeVisible();
  const pending = await state(page);
  expect(pending.pendingEditor).toBe(true);
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await expect(page.locator(".cm-content")).toBeVisible();
  const active = await state(page);
  expect(active.id).toBe(pending.id);
  expect(active.end - active.start).toBe(2700000);
  expect(active.pendingEditor).toBeUndefined();
});
