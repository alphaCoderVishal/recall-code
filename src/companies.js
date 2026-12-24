import { independentSolve } from "./evidence.js";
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

  microsoft: {
    name: "Microsoft",
    role: "Software engineering",
    url: "https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing",
    format:
      "Microsoft’s technical guide covers problem solving, design, coding and testing. Practice a solution, then demonstrate how you would check it.",
    steps: [
      coding(
        "rc-001",
        25,
        "Clarify duplicate values, then test the smallest valid pair.",
      ),
      coding(
        "rc-169",
        45,
        "Clone a cyclic graph. Explain why your copy shares no mutable state with the original.",
      ),
      design(
        "config",
        "Compare regional availability with the guarantee that a risky flag is disabled.",
      ),
      story(
        "failure",
        "Explain how you isolated a regression and improved the release process.",
      ),
      story(
        "mentoring",
        "Describe the tests or tools that helped a teammate work independently.",
      ),
    ],
  },
  doordash: {
    name: "DoorDash",
    role: "Engineering",
    url: "https://careersatdoordash.com/career-areas/engineering/",
    format:
      "DoorDash describes a technical screen and a role-dependent interview loop. Practice talking through your code and explaining system behavior during a demand spike.",
    steps: [
      coding(
        "rc-141",
        45,
        "Rank nearby locations. Explain how you handle ties and avoid sorting every point.",
      ),
      coding(
        "rc-189",
        45,
        "Compare a shortest route with one that minimizes its worst segment.",
      ),
      design(
        "dispatch",
        "Model two couriers accepting the same delivery and walk through a lost acknowledgement.",
      ),
      story(
        "impact",
        "Explain how you measured whether a change helped customers.",
      ),
      story(
        "ambiguity",
        "Show how you revised a delivery commitment after an assumption failed.",
      ),
    ],
  },
  deliveroo: {
    name: "Deliveroo",
    role: "Backend architecture",
    url: "https://deliveroo.engineering/2022/01/14/preparing-for-the-deliveroo-architecture-interview",
    format:
      "Deliveroo’s architecture article recommends sketching a simple system before expanding it. Practice identifying the first bottleneck and revising your design.",
    steps: [
      coding(
        "rc-061",
        35,
        "Translate a deadline into a feasibility check. Show why it is monotonic.",
      ),
      design(
        "dispatch",
        "Draw the smallest working assignment path and add one safeguard at a time.",
      ),
      design(
        "metrics",
        "Size the telemetry needed to locate an overloaded service.",
      ),
      story(
        "tradeoff",
        "Describe an early simplification that you later had to revisit.",
      ),
    ],
  },
  shopify: {
    name: "Shopify",
    role: "Software engineering",
    url: "https://www.shopify.com/careers/_ea5811c0-0353-4468-a1a5-0ef776748b31",
    format:
      "Shopify’s software engineering posting describes pair programming and a career conversation. Practice explaining each change and the decisions behind your past projects.",
    steps: [
      coding(
        "rc-005",
        35,
        "Pair on an implementation. Check empty product conventions, zeros and negative values.",
      ),
      coding(
        "rc-185",
        45,
        "Agree on what identifies a record before merging customers with shared email addresses.",
      ),
      design(
        "cart",
        "Explain where pricing rules live and test a refund after a promotion ends.",
      ),
      story(
        "ownership",
        "Walk through one decision that changed the direction of a project.",
      ),
      story("failure", "Show how a mistake influenced your next project."),
    ],
  },
};

// These practice sequences are authored here. They do not represent company question banks.
const extensions = {
  amazon: [
    [1, 41, 133, 169, 213, 88],
    "limiter",
    "failure",
    "Control a burst of traffic without starving small tenants.",
    "Give an example of a guardrail you added after a failure.",
  ],
  atlassian: [
    [13, 97, 165, 181, 217, 40],
    "config",
    "mentoring",
    "Sketch a safe rollout across teams using different client versions.",
    "Explain how you helped a teammate become independent.",
  ],
  monzo: [
    [121, 29, 129, 185, 233, 134],
    "metrics",
    "failure",
    "Walk through the retry window for a financial dashboard.",
    "Discuss how you handled a production incident and kept partners informed.",
  ],
  spotify: [
    [49, 4, 129, 165, 229, 134],
    "feed",
    "impact",
    "Defend a timeline design for artists with millions of followers.",
    "Connect a product change to a listener outcome.",
  ],
  microsoft: [
    [149, 53, 109, 153, 221, 160],
    "cache",
    "tradeoff",
    "Specify interface guarantees and write eviction tests.",
    "Explain which performance gain justified extra complexity.",
  ],
  doordash: [
    [17, 33, 66, 81, 193, 77],
    "queue",
    "teamwork",
    "Design urgent order updates during campaign traffic.",
    "Describe coordination between two services with different owners.",
  ],
  deliveroo: [
    [101, 41, 133, 141, 189, 115],
    "seats",
    "conflict",
    "Choose an overload signal and a graceful degradation strategy.",
    "Explain a disagreement about a consistency guarantee.",
  ],
  shopify: [
    [21, 25, 45, 69, 213, 119],
    "seats",
    "impact",
    "Protect limited inventory while payments are pending.",
    "Show how a merchant problem informed your priorities.",
  ],
};
const prompts = {
  1: "Explain when to insert a value to avoid reusing one index.",
  4: "Choose a stable signature and test repeated letters.",
  13: "Test whether the mapping is one-to-one in both directions.",
  17: "Trace cancellation and explain the majority assumption.",
  21: "State the invariant on the compacted prefix.",
  25: "Draw the boundaries of all three partitions.",
  29: "Explain which pairs each pointer movement eliminates.",
  33: "Justify moving the smaller endpoint.",
  41: "Show how you track which windows can be made uniform.",
  45: "Handle the threshold of one and discuss multiplication overflow.",
  49: "Update the running sum and test an all-negative sequence.",
  53: "Prove which half is ordered before discarding a range.",
  66: "Discuss whether touching intervals should merge.",
  69: "Defend your greedy endpoint choice with a counterexample to another rule.",
  81: "Justify the pairing decision for the heaviest passenger.",
  97: "Prove why resetting one pointer locates the cycle entrance.",
  101: "Compare node identity with equal values.",
  109: "Trace a cross-link that points back to an earlier node.",
  121: "Explain the amortized cost of moving the entire stack.",
  129: "Show what happens on consecutive equal prices.",
  133: "Compare selection with maintaining a bounded heap.",
  141: "Explain ties and the range of squared distances.",
  149: "Compare stack depth on a chain and a balanced tree.",
  153: "Avoid recomputing subtree depths. Test a deep imbalance.",
  165: "Trace a wildcard and bound the worst-case branching.",
  169: "Explain when to register a cloned node on a cycle.",
  181: "Handle disconnected components and test an odd cycle.",
  185: "Use transitive matches and explain deterministic output order.",
  189: "Prove why the first settled destination is optimal.",
  193: "Reverse the flow and explain why each coast needs its own visited set.",
  213: "Explain how loop order distinguishes combinations from sequences.",
  217: "Specify the prefix state and give a case where greedy matching fails.",
  221: "Handle blocked start and end cells before counting paths.",
  229: "Trace an ambiguous prefix and explain why both choices matter.",
  233: "Model holding and selling without charging the fee twice.",
  88: "Bound the heap by the number of inputs and test an empty chain.",
  40: "Explain how duplicate requirements affect window contraction.",
  134: "Prove both heap invariants after every insertion.",
  160: "Distinguish a path returned to a parent from the best complete path.",
  77: "Explain why one left-to-right pass fails on descending ratings.",
  115: "Trace equal heights and explain the final stack flush.",
  119: "Trace nested expressions, unary signs and whitespace.",
};
for (const [
  key,
  [ids, exercise, topic, designGoal, storyGoal],
] of Object.entries(extensions)) {
  const rounds = ids.map((n, i) =>
    coding(
      "rc-" + String(n).padStart(3, "0"),
      [25, 30, 35, 35, 40, 45][i],
      prompts[n],
    ),
  );
  companies[key].practice = [
    ...rounds,
    design(exercise, designGoal),
    story(topic, storyGoal),
  ];
}

export function stepDone(data, step) {
  if (step.kind === "coding")
    return !!data.attempts?.some(
      (a) => a.id === step.id && independentSolve(a),
    );
  if (step.kind === "design")
    return !!data.designs?.some(
      (d) => d.id === step.id && d.complete && d.checks?.every(Boolean),
    );
  return !!data.stories?.some((s) => s.topic === step.id && completeStory(s));
}
