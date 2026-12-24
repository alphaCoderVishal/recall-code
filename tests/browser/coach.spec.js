import { test, expect } from "@playwright/test";
const btn = (page, name) => page.getByRole("button", { name, exact: true });
test("project interview follows the selected technical claim without persisting text", async ({
  page,
}) => {
  await page.goto("/#/interviews");
  await btn(page, "Open interview studio").click();
  await btn(page, "Résumé interview").click();
  const cue = "Built a Redis cache to reduce private-project latency by 45%";
  await page
    .getByLabel("Résumé project bullets")
    .fill("CONTACT@example.com\n" + cue);
  await btn(page, "Find projects").click();
  await btn(page, cue).click();
  const answer = page.locator(".stage textarea");
  await answer.fill("I stored frequently read items");
  await btn(page, "Next question").click();
  await expect(page.locator(".stage")).toContainText("cache stampede");
  await answer.fill("I chose jitter because it spreads load.");
  await btn(page, "Next question").click();
  await answer.fill("The baseline was a 10 minute load test.");
  await btn(page, "Review answers").click();
  await expect(page.locator(".stage")).toContainText("Project debrief");
  expect(
    await page.evaluate(() => JSON.stringify([localStorage, sessionStorage])),
  ).not.toContain("private-project");
  await btn(page, "Clear and restart").click();
  await expect(page.getByLabel("Résumé project bullets")).toHaveValue("");
});
test("full simulation resumes each stage and keeps noncoding drafts out of saved practice", async ({
  page,
}) => {
  await page.goto("/#/coach");
  await btn(page, "Start 50-minute simulation").click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await page.reload();
  await btn(page, "Finish round").click();
  await btn(page, "Couldn’t solve").click();
  await expect(page.locator(".stage")).toContainText("System design");
  await btn(page, "Continue to behavioral").click();
  await expect(page.locator(".stage")).toContainText("Respond to each");
  for (const area of await page.locator(".stage textarea").all())
    await area.fill("PRIVATE design cache");
  await page.reload();
  await expect(page.locator(".stage textarea").first()).toHaveValue(
    "PRIVATE design cache",
  );
  await btn(page, "Continue to behavioral").click();
  await page.reload();
  await expect(page.locator(".stage textarea")).toHaveCount(4);
  for (const area of await page.locator(".stage textarea").all())
    await area.fill("PRIVATE story about an incident");
  await btn(page, "Finish simulation").click();
  await expect(page.locator(".stage")).toContainText("Behavioral feedback");
  expect(
    await page.evaluate(() => localStorage.getItem("recallcode.v1")),
  ).not.toContain("PRIVATE");
  await btn(page, "Clear simulation").click();
  await expect(btn(page, "Start 50-minute simulation")).toBeVisible();
  expect(
    await page.evaluate(() => JSON.stringify(sessionStorage)),
  ).not.toContain("PRIVATE");
});
test("two real WebRTC peers exchange responses, followups and a debrief", async ({
  page,
  context,
}) => {
  test.setTimeout(60000);
  const other = await context.newPage();
  for (const p of [page, other]) {
    await p.goto("/#/coach");
    await btn(p, "Peer mock").click();
  }
  const exchange = async (a, b) => {
    const field = a.getByLabel("Your code to share");
    await expect(field).toBeVisible({ timeout: 12000 });
    await b.getByLabel("Partner code").fill(await field.inputValue());
  };
  await btn(page, "Create interviewer invitation").click();
  await exchange(page, other);
  await btn(other, "Join as candidate").click();
  await exchange(other, page);
  await btn(page, "Connect candidate").click();
  await expect(other.getByLabel("Your message")).toBeVisible({
    timeout: 15000,
  });
  await other.getByLabel("Your message").fill("Token bucket <b>test</b>");
  await btn(other, "Send message").click();
  await expect(page.locator(".messages")).toContainText(
    "Token bucket <b>test</b>",
  );
  await btn(page, "Next question").click();
  await expect(other.locator(".messages")).toContainText("Traffic doubles");
  await btn(page, "Next question").click();
  await btn(page, "Start debrief").click();
  await expect(other.locator(".conversation")).toContainText("Debrief");
  await page.getByLabel("Your message").fill("Explain the failure mode");
  await btn(page, "Send message").click();
  await expect(other.locator(".messages")).toContainText(
    "Explain the failure mode",
  );
  await btn(other, "Disconnect and clear").click();
  await expect(page.locator(".peer-state")).toContainText("disconnected");
  await other.close();
});
test("submission review requires explicit consent and renders model text safely", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.reviews = 0;
    Object.defineProperty(window, "LanguageModel", {
      configurable: true,
      value: {
        availability: async () => "available",
        create: async () => ({
          prompt: async (text) => {
            window.reviews++;
            window.input = text;
            return "Consider <b>duplicate keys</b>";
          },
          destroy: () => (window.stopped = true),
        }),
      },
    });
  });
  await page.goto("/");
  await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const request = indexedDB.open("recallcode.submissions", 1);
        request.onupgradeneeded = () =>
          request.result.createObjectStore("accounts");
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("accounts", "readwrite");
          tx.objectStore("accounts").put(
            [
              {
                id: "rc-001",
                language: "Python",
                state: "Accepted",
                at: Date.now(),
                key: "test",
                code: "seen = {}",
                summary: "ok",
              },
            ],
            "guest",
          );
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = reject;
        };
      }),
  );
  await page.goto("/#/submissions");
  await page.locator(".submission summary").click();
  await btn(page, "Review submission").click();
  await expect(btn(page, "Review with AI")).toBeDisabled();
  expect(await page.evaluate(() => window.reviews)).toBe(0);
  await page.getByLabel("Allow on-device AI").check();
  await btn(page, "Review with AI").click();
  await expect(page.locator(".review-host")).toContainText(
    "<b>duplicate keys</b>",
  );
  expect(
    await page.evaluate(() => [
      window.reviews,
      window.stopped,
      JSON.parse(window.input).code,
    ]),
  ).toEqual([1, true, "seen = {}"]);
  await expect(btn(page, "Review with AI")).toBeDisabled();
  await page.evaluate(() => {
    window.stopped = false;
    LanguageModel.create = async () => ({
      prompt: (_, { signal }) =>
        new Promise((resolve, reject) => {
          window.waiting = true;
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          });
        }),
      destroy: () => (window.stopped = true),
    });
  });
  await page.getByLabel("Allow on-device AI").check();
  await btn(page, "Review with AI").click();
  await page.waitForFunction(() => window.waiting);
  await page.evaluate(() => (location.hash = "/progress"));
  await page.waitForFunction(() => window.stopped);
});
test("weekly reports export four windows and fit a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/progress");
  await expect(page.locator(".weekly")).toContainText("0 of 5");
  await expect(page.locator(".week-bars progress")).toHaveCount(4);
  const download = page.waitForEvent("download");
  await btn(page, "Download report").click();
  expect((await download).suggestedFilename()).toMatch(/RecallCode-.*\.csv/);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
