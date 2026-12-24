import { expect, test } from "@playwright/test";
import { build } from "esbuild";
import { emptyDiagram, place } from "../../src/diagram.js";

// Exercise the real auth callback and SyncStore without production credentials.
// The page route supplies a custom test-only JS bundle on every navigation.
test.use({ serviceWorkers: "block" });
let bundle;
test.beforeAll(async () => {
  const result = await build({
    entryPoints: ["src/app.js"],
    bundle: true,
    write: false,
    minify: true,
    format: "esm",
    define: {
      __SUPABASE_URL__: JSON.stringify("https://sync-test.invalid"),
      __SUPABASE_KEY__: JSON.stringify("test-only"),
    },
  });
  bundle = result.outputFiles[0].text;
});

function snapshot(explanation, revision) {
  const diagram = emptyDiagram();
  place(diagram, "database", 200, 100).note = "Unique short code";
  diagram.explanation = explanation;
  return {
    revision,
    document: {
      version: 1,
      cards: [],
      questions: [],
      history: [],
      designs: [
        {
          id: "links",
          answers: [explanation, "", ""],
          checks: [false, false, false],
          complete: false,
          lab: { endpoint: "POST /links", reason: explanation },
          diagram,
        },
      ],
    },
  };
}

async function signedIn(page, cached) {
  let remote = snapshot("Saved on the other device", 2);
  const pending = Promise.withResolvers();
  await page.route("**/src/app.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body: bundle }),
  );
  await page.route("https://sync-test.invalid/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/rest/v1/study_snapshots") {
      await pending.promise;
      return route.fulfill({ json: [remote] });
    }
    if (path === "/rest/v1/founding_members")
      return route.fulfill({ json: [] });
    return route.abort();
  });
  await page.addInitScript((cached) => {
    localStorage.setItem(
      "sb-sync-test-auth-token",
      JSON.stringify({
        user: { id: "learner" },
        access_token: "fixture",
        refresh_token: "fixture",
        expires_at: Math.floor(Date.now() / 1000) + 3600,
      }),
    );
    if (cached && !localStorage.getItem("recallcode.account.learner")) {
      localStorage.setItem(
        "recallcode.account.learner",
        JSON.stringify({
          data: cached.document,
          revision: cached.revision,
          dirty: false,
        }),
      );
    }
  }, cached);
  await page.goto("/#/design/links");
  return {
    release: pending.resolve,
    update: async (message) => {
      remote = snapshot(message, remote.revision + 1);
      const response = page.waitForResponse((r) =>
        r.url().includes("/rest/v1/study_snapshots"),
      );
      await page.evaluate(() => window.dispatchEvent(new Event("online")));
      await response;
      await expect(page.locator("#sync-label")).toHaveText("Synced");
    },
  };
}

test("signed-in exercise links display the synced diagram after login and reload", async ({
  page,
}) => {
  const server = await signedIn(page);
  const preview = page.locator("#diagram-preview");
  const warning = page.getByText(/Saved data could not be loaded/);
  await expect(
    page.getByRole("button", { name: "Profile", exact: true }),
  ).toBeVisible();
  await expect(warning).toHaveCount(0);
  await expect(page.locator("#design-form")).toHaveCount(0);
  server.release();
  await expect(page.locator("#sync-label")).toHaveText("Synced");
  await expect(preview).toContainText("Saved on the other device");
  await expect(preview).toContainText("Unique short code");
  await expect(page.locator('[data-field="endpoint"]')).toHaveValue(
    "POST /links",
  );
  await page.reload();
  await expect(preview).toContainText("Saved on the other device");
  await expect(warning).toHaveCount(0);
  await expect(page.locator("#sync-label")).toHaveText("Synced");
  await server.update("Updated explanation");
  await expect(preview).toContainText("Updated explanation");
  await expect(page.locator('[data-field="reason"]')).toHaveValue(
    "Updated explanation",
  );
  await page.getByRole("button", { name: "Edit diagram" }).click();
  await server.update("New while open");
  await expect(page.getByLabel("Diagram explanation")).toHaveValue(
    "Updated explanation",
  );
  await page.getByRole("button", { name: "Close editor" }).click();
  await expect(preview).toContainText("New while open");
});

test("background sync preserves the open editor, local drafts and stale-save prompt", async ({
  page,
}) => {
  const server = await signedIn(page, snapshot("Cached explanation", 1));
  await expect(page.locator("#diagram-preview")).toContainText(
    "Cached explanation",
  );
  await page.getByRole("button", { name: "Edit diagram" }).click();
  const text = page.getByLabel("Diagram explanation");
  await text.fill("My unsaved explanation");
  server.release();
  await expect(page.locator("#sync-label")).toHaveText("Synced");
  await expect(text).toHaveValue("My unsaved explanation");
  await page.getByRole("button", { name: "Close editor" }).click();
  const answer = page.locator("#design-form textarea").first();
  await answer.fill("My unsaved answer");
  await server.update("New remote copy");
  await expect(answer).toHaveValue("My unsaved answer");
  await page.reload();
  await expect(page.locator("#sync-label")).toHaveText("Synced");
  await expect(page.locator("#diagram-preview")).toContainText(
    "My unsaved explanation",
  );
  await expect(answer).toHaveValue("My unsaved answer");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Exercise changed elsewhere",
  );
});

test("a damaged account cache still displays the recovery warning", async ({
  page,
}) => {
  const invalid = snapshot("Invalid", 1);
  invalid.document.designs[0].diagram.nodes[0].w = -1;
  const server = await signedIn(page, invalid);
  server.release();
  await expect(page.locator("#sync-label")).toHaveText(
    "Account needs attention",
  );
  await expect(page.getByText(/Saved data could not be loaded/)).toBeVisible();
});
