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
        "2 4 3\n5 6 4",
        "7 0 8"
      ],
      [
        "9 9\n1",
        "0 0 1"
      ]
    ],
    "why": "The lists represent 342 and 465. Their sum is 807, written 7 0 8 in this order."
  },
  // Unlink by Distance from Tail
  86: {
    "input": [
      "Space-separated values from the head to the tail",
      "Position n counted from the end"
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "1–1,000 nodes. The tail is position 1.",
    "examples": [
      [
        "1 2 3\n2",
        "1 3"
      ],
      [
        "1 2\n2",
        "2"
      ]
    ],
    "why": "Counting backwards, the second node is 2. Removing it connects 1 directly to 3."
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
        "1 3\n2 4",
        "1 2 3 4"
      ],
      [
        "1 1\n1 2",
        "1 1 1 2"
      ]
    ],
    "why": "The values from both lists alternate when arranged in increasing order."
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
        "[[1,4],[2,3],[5]]",
        "1 2 3 4 5"
      ],
      [
        "[[],[1,1],[]]",
        "1 1"
      ]
    ],
    "why": "Combining all nodes in order places 2 and 3 between 1 and 4, then 5 last."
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
        "2 4 8",
        "4 2 8"
      ],
      [
        "7",
        "7"
      ]
    ],
    "why": "2 and 4 exchange positions. The last node, 8, has no partner."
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
        "1 2 3 4 5\n2",
        "2 1 4 3 5"
      ],
      [
        "1 2 3 4\n3",
        "3 2 1 4"
      ]
    ],
    "why": "The two complete pairs reverse. The last node remains because it is alone."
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
        "1 2 3 4\n2",
        "3 4 1 2"
      ],
      [
        "1 2 3\n4",
        "3 1 2"
      ]
    ],
    "why": "The final two nodes, 3 and 4, become the first two in that order."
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
        "1 2 2 3",
        "1 3"
      ],
      [
        "1 1 1 2",
        "2"
      ]
    ],
    "why": "Both nodes containing 2 disappear. The two unique values are 1 and 3."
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
        "1 1 2 2",
        "1 2"
      ],
      [
        "4 4 4",
        "4"
      ]
    ],
    "why": "One copy each of 1 and 2 remains."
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
        "1 4 2 5\n3",
        "1 2 4 5"
      ],
      [
        "3 1 3 2\n3",
        "1 2 3 3"
      ]
    ],
    "why": "1 and 2 come before 4 and 5. Each pair keeps its input order."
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
        "1 2 3 4\n2 3",
        "1 3 2 4"
      ],
      [
        "1 2 3\n1 3",
        "3 2 1"
      ]
    ],
    "why": "Positions 2 and 3 exchange places. Positions 1 and 4 are unchanged."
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
        "3 2 0 -4\n1",
        "true"
      ],
      [
        "7 7\n-1",
        "false"
      ]
    ],
    "why": "The last node links back to the node at index 1, so following links revisits it."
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
        "3 2 0 -4\n1",
        "2"
      ],
      [
        "1 2\n-1",
        "null"
      ]
    ],
    "why": "The tail points to index 1. That node stores the value 2."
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
        "1 2 3 4",
        "1 4 2 3"
      ],
      [
        "1 2 3 4 5",
        "1 5 2 4 3"
      ]
    ],
    "why": "Taking the outermost remaining nodes in pairs gives 1 4 followed by 2 3."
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
        "4 2 1 3",
        "1 2 3 4"
      ],
      [
        "2 1 2",
        "1 2 2"
      ]
    ],
    "why": "The four original nodes must appear in the order 1, 2, 3, 4."
  },
  // Merge Sort a Chain
  100: {
    "task": "Sort a singly linked list in ascending order in O(n log n) time.",
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "Values from the new head to the tail separated by spaces, or [] if empty.",
    "limits": "0–50,000 nodes. Values can be negative or repeated.",
    "examples": [
      [
        "4 1 2",
        "1 2 4"
      ],
      [
        "3 -1 3",
        "-1 3 3"
      ]
    ],
    "why": "1 comes first, followed by 2 and then 4."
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
        "1 2\n3\n8 9",
        "8"
      ],
      [
        "2\n2\n5",
        "5"
      ]
    ],
    "why": "The two private prefixes lead into the same node holding 8. The next shared node is 9."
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
        "2 1 2 3\n2",
        "1 3"
      ],
      [
        "4 4\n4",
        "[]"
      ]
    ],
    "why": "Both nodes storing 2 are removed, leaving 1 followed by 3."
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
        "1 2 3 4",
        "4 3 2 1"
      ],
      [
        "5",
        "5"
      ]
    ],
    "why": "The old tail, 4, becomes the head. Each node now leads to its former predecessor."
  },
  // Mirror Check on a List
  104: {
    "task": "Check whether the sequence of values in a linked list reads the same forward and backward. Leave the list unchanged when you return.",
    "input": [
      "List values from head to tail, separated by spaces. A blank line represents an empty list."
    ],
    "output": "true if symmetric, otherwise false.",
    "limits": "1–100,000 nodes. Restore the original links before returning.",
    "examples": [
      [
        "1 2 2 1",
        "true"
      ],
      [
        "1 2",
        "false"
      ]
    ],
    "why": "Both directions give the sequence 1 2 2 1."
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
        "1 4 7\n4",
        "1 7"
      ],
      [
        "3 5\n3",
        "5"
      ]
    ],
    "why": "The node supplied holds 4. After the operation the sequence is 1 7."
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
        "1 2 3 4 5",
        "1 3 5 2 4"
      ],
      [
        "8 7 6",
        "8 6 7"
      ]
    ],
    "why": "Odd positions give 1 3 5 and even positions give 2 4."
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
        "7 2 4 3\n5 6 4",
        "7 8 0 7"
      ],
      [
        "9 9\n1",
        "1 0 0"
      ]
    ],
    "why": "7243 + 564 = 7807. The thousands digit stays at the head."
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
        "1 2 3 4",
        "3"
      ],
      [
        "1 2 3",
        "2"
      ]
    ],
    "why": "The two middle values are 2 and 3. The second one is 3."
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
        "[[7,null],[13,0]]",
        "[[7,null],[13,0]]"
      ],
      [
        "[[3,0]]",
        "[[3,0]]"
      ]
    ],
    "why": "The new node holding 13 points to the new node holding 7. The serialized values stay the same."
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
        "1 2 3\n2:4 5",
        "1 2 4 5 3"
      ],
      [
        "1 2\n1:3 4\n3:5",
        "1 3 5 4 2"
      ]
    ],
    "why": "The child chain 4 5 must follow 2 before traversal resumes at 3."
  },
  // Build an Indexed Node List
  111: {
    "task": "Implement a linked list with indexed reads, insertion and deletion. Insert before the requested index. Invalid reads return −1. Ignore invalid deletions and insertions beyond the size. A negative insertion index means the head.",
    "input": [
      "One command per line. Use addAtHead x, addAtTail x, addAtIndex i x, deleteAtIndex i or get i."
    ],
    "output": "Results of get commands in order, separated by spaces.",
    "limits": "Start empty. Up to 2,000 commands. Index 0 is the head. Inserting at the size appends.",
    "examples": [
      [
        "addAtHead 1\naddAtTail 2\nget 1",
        "2"
      ],
      [
        "get 0\naddAtIndex 0 7\nget 0",
        "-1 7"
      ]
    ],
    "why": "After the two insertions the list is 1 2, so index 1 holds 2."
  },
  // Balanced Brackets
  112: {
    "task": "Check whether a sequence of brackets is balanced. Each closing bracket must match the type of the most recent unclosed opening bracket. Every opening bracket must eventually close.",
    "input": [
      "A single string made of () [] {}"
    ],
    "output": "true if the entire string is well nested, otherwise false.",
    "limits": "1–10,000 brackets. Every pair must close in the reverse order in which it opened.",
    "examples": [
      [
        "([])",
        "true"
      ],
      [
        "([)]",
        "false"
      ]
    ],
    "why": "The square pair closes before the outer round pair. In the other example the two pairs cross."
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
        "())(())",
        "4"
      ],
      [
        "(((",
        "0"
      ]
    ],
    "why": "The last four characters form (()). The earlier unmatched closer prevents a longer valid piece."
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
        "/a/./b/../c/",
        "/a/c"
      ],
      [
        "/../x//.../",
        "/x/..."
      ]
    ],
    "why": "The dot keeps the current directory. Moving up from b returns to a before entering c."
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
        "2 1 5 6 2 3",
        "10"
      ],
      [
        "2 2 2",
        "6"
      ]
    ],
    "why": "The bars of heights 5 and 6 support a rectangle of width 2 and height 5."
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
        "101\n111",
        "3"
      ],
      [
        "11\n11",
        "4"
      ]
    ],
    "why": "The bottom row contains three adjacent ones. The gap above prevents a larger rectangle."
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
        "2 1 + 3 *",
        "9"
      ],
      [
        "-7 2 /",
        "-3"
      ]
    ],
    "why": "2 1 + produces 3. The following 3 and multiplication give 9."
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
        "push 4\npush 1\ngetMin",
        "1"
      ],
      [
        "push 3\npush 1\npop\ngetMin\ntop",
        "3 3"
      ]
    ],
    "why": "Both 4 and 1 remain on the stack. The smaller is 1."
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
        "1-(2-3)",
        "2"
      ],
      [
        "-(2 + 3)",
        "-5"
      ]
    ],
    "why": "The parentheses give −1, so the expression is 1 − (−1) = 2."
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
        "push 1\npush 2\npop",
        "2"
      ],
      [
        "empty\npush 5\ntop\npop\nempty",
        "true 5 5 true"
      ]
    ],
    "why": "The last value pushed is 2. It must come out before 1."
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
        "push 1\npush 2\npop",
        "1"
      ],
      [
        "push 3\npeek\npop\nempty",
        "3 3 true"
      ]
    ],
    "why": "1 entered first, so it leaves before 2."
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
        "bcabc",
        "abc"
      ],
      [
        "cbacdcbc",
        "acdb"
      ]
    ],
    "why": "abc uses positions 2, 3 and 4 and contains each letter once."
  },
  // Expand Nested Repetitions
  123: {
    "task": "Expand the encoded text. A number followed by a bracketed piece repeats that entire piece the specified number of times. Repetitions may be nested. Literal letters remain unchanged.",
    "input": [
      "One encoded string"
    ],
    "output": "Fully expanded string.",
    "limits": "1–100 encoded characters. Each count is 1–300. Expanded length ≤ 100,000.",
    "examples": [
      [
        "2[a3[b]]",
        "abbbabbb"
      ],
      [
        "3[x]y",
        "xxxy"
      ]
    ],
    "why": "3[b] gives bbb, so the outer block repeats abbb twice."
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
        "1432219\n3",
        "1219"
      ],
      [
        "10200\n1",
        "200"
      ]
    ],
    "why": "Deleting 4, 3 and 2 leaves 1219. Removing a later digit instead cannot improve the earlier digits."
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
        "4 1 2\n1 3 4 2",
        "-1 3 -1"
      ],
      [
        "2 1\n2 1 3",
        "3 3"
      ]
    ],
    "why": "Nothing greater follows 4 or 2. The first value greater than 1 is 3."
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
        "1 2 1",
        "2 -1 2"
      ],
      [
        "2 2",
        "-1 -1"
      ]
    ],
    "why": "Both copies of 1 reach 2, including the last copy after wrapping. No value exceeds 2."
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
        "30 40 35 45",
        "1 2 1 0"
      ],
      [
        "50 50 49",
        "0 0 0"
      ]
    ],
    "why": "40 must wait two days for 45. The final reading never gets a warmer day."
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
        "push 5\npush 7\npush 5\npop",
        "5"
      ],
      [
        "push 1\npush 2\npop\npop",
        "2 1"
      ]
    ],
    "why": "5 appears twice while 7 appears once, so pop returns 5."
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
        "30 20 25 35",
        "1 1 2 4"
      ],
      [
        "7 7 7",
        "1 2 3"
      ]
    ],
    "why": "25 covers itself and 20. The final 35 covers all four days."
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
        "abbaca",
        "ca"
      ],
      [
        "azxxzy",
        "ay"
      ]
    ],
    "why": "Removing bb gives aaca. Removing the newly adjacent aa gives ca."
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
        "a)b(c)d",
        "ab(c)d"
      ],
      [
        "((a",
        "a"
      ]
    ],
    "why": "The first closing bracket cannot match any earlier opener. Removing it leaves ab(c)d."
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
        "abc**d",
        "ad"
      ],
      [
        "a*b",
        "b"
      ]
    ],
    "why": "The first star takes c and the second takes b, leaving ad."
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
        "3 2 1 5 6 4\n2",
        "5"
      ],
      [
        "5 5 1\n2",
        "5"
      ]
    ],
    "why": "6 is largest and 5 is second largest."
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
        "addNum 2\naddNum 4\nfindMedian",
        "3"
      ],
      [
        "addNum 1\nfindMedian\naddNum 2\nfindMedian",
        "1 1.5"
      ]
    ],
    "why": "The two middle values are 2 and 4, so the median is 3."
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
        "1 1 1 2 2 3\n2",
        "2 1"
      ],
      [
        "9 9 8\n1",
        "9"
      ]
    ],
    "why": "The two most frequent values are 2 with two occurrences and 1 with three. Either order is valid."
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
        "1 7 11\n2 4 6\n2",
        "[[1,2],[1,4]]"
      ],
      [
        "1 1\n2\n2",
        "[[1,2],[1,2]]"
      ]
    ],
    "why": "The smallest sums are 3 and 5, from [1,2] and [1,4]."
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
        "[[1,3],[2,4]]\n3",
        "3"
      ],
      [
        "[[1,1],[1,2]]\n2",
        "1"
      ]
    ],
    "why": "In ascending order the entries are 1, 2, 3, 4. Rank 3 holds 3."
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
        "AAABBB\n2",
        "8"
      ],
      [
        "AAA\n0",
        "3"
      ]
    ],
    "why": "A B idle A B idle A B takes eight intervals and keeps two intervals between repeated labels."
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
        "2\n4 5\nadd 8",
        "5"
      ],
      [
        "1\n2\nadd 1\nadd 5",
        "2 5"
      ]
    ],
    "why": "After adding 8 the descending order is 8, 5, 4. Rank 2 gives 5."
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
        "aab",
        "aba"
      ],
      [
        "aaabb",
        "ababa"
      ]
    ],
    "why": "Putting b between the two a characters separates them."
  },
  // Nearest Points to the Origin
  141: {
    "task": "Choose the k points with the smallest straight-line distances to the origin (0, 0). The set of selected points is unique.",
    "input": [
      "JSON array of [x,y] points",
      "Number k of points"
    ],
    "output": "Chosen points as a compact JSON array in any order.",
    "limits": "1 ≤ k ≤ point count ≤ 10,000. Coordinates are in [−10,000, 10,000].",
    "examples": [
      [
        "[[1,3],[-2,2]]\n1",
        "[[-2,2]]"
      ],
      [
        "[[0,0],[0,1]]\n1",
        "[[0,0]]"
      ]
    ],
    "why": "The two distances from the origin are √10 and √8. The second point is closer."
  },
  // Repeated Weight Cancellation
  142: {
    "input": [
      "Space-separated stone weights"
    ],
    "output": "Remaining weight, or 0.",
    "limits": "1–30 stones with weights from 1 to 1,000.",
    "examples": [
      [
        "2 7 4 1 8 1",
        "1"
      ],
      [
        "8 8",
        "0"
      ]
    ],
    "why": "8 and 7 leave 1. Next 4 and 2 leave 2. That 2 and a 1 leave 1, then two of the three remaining ones cancel."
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
        "2 1 3",
        "1 2 3"
      ],
      [
        "1 null 2 3",
        "1 3 2"
      ]
    ],
    "why": "The left child 1 precedes root 2 and the right child 3 follows."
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
        "2 1 3",
        "true"
      ],
      [
        "5 1 7 null null 4 8",
        "false"
      ]
    ],
    "why": "1 is smaller than 2 and 3 is greater. Neither child has descendants."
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
        "2 1 3\n2 1 3",
        "true"
      ],
      [
        "1 2\n1 null 2",
        "false"
      ]
    ],
    "why": "The roots and both child positions have matching values."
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
        "1 2 2",
        "true"
      ],
      [
        "1 2 2 null 3 null 3",
        "false"
      ]
    ],
    "why": "Each side consists of a single node holding 2."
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
        "2 1 3",
        "[[2],[1,3]]"
      ],
      [
        "1 null 2 3",
        "[[1],[2],[3]]"
      ]
    ],
    "why": "2 is alone at depth 0. Its children 1 and 3 are at depth 1."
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
        "2 1 3",
        "[[2],[3,1]]"
      ],
      [
        "1 2 3 4 5",
        "[[1],[3,2],[4,5]]"
      ]
    ],
    "why": "The second level is read from right to left, giving 3 then 1."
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
        "2 1 3",
        "2"
      ],
      [
        "1 null 2 null 3",
        "3"
      ]
    ],
    "why": "Both paths contain the root and one child."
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
        "2 1 3\n1 2 3",
        "2 1 3"
      ],
      [
        "1 2\n1 2",
        "1 null 2"
      ]
    ],
    "why": "Root 2 has 1 on its left and 3 on its right, matching both orders."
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
        "1 2 3\n1 3 2",
        "2 1 3"
      ],
      [
        "2 1\n2 1",
        "1 2"
      ]
    ],
    "why": "The tree with root 2 and children 1 and 3 gives postorder 1 3 2."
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
        "1 2 3",
        "2 1 3"
      ],
      [
        "9",
        "9"
      ]
    ],
    "why": "Root 2 has one smaller and one larger child, with both sides equally deep."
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
        "1 2 null 3",
        "false"
      ],
      [
        "1 2",
        "true"
      ]
    ],
    "why": "The root has two levels below it on the left and none on the right."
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
        "1 2 3 4",
        "2"
      ],
      [
        "1 null 2",
        "2"
      ]
    ],
    "why": "The route 1 to 3 reaches a leaf in two nodes. The branch through 2 is longer."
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
        "1 2 3\n4",
        "true"
      ],
      [
        "1 2\n1",
        "false"
      ]
    ],
    "why": "The path from 1 to the right child 3 sums to 4."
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
        "1 2 3\n4",
        "[[1,3]]"
      ],
      [
        "1 2 3\n1",
        "[]"
      ]
    ],
    "why": "Only 1 followed by 3 reaches 4 at a leaf."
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
        "1 2 3",
        "1 2 3"
      ],
      [
        "1 2 3 4",
        "1 2 4 3"
      ]
    ],
    "why": "The root 1 leads to its former left child 2 and then its former right child 3."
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
        "1 2 3",
        "1 # 2 3 #"
      ],
      [
        "7",
        "7 #"
      ]
    ],
    "why": "1 ends its own level. 2 links to 3, which ends the next level."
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
        "1 2 3 null 4",
        "1 # 2 3 # 4 #"
      ],
      [
        "1 2 3 4 null null 5",
        "1 # 2 3 # 4 5 #"
      ]
    ],
    "why": "1 and 4 are alone on their levels. Only 2 has a neighbor, 3."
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
        "-10 9 20 null null 15 7",
        "42"
      ],
      [
        "-5 -2 -9",
        "-2"
      ]
    ],
    "why": "15 → 20 → 7 totals 42. Including the negative root would reduce the sum."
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
        "2 1 3",
        "2 1 3"
      ],
      [
        "1 null 2 3",
        "1 2 3"
      ]
    ],
    "why": "Root 2 comes before its children 1 and 3."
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
        "2 1 3",
        "1 3 2"
      ],
      [
        "1 null 2 3",
        "3 2 1"
      ]
    ],
    "why": "The left and right children precede their parent 2."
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
        "1 2 3 null 4",
        "1 3 4"
      ],
      [
        "1 2 null 3",
        "1 2 3"
      ]
    ],
    "why": "3 hides 2 at the second level. Only 4 reaches the third level."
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
        "insert cat\nsearch cat\nstartsWith ca",
        "true true"
      ],
      [
        "insert cat\nsearch ca\nstartsWith c",
        "false true"
      ]
    ],
    "why": "cat is stored as a whole word and begins with ca. Both checks succeed."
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
        "addWord cat\nsearch c.t",
        "true"
      ],
      [
        "addWord cat\nsearch ..\nsearch .at",
        "false true"
      ]
    ],
    "why": "The dot in c.t can stand for a, matching cat."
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
        "1 2 3",
        "1 3 2"
      ],
      [
        "1 2",
        "1 null 2"
      ]
    ],
    "why": "The right child 3 becomes the left child and 1 moves to the right."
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
        "2 1 3\n2",
        "2"
      ],
      [
        "5 2 9\n1",
        "2"
      ]
    ],
    "why": "The sorted keys are 1, 2, 3. The second is 2."
  },
};
