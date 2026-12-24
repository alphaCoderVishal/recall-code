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

export function designList(data) {
  return `<div class="prep"><div class="page-heading"><div><div class="eyebrow kicker">DESIGN STUDIO</div><h1>Practice design interviews</h1><p>Build a diagram, test your estimates and explain what happens when a system fails.</p></div></div>
 <div class="design-grid">${["System design", "Low-level design"]
   .map(
     (kind) =>
       `<section><h2>${kind}</h2>${exercises
         .filter((t) => t.kind === kind)
         .map((t) => {
           const saved = data.designs?.find((x) => x.id === t.id);
           return `<article class="sheet"><div class="split"><h2>${t.title}</h2><span class="badge">${saved?.complete ? `${designStatus(saved)} · ${saved.checks.filter(Boolean).length}/3 self-checks` : saved ? "In progress" : "3 checkpoints"}</span></div><p>${t.brief}</p>${t.kind === "System design" ? `<small class="design-drills">${saved?.lab ? "Drills started" : "Capacity · API · Database · Trade-offs"}</small>` : ""}<button data-action="design-open" data-id="${t.id}">${saved?.complete ? "Review exercise" : saved ? "Resume exercise" : "Start exercise"}</button></article>`;
         })
         .join("")}</section>`,
   )
   .join("")}</div></div>`;
}
export function designExercise(data, id, esc, draft) {
  const task = exercises.find((t) => t.id === id);
  if (!task) return designList(data);
  const saved = draft ?? data.designs?.find((x) => x.id === id);
  return `<div class="prep exercise"><div class="page-heading"><div><div class="eyebrow kicker">${task.kind}</div><h1>${task.title}</h1><p>${task.brief}</p></div><button data-action="navigate" data-value="design">All exercises</button></div>
 <section class="sheet"><h2>What to deliver</h2><p>${esc(task.goal)}</p><p class="muted small">State any assumptions. Use the three prompts below to describe your design, justify one trade-off and test a failure case.</p></section>
 <form id="design-form" data-id="${task.id}" data-lab="${esc(JSON.stringify(saved?.lab ?? null))}" data-diagram="${esc(JSON.stringify(saved?.diagram ?? null))}">
 <section class="sheet diagram-panel">
 <div class="diagram-heading"><span class="diagram-mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="2" width="8" height="6" rx="1.5"/><path d="M12 8v4M5 16v-4h14v4"/><rect x="1.5" y="16" width="7" height="6" rx="1.5"/><rect x="15.5" y="16" width="7" height="6" rx="1.5"/></svg></span>
 <div><h2>Architecture diagram</h2><span class="muted small" id="diagram-info">Connect components and explain how they work together.</span></div>
 <button type="button" data-action="diagram-open">${saved?.diagram ? "Edit diagram" : "Draw diagram"}</button></div>
 <div id="diagram-preview"></div></section>
 ${task.kind === "System design" ? `<section class="sheet" id="design-lab">Loading practice drills…</section>` : ""}
 ${task.steps
   .map(
     (
       [title, prompt, criterion, example],
       i,
     ) => `<section class="sheet"><h2>${i + 1}. ${title}</h2><label>${prompt}<textarea maxlength="4000" name="answer" placeholder="Sketch interfaces, data flow or pseudocode…">${esc(saved?.answers[i])}</textarea></label>
 <details ${saved?.complete ? "open" : ""}><summary>Compare with a sample answer</summary><p>${example}</p></details>
 <label class="check"><input type="checkbox" name="check" value="${i}" ${saved?.checks[i] ? "checked" : ""}>${criterion}</label></section>`,
   )
   .join("")}
 <div class="sheet"><h2 id="design-score" aria-live="polite"></h2><details id="design-feedback" ${saved?.feedbackReviewed ? "open" : ""}><summary>Review checkpoint feedback</summary>
 <p class="small muted">Local word matching can miss alternative designs. Compare each answer with its sample, then tick the criteria you meet. All three checks earn track credit.</p>
 <ol></ol><label class="check"><input type="checkbox" name="feedback-reviewed" ${saved?.feedbackReviewed ? "checked" : ""}>I reviewed this feedback against all three answers</label></details><p id="design-autosave" class="small muted" aria-live="polite">${draft ? "Restored a draft from this tab." : "Changes autosave in this tab."}</p><div class="actions"><button data-action="design-save">Save draft</button><button class="primary" data-action="design-complete">Finish exercise</button></div></div></form></div>`;
}
export function scoreDesign(form) {
  const done = [...form.querySelectorAll('[name="answer"]')].filter((t) =>
    t.value.trim(),
  ).length;
  const checks = form.querySelectorAll("[name=check]:checked").length;
  const review = form.querySelector("[name=feedback-reviewed]");
  review.disabled = done !== 3 || checks !== 3;
  if (review.disabled) review.checked = false;
  const task = exercises.find((t) => t.id === form.dataset.id);
  form.querySelector("#design-feedback ol").innerHTML = designFeedback(
    task,
    [...form.querySelectorAll("[name=answer]")].map((t) => t.value),
  );
  form.querySelector("#design-score").textContent =
    `${done}/3 answered · ${checks}/3 criteria met`;
}
export function readDesign(form, complete = false) {
  const result = {
    id: form.dataset.id,
    ...(form.dataset.lab && form.dataset.lab !== "null"
      ? { lab: JSON.parse(form.dataset.lab) }
      : {}),
    ...(form.dataset.diagram && form.dataset.diagram !== "null"
      ? { diagram: JSON.parse(form.dataset.diagram) }
      : {}),
    answers: [...form.querySelectorAll("[name=answer]")].map((t) => t.value),
    checks: [...form.querySelectorAll("[name=check]")].map((t) => t.checked),
    ...(form.querySelector("[name=feedback-reviewed]")?.checked
      ? { feedbackReviewed: true }
      : {}),
    complete,
  };
  return validDesign([result]) ? result : null;
}
export function saveDesign(data, form, complete) {
  const result = readDesign(form, complete);
  if (!result) return null;
  return {
    ...data,
    designs: [
      ...(data.designs ?? []).filter((x) => x.id !== result.id),
      result,
    ],
  };
}
