# RecallCode curriculum audit

The release review covers all 250 exercises, 916 recall cards and 500 practice examples. Every row received a new title, native ID and slug. Platform URLs were removed from the curriculum. The last column highlights additional changes.

## Scope and limitations

The automated check inspects each guide, interview brief, prompt collection, Java implementation and local test program for external links, platform identifiers and submission instructions. It checks that each ID maps to the expected exercise, each card has the current title, and runner examples match the brief. It rejects exact duplicates within the collection after case and whitespace normalization for titles, slugs, tasks, context, paired examples, example explanations, approaches, pitfalls, follow-ups, programs and Java test bodies.

The [original research record](research.md) describes sources consulted and the limits of the earlier review. The migration table retains historical identifiers and slugs for restoring progress and matching user-provided input. The shipped exercises run without a third-party problem service. External resources are optional.

This is an internal content and provenance review. It cannot establish copyright ownership or licensing, exclude similarity to outside material, or verify that every earlier author wrote independently. No third-party bank was scraped for comparison. Before relying on commercial rights, review the provenance of any disputed material with counsel. Remove or replace content when rights cannot be established.

Run `npm run audit:catalog` to regenerate the table. CI runs `npm run audit:catalog -- --check` and checks the Java programs separately.

ID | Exercise | Level | Cards | Examples | Review
--- | --- | --- | ---: | ---: | ---
RC-001 | Target Pair | Easy | 3 | 2 | New target-pair examples
RC-002 | Repeated Values | Easy | 3 | 2 | Retitled
RC-003 | Matching Letter Counts | Easy | 3 | 2 | Retitled
RC-004 | Group by Letter Signature | Medium | 3 | 2 | Retitled
RC-005 | Products with One Omission | Medium | 3 | 2 | Retitled
RC-006 | Longest Integer Run | Medium | 3 | 2 | Retitled
RC-007 | Check a Partial Sudoku Board | Medium | 3 | 2 | Retitled
RC-008 | Static Slice Totals | Easy | 3 | 2 | Removed submission instructions
RC-009 | Rectangle Totals on a Grid | Medium | 3 | 2 | Removed submission instructions
RC-010 | Count Slices with a Given Sum | Medium | 3 | 2 | Retitled
RC-011 | Longest Balanced Binary Slice | Medium | 3 | 2 | Retitled
RC-012 | Balance Point | Easy | 3 | 2 | Retitled
RC-013 | Consistent Character Mapping | Easy | 3 | 2 | Retitled
RC-014 | Word-to-Symbol Bijection | Easy | 3 | 2 | Retitled
RC-015 | Build a Message from Letters | Easy | 3 | 2 | Retitled
RC-016 | First Unpaired Letter | Easy | 3 | 2 | Retitled
RC-017 | Strict Majority Vote | Easy | 3 | 2 | Retitled
RC-018 | Votes Above One Third | Medium | 3 | 2 | Retitled
RC-019 | Filter a Value in Place | Easy | 3 | 2 | Retitled
RC-020 | Collapse Sorted Runs | Easy | 3 | 2 | Retitled
RC-021 | Limit Each Run to Two | Medium | 3 | 2 | Retitled
RC-022 | Shift Zeros to the Tail | Easy | 3 | 2 | Retitled
RC-023 | Combine Sorted Buffers | Easy | 3 | 2 | Retitled
RC-024 | Circular Array Shift | Medium | 3 | 2 | Retitled
RC-025 | Three-Way Color Partition | Medium | 3 | 2 | Retitled
RC-026 | Next Lexicographic Ordering | Medium | 3 | 2 | Retitled
RC-027 | Mirror Check with Normalization | Easy | 3 | 2 | Retitled
RC-028 | Mirror Check with One Deletion | Easy | 3 | 2 | Retitled
RC-029 | Target Pair in Sorted Data | Medium | 3 | 2 | Retitled
RC-030 | Zero-Sum Triples | Medium | 3 | 2 | Retitled
RC-031 | Nearest Triple Total | Medium | 3 | 2 | Retitled
RC-032 | Four-Value Target | Medium | 3 | 2 | Retitled
RC-033 | Widest Reservoir by Capacity | Medium | 3 | 2 | Retitled
RC-034 | Water Above a Skyline | Hard | 3 | 2 | Retitled
RC-035 | Sorted Square Values | Easy | 3 | 2 | Retitled
RC-036 | Reverse a Character Buffer | Easy | 3 | 2 | Retitled
RC-037 | Swap Vowels from the Ends | Easy | 3 | 2 | Retitled
RC-038 | Pack Character Runs | Medium | 3 | 2 | Retitled
RC-039 | Longest Unique Window | Medium | 3 | 2 | Retitled
RC-040 | Shortest Covering Window | Hard | 3 | 2 | Retitled
RC-041 | Uniform Window with Replacements | Medium | 3 | 2 | Retitled
RC-042 | Detect a Rearranged Pattern | Medium | 3 | 2 | Retitled
RC-043 | Locate Anagram Windows | Medium | 3 | 2 | Retitled
RC-044 | Shortest Slice Meeting a Threshold | Medium | 3 | 2 | Retitled
RC-045 | Count Low-Product Windows | Medium | 3 | 2 | Retitled
RC-046 | Longest Run After Bit Flips | Medium | 3 | 2 | Retitled
RC-047 | Longest Two-Category Window | Medium | 3 | 2 | Retitled
RC-048 | Vowel Density in a Fixed Window | Medium | 3 | 2 | Retitled
RC-049 | Best Fixed-Width Average | Easy | 3 | 2 | Retitled
RC-050 | Binary Search in Sorted Data | Easy | 3 | 2 | Retitled
RC-051 | First Insertion Boundary | Easy | 3 | 2 | Retitled
RC-052 | Locate an Equal Range | Medium | 3 | 2 | Retitled
RC-053 | Lookup in a Shifted Sequence | Medium | 3 | 2 | Retitled
RC-054 | Shifted Lookup with Repeats | Medium | 3 | 2 | Retitled
RC-055 | Minimum After Rotation | Medium | 3 | 2 | Retitled
RC-056 | Minimum After Rotation with Ties | Hard | 3 | 2 | Retitled
RC-057 | Find a Local Peak | Medium | 3 | 2 | Retitled
RC-058 | Summit of a Unimodal Array | Medium | 3 | 2 | Retitled
RC-059 | Lookup in a Row-Major Grid | Medium | 3 | 2 | Retitled
RC-060 | Lookup in a Monotone Grid | Medium | 3 | 2 | Retitled
RC-061 | Minimum Batch Processing Rate | Medium | 3 | 2 | Queue capacity scenario
RC-062 | Shipping Capacity by Deadline | Medium | 3 | 2 | Retitled
RC-063 | Earliest Contiguous Harvest | Medium | 3 | 2 | Retitled
RC-064 | Maximize the Minimum Gap | Medium | 3 | 2 | Sensor placement scenario
RC-065 | Median Across Sorted Inputs | Hard | 3 | 2 | Retitled
RC-066 | Coalesce Time Ranges | Medium | 3 | 2 | Retitled
RC-067 | Add a Booking to a Schedule | Medium | 3 | 2 | Retitled
RC-068 | Fewest Conflicting Ranges to Drop | Medium | 3 | 2 | Retitled
RC-069 | Minimum Points Covering Intervals | Medium | 3 | 2 | Service windows scenario
RC-070 | Overlap of Two Schedules | Medium | 3 | 2 | Retitled
RC-071 | Compact Consecutive Ranges | Easy | 3 | 2 | Retitled
RC-072 | Best Single Trade | Easy | 3 | 2 | Retitled
RC-073 | Profit Across Multiple Trades | Medium | 3 | 2 | Retitled
RC-074 | Reach the Final Index | Medium | 3 | 2 | Retitled
RC-075 | Fewest Leaps to the End | Medium | 3 | 2 | Retitled
RC-076 | Circular Fuel Route | Medium | 3 | 2 | Retitled
RC-077 | Minimum Rating-Based Rewards | Hard | 3 | 2 | Retitled
RC-078 | Match Requests to Supplies | Easy | 3 | 2 | Memory allocation scenario
RC-079 | Rebuild an Ordered Line | Medium | 3 | 2 | Retitled
RC-080 | Split at Last Occurrences | Medium | 3 | 2 | Retitled
RC-081 | Pair Passengers Under a Limit | Medium | 3 | 2 | Retitled
RC-082 | Largest Concatenated Integer | Medium | 3 | 2 | Retitled
RC-083 | Citation Threshold | Medium | 3 | 2 | Retitled
RC-084 | Three Increasing Positions | Medium | 3 | 2 | Retitled
RC-085 | Add Reversed Digit Chains | Medium | 4 | 2 | Retitled
RC-086 | Unlink by Distance from Tail | Medium | 4 | 2 | Retitled
RC-087 | Merge Two Ordered Chains | Easy | 4 | 2 | Retitled
RC-088 | Merge Many Ordered Chains | Hard | 4 | 2 | Retitled
RC-089 | Exchange Neighboring Nodes | Medium | 4 | 2 | Retitled
RC-090 | Reverse Full Blocks of Nodes | Hard | 4 | 2 | Retitled
RC-091 | Circular Shift of a Chain | Medium | 4 | 2 | Retitled
RC-092 | Discard Repeated Runs in a List | Medium | 4 | 2 | Retitled
RC-093 | Collapse Repeats in a List | Easy | 4 | 2 | Retitled
RC-094 | Stable Split Around a Pivot | Medium | 4 | 2 | Retitled
RC-095 | Reverse a List Segment | Medium | 4 | 2 | Retitled
RC-096 | Detect a Cycle in a Chain | Easy | 4 | 2 | Retitled
RC-097 | Locate the Cycle Entrance | Medium | 4 | 2 | Retitled
RC-098 | Weave Head and Tail Nodes | Medium | 4 | 2 | Retitled
RC-099 | Insert Nodes into Sorted Position | Medium | 4 | 2 | Retitled
RC-100 | Merge Sort a Chain | Medium | 4 | 2 | Retitled
RC-101 | First Shared Node | Easy | 4 | 2 | Retitled
RC-102 | Unlink Every Match | Easy | 4 | 2 | Retitled
RC-103 | Reverse a Node Chain | Easy | 4 | 2 | Retitled
RC-104 | Mirror Check on a List | Easy | 4 | 2 | Retitled
RC-105 | Erase a Node Without the Head | Medium | 4 | 2 | Retitled
RC-106 | Regroup Nodes by Position Parity | Medium | 4 | 2 | Retitled
RC-107 | Add Forward Digit Chains | Medium | 4 | 2 | Retitled
RC-108 | Find the Second Middle Node | Easy | 4 | 2 | Retitled
RC-109 | Clone a Chain with Cross-Links | Medium | 4 | 2 | Retitled
RC-110 | Flatten Nested Node Chains | Medium | 4 | 2 | Retitled
RC-111 | Build an Indexed Node List | Medium | 4 | 2 | Retitled
RC-112 | Balanced Brackets | Easy | 4 | 2 | Retitled
RC-113 | Longest Balanced Parenthesis Span | Hard | 4 | 2 | Retitled
RC-114 | Canonical Unix Path | Medium | 4 | 2 | Retitled
RC-115 | Largest Bar Chart Rectangle | Hard | 4 | 2 | Retitled
RC-116 | Largest Filled Grid Rectangle | Hard | 4 | 2 | Retitled
RC-117 | Postfix Arithmetic | Medium | 4 | 2 | Retitled
RC-118 | Stack with Constant-Time Minimum | Medium | 4 | 2 | Retitled
RC-119 | Signed Expression Evaluator | Hard | 4 | 2 | Retitled
RC-120 | Queue-Backed Stack | Easy | 4 | 2 | Retitled
RC-121 | Stack-Backed Queue | Easy | 4 | 2 | Retitled
RC-122 | Smallest Unique Letter Sequence | Medium | 4 | 2 | Retitled
RC-123 | Expand Nested Repetitions | Medium | 4 | 2 | Retitled
RC-124 | Smallest Number After Deletions | Medium | 4 | 2 | Retitled
RC-125 | Next Larger Value Queries | Easy | 4 | 2 | Retitled
RC-126 | Next Larger Value on a Ring | Medium | 4 | 2 | Retitled
RC-127 | Wait for a Warmer Day | Medium | 4 | 2 | Retitled
RC-128 | Stack Ordered by Frequency | Hard | 4 | 2 | Retitled
RC-129 | Streaming Price Span | Medium | 4 | 2 | Retitled
RC-130 | Cancel Equal Neighbors | Easy | 4 | 2 | Retitled
RC-131 | Repair Unbalanced Parentheses | Medium | 4 | 2 | Retitled
RC-132 | Apply Backspace Markers | Medium | 4 | 2 | Retitled
RC-133 | Select by Descending Rank | Medium | 4 | 2 | Retitled
RC-134 | Running Median | Hard | 4 | 2 | Retitled
RC-135 | Frequency Leaders | Medium | 4 | 2 | Retitled
RC-136 | Lowest Pair Totals | Medium | 4 | 2 | Retitled
RC-137 | Rank Selection in a Sorted Grid | Medium | 4 | 2 | Retitled
RC-138 | Schedule Tasks with Cooldowns | Medium | 4 | 2 | Retitled
RC-139 | Track a Streaming Rank | Easy | 4 | 2 | Retitled
RC-140 | Separate Identical Neighbors | Medium | 4 | 2 | Retitled
RC-141 | Nearest Points to the Origin | Medium | 4 | 2 | Retitled
RC-142 | Repeated Weight Cancellation | Easy | 4 | 2 | Retitled
RC-143 | Left-Root-Right Traversal | Easy | 4 | 2 | Retitled
RC-144 | Check Search Tree Bounds | Medium | 4 | 2 | Retitled
RC-145 | Equal Tree Structures | Easy | 4 | 2 | Retitled
RC-146 | Mirror Symmetry in a Tree | Easy | 4 | 2 | Retitled
RC-147 | Read a Tree by Level | Medium | 4 | 2 | Retitled
RC-148 | Alternate Direction by Tree Level | Medium | 4 | 2 | Retitled
RC-149 | Longest Root-to-Leaf Depth | Easy | 4 | 2 | Retitled
RC-150 | Rebuild from Root-First and Inorder Visits | Medium | 4 | 2 | Retitled
RC-151 | Rebuild from Inorder and Root-Last Visits | Medium | 4 | 2 | Retitled
RC-152 | Search Tree from a Sorted Sequence | Easy | 4 | 2 | Retitled
RC-153 | Check Subtree Height Differences | Easy | 4 | 2 | Retitled
RC-154 | Nearest Leaf Depth | Easy | 4 | 2 | Retitled
RC-155 | Root-to-Leaf Target | Easy | 4 | 2 | Retitled
RC-156 | List Root-to-Leaf Targets | Medium | 4 | 2 | Retitled
RC-157 | Unroll a Tree in Preorder | Medium | 4 | 2 | Retitled
RC-158 | Link Peers in a Perfect Tree | Medium | 4 | 2 | Retitled
RC-159 | Link Peers in a Sparse Tree | Medium | 4 | 2 | Retitled
RC-160 | Highest-Scoring Tree Path | Hard | 4 | 2 | Retitled
RC-161 | Root-Left-Right Traversal | Easy | 4 | 2 | Retitled
RC-162 | Left-Right-Root Traversal | Easy | 4 | 2 | Retitled
RC-163 | Visible Nodes from the Right | Medium | 4 | 2 | Retitled
RC-164 | Build a Prefix Dictionary | Medium | 4 | 2 | Retitled
RC-165 | Dictionary Search with Wildcards | Medium | 4 | 2 | Retitled
RC-166 | Mirror a Tree in Place | Easy | 4 | 2 | Retitled
RC-167 | Rank Selection in a Search Tree | Medium | 4 | 2 | Retitled
RC-168 | Count Connected Land Regions | Medium | 4 | 2 | Retitled
RC-169 | Deep Copy a Network | Medium | 4 | 2 | Retitled
RC-170 | Prerequisite Feasibility | Medium | 4 | 2 | Retitled
RC-171 | Build a Prerequisite Order | Medium | 4 | 2 | Retitled
RC-172 | Capture Enclosed Cells | Medium | 4 | 2 | Retitled
RC-173 | Ratios Along a Graph | Medium | 4 | 2 | Retitled
RC-174 | Count Network Components | Medium | 4 | 2 | Retitled
RC-175 | Reach Every Locked Room | Medium | 4 | 2 | Retitled
RC-176 | Grid Propagation Time | Medium | 4 | 2 | Network propagation scenario
RC-177 | Shortest Valid Sequence Mutation | Medium | 4 | 2 | Retitled
RC-178 | Shortest One-Letter Transformation | Hard | 4 | 2 | Retitled
RC-179 | Shortest Route with Board Portals | Medium | 4 | 2 | Retitled
RC-180 | Dial Combination Search | Medium | 4 | 2 | Retitled
RC-181 | Two-Color a Graph | Medium | 4 | 2 | Retitled
RC-182 | Split Incompatible Pairs | Medium | 4 | 2 | Retitled
RC-183 | Find the Extra Tree Edge | Medium | 4 | 2 | Retitled
RC-184 | Minimum Cable Reassignments | Medium | 4 | 2 | Retitled
RC-185 | Unify Records by Shared Email | Medium | 4 | 2 | Retitled
RC-186 | Signal Arrival Times | Medium | 4 | 2 | Retitled
RC-187 | Lowest Fare with a Stop Limit | Medium | 4 | 2 | Retitled
RC-188 | Connect Points by Manhattan Cost | Medium | 4 | 2 | Retitled
RC-189 | Minimum Bottleneck Grid Route | Medium | 4 | 2 | Retitled
RC-190 | Enumerate Directed Routes | Medium | 4 | 2 | Retitled
RC-191 | Shortest Eight-Way Grid Route | Medium | 4 | 2 | Retitled
RC-192 | Nearest Maze Boundary | Medium | 4 | 2 | Retitled
RC-193 | Drainage to Opposite Borders | Medium | 4 | 2 | Retitled
RC-194 | Largest Connected Land Region | Medium | 4 | 2 | Retitled
RC-195 | Coastline Length | Easy | 4 | 2 | Retitled
RC-196 | Keypad Word Generator | Medium | 4 | 2 | Retitled
RC-197 | Reusable Values for a Target | Medium | 4 | 2 | Retitled
RC-198 | Single-Use Values for a Target | Medium | 4 | 2 | Retitled
RC-199 | Enumerate Distinct-Value Orders | Medium | 4 | 2 | Retitled
RC-200 | Enumerate Orders with Ties | Medium | 4 | 2 | Retitled
RC-201 | Choose a Fixed-Size Group | Medium | 4 | 2 | Retitled
RC-202 | Enumerate a Power Set | Medium | 4 | 2 | Retitled
RC-203 | Power Set with Repeated Inputs | Medium | 4 | 2 | Retitled
RC-204 | Trace a Word on a Grid | Medium | 4 | 2 | Retitled
RC-205 | Split into Mirror Strings | Medium | 4 | 2 | Retitled
RC-206 | Place Nonattacking Queens | Hard | 4 | 2 | Retitled
RC-207 | Count Nonattacking Queen Layouts | Hard | 4 | 2 | Retitled
RC-208 | Fixed-Size Digit Totals | Medium | 4 | 2 | Retitled
RC-209 | Count One- and Two-Step Routes | Easy | 4 | 2 | Retitled
RC-210 | Maximum Nonadjacent Total | Medium | 4 | 2 | Slot allocation scenario
RC-211 | Maximum Nonadjacent Circular Total | Medium | 4 | 2 | Circular slot allocation scenario
RC-212 | Fewest Coins for a Total | Medium | 4 | 2 | Retitled
RC-213 | Count Coin Combinations | Medium | 4 | 2 | Retitled
RC-214 | Longest Strictly Rising Sequence | Medium | 4 | 2 | Retitled
RC-215 | Longest Shared Subsequence | Medium | 4 | 2 | Retitled
RC-216 | Minimum Text Edits | Medium | 4 | 2 | Retitled
RC-217 | Segment Text with a Dictionary | Medium | 4 | 2 | Retitled
RC-218 | Split into Equal Totals | Medium | 4 | 2 | Retitled
RC-219 | Assign Signs to Reach a Target | Medium | 4 | 2 | Retitled
RC-220 | Count Right-and-Down Routes | Medium | 4 | 2 | Retitled
RC-221 | Count Routes Around Obstacles | Medium | 4 | 2 | Retitled
RC-222 | Cheapest Right-and-Down Route | Medium | 4 | 2 | Retitled
RC-223 | Cheapest Descent Through Rows | Medium | 4 | 2 | Retitled
RC-224 | Largest Filled Grid Square | Medium | 4 | 2 | Retitled
RC-225 | Highest Product Slice | Medium | 4 | 2 | Retitled
RC-226 | Count Numeric Message Decodings | Medium | 4 | 2 | Retitled
RC-227 | Longest Mirror Substring | Medium | 4 | 2 | Retitled
RC-228 | Count Mirror Substrings | Medium | 4 | 2 | Retitled
RC-229 | Weave Two Strings in Order | Medium | 4 | 2 | Retitled
RC-230 | Count Subsequence Matches | Hard | 4 | 2 | Retitled
RC-231 | Best Reward for Removing Neighbors | Hard | 4 | 2 | Token removal scenario
RC-232 | Trading with a Rest Day | Medium | 4 | 2 | Retitled
RC-233 | Trading with a Fixed Fee | Medium | 4 | 2 | Retitled
RC-234 | Profit with Two Trades | Hard | 4 | 2 | Retitled
RC-235 | Profit with a Trade Limit | Hard | 4 | 2 | Retitled
RC-236 | Cheapest Step Sequence | Easy | 4 | 2 | Retitled
RC-237 | Three-Term Recurrence | Easy | 4 | 2 | Retitled
RC-238 | Tile a Two-Row Board | Medium | 4 | 2 | Retitled
RC-239 | Maximize Block Replacement Totals | Medium | 4 | 2 | Retitled
RC-240 | Binary Strings Under Two Budgets | Medium | 4 | 2 | Retitled
RC-241 | Fewest Square Terms | Medium | 4 | 2 | Retitled
RC-242 | Unpaired Value Among Pairs | Easy | 4 | 2 | Retitled
RC-243 | Unpaired Value Among Triples | Medium | 4 | 2 | Retitled
RC-244 | Two Unpaired Values | Medium | 4 | 2 | Retitled
RC-245 | Count Set Bits | Easy | 4 | 2 | Retitled
RC-246 | Reverse a Binary Word | Easy | 4 | 2 | Retitled
RC-247 | Population Counts Through a Limit | Easy | 4 | 2 | Retitled
RC-248 | Shared Bits Across a Range | Medium | 4 | 2 | Retitled
RC-249 | Integer Exponentiation | Medium | 4 | 2 | Retitled
RC-250 | Repeated Digit-Square Totals | Easy | 4 | 2 | Retitled
