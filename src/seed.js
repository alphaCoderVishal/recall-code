import { newCard } from "./model.js";
import { catalogById, catalogQuestion } from "./catalog.js";

export function seedData() {
  const questions = [
    {
      ...catalogQuestion(catalogById.get("rc-001")),
      id: "two-sum",
      notes: "Return positions. Try a duplicate amount before coding.",
    },
    {
      ...catalogQuestion(catalogById.get("rc-112")),
      id: "valid-parentheses",
      notes: "Check for leftover openers as well as unexpected closers.",
    },
  ];
  const cards = [
    newCard(
      "two-sum",
      "What pattern finds a pair with a target sum in one pass?",
      "Use a hash map of previously seen values and their indices. Look up target − current value.",
      "Pattern recognition",
    ),
    newCard(
      "two-sum",
      "Why check the complement before inserting the current value?",
      "To avoid pairing an element with itself. Only previous indices are available during the lookup.",
    ),
    newCard(
      "two-sum",
      "What are the time and space costs of the hash-map solution?",
      "Expected O(n) time with average O(1) hash operations; O(n) extra space.",
      "Complexity",
    ),
    newCard(
      "two-sum",
      "Which entries balance 12 in [6, 12, 9, 6]?",
      "Remember the 6 at index 0. The other 6 at index 3 completes the pair.",
      "Edge case",
    ),
    newCard(
      "valid-parentheses",
      "Which data structure captures the order of unmatched opening brackets?",
      "A stack: the most recent opening bracket must close first.",
      "Pattern recognition",
    ),
    newCard(
      "valid-parentheses",
      "Why is an empty stack required at the end?",
      "Any remaining opener has no matching closing bracket. The string is incomplete.",
      "Edge case",
    ),
  ];
  return { version: 1, questions, cards, history: [] };
}
