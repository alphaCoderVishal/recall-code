// A checkpoint always pairs the candidate prompt with one criterion and a worked alternative.
export const scenarios = [
  {
    id: "dispatch",
    kind: "System design",
    title: "Courier dispatch",
    brief:
      "Match 4 million daily orders to couriers. A courier may have only one active assignment and offers expire in 20 seconds.",
    goal: "Get a nearby courier to accept a job despite delayed location updates, concurrent offers and a busy dinner rush. Explain when an order becomes visible as assigned.",
    steps: [
      [
        "Find candidates",
        "Describe the location index, update cadence and search radius. What changes near a cell boundary?",
        "I bounded search cost and considered stale or neighboring locations.",
        "Index available couriers by geographic cell and query adjacent cells before widening the radius. Filter by freshness and rerank by estimated travel time.",
      ],
      [
        "Claim a delivery",
        "Two phones accept the same job. Describe a winning write, the losing response and what happens on retry.",
        "I protected the order and courier in one operation and made retries safe.",
        "In one transaction, require a live offer and reserve both order and courier. Enforce unique active assignments on each. Return the same assignment for the same acceptance key and conflict for a competing claim.",
      ],
      [
        "Recovery",
        "The courier loses connectivity just after accepting. When can you safely reassign?",
        "I distinguished an expired offer from a confirmed assignment.",
        "Confirm using the durable assignment record. Reconcile by order ID on reconnect. Require explicit release or an audited cancellation before reassigning, and invalidate the old assignment version.",
      ],
    ],
  },
  {
    id: "feed",
    kind: "System design",
    title: "Activity feed",
    brief:
      "Deliver a reverse chronological feed with 8 million posts and 240 million page requests per day. Some creators have 10 million followers.",
    goal: "Return 20 items per page. Preserve ordering while new posts arrive, keep the first page fast and enforce visibility changes.",
    steps: [
      [
        "Stable paging",
        "Define the feed API. How do you handle two posts with the same timestamp and a new post between pages?",
        "I supplied a deterministic cursor and a tie breaker.",
        "Sort by descending creation time and ID. Encode both in an opaque cursor and fetch strictly older rows. Carry a snapshot boundary if clients need repeatable reads.",
      ],
      [
        "Fan-out",
        "A creator posts during peak traffic. Compare distributing IDs to followers with merging timelines on read.",
        "I estimated write amplification and bounded the read path.",
        "Queue ordinary posts into follower inboxes. For high fan-out authors, merge recent IDs on read and deduplicate by post ID. Monitor queue lag and merge latency.",
      ],
      [
        "Privacy change",
        "A private post is still in users’ cached timelines. What must be checked before rendering?",
        "I checked current authorization separately from ordering.",
        "Treat cached IDs as candidates. Check current visibility when fetching content, remove stale entries asynchronously and withhold private content when authorization is unavailable.",
      ],
    ],
  },
  {
    id: "metrics",
    kind: "System design",
    title: "Service metrics pipeline",
    brief:
      "Ingest 2 billion measurements a day from 50,000 hosts. Dashboards graph one-minute averages. Data can arrive ten minutes late.",
    goal: "Make recent measurements queryable within a minute under normal load. Decide how to handle repeated batches and keep a single tenant from crowding others out.",
    steps: [
      [
        "Ingestion",
        "Design the write API and acknowledgement boundary. What should a producer do when a batch times out?",
        "I described durable admission and retry identity.",
        "Append validated batches to a replicated log with a tenant and stable batch ID. Acknowledge after durable admission. Deduplicate on processing within a documented retry horizon.",
      ],
      [
        "Windowing",
        "How do you handle out-of-order samples, late updates and daily aggregates?",
        "I used event time and avoided averaging unweighted averages.",
        "Accumulate sum and count per series and event-time minute. Revise recent windows on late data, then finalize with a watermark. Combine sums and counts for longer periods.",
      ],
      [
        "Overload",
        "One tenant starts using request IDs as labels. How do you protect the other tenants?",
        "I limited series creation and made dropped data visible.",
        "Apply per-tenant series quotas and label allowlists before admission. Reject invalid dimensions with actionable errors and measure rejected samples by tenant.",
      ],
    ],
  },
  {
    id: "config",
    kind: "System design",
    title: "Feature flag rollout",
    brief:
      "Publish 100,000 configuration revisions each day to services across three regions handling 900 million flag evaluations daily.",
    goal: "Roll a feature out to a stable 5% of accounts, then disable it during a regional outage. Specify which changes may lag and how to measure propagation.",
    steps: [
      [
        "Publish",
        "Two operators edit the same flag. What prevents an accidental overwrite?",
        "I defined a versioned write and an audit trail.",
        "Require a matching revision on update. Reject stale writes and atomically record an immutable revision, actor and reason. Roll back by publishing a new revision.",
      ],
      [
        "Evaluate",
        "Clients must agree on the 5% cohort. Which inputs should they use and what if updates arrive out of order?",
        "I described stable assignment and monotonic updates.",
        "Use the same deterministic bucket function of account and flag across clients. Apply only higher revisions and fetch a full snapshot if a delta is missing.",
      ],
      [
        "Emergency stop",
        "A region cannot receive updates. Define the worst delay for a kill switch and the cost of that guarantee.",
        "I chose a safe default and explained the availability cost.",
        "Expire short leases for risky features against a trusted clock. Default to disabled when stale, and alert on the oldest applied revision. Less risky flags may retain cached values longer.",
      ],
    ],
  },
  {
    id: "limiter",
    kind: "Low-level design",
    title: "Tenant rate limiter",
    brief:
      "Allow a burst of 30 calls per tenant and replenish ten permits per second in a single process.",
    goal: "Design an injectable clock, a concurrency-safe acquire operation and bounded state for inactive tenants.",
    steps: [
      [
        "Interface",
        "What does acquire return for a batch request larger than the bucket?",
        "I defined costs, limits and retry behavior.",
        "Reject costs above capacity as invalid. For smaller requests return an allow decision and a retry delay derived from missing tokens.",
      ],
      [
        "State",
        "How do two threads handle the last token?",
        "I made refill and debit atomic.",
        "Under a per-tenant lock, refill using monotonic elapsed time, clamp to capacity and debit only if affordable. Retain fractional tokens.",
      ],
      [
        "Cleanup",
        "An idle tenant returns just as its bucket is removed. How do you test this?",
        "I addressed stale references and used deterministic time.",
        "Evict only fully replenished idle buckets. Serialize eviction and acquisition for a key. Test a boundary refill and a race using a fake clock and barriers.",
      ],
    ],
  },
  {
    id: "cart",
    kind: "Low-level design",
    title: "Shopping cart pricing",
    brief:
      "Apply quantity discounts and one coupon to a cart. Customers need an itemized receipt that supports partial returns.",
    goal: "Define deterministic pricing, rounding and policy boundaries. Keep settled orders stable when promotion rules change.",
    steps: [
      [
        "Model",
        "Which values belong to the product, line, discount and receipt?",
        "I separated immutable prices from mutable cart state.",
        "Keep currency and integer minor units together. Snapshot the unit price and rule version on the finalized line and reject mixed currencies.",
      ],
      [
        "Compose rules",
        "A coupon and a volume discount both apply. Define the ordering and tie breaking.",
        "I described an explicit policy with a deterministic result.",
        "Apply eligible line rules before a capped order coupon. Allocate the coupon proportionally with largest remainders and a stable line ID tie breaker.",
      ],
      [
        "Refund",
        "One out of three identical items is returned after a price change. Which amount is returned?",
        "I conserved the original total across repeated returns.",
        "Allocate the original net amount to individual units at settlement and track returned units. Refund only their saved allocations and deduplicate the return ID.",
      ],
    ],
  },
];
