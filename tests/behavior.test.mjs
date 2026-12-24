import { test } from "node:test";
import assert from "node:assert/strict";
import { validateData } from "../src/model.js";
import { packData, unpackData, catalogById } from "../src/catalog.js";
import { exercises } from "../src/design.js";
import {
  completeStory,
  interviewPrompt,
  resumePrompts,
  reviewStory,
  topics,
} from "../src/behavior.js";
import { companies, stepDone } from "../src/companies.js";
const base = { version: 1, cards: [], questions: [], history: [] };
const story = {
  id: "s1",
  cue: "",
  topic: "ownership",
  parts: ["Problem", "Goal", "Action", "Change"],
};
test("select project lines, skip contact details, deduplicate and adapt follow-ups", () => {
  const bullet = "Reduced build time by 42% using caching";
  const choices = resumePrompts(
    [
      "Software engineer",
      "Led work with private@example.test",
      "Contact the customer at +91 1234567890",
      "• " + bullet,
      "- " + bullet,
      "Mentored new team members during onboarding",
      "Migrated a production database to Postgres",
    ].join("\n"),
  );
  assert.deepEqual(
    choices.map((c) => c.topic),
    ["tradeoff", "mentoring", "tradeoff"],
  );
  const prompt = interviewPrompt(choices[0].topic, choices[0].cue);
  assert.ok(prompt.question.includes(bullet));
  assert.match(prompt.probe, /42%.*baseline/);
  assert.match(interviewPrompt("ownership", choices[2].cue).probe, /rollout/);
  assert.equal(resumePrompts(" ").length, 0);
  assert.equal(
    resumePrompts(
      Array.from({ length: 25 }, (_, i) => "Built a new project " + i).join(
        "\n",
      ),
    ).length,
    12,
  );
});
test("STAR self-checks flag gaps, collective wording and unsupported results", () => {
  const review = reviewStory([
    " ",
    "We had to fix the bug",
    "I shipped the new release",
    "It was much better for everyone",
  ]);
  assert.equal(review.filled, 3);
  assert.match(review.tips[0], /scene/);
  assert.match(review.tips[1], /your contribution/);
  assert.match(review.tips[2], /why/);
  assert.match(review.tips[3], /observable/);
  assert.equal(reviewStory(["word ".repeat(130), "", "", ""]).seconds, 60);
  assert.ok(!completeStory({ ...story, parts: ["1", "2", "3", " "] }));
});
test("backup and cloud snapshots preserve stories and target with backward compatibility", () => {
  assert.deepEqual(validateData(base), base);
  const data = { ...base, company: "amazon", stories: [story] };
  const restored = unpackData(JSON.parse(JSON.stringify(packData(data))));
  assert.deepEqual(restored.stories, [story]);
  assert.equal(restored.company, data.company);
  for (const company of ["other", "constructor", ["amazon"], null])
    assert.throws(() => validateData({ ...data, company }));
  for (const stories of [
    null,
    [null],
    [story, story],
    [{ ...story, topic: "__proto__" }],
    [{ ...story, id: '"' }],
    [{ ...story, cue: "x".repeat(281) }],
    [{ ...story, parts: ["x"] }],
    [{ ...story, parts: ["", "", "", " "] }],
    [{ ...story, parts: ["x".repeat(1501), "", "", ""] }],
  ])
    assert.throws(() => validateData({ ...data, stories }));
});
test("company steps link to existing exercises and employer guides", () => {
  for (const c of Object.values(companies)) {
    assert.match(c.url, /^https:\/\//);
    assert.ok(c.steps.length >= 3);
    for (const step of c.steps) {
      if (step.kind === "coding")
        assert.ok(
          catalogById.has(step.id) && step.minutes > 0 && step.minutes <= 120,
        );
      else if (step.kind === "design")
        assert.ok(exercises.some((d) => d.id === step.id));
      else assert.ok(topics[step.id] && step.kind === "story");
    }
  }
});
test("track completion uses saved evidence and carries between targets", () => {
  const [coding, , design, behavior] = companies.amazon.steps;
  const data = {
    attempts: [{ id: coding.id, outcome: "assisted" }],
    designs: [{ id: design.id, complete: false }],
    stories: [{ ...story, parts: ["Draft", "", "", ""] }],
  };
  for (const step of [coding, design, behavior])
    assert.equal(stepDone(data, step), false);
  data.attempts.push({ id: coding.id, outcome: "solo" });
  assert.equal(stepDone(data, coding), false);
  data.attempts.push({ id: coding.id, outcome: "verified" });
  data.designs[0].complete = true;
  data.designs[0].checks = [false, false, false];
  assert.equal(stepDone(data, design), false);
  data.designs[0].checks.fill(true);
  data.stories = [story];
  for (const step of [coding, design, behavior, companies.spotify.steps[0]])
    assert.equal(stepDone(data, step), true);
  assert.equal(stepDone(data, companies.spotify.steps[1]), false);
});
