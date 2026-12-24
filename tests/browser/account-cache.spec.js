import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("offline progress survives a stale tab sync with real browser storage and Web Locks", async ({
  page,
  context,
}) => {
  const source = await readFile(
    new URL("../../src/sync-store.js", import.meta.url),
    "utf8",
  );
  // Isolated same-origin pages exercise the production store without a live account.
  await context.route("https://cache-test.invalid/**", (route) =>
    route.request().url().endsWith("store.js")
      ? route.fulfill({ contentType: "text/javascript", body: source })
      : route.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
  );
  const second = await context.newPage();
  for (const tab of [page, second]) {
    await tab.goto("https://cache-test.invalid/");
    await tab.evaluate(async () => {
      const { SyncStore } = await import("/store.js");
      const remote = {
        async read() {
          return { revision: 1, document: { company: null } };
        },
        async write() {
          throw Error("offline");
        },
      };
      window.store = new SyncStore({
        storage: localStorage,
        remote,
        validate: (x) => x,
      });
      await window.store.connect("sample", { company: null });
    });
  }
  await page.evaluate(async () => {
    window.store.save({ company: "amazon" });
    await window.store.sync();
  });
  const state = await second.evaluate(async () => {
    const store = window.store;
    const previous = store.envelope.data.company;
    await store.sync();
    return {
      previous,
      locks: !!navigator.locks,
      cache: JSON.parse(localStorage.getItem(store.key())),
    };
  });
  expect(state).toEqual({
    previous: null,
    locks: true,
    cache: { revision: 1, dirty: true, data: { company: "amazon" } },
  });
});
