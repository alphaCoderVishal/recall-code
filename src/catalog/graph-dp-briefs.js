// RecallCode practice inputs and expected outputs, keyed by curriculum number.
export default {
  // Count Connected Land Regions
  168: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Number of distinct islands, or 0 for all water.",
    "limits": "1–300 rows and columns. Land connects only across a shared edge.",
    "examples": [
      [
        "10110\n10001\n01101",
        "4"
      ],
      [
        "1111\n0000\n1010",
        "3"
      ]
    ],
    "why": "The left column, upper middle pair, far right pair and lower middle pair are separate. Diagonal touches do not join them."
  },
  // Deep Copy a Network
  169: {
    "input": [
      "JSON adjacency lists. Row i lists the neighbors of node i + 1, starting at row 0."
    ],
    "output": "The copied graph as compact JSON adjacency lists in node order.",
    "limits": "0–100 nodes labeled from 1. Start at node 1 when present. Use [] for an empty graph.",
    "examples": [
      [
        "[[2,3],[1,3],[1,2]]",
        "[[2,3],[1,3],[1,2]]"
      ],
      [
        "[[2],[1,3],[2]]",
        "[[2],[1,3],[2]]"
      ]
    ],
    "why": "All three nodes form a triangle. The two routes to the third node must reach the same copy."
  },
  // Prerequisite Feasibility
  170: {
    "input": [
      "Number of modules n",
      "JSON array of [module,prerequisite] pairs"
    ],
    "output": "true if the full plan can be completed, otherwise false.",
    "limits": "1–2,000 modules labeled 0 through n − 1. Include isolated modules. There are at most 5,000 dependency pairs.",
    "examples": [
      [
        "5\n[[2,1],[3,2],[1,3],[4,0]]",
        "false"
      ],
      [
        "4\n[[2,1],[3,1],[1,0]]",
        "true"
      ]
    ],
    "why": "Modules 1, 2 and 3 depend on one another in a cycle. None can be the first to finish."
  },
  // Build a Prerequisite Order
  171: {
    "input": [
      "Number of modules n",
      "JSON array of [module,prerequisite] pairs"
    ],
    "output": "A valid sequence of space-separated IDs, or [] if impossible.",
    "limits": "1–2,000 modules labeled 0 through n − 1. Include isolated modules. There are at most 5,000 dependency pairs.",
    "examples": [
      [
        "4\n[[0,3],[3,1],[1,2]]",
        "2 1 3 0"
      ],
      [
        "3\n[[0,2],[2,1],[1,0]]",
        "[]"
      ]
    ],
    "why": "Only 2 can begin. Completing it unlocks 1, then 3 and finally 0."
  },
  // Capture Enclosed Cells
  172: {
    "input": [
      "One board row per line using X and O without spaces"
    ],
    "output": "The resulting board in the same format.",
    "limits": "1–200 rows and columns. Only horizontal and vertical connections count.",
    "examples": [
      [
        "XOXX\nXXOX\nXXXX",
        "XOXX\nXXXX\nXXXX"
      ],
      [
        "XXXX\nXOOX\nXXOX",
        "XXXX\nXOOX\nXXOX"
      ]
    ],
    "why": "The inner O touches the top opening only at a corner, so the inner cell is filled."
  },
  // Ratios Along a Graph
  173: {
    "input": [
      "One equation per line as numerator denominator value, followed by queries as numerator denominator"
    ],
    "output": "One ratio per query separated by spaces. Use -1 for unknown ratios.",
    "limits": "1–20 equations and 1–20 queries. Variables are case sensitive. Use decimal results without trailing zeros.",
    "examples": [
      [
        "rod span 4\nspan mark 5\nrod mark\nmark span",
        "20 0.2"
      ],
      [
        "arc dot 8\narc arc\narc peg",
        "1 -1"
      ]
    ],
    "why": "Each rod spans four units of five marks. A mark is one fifth of a span."
  },
  // Count Network Components
  174: {
    "input": [
      "Square matrix as a JSON array of rows"
    ],
    "output": "Count of connected groups.",
    "limits": "1–200 sites. Each diagonal entry is 1. Off the diagonal, a 1 represents a direct link.",
    "examples": [
      [
        "[[1,0,1,0],[0,1,0,1],[1,0,1,0],[0,1,0,1]]",
        "2"
      ],
      [
        "[[1,1],[1,1]]",
        "1"
      ]
    ],
    "why": "Sites 0 and 2 share one network. Sites 1 and 3 form another."
  },
  // Reach Every Locked Room
  175: {
    "input": [
      "JSON array of key lists in room order, starting at room 0"
    ],
    "output": "true if every room is reachable, otherwise false.",
    "limits": "1–1,000 rooms and at most 3,000 keys. A key with value j opens room j.",
    "examples": [
      [
        "[[2,3],[],[1],[2]]",
        "true"
      ],
      [
        "[[3],[2],[1],[]]",
        "false"
      ]
    ],
    "why": "The first room opens 2 and 3. Room 2 supplies the remaining key for 1."
  },
  // Grid Propagation Time
  176: {
    "input": [
      "One grid row per line without spaces. 0 is empty, 1 waiting and 2 active."
    ],
    "output": "Elapsed minutes, or -1 if waiting nodes remain unreachable.",
    "limits": "1–10 rows and columns. All active nodes spread simultaneously to edge neighbors each minute.",
    "examples": [
      [
        "2111\n1001\n1112",
        "2"
      ],
      [
        "2101\n0001",
        "-1"
      ]
    ],
    "why": "The two senders cover the perimeter together. Every waiting node is at most two links from a sender."
  },
  // Shortest Valid Sequence Mutation
  177: {
    "input": [
      "Initial display",
      "Goal display",
      "Approved displays separated by spaces"
    ],
    "output": "Minimum commands, or −1 for an unreachable goal.",
    "limits": "Up to 10 approved entries. The initial display may be unlisted.",
    "examples": [
      [
        "ACGTACGT\nTCGTACGA\nTCGTACGT TCGTACGA",
        "2"
      ],
      [
        "GATTACAG\nGATTACCT\nGATTACCT",
        "-1"
      ]
    ],
    "why": "First change the leftmost symbol to T. Then change the rightmost symbol to A."
  },
  // Shortest One-Letter Transformation
  178: {
    "input": [
      "Start word",
      "End word",
      "Space-separated dictionary words"
    ],
    "output": "Number of words including both endpoints, or 0 if unreachable.",
    "limits": "1–5,000 dictionary entries of equal length 1–10. The start may be outside the dictionary.",
    "examples": [
      [
        "cold\nwarm\ncord card ward warm worn",
        "5"
      ],
      [
        "farm\npark\nfare pale park",
        "0"
      ]
    ],
    "why": "The chain cold, cord, card, ward, warm changes each of the four differing positions once."
  },
  // Shortest Route with Board Portals
  179: {
    "input": [
      "JSON grid from top to bottom. A value of −1 means no redirect. Other entries specify a destination."
    ],
    "output": "Minimum actions, or −1 for an unreachable final cell.",
    "limits": "2 ≤ n ≤ 20. Number squares from 1 at bottom left, going right across the first row and reversing direction on each row above. Do not overshoot the final square.",
    "examples": [
      [
        "[[-1,-1,-1],[-1,-1,-1],[-1,9,-1]]",
        "1"
      ],
      [
        "[[-1,-1,-1],[-1,-1,-1],[-1,-1,1]]",
        "2"
      ]
    ],
    "why": "Advance one position to cell 2. Its redirect takes you straight to cell 9."
  },
  // Dial Combination Search
  180: {
    "input": [
      "Space-separated forbidden codes, with a blank line for none",
      "Target code"
    ],
    "output": "Minimum moves, or -1.",
    "limits": "Four digits per code, including leading zeros. Up to 500 forbidden codes. A forbidden start makes the task impossible.",
    "examples": [
      [
        "0001\n0002",
        "4"
      ],
      [
        "1111 9999\n0909",
        "2"
      ]
    ],
    "why": "Use 0010, 0011 and 0012 before 0002. The direct two-press path would pass through 0001."
  },
  // Two-Color a Graph
  181: {
    "input": [
      "JSON adjacency lists. Row i lists the zero-based neighbors of vertex i."
    ],
    "output": "true if two groups suffice, otherwise false.",
    "limits": "1–100 vertices. Edges are undirected with no self-loops.",
    "examples": [
      [
        "[[1,3],[0,2],[1,3],[0,2],[]]",
        "true"
      ],
      [
        "[[1,4],[0,2],[1,3],[2,4],[0,3]]",
        "false"
      ]
    ],
    "why": "Alternate colors around the four-cycle. The isolated vertex can use either color."
  },
  // Split Incompatible Pairs
  182: {
    "input": [
      "Number n of people",
      "JSON array of conflict pairs"
    ],
    "output": "true if a valid split exists, otherwise false.",
    "limits": "1–2,000 people and up to 10,000 pairs. Each pair contains two different IDs.",
    "examples": [
      [
        "5\n[[1,4],[2,4],[2,5],[3,5]]",
        "true"
      ],
      [
        "5\n[[1,4],[4,5],[1,5]]",
        "false"
      ]
    ],
    "why": "Placing 1, 2 and 3 together opposite 4 and 5 separates every listed pair."
  },
  // Find the Extra Tree Edge
  183: {
    "input": [
      "JSON array of edges in arrival order"
    ],
    "output": "The two endpoints in original order separated by a space.",
    "limits": "3–1,000 nodes with n edges. Every pair represents one undirected edge.",
    "examples": [
      [
        "[[1,4],[2,4],[2,3],[1,3],[3,5]]",
        "1 3"
      ],
      [
        "[[1,2],[1,4],[3,4],[2,3]]",
        "2 3"
      ]
    ],
    "why": "The path through 4 and 2 already joins 1 to 3. The final link to 5 must remain."
  },
  // Minimum Cable Reassignments
  184: {
    "input": [
      "Number n of computers",
      "JSON array of cable endpoint pairs"
    ],
    "output": "Fewest cable moves, or -1.",
    "limits": "1–100,000 computers labeled 0 through n − 1. Up to 100,000 existing cables.",
    "examples": [
      [
        "6\n[[0,2],[2,4],[0,4],[1,3],[3,5]]",
        "1"
      ],
      [
        "5\n[[0,4],[1,2],[2,3]]",
        "-1"
      ]
    ],
    "why": "The triangle among 0, 2 and 4 has a spare cable that can join the two groups."
  },
  // Unify Records by Shared Email
  185: {
    "input": [
      "JSON array of [name,email,...] records"
    ],
    "output": "Merged records as compact JSON with the name first. Record order is arbitrary.",
    "limits": "1–1,000 accounts with 1–9 emails each. Accounts belonging to one person have the same name.",
    "examples": [
      [
        "[[\"Ira\",\"z@a\",\"m@b\"],[\"Ira\",\"b@c\",\"z@a\"],[\"Ira\",\"b@c\",\"d@a\"]]",
        "[[\"Ira\",\"b@c\",\"d@a\",\"m@b\",\"z@a\"]]"
      ],
      [
        "[[\"Jo\",\"x@a\"],[\"Jo\",\"q@a\"]]",
        "[[\"Jo\",\"x@a\"],[\"Jo\",\"q@a\"]]"
      ]
    ],
    "why": "The middle entry shares z@a with the first and b@c with the last, joining all three."
  },
  // Signal Arrival Times
  186: {
    "input": [
      "JSON array of [from,to,time] edges",
      "n and starting node k separated by a space"
    ],
    "output": "Elapsed time until the final arrival, or -1.",
    "limits": "1–100 nodes. Up to 6,000 edges taking 0–100 time units. Transmission can happen in parallel.",
    "examples": [
      [
        "[[3,1,6],[3,2,2],[2,1,1],[1,4,5]]\n4 3",
        "8"
      ],
      [
        "[[2,1,7],[2,3,4]]\n3 1",
        "-1"
      ]
    ],
    "why": "Routing through 2 reaches 1 at time 3. The last receiver, 4, gets the message at time 8."
  },
  // Lowest Fare with a Stop Limit
  187: {
    "input": [
      "City count n",
      "JSON array of [from,to,price] flights",
      "Source, destination and k separated by spaces"
    ],
    "output": "Minimum total fare, or -1.",
    "limits": "2–100 cities numbered 0 through n − 1. Prices ≤ 10,000. 0 ≤ k < n.",
    "examples": [
      [
        "4\n[[0,1,26],[1,2,9],[2,3,18],[0,2,44],[0,3,85]]\n0 3 1",
        "62"
      ],
      [
        "3\n[[2,1,15],[1,0,8]]\n2 0 0",
        "-1"
      ]
    ],
    "why": "Going through 2 costs 44 + 18. The cheaper route through both 1 and 2 exceeds the stop limit."
  },
  // Connect Points by Manhattan Cost
  188: {
    "input": [
      "JSON array of [x,y] coordinates"
    ],
    "output": "Minimum total connection cost.",
    "limits": "1–1,000 distinct points. Coordinates are within ±10⁶. An edge costs the absolute x difference plus the absolute y difference.",
    "examples": [
      [
        "[[-2,1],[2,1],[2,4],[6,4]]",
        "11"
      ],
      [
        "[[7,-4],[-1,3]]",
        "15"
      ]
    ],
    "why": "Link consecutive listed points at costs 4, 3 and 4. No cheaper edge crosses either outer gap."
  },
  // Minimum Bottleneck Grid Route
  189: {
    "input": [
      "Height matrix as a JSON array of rows"
    ],
    "output": "Smallest achievable maximum step difference.",
    "limits": "1–100 rows and columns. Heights range from 1 to 10⁶. Use absolute differences.",
    "examples": [
      [
        "[[3,10,8],[5,6,9]]",
        "3"
      ],
      [
        "[[8,8,8]]",
        "0"
      ]
    ],
    "why": "Following 3, 5, 6, 9 costs at most 3 per step. A limit of 2 leaves the last column unreachable."
  },
  // Enumerate Directed Routes
  190: {
    "input": [
      "JSON adjacency lists. Row i lists destinations reachable by one directed edge from i."
    ],
    "output": "All paths as a compact JSON array of node sequences, or [] if none exist.",
    "limits": "2–15 vertices. Each path must include both endpoints.",
    "examples": [
      [
        "[[1,3],[2],[3],[]]",
        "[[0,1,2,3],[0,3]]"
      ],
      [
        "[[2],[],[1],[]]",
        "[]"
      ]
    ],
    "why": "One route takes the direct edge to 3. The other passes through both intermediate nodes."
  },
  // Shortest Eight-Way Grid Route
  191: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Number of visited cells including both endpoints, or -1.",
    "limits": "1–100 rows. Diagonal moves are allowed. Both endpoints must be open.",
    "examples": [
      [
        "000\n110\n000",
        "4"
      ],
      [
        "010\n111\n010",
        "-1"
      ]
    ],
    "why": "The route right, diagonally down-right, down visits four cells. The central obstacle prevents a shorter route."
  },
  // Nearest Maze Boundary
  192: {
    "input": [
      "One maze row per line using . and + without spaces",
      "Final line with zero-based entrance row and column separated by a space"
    ],
    "output": "Minimum moves, or -1 if no exit can be reached.",
    "limits": "1–100 rows and columns. Each move crosses a single shared edge.",
    "examples": [
      [
        "+++.+\n+...+\n+++++\n1 1",
        "3"
      ],
      [
        ".++\n..+\n+++\n0 0",
        "1"
      ]
    ],
    "why": "Move right twice along the middle corridor and then up to the only open edge."
  },
  // Drainage to Opposite Borders
  193: {
    "input": [
      "Height matrix as a JSON array of rows"
    ],
    "output": "Zero-based [row,column] pairs as a compact JSON array in any order.",
    "limits": "1–200 rows and columns. Heights range from 0 to 100,000. Use a separate path for each collector if necessary.",
    "examples": [
      [
        "[[9,5],[6,2]]",
        "[[0,0],[0,1],[1,0]]"
      ],
      [
        "[[3,3,3]]",
        "[[0,0],[0,1],[0,2]]"
      ]
    ],
    "why": "The two side corners already touch both collectors. The high corner drains toward either, while 2 cannot climb out."
  },
  // Largest Connected Land Region
  194: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Maximum land area in cells.",
    "limits": "1–50 rows and columns. Diagonal contact does not connect land.",
    "examples": [
      [
        "1011\n1010\n0011",
        "5"
      ],
      [
        "000\n000",
        "0"
      ]
    ],
    "why": "The right patch contains two cells at the top, one in the middle and two at the bottom."
  },
  // Coastline Length
  195: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Total length of exposed edges.",
    "limits": "1–100 rows and columns. Each cell is a unit square. 1 is land and 0 is water.",
    "examples": [
      [
        "0110\n1110\n0100",
        "12"
      ],
      [
        "1111",
        "10"
      ]
    ],
    "why": "Six cells supply 24 edges before joining. Six shared sides remove two edges each."
  },
  // Keypad Word Generator
  196: {
    "input": [
      "One digit string"
    ],
    "output": "Space-separated combinations in any order, or [] if empty.",
    "limits": "0–4 digits. The keypad groups for 2 through 9 are abc, def, ghi, jkl, mno, pqrs, tuv and wxyz.",
    "examples": [
      [
        "58",
        "jt ju jv kt ku kv lt lu lv"
      ],
      [
        "6",
        "m n o"
      ]
    ],
    "why": "Choose j, k or l for the first position and t, u or v for the second. The choices multiply to nine."
  },
  // Reusable Values for a Target
  197: {
    "input": [
      "Space-separated candidates",
      "Target"
    ],
    "output": "Distinct combinations as a compact JSON array of arrays. Use [] if there are none.",
    "limits": "1–30 distinct values in [2, 40]. Target is in [1, 40].",
    "examples": [
      [
        "4 6 9\n18",
        "[[4,4,4,6],[6,6,6],[9,9]]"
      ],
      [
        "5 8\n9",
        "[]"
      ]
    ],
    "why": "Using a 9 requires another 9 because every other size is even. Without nines there are two options."
  },
  // Single-Use Values for a Target
  198: {
    "input": [
      "Space-separated candidates",
      "Target"
    ],
    "output": "Distinct combinations as a compact JSON array of arrays. Use [] if there are none.",
    "limits": "1–100 values in [1, 50]. Target is in [1, 30].",
    "examples": [
      [
        "3 4 3 7 1\n7",
        "[[1,3,3],[3,4],[7]]"
      ],
      [
        "2 2 5\n6",
        "[]"
      ]
    ],
    "why": "Either copy of 3 can join 4 but both give the same combination. The two threes can also join 1."
  },
  // Enumerate Distinct-Value Orders
  199: {
    "input": [
      "Space-separated integers"
    ],
    "output": "All orderings as a compact JSON array of arrays, in any outer order.",
    "limits": "1–6 distinct entries between −10 and 10.",
    "examples": [
      [
        "-4 7",
        "[[-4,7],[7,-4]]"
      ],
      [
        "6 3",
        "[[6,3],[3,6]]"
      ]
    ],
    "why": "Each job can run first. That choice determines the remaining slot."
  },
  // Enumerate Orders with Ties
  200: {
    "input": [
      "Space-separated integers"
    ],
    "output": "All distinct orderings as a compact JSON array of arrays, in any outer order.",
    "limits": "1–8 entries between −10 and 10.",
    "examples": [
      [
        "4 9 9",
        "[[4,9,9],[9,4,9],[9,9,4]]"
      ],
      [
        "-3 -3 -3",
        "[[-3,-3,-3]]"
      ]
    ],
    "why": "There are three choices for the position of 4. Both remaining slots must hold 9."
  },
  // Choose a Fixed-Size Group
  201: {
    "input": [
      "n and k separated by a space"
    ],
    "output": "Distinct combinations as a compact JSON array of arrays. Use [] if there are none.",
    "limits": "1 ≤ k ≤ n ≤ 20.",
    "examples": [
      [
        "4 3",
        "[[1,2,3],[1,2,4],[1,3,4],[2,3,4]]"
      ],
      [
        "3 1",
        "[[1],[2],[3]]"
      ]
    ],
    "why": "Every three-person group is determined by the single person omitted."
  },
  // Enumerate a Power Set
  202: {
    "input": [
      "Space-separated integers"
    ],
    "output": "All subsets as a compact JSON array of arrays, in any order.",
    "limits": "1–10 distinct entries between −10 and 10.",
    "examples": [
      [
        "-2 7",
        "[[],[-2],[-2,7],[7]]"
      ],
      [
        "5",
        "[[],[5]]"
      ]
    ],
    "why": "Each of the two features has two states. This gives four configurations."
  },
  // Power Set with Repeated Inputs
  203: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Distinct subsets as a compact JSON array of arrays in any order.",
    "limits": "1–10 entries between −10 and 10.",
    "examples": [
      [
        "3 3 6",
        "[[],[3],[3,3],[3,3,6],[3,6],[6]]"
      ],
      [
        "5 5",
        "[[],[5],[5,5]]"
      ]
    ],
    "why": "Take zero, one or two threes. Each choice works with or without the six."
  },
  // Trace a Word on a Grid
  204: {
    "input": [
      "One grid row per line with no spaces",
      "Final line containing the word"
    ],
    "output": "true if a path exists, otherwise false.",
    "limits": "1–6 rows and columns. The word contains 1–15 letters. Case matters.",
    "examples": [
      [
        "LAM\nOEP\nLOG\nLAMP",
        "true"
      ],
      [
        "ZX\nYU\nZXZ",
        "false"
      ]
    ],
    "why": "Read L, A and M along the top and move down one cell to P."
  },
  // Split into Mirror Strings
  205: {
    "input": [
      "One lowercase word"
    ],
    "output": "Partitions as a compact JSON array of arrays of strings in any outer order.",
    "limits": "1–16 letters. Each piece must be nonempty.",
    "examples": [
      [
        "eve",
        "[[\"e\",\"v\",\"e\"],[\"eve\"]]"
      ],
      [
        "noo",
        "[[\"n\",\"o\",\"o\"],[\"n\",\"oo\"]]"
      ]
    ],
    "why": "The whole word is symmetric and so are all single letters. Neither two-letter piece is symmetric."
  },
  // Place Nonattacking Queens
  206: {
    "input": [
      "Board size n"
    ],
    "output": "Compact JSON array of boards. Each board is an array of row strings. Use [] for no solutions.",
    "limits": "1 ≤ n ≤ 9. Each row contains exactly one queen.",
    "examples": [
      [
        "4",
        "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
      ],
      [
        "3",
        "[]"
      ]
    ],
    "why": "Reading columns from one, the placements 2, 4, 1, 3 and 3, 1, 4, 2 avoid all diagonal clashes."
  },
  // Count Nonattacking Queen Layouts
  207: {
    "input": [
      "Board size n"
    ],
    "output": "Number of different placements.",
    "limits": "1 ≤ n ≤ 9. Reflections count separately if the positions change.",
    "examples": [
      [
        "5",
        "10"
      ],
      [
        "6",
        "4"
      ]
    ],
    "why": "Each of the five first-row columns admits two complete placements."
  },
  // Fixed-Size Digit Totals
  208: {
    "input": [
      "Digit count k and target n separated by a space"
    ],
    "output": "Distinct combinations as a compact JSON array of arrays. Use [] if there are none.",
    "limits": "2 ≤ k ≤ 9 and 1 ≤ n ≤ 60.",
    "examples": [
      [
        "3 10",
        "[[1,2,7],[1,3,6],[1,4,5],[2,3,5]]"
      ],
      [
        "2 19",
        "[]"
      ]
    ],
    "why": "Three panels include 1. Without 1 the only feasible smallest pair is 2 and 3."
  },
  // Count One- and Two-Step Routes
  209: {
    "input": [
      "Destination position n"
    ],
    "output": "Number of distinct command sequences.",
    "limits": "1 ≤ n ≤ 45. Different orders count separately.",
    "examples": [
      [
        "6",
        "13"
      ],
      [
        "8",
        "34"
      ]
    ],
    "why": "The last command comes from position 5 or 4. Their eight and five routes combine to thirteen."
  },
  // Maximum Nonadjacent Total
  210: {
    "input": [
      "Space-separated amounts in slot order"
    ],
    "output": "Maximum total from nonadjacent slots.",
    "limits": "1–100 slots with amounts in [0, 400]. The slot is a straight line.",
    "examples": [
      [
        "8 3 4 12 5 6",
        "26"
      ],
      [
        "6 10 6",
        "12"
      ]
    ],
    "why": "Taking 8, 12 and 6 avoids every conflict. The 12 alone beats the adjacent 4 and 5 together."
  },
  // Maximum Nonadjacent Circular Total
  211: {
    "input": [
      "Space-separated amounts around the circle"
    ],
    "output": "Maximum total from nonadjacent slots.",
    "limits": "1–100 slots with amounts in [0, 1,000]. A single slot can be chosen.",
    "examples": [
      [
        "9 3 5 7 10",
        "16"
      ],
      [
        "14",
        "14"
      ]
    ],
    "why": "Choosing 9 with 7 earns 16. The apparently better pair of 9 and 10 conflicts at the wrap."
  },
  // Fewest Coins for a Total
  212: {
    "input": [
      "Space-separated coin values",
      "Amount"
    ],
    "output": "Minimum coin count, or -1 if impossible.",
    "limits": "1–12 denominations. Amount is in [0, 10,000]. Making zero needs no coins.",
    "examples": [
      [
        "3 7 9\n17",
        "3"
      ],
      [
        "4 10\n13",
        "-1"
      ]
    ],
    "why": "Two sevens and a three make 17. No pair of listed denominations sums to 17."
  },
  // Count Coin Combinations
  213: {
    "input": [
      "Amount",
      "Space-separated coin values"
    ],
    "output": "Number of different combinations.",
    "limits": "0–5,000 target amount. 1–300 distinct denominations in [1, 5,000]. Order does not matter.",
    "examples": [
      [
        "12\n3 4 6",
        "4"
      ],
      [
        "7\n4 6",
        "0"
      ]
    ],
    "why": "The options are four threes, three fours, two sixes, or one six with two threes."
  },
  // Longest Strictly Rising Sequence
  214: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Length of a longest strictly increasing subsequence.",
    "limits": "1–2,500 entries between −10,000 and 10,000. Equal values cannot extend a sequence.",
    "examples": [
      [
        "8 2 6 3 7 4 11",
        "4"
      ],
      [
        "9 7 6 6 2",
        "1"
      ]
    ],
    "why": "The readings 2, 3, 4 and 11 form a rising sequence. Neither 6 nor 7 fits between 3 and 4."
  },
  // Longest Shared Subsequence
  215: {
    "input": [
      "First word",
      "Second word"
    ],
    "output": "Maximum shared subsequence length.",
    "limits": "1–1,000 lowercase letters per word. If no characters match, return 0.",
    "examples": [
      [
        "planet\nplate",
        "4"
      ],
      [
        "blue\nsky",
        "0"
      ]
    ],
    "why": "Both can keep plat. Keeping e as well would reverse its order relative to t in one word."
  },
  // Minimum Text Edits
  216: {
    "input": [
      "Original string",
      "Desired string"
    ],
    "output": "Minimum number of edits.",
    "limits": "0–500 lowercase letters per line. Use a blank line for an empty word.",
    "examples": [
      [
        "bake\nbrakes",
        "2"
      ],
      [
        "grain\ntrain",
        "1"
      ]
    ],
    "why": "Insert r after b and append s. The length difference rules out using fewer steps."
  },
  // Segment Text with a Dictionary
  217: {
    "input": [
      "Text",
      "Space-separated dictionary words"
    ],
    "output": "true if all characters can be covered exactly, otherwise false.",
    "limits": "1–300 lowercase letters. Up to 1,000 words of length 1–20. No gaps or overlaps.",
    "examples": [
      [
        "foglampfog\nlamp fog ago",
        "true"
      ],
      [
        "raincoatx\nrain coat train",
        "false"
      ]
    ],
    "why": "Use fog twice with lamp between the occurrences."
  },
  // Split into Equal Totals
  218: {
    "input": [
      "Space-separated positive integers"
    ],
    "output": "true if an equal division exists, otherwise false.",
    "limits": "1–200 values in [1, 100]. Repeated values are separate entries.",
    "examples": [
      [
        "8 3 7 4 6",
        "true"
      ],
      [
        "2 4 8",
        "false"
      ]
    ],
    "why": "The 8 and 6 weigh 14 together. The other three also weigh 14."
  },
  // Assign Signs to Reach a Target
  219: {
    "input": [
      "Space-separated nonnegative integers",
      "Target"
    ],
    "output": "Number of valid sign assignments.",
    "limits": "1–20 entries with total ≤ 1,000. Target in [−1,000, 1,000].",
    "examples": [
      [
        "2 3 5 0\n0",
        "4"
      ],
      [
        "4 4 4\n4",
        "3"
      ]
    ],
    "why": "Either 5 cancels 2 + 3 or the signs all reverse. The independent sign on zero doubles those two possibilities."
  },
  // Count Right-and-Down Routes
  220: {
    "input": [
      "Row count m and column count n separated by a space"
    ],
    "output": "Number of paths.",
    "limits": "1–100 rows and columns. Include only inputs whose result fits in a signed 32-bit integer.",
    "examples": [
      [
        "4 5",
        "35"
      ],
      [
        "2 8",
        "8"
      ]
    ],
    "why": "Each route uses three down moves among seven moves. There are 35 ways to choose those positions."
  },
  // Count Routes Around Obstacles
  221: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Number of valid paths avoiding all blocked cells.",
    "limits": "1–100 rows and columns. The answer fits signed 32 bits.",
    "examples": [
      [
        "0000\n0100\n0000",
        "4"
      ],
      [
        "000\n001",
        "0"
      ]
    ],
    "why": "Of ten unrestricted routes, six pass through the obstacle. The other four avoid it."
  },
  // Cheapest Right-and-Down Route
  222: {
    "input": [
      "Cost matrix as a JSON array of rows"
    ],
    "output": "Minimum total cost.",
    "limits": "1–200 rows and columns. Each cell costs 0–200.",
    "examples": [
      [
        "[[4,2,8],[6,1,3]]",
        "10"
      ],
      [
        "[[9],[2],[7]]",
        "18"
      ]
    ],
    "why": "Go right, down and right to pay 4 + 2 + 1 + 3."
  },
  // Cheapest Descent Through Rows
  223: {
    "input": [
      "JSON array of rows in top-to-bottom order"
    ],
    "output": "Minimum path total.",
    "limits": "1–200 rows with entries in [−10,000, 10,000]. Start at the single top cell.",
    "examples": [
      [
        "[[6],[2,4],[7,-3,5],[2,9,4,6]]",
        "9"
      ],
      [
        "[[8],[-3,6]]",
        "5"
      ]
    ],
    "why": "The low route follows 6, 2, −3 and 4. The 2 at the bottom left is unreachable from −3."
  },
  // Largest Filled Grid Square
  224: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Area in cells, or 0 if there are no ones.",
    "limits": "1–300 rows and columns. The square must follow the grid axes.",
    "examples": [
      [
        "0111\n1111\n0111",
        "9"
      ],
      [
        "010\n101",
        "1"
      ]
    ],
    "why": "The last three columns contain a solid three-by-three square."
  },
  // Highest Product Slice
  225: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Largest product over all consecutive nonempty segments.",
    "limits": "1–20,000 entries between −10 and 10. Products fit signed 32 bits.",
    "examples": [
      [
        "4 -3 2 -5 0 -8",
        "120"
      ],
      [
        "-7 -2 -3",
        "14"
      ]
    ],
    "why": "The first four factors contain two negatives. Their product is 120 and crossing zero would erase it."
  },
  // Count Numeric Message Decodings
  226: {
    "input": [
      "Digit string"
    ],
    "output": "Number of valid decodings, or 0.",
    "limits": "1–100 digits. Codes 1 through 26 correspond to A through Z. Counts fit signed 32 bits.",
    "examples": [
      [
        "1210",
        "2"
      ],
      [
        "301",
        "0"
      ]
    ],
    "why": "The final zero must pair with 1. The preceding 12 works either together or separately."
  },
  // Longest Mirror Substring
  227: {
    "input": [
      "One string"
    ],
    "output": "Any longest palindromic substring.",
    "limits": "1–1,000 English letters or digits. Case matters.",
    "examples": [
      [
        "xlevel73",
        "level"
      ],
      [
        "moony",
        "oo"
      ]
    ],
    "why": "The five letters of level mirror around v. The surrounding x and 7 differ."
  },
  // Count Mirror Substrings
  228: {
    "input": [
      "One lowercase word"
    ],
    "output": "Count of palindromic substrings.",
    "limits": "1–1,000 letters. Count only nonempty contiguous pieces.",
    "examples": [
      [
        "noon",
        "6"
      ],
      [
        "civic",
        "7"
      ]
    ],
    "why": "The four individual letters qualify, along with oo and noon."
  },
  // Weave Two Strings in Order
  229: {
    "input": [
      "First source",
      "Second source",
      "Target"
    ],
    "output": "true if the target is a valid interleaving, otherwise false.",
    "limits": "0–100 lowercase letters per source and up to 200 in the target. Use a blank line for an empty source.",
    "examples": [
      [
        "map\nsun\nmsaunp",
        "true"
      ],
      [
        "red\nink\nerdink",
        "false"
      ]
    ],
    "why": "The letters m, a, p retain their order, as do s, u, n."
  },
  // Count Subsequence Matches
  230: {
    "input": [
      "Source string",
      "Target string"
    ],
    "output": "Number of matching index selections.",
    "limits": "1–1,000 letters per string. Matching is case sensitive. Count fits signed 32 bits.",
    "examples": [
      [
        "banana\nban",
        "3"
      ],
      [
        "pepper\npr",
        "3"
      ]
    ],
    "why": "Using the first a permits either following n. Using the middle a permits only the last n."
  },
  // Best Reward for Removing Neighbors
  231: {
    "input": [
      "Space-separated token values in line order"
    ],
    "output": "Greatest total reward.",
    "limits": "1–300 values in [0, 100]. Missing neighbors contribute 1. The remaining tokens close each gap.",
    "examples": [
      [
        "2 4 3",
        "33"
      ],
      [
        "6 2",
        "18"
      ]
    ],
    "why": "Removing 4 first earns 24. Then remove 2 for 6 and finally 3 for 3."
  },
  // Trading with a Rest Day
  232: {
    "input": [
      "Space-separated prices in chronological order"
    ],
    "output": "Maximum total profit, or 0 if no trade helps.",
    "limits": "1–5,000 days with prices in [0, 1,000]. Start with no shares.",
    "examples": [
      [
        "4 9 3 2 8",
        "11"
      ],
      [
        "8 7 4 3",
        "0"
      ]
    ],
    "why": "Sell at 9 after buying at 4, rest on day three, then earn 6 on the remaining rise."
  },
  // Trading with a Fixed Fee
  233: {
    "input": [
      "Space-separated prices",
      "Fee per completed trade"
    ],
    "output": "Maximum total profit after all fees.",
    "limits": "1–50,000 days. Prices and fee are at most 50,000. Start with no shares.",
    "examples": [
      [
        "2 9 4 12\n3",
        "9"
      ],
      [
        "7 8 7\n2",
        "0"
      ]
    ],
    "why": "The two rises pay 7 and 8 before fees. Deduct 3 from each."
  },
  // Profit with Two Trades
  234: {
    "input": [
      "Space-separated prices in chronological order"
    ],
    "output": "Maximum total profit with at most two trades.",
    "limits": "1–100,000 prices in [0, 100,000]. Sell before buying again.",
    "examples": [
      [
        "8 2 9 4 11 3 8",
        "14"
      ],
      [
        "6 4 9 7",
        "5"
      ]
    ],
    "why": "Buy at 2 and sell at 9, then buy at 4 and sell at 11. Each trade earns 7."
  },
  // Profit with a Trade Limit
  235: {
    "input": [
      "Trade limit k",
      "Space-separated prices"
    ],
    "output": "Maximum profit with at most k completed trades.",
    "limits": "0 ≤ k ≤ 100. 1–1,000 days with prices in [0, 1,000]. Sell before buying again.",
    "examples": [
      [
        "2\n9 2 7 4 12 3 6",
        "13"
      ],
      [
        "0\n1 8 19",
        "0"
      ]
    ],
    "why": "The trades from 2 to 7 and 4 to 12 earn 5 and 8. The later gain of 3 cannot improve that total."
  },
  // Cheapest Step Sequence
  236: {
    "input": [
      "Space-separated costs from bottom to top"
    ],
    "output": "Minimum amount paid to reach the top.",
    "limits": "2–1,000 costs in [0, 999]. The position after the last step is free.",
    "examples": [
      [
        "8 3 6 2 9 4",
        "9"
      ],
      [
        "7 11",
        "7"
      ]
    ],
    "why": "Pay 3 at index 1, 2 at index 3 and 4 at index 5 before stepping onto the landing."
  },
  // Three-Term Recurrence
  237: {
    "input": [
      "Index n"
    ],
    "output": "The integer T(n).",
    "limits": "0 ≤ n ≤ 37. Indexing starts at 0.",
    "examples": [
      [
        "7",
        "24"
      ],
      [
        "10",
        "149"
      ]
    ],
    "why": "After the initial readings come 2, 4, 7, 13 and 24."
  },
  // Tile a Two-Row Board
  238: {
    "input": [
      "Board width n"
    ],
    "output": "Number of tilings modulo 1,000,000,007.",
    "limits": "1 ≤ n ≤ 1,000. Dominoes cover two adjacent cells. A tromino covers three corners of a 2 × 2 block.",
    "examples": [
      [
        "4",
        "11"
      ],
      [
        "6",
        "53"
      ]
    ],
    "why": "Five coverings use only dominoes. Six more include a pair of L pieces."
  },
  // Maximize Block Replacement Totals
  239: {
    "input": [
      "Space-separated nonnegative integers",
      "Maximum block length k"
    ],
    "output": "Largest possible sum after replacement.",
    "limits": "1 ≤ k ≤ length ≤ 500. Final answer fits signed 32 bits.",
    "examples": [
      [
        "3 8 2 6 1\n2",
        "31"
      ],
      [
        "4 1 7 3\n4",
        "28"
      ]
    ],
    "why": "Using blocks [3,8], [2,6] and [1] totals 29. Choosing [3], [8,2] and [6,1] gives 31."
  },
  // Binary Strings Under Two Budgets
  240: {
    "input": [
      "Space-separated binary strings",
      "Zero budget m and one budget n separated by a space"
    ],
    "output": "Maximum number of strings selected.",
    "limits": "1–600 strings of length 1–100. Each budget is 1–100.",
    "examples": [
      [
        "01 00 1 10 0\n3 2",
        "3"
      ],
      [
        "11 11 00\n2 4",
        "3"
      ]
    ],
    "why": "Selecting 00, 1 and 10 spends three zeros and two ones. Any four entries require at least six bits."
  },
  // Fewest Square Terms
  241: {
    "input": [
      "Positive integer n"
    ],
    "output": "Minimum count of squares.",
    "limits": "1 ≤ n ≤ 10,000. Each term is the square of a positive integer.",
    "examples": [
      [
        "23",
        "4"
      ],
      [
        "41",
        "2"
      ]
    ],
    "why": "Nine plus nine plus four plus one gives 23. No choice of three or fewer squares from 1, 4, 9 and 16 works."
  },
  // Unpaired Value Among Pairs
  242: {
    "input": [
      "Space-separated integers"
    ],
    "output": "The value appearing only once.",
    "limits": "1–30,000 entries. Use linear time and constant extra space.",
    "examples": [
      [
        "18 -7 2 18 2",
        "-7"
      ],
      [
        "6 0 6",
        "0"
      ]
    ],
    "why": "The copies of 18 and 2 cancel in pairs, leaving −7."
  },
  // Unpaired Value Among Triples
  243: {
    "input": [
      "Space-separated integers"
    ],
    "output": "The value appearing once.",
    "limits": "1–30,000 signed 32-bit entries. All remaining values occur three times.",
    "examples": [
      [
        "-11 9 4 9 -11 -11 9",
        "4"
      ],
      [
        "8 -19 8 8",
        "-19"
      ]
    ],
    "why": "There are three copies each of −11 and 9. Only 4 appears once."
  },
  // Two Unpaired Values
  244: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Two values separated by a space in any order.",
    "limits": "2–30,000 signed 32-bit entries. Each unpaired value occurs exactly once.",
    "examples": [
      [
        "8 3 6 8 11 3",
        "6 11"
      ],
      [
        "-5 -3 9 -3",
        "-5 9"
      ]
    ],
    "why": "The repeated IDs are 8 and 3. Neither 6 nor 11 has a partner."
  },
  // Count Set Bits
  245: {
    "input": [
      "A positive integer in decimal"
    ],
    "output": "Number of ones in its binary representation.",
    "limits": "1 ≤ n ≤ 2³¹ − 1.",
    "examples": [
      [
        "86",
        "4"
      ],
      [
        "256",
        "1"
      ]
    ],
    "why": "The binary digits of 86 are 1010110, with four ones."
  },
  // Reverse a Binary Word
  246: {
    "input": [
      "A nonnegative even integer in decimal"
    ],
    "output": "Reversed 32-bit value in decimal.",
    "limits": "0 ≤ n ≤ 2³¹ − 2. Keep leading zeros when reversing the 32 positions.",
    "examples": [
      [
        "10",
        "1342177280"
      ],
      [
        "24",
        "402653184"
      ]
    ],
    "why": "Bits 1 and 3 move to positions 30 and 28. Their values add to 1342177280."
  },
  // Population Counts Through a Limit
  247: {
    "input": [
      "Integer n"
    ],
    "output": "Space-separated bit counts for 0, 1, …, n.",
    "limits": "0 ≤ n ≤ 100,000. Include both endpoints.",
    "examples": [
      [
        "7",
        "0 1 1 2 1 2 2 3"
      ],
      [
        "2",
        "0 1 1"
      ]
    ],
    "why": "The values 4 through 7 prepend a one to the two-bit patterns for 0 through 3."
  },
  // Shared Bits Across a Range
  248: {
    "input": [
      "Left and right bounds separated by a space"
    ],
    "output": "Result of the bitwise AND in decimal.",
    "limits": "0 ≤ left ≤ right ≤ 2³¹ − 1. Include both endpoints.",
    "examples": [
      [
        "24 29",
        "24"
      ],
      [
        "14 17",
        "0"
      ]
    ],
    "why": "All six numbers begin with binary 11 in the top two occupied places. Lower bits each disappear somewhere."
  },
  // Integer Exponentiation
  249: {
    "input": [
      "Base x and integer exponent n separated by a space"
    ],
    "output": "The numerical result in decimal form.",
    "limits": "−100 < x < 100. n is a signed 32-bit integer. If x is zero, n must be positive.",
    "examples": [
      [
        "4 -2",
        "0.0625"
      ],
      [
        "-3 3",
        "-27"
      ]
    ],
    "why": "A power of −2 takes the reciprocal of 4 squared, giving one sixteenth."
  },
  // Repeated Digit-Square Totals
  250: {
    "input": [
      "Positive integer n"
    ],
    "output": "true if the process reaches 1, otherwise false.",
    "limits": "1 ≤ n ≤ 2³¹ − 1. Use base-10 digits.",
    "examples": [
      [
        "28",
        "true"
      ],
      [
        "20",
        "false"
      ]
    ],
    "why": "The sequence runs from 28 through 68, 100 and finally 1."
  },
};
