import { legacyIds } from "./legacy-ids.js";
import catalog from "./catalog-data.js";

const byNumber = new Map(legacyIds.map(([n, , id]) => [String(n), id]));
const byId = new Map(legacyIds.map(([, slug, id]) => [id, slug]));
const entries = new Map(catalog.map((q) => [q.id, q]));
export const oldNumber = (n) => byNumber.get(String(n));
export function currentId(id) {
  return typeof id === "string" && /^lc-\d+$/.test(id)
    ? (oldNumber(id.slice(3)) ?? id)
    : id;
}
export const keyOf = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
export const starterIds = new Map([
  ["two-sum", "rc-001"],
  ["valid-parentheses", "rc-112"],
]);
function isDefaultUrl(url, slug) {
  if (!url) return false;
  try {
    const link = new URL(url);
    return (
      link.host === "leetcode.com" &&
      link.protocol === "https:" &&
      !link.search &&
      !link.hash &&
      link.pathname.replace(/\/$/, "") === "/problems/" + slug
    );
  } catch {
    return false;
  }
}

// Convert catalog references, never an arbitrary user-provided primary key.
// Personal question/card keys remain opaque so review history and user links
// stay intact even if somebody has already used a new RC ID for a custom item.
export function upgradePractice(data) {
  if (!data || !Array.isArray(data.questions) || !Array.isArray(data.cards))
    return data;
  const oldImports = data.leetcode;
  if (
    oldImports !== undefined &&
    (!Array.isArray(oldImports) ||
      oldImports.length > 250 ||
      new Set(oldImports).size !== oldImports.length ||
      !oldImports.every(
        (id) => typeof id === "string" && entries.has(currentId(id)),
      ))
  )
    throw Error("Invalid backup. Unknown previous import.");
  if (
    oldImports === undefined &&
    !data.questions.some(
      (q) =>
        q &&
        (q.catalogId?.startsWith?.("lc-") ||
          (!q.catalogId && starterIds.has(q.id))),
    ) &&
    !data.cards.some((c) => c?.catalogCard?.startsWith?.("lc-")) &&
    !(
      Array.isArray(data.attempts) &&
      data.attempts.some((a) => a?.id?.startsWith?.("lc-"))
    )
  )
    return data;
  const migrated = { ...data };
  if (oldImports !== undefined) {
    if (data.imported !== undefined)
      throw Error("Invalid backup. Conflicting import formats.");
    migrated.imported = oldImports.map(currentId);
    delete migrated.leetcode;
  }
  migrated.questions = data.questions.map((q) => {
    if (!q) return q;
    const id = currentId(q.catalogId) ?? starterIds.get(q.id);
    const entry = entries.get(id);
    if (!entry || id === q.catalogId) return q;
    const slug = byId.get(id);
    const next = { ...q, catalogId: id };
    if (typeof q.title === "string" && keyOf(q.title) === keyOf(slug))
      next.title = entry.title;
    if ((id === "rc-008" || id === "rc-009") && typeof q.context === "string") {
      const cleaned = q.context.replace(
        / The standalone class (?:here )?is Solution; rename it and its constructor to Num(?:Array|Matrix) (?:on|for) LeetCode\./,
        "",
      );
      if (cleaned === entry.context + "\n\nWorked example\n" + entry.examples)
        next.context = cleaned;
    }
    if (isDefaultUrl(q.url, slug)) next.url = "";
    return next;
  });
  migrated.cards = data.cards.map((c) => {
    if (
      typeof c?.catalogCard !== "string" ||
      !/^lc-\d+:\d+$/.test(c.catalogCard)
    )
      return c;
    const [old, idx] = c.catalogCard.split(":");
    const id = currentId(old),
      entry = entries.get(id);
    if (!entry) return c;
    const next = { ...c, catalogCard: id + ":" + idx };
    const base = entry.cards[idx]?.front;
    const split = typeof c.front === "string" ? c.front.indexOf(":") : -1;
    if (
      split > 0 &&
      keyOf(c.front.slice(0, split)) === keyOf(byId.get(id)) &&
      base === entry.title + c.front.slice(split)
    )
      next.front = base;
    return next;
  });
  if (Array.isArray(data.attempts))
    migrated.attempts = data.attempts.map(
      (a) => a && { ...a, id: currentId(a.id) },
    );
  return migrated;
}
