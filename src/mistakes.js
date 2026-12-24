import { enrolledQuestion, catalogQuestion } from "./catalog.js";
import { newCard } from "./model.js";
import { dateKey } from "./prep.js";

export function reviewTarget(data, entry) {
  const question = enrolledQuestion(data, entry);
  const cards = question
    ? data.cards.filter((c) => c.questionId === question.id)
    : [];
  return (
    cards.find((c) => c.mistake) ?? cards.find((c) => c.type === "Edge case")
  );
}

export function rememberMistake(
  data,
  entry,
  cause,
  boundary,
  now = Date.now(),
) {
  const mistake = { cause: cause.trim(), boundary: boundary.trim() };
  if (!mistake.cause || !mistake.boundary)
    throw Error("Add both the cause and a boundary case.");
  const existing = reviewTarget(data, entry);
  if (existing)
    return {
      ...data,
      cards: data.cards.map((c) => (c === existing ? { ...c, mistake } : c)),
    };
  const question = enrolledQuestion(data, entry);
  const card = newCard(
    question?.id ?? entry.id,
    "What went wrong on " +
      entry.title +
      "? Reconstruct a failing input and its expected output.",
    entry.pitfall,
    "Edge case",
    new Date(dateKey(now, 1) + "T00:00:00").getTime(),
  );
  return {
    ...data,
    questions: question
      ? data.questions
      : [...data.questions, { ...catalogQuestion(entry), mistakeOnly: true }],
    cards: [...data.cards, { ...card, mistake }],
  };
}

export function recallAnswer(card) {
  return card.mistake
    ? card.back +
        "\n\nMy mistake\n" +
        card.mistake.cause +
        "\n\nBoundary case\n" +
        card.mistake.boundary
    : card.back;
}
