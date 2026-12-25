import { briefFor } from "./briefs.js";
import { currentId } from "./migration.js";
import catalogData from "./catalog-data.js";
import { newCard, validateData } from "./model.js";
export const CATALOG_VERSION = "rc-1";
export const catalog = catalogData;
export const catalogById = new Map(catalog.map((q) => [q.id, q]));

// Only rephrase unedited curriculum cards. The stored front, back and schedule
// remain available to old backups and to users who customize either side.
export function practiceCard(card, entry) {
  if (!card) return card;
  const [id, index] = card.catalogCard?.split(":") ?? [];
  const q = entry ?? catalogById.get(id);
  const original = entry ? card : q?.cards[Number(index)];
  if (
    !original ||
    original.type !== card.type ||
    original.front !== card.front ||
    original.back !== card.back
  )
    return card;
  const { task, examples, limits } = briefFor(q);
  if (card.type === "Edge case") {
    const [input, expected] = examples[1];
    return {
      ...card,
      front: `What should the program print for this input? What mistake would you check for?\n\n${input}`,
      back: `One valid output\n${expected}\n\n${q.secondExplanation ? q.secondExplanation + "\n\n" : ""}What to check\n${card.back}`,
    };
  }
  if (card.type === "Key insight")
    return {
      ...card,
      front: `${task}\n\nHow would you solve this, and why does your approach work?`,
    };
  if (card.type === "Algorithm steps")
    return {
      ...card,
      front: `Trace the main steps on this input. What changes after each step, and what is the final output?\n\n${examples[0][0]}`,
      back: `${q.solution}\n\nOne valid output\n${examples[0][1]}\n\nTrace\n${card.back}`,
    };
  if (card.type === "Complexity")
    return {
      ...card,
      front: `${limits}\n\nFor ${q.title}, how do runtime and extra memory grow as the input grows? Which operation or data structure sets each cost?`,
    };
  return card;
}
export function catalogQuestion(entry) {
  return {
    id: entry.id,
    catalogId: entry.id,
    catalogVersion: CATALOG_VERSION,
    title: entry.title,
    difficulty: entry.difficulty,
    tags: entry.tags,
    url: "",
    language: "Java",
    context: `${entry.context}\n\nWorked example\n${entry.examples}`,
    notes: "",
    solution: `${entry.solution}\n\nTime: ${entry.timeComplexity}\nSpace: ${entry.spaceComplexity}\n\nCommon mistake\n${entry.pitfall}\n\nInterview follow-up\n${entry.followUp}`,
    code: entry.code,
  };
}
export function enrolledQuestion(data, entry) {
  return data.questions.find(
    (q) => q.catalogId === entry.id || q.id === entry.id,
  );
}
export function enrollQuestion(data, catalogId, now = Date.now()) {
  const entry = catalogById.get(catalogId);
  if (!entry) throw new Error("Question not found.");
  const existing = enrolledQuestion(data, entry);
  if (existing && !existing.mistakeOnly) return data;
  const cards = entry.cards.map((c, i) => ({
    ...newCard(entry.id, c.front, c.back, c.type, now),
    id: `${entry.id}-card-${i}`,
    catalogCard: `${entry.id}:${i}`,
  }));
  if (existing) {
    // Completing a notebook-only enrollment must preserve edits and the edge-case schedule.
    const { mistakeOnly, ...full } = existing;
    const owned = data.cards.filter((c) => c.questionId === existing.id);
    const added = cards.filter(
      (c) =>
        !data.cards.some((saved) => saved.id === c.id) &&
        !owned.some(
          (saved) =>
            saved.catalogCard === c.catalogCard ||
            (c.type === "Edge case" &&
              (saved.mistake || saved.type === c.type)),
        ),
    );
    return {
      ...data,
      questions: data.questions.map((q) => (q === existing ? full : q)),
      cards: [
        ...data.cards,
        ...added.map((c) => ({ ...c, questionId: existing.id })),
      ],
    };
  }
  return {
    ...data,
    questions: [...data.questions, catalogQuestion(entry)],
    cards: [...data.cards, ...cards],
  };
}
// Store references to unchanged curriculum content; preserve every personal override.
export function packData(data) {
  const questions = data.questions.map((q) => {
    const entry = catalogById.get(q.catalogId);
    if (!entry) return q;
    const base = catalogQuestion(entry),
      changes = {};
    for (const [key, value] of Object.entries(q))
      if (JSON.stringify(value) !== JSON.stringify(base[key]))
        changes[key] = value;
    return { $catalog: q.catalogId, ...changes };
  });
  const cards = data.cards.map((c) => {
    const [questionId, index] = c.catalogCard?.split(":") || [],
      base = catalogById.get(questionId)?.cards[Number(index)];
    if (!base) return c;
    const compact = { ...c };
    for (const key of ["front", "back", "type"])
      if (compact[key] === base[key]) delete compact[key];
    return compact;
  });
  return {
    ...data,
    questions,
    cards,
    format: "catalog-snapshot-v1",
    catalogVersion: CATALOG_VERSION,
  };
}
export function unpackData(snapshot) {
  if (snapshot.format !== "catalog-snapshot-v1") return validateData(snapshot);
  if (![CATALOG_VERSION, "2026-10-20"].includes(snapshot.catalogVersion))
    throw new Error("Refresh the app to load this curriculum version.");
  const questions = snapshot.questions.map((q) => {
    if (!q.$catalog) return q;
    const entry = catalogById.get(currentId(q.$catalog));
    if (!entry) throw new Error("Unknown catalog reference.");
    const { $catalog, ...changes } = q;
    return {
      ...catalogQuestion(entry),
      id: $catalog,
      catalogId: $catalog,
      ...changes,
    };
  });
  const cards = snapshot.cards.map((c) => {
    if (!c.catalogCard) return c;
    const [questionId, index] = c.catalogCard.split(":"),
      base = catalogById.get(currentId(questionId))?.cards[Number(index)];
    if (!base) throw new Error("Unknown catalog card.");
    return { ...base, ...c };
  });
  return validateData({ ...snapshot, questions, cards });
}
