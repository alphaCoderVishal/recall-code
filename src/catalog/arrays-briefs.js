// RecallCode practice inputs and expected outputs, keyed by curriculum number.
export default {
  // Target Pair
  1: {
    "input": [
      "Integers in their original order",
      "Target sum"
    ],
    "output": "Two zero-based indices, smaller first, separated by a space.",
    "limits": "2–10,000 numbers. Values and target are between −10⁹ and 10⁹.",
    "examples": [
      [
        "17 -5 8 3\n12",
        "0 1"
      ],
      [
        "6 12 9 6\n12",
        "0 3"
      ]
    ],
    "why": "The adjustment of −5 brings the first entry of 17 down to 12."
  },
  // Repeated Values
  2: {
    "input": [
      "Space-separated integers"
    ],
    "output": "true if any value repeats, otherwise false.",
    "limits": "1–100,000 values in [−10⁹, 10⁹].",
    "examples": [
      [
        "81 9 0 9 -8",
        "true"
      ],
      [
        "3 -3 30 0",
        "false"
      ]
    ],
    "why": "Ticket 9 appears on reads two and four."
  },
  // Matching Letter Counts
  3: {
    "input": [
      "First word",
      "Second word"
    ],
    "output": "true if rearranging the first word can produce the second, otherwise false.",
    "limits": "1–50,000 lowercase letters per word.",
    "examples": [
      [
        "drawer\nreward",
        "true"
      ],
      [
        "pepper\npeeper",
        "false"
      ]
    ],
    "why": "Sorting either label gives aderrw."
  },
  // Group by Letter Signature
  4: {
    "input": [
      "Space-separated words. Write \"\" for an empty word."
    ],
    "output": "Separate words with spaces and groups with a semicolon. Keep \"\" for an empty word. Any group and word order is valid.",
    "limits": "1–10,000 words of up to 100 lowercase letters each.",
    "examples": [
      [
        "dust lime stud mile",
        "dust stud;lime mile"
      ],
      [
        "noon on no",
        "noon;on no"
      ]
    ],
    "why": "Swapping the tiles of dust produces stud. Lime and mile use a different set."
  },
  // Products with One Omission
  5: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Products in original index order, separated by spaces.",
    "limits": "2–100,000 values in [−30, 30]. Prefix, suffix and output products fit signed 32 bits.",
    "examples": [
      [
        "-3 5 2 4",
        "40 -24 -60 -30"
      ],
      [
        "0 7 0 -2",
        "0 0 0 0"
      ]
    ],
    "why": "Bypassing −3 leaves 5 × 2 × 4. Bypassing 5 instead leaves −3 × 2 × 4."
  },
  // Longest Integer Run
  6: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Length of the longest run, or 0 for empty input.",
    "limits": "0–100,000 values. Each different number contributes once to a run.",
    "examples": [
      [
        "42 38 40 39 42 41 9",
        "5"
      ],
      [
        "-8 -6 -8 -5",
        "2"
      ]
    ],
    "why": "The received set covers every integer from 38 through 42."
  },
  // Check a Partial Sudoku Board
  7: {
    "input": [
      "Nine lines of nine characters each. Use digits 1–9 and a dot for an empty cell."
    ],
    "output": "true for a legal partial board, otherwise false.",
    "limits": "Nine 3 × 3 boxes start at rows and columns 0, 3 and 6. A dot can appear any number of times.",
    "examples": [
      [
        "..6......\n.........\n.6.......\n.........\n....9....\n.........\n.........\n.........\n.........",
        "false"
      ],
      [
        "..6......\n.........\n...6.....\n.........\n....9....\n.........\n.........\n.........\n.........",
        "true"
      ]
    ],
    "why": "The two sixes share the upper left box despite occupying separate rows and columns."
  },
  // Static Slice Totals
  8: {
    "input": [
      "Space-separated integers",
      "Each remaining line gives left and right, separated by a space"
    ],
    "output": "One range sum per query, in order, separated by spaces.",
    "limits": "Up to 10,000 values in [−10,000, 10,000] and 10,000 queries. 0 ≤ left ≤ right < length.",
    "examples": [
      [
        "7 -4 9 6\n1 3\n0 1",
        "11 3"
      ],
      [
        "14 -9\n1 1",
        "-9"
      ]
    ],
    "why": "The first request adds −4, 9 and 6. The next uses only 7 and −4."
  },
  // Rectangle Totals on a Grid
  9: {
    "input": [
      "Matrix as a JSON array of rows",
      "Each remaining line gives top left bottom right"
    ],
    "output": "One sum per rectangle, separated by spaces.",
    "limits": "1–200 rows and columns, values in [−10,000, 10,000]. Up to 10,000 queries with valid zero-based corners.",
    "examples": [
      [
        "[[4,-2,6],[7,3,1]]\n0 1 1 2\n1 0 1 1",
        "8 10"
      ],
      [
        "[[-8,2,9]]\n0 0 0 1",
        "-6"
      ]
    ],
    "why": "The right two columns total −2 + 6 + 3 + 1. The bottom left pair adds to 10."
  },
  // Count Slices with a Given Sum
  10: {
    "input": [
      "Space-separated integers",
      "Target k"
    ],
    "output": "Count of matching start and end pairs.",
    "limits": "1–20,000 entries in [−10,000, 10,000]. The target has magnitude at most 10⁷. Count overlapping spans.",
    "examples": [
      [
        "4 -2 2 4\n4",
        "4"
      ],
      [
        "-3 6 -3 0\n0",
        "3"
      ]
    ],
    "why": "Each isolated 4 works, as do the first three and last three readings."
  },
  // Longest Balanced Binary Slice
  11: {
    "input": [
      "Space-separated zeros and ones"
    ],
    "output": "Maximum length, or 0 if there is no match.",
    "limits": "1–100,000 entries. A segment includes every position between its endpoints.",
    "examples": [
      [
        "1 1 0 0 1 0 0 0",
        "6"
      ],
      [
        "0 0 0 0",
        "0"
      ]
    ],
    "why": "The first six bits split evenly. The full log has five zeros."
  },
  // Balance Point
  12: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Zero-based pivot index, or −1.",
    "limits": "1–10,000 values between −1,000 and 1,000.",
    "examples": [
      [
        "8 -3 9 5",
        "2"
      ],
      [
        "6 -2 2",
        "0"
      ]
    ],
    "why": "Covering 9 leaves 8 − 3 on one side and 5 on the other."
  },
  // Consistent Character Mapping
  13: {
    "input": [
      "First string",
      "Second string"
    ],
    "output": "true if the mapping exists, otherwise false.",
    "limits": "1–50,000 printable ASCII characters per string. Compare case exactly.",
    "examples": [
      [
        "tint\n5935",
        "true"
      ],
      [
        "oar\n717",
        "false"
      ]
    ],
    "why": "Both copies of t become 5. The other letters receive distinct digits."
  },
  // Word-to-Symbol Bijection
  14: {
    "input": [
      "Pattern",
      "Space-separated words"
    ],
    "output": "true if every letter always maps to one word and different letters map to different words, otherwise false.",
    "limits": "1–300 pattern letters and up to 3,000 characters of words.",
    "examples": [
      [
        "xyyxz\ntap hold hold tap end",
        "true"
      ],
      [
        "mnn\nin out in",
        "false"
      ]
    ],
    "why": "The expansion pairs x with tap, y with hold and z with end."
  },
  // Build a Message from Letters
  15: {
    "input": [
      "Requested text",
      "Available letters"
    ],
    "output": "true if the available letters suffice, otherwise false.",
    "limits": "1–100,000 letters per line. Ignore the order of available letters.",
    "examples": [
      [
        "level\nvelvetl",
        "true"
      ],
      [
        "loop\npolingx",
        "false"
      ]
    ],
    "why": "Two tiles each of l and e are available, along with a v."
  },
  // First Unpaired Letter
  16: {
    "input": [
      "One word"
    ],
    "output": "First unique letter’s zero-based index, or −1.",
    "limits": "1–100,000 lowercase letters.",
    "examples": [
      [
        "tattler",
        "1"
      ],
      [
        "cocoaac",
        "-1"
      ]
    ],
    "why": "The t occurs three times, while the a occurs only once."
  },
  // Strict Majority Vote
  17: {
    "input": [
      "Space-separated integers"
    ],
    "output": "The majority value.",
    "limits": "1–50,000 entries. The majority is guaranteed.",
    "examples": [
      [
        "8 4 4 8 4 4 2",
        "4"
      ],
      [
        "61 61",
        "61"
      ]
    ],
    "why": "Four of the seven ballots name candidate 4."
  },
  // Votes Above One Third
  18: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Qualifying values separated by spaces in any order. Print an empty line if none qualify.",
    "limits": "1–50,000 entries. Exactly one third is insufficient.",
    "examples": [
      [
        "8 6 8 2 6 6 8",
        "8 6"
      ],
      [
        "9 4 9 7 9 4",
        "9"
      ]
    ],
    "why": "Each of 8 and 6 appears three times. Two occurrences would fall short."
  },
  // Filter a Value in Place
  19: {
    "input": [
      "Space-separated integers",
      "Value to remove"
    ],
    "output": "Only the retained length k. Be ready to show the modified prefix.",
    "limits": "0–100 entries. Use constant extra space.",
    "examples": [
      [
        "8 -5 13 8 9 8\n8",
        "3"
      ],
      [
        "7 2 9\n-1",
        "3"
      ]
    ],
    "why": "Discarding all three copies of 8 leaves −5, 13 and 9."
  },
  // Collapse Sorted Runs
  20: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Only k, the number of entries in the compacted prefix.",
    "limits": "1–30,000 entries. Use constant extra space.",
    "examples": [
      [
        "-6 -6 0 4 4 12",
        "4"
      ],
      [
        "51 51",
        "1"
      ]
    ],
    "why": "The compacted prefix is −6, 0, 4, 12."
  },
  // Limit Each Run to Two
  21: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Only k, the length after compaction.",
    "limits": "1–30,000 entries. Use constant extra space.",
    "examples": [
      [
        "4 4 4 4 9 9 13",
        "5"
      ],
      [
        "-9 -9 -9 -9",
        "2"
      ]
    ],
    "why": "Keep two fours, both nines and the single 13."
  },
  // Shift Zeros to the Tail
  22: {
    "input": [
      "Space-separated integers"
    ],
    "output": "The entire modified array, separated by spaces.",
    "limits": "1–10,000 entries. Use constant extra space.",
    "examples": [
      [
        "0 7 -2 0 3 0",
        "7 -2 3 0 0 0"
      ],
      [
        "0 -7 0",
        "-7 0 0"
      ]
    ],
    "why": "The three live entries stay in the sequence 7, −2, 3."
  },
  // Combine Sorted Buffers
  23: {
    "input": [
      "First array including spare slots",
      "m, the number of valid entries",
      "Second array",
      "n, its length"
    ],
    "output": "The merged first array, separated by spaces.",
    "limits": "1 ≤ m + n ≤ 200. Only the first m entries of the first line are data.",
    "examples": [
      [
        "-5 0 8 0 0\n3\n-2 9\n2",
        "-5 -2 0 8 9"
      ],
      [
        "7 0 0\n1\n2 7\n2",
        "2 7 7"
      ]
    ],
    "why": "Only the first zero belongs to the original log. Insert −2 before it and 9 after 8."
  },
  // Circular Array Shift
  24: {
    "input": [
      "Space-separated integers",
      "Rightward shift k"
    ],
    "output": "Rotated values separated by spaces.",
    "limits": "1–100,000 entries. 0 ≤ k ≤ 100,000.",
    "examples": [
      [
        "7 -2 9 8 1\n7",
        "8 1 7 -2 9"
      ],
      [
        "6 2 8\n0",
        "6 2 8"
      ]
    ],
    "why": "Five shifts restore the row. The last two bring 8 and 1 to the front."
  },
  // Three-Way Color Partition
  25: {
    "input": [
      "Space-separated color codes"
    ],
    "output": "Sorted codes separated by spaces.",
    "limits": "1–300 codes, each 0, 1 or 2. Use constant extra space.",
    "examples": [
      [
        "1 0 2 1 0 1",
        "0 0 1 1 1 2"
      ],
      [
        "1 1 0",
        "0 1 1"
      ]
    ],
    "why": "There are two zeros, three ones and one two."
  },
  // Next Lexicographic Ordering
  26: {
    "input": [
      "Space-separated integers"
    ],
    "output": "The new sequence separated by spaces.",
    "limits": "1–100 entries in [0, 100]. Compare sequences at the first differing position.",
    "examples": [
      [
        "2 8 6 6",
        "6 2 6 8"
      ],
      [
        "9 9 4",
        "4 9 9"
      ]
    ],
    "why": "The suffix 8, 6, 6 is already maximal. Promote a 6 and minimize the rest."
  },
  // Mirror Check with Normalization
  27: {
    "input": [
      "One complete line, including spaces and punctuation"
    ],
    "output": "true if the filtered sequence reads the same both ways, otherwise false.",
    "limits": "Up to 200,000 printable ASCII characters.",
    "examples": [
      [
        "Step on no pets!",
        "true"
      ],
      [
        "R9-8r",
        "false"
      ]
    ],
    "why": "Removing spaces and the exclamation mark gives steponnopets, which reads identically in reverse."
  },
  // Mirror Check with One Deletion
  28: {
    "input": [
      "One word"
    ],
    "output": "true if zero or one deletion suffices, otherwise false.",
    "limits": "1–100,000 lowercase letters.",
    "examples": [
      [
        "rotatorx",
        "true"
      ],
      [
        "copper",
        "false"
      ]
    ],
    "why": "Dropping the last x leaves rotator."
  },
  // Target Pair in Sorted Data
  29: {
    "input": [
      "Space-separated integers in nondecreasing order",
      "Target sum"
    ],
    "output": "Two one-based positions in increasing order, separated by a space.",
    "limits": "2–30,000 values. Each value and the target are in [−1,000, 1,000].",
    "examples": [
      [
        "-7 2 9 22\n15",
        "1 4"
      ],
      [
        "3 7 7 19\n14",
        "2 3"
      ]
    ],
    "why": "Row 1 contributes −7 and row 4 contributes 22."
  },
  // Zero-Sum Triples
  30: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Each triple in ascending order, separated by spaces. Put each distinct triple on its own line. Use a blank line if none exist.",
    "limits": "3–3,000 entries. Reordering the same three values creates no new answer.",
    "examples": [
      [
        "-8 -5 1 4 4 7",
        "-8 1 7\n-8 4 4\n-5 1 4"
      ],
      [
        "-6 3 3 3",
        "-6 3 3"
      ]
    ],
    "why": "The two fours can balance −8 together. Either four also works with −5 and 1."
  },
  // Nearest Triple Total
  31: {
    "input": [
      "Space-separated integers",
      "Target sum"
    ],
    "output": "Closest achievable sum.",
    "limits": "3–500 values in [−1,000, 1,000]. Target in [−10,000, 10,000].",
    "examples": [
      [
        "-6 4 8 15\n14",
        "13"
      ],
      [
        "7 7 2 10\n16",
        "16"
      ]
    ],
    "why": "Taking −6, 4 and 15 misses by one. The other totals are 6, 17 and 27."
  },
  // Four-Value Target
  32: {
    "input": [
      "Space-separated integers",
      "Target sum"
    ],
    "output": "One ascending quadruple per line, values separated by spaces. Use a blank line if none exist.",
    "limits": "1–200 values. Values and target are in [−10⁹, 10⁹]. Sums can exceed 32 bits.",
    "examples": [
      [
        "-8 2 5 6 11\n5",
        "-8 2 5 6"
      ],
      [
        "6 6 6 6 8 6\n24",
        "6 6 6 6"
      ]
    ],
    "why": "The four smallest entries total 5. Replacing any of them with 11 overshoots."
  },
  // Widest Reservoir by Capacity
  33: {
    "input": [
      "Space-separated heights from left to right"
    ],
    "output": "Maximum area as an integer.",
    "limits": "2–100,000 supports, each 0 to 10,000 units tall. Neighboring supports are one unit apart.",
    "examples": [
      [
        "5 8 2 7 3",
        "15"
      ],
      [
        "0 6 0",
        "0"
      ]
    ],
    "why": "Positions 0 and 3 span three units at depth 5, beating the taller pair at positions 1 and 3."
  },
  // Water Above a Skyline
  34: {
    "input": [
      "Space-separated bar heights from left to right"
    ],
    "output": "Total units of water retained.",
    "limits": "1–20,000 columns with heights from 0 to 100,000. Both ends drain freely.",
    "examples": [
      [
        "6 1 4 2 5",
        "8"
      ],
      [
        "1 3 5 7",
        "0"
      ]
    ],
    "why": "The rim on the right caps the level at 5. The interior gaps hold 4, 1 and 3 units."
  },
  // Sorted Square Values
  35: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Sorted squares separated by spaces.",
    "limits": "1–10,000 entries with magnitude at most 10,000.",
    "examples": [
      [
        "-8 -1 2 6 7",
        "1 4 36 49 64"
      ],
      [
        "-9 -3 -3",
        "9 9 81"
      ]
    ],
    "why": "The position closest to zero is −1. The farthest is −8."
  },
  // Reverse a Character Buffer
  36: {
    "input": [
      "One line of characters, including spaces"
    ],
    "output": "The reversed character sequence on one line.",
    "limits": "1–100,000 printable ASCII characters.",
    "examples": [
      [
        "9@xoB",
        "Box@9"
      ],
      [
        "tea pot",
        "top aet"
      ]
    ],
    "why": "The last three characters become Box when read from the right."
  },
  // Swap Vowels from the Ends
  37: {
    "input": [
      "One complete line of text"
    ],
    "output": "The transformed string.",
    "limits": "1–300,000 printable ASCII characters. The letter y is unchanged.",
    "examples": [
      [
        "Orbit AU",
        "UrbAt iO"
      ],
      [
        "sky 92",
        "sky 92"
      ]
    ],
    "why": "The occupied vowel slots receive U, A, i and O in that order."
  },
  // Pack Character Runs
  38: {
    "input": [
      "One line of characters"
    ],
    "output": "Only the length of the compressed prefix.",
    "limits": "1–2,000 characters. A count of 10 takes two character slots.",
    "examples": [
      [
        "zzzzRRx99",
        "7"
      ],
      [
        "mmmmmmmmmmmmQ",
        "4"
      ]
    ],
    "why": "The prefix z4R2x92 uses seven slots."
  },
  // Longest Unique Window
  39: {
    "input": [
      "One line of text, including spaces"
    ],
    "output": "Length of the longest qualifying substring.",
    "limits": "0–50,000 printable ASCII characters. Case matters.",
    "examples": [
      [
        "pqqrstqp",
        "5"
      ],
      [
        "z z z",
        "2"
      ]
    ],
    "why": "The final five letters rstqp are distinct. Extending left repeats q."
  },
  // Shortest Covering Window
  40: {
    "input": [
      "Source string",
      "Target string"
    ],
    "output": "The shortest qualifying substring, or a blank line if impossible.",
    "limits": "Each string has 1–100,000 letters. Case matters.",
    "examples": [
      [
        "KXBMKRB\nBKK",
        "KXBMK"
      ],
      [
        "mraRm\nRr",
        "raR"
      ]
    ],
    "why": "Both copies of K are essential. The strip between them already contains a B."
  },
  // Uniform Window with Replacements
  41: {
    "input": [
      "Uppercase string",
      "Replacement budget k"
    ],
    "output": "Maximum attainable length.",
    "limits": "1–100,000 letters. 0 ≤ k ≤ string length.",
    "examples": [
      [
        "QQRQQST\n1",
        "5"
      ],
      [
        "ZXYZ\n0",
        "1"
      ]
    ],
    "why": "Repainting R gives five Qs. A length of six would require two edits."
  },
  // Detect a Rearranged Pattern
  42: {
    "input": [
      "Pattern",
      "Text to search"
    ],
    "output": "true if any rearrangement of the pattern occurs as a substring, otherwise false.",
    "limits": "Each line contains 1–10,000 lowercase letters.",
    "examples": [
      [
        "echo\nxxoheczz",
        "true"
      ],
      [
        "bell\nbleaklee",
        "false"
      ]
    ],
    "why": "The four letters ohec match the pattern inventory."
  },
  // Locate Anagram Windows
  43: {
    "input": [
      "Text",
      "Pattern"
    ],
    "output": "Zero-based start indices in increasing order, separated by spaces. Use a blank line if none match.",
    "limits": "1–30,000 lowercase letters per line.",
    "examples": [
      [
        "xkikkiz\nikk",
        "1 2 3"
      ],
      [
        "pepper\npep",
        "0 1 2"
      ]
    ],
    "why": "The windows kik, ikk and kki all have two k characters and one i."
  },
  // Shortest Slice Meeting a Threshold
  44: {
    "input": [
      "Target sum",
      "Space-separated positive integers"
    ],
    "output": "Minimum qualifying length, or 0.",
    "limits": "1–100,000 entries up to 10,000. Target ≤ 10⁹.",
    "examples": [
      [
        "18\n3 6 7 9 2",
        "3"
      ],
      [
        "22\n7 1 2",
        "0"
      ]
    ],
    "why": "Even the best pair totals only 16. The stretch 6, 7, 9 reaches 22."
  },
  // Count Low-Product Windows
  45: {
    "input": [
      "Positive integers",
      "Threshold k"
    ],
    "output": "Number of qualifying segments.",
    "limits": "1–30,000 values in [1, 1,000]. The threshold is between 0 and 1,000,000.",
    "examples": [
      [
        "3 4 2 5\n12",
        "6"
      ],
      [
        "2 2 2\n4",
        "3"
      ]
    ],
    "why": "All four singles qualify, as do 4 × 2 and 2 × 5. The product 12 is too large."
  },
  // Longest Run After Bit Flips
  46: {
    "input": [
      "Space-separated zeros and ones",
      "Flip budget k"
    ],
    "output": "Length of the longest achievable run of ones.",
    "limits": "1–100,000 bits. 0 ≤ k ≤ length.",
    "examples": [
      [
        "0 1 1 0 1 0 1 1\n2",
        "7"
      ],
      [
        "0 0 0 0\n1",
        "1"
      ]
    ],
    "why": "Repair the two internal outages and skip the first minute."
  },
  // Longest Two-Category Window
  47: {
    "input": [
      "Space-separated item IDs in processing order"
    ],
    "output": "Length of the largest qualifying batch.",
    "limits": "1–100,000 entries. Each type can occur any number of times.",
    "examples": [
      [
        "9 4 4 6 4 6 8",
        "5"
      ],
      [
        "2 8 1 7",
        "2"
      ]
    ],
    "why": "The middle five entries use only types 4 and 6."
  },
  // Vowel Density in a Fixed Window
  48: {
    "input": [
      "Word",
      "Window length k"
    ],
    "output": "Maximum vowel count.",
    "limits": "1–100,000 letters. Count repetitions separately. The window length is positive and fits the input.",
    "examples": [
      [
        "sequoia\n4",
        "4"
      ],
      [
        "drydock\n3",
        "1"
      ]
    ],
    "why": "The final frame uoia has a vowel in every position."
  },
  // Best Fixed-Width Average
  49: {
    "input": [
      "Space-separated integers",
      "Segment length k"
    ],
    "output": "Maximum average in decimal form.",
    "limits": "1–100,000 values in [−10,000, 10,000]. For sample checks match the displayed precision. The window length is positive and fits the input.",
    "examples": [
      [
        "-8 7 12 6 -1\n2",
        "9.5"
      ],
      [
        "-7 -2 -6 -8\n2",
        "-4"
      ]
    ],
    "why": "The largest adjacent sum is 19 from 7 and 12. Divide by two."
  },
  // Binary Search in Sorted Data
  50: {
    "input": [
      "Space-separated integers in nondecreasing order",
      "Target"
    ],
    "output": "Zero-based index of the target, or −1.",
    "limits": "1–10,000 distinct values in ascending order.",
    "examples": [
      [
        "-18 -4 0 11 25 90\n11",
        "3"
      ],
      [
        "4 6 8 12\n3",
        "-1"
      ]
    ],
    "why": "Three keys precede 11, so its slot is 3."
  },
  // First Insertion Boundary
  51: {
    "input": [
      "Space-separated integers in nondecreasing order",
      "Target"
    ],
    "output": "Zero-based position of the target or its insertion point.",
    "limits": "1–10,000 distinct entries. Aim for logarithmic time.",
    "examples": [
      [
        "-9 0 4 17 38\n5",
        "3"
      ],
      [
        "6 20 21\n6",
        "0"
      ]
    ],
    "why": "The keys −9, 0 and 4 all precede the new ID."
  },
  // Locate an Equal Range
  52: {
    "input": [
      "Space-separated integers in nondecreasing order",
      "Target"
    ],
    "output": "First and last zero-based indices separated by a space. Print -1 -1 if absent.",
    "limits": "0–100,000 entries. Values and target are within ±10⁹.",
    "examples": [
      [
        "-2 6 6 6 9 15\n6",
        "1 3"
      ],
      [
        "8 11 15\n12",
        "-1 -1"
      ]
    ],
    "why": "The first 6 follows −2 and the last one sits just before 9."
  },
  // Lookup in a Shifted Sequence
  53: {
    "input": [
      "Rotated sequence of space-separated integers",
      "Target"
    ],
    "output": "Zero-based index in the given order, or −1.",
    "limits": "1–5,000 distinct values. Rotation moves a prefix to the end and may leave the array unchanged.",
    "examples": [
      [
        "25 40 -6 -2 11 16\n11",
        "4"
      ],
      [
        "9 13 7\n8",
        "-1"
      ]
    ],
    "why": "The dump wraps after 40, leaving 11 at index 4."
  },
  // Shifted Lookup with Repeats
  54: {
    "input": [
      "Rotated sequence of space-separated integers",
      "Target"
    ],
    "output": "true if present, otherwise false.",
    "limits": "1–5,000 values. Rotation moves a prefix to the end and may leave the array unchanged.",
    "examples": [
      [
        "6 6 8 9 3 6\n3",
        "true"
      ],
      [
        "5 5 1 5\n4",
        "false"
      ]
    ],
    "why": "The only 3 follows the largest entry at the cut."
  },
  // Minimum After Rotation
  55: {
    "input": [
      "Rotated sequence of space-separated integers"
    ],
    "output": "Smallest value.",
    "limits": "1–5,000 entries. Rotation moves a prefix to the end.",
    "examples": [
      [
        "8 13 16 -5 2",
        "-5"
      ],
      [
        "19 26 71",
        "19"
      ]
    ],
    "why": "The drop from 16 to −5 marks the start of the original recording."
  },
  // Minimum After Rotation with Ties
  56: {
    "input": [
      "Rotated sequence of space-separated integers"
    ],
    "output": "Smallest value.",
    "limits": "1–5,000 entries. Rotation moves a prefix to the end. All entries may be equal.",
    "examples": [
      [
        "6 6 8 1 1 6",
        "1"
      ],
      [
        "17 17 17 17",
        "17"
      ]
    ],
    "why": "The run of ones after 8 contains the smallest value."
  },
  // Find a Local Peak
  57: {
    "input": [
      "Space-separated integers"
    ],
    "output": "Any zero-based position whose value is greater than both neighbors.",
    "limits": "1–1,000 signed 32-bit values. Endpoints can qualify.",
    "examples": [
      [
        "-5 0 8 14 7",
        "3"
      ],
      [
        "2 7 9",
        "2"
      ]
    ],
    "why": "The reading 14 exceeds the adjacent readings 8 and 7."
  },
  // Summit of a Unimodal Array
  58: {
    "input": [
      "Space-separated mountain heights"
    ],
    "output": "Zero-based position of the peak.",
    "limits": "3–100,000 heights. Neither endpoint can be the peak.",
    "examples": [
      [
        "3 6 11 14 13 4",
        "3"
      ],
      [
        "2 9 4 1",
        "1"
      ]
    ],
    "why": "The last upward step ends at 14 in slot 3."
  },
  // Lookup in a Row-Major Grid
  59: {
    "input": [
      "Matrix as a JSON array of rows",
      "Target"
    ],
    "output": "true if present, otherwise false.",
    "limits": "1–100 rows and columns. Each row starts strictly above the preceding row’s last value.",
    "examples": [
      [
        "[[3,7,9],[12,15,22]]\n15",
        "true"
      ],
      [
        "[[-7,2],[9,11]]\n3",
        "false"
      ]
    ],
    "why": "The sought key is the middle entry of the second row."
  },
  // Lookup in a Monotone Grid
  60: {
    "input": [
      "Matrix as a JSON array of rows",
      "Target"
    ],
    "output": "true if present, otherwise false.",
    "limits": "1–300 rows and columns. Entries may repeat.",
    "examples": [
      [
        "[[2,8,9],[5,8,14],[7,10,18]]\n7",
        "true"
      ],
      [
        "[[0,3,7],[2,5,8]]\n6",
        "false"
      ]
    ],
    "why": "The first column reaches 7 in the bottom row."
  },
  // Minimum Batch Processing Rate
  61: {
    "input": [
      "Space-separated queue sizes",
      "Hour budget h"
    ],
    "output": "Minimum whole number of items per hour.",
    "limits": "1–10,000 queues. Each size and h are at most 10⁹. Unused time in an hour cannot transfer to another queue.",
    "examples": [
      [
        "13 5 8\n6",
        "5"
      ],
      [
        "9 21 17\n3",
        "21"
      ]
    ],
    "why": "Rate 5 costs 3 + 1 + 2 hours. Rate 4 costs 4 + 2 + 2."
  },
  // Shipping Capacity by Deadline
  62: {
    "input": [
      "Space-separated weights in arrival order",
      "Day limit"
    ],
    "output": "Minimum capacity per day.",
    "limits": "1–50,000 packages weighing 1–500 each. Ship one consecutive group per day. The day limit is between 1 and the number of packages.",
    "examples": [
      [
        "8 6 4 9 3\n3",
        "12"
      ],
      [
        "9 5 7\n3",
        "9"
      ]
    ],
    "why": "Ship 8, then 6 and 4, then 9 and 3. A limit of 11 leaves the final 3 for a fourth day."
  },
  // Earliest Contiguous Harvest
  63: {
    "input": [
      "One ready day per plot in physical order",
      "Required strip count m and strip length k"
    ],
    "output": "First feasible day, or −1 if the plots cannot supply enough strips.",
    "limits": "1–100,000 plots. Days range from 1 to 10⁹. Use 1 ≤ m ≤ 10⁶ and 1 ≤ k ≤ plot count.",
    "examples": [
      [
        "4 2 9 6 5 12\n2 2",
        "6"
      ],
      [
        "8 6 3 4 1\n2 3",
        "-1"
      ]
    ],
    "why": "At day 6 the first two plots and plots four and five form separate ready pairs."
  },
  // Maximize the Minimum Gap
  64: {
    "input": [
      "Space-separated mounting point positions",
      "Number m of sensors to place"
    ],
    "output": "Largest achievable minimum distance.",
    "limits": "2–100,000 positions in [1, 10⁹]. Each mounting point holds at most one sensor. Choose between 2 and the number of available sites.",
    "examples": [
      [
        "14 2 9 21 28\n4",
        "7"
      ],
      [
        "18 4 30\n2",
        "26"
      ]
    ],
    "why": "Choosing 2, 9, 21 and 28 gives gaps of 7, 12 and 7. No four sites allow gaps of 8."
  },
  // Median Across Sorted Inputs
  65: {
    "input": [
      "First sorted list of integers",
      "Second sorted list of integers"
    ],
    "output": "Middle value, or the average of the two middle values when the total length is even.",
    "limits": "0–1,000 entries per list. Use a blank line for an empty list.",
    "examples": [
      [
        "-8 4 17\n1 9 15",
        "6.5"
      ],
      [
        "3 6 9 14\n8",
        "8"
      ]
    ],
    "why": "The central readings are 4 and 9. Their mean is 6.5."
  },
  // Coalesce Time Ranges
  66: {
    "input": [
      "One interval per line, written as start and end separated by a space"
    ],
    "output": "One merged interval per line in ascending order, with a space between endpoints.",
    "limits": "1–10,000 intervals. 0 ≤ start ≤ end ≤ 10,000. A shared endpoint joins two intervals.",
    "examples": [
      [
        "12 18\n2 7\n6 9\n9 10",
        "2 10\n12 18"
      ],
      [
        "21 27\n19 29",
        "19 29"
      ]
    ],
    "why": "The first run connects 2 through 10. The gap before 12 separates the final window."
  },
  // Add a Booking to a Schedule
  67: {
    "input": [
      "JSON array of intervals",
      "New start and end separated by a space"
    ],
    "output": "Merged intervals as a compact JSON array.",
    "limits": "0–10,000 original intervals. Endpoints are inclusive and in [0, 100,000].",
    "examples": [
      [
        "[[0,2],[7,10],[14,19]]\n2 12",
        "[[0,12],[14,19]]"
      ],
      [
        "[[4,6]]\n0 1",
        "[[0,1],[4,6]]"
      ]
    ],
    "why": "The new booking touches the first and covers the second, ending before the third starts."
  },
  // Fewest Conflicting Ranges to Drop
  68: {
    "input": [
      "JSON array of intervals"
    ],
    "output": "Minimum number of removals.",
    "limits": "1–100,000 intervals with endpoints in [−50,000, 50,000].",
    "examples": [
      [
        "[[0,9],[1,4],[4,7],[7,10]]",
        "1"
      ],
      [
        "[[6,8],[6,8],[6,8]]",
        "2"
      ]
    ],
    "why": "Dropping the long session leaves three that meet only at their endpoints."
  },
  // Minimum Points Covering Intervals
  69: {
    "input": [
      "JSON array of inclusive time intervals"
    ],
    "output": "Minimum check count.",
    "limits": "1–100,000 intervals. A hit at either endpoint counts.",
    "examples": [
      [
        "[[4,9],[1,5],[9,12],[10,14]]",
        "2"
      ],
      [
        "[[7,7],[6,9],[7,11]]",
        "1"
      ]
    ],
    "why": "Checks at 5 and 12 cover all four windows. The first and last have no common time."
  },
  // Overlap of Two Schedules
  70: {
    "input": [
      "First JSON array of intervals",
      "Second JSON array of intervals"
    ],
    "output": "Intersections as a compact JSON array.",
    "limits": "Up to 1,000 intervals per list. Endpoints are in [0, 10⁹].",
    "examples": [
      [
        "[[0,6],[10,17]]\n[[3,12],[15,20]]",
        "[[3,6],[10,12],[15,17]]"
      ],
      [
        "[[5,9]]\n[[9,11]]",
        "[[9,9]]"
      ]
    ],
    "why": "The first window of station two spans both windows of station one. Its next window adds the overlap from 15 to 17."
  },
  // Compact Consecutive Ranges
  71: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Ranges separated by spaces. Use a blank line if the input is empty.",
    "limits": "0–20 distinct signed 32-bit integers. Do not include missing values in a range.",
    "examples": [
      [
        "-4 -3 -2 6 8 9",
        "-4->-2 6 8->9"
      ],
      [
        "12 14 18",
        "12 14 18"
      ]
    ],
    "why": "The gaps around 6 make it a singleton between two runs."
  },
  // Best Single Trade
  72: {
    "input": [
      "Space-separated prices in chronological order"
    ],
    "output": "Maximum profit from one completed trade, or 0 if skipping is best.",
    "limits": "1–100,000 days. Each price is between 0 and 10,000.",
    "examples": [
      [
        "15 8 13 4 12 9",
        "8"
      ],
      [
        "19 12 12 7",
        "0"
      ]
    ],
    "why": "Buying at 4 and selling at 12 beats the earlier rise from 8 to 13."
  },
  // Profit Across Multiple Trades
  73: {
    "input": [
      "Space-separated prices in chronological order"
    ],
    "output": "Maximum total profit across all trades.",
    "limits": "1–30,000 days. Prices are in [0, 10,000]. Start with no shares.",
    "examples": [
      [
        "6 11 8 9 14 2",
        "11"
      ],
      [
        "17 17 12",
        "0"
      ]
    ],
    "why": "The first rise earns 5. Holding from 8 to 14 adds 6."
  },
  // Reach the Final Index
  74: {
    "input": [
      "Space-separated jump limits"
    ],
    "output": "true if the end is reachable, otherwise false.",
    "limits": "1–10,000 entries in [0, 100,000]. Zero prevents a further move from that position.",
    "examples": [
      [
        "2 0 3 0 0 8",
        "true"
      ],
      [
        "1 2 0 0 7",
        "false"
      ]
    ],
    "why": "Slot 0 can reach slot 2, which can jump directly to slot 5."
  },
  // Fewest Leaps to the End
  75: {
    "input": [
      "Space-separated jump limits"
    ],
    "output": "Minimum number of jumps to the final position.",
    "limits": "1–10,000 limits in [0, 1,000]. Each move advances by at most the current limit.",
    "examples": [
      [
        "3 1 2 1 4 0 0",
        "3"
      ],
      [
        "5 0 0 0",
        "1"
      ]
    ],
    "why": "A shortest route visits slots 0, 2, 4 and 6. No slot reachable in one move can reach 6."
  },
  // Circular Fuel Route
  76: {
    "input": [
      "Gas available at each station",
      "Cost from each station to the next, including the last back to the first"
    ],
    "output": "Zero-based start station for one full circuit, or −1.",
    "limits": "1–100,000 stations. Values are between 0 and 10,000. The tank has no capacity limit and may never go negative.",
    "examples": [
      [
        "2 9 3 1\n5 4 4 2",
        "1"
      ],
      [
        "6 1 4\n5 5 2",
        "-1"
      ]
    ],
    "why": "Starting at stop 1 leaves successive balances of 5, 4, 3 and 0."
  },
  // Minimum Rating-Based Rewards
  77: {
    "input": [
      "Scores in row order, separated by spaces"
    ],
    "output": "Minimum reward budget.",
    "limits": "1–20,000 scores. A tie places no restriction on the two rewards.",
    "examples": [
      [
        "8 5 5 9 11",
        "9"
      ],
      [
        "7 7 7 7",
        "4"
      ]
    ],
    "why": "The least feasible rewards are 2, 1, 1, 2 and 3."
  },
  // Match Requests to Supplies
  78: {
    "input": [
      "Minimum sizes in job order",
      "Available block sizes"
    ],
    "output": "Maximum number of satisfied jobs.",
    "limits": "1–30,000 jobs and up to 30,000 blocks. A block must meet or exceed the requested size.",
    "examples": [
      [
        "8 3 12 6\n4 7 9",
        "3"
      ],
      [
        "12 22\n3 8",
        "0"
      ]
    ],
    "why": "Assign blocks of 4, 7 and 9 to jobs requesting 3, 6 and 8."
  },
  // Rebuild an Ordered Line
  79: {
    "input": [
      "JSON array of [priority,k] records"
    ],
    "output": "A valid dispatch order as compact JSON.",
    "limits": "1–2,000 records. Count earlier records of equal priority as well.",
    "examples": [
      [
        "[[4,2],[9,0],[7,1],[6,0]]",
        "[[6,0],[9,0],[4,2],[7,1]]"
      ],
      [
        "[[8,1],[3,0],[8,0]]",
        "[[3,0],[8,0],[8,1]]"
      ]
    ],
    "why": "The 4 follows two higher priorities. Only the 9 counts toward the final 7."
  },
  // Split at Last Occurrences
  80: {
    "input": [
      "One word"
    ],
    "output": "Part lengths in original order separated by spaces.",
    "limits": "1–500 lowercase letters. Each part must be nonempty.",
    "examples": [
      [
        "xyxzzmpmq",
        "3 2 3 1"
      ],
      [
        "river",
        "5"
      ]
    ],
    "why": "The smallest independent pieces are xyx, zz, mpm and q."
  },
  // Pair Passengers Under a Limit
  81: {
    "input": [
      "Space-separated weights",
      "Weight limit"
    ],
    "output": "Minimum shuttle trips.",
    "limits": "1–50,000 passengers. All weights are positive and the shuttle limit is at most 30,000.",
    "examples": [
      [
        "48 33 27 19 36\n60",
        "3"
      ],
      [
        "41 42 43\n80",
        "3"
      ]
    ],
    "why": "Send 48 alone and pair 33 with 27 and 36 with 19. Five passengers require at least three trips."
  },
  // Largest Concatenated Integer
  82: {
    "input": [
      "Space-separated nonnegative integers"
    ],
    "output": "Largest concatenation, using a single 0 for an all-zero result.",
    "limits": "1–100 inputs up to 10⁹. Use every entry exactly once.",
    "examples": [
      [
        "42 4 421 8",
        "8442421"
      ],
      [
        "0 0 0 0",
        "0"
      ]
    ],
    "why": "Use 8 first. The single 4 precedes 42, and 42 precedes 421."
  },
  // Citation Threshold
  83: {
    "input": [
      "Space-separated citation counts, one per paper"
    ],
    "output": "Largest qualifying h, or 0.",
    "limits": "1–5,000 papers with 0–1,000 citations each.",
    "examples": [
      [
        "11 2 8 4 4 1",
        "4"
      ],
      [
        "2 2 2 2",
        "2"
      ]
    ],
    "why": "Four papers reach four citations, while only two reach five."
  },
  // Three Increasing Positions
  84: {
    "input": [
      "Space-separated integers"
    ],
    "output": "true if a strictly increasing triple exists in index order, otherwise false.",
    "limits": "1–500,000 signed 32-bit entries. Equal values cannot form an increasing step.",
    "examples": [
      [
        "12 4 11 3 8 9",
        "true"
      ],
      [
        "8 8 2 2 5",
        "false"
      ]
    ],
    "why": "The nonconsecutive readings 4, 8 and 9 rise twice."
  },
};
