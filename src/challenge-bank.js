// Each case specifies a scenario, an answer and two distractors.
// The tier is assigned before scheduling so every daily set progresses.
export function bank() {
  const rows = [];
  function group(topic, prompt, why, tier, items) {
    for (const [code, right, a, b] of items) {
      const q = [topic, prompt, code, ...[right, a, b].map(String), why];
      rows.push({ q, tier });
    }
  }
  group(
    "SQL",
    "How many rows match?",
    "Comparisons to NULL yield unknown. WHERE keeps only true predicates.",
    0,
    [
      ["x = [1, NULL, 2]\nWHERE x <> 1", 1, 2, 3],
      ["x = [0, NULL, 0, 1]\nWHERE NOT (x = 0)", 1, 2, 3],
      ["x = [NULL, NULL, 3]\nWHERE x = NULL", 0, 2, 1],
      ["x = [1, 2, NULL]\nWHERE x NOT IN (1, NULL)", 0, 1, 2],
      ["x = [2, NULL, 3]\nWHERE x IS NULL OR x > 2", 2, 1, 3],
    ],
  );
  group(
    "SQL",
    "What is the result?",
    "COUNT(*) includes every row. Other aggregates ignore NULL. DISTINCT removes repeated values.",
    0,
    [
      ["x = [2, 2, NULL]\nSELECT COUNT(x)", 2, 3, 1],
      ["x = [5, NULL, 5, 7]\nCOUNT(DISTINCT x)", 2, 3, 4],
      ["x = [NULL, NULL]\nCOUNT(*)", 2, 0, "NULL"],
      ["x = [2, NULL, 6]\nAVG(x)", 4, 8, 2.67],
      ["x = [NULL, NULL]\nSUM(x)", "NULL", 0, 2],
    ],
  );
  group(
    "SQL",
    "How many output rows?",
    "Each equal pair produces a row. A left join also preserves unmatched left rows. NULL keys do not match with equality.",
    1,
    [
      ["Left [1,1], right [1,1,1]\nINNER JOIN on equal keys", 6, 3, 2],
      ["Left [1,2], right [1,1]\nLEFT JOIN on equal keys", 3, 2, 4],
      ["Left [NULL,2], right [NULL,2]\nINNER JOIN on equal keys", 1, 0, 2],
      ["Left [2,2,3], right [3,3]\nLEFT JOIN on equal keys", 4, 2, 3],
      ["Left [1,3], right [2,4]\nLEFT JOIN on equal keys", 2, 0, 4],
    ],
  );
  group(
    "SQL",
    "What value does the last row receive?",
    "RANK skips positions after ties. DENSE_RANK counts distinct values. ROW_NUMBER counts rows.",
    1,
    [
      ["ORDER BY x ASC: 1 1 2\nRANK()", 3, 2, 1],
      ["ORDER BY x ASC: 2 2 5 5\nDENSE_RANK()", 2, 3, 4],
      ["ORDER BY x ASC: 1 2 2\nROW_NUMBER()", 3, 2, 1],
      ["ORDER BY x ASC: 4 4 4\nRANK()", 1, 2, 3],
      ["ORDER BY x ASC: 2 3 3 4 4\nRANK()", 4, 3, 5],
    ],
  );
  group(
    "Graphs",
    "How many vertices can A reach, including itself?",
    "Follow outgoing edges only. Count each visited vertex once even when there is a cycle.",
    0,
    [
      ["A → B, C → B", 2, 3, 1],
      ["A → B → C → A, D → A", 3, 4, 2],
      ["A → B, A → C, B → C", 3, 4, 2],
      ["B → A, C → A", 1, 2, 3],
      ["A → B → C, C → D, B → D", 4, 5, 3],
    ],
  );
  group(
    "Graphs",
    "What is the shortest distance from A to D?",
    "Use the fewest edges for unit weights. For weighted paths compare total cost, including indirect routes.",
    1,
    [
      ["Unit edges: A → B → D\nA → C → B", 2, 3, 1],
      ["A → D costs 9\nA → B costs 2\nB → D costs 3", 5, 9, 3],
      ["Unit edges: D → A → B → C", "Unreachable", 1, 3],
      ["A → D costs 4\nA → B costs 3\nB → D costs 2", 4, 5, 2],
      ["Unit edges: A → B → C → D\nC → A", 3, 4, 2],
    ],
  );
  group(
    "Graphs",
    "How many valid topological orders exist?",
    "A source can be chosen first. Remove it, update incoming counts and branch for each remaining choice. A directed cycle prevents a full order.",
    2,
    [
      ["A → B, A → C", 2, 1, 3],
      ["A → B → C → A", 0, 1, 3],
      ["A → B → C → D", 1, 0, 4],
      ["A → C, B → C, C → D", 2, 4, 1],
      ["A → B, C isolated", 3, 6, 2],
    ],
  );
  group(
    "Graphs",
    "How many connected components remain?",
    "Begin with one set per vertex. Only a union of two different sets decreases the count.",
    0,
    [
      ["Vertices 1..5\nEdges 12, 23, 31", 3, 2, 1],
      ["Vertices 1..4\nEdges 12, 34", 2, 1, 3],
      ["Vertices 1..4\nEdges 12, 23, 34", 1, 0, 2],
      ["Vertices 1..5\nEdges 11, 22", 5, 3, 4],
      ["Vertices 1..6\nEdges 12, 34, 56, 16", 2, 1, 3],
    ],
  );
  group(
    "Dynamic programming",
    "Maximum sum without choosing adjacent entries?",
    "At each index compare skipping it with taking it plus the best sum two steps back. Choosing nothing is allowed.",
    1,
    [
      ["[2, 7, 9, 3, 1]", 12, 11, 13],
      ["[5, 1, 1, 5]", 10, 6, 11],
      ["[-4, -1, -7]", 0, -1, -4],
      ["[6, 10, 6]", 12, 10, 16],
      ["[3, 2, 5, 10, 7]", 15, 13, 17],
    ],
  );
  group(
    "Dynamic programming",
    "Length of the strictly increasing subsequence?",
    "Keep the smallest tail for each length. Equal values replace an existing tail, and gaps are allowed.",
    1,
    [
      ["[2, 2, 2]", 1, 2, 3],
      ["[4, 1, 3, 2, 5]", 3, 2, 4],
      ["[5, 4, 3, 2]", 1, 0, 4],
      ["[0, 1, 0, 3, 2, 3]", 4, 3, 5],
      ["[1, 3, 2, 4, 4]", 3, 4, 5],
    ],
  );
  group(
    "Dynamic programming",
    "How many ways to make the target?",
    "Use each denomination any number of times. Process coins in the outer loop to count each combination once. There is one way to make zero.",
    2,
    [
      ["Coins [1,2], target 4", 3, 5, 4],
      ["Coins [2,4], target 7", 0, 2, 1],
      ["Coins [1,3,4], target 6", 4, 3, 5],
      ["Coins [2,5], target 0", 1, 0, 2],
      ["Coins [1,2,5], target 5", 4, 3, 9],
    ],
  );
  group(
    "Dynamic programming",
    "How many paths from top left to bottom right?",
    "Move right or down. A blocked cell contributes zero. Each open cell adds the counts from above and left.",
    2,
    [
      ["3 × 3 grid, center blocked", 2, 4, 6],
      ["2 × 3 grid, no blocks", 3, 2, 6],
      ["1 × 5 grid, middle blocked", 0, 1, 2],
      ["3 × 4 grid, no blocks", 10, 12, 6],
      ["4 × 4 grid, no blocks", 20, 16, 24],
    ],
  );
  group(
    "Concurrency",
    "What is the final counter?",
    "A read followed by a write is a compound operation. Trace the value each worker saw and the last write.",
    0,
    [
      ["Start 0. Both read 0.\nEach writes its read + 1.", 1, 2, 0],
      ["Start 3. Two atomic increments.", 5, 4, 3],
      ["A reads 4. B writes 10.\nA writes its read − 1.", 3, 9, 10],
      ["Start 2. A doubles under lock.\nThen B adds 3 under lock.", 7, 10, 5],
      ["A and B read 5.\nA writes 6. B writes 4.", 4, 5, 6],
    ],
  );
  group(
    "Concurrency",
    "Which outcome follows?",
    "A blocking lock cycle can deadlock. A consistent lock order prevents circular waiting. A try-lock can return immediately.",
    2,
    [
      [
        "A holds X, waits for Y.\nB holds Y, waits for X.\nNo timeouts.",
        "Deadlock",
        "Fair handoff",
        "Automatic rollback",
      ],
      [
        "A holds X. B calls tryLock(X).",
        "B fails immediately",
        "B owns X",
        "A releases X",
      ],
      [
        "A and B both lock X then Y.\nNo other locks.",
        "No circular wait",
        "Deadlock required",
        "Both own X",
      ],
      [
        "A locks a non-reentrant mutex\nthen locks it again, blocking.",
        "Self-deadlock",
        "Recursive success",
        "Automatic unlock",
      ],
      [
        "A waits for B to exit.\nB waits for A to exit.",
        "Deadlock",
        "A wins",
        "B wins",
      ],
    ],
  );
  group(
    "Concurrency",
    "Which operation avoids a race?",
    "Protect the whole invariant in one atomic operation or critical section. Independent reads and writes leave a gap.",
    1,
    [
      [
        "Create a key only if absent",
        "Atomic put-if-absent",
        "Read then put",
        "Sleep then put",
      ],
      [
        "Increment a shared counter",
        "Atomic fetch-add",
        "Volatile read then write",
        "Yield before write",
      ],
      [
        "Pop only if nonempty",
        "Lock check and pop together",
        "Lock only the check",
        "Check size twice",
      ],
      [
        "Replace only version 4",
        "Compare-and-swap",
        "Unconditional write",
        "Check then unlock",
      ],
      [
        "Release only my lease",
        "Atomic compare and delete",
        "Delete by name",
        "Read then delete later",
      ],
    ],
  );
  group(
    "Transactions",
    "Name the anomaly.",
    "Dirty reads see uncommitted writes. Nonrepeatable reads see changed rows. Phantoms change a predicate's result set. Lost updates overwrite concurrent work. Write skew breaks a shared constraint through separate writes.",
    1,
    [
      [
        "B reads A’s write.\nA rolls it back.",
        "Dirty read",
        "Phantom",
        "Lost update",
      ],
      [
        "Two readers edit balance 10.\nEach saves 11 instead of 12.",
        "Lost update",
        "Phantom",
        "Dirty read",
      ],
      [
        "A reads two different values for one row. Between reads\nB commits a change to that row.",
        "Nonrepeatable read",
        "Dirty read",
        "Lost update",
      ],
      [
        "A repeats a range query.\nB’s committed insert now appears.",
        "Phantom",
        "Dirty read",
        "Lost update",
      ],
      [
        "A and B see two doctors on duty.\nEach turns only themselves off.\nBoth commit under snapshot isolation.",
        "Write skew",
        "Dirty read",
        "Lost update",
      ],
    ],
  );
  group(
    "Transactions",
    "What is committed at the end?",
    "Rollback undoes uncommitted changes. Rolling back to a savepoint keeps earlier work in the transaction.",
    1,
    [
      ["x=2. BEGIN. x=9. ROLLBACK.", 2, 9, 0],
      ["x=1. BEGIN. x=3. SAVEPOINT s.\nx=5. ROLLBACK TO s. COMMIT.", 3, 1, 5],
      ["x=4. BEGIN. x=8. COMMIT.\nBEGIN. x=12. ROLLBACK.", 8, 12, 4],
      ["x=0. BEGIN. x+=3. x+=4. COMMIT.", 7, 3, 4],
      ["x=6. BEGIN. SAVEPOINT s.\nx=7. ROLLBACK TO s. COMMIT.", 6, 7, 0],
    ],
  );
  group(
    "Caching",
    "Initially empty LRU. Which key is evicted on the final access?",
    "An LRU cache promotes hits to most recently used. On a miss at capacity, remove the least recently touched key.",
    0,
    [
      ["Capacity 2. Read A B A C", "B", "A", "C"],
      ["Capacity 3. Read A B C A D", "B", "A", "C"],
      ["Capacity 2. Read X Y Z Y W", "Z", "Y", "X"],
      ["Capacity 3. Read A B C B D", "A", "B", "C"],
      ["Capacity 2. Read A B C D", "B", "A", "C"],
    ],
  );
  group(
    "Caching",
    "How many origin reads occur?",
    "Count misses. A fresh hit bypasses the origin. Singleflight shares a concurrent load within its scope.",
    1,
    [
      [
        "Cold key, 50 simultaneous misses.\nOne shared singleflight group.",
        1,
        50,
        0,
      ],
      ["10 readers all miss before a fill.\nNo request coalescing.", 10, 1, 0],
      ["Empty cache. Read A B A B.\nNo eviction or expiry.", 2, 4, 1],
      [
        "TTL 10s from fill. Instant reads\nat 0s, 9s, 11s. Initially empty.",
        2,
        1,
        3,
      ],
      [
        "Three processes, one cold key.\nEach has its own singleflight\nand 10 overlapping callers.",
        3,
        1,
        30,
      ],
    ],
  );
  group(
    "Distributed systems",
    "How many votes are needed at minimum for a strict majority?",
    "A strict majority needs floor(N/2) + 1 votes, so any two majorities intersect.",
    0,
    [3, 4, 5, 6, 9].map((n) => [
      n + " voting replicas",
      Math.floor(n / 2) + 1,
      Math.floor(n / 2),
      Math.floor(n / 2) + 2,
    ]),
  );
  group(
    "Distributed systems",
    "Do read and write sets necessarily intersect?",
    "With a fixed replica set, R + W must exceed N to force overlap. Overlap alone cannot guarantee linearizability.",
    2,
    [
      [3, 1, 2],
      [5, 3, 3],
      [4, 2, 2],
      [7, 5, 3],
      [6, 3, 2],
    ].map(([n, r, w]) => [
      `N=${n}, R=${r}, W=${w}`,
      r + w > n ? "Yes" : "No",
      r + w > n ? "No" : "Yes",
      "Only with a leader",
    ]),
  );
  group(
    "Distributed systems",
    "What protects correctness?",
    "Use durable request identity for retries, monotonic fencing for expired leases, and explicit ordering or version checks for stale messages.",
    2,
    [
      [
        "Payment succeeded. Response lost.\nClient retries.",
        "Persist idempotency key",
        "New key per retry",
        "Longer timeout alone",
      ],
      [
        "A stale lock holder writes after\nits lease expires.",
        "Enforce fencing tokens",
        "Longer TTL alone",
        "Client clock alone",
      ],
      [
        "An older event arrives last.",
        "Reject older versions",
        "Always overwrite",
        "Retry forever",
      ],
      [
        "A worker crashes after commit\nbut before acknowledging a job.",
        "Deduplicate by job ID",
        "Acknowledge before work",
        "Increase concurrency",
      ],
      [
        "Commit a row and eventually\npublish its event after crashes.",
        "Transactional outbox",
        "Publish before commit",
        "In-memory callback",
      ],
    ],
  );
  group(
    "Python",
    "What prints?",
    "Trace the expression with Python semantics. Slices exclude the stop index and negative indices count from the end.",
    0,
    [
      ["print('abc'[-1])", "c", "a", "b"],
      ["print('abc'[:2])", "ab", "abc", "a"],
      ["print('abcd'[::2])", "ac", "bd", "ab"],
      ["print('abc'[-2:])", "bc", "ab", "b"],
      ["print('abcd'[2:1])", "Empty string", "c", "b"],
    ],
  );
  group(
    "Java",
    "Which output does Java produce?",
    "Integer division truncates toward zero. Widening after division cannot restore the discarded fraction. Remainders follow the dividend.",
    0,
    [
      ["System.out.print(-7 / 2);", "-3", "-4", "-3.5"],
      ["System.out.print(7 / 2.0);", "3.5", "3", "3.0"],
      ["System.out.print(-7 % 3);", "-1", "1", "2"],
      ["System.out.print((double)(9 / 2));", "4.0", "4.5", "4"],
      ["System.out.print(3 / 5 * 5);", 0, 3, 5],
    ],
  );
  group(
    "Binary search",
    "First index with value at least the target?",
    "Use zero-based lower bound. Keep equal values in the candidate interval. Return the array length if every value is smaller.",
    1,
    [
      ["[1,2,2,2,4] target 2", 1, 2, 3],
      ["[2,4,6] target 5", 2, 1, 3],
      ["[0,1] target 3", 2, 1, -1],
      ["[4,4,4] target 1", 0, 1, -1],
      ["[] target 7", 0, -1, 1],
    ],
  );
  group(
    "Graphs",
    "What is the minimum spanning tree cost?",
    "Sort undirected edges by weight. Add an edge only if it joins different components. Stop after V−1 edges.",
    2,
    [
      ["AB=1 BC=2 AC=4", 3, 5, 7],
      ["AB=5 AC=2 BC=2", 4, 7, 9],
      ["AB=1 BC=2 CD=3 AD=4", 6, 7, 10],
      ["AB=4 AC=1 BC=3 BD=2 CD=8", 6, 7, 5],
      ["AB=0 BC=2 AC=1", 1, 2, 3],
    ],
  );
  return rows;
}
