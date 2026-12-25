import { scenarios } from "./design-scenarios.js";
import { validDiagram } from "./diagram.js";
// Each checkpoint includes a follow-up constraint and a concrete review criterion.
export const exercises = [
  {
    id: "links",
    kind: "System design",
    title: "Short links",
    brief:
      "Design a link shortener for 10 million new links and 1 billion redirects daily. Creators may expire links.",
    goal: "Design the create and redirect flows, including custom expiry and revocation. A redirect should normally take under 100 ms. Explain how you would measure that target and what changes during an outage.",
    steps: [
      [
        "Scope & estimates",
        "Estimate peak redirect traffic at 5× average. Define the create and redirect APIs.",
        "I calculated peak requests per second and specified invalid and expired link behavior.",
        "1 billion / 86,400 × 5 is about 58,000 reads per second. POST /links can return a code. GET /{code} returns a redirect, 404 or 410.",
      ],
      [
        "Storage & reads",
        "Sketch the path from the edge to storage. Two writers may choose the same code.",
        "I explained unique allocation, the primary key and cache misses.",
        "A conditional insert keyed by code can retry collisions. Cache popular mappings and check expiresAt before redirecting.",
      ],
      [
        "Failure drill",
        "A creator revokes a viral link while one region is offline. What guarantee can you offer?",
        "I bounded stale reads and explained the availability cost.",
        "Short cache lifetimes bound staleness only with a fresh source. For strict revocation use authoritative reads or fail closed during a partition. Avoid permanent redirects.",
      ],
    ],
  },
  {
    id: "queue",
    kind: "System design",
    title: "Notification delivery",
    brief:
      "Send email and push notifications for 20 million users. A campaign may enqueue one million messages in a minute.",
    goal: "Define how a client submits a message and checks its status. Preserve urgent password resets during a campaign, honor opt-outs and explain what a retry means when delivery is uncertain.",
    steps: [
      [
        "Contract & load",
        "Define the enqueue contract and calculate peak ingestion. How do recipients opt out?",
        "I separated accepted from delivered and checked user preferences.",
        "Plan for roughly 16,700 messages per second. Return a job ID on durable acceptance. Recheck preferences just before sending.",
      ],
      [
        "Delivery path",
        "Draw the queues, workers, storage and provider boundaries. One channel is slow.",
        "I isolated channel capacity and handled backpressure.",
        "Use per-channel queues with provider rate limits. Scale consumers on oldest message age. Preserve capacity for transactional traffic.",
      ],
      [
        "Failure drill",
        "The provider accepts a message but times out before replying. What happens next?",
        "I addressed duplicate sends, retries and recovery.",
        "Use provider idempotency keys when supported. Reconcile uncertain deliveries, cap retries with jitter and route failures to a dead-letter queue.",
      ],
    ],
  },
  {
    id: "seats",
    kind: "System design",
    title: "Ticket reservations",
    brief:
      "A ticket sale opens for 30,000 seats. Up to 100,000 customers may compete for the same section.",
    goal: "Design a flow from seat selection through payment and confirmation. A seat can be sold once. Specify when holds expire, what the losing buyer sees and how delayed payments are handled.",
    steps: [
      [
        "State & invariants",
        "Define seat states, hold duration and API responses for competing customers.",
        "I specified who owns a hold, when it expires and how contention is resolved.",
        "Transition available → held → sold using conditional updates with an owner token and authoritative deadline. Return a conflict for losing requests.",
      ],
      [
        "Payment boundary",
        "A payment callback arrives twice, after the hold expired. How do you reconcile it?",
        "I checked callback identity and defined compensation for stale holds.",
        "Deduplicate payment events. Confirm conditionally on a live matching hold. Void or refund a charge if the seat is no longer available.",
      ],
      [
        "Traffic spike",
        "Sketch how you handle launch traffic and identify the first bottleneck.",
        "I separated availability reads from writes and proposed an overload signal.",
        "Use a waiting room, cached seat maps and authoritative writes. Watch lock waits and rejection rates on hot partitions.",
      ],
    ],
  },
  {
    id: "parking",
    kind: "Low-level design",
    title: "Parking garage",
    brief:
      "Model a garage with multiple entry gates, car and motorcycle spaces and time-based pricing.",
    goal: "Show the public operations and a vehicle’s journey from entry to paid exit. Allocate a compatible space once, issue a ticket and explain when that space becomes available again.",
    steps: [
      [
        "Objects & contracts",
        "Outline the classes and methods for entry, exit and fee calculation.",
        "I assigned clear ownership of spot availability, tickets and fees.",
        "A garage service coordinates a spot repository, ticket store and pricing policy. Tickets reference stable spot and vehicle IDs.",
      ],
      [
        "State transitions",
        "Two gates request the last space. Show the critical section and failure handling.",
        "I prevented double allocation and covered ticket creation failures.",
        "Reserve using a transaction or conditional update. Create a ticket in the same transaction or release failed reservations.",
      ],
      [
        "Change request",
        "Add weekend pricing and a lost-ticket fee. Which tests protect existing behavior?",
        "I separated policy changes from allocation and tested boundary times.",
        "Inject a clock and pricing strategy. Test a stay crossing midnight, repeated exit, missing ticket and a full lot.",
      ],
    ],
  },
  {
    id: "cache",
    kind: "Low-level design",
    title: "LRU cache",
    brief:
      "Build a capacity-bounded key-value cache with constant-time average lookups and updates.",
    goal: "Sketch the get and put operations. A successful read or write makes a key the most recently used. When adding a new key to a full cache, evict the least recently used key. Explain your behavior for misses.",
    steps: [
      [
        "Public API",
        "Define get and put contracts, including misses, null values and zero capacity.",
        "I documented behavior for missing keys, replacements and invalid sizes.",
        "Reject invalid capacity at construction. Use an explicit miss result or disallow null values. Updates refresh recency.",
      ],
      [
        "Internal structure",
        "Show how reads and writes change object references. Trace put(A), put(B), get(A), put(C) at capacity two.",
        "I described the index, ordering invariant and eviction of B.",
        "A map indexes doubly linked nodes. Promote A on access. Remove B from both structures before inserting C.",
      ],
      [
        "Change request",
        "Two threads update the same key while a third evicts. What is the smallest safe synchronization boundary?",
        "I synchronized map and order changes together and proposed a test.",
        "A single lock around both operations is a simple baseline. Reads mutate recency too. Stress-test map and list size consistency.",
      ],
    ],
  },
  {
    id: "lift",
    kind: "Low-level design",
    title: "Elevator controller",
    brief:
      "Design an elevator bank for a 20-floor building. Hall requests include direction. Cabin requests include destination.",
    goal: "Walk through a hall call from request to pickup, then a cabin request to arrival. Account for duplicate calls, cars moving in opposite directions and a car leaving service.",
    steps: [
      [
        "Responsibilities",
        "Model a request, a car, dispatch policy and door controller.",
        "I distinguished hall calls from car stops and separated dispatch from actuation.",
        "Let a dispatcher choose a car. Each car owns its ordered stops and reacts to door and floor events.",
      ],
      [
        "State machine",
        "Trace a request during descent and a door obstruction at arrival. State the safety invariants.",
        "I described legal transitions and blocked motion while doors are open.",
        "Use explicit moving, stopped, opening, open and closing states. Reopen on obstruction and require a closed-door confirmation before moving.",
      ],
      [
        "Change request",
        "A car goes out of service at rush hour. How are outstanding requests handled?",
        "I considered reassignment, duplicates and starvation.",
        "Exclude unavailable cars, requeue unserved hall calls by ID, track waiting time and test repeated outage events.",
      ],
    ],
  },
  ...scenarios,
];
const labFields = [
  "rps",
  "gb",
  "endpoint",
  "payload",
  "response",
  "key",
  "index",
  "reason",
  "signal",
];
const labChoices = {
  surge: ["base", "double"],
  copies: ["three", "one"],
  choice: ["", "0", "1"],
};
function validLab(lab) {
  return (
    lab &&
    typeof lab === "object" &&
    !Array.isArray(lab) &&
    Object.entries(lab).every(
      ([k, v]) =>
        typeof v === "string" &&
        (labFields.includes(k)
          ? v.length <= (["gb", "rps"].includes(k) ? 18 : 400)
          : Object.hasOwn(labChoices, k) && labChoices[k].includes(v)),
    )
  );
}
export function validDesign(records) {
  return (
    Array.isArray(records) &&
    records.length <= exercises.length &&
    new Set(records.map((x) => x?.id)).size === records.length &&
    records.every((r) => {
      const task = exercises.find((t) => t.id === r?.id);
      return (
        task &&
        (r.lab === undefined ||
          (task.kind === "System design" && validLab(r.lab))) &&
        (r.diagram === undefined || validDiagram(r.diagram)) &&
        Array.isArray(r.answers) &&
        r.answers.length === task.steps.length &&
        r.answers.every((a) => typeof a === "string" && a.length <= 4000) &&
        Array.isArray(r.checks) &&
        r.checks.length === task.steps.length &&
        r.checks.every((c) => typeof c === "boolean") &&
        (r.feedbackReviewed === undefined ||
          (r.feedbackReviewed === true &&
            r.checks.every(Boolean) &&
            r.answers.every((a) => a.trim()))) &&
        typeof r.complete === "boolean" &&
        (!r.complete || r.answers.every((a) => a.trim()))
      );
    })
  );
}
export function designStatus(record) {
  if (!record?.complete) return "In progress";
  if (!record.checks.every(Boolean)) return "Submitted";
  return record.feedbackReviewed ? "Reviewed with feedback" : "Self-reviewed";
}

export function designFeedback(task, answers) {
  const prompts = [
    "Which assumption would change your answer most?",
    "Walk through one request and identify the state that changes.",
    "Describe a failure and how you would test recovery.",
  ];
  return task.steps
    .map(([title, prompt, criterion], i) => {
      const words = answers[i].toLowerCase().match(/[a-z0-9]+/g) ?? [];
      const terms = criterion.toLowerCase().match(/[a-z0-9]+/g) ?? [];
      const matches = [
        ...new Set(
          terms.filter(
            (word) =>
              !/^(?:i|a|an|the|of|to|and|or|if|for|in|is|on|with|my|how|what|when|that|can|by|at|from|each|explained|described|specified|included|defined)$/.test(
                word,
              ) && words.includes(word),
          ),
        ),
      ];
      const advice = !answers[i].trim()
        ? prompt
        : matches.length
          ? "Shared terms (" + matches.join(", ") + "). " + prompts[i]
          : "No shared rubric terms found. Explain your choice in your own words or check the sample.";
      return `<li><strong>${title}</strong> · ${advice}<br>Check against “${criterion}”</li>`;
    })
    .join("");
}
