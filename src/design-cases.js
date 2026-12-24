// Traffic is requests in one stated interval. Storage counts new retained records per day.
export const cases = {
  links: {
    path: [
      "Browser",
      "Redirect API",
      "Link mappings",
      "GET /{code}",
      "Resolve code",
    ],
    load: ["redirects per day", 1e9, 86400, 5, 1e7, 500],
    operation:
      "Create a short link with an optional expiry. Retrying the same request must return the same code.",
    api: "POST /links · Send destination, expiresAt and an idempotency key. Return 201 with the code, replay the result on retry and reject a conflicting reuse of the key.",
    lookup: "Resolve one code and its expiry without scanning destinations.",
    db: "Use code as a unique key. Store destination, expiry and revocation time. A separate unique owner and request key protects retries.",
    event:
      "A popular link is revoked while one region loses its connection to the source of truth.",
    choices: [
      [
        "Serve cached redirects",
        "Reads remain fast, but a revoked link can still redirect. Bound cache age and refuse to refresh from stale replicas. How long can that risk last?",
      ],
      [
        "Require fresh validation",
        "A disconnected region must refuse requests. Explain the impact on availability and how you would measure that loss.",
      ],
    ],
  },
  queue: {
    path: [
      "Campaign",
      "Enqueue API",
      "Delivery jobs",
      "Submit batch",
      "Persist job",
    ],
    load: ["messages in a campaign minute", 1e6, 60, 1, 2e7, 1000],
    operation:
      "Accept a notification for asynchronous delivery and allow retries after a lost acknowledgement.",
    api: "POST /messages · Include recipient, template and client request ID. Return 202 with a status URL only after durable admission. Replay the existing job for duplicates.",
    lookup: "List due retries by shard, ordered by scheduled time.",
    db: "Keep job ID unique, enforce uniqueness on tenant and request ID, and index pending jobs by shard, next attempt and job ID.",
    event: "A push provider times out after possibly accepting the message.",
    choices: [
      [
        "Retry the job",
        "This improves delivery but risks duplicates. What key will the provider honor and for how long?",
      ],
      [
        "Stop on uncertain results",
        "You avoid a second send but risk losing the first. Explain how to reconcile provider receipts and expose unknown status.",
      ],
    ],
  },
  seats: {
    path: [
      "Ticket buyer",
      "Hold service",
      "Seat inventory",
      "Hold seat",
      "Claim if free",
    ],
    load: ["hold requests in the opening minute", 1e5, 60, 2, 3e5, 800],
    operation:
      "Reserve a particular seat for one customer. A concurrent request for that seat must lose.",
    api: "POST /events/{id}/holds · Include seat, customer and request ID. Return 201 with hold ID and expiry or 409 if unavailable. Replay a successful retry.",
    lookup: "Find a seat for one event and prevent multiple live owners.",
    db: "Key the seat row by event and seat. Store hold owner and deadline. Use a conditional transition against the current state and a separate index for expiry cleanup.",
    event:
      "Cached seat maps still show available seats that have already been reserved.",
    choices: [
      [
        "Cache the seat map",
        "Browsing scales, but buyers can lose the final claim. Where will you revalidate and how will you report conflicts?",
      ],
      [
        "Read inventory directly",
        "You reduce stale displays at the cost of contention. A read still cannot reserve the seat. How do you protect the write path?",
      ],
    ],
  },
  dispatch: {
    path: [
      "Courier app",
      "Assignment API",
      "Assignments",
      "Accept offer",
      "Claim job",
    ],
    load: ["orders per day", 4e6, 86400, 6, 4e6, 2000],
    operation:
      "Accept an offer while protecting both courier and order from competing assignments.",
    api: "POST /offers/{id}/acceptances · Authenticate the courier, include a request key and return 201 with the assignment. Replay the same result or reject a competing claim with 409.",
    lookup:
      "Find a courier’s live job while enforcing at most one active assignment on each side.",
    db: "Key by assignment ID with unique active indexes for courier and order. Check offer expiry and claim both records atomically.",
    event: "Couriers are scarce, and customers abandon slow matches.",
    choices: [
      [
        "Offer to one courier at a time",
        "You reduce conflicts but wait for successive timeouts. Set a deadline and an escalation rule.",
      ],
      [
        "Offer to several couriers",
        "You reduce waiting but create competing claims. Show how one winner commits and how the other phones learn they lost.",
      ],
    ],
  },
  feed: {
    path: [
      "Reader",
      "Timeline API",
      "Inbox index",
      "Next page",
      "Read before cursor",
    ],
    load: ["page requests per day", 24e7, 86400, 4, 8e6, 1500],
    operation:
      "Read a page of posts for the signed-in user. A new post arrives before the second request.",
    api: "GET /feed · Accept a bounded limit and opaque cursor. Return 200 with visible items and a next cursor. Return 400 for invalid cursors and bind cursors to their owner.",
    lookup: "Read the next 20 entries in a user’s inbox in stable time order.",
    db: "Partition by recipient and sort by creation time and post ID. Seek below the last pair and verify visibility before returning each item.",
    event: "An account with ten million followers publishes a post.",
    choices: [
      [
        "Push to every inbox",
        "Reads become cheap, but fan-out can block unrelated authors. Bound worker concurrency and measure delivery lag.",
      ],
      [
        "Merge on read",
        "Writes stay small, but reads can fan out. Bound the number of sources and explain how the cursor spans streams.",
      ],
    ],
  },
  metrics: {
    path: [
      "Agent",
      "Ingestion API",
      "Event log",
      "Send batch",
      "Durable append",
    ],
    load: ["samples per day", 2e9, 86400, 3, 2e9, 100],
    operation:
      "Upload a batch of measurements. An agent may retry if the response is lost.",
    api: "POST /batches · Send a batch ID, series, event times and values. Return 202 after durable admission, replay on a matching retry and return 429 with retry guidance on quota exhaustion.",
    lookup: "Read one tenant’s series over a bounded time interval.",
    db: "Partition by tenant, series and day. Sort by event time and sample ID. Track recently processed batch IDs separately to avoid double counting.",
    event: "A dashboard must update quickly while samples arrive late.",
    choices: [
      [
        "Finalize each minute immediately",
        "Results appear quickly but exclude late samples. What correction or completeness indicator will users see?",
      ],
      [
        "Wait for a watermark",
        "Longer waits improve completeness at the cost of freshness. Pick a delay and define the policy for even later events.",
      ],
    ],
  },
  config: {
    path: [
      "Operator",
      "Release API",
      "Revision store",
      "Publish flag",
      "Compare revision",
    ],
    load: ["flag evaluations per day", 9e8, 86400, 5, 1e5, 2500],
    operation:
      "Update one flag while preventing a stale editor from overwriting a newer revision.",
    api: "PUT /flags/{id} · Require If-Match and a complete rule set. Return 200 with the new ETag or 412 for a stale revision. Read back after a lost response.",
    lookup:
      "Retrieve the current rule and preserve prior versions for an audit.",
    db: "Key immutable revisions by flag and version. Atomically advance a current-version pointer only when its previous value matches.",
    event: "A region is isolated while a risky feature is being disabled.",
    choices: [
      [
        "Keep last known values",
        "Service continues but the feature may stay active for the entire outage. Which flags can tolerate this?",
      ],
      [
        "Expire the local rule",
        "A lease bounds stale activation but can disable healthy features. Explain how you choose the safe default and renewal interval.",
      ],
    ],
  },
};
