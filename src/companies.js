import { completeStory } from "./behavior.js";

const coding = (id, minutes, goal) => ({ kind: "coding", id, minutes, goal });
const design = (id, goal) => ({ kind: "design", id, goal });
const story = (id, goal) => ({ kind: "story", id, goal });

export const companies = {
  amazon: {
    name: "Amazon",
    role: "SDE II",
    url: "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii",
    format:
      "The online assessment gives you 90 minutes for two technical questions. The interview loop also covers system design and Leadership Principles.",
    steps: [
      coding(
        "rc-066",
        45,
        "First half of the coding block. Check overlapping and adjacent intervals.",
      ),
      coding(
        "rc-168",
        45,
        "Second half. Explain your memory bound on a dense grid.",
      ),
      design(
        "queue",
        "Think through duplicate delivery and how to recover from a partial outage.",
      ),
      story(
        "ownership",
        "Show how you took responsibility for a problem beyond your immediate task.",
      ),
      story(
        "impact",
        "Connect a customer need to a decision and evidence of the outcome.",
      ),
    ],
  },
  atlassian: {
    name: "Atlassian",
    role: "Engineering",
    url: "https://www.atlassian.com/company/careers/resources/interviewing/engineering",
    format:
      "The engineering guide separates data structures and code design. It also describes a system design session, a manager interview and a values interview.",
    steps: [
      coding(
        "rc-004",
        35,
        "Compare two grouping strategies and explain your choice of key.",
      ),
      design(
        "cache",
        "Talk through the public interface and how you would test eviction.",
      ),
      design(
        "seats",
        "Walk through a one-hour design discussion. What changes during a traffic spike?",
      ),
      story(
        "teamwork",
        "Trace a dependency across teams and explain how you handled it.",
      ),
      story(
        "conflict",
        "Describe how you listened, challenged an idea and reached a decision.",
      ),
    ],
  },
  monzo: {
    name: "Monzo",
    role: "Backend engineering",
    url: "https://monzo.com/blog/demystifying-the-backend-engineering-interview-process",
    format:
      "Backend candidates can choose a take-home or a paired coding exercise. Systems design and a discussion about team delivery are also part of the process.",
    steps: [
      coding(
        "rc-112",
        45,
        "Simulate pairing. Agree on the input contract and talk through tests as you go.",
      ),
      design(
        "links",
        "Start from requirements. Explain how you would make concurrent writes safe.",
      ),
      story(
        "tradeoff",
        "Explain an implementation choice, including the downside you accepted.",
      ),
      story(
        "teamwork",
        "Describe how you divided a complex project into pieces others could deliver.",
      ),
    ],
  },
  spotify: {
    name: "Spotify",
    role: "Behavioral focus",
    url: "https://www.lifeatspotify.com/start-your-journey",
    format:
      "Spotify’s general hiring guide highlights ownership, adaptability and collaboration. This track covers those themes across roles.",
    steps: [
      story(
        "ownership",
        "Choose a project you drove. Where did you raise the quality bar?",
      ),
      story(
        "ambiguity",
        "Explain how a new constraint changed your plan and what you learned.",
      ),
      story(
        "teamwork",
        "Show how another person’s perspective changed the outcome.",
      ),
    ],
  },
};

export function stepDone(data, step) {
  if (step.kind === "coding")
    return !!data.attempts?.some(
      (a) => a.id === step.id && ["verified", "accepted"].includes(a.outcome),
    );
  if (step.kind === "design")
    return !!data.designs?.some((d) => d.id === step.id && d.complete);
  return !!data.stories?.some((s) => s.topic === step.id && completeStory(s));
}
