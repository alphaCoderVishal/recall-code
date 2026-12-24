// RecallCode practice inputs and expected outputs, keyed by curriculum number.
export default {
  // Add Reversed Digit Chains
  85: {
    "input": [
      "First list with one digit per node, separated by spaces",
      "Second list in the same format"
    ],
    "output": "Sum digits from least to most significant, separated by spaces.",
    "limits": "1–100 digits per list. No leading zeros except for the number 0.",
    "examples": [
      [
        "6 8 1\n9 4",
        "5 3 2"
      ],
      [
        "8 9\n7",
        "5 0 1"
      ]
    ],
    "why": "The counters represent 186 and 49. Their total 235 begins with a 5 in storage."
  },
  // Unlink by Distance from Tail
  86: {
    "input": [
      "Space-separated values from the head to the tail",
      "Position n counted from the end"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1–1,000 nodes. The tail is position 1. The removal position is between 1 and the node count.",
    "examples": [
      [
        "8 5 2 6 7\n3",
        "8 5 6 7"
      ],
      [
        "41\n1",
        "[]"
      ]
    ],
    "why": "Counting back from 7 visits 7, 6 and then 2, so unlink 2."
  },
  // Merge Two Ordered Chains
  87: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "Up to 1,000 nodes per sorted list. Keep duplicates.",
    "examples": [
      [
        "-6 4 11\n-3 4 8",
        "-6 -3 4 4 8 11"
      ],
      [
        "20\n4 5 6",
        "4 5 6 20"
      ]
    ],
    "why": "Both nodes labeled 4 survive between −3 and 8."
  },
  // Merge Many Ordered Chains
  88: {
    "input": [
      "JSON array of sorted lists, with [] for an empty list"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "Up to 10,000 lists and 10,000 nodes in total.",
    "examples": [
      [
        "[[3,9],[],[-1,7],[4,4]]",
        "-1 3 4 4 7 9"
      ],
      [
        "[[],[],[]]",
        "[]"
      ]
    ],
    "why": "The first live heads are 3, −1 and 4. Start with −1, then take 3."
  },
  // Exchange Neighboring Nodes
  89: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Begin pairing at the head.",
    "examples": [
      [
        "9 1 7 3 6",
        "1 9 3 7 6"
      ],
      [
        "12 6",
        "6 12"
      ]
    ],
    "why": "The first two links reverse 9 with 1. The next pair reverses 7 with 3."
  },
  // Reverse Full Blocks of Nodes
  90: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Group size k"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1 ≤ k ≤ length ≤ 5,000. Keep the original node values.",
    "examples": [
      [
        "6 4 9 8 7 2 1\n3",
        "9 4 6 2 7 8 1"
      ],
      [
        "8 4 7\n1",
        "8 4 7"
      ]
    ],
    "why": "The first six nodes make two full triples. The final 1 stays in place."
  },
  // Circular Shift of a Chain
  91: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Shift k"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–500 nodes. 0 ≤ k ≤ 2³¹ − 1. A right shift moves the tail to the front.",
    "examples": [
      [
        "6 1 4 9 7\n8",
        "4 9 7 6 1"
      ],
      [
        "8 5 6\n6",
        "8 5 6"
      ]
    ],
    "why": "After one full cycle, three tail moves remain. The new head is 4."
  },
  // Discard Repeated Runs in a List
  92: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes in nondecreasing order.",
    "examples": [
      [
        "1 1 4 7 7 8 9 9",
        "4 8"
      ],
      [
        "12 12 12",
        "[]"
      ]
    ],
    "why": "Only 4 and 8 have no other node with the same key."
  },
  // Collapse Repeats in a List
  93: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes in nondecreasing order.",
    "examples": [
      [
        "-2 -2 0 5 5 5 12",
        "-2 0 5 12"
      ],
      [
        "7 8 9",
        "7 8 9"
      ]
    ],
    "why": "The two copies of −2 become one node. The three fives also become one."
  },
  // Stable Split Around a Pivot
  94: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Partition value x"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Equal values belong to the second group.",
    "examples": [
      [
        "8 2 5 9 1 5\n5",
        "2 1 8 5 9 5"
      ],
      [
        "-1 3 -5\n0",
        "-1 -5 3"
      ]
    ],
    "why": "The low group is 2 then 1. Both fives stay in the other group."
  },
  // Reverse a List Segment
  95: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Positions left and right separated by a space"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1 ≤ left ≤ right ≤ length ≤ 500. Both endpoints are included.",
    "examples": [
      [
        "7 6 5 8 1\n2 4",
        "7 8 5 6 1"
      ],
      [
        "6 1 8\n2 2",
        "6 1 8"
      ]
    ],
    "why": "Only the middle segment 6, 5, 8 changes direction."
  },
  // Detect a Cycle in a Chain
  96: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Zero-based node index linked from the tail, or -1 if none"
    ],
    "output": "true for a cycle, otherwise false.",
    "limits": "0–10,000 nodes. Use the index only to build the list, then pass the head alone.",
    "examples": [
      [
        "9 1 5 9 2\n2",
        "true"
      ],
      [
        "4 4 4 4\n-1",
        "false"
      ]
    ],
    "why": "The tail links to the node labeled 5, which the traversal has already visited."
  },
  // Locate the Cycle Entrance
  97: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list.",
      "Zero-based node index linked from the tail, or -1 if none"
    ],
    "output": "Entry node’s value, or null if there is no cycle.",
    "limits": "0–10,000 nodes. Use the index only to build the list. The method must identify the actual node.",
    "examples": [
      [
        "8 5 1 7 3\n3",
        "7"
      ],
      [
        "8 8 5\n-1",
        "null"
      ]
    ],
    "why": "The traversal enters the repeating segment at 7, then cycles through 3 and back to 7."
  },
  // Weave Head and Tail Nodes
  98: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1–50,000 nodes. Modify links in place.",
    "examples": [
      [
        "6 8 4 9 2 7",
        "6 7 8 2 4 9"
      ],
      [
        "3 8 6",
        "3 6 8"
      ]
    ],
    "why": "Start with 6 and 7, then take 8 and 2 from the exposed ends."
  },
  // Insert Nodes into Sorted Position
  99: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1–5,000 nodes. Reuse all nodes and keep repeated values.",
    "examples": [
      [
        "9 4 6 4 3",
        "3 4 4 6 9"
      ],
      [
        "5 -6",
        "-6 5"
      ]
    ],
    "why": "After inserting 6, the sorted part reads 4, 6, 9. The final 3 becomes the head."
  },
  // Merge Sort a Chain
  100: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–50,000 nodes. Values can be negative or repeated.",
    "examples": [
      [
        "17 -5 0 2 -9 2",
        "-9 -5 0 2 2 17"
      ],
      [
        "13 13",
        "13 13"
      ]
    ],
    "why": "The two negative nodes lead the result, followed by zero and both copies of 2."
  },
  // First Shared Node
  101: {
    "input": [
      "Private prefix of A",
      "Private prefix of B",
      "Shared suffix, built once and attached to both prefixes"
    ],
    "output": "Value of the first shared node, or null.",
    "limits": "Each list has up to 30,000 nodes. Each line uses spaces or a blank line for no nodes.",
    "examples": [
      [
        "8 4 2\n4 2\n6 9",
        "6"
      ],
      [
        "3\n7 6 1\n12",
        "12"
      ]
    ],
    "why": "The prefixes end with identical values but are built separately. Only the suffix starting at 6 shares storage."
  },
  // Unlink Every Match
  102: {
    "input": [
      "Space-separated values from head to tail. A blank line represents an empty list.",
      "Value to remove"
    ],
    "output": "Values from the new head to the tail separated by spaces. If the method returns null, print [].",
    "limits": "0–10,000 nodes. Remove matching nodes even at the head.",
    "examples": [
      [
        "6 6 2 6 8 6\n6",
        "2 8"
      ],
      [
        "11 11 11\n11",
        "[]"
      ]
    ],
    "why": "Skipping the leading sixes makes 2 the head. Only 8 survives after it."
  },
  // Reverse a Node Chain
  103: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–5,000 nodes. Reverse links between the existing nodes.",
    "examples": [
      [
        "6 2 8 3 1",
        "1 3 8 2 6"
      ],
      [
        "4 9",
        "9 4"
      ]
    ],
    "why": "The final link from 3 to 1 becomes the first link from 1 to 3."
  },
  // Mirror Check on a List
  104: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "true if symmetric, otherwise false.",
    "limits": "1–100,000 nodes. Restore the original links before returning.",
    "examples": [
      [
        "7 4 9 4 7",
        "true"
      ],
      [
        "3 3 8 3",
        "false"
      ]
    ],
    "why": "The outer sevens match and both neighbors of 9 are fours."
  },
  // Erase a Node Without the Head
  105: {
    "input": [
      "Space-separated node values from head to tail",
      "Value of the node given to the method"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "2–1,000 distinct values. The harness locates the specified node before invoking the method.",
    "examples": [
      [
        "18 4 5 9 7\n9",
        "18 4 5 7"
      ],
      [
        "21 13 6\n21",
        "13 6"
      ]
    ],
    "why": "The visible sequence must jump from 5 to 7 and be one node shorter."
  },
  // Regroup Nodes by Position Parity
  106: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–10,000 nodes. Count the head as position 1.",
    "examples": [
      [
        "6 2 4 9 3 5",
        "6 4 3 2 9 5"
      ],
      [
        "11 15",
        "11 15"
      ]
    ],
    "why": "Positions 1, 3 and 5 supply 6, 4 and 3. The even positions follow."
  },
  // Add Forward Digit Chains
  107: {
    "input": [
      "First list with one digit per node, separated by spaces",
      "Second list in the same format"
    ],
    "output": "Sum digits from most to least significant, separated by spaces.",
    "limits": "1–100 decimal digits per list. No leading zeros except for 0.",
    "examples": [
      [
        "6 9 4\n8 7",
        "7 8 1"
      ],
      [
        "8 3\n2 0",
        "1 0 3"
      ]
    ],
    "why": "The units produce a carry and the tens do too, giving 694 + 87 = 781."
  },
  // Find the Second Middle Node
  108: {
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Value in the selected middle node.",
    "limits": "1–100 nodes. The method returns the node itself.",
    "examples": [
      [
        "5 7 4 2 6 9",
        "2"
      ],
      [
        "9 6 1 4 3",
        "1"
      ]
    ],
    "why": "The two middle nodes hold 4 and 2. The latter is closer to the tail."
  },
  // Clone a Chain with Cross-Links
  109: {
    "input": [
      "JSON array of [value,randomIndex] pairs in next order. Use null for no random link."
    ],
    "output": "The copied list in the same compact JSON format.",
    "limits": "0–1,000 nodes. Indices start at 0. Random links may point back to the same node.",
    "examples": [
      [
        "[[4,2],[8,null],[4,0]]",
        "[[4,2],[8,null],[4,0]]"
      ],
      [
        "[[10,1],[12,1]]",
        "[[10,1],[12,1]]"
      ]
    ],
    "why": "The two nodes labeled 4 point to each other. Their copies must form a separate pair."
  },
  // Flatten Nested Node Chains
  110: {
    "input": [
      "Space-separated top-level nodes",
      "Optional lines of parent:child values, in parent-before-child order"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1–1,000 nodes. Use unique labels in this text format. A child line such as 2:4 5 attaches 4 then 5 to node 2.",
    "examples": [
      [
        "9 4 2\n9:6 7\n6:3",
        "9 6 3 7 4 2"
      ],
      [
        "5 8\n8:1",
        "5 8 1"
      ]
    ],
    "why": "After 9, descend to 6 and then 3 before resuming with 7 and returning to 4."
  },
  // Build an Indexed Node List
  111: {
    "input": [
      "One command per line. Use addAtHead x, addAtTail x, addAtIndex i x, deleteAtIndex i or get i."
    ],
    "output": "Results of get commands in order, separated by spaces.",
    "limits": "Start empty. Up to 2,000 commands. Index 0 is the head. Inserting at the size appends.",
    "examples": [
      [
        "addAtTail 8\naddAtHead 5\naddAtIndex 1 7\nget 1\ndeleteAtIndex 1\nget 1",
        "7 8"
      ],
      [
        "addAtIndex 2 6\nget 0",
        "-1"
      ]
    ],
    "why": "The middle insertion gives 5, 7, 8. Removing 7 moves 8 into slot 1."
  },
  // Balanced Brackets
  112: {
    "input": [
      "A single string made of () [] {}"
    ],
    "output": "true if the entire string is well nested, otherwise false.",
    "limits": "1–10,000 brackets. Every pair must close in the reverse order in which it opened.",
    "examples": [
      [
        "{[()]}[]",
        "true"
      ],
      [
        "[({)}]",
        "false"
      ]
    ],
    "why": "The first six brackets close from the inside out. The last pair forms a second complete group."
  },
  // Longest Balanced Parenthesis Span
  113: {
    "input": [
      "One line of round parentheses"
    ],
    "output": "Maximum length measured in characters, or 0.",
    "limits": "0–30,000 characters. The chosen piece must be consecutive.",
    "examples": [
      [
        ")()(()())(",
        "8"
      ],
      [
        ")(()(",
        "2"
      ]
    ],
    "why": "Ignoring the stray first and last characters leaves four matched pairs."
  },
  // Canonical Unix Path
  114: {
    "input": [
      "One absolute path beginning with /"
    ],
    "output": "Canonical path starting with /, with single separators and no trailing slash except at root.",
    "limits": "1–3,000 characters. Names like ... are literal directories.",
    "examples": [
      [
        "/logs//may/../june/./raw/",
        "/logs/june/raw"
      ],
      [
        "/../../.cache/.../",
        "/.cache/..."
      ]
    ],
    "why": "Going up from may returns to logs. June and raw then extend that path."
  },
  // Largest Bar Chart Rectangle
  115: {
    "input": [
      "Space-separated heights from left to right"
    ],
    "output": "Largest area as an integer.",
    "limits": "1–100,000 bars up to height 10,000. A rectangle spans consecutive whole bars.",
    "examples": [
      [
        "4 7 5 3 1",
        "12"
      ],
      [
        "9 1 9",
        "9"
      ]
    ],
    "why": "A height of 3 fits the first four bars. The two taller middle bars yield only 10."
  },
  // Largest Filled Grid Rectangle
  116: {
    "input": [
      "One row per line, using 0 and 1 without spaces"
    ],
    "output": "Largest rectangle area in cells, or 0.",
    "limits": "Up to 200 rows and columns. Rectangle sides follow the grid axes.",
    "examples": [
      [
        "1110\n1111\n0011",
        "6"
      ],
      [
        "010\n111\n010",
        "3"
      ]
    ],
    "why": "The first three columns of the top two rows form a filled rectangle."
  },
  // Postfix Arithmetic
  117: {
    "input": [
      "Space-separated integers and operators in postfix order"
    ],
    "output": "Final integer result.",
    "limits": "1–10,000 tokens. Each operator combines the two preceding available results in left-to-right order.",
    "examples": [
      [
        "18 4 - 3 /",
        "4"
      ],
      [
        "5 9 - 2 *",
        "-8"
      ]
    ],
    "why": "Subtract 4 from 18 before dividing the resulting 14 by 3."
  },
  // Stack with Constant-Time Minimum
  118: {
    "input": [
      "One command per line. Use push x, pop, top or getMin."
    ],
    "output": "Results of top and getMin in order, separated by spaces. pop prints nothing.",
    "limits": "Start empty. Up to 30,000 commands with signed 32-bit values. top reads the most recent item and getMin reads the least.",
    "examples": [
      [
        "push 8\npush -2\npush 3\ngetMin\npop\npop\ntop\ngetMin",
        "-2 8 8"
      ],
      [
        "push 9\npush 9\npop\ngetMin",
        "9"
      ]
    ],
    "why": "The minimum stays at −2 until two removals leave only 8."
  },
  // Signed Expression Evaluator
  119: {
    "input": [
      "One line containing the complete expression"
    ],
    "output": "Integer value of the expression.",
    "limits": "1–300,000 characters. All numbers and intermediate values fit signed 32 bits.",
    "examples": [
      [
        "20 - (8 - (3 + 1))",
        "16"
      ],
      [
        "-(9-14)+2",
        "7"
      ]
    ],
    "why": "The inner sum is 4. The outer subtraction therefore removes 4 from 20."
  },
  // Queue-Backed Stack
  120: {
    "input": [
      "One command per line. Use push x, pop, top or empty."
    ],
    "output": "Space-separated results for pop, top and empty. Use true or false for empty.",
    "limits": "Start empty. Up to 100 commands. top reads the most recent value and pop removes and returns it.",
    "examples": [
      [
        "push 8\npush 3\ntop\npop\ntop",
        "3 3 8"
      ],
      [
        "push 11\nempty\npop\nempty",
        "false 11 true"
      ]
    ],
    "why": "Reading the top leaves 3 in place. Removing it exposes 8."
  },
  // Stack-Backed Queue
  121: {
    "input": [
      "One command per line. Use push x, pop, peek or empty."
    ],
    "output": "Space-separated results for pop, peek and empty. Use true or false for empty.",
    "limits": "Start empty. Up to 100 commands. peek reads the oldest item and pop removes and returns it.",
    "examples": [
      [
        "push 7\npush 2\npeek\npop\npeek",
        "7 7 2"
      ],
      [
        "empty\npush 9\npop\nempty",
        "true 9 true"
      ]
    ],
    "why": "The earlier 7 is visible first. Removing it exposes the later 2."
  },
  // Smallest Unique Letter Sequence
  122: {
    "input": [
      "One lowercase word"
    ],
    "output": "Alphabetically earliest qualifying subsequence.",
    "limits": "1–10,000 letters. You may delete letters but must keep the others in their original order.",
    "examples": [
      [
        "dbadbc",
        "adbc"
      ],
      [
        "zxyxz",
        "xyz"
      ]
    ],
    "why": "Starting at a is possible because d and b reappear. The remaining d must come before b."
  },
  // Expand Nested Repetitions
  123: {
    "input": [
      "One encoded string"
    ],
    "output": "Fully expanded string.",
    "limits": "1–100 encoded characters. Each count is 1–300. Expanded length ≤ 100,000.",
    "examples": [
      [
        "q2[r2[s]]t",
        "qrssrsst"
      ],
      [
        "2[ab]3[z]",
        "ababzzz"
      ]
    ],
    "why": "The inner repeat yields ss. Two copies of rss sit between q and t."
  },
  // Smallest Number After Deletions
  124: {
    "input": [
      "Decimal digit string",
      "Number k of deletions"
    ],
    "output": "Remaining number without leading zeros, or 0 if empty.",
    "limits": "1 ≤ k ≤ length ≤ 100,000. Remaining digits must keep their order.",
    "examples": [
      [
        "638271\n3",
        "271"
      ],
      [
        "70041\n2",
        "1"
      ]
    ],
    "why": "Dropping 6, 3 and 8 allows 2 to lead with two digits left."
  },
  // Next Larger Value Queries
  125: {
    "input": [
      "Query values",
      "Reference values"
    ],
    "output": "One answer per query separated by spaces. Use -1 if no greater value follows.",
    "limits": "1–1,000 reference values. Each line contains distinct values.",
    "examples": [
      [
        "6 14 3\n6 3 9 14 2",
        "9 -1 9"
      ],
      [
        "8 1\n1 5 8 4",
        "-1 5"
      ]
    ],
    "why": "Both 6 and 3 first encounter a larger reading at 9. Nothing after 14 beats it."
  },
  // Next Larger Value on a Ring
  126: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Space-separated answers in original order.",
    "limits": "1–10,000 entries. Wrap from the last position to the first at most once.",
    "examples": [
      [
        "6 3 9 8 2",
        "9 9 -1 9 6"
      ],
      [
        "7 7 5",
        "-1 -1 7"
      ]
    ],
    "why": "The final 2 wraps to 6. The 8 must wrap farther to reach 9."
  },
  // Wait for a Warmer Day
  127: {
    "input": [
      "Space-separated temperatures in chronological order"
    ],
    "output": "Waiting times in days separated by spaces.",
    "limits": "1–100,000 temperatures in [30, 100]. Equal temperatures are insufficient.",
    "examples": [
      [
        "62 59 62 67 61 69",
        "3 1 1 2 1 0"
      ],
      [
        "75 71 71 60",
        "0 0 0 0"
      ]
    ],
    "why": "Day three ties the initial 62. Only day four beats it, after three days."
  },
  // Stack Ordered by Frequency
  128: {
    "input": [
      "One command per line. Use push x or pop."
    ],
    "output": "Popped values in order separated by spaces.",
    "limits": "Start empty. Up to 20,000 commands. Count only entries still present.",
    "examples": [
      [
        "push 8\npush 3\npush 8\npush 3\npop\npop",
        "3 8"
      ],
      [
        "push 6\npush 6\npush 9\npop",
        "6"
      ]
    ],
    "why": "Both values occur twice, but 3 arrived last. Its removal leaves 8 ahead."
  },
  // Streaming Price Span
  129: {
    "input": [
      "Space-separated prices in arrival order"
    ],
    "output": "One span per day separated by spaces.",
    "limits": "1–10,000 prices in [1, 100,000]. Include today and stop at the first higher earlier price.",
    "examples": [
      [
        "51 43 43 47 60",
        "1 1 2 3 5"
      ],
      [
        "12 9 4",
        "1 1 1"
      ]
    ],
    "why": "The 47 extends back over both 43s but stops at 51. The 60 covers every day."
  },
  // Cancel Equal Neighbors
  130: {
    "input": [
      "One lowercase word"
    ],
    "output": "Remaining letters, or a blank line if none remain.",
    "limits": "1–100,000 letters. Remove two equal neighbors at a time.",
    "examples": [
      [
        "qrrppqz",
        "z"
      ],
      [
        "nooook",
        "nk"
      ]
    ],
    "why": "Removing rr and pp brings the two q letters together. Cancelling them leaves z."
  },
  // Repair Unbalanced Parentheses
  131: {
    "input": [
      "One line of lowercase letters and round parentheses"
    ],
    "output": "Any balanced result using the fewest deletions, or a blank line for an empty result.",
    "limits": "1–100,000 characters. Keep all letters in their original order.",
    "examples": [
      [
        ")x(y(z))w(",
        "x(y(z))w"
      ],
      [
        ")sun((",
        "sun"
      ]
    ],
    "why": "The first closer has no opener and the final opener has no closer. Everything inside is balanced."
  },
  // Apply Backspace Markers
  132: {
    "input": [
      "One string of lowercase letters and stars"
    ],
    "output": "Surviving characters in order, or a blank line if none remain.",
    "limits": "1–100,000 characters. Process stars in input order.",
    "examples": [
      [
        "not*e**w",
        "nw"
      ],
      [
        "call**m",
        "cam"
      ]
    ],
    "why": "The first star drops t. The next two remove e and o before w arrives."
  },
  // Select by Descending Rank
  133: {
    "input": [
      "Space-separated integers",
      "Rank k"
    ],
    "output": "Value at one-based rank k, counting repeated values separately.",
    "limits": "1 ≤ k ≤ length ≤ 100,000. Each value is in [−10,000, 10,000].",
    "examples": [
      [
        "12 7 12 3 10 8\n3",
        "10"
      ],
      [
        "-3 -8 -1\n2",
        "-3"
      ]
    ],
    "why": "Two twelves occupy the first two places, leaving 10 in third."
  },
  // Running Median
  134: {
    "input": [
      "One command per line. Use addNum x or findMedian."
    ],
    "output": "Medians in query order separated by spaces. Write whole results without a decimal suffix.",
    "limits": "Up to 50,000 commands. For an even count average the two middle values in sorted order.",
    "examples": [
      [
        "addNum 9\naddNum -4\nfindMedian\naddNum 5\nfindMedian",
        "2.5 5"
      ],
      [
        "addNum 14\naddNum 8\nfindMedian",
        "11"
      ]
    ],
    "why": "The first two values average to 2.5. After the insertion, 5 falls between them."
  },
  // Frequency Leaders
  135: {
    "input": [
      "Space-separated integers",
      "Number k of distinct values to return"
    ],
    "output": "The k most frequent values separated by spaces, in any order.",
    "limits": "1–100,000 integers. 1 ≤ k ≤ distinct value count.",
    "examples": [
      [
        "7 5 3 7 5 7 1 7\n2",
        "5 7"
      ],
      [
        "6 9 6 8\n1",
        "6"
      ]
    ],
    "why": "ID 7 appears four times and ID 5 twice. Every other ID appears once."
  },
  // Lowest Pair Totals
  136: {
    "input": [
      "First sorted array",
      "Second sorted array",
      "Number k of pairs"
    ],
    "output": "Compact JSON array of [first value,second value] pairs in increasing sum order. Ties may be in either order.",
    "limits": "1–100,000 entries per array. 1 ≤ k ≤ 10,000. Return all pairs if fewer than k exist.",
    "examples": [
      [
        "3 8 16\n2 6 13\n3",
        "[[3,2],[3,6],[8,2]]"
      ],
      [
        "4 4\n9\n5",
        "[[4,9],[4,9]]"
      ]
    ],
    "why": "The first three sums are 5, 9 and 10. The next is 14."
  },
  // Rank Selection in a Sorted Grid
  137: {
    "input": [
      "Square matrix as a JSON array of rows",
      "Rank k"
    ],
    "output": "Value at one-based rank k.",
    "limits": "1 ≤ n ≤ 300 and 1 ≤ k ≤ n². Repeated entries occupy separate ranks.",
    "examples": [
      [
        "[[1,5,7],[3,5,12],[4,9,16]]\n5",
        "5"
      ],
      [
        "[[-9,-2],[-4,8]]\n2",
        "-4"
      ]
    ],
    "why": "In order the first five entries are 1, 3, 4, 5 and 5."
  },
  // Schedule Tasks with Cooldowns
  138: {
    "input": [
      "Task labels without spaces",
      "Cooldown n"
    ],
    "output": "Minimum number of intervals including idle time.",
    "limits": "1–10,000 tasks. 0 ≤ n ≤ 100. Run tasks in any order, one per interval.",
    "examples": [
      [
        "QQQRRS\n2",
        "7"
      ],
      [
        "ZZXY\n1",
        "4"
      ]
    ],
    "why": "Q R S Q R idle Q fits in seven slots. Three Q jobs alone require that span."
  },
  // Track a Streaming Rank
  139: {
    "input": [
      "Rank k",
      "Initial integers",
      "One add x command per remaining line"
    ],
    "output": "Kth largest after each addition, separated by spaces.",
    "limits": "1 ≤ k ≤ 10,000. Up to 10,000 additions. The initial line may be blank.",
    "examples": [
      [
        "3\n11 4 9\nadd 8\nadd 16",
        "8 9"
      ],
      [
        "2\n6\nadd 6\nadd 5",
        "6 6"
      ]
    ],
    "why": "The first top three are 11, 9 and 8. Inserting 16 displaces 8."
  },
  // Separate Identical Neighbors
  140: {
    "input": [
      "One lowercase word"
    ],
    "output": "Any valid arrangement, or a blank line if impossible.",
    "limits": "1–500 letters. Use every character exactly once.",
    "examples": [
      [
        "ppqpq",
        "pqpqp"
      ],
      [
        "ttttsss",
        "tststst"
      ]
    ],
    "why": "The two q letters separate three copies of p."
  },
  // Nearest Points to the Origin
  141: {
    "input": [
      "JSON array of [x,y] points",
      "Number k of points"
    ],
    "output": "Chosen points as a compact JSON array in any order.",
    "limits": "1 ≤ k ≤ point count ≤ 10,000. Coordinates are in [−10,000, 10,000].",
    "examples": [
      [
        "[[4,1],[-1,1],[0,3],[6,2]]\n2",
        "[[-1,1],[0,3]]"
      ],
      [
        "[[7,7],[3,-1]]\n1",
        "[[3,-1]]"
      ]
    ],
    "why": "Squared distances of 2 and 9 beat 17 and 40."
  },
  // Repeated Weight Cancellation
  142: {
    "input": [
      "Space-separated stone weights"
    ],
    "output": "Remaining weight, or 0.",
    "limits": "1–30 weights of 1 to 1,000 units each.",
    "examples": [
      [
        "14 9 6 3",
        "2"
      ],
      [
        "13 7 6",
        "0"
      ]
    ],
    "why": "The first cancellation leaves 5, 6 and 3. The next leaves 1 and 3, whose difference is 2."
  },
  // Left-Root-Right Traversal
  143: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values in visit order separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Visit every node once.",
    "examples": [
      [
        "8 4 12 null 6",
        "4 6 8 12"
      ],
      [
        "7 9 null 2",
        "2 9 7"
      ]
    ],
    "why": "The branch rooted at 4 emits 4 then 6 before the root emits 8."
  },
  // Check Search Tree Bounds
  144: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "true for a valid binary search tree, otherwise false.",
    "limits": "1–10,000 nodes with signed 32-bit keys. The ordering rule covers entire subtrees.",
    "examples": [
      [
        "12 5 16 3 13",
        "false"
      ],
      [
        "14 6 20 1 9 18 31",
        "true"
      ]
    ],
    "why": "Although 13 belongs to the right of 5 locally, it is too large for the left subtree of 12."
  },
  // Equal Tree Structures
  145: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree.",
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "true if both trees match, otherwise false.",
    "limits": "0–1,000 nodes per tree. Missing children must occur on the same sides.",
    "examples": [
      [
        "8 6 9 null 2\n8 6 9 null 2",
        "true"
      ],
      [
        "6 4 5\n6 5 4",
        "false"
      ]
    ],
    "why": "Both snapshots put 2 at the path left then right and leave the opposite child of 6 empty."
  },
  // Mirror Symmetry in a Tree
  146: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "true for a symmetric tree, otherwise false.",
    "limits": "1–1,000 nodes. Compare left and right as mirror images.",
    "examples": [
      [
        "7 9 9 4 null null 4",
        "true"
      ],
      [
        "6 3 3 7 null 7",
        "false"
      ]
    ],
    "why": "The fours occupy opposite outer edges, and both inner positions are empty."
  },
  // Read a Tree by Level
  147: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Levels from top to bottom as a compact JSON array of arrays.",
    "limits": "0–2,000 nodes. Begin at the root.",
    "examples": [
      [
        "15 8 21 6 null 18",
        "[[15],[8,21],[6,18]]"
      ],
      [
        "4 null 9 7",
        "[[4],[9],[7]]"
      ]
    ],
    "why": "The grandchildren 6 and 18 share a level despite belonging to different parents."
  },
  // Alternate Direction by Tree Level
  148: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Levels from top to bottom as a compact JSON array of arrays.",
    "limits": "0–2,000 nodes. Visit the root level left to right.",
    "examples": [
      [
        "8 5 1 null 4 7 6",
        "[[8],[1,5],[4,7,6]]"
      ],
      [
        "9 7 null 5",
        "[[9],[7],[5]]"
      ]
    ],
    "why": "The second row reads 1 before 5. The third returns to normal order."
  },
  // Longest Root-to-Leaf Depth
  149: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Maximum number of nodes on a root-to-leaf path.",
    "limits": "0–10,000 nodes. A single root has depth 1.",
    "examples": [
      [
        "9 3 6 1 null null 4 8",
        "4"
      ],
      [
        "13",
        "1"
      ]
    ],
    "why": "The longest lookup follows 9, 3, 1 and 8."
  },
  // Rebuild from Root-First and Inorder Visits
  150: {
    "input": [
      "Preorder values, root before children",
      "Inorder values, root between left and right subtrees"
    ],
    "output": "Tree in level order with spaces between values. Mark missing children with null and omit trailing nulls. Use [] for an empty tree.",
    "limits": "1–3,000 distinct nodes. Both lines contain the same values separated by spaces.",
    "examples": [
      [
        "9 5 7 12\n5 7 9 12",
        "9 5 12 null 7"
      ],
      [
        "8 6 4\n4 6 8",
        "8 6 null 4"
      ]
    ],
    "why": "The first recording gives root 9. The second places 5 and 7 on its left and 12 on its right."
  },
  // Rebuild from Inorder and Root-Last Visits
  151: {
    "input": [
      "Inorder values, root between left and right subtrees",
      "Postorder values, root after children"
    ],
    "output": "Tree in level order with spaces between values. Mark missing children with null and omit trailing nulls. Use [] for an empty tree.",
    "limits": "1–3,000 distinct nodes. Both lines contain the same values separated by spaces.",
    "examples": [
      [
        "4 8 10 14\n4 10 14 8",
        "8 4 14 null null 10"
      ],
      [
        "6 9 11\n11 9 6",
        "6 null 9 null 11"
      ]
    ],
    "why": "The last key of the second walk is 8. In the right subtree, 10 sits to the left of 14."
  },
  // Search Tree from a Sorted Sequence
  152: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Tree in level order with spaces between values. Mark missing children with null and omit trailing nulls. Use [] for an empty tree.",
    "limits": "1–10,000 distinct entries. At each node the two subtree heights must differ by at most 1.",
    "examples": [
      [
        "2 4 7 9 13 18 20",
        "9 4 18 2 7 13 20"
      ],
      [
        "-5 6 11",
        "6 -5 11"
      ]
    ],
    "why": "The median 9 divides the input into two groups of three. Each group forms a two-level tree."
  },
  // Check Subtree Height Differences
  153: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "true if balanced at every node, otherwise false.",
    "limits": "0–5,000 nodes. Check every node, including the root.",
    "examples": [
      [
        "9 5 8 2 null null 6",
        "true"
      ],
      [
        "5 null 6 null 7",
        "false"
      ]
    ],
    "why": "Both branches of 9 have height two, and each child has only a one-level imbalance."
  },
  // Nearest Leaf Depth
  154: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Minimum depth, or 0 for an empty tree.",
    "limits": "0–100,000 nodes. Count the root and the leaf.",
    "examples": [
      [
        "6 9 7 4 1",
        "2"
      ],
      [
        "5 3 null 8",
        "3"
      ]
    ],
    "why": "The right branch reaches leaf 7 as soon as the walk leaves 6."
  },
  // Root-to-Leaf Target
  155: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree.",
      "Target sum"
    ],
    "output": "true if such a path exists, otherwise false.",
    "limits": "0–5,000 nodes with values in [−1,000, 1,000]. The last node must be a leaf.",
    "examples": [
      [
        "12 7 -3 8 null 5\n14",
        "true"
      ],
      [
        "8 3 4\n8",
        "false"
      ]
    ],
    "why": "The route through −3 and 5 gives 12 − 3 + 5 = 14."
  },
  // List Root-to-Leaf Targets
  156: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree.",
      "Target sum"
    ],
    "output": "Matching paths as a compact JSON array of arrays. Use [] when none match.",
    "limits": "0–5,000 nodes with values in [−1,000, 1,000]. Include both endpoints.",
    "examples": [
      [
        "8 4 6 3 null 1\n15",
        "[[8,4,3],[8,6,1]]"
      ],
      [
        "5 6 9\n5",
        "[]"
      ]
    ],
    "why": "The two branches each contribute 7 after the root, so both routes qualify."
  },
  // Unroll a Tree in Preorder
  157: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values along the new right chain separated by spaces, or [] if empty.",
    "limits": "0–2,000 nodes. Preorder visits a node, its left subtree and then its right subtree.",
    "examples": [
      [
        "7 2 8 4 5 null 6",
        "7 2 4 5 8 6"
      ],
      [
        "5 null 9 4",
        "5 9 4"
      ]
    ],
    "why": "The full branch beginning at 2 must appear before the chain reaches 8."
  },
  // Link Peers in a Perfect Tree
  158: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values following next links on each level, ending each level with #. Separate tokens with spaces.",
    "limits": "Up to 4,095 nodes. All internal nodes have two children and all leaves are at the same depth.",
    "examples": [
      [
        "6 3 8 4 1 9 5",
        "6 # 3 8 # 4 1 9 5 #"
      ],
      [
        "11 6 2",
        "11 # 6 2 #"
      ]
    ],
    "why": "The bottom row crosses from 1 to 9 even though they have different parents."
  },
  // Link Peers in a Sparse Tree
  159: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values following next links on each level, ending each level with #. Separate tokens with spaces.",
    "limits": "0–6,000 nodes. A link may cross between different parents.",
    "examples": [
      [
        "5 3 7 null 8 null 6",
        "5 # 3 7 # 8 6 #"
      ],
      [
        "9 null 4 1 2",
        "9 # 4 # 1 2 #"
      ]
    ],
    "why": "The only nodes on the last row are 8 and 6, so 8 links directly to 6."
  },
  // Highest-Scoring Tree Path
  160: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Largest sum over any qualifying path.",
    "limits": "1–30,000 nodes in [−1,000, 1,000]. Follow parent-child edges in either direction without repeating nodes.",
    "examples": [
      [
        "-12 6 9 null null 8 7",
        "24"
      ],
      [
        "-11 -4 -6",
        "-4"
      ]
    ],
    "why": "The path 8 to 9 to 7 earns 24. Extending toward the root would incur a loss."
  },
  // Root-Left-Right Traversal
  161: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values in visit order separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Visit every node once.",
    "examples": [
      [
        "6 5 7 4 null 8",
        "6 5 4 7 8"
      ],
      [
        "11 null 4 6",
        "11 4 6"
      ]
    ],
    "why": "The visit to 5 precedes its child 4, and both precede 7."
  },
  // Left-Right-Root Traversal
  162: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values in visit order separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Visit every node once.",
    "examples": [
      [
        "6 5 7 4 null 8",
        "4 5 8 7 6"
      ],
      [
        "11 null 4 6",
        "6 4 11"
      ]
    ],
    "why": "Completing the two branches yields 4, 5 and then 8, 7. The root comes last."
  },
  // Visible Nodes from the Right
  163: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Values in visit order separated by spaces, or [] if empty.",
    "limits": "0–1,000 nodes. Include one value per nonempty level.",
    "examples": [
      [
        "8 5 3 6 7 null null 4",
        "8 3 7 4"
      ],
      [
        "2 9 null 6 1",
        "2 9 1"
      ]
    ],
    "why": "Node 3 hides 5, but the next two levels are visible entirely from the branch under 5."
  },
  // Build a Prefix Dictionary
  164: {
    "input": [
      "One command per line. Use insert word, search word or startsWith prefix."
    ],
    "output": "Space-separated true or false results for each query.",
    "limits": "Start empty. Up to 30,000 commands with 1–2,000 lowercase letters per argument.",
    "examples": [
      [
        "insert harbor\nsearch har\nstartsWith har\nsearch harbor",
        "false true true"
      ],
      [
        "insert dock\nstartsWith do\nsearch docks",
        "true false"
      ]
    ],
    "why": "The path for har exists inside harbor, but no stored label ends there."
  },
  // Dictionary Search with Wildcards
  165: {
    "input": [
      "One command per line. Use addWord word or search pattern."
    ],
    "output": "Space-separated true or false results for each search.",
    "limits": "Start empty. Up to 10,000 commands. Lengths 1–25 with at most two dots per search.",
    "examples": [
      [
        "addWord orbit\nsearch o.b.t\nsearch or.t",
        "true false"
      ],
      [
        "addWord mesh\nsearch ..sh\nsearch m.ss",
        "true false"
      ]
    ],
    "why": "The first pattern spans all five letters. The second spans only four."
  },
  // Mirror a Tree in Place
  166: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree."
    ],
    "output": "Tree in level order with spaces between values. Mark missing children with null and omit trailing nulls. Use [] for an empty tree.",
    "limits": "0–1,000 nodes. Swap children even if one child is missing.",
    "examples": [
      [
        "9 4 8 2 null 5",
        "9 8 4 null 5 null 2"
      ],
      [
        "6 null 3",
        "6 3"
      ]
    ],
    "why": "Swapping the root’s children brings 8 to the left. Its own child 5 moves to the right."
  },
  // Rank Selection in a Search Tree
  167: {
    "input": [
      "Tree in level order, with space-separated values. Use null for a missing child, omit trailing nulls and use [] for an empty tree.",
      "Rank k"
    ],
    "output": "Node value at one-based rank k.",
    "limits": "1 ≤ k ≤ node count ≤ 10,000. Every left subtree contains smaller keys and every right subtree larger keys.",
    "examples": [
      [
        "15 8 21 6 10 19 23\n4",
        "15"
      ],
      [
        "12 4 18 null 7\n2",
        "7"
      ]
    ],
    "why": "The keys 6, 8 and 10 precede 15, putting the root in fourth place."
  },
};
