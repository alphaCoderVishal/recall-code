// RecallCode practice inputs and expected outputs, keyed by curriculum number.
export default {
  // Count Connected Land Regions
  168: {
    "task": "Count the islands in a rectangular map. A 1 is land and a 0 is water. An island consists of all land cells reachable from one another by moving up, down, left or right. Treat everything outside the map as water.",
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Number of distinct islands, or 0 for all water.",
    "limits": "1–300 rows and columns. Land connects only across a shared edge.",
    "examples": [
      [
        "110\n010\n001",
        "2"
      ],
      [
        "000\n000",
        "0"
      ]
    ],
    "why": "The three land cells at the top left form one island. The bottom-right cell touches them only diagonally and forms a second."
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
        "[[2],[1]]",
        "[[2],[1]]"
      ],
      [
        "[[]]",
        "[[]]"
      ]
    ],
    "why": "The two new nodes point to each other. Their adjacency lists are identical to the originals."
  },
  // Prerequisite Feasibility
  170: {
    "task": "Decide whether you can finish every course. A pair [a,b] means course b must be completed before course a. Courses are numbered from 0 to n − 1.",
    "input": [
      "Number n of courses",
      "JSON array of [course,prerequisite] pairs"
    ],
    "output": "true if every course can be taken, otherwise false.",
    "limits": "1–2,000 courses and up to 5,000 pairs. Every prerequisite must finish before the course begins.",
    "examples": [
      [
        "2\n[[1,0],[0,1]]",
        "false"
      ],
      [
        "3\n[[1,0],[2,1]]",
        "true"
      ]
    ],
    "why": "0 must precede 1 and 1 must precede 0. Neither can start."
  },
  // Build a Prerequisite Order
  171: {
    "input": [
      "Number n of courses",
      "JSON array of [course,prerequisite] pairs"
    ],
    "output": "A valid sequence of space-separated IDs, or [] if impossible.",
    "limits": "1–2,000 courses labeled 0 through n − 1. Include courses with no prerequisites.",
    "examples": [
      [
        "2\n[[1,0]]",
        "0 1"
      ],
      [
        "2\n[[1,0],[0,1]]",
        "[]"
      ]
    ],
    "why": "Course 0 must be taken before 1, so the order is 0 1."
  },
  // Capture Enclosed Cells
  172: {
    "task": "Capture surrounded regions on a board of X and O. An O is safe if it is on the boundary or can reach the boundary through other O cells using up, down, left or right moves. Change every other O to X in place.",
    "input": [
      "One board row per line using X and O without spaces"
    ],
    "output": "The resulting board in the same format.",
    "limits": "1–200 rows and columns. Only horizontal and vertical connections count.",
    "examples": [
      [
        "XXX\nXOX\nXXX",
        "XXX\nXXX\nXXX"
      ],
      [
        "XOX\nXOX\nXXX",
        "XOX\nXOX\nXXX"
      ]
    ],
    "why": "The central O has no path through O cells to an edge, so it becomes X."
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
        "a b 2\nb c 3\na c",
        "6"
      ],
      [
        "a b 4\nb a\nx x",
        "0.25 -1"
      ]
    ],
    "why": "a is twice b and b is three times c, so a is six times c."
  },
  // Count Network Components
  174: {
    "input": [
      "Square matrix as a JSON array of rows"
    ],
    "output": "Number of provinces.",
    "limits": "1–200 cities. A 1 indicates a direct link. Each city links to itself.",
    "examples": [
      [
        "[[1,1,0],[1,1,0],[0,0,1]]",
        "2"
      ],
      [
        "[[1,0],[0,1]]",
        "2"
      ]
    ],
    "why": "The first two cities connect to each other while the last is isolated."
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
        "[[1],[2],[]]",
        "true"
      ],
      [
        "[[1],[],[0]]",
        "false"
      ]
    ],
    "why": "Room 0 opens 1, and 1 opens 2. All rooms can be visited."
  },
  // Grid Propagation Time
  176: {
    "task": "A network starts with some active nodes. At the end of each minute, every waiting node next to an active node joins the network. Only horizontal and vertical links exist. Empty cells cannot relay the signal. How long until every node is active?",
    "input": [
      "One grid row per line without spaces. 0 is empty, 1 waiting and 2 active."
    ],
    "output": "Elapsed minutes, or -1 if waiting nodes remain unreachable.",
    "limits": "1–10 rows and columns. All active nodes spread simultaneously to edge neighbors each minute.",
    "examples": [
      [
        "211\n110\n011",
        "4"
      ],
      [
        "201",
        "-1"
      ]
    ],
    "why": "The bottom-right node is four moves from the original active node via the center and bottom-middle cells."
  },
  // Shortest Valid Sequence Mutation
  177: {
    "input": [
      "Start gene",
      "End gene",
      "Space-separated bank entries"
    ],
    "output": "Minimum mutations, or -1.",
    "limits": "0–10 bank entries. The starting gene need not be listed.",
    "examples": [
      [
        "AAAAAAAA\nAAAAAAAC\nAAAAAAAC",
        "1"
      ],
      [
        "AAAAAAAA\nAAAAAACC\nAAAAAACC",
        "-1"
      ]
    ],
    "why": "Only the last character must change and the new sequence is in the bank."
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
        "hit\ncog\nhot dot dog lot log cog",
        "5"
      ],
      [
        "hit\ncog\nhot dot dog",
        "0"
      ]
    ],
    "why": "hit → hot → dot → dog → cog uses five words. The target cannot be reached in fewer changes."
  },
  // Shortest Route with Board Portals
  179: {
    "task": "Start on square 1 of an n × n board. Choose a roll from 1 through 6 and move forward that many squares. If you land on a snake or ladder, follow it once and stop until the next roll. Find the fewest rolls to reach n² exactly.",
    "input": [
      "Square board as JSON rows from top to bottom. -1 means no jump. Other entries give destination labels."
    ],
    "output": "Minimum rolls from square 1, or -1.",
    "limits": "2 ≤ n ≤ 20. Number squares from 1 at bottom left, going right across the first row and reversing direction on each row above. Do not overshoot the final square.",
    "examples": [
      [
        "[[-1,-1],[-1,-1]]",
        "1"
      ],
      [
        "[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]]",
        "2"
      ]
    ],
    "why": "On this 2 × 2 board a roll of 3 moves directly from 1 to 4."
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
        "8888\n0009",
        "1"
      ],
      [
        "0000\n0001",
        "-1"
      ]
    ],
    "why": "Turning the last wheel back one step wraps 0 to 9, reaching 0009."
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
        "[[1,2],[0,2],[0,1]]",
        "false"
      ],
      [
        "[[1],[0],[]]",
        "true"
      ]
    ],
    "why": "The three vertices all connect to one another. Two groups cannot separate all three pairs."
  },
  // Split Incompatible Pairs
  182: {
    "input": [
      "Number n of people",
      "JSON array of dislike pairs"
    ],
    "output": "true if a valid split exists, otherwise false.",
    "limits": "1–2,000 people and up to 10,000 pairs. Each pair contains two different IDs.",
    "examples": [
      [
        "3\n[[1,2],[2,3],[1,3]]",
        "false"
      ],
      [
        "4\n[[1,2],[2,3],[3,4]]",
        "true"
      ]
    ],
    "why": "All three people dislike one another, so two groups cannot suffice."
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
        "[[1,2],[1,3],[2,3]]",
        "2 3"
      ],
      [
        "[[1,2],[2,3],[3,4],[1,4],[1,5]]",
        "1 4"
      ]
    ],
    "why": "Removing any edge breaks the triangle. The last eligible edge is 2 3."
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
        "4\n[[0,1],[0,2],[1,2]]",
        "1"
      ],
      [
        "4\n[[0,1],[2,3]]",
        "-1"
      ]
    ],
    "why": "The triangle has a spare cable. Moving it to connect computer 3 completes the network."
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
        "[[\"Ana\",\"a@x\",\"b@x\"],[\"Ana\",\"b@x\",\"c@x\"]]",
        "[[\"Ana\",\"a@x\",\"b@x\",\"c@x\"]]"
      ],
      [
        "[[\"A\",\"x@y\"],[\"A\",\"a@b\"]]",
        "[[\"A\",\"x@y\"],[\"A\",\"a@b\"]]"
      ]
    ],
    "why": "Both records contain b@x. Their combined emails in sorted order are a@x, b@x and c@x."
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
        "[[1,2,3],[2,3,2]]\n3 1",
        "5"
      ],
      [
        "[[1,2,1]]\n2 2",
        "-1"
      ]
    ],
    "why": "Node 2 receives at time 3 and node 3 receives two units later at time 5."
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
        "3\n[[0,1,100],[1,2,100],[0,2,500]]\n0 2 1",
        "200"
      ],
      [
        "3\n[[0,1,100],[1,2,100],[0,2,500]]\n0 2 0",
        "500"
      ]
    ],
    "why": "One stop at 1 gives a total of 200, cheaper than the direct fare of 500."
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
        "[[0,0],[1,0],[1,2]]",
        "3"
      ],
      [
        "[[0,0]]",
        "0"
      ]
    ],
    "why": "The horizontal edge costs 1 and the vertical edge costs 2. Together they connect all three points."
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
        "[[1,2],[4,3]]",
        "1"
      ],
      [
        "[[7]]",
        "0"
      ]
    ],
    "why": "The path 1 → 2 → 3 has two differences of 1, so its largest step is 1."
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
        "[[1,2],[3],[3],[]]",
        "[[0,1,3],[0,2,3]]"
      ],
      [
        "[[],[]]",
        "[]"
      ]
    ],
    "why": "The first edge can lead to 1 or 2. Each leads directly to 3."
  },
  // Shortest Eight-Way Grid Route
  191: {
    "task": "Find the shortest clear path from the top-left to the bottom-right of a square grid. A 0 is open and a 1 is blocked. You can step to any of the eight neighboring cells. Count cells along the path.",
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Number of visited cells including both endpoints, or -1.",
    "limits": "1–100 rows. Diagonal moves are allowed. Both endpoints must be open.",
    "examples": [
      [
        "01\n10",
        "2"
      ],
      [
        "1",
        "-1"
      ]
    ],
    "why": "A single diagonal move connects the two open cells. The path visits two cells."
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
        "+.+\n...\n+++\n1 1",
        "1"
      ],
      [
        ".++\n0 0",
        "-1"
      ]
    ],
    "why": "From the center, a single move up, left or right reaches an open boundary cell."
  },
  // Drainage to Opposite Borders
  193: {
    "input": [
      "Height matrix as a JSON array of rows"
    ],
    "output": "Zero-based [row,column] pairs as a compact JSON array in any order.",
    "limits": "1–200 rows and columns. Heights are in [0, 100,000]. A cell may use different downhill paths to each ocean.",
    "examples": [
      [
        "[[1,2],[4,3]]",
        "[[0,1],[1,0],[1,1]]"
      ],
      [
        "[[7]]",
        "[[0,0]]"
      ]
    ],
    "why": "The top-right and bottom-left cells touch both oceans. The bottom-right can drain upward to the Pacific and touches the Atlantic."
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
        "110\n010\n001",
        "3"
      ],
      [
        "00\n00",
        "0"
      ]
    ],
    "why": "Three cells are connected in the upper left. The isolated bottom-right cell has area 1."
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
        "11\n10",
        "8"
      ],
      [
        "1",
        "4"
      ]
    ],
    "why": "The three cells have twelve sides in total. Two shared edges account for four internal sides, leaving eight exposed."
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
        "2",
        "a b c"
      ],
      [
        "79",
        "pw px py pz qw qx qy qz rw rx ry rz sw sx sy sz"
      ]
    ],
    "why": "The digit 2 has exactly the three choices a, b and c."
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
        "2 3 6 7\n7",
        "[[2,2,3],[7]]"
      ],
      [
        "3 5\n2",
        "[]"
      ]
    ],
    "why": "The two ways to reach 7 are 2 + 2 + 3 and 7 alone. Rearrangements count once."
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
        "1 1 2\n2",
        "[[1,1],[2]]"
      ],
      [
        "1 1 1\n2",
        "[[1,1]]"
      ]
    ],
    "why": "Both copies of 1 together make 2, as does the single 2. Each position is used at most once."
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
        "1 2",
        "[[1,2],[2,1]]"
      ],
      [
        "9",
        "[[9]]"
      ]
    ],
    "why": "With two different entries there are two choices for the first and one for the second."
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
        "1 1",
        "[[1,1]]"
      ],
      [
        "1 1 2",
        "[[1,1,2],[1,2,1],[2,1,1]]"
      ]
    ],
    "why": "Exchanging the two equal entries still yields 1 1. Include it only once."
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
        "3 2",
        "[[1,2],[1,3],[2,3]]"
      ],
      [
        "2 2",
        "[[1,2]]"
      ]
    ],
    "why": "The possible pairs are 1 with 2, 1 with 3, and 2 with 3."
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
        "1",
        "[[],[1]]"
      ],
      [
        "1 2",
        "[[],[1],[1,2],[2]]"
      ]
    ],
    "why": "The sole element can be omitted or included."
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
        "1 1",
        "[[],[1],[1,1]]"
      ],
      [
        "0",
        "[[],[0]]"
      ]
    ],
    "why": "A subset can contain zero, one or two copies of 1. Choosing either single copy gives the same subset."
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
        "AB\nCD\nABD",
        "true"
      ],
      [
        "AB\nCD\nABA",
        "false"
      ]
    ],
    "why": "A to B moves right and B to D moves down. Three different cells are used."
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
        "aa",
        "[[\"a\",\"a\"],[\"aa\"]]"
      ],
      [
        "ab",
        "[[\"a\",\"b\"]]"
      ]
    ],
    "why": "Both single a characters are palindromes, and aa is also a palindrome."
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
        "1",
        "[[\"Q\"]]"
      ],
      [
        "2",
        "[]"
      ]
    ],
    "why": "The single cell can hold one queen with no conflicts."
  },
  // Count Nonattacking Queen Layouts
  207: {
    "task": "Count the ways to place n queens on an n × n board so that no two queens share a row, column or diagonal.",
    "input": [
      "Board size n"
    ],
    "output": "Number of different placements.",
    "limits": "1 ≤ n ≤ 9. Reflections count separately if the positions change.",
    "examples": [
      [
        "4",
        "2"
      ],
      [
        "3",
        "0"
      ]
    ],
    "why": "Using one-based column numbers by row, the two solutions are 2 4 1 3 and 3 1 4 2."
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
        "3 7",
        "[[1,2,4]]"
      ],
      [
        "4 3",
        "[]"
      ]
    ],
    "why": "1 + 2 + 4 = 7. Every other choice of three different positive digits totals 6 or at least 8."
  },
  // Count One- and Two-Step Routes
  209: {
    "task": "You need to climb exactly n stairs, moving up one or two stairs at a time. How many different sequences of moves take you to the top?",
    "input": [
      "Number of steps n"
    ],
    "output": "Number of ordered ways to climb exactly n steps.",
    "limits": "1 ≤ n ≤ 45. Different orders count separately.",
    "examples": [
      [
        "4",
        "5"
      ],
      [
        "1",
        "1"
      ]
    ],
    "why": "For four steps the sequences are 1111, 112, 121, 211 and 22. Each digit is one move."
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
        "2 7 9 3 1",
        "12"
      ],
      [
        "2 1 1 2",
        "4"
      ]
    ],
    "why": "Taking 2, 9 and 1 gives 12 without choosing neighboring slots.",
    "task": "Each time slot offers a nonnegative payout. Select slots to maximize total payout. Consecutive slots cannot both be selected."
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
        "2 3 2",
        "3"
      ],
      [
        "1 2 3 1",
        "4"
      ]
    ],
    "why": "The first and last slots are adjacent. The middle slot alone gives the best total of 3.",
    "task": "Each time slot offers a nonnegative payout. Select slots to maximize total payout. Consecutive slots cannot both be selected. The schedule repeats in a circle. If there are at least two slots, the final slot also conflicts with the first."
  },
  // Fewest Coins for a Total
  212: {
    "task": "You have an unlimited number of coins of each listed denomination. Find the fewest coins needed to pay the exact amount. You cannot overpay or receive change.",
    "input": [
      "Space-separated coin values",
      "Amount"
    ],
    "output": "Minimum coin count, or -1 if impossible.",
    "limits": "1–12 denominations. Amount is in [0, 10,000]. Making zero needs no coins.",
    "examples": [
      [
        "1 2 5\n11",
        "3"
      ],
      [
        "2\n3",
        "-1"
      ]
    ],
    "why": "Two 5s and a 1 make 11. Two coins could total at most 10."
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
        "5\n1 2 5",
        "4"
      ],
      [
        "0\n2 3",
        "1"
      ]
    ],
    "why": "The possibilities are 5, 2 + 2 + 1, 2 + 1 + 1 + 1 and five 1s."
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
        "10 9 2 5 3 7 101 18",
        "4"
      ],
      [
        "7 7 7",
        "1"
      ]
    ],
    "why": "2, 3, 7 and 18 occur in that order. No five entries increase strictly."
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
        "abcde\nace",
        "3"
      ],
      [
        "abc\ndef",
        "0"
      ]
    ],
    "why": "a, c and e appear in that order in both strings, using every character of the shorter one."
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
        "horse\nros",
        "3"
      ],
      [
        "same\nsame",
        "0"
      ]
    ],
    "why": "Change h to r to get rorse, delete the second r to get rose, then delete e."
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
        "redblue\nred blue",
        "true"
      ],
      [
        "catsandog\ncats dog sand and cat",
        "false"
      ]
    ],
    "why": "red followed by blue covers the entire text."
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
        "1 5 11 5",
        "true"
      ],
      [
        "1 2 3 5",
        "false"
      ]
    ],
    "why": "11 alone on one side balances 1 + 5 + 5 on the other."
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
        "1 1 1 1 1\n3",
        "5"
      ],
      [
        "0 1\n1",
        "2"
      ]
    ],
    "why": "Giving one of five ones a minus sign and the rest plus signs produces 3. There are five choices."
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
        "3 7",
        "28"
      ],
      [
        "1 5",
        "1"
      ]
    ],
    "why": "Each path uses two down moves and six right moves. Choosing two of eight move positions gives 28 possibilities."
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
        "000\n010\n000",
        "2"
      ],
      [
        "10\n00",
        "0"
      ]
    ],
    "why": "Only the routes along the top and right edges or the left and bottom edges avoid the center."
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
        "[[1,3,1],[1,5,1],[4,2,1]]",
        "7"
      ],
      [
        "[[5]]",
        "5"
      ]
    ],
    "why": "Moving right twice and down twice visits 1, 3, 1, 1 and 1 for a total of 7."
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
        "[[2],[3,4],[6,5,7],[4,1,8,3]]",
        "11"
      ],
      [
        "[[-5]]",
        "-5"
      ]
    ],
    "why": "The path 2 → 3 → 5 → 1 is valid and totals 11."
  },
  // Largest Filled Grid Square
  224: {
    "task": "Find the area of the largest square made entirely of 1 cells in a rectangular binary grid.",
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Area in cells, or 0 if there are no ones.",
    "limits": "1–300 rows and columns. The square must follow the grid axes.",
    "examples": [
      [
        "11\n11",
        "4"
      ],
      [
        "111",
        "1"
      ]
    ],
    "why": "The entire 2 by 2 grid is filled with ones, giving area 4."
  },
  // Highest Product Slice
  225: {
    "task": "Choose a nonempty contiguous segment whose values have the largest possible product. Values can be positive, negative or zero.",
    "input": [
      "Space-separated integers"
    ],
    "output": "Largest product over all consecutive nonempty segments.",
    "limits": "1–20,000 entries between −10 and 10. Products fit signed 32 bits.",
    "examples": [
      [
        "-2 3 -4",
        "24"
      ],
      [
        "-2 0 -1",
        "0"
      ]
    ],
    "why": "All three entries together give 24. The two negative signs cancel."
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
        "226",
        "3"
      ],
      [
        "06",
        "0"
      ]
    ],
    "why": "The splits are 2 2 6, 22 6 and 2 26. The full value 226 is too large."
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
        "cbbd",
        "bb"
      ],
      [
        "racecar",
        "racecar"
      ]
    ],
    "why": "bb is symmetric. Extending it to include c or d breaks the symmetry."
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
        "aaa",
        "6"
      ],
      [
        "abc",
        "3"
      ]
    ],
    "why": "Three single letters, two adjacent pairs and the entire string give six occurrences."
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
        "ab\ncd\nacbd",
        "true"
      ],
      [
        "ab\ncd\nbacd",
        "false"
      ]
    ],
    "why": "Taking a then c then b then d preserves both ab and cd."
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
        "rabbbit\nrabbit",
        "3"
      ],
      [
        "aaa\naaaa",
        "0"
      ]
    ],
    "why": "Choose two of the three b characters while keeping all other letters. There are three choices."
  },
  // Best Reward for Removing Neighbors
  231: {
    "input": [
      "Space-separated token values in line order"
    ],
    "output": "Maximum total coins.",
    "limits": "1–300 values in [0, 100]. Missing neighbors contribute 1. The remaining tokens close each gap.",
    "examples": [
      [
        "3 1 5 8",
        "167"
      ],
      [
        "5",
        "5"
      ]
    ],
    "why": "Removing 1, 5, 3 and then 8 earns 15 + 120 + 24 + 8 = 167."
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
        "1 2 3 0 2",
        "3"
      ],
      [
        "5 4",
        "0"
      ]
    ],
    "why": "Buy at 1, sell at 2, rest a day, then buy at 0 and sell at 2. Total profit is 3."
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
        "1 3 2 8 4 9\n2",
        "8"
      ],
      [
        "1 2 3\n3",
        "0"
      ]
    ],
    "why": "Trading from 1 to 8 earns 5 after fees. Trading from 4 to 9 earns another 3."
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
        "3 3 5 0 0 3 1 4",
        "6"
      ],
      [
        "7 6 5",
        "0"
      ]
    ],
    "why": "One trade from 0 to 3 and a later trade from 1 to 4 each earn 3."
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
        "2\n3 2 6 5 0 3",
        "7"
      ],
      [
        "1\n1 5 2 7",
        "6"
      ]
    ],
    "why": "A trade from 2 to 6 earns 4 and a later trade from 0 to 3 earns 3."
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
        "10 15 20",
        "15"
      ],
      [
        "0 1",
        "0"
      ]
    ],
    "why": "Start at index 1, pay 15 and jump two positions to the top."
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
        "4",
        "4"
      ],
      [
        "0",
        "0"
      ]
    ],
    "why": "The first five values are 0, 1, 1, 2 and 4."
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
        "3",
        "5"
      ],
      [
        "1",
        "1"
      ]
    ],
    "why": "Three arrangements use only dominoes. Two more use a pair of L-shaped tiles."
  },
  // Maximize Block Replacement Totals
  239: {
    "task": "Split the array into consecutive blocks of at most k elements. Replace each element with the largest original value in its block. Choose the split that maximizes the final sum.",
    "input": [
      "Space-separated nonnegative integers",
      "Maximum block length k"
    ],
    "output": "Largest possible sum after replacement.",
    "limits": "1 ≤ k ≤ length ≤ 500. Final answer fits signed 32 bits.",
    "examples": [
      [
        "1 5 2\n2",
        "12"
      ],
      [
        "2 3 7\n1",
        "12"
      ]
    ],
    "why": "Grouping 1 and 5 together makes the sequence 5 5 2, which totals 12."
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
        "0 1 01\n1 1",
        "2"
      ],
      [
        "00 11\n1 1",
        "0"
      ]
    ],
    "why": "Choosing 0 and 1 uses both budgets and gives two strings. Choosing 01 alone gives only one."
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
        "13",
        "2"
      ],
      [
        "12",
        "3"
      ]
    ],
    "why": "13 = 9 + 4. No single integer squared equals 13."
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
        "2 2 1",
        "1"
      ],
      [
        "4 1 2 1 2",
        "4"
      ]
    ],
    "why": "The two copies of 2 form a pair, leaving 1."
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
        "2 2 3 2",
        "3"
      ],
      [
        "0 -7 0 0",
        "-7"
      ]
    ],
    "why": "2 occupies three positions. Only 3 occurs once."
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
        "1 2 1 3 2 5",
        "5 3"
      ],
      [
        "0 -1",
        "0 -1"
      ]
    ],
    "why": "1 and 2 each occur twice. The remaining values are 3 and 5."
  },
  // Count Set Bits
  245: {
    "task": "Count the bits equal to 1 in the binary representation of a positive integer.",
    "input": [
      "A positive integer in decimal"
    ],
    "output": "Number of ones in its binary representation.",
    "limits": "1 ≤ n ≤ 2³¹ − 1.",
    "examples": [
      [
        "11",
        "3"
      ],
      [
        "8",
        "1"
      ]
    ],
    "why": "11 in decimal is 1011 in binary, containing three ones."
  },
  // Reverse a Binary Word
  246: {
    "task": "Write the input as exactly 32 binary digits. Reverse their order and return the value represented by the reversed digits.",
    "input": [
      "A nonnegative even integer in decimal"
    ],
    "output": "Reversed 32-bit value in decimal.",
    "limits": "0 ≤ n ≤ 2³¹ − 2. Keep leading zeros when reversing the 32 positions.",
    "examples": [
      [
        "2",
        "1073741824"
      ],
      [
        "0",
        "0"
      ]
    ],
    "why": "The only set bit moves from position 1 to position 30 counting from the right, producing 2³⁰."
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
        "4",
        "0 1 1 2 1"
      ],
      [
        "0",
        "0"
      ]
    ],
    "why": "0, 1, 10, 11 and 100 have 0, 1, 1, 2 and 1 set bits respectively."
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
        "5 7",
        "4"
      ],
      [
        "7 7",
        "7"
      ]
    ],
    "why": "101, 110 and 111 share only the high bit. The result is 100 in binary, or 4."
  },
  // Integer Exponentiation
  249: {
    "task": "Compute x raised to the integer power n. A negative exponent means the reciprocal of the corresponding positive power.",
    "input": [
      "Base x and integer exponent n separated by a space"
    ],
    "output": "The numerical result in decimal form.",
    "limits": "−100 < x < 100. n is a signed 32-bit integer. If x is zero, n must be positive.",
    "examples": [
      [
        "2 -3",
        "0.125"
      ],
      [
        "3 0",
        "1"
      ]
    ],
    "why": "2 raised to −3 equals 1 divided by 8."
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
        "19",
        "true"
      ],
      [
        "2",
        "false"
      ]
    ],
    "why": "19 leads to 82, then 68, then 100 and finally 1."
  },
};
