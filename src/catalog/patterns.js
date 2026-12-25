// Curriculum number → recognition pattern, deciding clue, second example explanation.
export const patterns = {
  1: [
    "Hash map • complement lookup",
    "Find two positions whose values sum to a target. For each value, ask whether you have already seen its missing partner.",
    "The 6s at indices 0 and 3 add to 12. The 12 at index 1 would need a zero.",
  ],
  2: [
    "Hash set",
    "Only the existence of a previous occurrence matters. Store each distinct value once.",
    "3 and −3 have different signs. All four numbers are distinct.",
  ],
  3: [
    "Frequency counting",
    "Order can change but the count of each letter must stay the same.",
    "pepper has three p’s and two e’s. peeper has two p’s and three e’s.",
  ],
  4: [
    "Grouping by signature",
    "Two words belong together when every letter has the same count. Use the counts as a group key.",
    "on and no share the signature no. noon has two more letters.",
  ],
  5: [
    "Prefix and suffix products",
    "Each answer excludes one position. Combine everything before it with everything after it.",
    "There are two zeros. Removing any one position still leaves a zero in the product.",
  ],
  6: [
    "Hash set • sequence starts",
    "Consecutive values need not be adjacent in the input. Start a run only when its predecessor is absent.",
    "−6 and −5 form a run of two. Missing −7 separates them from −8.",
  ],
  7: [
    "Constraint tracking",
    "A digit must be unique in three overlapping regions. Track the row, column and box separately.",
    "The two 6s occupy different rows, columns and boxes. Empty cells impose no conflict.",
  ],
  8: [
    "Prefix sums",
    "Repeated range totals on unchanged data can reuse cumulative totals at the two boundaries.",
    "The inclusive range [1, 1] contains only the second value, −9.",
  ],
  9: [
    "2D prefix sums",
    "Rectangle totals can reuse corner sums. Correct the intersection that gets subtracted twice.",
    "The selected cells are −8 and 2 in row 0. Their sum is −6.",
  ],
  10: [
    "Prefix sum + hash map",
    "Count contiguous ranges with an exact sum even when values are negative. Count earlier prefix totals that differ by the target.",
    "The first three values cancel. The entire array and the final zero also sum to zero, giving three slices.",
  ],
  11: [
    "Prefix sum • running balance",
    "Equal counts of two symbols mean the running difference returns to a previous value.",
    "Every nonempty slice has zeros and no ones. No balanced slice exists.",
  ],
  12: [
    "Running sum",
    "Compare the total left of a position with the remaining total after excluding that position.",
    "Index 0 has nothing to its left. The right side sums to −2 + 2 = 0.",
  ],
  13: [
    "Bidirectional mapping",
    "Each symbol needs one consistent partner and two different symbols cannot share a partner.",
    "Both o and r would have to map to 7, violating the one-to-one rule.",
  ],
  14: [
    "Bidirectional mapping",
    "Repeated pattern symbols must correspond to repeated words in exactly the same positions.",
    "The two n positions would mean out and in. One symbol cannot mean both.",
  ],
  15: [
    "Frequency budget",
    "Each available letter can be consumed only once. Compare demand with supply.",
    "loop needs two o’s but polingx supplies only one.",
  ],
  16: [
    "Count then scan",
    "Find the earliest item satisfying a global frequency condition. Count first and preserve the original order in the second pass.",
    "c appears three times and o and a each appear twice. No letter occurs once.",
  ],
  17: [
    "Majority vote",
    "A value appearing more than half the time survives cancellation of unequal pairs.",
    "Both votes are 61, so its count exceeds half of two.",
  ],
  18: [
    "Two-candidate voting",
    "At most two values can occur more than one third of the time. Verify the surviving candidates.",
    "The threshold is strictly greater than two. 9 appears three times but 4 appears only twice.",
  ],
  19: [
    "Read and write pointers",
    "Keep the survivors in the original buffer. Write each retained element into the next free slot.",
    "No value equals −1, so the valid prefix still contains all three entries.",
  ],
  20: [
    "Read and write pointers",
    "Sorted duplicates form runs. Write only the first value in each run.",
    "Both entries equal 51. Only one copy remains in the valid prefix.",
  ],
  21: [
    "Bounded duplicates",
    "Limit a sorted run to two copies by comparing the next value with the one two written positions back.",
    "Only two of the four copies of −9 are allowed.",
  ],
  22: [
    "Stable compaction",
    "Keep the relative order of nonzero values while reclaiming gaps left by zeros.",
    "−7 is the only nonzero value. It moves to the front and both zeros follow.",
  ],
  23: [
    "Backward merge",
    "A sorted buffer has spare slots at the end. Place the largest remaining value there to avoid overwriting unread entries.",
    "The first buffer contributes just one 7. The second contributes 2 and 7, yielding 2 7 7.",
  ],
  24: [
    "Array rotation",
    "A circular shift moves a suffix before the prefix. Reduce the shift by the length before reversing blocks.",
    "A shift of zero leaves every element in place.",
  ],
  25: [
    "Three-way partition",
    "Three categories allow a low region, an unknown middle and a high region.",
    "The only 0 comes before both copies of 1.",
  ],
  26: [
    "Next permutation",
    "Change the rightmost position that can increase, then minimize the suffix.",
    "9 9 4 is the largest arrangement of these digits. Wrapping gives 4 9 9.",
  ],
  27: [
    "Two pointers • mirror",
    "Compare characters from both ends while skipping ignored characters.",
    "Ignoring case and punctuation leaves r98r. The middle pair 9 and 8 differs.",
  ],
  28: [
    "Two pointers • one deletion",
    "At the first mismatch, the only useful deletion is one of the two mismatched endpoints.",
    "Removing c leaves opper and removing r leaves coppe. Neither reads the same backward.",
  ],
  29: [
    "Two pointers • sorted pair",
    "In sorted data a sum that is too small rules out the smaller endpoint. A large sum rules out the larger one.",
    "The two 7s are at one-based positions 2 and 3. They add to 14.",
  ],
  30: [
    "Sort + two pointers",
    "Fix one value, then find pairs for the remaining sum. Skip equal choices to avoid repeated triples.",
    "−6 + 3 + 3 = 0. Choosing a different copy of 3 produces the same value triple.",
  ],
  31: [
    "Closest sum",
    "After fixing one number, move the other two toward the target and remember the smallest absolute difference.",
    "2 + 7 + 7 = 16. A difference of zero cannot be improved.",
  ],
  32: [
    "Sort + two pointers",
    "Fix two values to reduce four choices to a sorted pair search. Skip duplicate value combinations.",
    "Four 6s sum to 24. Using 8 would raise the sum above 24.",
  ],
  33: [
    "Two pointers • limiting height",
    "Width shrinks when either boundary moves. Only replacing the shorter wall can improve the limiting height.",
    "Every pair includes a zero-height wall, so every capacity is zero.",
  ],
  34: [
    "Two-sided maxima",
    "Trapped water depends on the lower of the best barriers to the left and right.",
    "The heights only increase. No position has a taller barrier on both sides.",
  ],
  35: [
    "Two pointers • sorted squares",
    "The largest absolute value in a sorted interval is at one of its ends.",
    "Squaring gives 81, 9 and 9. In ascending order this is 9 9 81.",
  ],
  36: [
    "Two pointers • reversal",
    "Each position trades places with its mirror. Stop when the pointers meet.",
    "Reversing all seven characters, including the space, gives top aet.",
  ],
  37: [
    "Two pointers • selective swap",
    "Skip characters outside the target set and swap only matching endpoints.",
    "There are no vowels among a, e, i, o and u, so nothing moves.",
  ],
  38: [
    "Run-length encoding",
    "Adjacent equal characters form a single run. Write its character followed by the digits of its count when needed.",
    "Twelve m’s followed by Q compress to m12Q, which occupies four characters.",
  ],
  39: [
    "Sliding window • uniqueness",
    "A contiguous substring stays valid until a character repeats. Move the left edge past the conflicting occurrence.",
    "A z and a space form a valid pair. Every three-character window repeats one of them.",
  ],
  40: [
    "Sliding window • minimum cover",
    "Expand until all required character counts are met, then shrink while the cover remains valid.",
    "The lowercase r and uppercase R are both required. The shortest substring spanning them is raR.",
  ],
  41: [
    "Sliding window • replacement budget",
    "The cost to make a window uniform is its length minus its largest character count.",
    "No replacements are allowed and adjacent characters always differ. The longest uniform run has length one.",
  ],
  42: [
    "Sliding window • fixed width and frequencies",
    "Every rearrangement of the pattern has the same length and letter counts.",
    "No four-character window contains b, e and two l’s together.",
  ],
  43: [
    "Sliding window • fixed width and frequencies",
    "Slide a pattern-length window by one character to include overlapping matches.",
    "The windows pep, epp and ppe start at 0, 1 and 2. Each has two p’s and one e.",
  ],
  44: [
    "Sliding window • minimum length",
    "Positive values make the sum grow on expansion. Shrink a qualifying window to find the shortest length.",
    "Even the entire array sums to only 10. No slice reaches 22.",
  ],
  45: [
    "Sliding window • products",
    "With positive integers, removing left factors never increases the product. Count valid endings at each step.",
    "Each single 2 is below 4. Every adjacent pair equals 4 and fails the strict limit.",
  ],
  46: [
    "Sliding window • flip budget",
    "Treat each zero as one unit of cost. Maintain the longest range within budget.",
    "Every position is a zero. One flip can create only one consecutive 1.",
  ],
  47: [
    "Sliding window • distinct values",
    "The range is valid while its frequency map contains at most two keys.",
    "Every pair fits. Each longer slice contains at least three categories.",
  ],
  48: [
    "Sliding window • fixed width and rolling count",
    "All candidates have the same length. Update the count using just the entering and leaving characters.",
    "The only vowel is o. A three-character window such as doc contains it.",
  ],
  49: [
    "Sliding window • fixed width and rolling sum",
    "All denominators are equal, so compare window sums before dividing.",
    "The adjacent sums are −9, −8 and −14. The largest sum gives −8 ÷ 2 = −4.",
  ],
  50: [
    "Binary search",
    "Sorted order lets one comparison rule out an entire half of the candidates.",
    "3 is smaller than the first value 4, so it has no index.",
  ],
  51: [
    "Binary search • lower bound",
    "Find the first position whose value is at least the target. Equality still leaves earlier positions to check.",
    "6 already occupies the first position, so the insertion boundary is 0.",
  ],
  52: [
    "Binary search • range boundaries",
    "Find the first and last positions of a target by searching for the two boundaries of its run.",
    "12 falls between 11 and 15. Neither boundary contains 12.",
  ],
  53: [
    "Rotated binary search",
    "One half of a rotated distinct sequence is sorted. Check its endpoint values before choosing a half.",
    "8 lies between the smallest and largest values but does not occur.",
  ],
  54: [
    "Rotated search with duplicates",
    "Equal endpoints can hide the sorted half. Rule out equal nonmatching endpoints before discarding a larger range.",
    "The only distinct values are 1 and 5. Neither equals 4.",
  ],
  55: [
    "Binary search • rotation point",
    "Compare a midpoint with the right endpoint to locate the smaller block.",
    "The values already increase from left to right. The minimum is 19.",
  ],
  56: [
    "Binary search • ambiguous pivot",
    "When midpoint and endpoint tie, discarding one duplicate keeps a possible minimum.",
    "All entries are 17, so the minimum is 17 regardless of rotation.",
  ],
  57: [
    "Binary search • slope",
    "A rising adjacent pair guarantees a peak somewhere toward the higher side when outside boundaries count as lower.",
    "The final value 9 exceeds its only neighbor. Its zero-based index is 2.",
  ],
  58: [
    "Binary search • mountain peak",
    "The slope changes once from rising to falling. Locate that transition.",
    "The sequence rises from 2 to 9 and then falls. The summit is at index 1.",
  ],
  59: [
    "Binary search • flattened matrix",
    "If every row starts after the preceding row ends, treat the grid as one sorted sequence.",
    "3 would fall between 2 and 9, so the grid does not contain it.",
  ],
  60: [
    "Staircase search",
    "Rows and columns are ordered separately. From a corner, each comparison removes a row or column.",
    "The first row skips from 3 to 7 and the second from 5 to 8. Both skip 6.",
  ],
  61: [
    "Binary search on the answer",
    "A faster rate can only reduce the required time. Search for the smallest rate that meets the deadline.",
    "Three batches must finish in three hours, so even the largest batch of 21 must fit in one hour.",
  ],
  62: [
    "Binary search on the answer",
    "Increasing capacity never increases the number of days required. Test capacities by loading in order.",
    "Capacity 9 carries each package on its own day. A smaller capacity cannot carry the first package.",
  ],
  63: [
    "Binary search on the answer",
    "As days pass, more positions become usable. Check the required number of adjacent groups before searching.",
    "Two groups of three need six positions. Only five exist, even after every position is ready.",
  ],
  64: [
    "Binary search • maximize a minimum",
    "A larger required gap makes placement harder. Test each proposed gap using the earliest available positions.",
    "With only two placements, the extreme positions 4 and 30 give the largest gap, 26.",
  ],
  65: [
    "Binary search • partition",
    "A median splits two sorted inputs into lower and upper halves with ordered boundaries.",
    "The combined order is 3, 6, 8, 9, 14. The middle value is 8.",
  ],
  66: [
    "Merge intervals",
    "Sort by start time. Once the next start exceeds the current end, the current merged range is complete.",
    "The range [19, 29] already contains [21, 27], so their union is [19, 29].",
  ],
  67: [
    "Interval insertion",
    "An ordered list splits into ranges before, overlapping and after the new interval.",
    "[0, 1] ends before [4, 6] starts. Both remain separate.",
  ],
  68: [
    "Greedy • earliest finish",
    "To retain as many compatible ranges as possible, leave the most room for the next range.",
    "All three ranges overlap completely. Keeping one requires dropping two.",
  ],
  69: [
    "Greedy • interval stabbing",
    "The earliest right endpoint is the latest point that still covers the first interval to expire.",
    "The point 7 lies in every interval, including the single-point range [7, 7].",
  ],
  70: [
    "Two pointers • interval intersection",
    "Compare the current intervals and advance the one ending first. It cannot meet a later interval in the other list.",
    "The closed ranges meet at 9. Their shared portion is [9, 9].",
  ],
  71: [
    "Scan consecutive runs",
    "A gap greater than one ends a consecutive block in a sorted unique sequence.",
    "Neither gap is one. Each value therefore forms its own range.",
  ],
  72: [
    "Greedy • running minimum",
    "A sale must follow its purchase. Track the cheapest price strictly before each possible sale.",
    "Prices never rise, so no later sale earns a profit. Skipping the trade gives zero.",
  ],
  73: [
    "Greedy • positive changes",
    "Unlimited trades let you capture each rise independently when there is no fee or cooldown.",
    "The price stays flat and then drops. No profitable trade exists.",
  ],
  74: [
    "Greedy • farthest reach",
    "Each reachable position can extend a frontier. A gap beyond that frontier stops progress.",
    "Index 1 can reach index 3, but both indices 2 and 3 contain zero. Index 4 is unreachable.",
  ],
  75: [
    "Greedy • jump layers",
    "Treat all positions reachable in the current jump count as one layer. Track the next layer’s farthest endpoint.",
    "The first value permits a jump of up to five positions. Reaching index 3 takes one jump.",
  ],
  76: [
    "Greedy • circular balance",
    "A negative running balance rules out a block of starting positions. Also check the total fuel budget.",
    "Total fuel is 11 and total cost is 12. No starting point can cover the deficit.",
  ],
  77: [
    "Two-pass greedy",
    "Every rating has a left and a right neighbor constraint. Satisfy both directional requirements.",
    "Equal ratings impose no extra rewards. One per person gives four.",
  ],
  78: [
    "Greedy • sorted matching",
    "Use the smallest sufficient resource for the least demanding remaining request.",
    "Even the largest supply, 8, falls short of the smallest request, 12.",
  ],
  79: [
    "Greedy • ordered insertion",
    "Insert taller people first so later shorter insertions cannot change their counts of taller or equal predecessors.",
    "The first 8 has no equally tall predecessor. The second has exactly one. The 3 at the front has none.",
  ],
  80: [
    "Greedy • last occurrence",
    "A partition cannot close before the final occurrence of every symbol it contains.",
    "The r at both ends must stay in one part, forcing all five characters together.",
  ],
  81: [
    "Greedy • pair extremes",
    "The heaviest passenger must travel alone if even the lightest remaining partner exceeds the limit.",
    "The two lightest people weigh 83 together, above 80. All three need separate boats.",
  ],
  82: [
    "Custom sorting",
    "Compare the two possible concatenations of each pair to decide which value should come first.",
    "Every ordering yields only zeros. The normalized result is a single 0.",
  ],
  83: [
    "Bucket counting",
    "The threshold cannot exceed the number of papers. Count how many values meet each candidate threshold.",
    "Four papers have at least two citations but none reaches three. The greatest valid threshold is two.",
  ],
  84: [
    "Greedy • subsequence tails",
    "For an increasing triple, retain the smallest achievable first and second values in order.",
    "The only increasing pair of distinct values is 2 followed by 5. No third larger value follows.",
  ],
  85: [
    "Linked list • carry",
    "Least significant digits come first, so each node can be processed with the carry from the previous pair.",
    "98 + 7 = 105. Reading its digits from units to hundreds gives 5 0 1.",
  ],
  86: [
    "Linked list • fixed gap",
    "A position measured from the tail can be found by separating two pointers by a fixed distance.",
    "The first node from the end is also the only node. Removing it leaves an empty list.",
  ],
  87: [
    "Merge two lists",
    "Both inputs are ordered. The smaller current head is the next output node.",
    "4, 5 and 6 all precede 20, which comes last.",
  ],
  88: [
    "K-way merge",
    "Only the current head of each sorted chain can be the next smallest item.",
    "All three chains are empty. There are no nodes to merge.",
  ],
  89: [
    "Linked list • pair reversal",
    "Rewire adjacent pairs while preserving the link to the next pair.",
    "The single pair 12 and 6 trades places.",
  ],
  90: [
    "Linked list • block reversal",
    "Check that a whole block exists before reversing its links.",
    "A block of size one contains no pair to swap, so every node stays in place.",
  ],
  91: [
    "Linked list • rotation",
    "A full cycle restores the original order. Find the new tail using the shift modulo the length.",
    "Six shifts on three nodes make two full rotations.",
  ],
  92: [
    "Linked list • skip runs",
    "Equal values are adjacent. Decide whether to retain a run only after finding its end.",
    "12 occurs three times. Removing every repeated value leaves no nodes.",
  ],
  93: [
    "Linked list • collapse runs",
    "Keep one node per sorted run and bypass its equal successors.",
    "7, 8 and 9 are all distinct. Each stays in the chain.",
  ],
  94: [
    "Linked list • stable partition",
    "Two growing chains preserve encounter order on either side of the pivot.",
    "−1 and −5 are below zero and retain their order. The 3 comes after them.",
  ],
  95: [
    "Linked list • sublist reversal",
    "Preserve both boundary links around the part whose direction changes.",
    "Positions 2 through 2 contain only the value 1. Reversing one node changes nothing.",
  ],
  96: [
    "Fast and slow pointers",
    "Revisiting a node by identity signals a cycle. Different pointer speeds make a loop detectable.",
    "The tail points to no earlier node. Equal values alone do not form a cycle.",
  ],
  97: [
    "Fast and slow pointers • cycle entry",
    "After detecting a loop, a pointer from the head and one from the meeting point can locate its entry.",
    "The tail ends normally. Repeated 8s do not create a shared node.",
  ],
  98: [
    "Split, reverse and weave",
    "Alternating front and back positions suggests splitting the list and reversing its second half.",
    "Take 3 from the front, 6 from the back, then the remaining 8.",
  ],
  99: [
    "Linked list • insertion sort",
    "Maintain a sorted prefix and splice each next node into the right place.",
    "−6 belongs before 5, so it becomes the new head.",
  ],
  100: [
    "Linked list • merge sort",
    "Lists split and merge by changing links, without random access to elements.",
    "Both entries are 13. Sorting preserves both copies.",
  ],
  101: [
    "Pointer switching",
    "Two chains share a suffix by node identity. Walking both lengths equalizes the unequal prefixes.",
    "The separate prefixes end before the shared node 12. That node is the first intersection.",
  ],
  102: [
    "Sentinel node",
    "Filtering may remove the head repeatedly. A dummy predecessor makes every deletion uniform.",
    "Every node matches 11, leaving no surviving head.",
  ],
  103: [
    "Linked list • reversal",
    "Save the next link before redirecting the current node toward its predecessor.",
    "9 becomes the head and points back to 4.",
  ],
  104: [
    "Fast and slow pointers • palindrome",
    "Compare two halves in opposite directions after locating the midpoint.",
    "The outer 3s match, but the inner values 3 and 8 differ.",
  ],
  105: [
    "Linked list • successor copy",
    "Without the head or predecessor, a non-tail node can take over its successor’s contents.",
    "Removing 21 leaves 13 followed by 6.",
  ],
  106: [
    "Odd and even position chains",
    "The grouping depends on node position rather than value. Preserve order within each group.",
    "The first and second nodes already form the odd-position and even-position groups.",
  ],
  107: [
    "Stacks • addition",
    "The least significant digits are at the tail. Stacks expose them first for carry propagation.",
    "83 + 20 = 103. In forward order the digits are 1 0 3.",
  ],
  108: [
    "Fast and slow pointers • midpoint",
    "Advance one pointer twice as fast. Its arrival at the end locates the midpoint.",
    "Five nodes have a unique middle, the third node with value 1.",
  ],
  109: [
    "Identity map • deep copy",
    "Cross-links can point forward or to the same node. Map originals to copies before wiring references.",
    "The first cross-link targets index 1 and the second points to itself. A deep copy preserves both indices.",
  ],
  110: [
    "Depth-first traversal • stack",
    "Process a child chain before resuming the saved next sibling.",
    "Node 8 has child 1. Visiting that child after 8 gives 5 8 1.",
  ],
  111: [
    "Linked list • indexed operations",
    "Each operation changes the structure used by later queries. Track the length and predecessor of each edit.",
    "Index 2 is beyond an empty list, so insertion is ignored and index 0 is missing.",
  ],
  112: [
    "Stack • matching delimiters",
    "A closing symbol must match the most recent unmatched opening symbol.",
    "The first closing parenthesis encounters an open brace, so the nesting is invalid.",
  ],
  113: [
    "Stack • index boundaries",
    "The length of a valid suffix depends on the most recent unmatched position.",
    "Only the middle pair at indices 2 and 3 forms a balanced substring of length two.",
  ],
  114: [
    "Stack • path normalization",
    "A parent component undoes the last valid directory. Process components in order.",
    "The first two parent steps cannot go above root. Both .cache and ... are literal names.",
  ],
  115: [
    "Monotonic stack • nearest smaller",
    "A bar can span outward until a shorter bar blocks it. Store unresolved heights in order.",
    "A single tall bar has area 9. Spanning all three columns gives only 3.",
  ],
  116: [
    "Histogram + monotonic stack",
    "Treat each row as the base of a histogram of consecutive filled cells.",
    "The middle row and middle column each contain three 1s. Any wider and taller rectangle includes a zero.",
  ],
  117: [
    "Stack • postfix evaluation",
    "An operator consumes the two most recent results. Operand order matters for subtraction and division.",
    "5 − 9 gives −4. Multiplying by 2 gives −8.",
  ],
  118: [
    "Stack • running minimum",
    "A pop must restore the previous minimum, including when minima are tied.",
    "Removing one 9 leaves the other 9 as the minimum.",
  ],
  119: [
    "Stack • expression parsing",
    "Parentheses temporarily suspend the outer total and sign until the inner expression finishes.",
    "9 − 14 = −5. Negating that result and adding 2 gives 7.",
  ],
  120: [
    "Queue rotation",
    "To expose the newest element first, rotate earlier queue entries behind it.",
    "After pushing 11 the structure is nonempty. Popping returns 11 and leaves it empty.",
  ],
  121: [
    "Two stacks • queue",
    "Moving entries from one stack to another reverses their order and exposes the oldest item.",
    "The queue starts empty. Removing the newly added 9 returns 9 and restores the empty state.",
  ],
  122: [
    "Monotonic stack • unique letters",
    "A larger chosen letter may be removed only if it occurs again later.",
    "The first z can wait until the end. Taking x, y and the last z gives the smallest valid sequence.",
  ],
  123: [
    "Stack • nested decoding",
    "A repeat count and partial prefix must survive until their matching closing bracket.",
    "Two copies of ab give abab. Three copies of z append zzz.",
  ],
  124: [
    "Monotonic stack • digit removal",
    "Removing a larger digit before a smaller one improves the most significant differing position.",
    "Remove 7 and 4 to leave 001. Dropping the leading zeros gives 1.",
  ],
  125: [
    "Monotonic stack • next greater",
    "A larger incoming value resolves earlier smaller values that are still waiting.",
    "Nothing after 8 is larger. The first larger value after 1 is 5.",
  ],
  126: [
    "Circular monotonic stack",
    "Allow unresolved positions to see the start of the array again, without treating an equal value as greater.",
    "Neither 7 has a larger neighbor anywhere. The 5 reaches 7 after wrapping.",
  ],
  127: [
    "Monotonic stack • waiting distance",
    "Store unresolved indices so the next strictly warmer value gives a distance.",
    "No later day is warmer for any position. Equal temperatures do not count.",
  ],
  128: [
    "Frequency buckets + stack",
    "Frequency decides the bucket. Recency breaks ties within the highest bucket.",
    "6 occurs twice and 9 occurs once. The most frequent value is 6.",
  ],
  129: [
    "Monotonic stack • span",
    "Merge adjacent prior spans while their prices do not exceed the current price.",
    "Every new price is lower than the previous price. Each span covers just today.",
  ],
  130: [
    "Stack • adjacent cancellation",
    "Removing neighbors exposes a new boundary where another pair may cancel.",
    "The four o’s disappear in two pairs, leaving n and k.",
  ],
  131: [
    "Unmatched delimiter tracking",
    "Discard closers without an opening partner and remove openers still unmatched at the end.",
    "The first closing bracket and both final opening brackets are unmatched. The letters spell sun.",
  ],
  132: [
    "Stack • undo",
    "A backspace cancels the last surviving character, if one exists.",
    "The two markers erase both l’s from call. Appending m gives cam.",
  ],
  133: [
    "Top K • bounded heap",
    "Only the largest k entries matter. The smallest retained entry is the cutoff.",
    "Descending order is −1, −3, −8. The second value is −3.",
  ],
  134: [
    "Two heaps • median",
    "Maintain balanced lower and upper halves so the middle values stay accessible.",
    "The two middle values are 8 and 14. Their average is 11.",
  ],
  135: [
    "Frequency map + top K",
    "Rank distinct values by their occurrence counts rather than by their numeric values.",
    "6 occurs twice. Both other values appear once, so 6 takes the only spot.",
  ],
  136: [
    "K-way merge • pair sums",
    "Fixing one element creates a sorted sequence of pair sums. Merge the next available candidates.",
    "Each copy of 4 pairs with 9. Only two index pairs exist even though five were requested.",
  ],
  137: [
    "K-way merge • sorted rows",
    "Each row is a sorted stream. The next smallest element must be at a stream’s current front.",
    "The ordered entries are −9, −4, −2 and 8. The second is −4.",
  ],
  138: [
    "Greedy • cooldown scheduling",
    "Repeated tasks require intervening slots. The most frequent tasks determine the spacing pressure.",
    "Z X Z Y separates the Z tasks by one slot and uses four slots without idle time.",
  ],
  139: [
    "Streaming top K",
    "Maintain the largest k values seen so far. The cutoff changes only when a new value enters that group.",
    "After adding another 6 the top two are 6 and 6. Adding 5 leaves the second largest at 6.",
  ],
  140: [
    "Greedy • frequency heap",
    "A frequent character needs separators. Choose a high remaining count while withholding the previous character.",
    "Four t’s and three s’s fit exactly by alternating, starting and ending with t.",
  ],
  141: [
    "Top K • distance",
    "Squared distance preserves the order of distances without a square root.",
    "The squared distances are 98 and 10. The second point is closer.",
  ],
  142: [
    "Max heap • repeated selection",
    "The two largest remaining items must be selected again after each update.",
    "13 and 7 leave 6. The two remaining 6s cancel, leaving zero.",
  ],
  143: [
    "Tree DFS • inorder",
    "Visit the left subtree before the current node, then visit the right subtree.",
    "The left chain runs from 7 to 9 to 2. Returning from the deepest node gives 2 9 7.",
  ],
  144: [
    "BST • ancestor bounds",
    "Every descendant must obey all ancestor bounds, including constraints beyond its parent.",
    "The left values 1, 6 and 9 are below 14. The right values 18, 20 and 31 are above it, with both subtrees ordered.",
  ],
  145: [
    "Paired tree traversal",
    "Compare corresponding positions, checking both structure and values.",
    "The roots match, but their left children are 4 and 5.",
  ],
  146: [
    "Paired traversal • symmetry",
    "Compare opposite child positions across the center of the tree.",
    "The leftmost 7 needs a matching far-right 7. That position is empty.",
  ],
  147: [
    "BFS • level order",
    "Process exactly the current queue length to separate one depth from the next.",
    "4 is at the root, 9 is one level lower and 7 is another level below.",
  ],
  148: [
    "BFS • zigzag levels",
    "Traverse by depth and alternate the direction in which each level is recorded.",
    "Each level has only one node, so reversing alternating levels makes no visible change.",
  ],
  149: [
    "Tree DFS • maximum depth",
    "The deepest route from a node extends the longer of its two child routes.",
    "The root is also a leaf. Its path contains one node.",
  ],
  150: [
    "Tree reconstruction • preorder",
    "The first preorder entry gives the root. Its inorder position splits left and right subtrees.",
    "8 is the root. Both remaining values lie to its left, with 4 to the left of 6.",
  ],
  151: [
    "Tree reconstruction • postorder",
    "The final postorder entry gives the root. Partition the inorder sequence around it.",
    "6 is the root, 9 is its right child and 11 is the right child of 9.",
  ],
  152: [
    "Divide and conquer • balanced BST",
    "Splitting a sorted range at its midpoint keeps the two subtree sizes close.",
    "6 is the middle value. −5 goes to its left and 11 to its right.",
  ],
  153: [
    "Postorder • height balance",
    "Each parent needs both child heights and an indication of any imbalance lower down.",
    "The root’s right subtree has height two while its left subtree has height zero. The difference exceeds one.",
  ],
  154: [
    "Tree DFS • minimum depth",
    "Compare the depths of actual root-to-leaf paths. A missing child cannot end a path.",
    "The only leaf is 8. Reaching it visits 5, 3 and 8, giving depth three.",
  ],
  155: [
    "Tree DFS • remaining sum",
    "Subtract each visited value and check the remaining target only at a leaf.",
    "The root alone equals 8 but is not a leaf. Complete paths total 11 and 12.",
  ],
  156: [
    "Tree backtracking • path sums",
    "Maintain the current path and remove a node when returning to explore its sibling.",
    "Both complete paths exceed 5. Stopping at the root is invalid, so the result is empty.",
  ],
  157: [
    "Preorder • pointer rewiring",
    "The next node in the chain must be the next node in root-left-right order.",
    "Visit 5, then its right child 9, then the left child 4 of 9.",
  ],
  158: [
    "Tree levels • perfect tree",
    "Every internal node has two children. Neighbor links can cross between sibling subtrees.",
    "11 forms one level. The next level links 6 to 2, and each level ends with #.",
  ],
  159: [
    "Tree levels • sparse tree",
    "Link the existing children in level order while skipping absent positions.",
    "The levels contain 9 alone, 4 alone, and then 1 followed by 2.",
  ],
  160: [
    "Tree DP • path gain",
    "A path through a node may use two branches. A path passed up to its parent may use only one.",
    "Every value is negative. The single node −4 beats any longer path.",
  ],
  161: [
    "Tree DFS • preorder",
    "Record the root before visiting its left and right subtrees.",
    "Start at 11, visit its right child 4, then the left child 6 of 4.",
  ],
  162: [
    "Tree DFS • postorder",
    "Finish both subtrees before recording their parent.",
    "6 comes before its parent 4, which comes before the root 11.",
  ],
  163: [
    "BFS • right side view",
    "The final visible position at each depth gives the view from the right.",
    "The visible nodes are 2, then 9, then the rightmost node 1 on the last level.",
  ],
  164: [
    "Trie • prefix lookup",
    "A prefix only needs a path. A complete word also needs an end marker.",
    "do is a prefix of dock. The extra s in docks has no matching edge.",
  ],
  165: [
    "Trie • wildcard search",
    "A literal follows one edge. A wildcard may continue through any child.",
    "..sh matches mesh. The pattern m.ss requires a final s instead of h.",
  ],
  166: [
    "Tree DFS • inversion",
    "Swap the two children at every node while preserving each subtree.",
    "The right child 3 moves to the left of 6.",
  ],
  167: [
    "BST • inorder rank",
    "Inorder traversal exposes values in sorted order. Count visits until the requested rank.",
    "The sorted values are 4, 7, 12 and 18. The second is 7.",
  ],
  168: [
    "Flood fill • connected components",
    "Each unvisited land cell starts one region. Mark all connected neighbors before counting another.",
    "The top row forms one region. The empty middle row separates it from two isolated bottom cells.",
  ],
  169: [
    "Graph cloning • identity map",
    "Neighbors may lead back to an earlier vertex. Register each copy before visiting its neighbors.",
    "The three vertices form a chain. The copy has the same adjacency lists with fresh vertices.",
  ],
  170: [
    "Topological sort • cycle detection",
    "Each dependency must point from an earlier task to a later one. If no remaining task can start, a cycle blocks completion.",
    "Finish 0, then 1. Both 2 and 3 can now finish because each depends only on 1.",
  ],
  171: [
    "Topological sort • ordering",
    "Repeatedly choose a vertex with no unmet prerequisites. A complete ordering must include every vertex.",
    "0 needs 2, 2 needs 1 and 1 needs 0. No task can start, so there is no order.",
  ],
  172: [
    "Boundary flood fill",
    "A region escapes capture exactly when it connects to the boundary. Start from the safe cells.",
    "The bottom O touches the edge and connects to both inner O cells, so all three survive.",
  ],
  173: [
    "Weighted graph traversal",
    "Each equation gives a directed multiplier and its reciprocal. Multiply along a path between known names.",
    "arc divided by itself is 1. The variable peg never appears in an equation, so its ratio is unknown.",
  ],
  174: [
    "Connected components",
    "Symmetric connectivity groups vertices that can reach one another, even indirectly.",
    "The two vertices have a direct connection, so they belong to one component.",
  ],
  175: [
    "Graph reachability",
    "Only keys reached from the starting room can unlock more rooms.",
    "Room 0 leads to 3, which has no keys. Rooms 1 and 2 remain inaccessible.",
  ],
  176: [
    "Multi-source BFS",
    "Several sources spread simultaneously. Each breadth-first layer represents one time step.",
    "The zero column separates the rightmost fresh cells from the only source. They can never be reached.",
  ],
  177: [
    "BFS • mutation graph",
    "Each valid single-character change costs one step. Search permitted sequences in increasing distance.",
    "The endpoints differ at two positions and there is no permitted intermediate sequence.",
  ],
  178: [
    "BFS • word ladder",
    "Each dictionary word is a state. A one-letter edit gives an unweighted edge.",
    "farm can change to fare, but neither word can reach park using the listed one-letter steps.",
  ],
  179: [
    "BFS • board transitions",
    "One roll is one edge, including any forced portal at its destination.",
    "One roll cannot travel eight squares. Two rolls can go from 1 to 5 and then to 9 without landing on the portal.",
  ],
  180: [
    "BFS • shortest state path",
    "Model each dial configuration as a state with one-step neighbors, skipping forbidden states.",
    "From 0000, turning the second and fourth dials backward once each reaches 0909 in two moves.",
  ],
  181: [
    "Graph two-coloring",
    "Each edge forces opposite labels. An odd cycle makes a consistent assignment impossible.",
    "The five vertices form an odd cycle. Alternating colors forces a conflict at the closing edge.",
  ],
  182: [
    "Graph two-coloring",
    "Each incompatible pair must belong to opposite groups. Propagate these constraints in each component.",
    "1, 4 and 5 are pairwise incompatible. Two groups cannot separate all three pairs.",
  ],
  183: [
    "Union-find • cycle detection",
    "An edge creates a cycle when its endpoints already belong to the same component.",
    "Before [2, 3] is added, the path 2 → 1 → 4 → 3 already connects them.",
  ],
  184: [
    "Union-find • connectivity",
    "Count components and compare spare edges with the number needed to join them.",
    "Five computers need at least four cables. Rearranging three can never connect all five.",
  ],
  185: [
    "Union-find • shared identifiers",
    "A shared identifier links records transitively. A shared display name alone is insufficient.",
    "The two Jo records share no email address, so they remain separate.",
  ],
  186: [
    "Dijkstra • shortest paths",
    "Nonnegative travel times allow the nearest unsettled vertex to be finalized first.",
    "Both edges leave node 2. Starting at node 1, the signal cannot reach the other nodes.",
  ],
  187: [
    "Bounded Bellman–Ford",
    "A stop limit restricts the number of edges. Extend paths using costs from the previous edge budget.",
    "The only route 2 → 1 → 0 needs one stop. With zero stops only a direct flight would qualify.",
  ],
  188: [
    "Minimum spanning tree • Prim",
    "Connect every point at minimum total cost. Each new edge must join a point outside the connected set.",
    "The only pair differs by 8 horizontally and 7 vertically. The required cost is 15.",
  ],
  189: [
    "Dijkstra • minimax path",
    "A route costs its largest single jump. Extending a path takes a maximum instead of a sum.",
    "All three cells have height 8. Both moves have a height difference of zero.",
  ],
  190: [
    "DFS • path enumeration",
    "Enumerate routes by extending one path at a time and undoing the last choice on return.",
    "The path from 0 goes through 2 to 1 and stops. It never reaches destination 3.",
  ],
  191: [
    "BFS • eight directions",
    "Each permitted horizontal, vertical or diagonal move costs one step. Expand by distance.",
    "Every neighbor of the top-left cell is blocked, including the diagonal. The destination is unreachable.",
  ],
  192: [
    "BFS • nearest exit",
    "The first boundary cell reached after leaving the entrance gives the shortest exit distance.",
    "The entrance itself is excluded. The open cell immediately below it lies on the left edge.",
  ],
  193: [
    "Reverse reachability",
    "Many starting cells share the same destinations. Traverse uphill from each boundary and intersect the reachable sets.",
    "In a one-row grid every cell touches both the top and bottom boundaries, so all three qualify.",
  ],
  194: [
    "Flood fill • area",
    "Measure the size of each full connected region before comparing sizes.",
    "There are no land cells. The largest possible area is zero.",
  ],
  195: [
    "Counting • shared edges",
    "Each land cell contributes four sides. Each shared edge removes two exposed sides.",
    "Four cells contribute 16 sides. Three shared edges remove six, leaving 10.",
  ],
  196: [
    "Backtracking • Cartesian product",
    "Each digit independently contributes one letter. Extend each partial word with every allowed next letter.",
    "Digit 6 offers m, n and o. With one digit each letter is a complete answer.",
  ],
  197: [
    "Backtracking • reusable choices",
    "Choose in nondecreasing order and keep the current candidate available for reuse.",
    "Using 8 leaves 1 and using 5 leaves 4. Neither remainder can be formed.",
  ],
  198: [
    "Backtracking • single-use choices",
    "Advance past each chosen position and skip duplicate alternatives at the same depth.",
    "Two 2s total only 4. Choosing 5 leaves 1, which is absent.",
  ],
  199: [
    "Backtracking • permutations",
    "Order matters, so at each position try every unused item.",
    "Either 6 or 3 can go first. The remaining value is forced, producing two orders.",
  ],
  200: [
    "Backtracking • unique permutations",
    "Equal values generate equivalent branches. Choose only one equivalent unused value at a time.",
    "All three values are −3. Swapping their positions cannot produce a new sequence.",
  ],
  201: [
    "Backtracking • combinations",
    "Order is irrelevant. Force later choices to use larger indices to avoid duplicates.",
    "Selecting one value from 1 through 3 gives exactly three singletons.",
  ],
  202: [
    "Backtracking • subsets",
    "For each position, consider excluding it or including it once.",
    "With one element, the only choices are to omit 5 or take it.",
  ],
  203: [
    "Backtracking • duplicate subsets",
    "Equal inputs should produce one subset per possible multiplicity.",
    "Two copies of 5 allow zero, one or two copies in the result. The singleton appears once.",
  ],
  204: [
    "Grid backtracking",
    "Each step requires the next letter and an unused neighboring cell. Restore the visited state when exploring alternatives.",
    "There is only one Z. The word needs two distinct Z cells because revisiting is forbidden.",
  ],
  205: [
    "Backtracking • palindrome partition",
    "Each cut must end a palindrome. Recurse on the remaining suffix after every valid cut.",
    "n must stand alone. The remaining oo can stay together or split into two letters.",
  ],
  206: [
    "Backtracking • constraint pruning",
    "Place one queen per row and exclude columns and diagonals already under attack.",
    "Starting in the center blocks the entire next row. Starting in either corner forces a second queen that blocks the last row.",
  ],
  207: [
    "Backtracking • bitmasks",
    "Count placements without storing boards. Represent occupied columns and attacked diagonals as sets of bits.",
    "The valid column orders by row are 246135, 362514, 415263 and 531642 using one-based columns.",
  ],
  208: [
    "Backtracking • bounded sum",
    "Both the number of remaining choices and their possible sums constrain each branch.",
    "The two largest distinct digits are 9 and 8. Even their sum of 17 falls short of 19.",
  ],
  209: [
    "Dynamic programming • step counts",
    "Group routes by the size of the final step. The two predecessor counts add together.",
    "There are 21 routes to step 7 and 13 to step 6. Their final steps give 34 routes to step 8.",
  ],
  210: [
    "Dynamic programming • take or skip",
    "Selecting a position excludes its neighbor. Compare taking it plus the best earlier compatible total with skipping it.",
    "Taking both outer 6s earns 12. Taking the middle 10 prevents either outer choice.",
  ],
  211: [
    "Dynamic programming • circular choices",
    "The first and last positions conflict. Solve the two linear cases that omit one endpoint each, with a separate single-item case.",
    "There is only one position, so its value 14 can be taken once.",
  ],
  212: [
    "Dynamic programming • unbounded knapsack",
    "Each denomination can be reused. For every amount, consider each possible final coin and minimize the count.",
    "Both 4 and 10 are even. Any sum of them is even, so 13 is unreachable.",
  ],
  213: [
    "Dynamic programming • combination counting",
    "Process one coin type at a time so different orders of the same coins count only once.",
    "Both denominations are even. There are zero ways to make the odd amount 7.",
  ],
  214: [
    "Dynamic programming • increasing subsequence",
    "Track the longest increasing sequence ending at each index. Only a smaller earlier value can precede the current one.",
    "The values never rise and equal 6s cannot extend a strict sequence. Any singleton gives length one.",
  ],
  215: [
    "Dynamic programming • two prefixes",
    "Compare the final characters of two prefixes. A match extends the common sequence and a mismatch permits skipping either side.",
    "blue and sky have no letters in common, so the shared length is zero.",
  ],
  216: [
    "Dynamic programming • edit distance",
    "Each edit consumes a character from one string or both. Compare insertion, deletion and replacement costs.",
    "Replacing g with t changes grain to train in one edit.",
  ],
  217: [
    "Dynamic programming • prefix feasibility",
    "A valid prefix can be extended by any dictionary word beginning at its boundary.",
    "rain and coat cover the first eight characters. No dictionary word covers the final x.",
  ],
  218: [
    "Dynamic programming • subset sum",
    "Equal totals require a subset worth half the sum. Each position is available once.",
    "The total is 14, so each group needs 7. All entries are even, making 7 impossible.",
  ],
  219: [
    "Dynamic programming • subset counting",
    "The positive group minus the negative group must equal the target. Solve for the positive group’s total, then count subsets with that sum.",
    "Two positive 4s and one negative 4 give 4. Any of the three positions can be negative.",
  ],
  220: [
    "Dynamic programming • grid paths",
    "A cell can be entered only from above or the left. Add the predecessor counts.",
    "Every path contains seven right moves and one down move. The down move can occupy any of eight positions.",
  ],
  221: [
    "Dynamic programming • blocked cells",
    "An obstacle contributes zero routes to later cells, even when its neighbors are reachable.",
    "The bottom-right destination is blocked, so no route can finish there.",
  ],
  222: [
    "Dynamic programming • minimum path cost",
    "Add each cell’s cost to the cheaper reachable predecessor.",
    "There is one column, forcing the path 9 → 2 → 7. The total is 18.",
  ],
  223: [
    "Dynamic programming • triangle",
    "Each position has only two children. Combine their best remaining costs from the bottom up.",
    "The routes cost 8 + (−3) = 5 and 8 + 6 = 14. The cheaper one costs 5.",
  ],
  224: [
    "Dynamic programming • largest square",
    "A square ending at a cell can grow only as far as its upper, left and diagonal neighbors allow.",
    "There are individual 1s but no filled 2 × 2 block. The largest square has area one.",
  ],
  225: [
    "Dynamic programming • running extrema",
    "Multiplying by a negative can turn the smallest product into the largest. Preserve both extremes.",
    "The first two values multiply to 14. Including −3 changes the product to −42.",
  ],
  226: [
    "Dynamic programming • decoding",
    "A prefix can end in a valid one-digit or two-digit code. Zero cannot stand on its own.",
    "0 cannot be decoded alone and 30 exceeds the allowed two-digit range. No complete decoding exists.",
  ],
  227: [
    "Interval DP • longest palindrome",
    "When the endpoints match, the answer depends on whether the smaller interval between them is a palindrome.",
    "The two adjacent o’s form oo. The surrounding m and n differ, so it cannot expand further.",
  ],
  228: [
    "Palindrome • count by center",
    "Every successful expansion around an odd or even center contributes one substring occurrence.",
    "The five single letters, ivi and civic give seven palindrome occurrences.",
  ],
  229: [
    "Dynamic programming • interleaving",
    "The number of characters taken from each string determines the next required position in the result.",
    "The first character must come from the start of red or ink. Neither starts with e.",
  ],
  230: [
    "Dynamic programming • subsequence counts",
    "When letters match, count both using the current letter and skipping it. Preserve the order of the chosen indices.",
    "The final r can follow any of the three p positions in pepper, giving three matches.",
  ],
  231: [
    "Interval DP • last removal",
    "Neighbor values change after removal. Choosing the last removal inside an interval fixes both outer neighbors.",
    "Removing 2 first earns 6 × 2 × 1 = 12. Removing 6 next earns 6 more, totaling 18.",
  ],
  232: [
    "State machine DP • cooldown",
    "A sale changes whether buying is allowed tomorrow. Keep holding, sold and resting states distinct.",
    "Every later price is lower, so doing nothing earns the best profit of zero.",
  ],
  233: [
    "State machine DP • trading fee",
    "Compare holding and cash states after accounting for the fee once per completed trade.",
    "The largest possible rise is 1. It cannot cover the fee of 2, so skipping all trades is best.",
  ],
  234: [
    "State machine DP • two trades",
    "Each buy or sale advances through a fixed sequence of transaction states.",
    "Buy at 4 and sell at 9 for a gain of 5. There is no second profitable rise.",
  ],
  235: [
    "Dynamic programming • transaction budget",
    "Track both whether a position is held and how many trades remain.",
    "With zero allowed trades, even rising prices cannot generate profit.",
  ],
  236: [
    "Dynamic programming • minimum stair cost",
    "The top is beyond the last paid step. Compare arriving from one or two positions below.",
    "Start at the first step for 7 and jump two steps to the top. Starting at the second step costs 11.",
  ],
  237: [
    "Dynamic programming • rolling recurrence",
    "Each term uses only the previous three terms, so a full history is unnecessary.",
    "The preceding three terms are 24, 44 and 81. Their sum is 149.",
  ],
  238: [
    "Dynamic programming • tiling profiles",
    "A partially covered boundary changes how the next column can be filled. Track complete and incomplete endings.",
    "Using the full-board recurrence, twice the 24 tilings of width 5 plus the 5 tilings of width 3 gives 53.",
  ],
  239: [
    "Dynamic programming • partition boundaries",
    "Try each allowed length of the last block while maintaining its maximum value.",
    "All four elements fit in one block. Replacing each with 7 gives 28, the largest possible total.",
  ],
  240: [
    "Dynamic programming • two budgets",
    "A string consumes both a zero budget and a one budget. Each string can be selected only once.",
    "The three strings together use exactly two zeros and four ones. All three fit.",
  ],
  241: [
    "Dynamic programming • perfect squares",
    "Each square can be reused. Minimize the number of terms over possible final squares.",
    "41 = 25 + 16. Since 41 is not itself a square, two terms are optimal.",
  ],
  242: [
    "XOR • pair cancellation",
    "Equal values cancel under XOR, leaving the unmatched value.",
    "Both 6s form a pair. Zero is the only unmatched value.",
  ],
  243: [
    "Bit counting modulo three",
    "A tripled value contributes a multiple of three to each bit count. Keep the remainder at each position.",
    "8 occurs three times. The only value left over is −19.",
  ],
  244: [
    "XOR • partition by differing bit",
    "The XOR of the two unmatched values identifies a bit where they differ. Split on that bit to cancel pairs separately.",
    "The two −3s cancel as a pair. The remaining values are −5 and 9.",
  ],
  245: [
    "Bit manipulation • clear lowest set bit",
    "Subtracting one changes the lowest set bit and the bits below it. AND with the old value clears exactly one set bit.",
    "256 is 2 to the eighth power. Its binary representation contains a single 1.",
  ],
  246: [
    "Bit manipulation • fixed-width reversal",
    "Reversing a word moves bit i to the position equally far from the other end, including leading zeros.",
    "24 has bits 3 and 4 set. Reversing 32 bits moves them to 28 and 27, totaling 402653184.",
  ],
  247: [
    "Dynamic programming • bit counts",
    "Clearing the lowest set bit leaves a smaller number with exactly one fewer set bit. Reuse its count.",
    "0, 1 and 2 are written as 0, 1 and 10 in binary. Their counts are 0, 1 and 1.",
  ],
  248: [
    "Bit manipulation • common prefix",
    "A range crossing a changing bit contains a zero in that position. Only the shared high prefix survives.",
    "The range includes 15 and 16. Their binary representations share no set bit, so the entire AND is zero.",
  ],
  249: [
    "Binary exponentiation",
    "Halving the exponent repeatedly reduces the number of multiplications. An odd exponent contributes one extra factor.",
    "Three factors of −3 give (−3) × (−3) × (−3) = −27.",
  ],
  250: [
    "Cycle detection • repeated transformation",
    "Each number has exactly one successor. Reaching a previous value means all future states will repeat.",
    "20 → 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20. This cycle never reaches 1.",
  ],
};
