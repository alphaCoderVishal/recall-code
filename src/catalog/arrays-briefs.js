// RecallCode practice inputs and expected outputs, keyed by curriculum number.
export default {
  // Target Pair
  1: {
    "task": "Find two different positions in an integer array whose values add up to the target. Exactly one pair works. Equal values may be used if they come from different positions.",
    "input": [
      "Integers in their original order",
      "Target sum"
    ],
    "output": "Two zero-based indices, smaller first, separated by a space.",
    "limits": "2–10,000 numbers. Values and target are between −10⁹ and 10⁹.",
    "examples": [
      [
        "8 12 5 20\n13",
        "0 2"
      ],
      [
        "14 1 14 9\n28",
        "0 2"
      ]
    ],
    "why": "Positions 0 and 2 hold 8 and 5. Their sum is 13."
  },
  // Repeated Values
  2: {
    "task": "Decide whether the same integer occurs at two or more positions in the array.",
    "input": [
      "Space-separated integers"
    ],
    "output": "true if any value repeats, otherwise false.",
    "limits": "1–100,000 values in [−10⁹, 10⁹].",
    "examples": [
      [
        "1 2 3 1",
        "true"
      ],
      [
        "1 2 3",
        "false"
      ]
    ],
    "why": "The first and last entries both contain 1."
  },
  // Matching Letter Counts
  3: {
    "task": "Determine whether the second word can be made by rearranging all the letters of the first. Each occurrence must be used exactly once.",
    "input": [
      "First word",
      "Second word"
    ],
    "output": "true if rearranging the first word can produce the second, otherwise false.",
    "limits": "1–50,000 lowercase letters per word.",
    "examples": [
      [
        "anagram\nnagaram",
        "true"
      ],
      [
        "rat\ncar",
        "false"
      ]
    ],
    "why": "Both words have three a’s, one g, one m, one n and one r."
  },
  // Group by Letter Signature
  4: {
    "task": "Group the words so that two words belong together exactly when they contain the same letters in the same counts. Keep each occurrence, including repeated words.",
    "input": [
      "Space-separated words. Write \"\" for an empty word."
    ],
    "output": "Separate words with spaces and groups with a semicolon. Keep \"\" for an empty word. Any group and word order is valid.",
    "limits": "1–10,000 words of up to 100 lowercase letters each.",
    "examples": [
      [
        "eat tea fox",
        "eat tea;fox"
      ],
      [
        "ab ba ab a",
        "ab ba ab;a"
      ]
    ],
    "why": "eat and tea contain the same letters. fox needs its own group."
  },
  // Products with One Omission
  5: {
    "task": "For every position, compute the product of all entries except the one at that position. Work in linear time without division. The input may contain zeros.",
    "input": [
      "Space-separated integers"
    ],
    "output": "Products in original index order, separated by spaces.",
    "limits": "2–100,000 values in [−30, 30]. Prefix, suffix and output products fit signed 32 bits.",
    "examples": [
      [
        "2 3 4",
        "12 8 6"
      ],
      [
        "0 -2 3",
        "-6 0 0"
      ]
    ],
    "why": "Omitting 2 gives 3 × 4. Omitting 3 gives 2 × 4. Omitting 4 gives 2 × 3."
  },
  // Longest Integer Run
  6: {
    "task": "Find the length of the longest sequence of consecutive integers present in the array. These numbers can occur anywhere in the input. Aim for linear expected time.",
    "input": [
      "Space-separated integers"
    ],
    "output": "Length of the longest run, or 0 for empty input.",
    "limits": "0–100,000 values. Each different number contributes once to a run.",
    "examples": [
      [
        "4 1 2 3 9",
        "4"
      ],
      [
        "7 7 8 10",
        "2"
      ]
    ],
    "why": "1, 2, 3 and 4 are all present. The gap before 9 ends the run."
  },
  // Check a Partial Sudoku Board
  7: {
    "task": "Check a partially filled Sudoku board. A digit may occur at most once in any row, column or 3 × 3 box. Ignore empty cells. You do not need to solve the puzzle.",
    "input": [
      "Nine lines of nine characters each. Use digits 1–9 and a dot for an empty cell."
    ],
    "output": "true for a legal partial board, otherwise false.",
    "limits": "Nine 3 × 3 boxes start at rows and columns 0, 3 and 6. A dot can appear any number of times.",
    "examples": [
      [
        "11.......\n.........\n.........\n.........\n.........\n.........\n.........\n.........\n.........",
        "false"
      ],
      [
        "1........\n.2.......\n..3......\n...4.....\n....5....\n.....6...\n......7..\n.......8.\n........9",
        "true"
      ]
    ],
    "why": "The top row contains two copies of 1."
  },
  // Static Slice Totals
  8: {
    "task": "Answer repeated sum queries on an array that never changes. For each query, add the values from the left index through the right index, including both endpoints. After preprocessing, each query should take constant time.",
    "input": [
      "Space-separated integers",
      "Each remaining line gives left and right, separated by a space"
    ],
    "output": "One range sum per query, in order, separated by spaces.",
    "limits": "Up to 10,000 values in [−10,000, 10,000] and 10,000 queries. 0 ≤ left ≤ right < length.",
    "examples": [
      [
        "2 5 4\n1 2",
        "9"
      ],
      [
        "-3 2 0\n0 0\n0 2",
        "-3 -1"
      ]
    ],
    "why": "Indices 1 through 2 include 5 and 4, giving 9."
  },
  // Rectangle Totals on a Grid
  9: {
    "task": "Answer repeated sum queries on a fixed matrix. Each query specifies the top-left and bottom-right corners of a rectangle. Include every cell inside the rectangle and on its edges.",
    "input": [
      "Matrix as a JSON array of rows",
      "Each remaining line gives top left bottom right"
    ],
    "output": "One sum per rectangle, separated by spaces.",
    "limits": "1–200 rows and columns, values in [−10,000, 10,000]. Up to 10,000 queries with valid zero-based corners.",
    "examples": [
      [
        "[[2,4],[3,1]]\n0 1 1 1",
        "5"
      ],
      [
        "[[1,-1],[2,3]]\n0 0 1 1\n1 0 1 0",
        "5 2"
      ]
    ],
    "why": "The requested rectangle is the entire second column. Its entries are 4 and 1."
  },
  // Count Slices with a Given Sum
  10: {
    "task": "Count nonempty contiguous segments whose sum equals k. A segment includes every position between its start and end. Values may be positive, negative or zero.",
    "input": [
      "Space-separated integers",
      "Target k"
    ],
    "output": "Count of matching start and end pairs.",
    "limits": "1–20,000 values. Absolute value of k ≤ 10⁷. Overlaps count.",
    "examples": [
      [
        "1 1 1\n2",
        "2"
      ],
      [
        "1 -1 0\n0",
        "3"
      ]
    ],
    "why": "The first two entries and the last two entries each sum to 2."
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
        "0 1 0",
        "2"
      ],
      [
        "1 1 1",
        "0"
      ]
    ],
    "why": "Either adjacent pair contains one of each digit. All three together are unbalanced."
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
        "1 2 1",
        "1"
      ],
      [
        "0 0 0",
        "0"
      ]
    ],
    "why": "At index 1 the two sides each sum to 1. The middle value is excluded."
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
        "egg\nadd",
        "true"
      ],
      [
        "ab\naa",
        "false"
      ]
    ],
    "why": "e maps to a and both g characters map to d."
  },
  // Word-to-Symbol Bijection
  14: {
    "task": "Decide whether a sequence of words follows a pattern. Each pattern letter stands for exactly one word. Two different letters cannot stand for the same word, and each position must have a matching word.",
    "input": [
      "Pattern",
      "Space-separated words"
    ],
    "output": "true if every letter always maps to one word and different letters map to different words, otherwise false.",
    "limits": "1–300 pattern letters and up to 3,000 characters of words.",
    "examples": [
      [
        "abba\nred blue blue red",
        "true"
      ],
      [
        "ab\nred red",
        "false"
      ]
    ],
    "why": "Both a positions correspond to red and both b positions to blue."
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
        "aa\nab",
        "false"
      ],
      [
        "aa\naba",
        "true"
      ]
    ],
    "why": "The request needs two copies of a, but only one is available."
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
        "aba",
        "1"
      ],
      [
        "aabb",
        "-1"
      ]
    ],
    "why": "Only b appears once. Its index is 1."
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
        "2 1 2",
        "2"
      ],
      [
        "-4",
        "-4"
      ]
    ],
    "why": "2 occupies two of the three positions."
  },
  // Votes Above One Third
  18: {
    "task": "Find every number that appears in more than one third of the array positions. There may be no qualifying numbers.",
    "input": [
      "Space-separated integers"
    ],
    "output": "Qualifying values separated by spaces in any order. Print an empty line if none qualify.",
    "limits": "1–50,000 entries. Exactly one third is insufficient.",
    "examples": [
      [
        "3 2 3",
        "3"
      ],
      [
        "1 1 2 2",
        "2 1"
      ]
    ],
    "why": "2 copies of 3 exceed the threshold of 1. The value 2 occurs only once."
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
        "2 3 2\n2",
        "1"
      ],
      [
        "5 5\n5",
        "0"
      ]
    ],
    "why": "Removing both copies of 2 leaves just 3, so k is 1."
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
        "1 1 2",
        "2"
      ],
      [
        "-1 -1 -1",
        "1"
      ]
    ],
    "why": "The retained prefix is 1 2, with length 2."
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
        "1 1 1 2",
        "3"
      ],
      [
        "1 1 2 2",
        "4"
      ]
    ],
    "why": "Two copies of 1 and one copy of 2 remain."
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
        "0 1 0 2",
        "1 2 0 0"
      ],
      [
        "0 0",
        "0 0"
      ]
    ],
    "why": "1 stays before 2 and the two zeros come last."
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
        "1 3 0 0\n2\n2 4\n2",
        "1 2 3 4"
      ],
      [
        "0\n0\n7\n1",
        "7"
      ]
    ],
    "why": "The last two zeros are spare slots. Combining 1 3 with 2 4 gives 1 2 3 4."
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
        "1 2 3 4\n1",
        "4 1 2 3"
      ],
      [
        "1 2 3\n4",
        "3 1 2"
      ]
    ],
    "why": "The last entry wraps to the front. Every other entry moves one place right."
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
        "2 0 1 2",
        "0 1 2 2"
      ],
      [
        "2 0",
        "0 2"
      ]
    ],
    "why": "The single 0 precedes the single 1 and both copies of 2."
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
        "1 3 2",
        "2 1 3"
      ],
      [
        "3 2 1",
        "1 2 3"
      ]
    ],
    "why": "After 1 3 2, every larger ordering starts with 2 or 3. The smallest is 2 1 3."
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
        "A man, a plan, a canal: Panama",
        "true"
      ],
      [
        "A2a1",
        "false"
      ]
    ],
    "why": "The letters spell amanaplanacanalpanama, which reads the same backwards."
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
        "abca",
        "true"
      ],
      [
        "abc",
        "false"
      ]
    ],
    "why": "Removing b leaves aca, a palindrome."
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
        "1 3 8\n9",
        "1 3"
      ],
      [
        "2 2 5\n4",
        "1 2"
      ]
    ],
    "why": "The first and third values add to 9. Positions here start at 1."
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
        "-1 0 1",
        "-1 0 1"
      ],
      [
        "-1 0 1 2 -1 -4",
        "-1 -1 2\n-1 0 1"
      ]
    ],
    "why": "The only three entries sum to zero."
  },
  // Nearest Triple Total
  31: {
    "task": "Choose three different positions so the sum of their values is as close as possible to the target. The closest sum is unique.",
    "input": [
      "Space-separated integers",
      "Target sum"
    ],
    "output": "Closest achievable sum.",
    "limits": "3–500 values in [−1,000, 1,000]. Target in [−10,000, 10,000].",
    "examples": [
      [
        "-1 2 1 -4\n1",
        "2"
      ],
      [
        "0 0 0\n5",
        "0"
      ]
    ],
    "why": "−1 + 2 + 1 gives 2, just one away from the target of 1."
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
        "1 2 3 4\n10",
        "1 2 3 4"
      ],
      [
        "2 2 2 2 2\n8",
        "2 2 2 2"
      ]
    ],
    "why": "All four entries together give 10."
  },
  // Widest Reservoir by Capacity
  33: {
    "input": [
      "Space-separated heights from left to right"
    ],
    "output": "Maximum area as an integer.",
    "limits": "2–100,000 heights in [0, 10,000]. Lines have no width.",
    "examples": [
      [
        "3 1 4 2",
        "6"
      ],
      [
        "1 1",
        "1"
      ]
    ],
    "why": "The first and last lines enclose width 3 at height 2, giving area 6."
  },
  // Water Above a Skyline
  34: {
    "input": [
      "Space-separated bar heights from left to right"
    ],
    "output": "Total units of water retained.",
    "limits": "1–20,000 bars. Water can escape at either end.",
    "examples": [
      [
        "4 2 0 3 2 5",
        "9"
      ],
      [
        "2 1 2",
        "1"
      ]
    ],
    "why": "Water depths at the six positions are 0, 2, 4, 1, 2 and 0. Their sum is 9."
  },
  // Sorted Square Values
  35: {
    "input": [
      "Space-separated integers in nondecreasing order"
    ],
    "output": "Sorted squares separated by spaces.",
    "limits": "1–10,000 entries. Values can be negative.",
    "examples": [
      [
        "-3 0 2",
        "0 4 9"
      ],
      [
        "-2 -2 2",
        "4 4 4"
      ]
    ],
    "why": "The squares are 9, 0 and 4. Their increasing order is 0 4 9."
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
        "abc",
        "cba"
      ],
      [
        "a b!",
        "!b a"
      ]
    ],
    "why": "The first and last characters trade places. The middle one stays."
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
        "hello",
        "holle"
      ],
      [
        "aE",
        "Ea"
      ]
    ],
    "why": "The vowels e and o swap places. The consonants stay where they were."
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
        "aabbc",
        "5"
      ],
      [
        "aaaaaaaaaa",
        "3"
      ]
    ],
    "why": "aabbc becomes a2b2c, which uses five characters."
  },
  // Longest Unique Window
  39: {
    "task": "Find the length of the longest consecutive stretch of text in which no character appears twice. Spaces count as characters. An empty string has length zero.",
    "input": [
      "One line of text, including spaces"
    ],
    "output": "Length of the longest qualifying substring.",
    "limits": "0–50,000 printable ASCII characters. Case matters.",
    "examples": [
      [
        "abcabcbb",
        "3"
      ],
      [
        "bbbbb",
        "1"
      ]
    ],
    "why": "abc has length 3. Every longer contiguous piece repeats a character."
  },
  // Shortest Covering Window
  40: {
    "task": "Find the shortest consecutive piece of the source text that contains every letter of the target, including repetitions. Letters may appear in any order. If a solution exists it is unique.",
    "input": [
      "Source string",
      "Target string"
    ],
    "output": "The shortest qualifying substring, or a blank line if impossible.",
    "limits": "Each string has 1–100,000 letters. Case matters.",
    "examples": [
      [
        "ADOBECODEBANC\nABC",
        "BANC"
      ],
      [
        "aaab\naab",
        "aab"
      ]
    ],
    "why": "BANC contains A, B and C. No shorter section contains all three."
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
        "ABAB\n2",
        "4"
      ],
      [
        "AABABBA\n1",
        "4"
      ]
    ],
    "why": "Changing both B characters to A makes all four characters identical."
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
        "ab\neidbaooo",
        "true"
      ],
      [
        "ab\neidboaoo",
        "false"
      ]
    ],
    "why": "The substring ba uses exactly the letters of ab."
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
        "cbaebabacd\nabc",
        "0 6"
      ],
      [
        "abab\nab",
        "0 1 2"
      ]
    ],
    "why": "cba starts at index 0 and bac at index 6. Both rearrange abc."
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
        "7\n2 3 1 2 4 3",
        "2"
      ],
      [
        "10\n2 3 4",
        "0"
      ]
    ],
    "why": "The adjacent values 4 and 3 reach 7. No single value does."
  },
  // Count Low-Product Windows
  45: {
    "input": [
      "Positive integers",
      "Threshold k"
    ],
    "output": "Number of qualifying segments.",
    "limits": "1–30,000 entries. A product equal to k is excluded.",
    "examples": [
      [
        "10 5 2 6\n100",
        "8"
      ],
      [
        "1 2\n1",
        "0"
      ]
    ],
    "why": "Four singletons, three adjacent pairs and the triple 5 2 6 qualify."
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
        "1 1 0 1 0\n1",
        "4"
      ],
      [
        "0 0 1\n0",
        "1"
      ]
    ],
    "why": "Flipping the first zero creates four consecutive ones."
  },
  // Longest Two-Category Window
  47: {
    "input": [
      "Space-separated fruit type IDs in tree order"
    ],
    "output": "Maximum number of consecutive fruits.",
    "limits": "1–100,000 trees. Each basket holds an unlimited number of one type.",
    "examples": [
      [
        "1 2 1 3",
        "3"
      ],
      [
        "5 5 5 5",
        "4"
      ]
    ],
    "why": "The first three trees give two types. Adding the fourth would require a third type."
  },
  // Vowel Density in a Fixed Window
  48: {
    "input": [
      "Word",
      "Window length k"
    ],
    "output": "Maximum vowel count.",
    "limits": "1–100,000 letters. Count repetitions separately.",
    "examples": [
      [
        "abciiidef\n3",
        "3"
      ],
      [
        "rhythm\n2",
        "0"
      ]
    ],
    "why": "The three consecutive i characters fill an entire length-three window."
  },
  // Best Fixed-Width Average
  49: {
    "input": [
      "Space-separated integers",
      "Segment length k"
    ],
    "output": "Maximum average in decimal form.",
    "limits": "1–100,000 values in [−10,000, 10,000]. For sample checks match the displayed precision.",
    "examples": [
      [
        "1 12 -5 -6 50 3\n4",
        "12.75"
      ],
      [
        "-5 -2 -3\n2",
        "-2.5"
      ]
    ],
    "why": "12 − 5 − 6 + 50 = 51. Dividing by 4 gives 12.75."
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
        "-1 0 3 5 9 12\n9",
        "4"
      ],
      [
        "1 3 5\n4",
        "-1"
      ]
    ],
    "why": "9 is the fifth entry, so its index is 4."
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
        "1 3 5\n4",
        "2"
      ],
      [
        "1 3 5\n6",
        "3"
      ]
    ],
    "why": "4 belongs after 3 and before 5, at index 2."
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
        "1 2 2 4\n2",
        "1 2"
      ],
      [
        "1 3 3\n2",
        "-1 -1"
      ]
    ],
    "why": "The two copies of 2 occupy positions 1 and 2."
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
        "4 5 1 2 3\n2",
        "3"
      ],
      [
        "1\n0",
        "-1"
      ]
    ],
    "why": "In the given order, 2 occupies the fourth position."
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
        "2 2 3 1 2\n3",
        "true"
      ],
      [
        "1 1 1 1\n2",
        "false"
      ]
    ],
    "why": "The value 3 appears just before the sequence drops to 1."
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
        "3 4 1 2",
        "1"
      ],
      [
        "1 2 3",
        "1"
      ]
    ],
    "why": "The sequence drops from 4 to 1. No value is smaller than 1."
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
        "2 2 0 1",
        "0"
      ],
      [
        "2 2 2",
        "2"
      ]
    ],
    "why": "The single 0 is smaller than every copy of 2."
  },
  // Find a Local Peak
  57: {
    "task": "Find a position whose value is strictly greater than its neighbors in logarithmic time. Adjacent values differ. Treat missing neighbors as smaller than every entry.",
    "input": [
      "Space-separated integers"
    ],
    "output": "Any zero-based position whose value is greater than both neighbors.",
    "limits": "1–1,000 signed 32-bit values. Endpoints can qualify.",
    "examples": [
      [
        "1 3 2",
        "1"
      ],
      [
        "5 4 2",
        "0"
      ]
    ],
    "why": "The value 3 at index 1 exceeds both 1 and 2."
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
        "1 4 2",
        "1"
      ],
      [
        "0 1 2 3 0",
        "3"
      ]
    ],
    "why": "4 is the only point where the climb changes into a descent."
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
        "[[1,2],[4,5]]\n4",
        "true"
      ],
      [
        "[[2,3],[5,8]]\n4",
        "false"
      ]
    ],
    "why": "4 is the first entry in the second row."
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
        "[[1,3],[2,4]]\n5",
        "false"
      ],
      [
        "[[1,4],[2,5]]\n2",
        "true"
      ]
    ],
    "why": "Every entry is at most 4, so 5 is absent."
  },
  // Minimum Batch Processing Rate
  61: {
    "task": "A server handles one queue per hour. It processes up to a fixed number of items from that queue and cannot switch queues during the hour. What is the smallest positive integer capacity that clears all queues within h hours? Each queue has at least one item and h is at least the number of queues.",
    "input": [
      "Space-separated queue sizes",
      "Hour budget h"
    ],
    "output": "Minimum whole number of items per hour.",
    "limits": "1–10,000 queues. Each size and h are at most 10⁹. Unused time in an hour cannot transfer to another queue.",
    "examples": [
      [
        "4 8\n4",
        "4"
      ],
      [
        "3 6 7 11\n8",
        "4"
      ]
    ],
    "why": "At speed 4 the queues take 1 and 2 hours. At speed 3 they take 2 and 3, exceeding 4."
  },
  // Shipping Capacity by Deadline
  62: {
    "task": "Ship the packages in their given order within the day limit. Each day you may load packages until the next one would exceed the ship’s capacity. Packages cannot be split. Find the smallest capacity that works.",
    "input": [
      "Space-separated weights in arrival order",
      "Day limit"
    ],
    "output": "Minimum capacity per day.",
    "limits": "1–50,000 packages weighing 1–500 each. Ship one consecutive group per day.",
    "examples": [
      [
        "1 2 3 4\n2",
        "6"
      ],
      [
        "5 1 2\n1",
        "8"
      ]
    ],
    "why": "Capacity 6 ships 1, 2, 3 together and 4 the next day. Capacity 5 needs three days."
  },
  // Earliest Contiguous Harvest
  63: {
    "task": "Each entry gives the day a flower blooms. Make m bouquets, each from k consecutive flowers that have bloomed. A flower can belong to only one bouquet. Find the earliest possible day.",
    "input": [
      "Space-separated bloom days",
      "Bouquet count m and flowers per bouquet k separated by a space"
    ],
    "output": "Earliest day, or −1 if there are too few flowers.",
    "limits": "1–100,000 flowers. Days ≤ 10⁹, 1 ≤ m ≤ 10⁶ and 1 ≤ k ≤ length. A bloomed flower stays available.",
    "examples": [
      [
        "1 10 3 10 2\n3 1",
        "3"
      ],
      [
        "1 10 3 10 2\n3 2",
        "-1"
      ]
    ],
    "why": "By day 3, three flowers are available. Each bouquet needs just one."
  },
  // Maximize the Minimum Gap
  64: {
    "input": [
      "Space-separated mounting point positions",
      "Number m of sensors to place"
    ],
    "output": "Largest achievable minimum distance.",
    "limits": "2–100,000 positions in [1, 10⁹]. Each mounting point holds at most one sensor.",
    "examples": [
      [
        "1 2 3 4 7\n3",
        "3"
      ],
      [
        "9 1 5\n2",
        "8"
      ]
    ],
    "why": "Positions 1, 4 and 7 give gaps of 3. Two larger gaps cannot fit in a span of 6."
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
        "1 5\n2 3",
        "2.5"
      ],
      [
        "1 3\n2",
        "2"
      ]
    ],
    "why": "The combined middle values are 2 and 3. Their average is 2.5."
  },
  // Coalesce Time Ranges
  66: {
    "task": "Combine all overlapping time intervals. Each interval includes its start and end. The result must cover exactly the same times, with no two remaining intervals overlapping. The input can be in any order.",
    "input": [
      "One interval per line, written as start and end separated by a space"
    ],
    "output": "One merged interval per line in ascending order, with a space between endpoints.",
    "limits": "1–10,000 intervals. 0 ≤ start ≤ end ≤ 10,000. A shared endpoint joins two intervals.",
    "examples": [
      [
        "1 3\n2 6\n8 10",
        "1 6\n8 10"
      ],
      [
        "1 4\n4 5",
        "1 5"
      ]
    ],
    "why": "The first two ranges overlap from 2 to 3 and cover 1 through 6 together. The third starts after a gap."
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
        "[[1,3],[6,9]]\n2 5",
        "[[1,5],[6,9]]"
      ],
      [
        "[]\n2 3",
        "[[2,3]]"
      ]
    ],
    "why": "The new interval extends the first through 5. It does not touch 6."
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
        "[[1,3],[2,4],[4,5]]",
        "1"
      ],
      [
        "[[1,2],[2,3]]",
        "0"
      ]
    ],
    "why": "Removing [2,4] leaves two disjoint ranges. At least one removal is needed."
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
        "[[1,3],[2,4],[6,7]]",
        "2"
      ],
      [
        "[[1,2],[2,5]]",
        "1"
      ]
    ],
    "why": "One check at 2 hits the first two windows. A second check at 6 hits the third.",
    "task": "Each closed interval is a service window. A check at time x covers every window containing x, including either endpoint. Return the fewest checks needed to cover all windows."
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
        "[[1,4]]\n[[2,5]]",
        "[[2,4]]"
      ],
      [
        "[[1,2]]\n[[2,4]]",
        "[[2,2]]"
      ]
    ],
    "why": "Values from 2 through 4 belong to both intervals."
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
        "0 1 2 4",
        "0->2 4"
      ],
      [
        "-2 -1 1 3 4",
        "-2->-1 1 3->4"
      ]
    ],
    "why": "0 through 2 are consecutive. Missing 3 leaves 4 by itself."
  },
  // Best Single Trade
  72: {
    "task": "You have a stock’s price for each day. You may buy one share on one day and sell it on a later day. Find the largest possible profit, calculated as the sale price minus the purchase price. You may skip the trade.",
    "input": [
      "Space-separated prices in chronological order"
    ],
    "output": "Maximum profit from one completed trade, or 0 if skipping is best.",
    "limits": "1–100,000 days. Each price is between 0 and 10,000.",
    "examples": [
      [
        "7 1 5 3 6 4",
        "5"
      ],
      [
        "7 6 4 3 1",
        "0"
      ]
    ],
    "why": "Buying at 1 on day 2 and selling at 6 on day 5 earns 5. The price 7 occurs before the purchase."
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
        "2 5 1 4",
        "6"
      ],
      [
        "5 4 3",
        "0"
      ]
    ],
    "why": "Buy at 2 and sell at 5, then buy at 1 and sell at 4. Each trade earns 3."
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
        "3 2 1 0 4",
        "false"
      ],
      [
        "0",
        "true"
      ]
    ],
    "why": "No reachable position can jump beyond the zero at index 3."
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
        "2 3 1 1 4",
        "2"
      ],
      [
        "0",
        "0"
      ]
    ],
    "why": "Jump from index 0 to 1 and then to 4. A single jump cannot reach index 4."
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
        "1 2 3 4 5\n3 4 5 1 2",
        "3"
      ],
      [
        "2 3 4\n3 4 3",
        "-1"
      ]
    ],
    "why": "Starting at 3, the fuel after each leg is 3, 6, 4, 2 and 0."
  },
  // Minimum Rating-Based Rewards
  77: {
    "input": [
      "Space-separated ratings from left to right"
    ],
    "output": "Minimum total number of candies.",
    "limits": "1–20,000 children. Equal ratings impose no additional requirement.",
    "examples": [
      [
        "1 0 2",
        "5"
      ],
      [
        "1 2 2",
        "4"
      ]
    ],
    "why": "The allocation 2 1 2 satisfies both comparisons with the middle child."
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
        "1 2 3\n1 1",
        "1"
      ],
      [
        "1 2\n3 2",
        "2"
      ]
    ],
    "why": "Only the first job accepts a size-1 block, even though two are available.",
    "task": "Assign a separate memory block to each job you accept. A block must be at least as large as the job’s minimum request. How many jobs can run at once?"
  },
  // Rebuild an Ordered Line
  79: {
    "input": [
      "JSON array of [height,k] pairs"
    ],
    "output": "Queue from front to back as a compact JSON array.",
    "limits": "1–2,000 people. Equal height counts toward k.",
    "examples": [
      [
        "[[5,1],[6,0]]",
        "[[6,0],[5,1]]"
      ],
      [
        "[[5,1],[5,0]]",
        "[[5,0],[5,1]]"
      ]
    ],
    "why": "The person of height 6 needs nobody in front. The person of height 5 needs one taller or equal person."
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
        "ababcbacadefegdehijhklij",
        "9 7 8"
      ],
      [
        "aaaa",
        "4"
      ]
    ],
    "why": "The pieces are ababcbaca, defegde and hijhklij. No letter crosses those cuts."
  },
  // Pair Passengers Under a Limit
  81: {
    "input": [
      "Space-separated weights",
      "Weight limit"
    ],
    "output": "Minimum number of boats.",
    "limits": "1–50,000 people. Weight limit ≤ 30,000. Everyone must travel.",
    "examples": [
      [
        "3 2 2 1\n3",
        "3"
      ],
      [
        "2 2 2\n4",
        "2"
      ]
    ],
    "why": "The 3 rides alone. One 2 pairs with 1 and the remaining 2 needs another boat."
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
        "3 30 34 5 9",
        "9534330"
      ],
      [
        "0 0",
        "0"
      ]
    ],
    "why": "The order 9, 5, 34, 3, 30 produces 9534330. Placing 30 before 3 would make it smaller."
  },
  // Citation Threshold
  83: {
    "task": "A researcher has one citation count per paper. Find the largest whole number h for which at least h papers each have at least h citations.",
    "input": [
      "Space-separated citation counts, one per paper"
    ],
    "output": "Largest qualifying h, or 0.",
    "limits": "1–5,000 papers with 0–1,000 citations each.",
    "examples": [
      [
        "3 0 6 1 5",
        "3"
      ],
      [
        "0 0",
        "0"
      ]
    ],
    "why": "Three papers have at least three citations. Only two reach four citations."
  },
  // Three Increasing Positions
  84: {
    "task": "Determine whether three entries at increasing indices have strictly increasing values. They may be separated by other entries. Aim for linear time and constant extra space.",
    "input": [
      "Space-separated integers"
    ],
    "output": "true if a strictly increasing triple exists in index order, otherwise false.",
    "limits": "1–500,000 signed 32-bit entries. Equal values cannot form an increasing step.",
    "examples": [
      [
        "2 1 5 0 4 6",
        "true"
      ],
      [
        "5 4 4 1",
        "false"
      ]
    ],
    "why": "The entries 1, 4 and 6 occur in that order, even though they are separated."
  },
};
