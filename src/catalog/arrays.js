// RecallCode curriculum. See docs/catalog-audit.md for scope and provenance.
export default [
  {
    "id": "rc-001",
    "number": 1,
    "title": "Target Pair",
    "slug": "target-pair",
    "difficulty": "Easy",
    "tags": "Array, Hash map",
    "context": "Given an integer array and a target sum, find two distinct indices i < j such that the values at i and j add up to the target. Exactly one pair exists. Indices start at 0, and equal values at different indices are allowed.",
    "examples": "Input\n17 -5 8 3\n12\nOutput\n0 1\nThe adjustment of −5 brings the first entry of 17 down to 12.",
    "solution": "Scan left to right with a map from value to an earlier index. Before inserting x, look for target-x. The map contains only earlier elements, so any match uses two distinct indices.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(n)",
    "pitfall": "Look up before inserting: target 8 with a single 4 must not match its own index. Two different 4s are valid.",
    "followUp": "How would the solution change if the array were sorted and extra space had to be constant?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            Integer j = seen.get(target - nums[i]);\n            if (j != null) return new int[] { j, i };\n            seen.put(nums[i], i);\n        }\n        throw new IllegalArgumentException(\"No pair\");\n    }\n}\n",
    "testCode": "Solution s=new Solution(); if(!Arrays.equals(s.twoSum(new int[]{4,9,6},10),new int[]{0,2}))throw new AssertionError(); if(!Arrays.equals(s.twoSum(new int[]{4,4},8),new int[]{0,1}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Target Pair: what invariant or exchange argument makes the solution correct?",
        "back": "Scan left to right with a map from value to an earlier index. Before inserting x, look for target-x. The map contains only earlier elements, so any match uses two distinct indices."
      },
      {
        "type": "Edge case",
        "front": "Target Pair: what implementation trap should you check before submitting?",
        "back": "Look up before inserting: target 8 with a single 4 must not match its own index. Two different 4s are valid."
      },
      {
        "type": "Complexity",
        "front": "Target Pair: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-002",
    "number": 2,
    "title": "Repeated Values",
    "slug": "repeated-values",
    "difficulty": "Easy",
    "tags": "Array, Hash set",
    "context": "Given an array of integers, return true if any value appears at least twice. Return false if all values are distinct.",
    "examples": "Input\n81 9 0 9 -8\nOutput\ntrue\nTicket 9 appears on reads two and four.",
    "solution": "Insert values into a set. A failed insertion proves the current value was already encountered. If all insertions succeed, every input value is distinct.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(n)",
    "pitfall": "A set detects duplicates; comparing only neighboring elements works only after sorting.",
    "followUp": "How would sorting trade memory for time?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int x : nums) if (!seen.add(x)) return true;\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution(); if(!s.containsDuplicate(new int[]{8,3,8}))throw new AssertionError(); if(s.containsDuplicate(new int[]{8,3,1}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Repeated Values: what invariant or exchange argument makes the solution correct?",
        "back": "Insert values into a set. A failed insertion proves the current value was already encountered. If all insertions succeed, every input value is distinct."
      },
      {
        "type": "Edge case",
        "front": "Repeated Values: what implementation trap should you check before submitting?",
        "back": "A set detects duplicates; comparing only neighboring elements works only after sorting."
      },
      {
        "type": "Complexity",
        "front": "Repeated Values: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-003",
    "number": 3,
    "title": "Matching Letter Counts",
    "slug": "matching-letter-counts",
    "difficulty": "Easy",
    "tags": "String, Frequency counting",
    "context": "Given two strings, determine whether rearranging the letters of the first can produce the second. Each letter must occur the same number of times in both strings.",
    "examples": "Input\ndrawer\nreward\nOutput\ntrue\nSorting either label gives aderrw.",
    "solution": "Require equal lengths, then count letters in the first string and subtract letters in the second. All counts are zero exactly when the multisets match.",
    "timeComplexity": "O(n+m)",
    "spaceComplexity": "O(1), 26 counters",
    "pitfall": "Character presence is insufficient: aab and abb contain the same distinct letters but different counts.",
    "followUp": "What representation would support Unicode code points?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] c = new int[26];\n        for (char x : s.toCharArray()) c[x - 'a']++;\n        for (char x : t.toCharArray()) if (--c[x - 'a'] < 0) return false;\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution(); if(!s.isAnagram(\"dusty\",\"study\"))throw new AssertionError(); if(s.isAnagram(\"aab\",\"abb\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Matching Letter Counts: what invariant or exchange argument makes the solution correct?",
        "back": "Require equal lengths, then count letters in the first string and subtract letters in the second. All counts are zero exactly when the multisets match."
      },
      {
        "type": "Edge case",
        "front": "Matching Letter Counts: what implementation trap should you check before submitting?",
        "back": "Character presence is insufficient: aab and abb contain the same distinct letters but different counts."
      },
      {
        "type": "Complexity",
        "front": "Matching Letter Counts: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n+m). Extra space: O(1), 26 counters."
      }
    ]
  },
  {
    "id": "rc-004",
    "number": 4,
    "title": "Group by Letter Signature",
    "slug": "group-by-letter-signature",
    "difficulty": "Medium",
    "tags": "String, Hash map",
    "context": "Given a list of words, group all anagrams together. Two words are anagrams if one can be rearranged into the other. Preserve every occurrence of a repeated word.",
    "examples": "Input\ndust lime stud mile\nOutput\ndust stud;lime mile\nSwapping the tiles of dust produces stud. Lime and mile use a different set.",
    "solution": "Build a 26-count signature for each word and use it as a hash-map key. Equal signatures mean equal character multiplicities, so each map bucket is precisely one anagram class.",
    "timeComplexity": "O(total characters + 26n)",
    "spaceComplexity": "O(total characters + n), including grouped references and keys",
    "pitfall": "Separate counts in the key: raw digit concatenation can confuse counts such as 1,11 and 11,1.",
    "followUp": "How does sorting each word compare with a fixed-alphabet count signature?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            int[] c = new int[26];\n            for (char x : s.toCharArray()) c[x - 'a']++;\n            String key = Arrays.toString(c);\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}\n",
    "testCode": "Solution s=new Solution(); List<List<String>> a=s.groupAnagrams(new String[]{\"arc\",\"car\",\"rat\"}); if(a.size()!=2||a.stream().noneMatch(g->g.contains(\"arc\")&&g.contains(\"car\")))throw new AssertionError(); if(s.groupAnagrams(new String[]{\"\",\"\"}).get(0).size()!=2)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Group by Letter Signature: what invariant or exchange argument makes the solution correct?",
        "back": "Build a 26-count signature for each word and use it as a hash-map key. Equal signatures mean equal character multiplicities, so each map bucket is precisely one anagram class."
      },
      {
        "type": "Edge case",
        "front": "Group by Letter Signature: what implementation trap should you check before submitting?",
        "back": "Separate counts in the key: raw digit concatenation can confuse counts such as 1,11 and 11,1."
      },
      {
        "type": "Complexity",
        "front": "Group by Letter Signature: state the time and extra-space costs of this implementation.",
        "back": "Time: O(total characters + 26n). Extra space: O(total characters + n), including grouped references and keys."
      }
    ]
  },
  {
    "id": "rc-005",
    "number": 5,
    "title": "Products with One Omission",
    "slug": "products-with-one-omission",
    "difficulty": "Medium",
    "tags": "Array, Prefix products",
    "context": "Given an array of integers, construct an array in which the value at each index i is the product of every input value except the one at i. Use linear time and no division.",
    "examples": "Input\n-3 5 2 4\nOutput\n40 -24 -60 -30\nBypassing −3 leaves 5 × 2 × 4. Bypassing 5 instead leaves −3 × 2 × 4.",
    "solution": "Write the product strictly left of i into the output. Sweep backward with the product strictly right of i and multiply it into that output. Each answer combines two disjoint regions that exclude i.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) excluding output",
    "pitfall": "The empty product is 1. Zeros work naturally; division fails on zero and is forbidden.",
    "followUp": "Why does this method still work with two zeros?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] productExceptSelf(int[] nums) {\n        int[] out = new int[nums.length];\n        int p = 1;\n        for (int i = 0; i < nums.length; i++) {\n            out[i] = p;\n            p *= nums[i];\n        }\n        p = 1;\n        for (int i = nums.length - 1; i >= 0; i--) {\n            out[i] *= p;\n            p *= nums[i];\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution(); if(!Arrays.equals(s.productExceptSelf(new int[]{2,5,3}),new int[]{15,6,10}))throw new AssertionError(); if(!Arrays.equals(s.productExceptSelf(new int[]{0,5,3}),new int[]{15,0,0}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Products with One Omission: what invariant or exchange argument makes the solution correct?",
        "back": "Write the product strictly left of i into the output. Sweep backward with the product strictly right of i and multiply it into that output. Each answer combines two disjoint regions that exclude i."
      },
      {
        "type": "Edge case",
        "front": "Products with One Omission: what implementation trap should you check before submitting?",
        "back": "The empty product is 1. Zeros work naturally; division fails on zero and is forbidden."
      },
      {
        "type": "Complexity",
        "front": "Products with One Omission: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1) excluding output."
      }
    ]
  },
  {
    "id": "rc-006",
    "number": 6,
    "title": "Longest Integer Run",
    "slug": "longest-integer-run",
    "difficulty": "Medium",
    "tags": "Array, Hash set",
    "context": "Given an unsorted array of integers, find the length of the longest run of consecutive integer values. The values may appear in any order and duplicates count only once. Aim for expected linear time.",
    "examples": "Input\n42 38 40 39 42 41 9\nOutput\n5\nThe received set covers every integer from 38 through 42.",
    "solution": "Deduplicate into a set. Start a forward walk only at x with no predecessor x-1. Every consecutive run is traversed exactly once, so nested-looking walks still visit O(n) values.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(n)",
    "pitfall": "Iterate the deduplicated set, not the original array: repeated run starts can otherwise repeat long walks.",
    "followUp": "Why is starting at every input element potentially quadratic?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int best = 0;\n        for (int x : set)\n            if (!set.contains(x - 1)) {\n                int y = x;\n                while (set.contains(y)) y++;\n                best = Math.max(best, y - x);\n            }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution(); if(s.longestConsecutive(new int[]{7,3,5,4,3})!=3)throw new AssertionError(); if(s.longestConsecutive(new int[]{})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Integer Run: what invariant or exchange argument makes the solution correct?",
        "back": "Deduplicate into a set. Start a forward walk only at x with no predecessor x-1. Every consecutive run is traversed exactly once, so nested-looking walks still visit O(n) values."
      },
      {
        "type": "Edge case",
        "front": "Longest Integer Run: what implementation trap should you check before submitting?",
        "back": "Iterate the deduplicated set, not the original array: repeated run starts can otherwise repeat long walks."
      },
      {
        "type": "Complexity",
        "front": "Longest Integer Run: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-007",
    "number": 7,
    "title": "Check a Partial Sudoku Board",
    "slug": "check-a-partial-sudoku-board",
    "difficulty": "Medium",
    "tags": "Matrix, Hash set",
    "context": "Given a partially filled 9 × 9 Sudoku board, determine whether any digit repeats within a row, column or aligned 3 × 3 box. Return true only if all filled cells obey the rules. Ignore empty cells.",
    "examples": "Input\n..6......\n.........\n.6.......\n.........\n....9....\n.........\n.........\n.........\n.........\nOutput\nfalse\nThe two sixes share the upper left box despite occupying separate rows and columns.",
    "solution": "For each filled cell track its digit separately in its row, column, and box. The box index is (row/3)*3+column/3. Reject any repeated mark; otherwise all three local constraints hold.",
    "timeComplexity": "O(81), constant board size",
    "spaceComplexity": "O(81)",
    "pitfall": "A valid partial board need not have a solution. Do not treat dots as repeated digits.",
    "followUp": "How would you generalize box indexing for a board of side b squared?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isValidSudoku(char[][] board) {\n        boolean[][] r = new boolean[9][9],\n            c = new boolean[9][9],\n            b = new boolean[9][9];\n        for (int i = 0; i < 9; i++) for (int j = 0; j < 9; j++) {\n            if (board[i][j] == '.') continue;\n            int d = board[i][j] - '1',\n                k = (i / 3) * 3 + j / 3;\n            if (r[i][d] || c[j][d] || b[k][d]) return false;\n            r[i][d] = c[j][d] = b[k][d] = true;\n        }\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution(); char[][] b=new char[9][9];for(char[] row:b)Arrays.fill(row,'.');if(!s.isValidSudoku(b))throw new AssertionError();b[0][0]='6';b[0][4]='6';if(s.isValidSudoku(b))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Check a Partial Sudoku Board: what invariant or exchange argument makes the solution correct?",
        "back": "For each filled cell track its digit separately in its row, column, and box. The box index is (row/3)*3+column/3. Reject any repeated mark; otherwise all three local constraints hold."
      },
      {
        "type": "Edge case",
        "front": "Check a Partial Sudoku Board: what implementation trap should you check before submitting?",
        "back": "A valid partial board need not have a solution. Do not treat dots as repeated digits."
      },
      {
        "type": "Complexity",
        "front": "Check a Partial Sudoku Board: state the time and extra-space costs of this implementation.",
        "back": "Time: O(81), constant board size. Extra space: O(81)."
      }
    ]
  },
  {
    "id": "rc-008",
    "number": 8,
    "title": "Static Slice Totals",
    "slug": "static-slice-totals",
    "difficulty": "Easy",
    "tags": "Array, Prefix sum",
    "context": "Given a fixed integer array and a list of queries [left, right], return the sum of the elements from left through right for every query. Both indices are zero-based and inclusive. After preprocessing, each query must take constant time.",
    "examples": "Input\n7 -4 9 6\n1 3\n0 1\nOutput\n11 3\nThe first request adds −4, 9 and 6. The next uses only 7 and −4.",
    "solution": "Store prefix[i] as the sum of the first i elements. Subtract prefix[left] from prefix[right+1]; the unwanted earlier region cancels.",
    "timeComplexity": "O(n) construction; O(1) per query",
    "spaceComplexity": "O(n)",
    "pitfall": "The right endpoint is inclusive, so use right+1. A leading zero removes the left=0 special case.",
    "followUp": "What data structure is needed if values can change between queries?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    private final int[] prefix;\n\n    public Solution(int[] nums) {\n        prefix = new int[nums.length + 1];\n        for (int i = 0; i < nums.length; i++) prefix[i + 1] =\n            prefix[i] + nums[i];\n    }\n\n    public int sumRange(int left, int right) {\n        return prefix[right + 1] - prefix[left];\n    }\n}\n",
    "testCode": "Solution s=new Solution(new int[]{5,-2,7});if(s.sumRange(1,2)!=5)throw new AssertionError();if(s.sumRange(0,0)!=5)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Static Slice Totals: what invariant or exchange argument makes the solution correct?",
        "back": "Store prefix[i] as the sum of the first i elements. Subtract prefix[left] from prefix[right+1]; the unwanted earlier region cancels."
      },
      {
        "type": "Edge case",
        "front": "Static Slice Totals: what implementation trap should you check before submitting?",
        "back": "The right endpoint is inclusive, so use right+1. A leading zero removes the left=0 special case."
      },
      {
        "type": "Complexity",
        "front": "Static Slice Totals: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) construction; O(1) per query. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-009",
    "number": 9,
    "title": "Rectangle Totals on a Grid",
    "slug": "rectangle-totals-on-a-grid",
    "difficulty": "Medium",
    "tags": "Matrix, Prefix sum",
    "context": "Given an integer matrix and a list of rectangular queries, return the sum of the entries in each rectangle, including its boundary. Each query gives the top-left and bottom-right corners and must take constant time after preprocessing.",
    "examples": "Input\n[[4,-2,6],[7,3,1]]\n0 1 1 2\n1 0 1 1\nOutput\n8 10\nThe right two columns total −2 + 6 + 3 + 1. The bottom left pair adds to 10.",
    "solution": "Build a padded two-dimensional prefix table. Each entry includes above and left, subtracting their shared corner. A rectangle query similarly takes its large prefix, removes top and left strips, then restores the doubly removed corner.",
    "timeComplexity": "O(rows×cols) construction; O(1) per query",
    "spaceComplexity": "O(rows×cols)",
    "pitfall": "Use a zero border and add back the top-left overlap; subtracting it twice undercounts.",
    "followUp": "How would you answer rectangle sums when individual cells can be updated?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    private final int[][] p;\n\n    public Solution(int[][] matrix) {\n        int m = matrix.length,\n            n = matrix[0].length;\n        p = new int[m + 1][n + 1];\n        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) p[i + 1][\n            j + 1\n        ] = matrix[i][j] + p[i][j + 1] + p[i + 1][j] - p[i][j];\n    }\n\n    public int sumRegion(int r1, int c1, int r2, int c2) {\n        return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1];\n    }\n}\n",
    "testCode": "Solution s=new Solution(new int[][]{{2,4},{3,1}});if(s.sumRegion(0,1,1,1)!=5)throw new AssertionError();if(s.sumRegion(0,0,1,1)!=10)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Rectangle Totals on a Grid: what invariant or exchange argument makes the solution correct?",
        "back": "Build a padded two-dimensional prefix table. Each entry includes above and left, subtracting their shared corner. A rectangle query similarly takes its large prefix, removes top and left strips, then restores the doubly removed corner."
      },
      {
        "type": "Edge case",
        "front": "Rectangle Totals on a Grid: what implementation trap should you check before submitting?",
        "back": "Use a zero border and add back the top-left overlap; subtracting it twice undercounts."
      },
      {
        "type": "Complexity",
        "front": "Rectangle Totals on a Grid: state the time and extra-space costs of this implementation.",
        "back": "Time: O(rows×cols) construction; O(1) per query. Extra space: O(rows×cols)."
      }
    ]
  },
  {
    "id": "rc-010",
    "number": 10,
    "title": "Count Slices with a Given Sum",
    "slug": "count-slices-with-a-given-sum",
    "difficulty": "Medium",
    "tags": "Array, Prefix sum, Hash map",
    "context": "Given an integer array and a target k, count the nonempty contiguous subarrays whose elements sum to k. Two subarrays are different if their start or end indices differ. Values may be negative.",
    "examples": "Input\n4 -2 2 4\n4\nOutput\n4\nEach isolated 4 works, as do the first three and last three readings.",
    "solution": "At prefix sum p, every earlier prefix p-k starts a valid subarray. Maintain frequencies of earlier prefixes, seeded with zero once. Query the frequency before adding the current prefix.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(n)",
    "pitfall": "Negative values invalidate the usual shrink-on-too-large window. Store frequencies, not just whether a prefix exists.",
    "followUp": "Why must the current prefix be inserted after counting matches?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> f = new HashMap<>();\n        f.put(0, 1);\n        int p = 0,\n            ans = 0;\n        for (int x : nums) {\n            p += x;\n            ans += f.getOrDefault(p - k, 0);\n            f.merge(p, 1, Integer::sum);\n        }\n        return ans;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.subarraySum(new int[]{2,-1,2},3)!=1)throw new AssertionError();if(s.subarraySum(new int[]{0,0},0)!=3)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Slices with a Given Sum: what invariant or exchange argument makes the solution correct?",
        "back": "At prefix sum p, every earlier prefix p-k starts a valid subarray. Maintain frequencies of earlier prefixes, seeded with zero once. Query the frequency before adding the current prefix."
      },
      {
        "type": "Edge case",
        "front": "Count Slices with a Given Sum: what implementation trap should you check before submitting?",
        "back": "Negative values invalidate the usual shrink-on-too-large window. Store frequencies, not just whether a prefix exists."
      },
      {
        "type": "Complexity",
        "front": "Count Slices with a Given Sum: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-011",
    "number": 11,
    "title": "Longest Balanced Binary Slice",
    "slug": "longest-balanced-binary-slice",
    "difficulty": "Medium",
    "tags": "Array, Prefix sum, Hash map",
    "context": "Given an array of zeros and ones, find the length of the longest contiguous subarray containing equal numbers of zeros and ones. Return 0 if none exists.",
    "examples": "Input\n1 1 0 0 1 0 0 0\nOutput\n6\nThe first six bits split evenly. The full log has five zeros.",
    "solution": "Treat zero as -1 and one as +1. Equal counts become a zero-sum interval, so repeated prefix balances delimit valid segments. Store only the earliest index for each balance to maximize distance.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(n)",
    "pitfall": "Seed balance zero at index -1. Replacing an earliest occurrence with a later one loses longer candidates.",
    "followUp": "How does the map differ from the map used to count all target-sum subarrays?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findMaxLength(int[] nums) {\n        Map<Integer, Integer> first = new HashMap<>();\n        first.put(0, -1);\n        int p = 0,\n            best = 0;\n        for (int i = 0; i < nums.length; i++) {\n            p += nums[i] == 0 ? -1 : 1;\n            if (first.containsKey(p)) best = Math.max(best, i - first.get(p));\n            else first.put(p, i);\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findMaxLength(new int[]{0,0,1,1,0})!=4)throw new AssertionError();if(s.findMaxLength(new int[]{1,1})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Balanced Binary Slice: what invariant or exchange argument makes the solution correct?",
        "back": "Treat zero as -1 and one as +1. Equal counts become a zero-sum interval, so repeated prefix balances delimit valid segments. Store only the earliest index for each balance to maximize distance."
      },
      {
        "type": "Edge case",
        "front": "Longest Balanced Binary Slice: what implementation trap should you check before submitting?",
        "back": "Seed balance zero at index -1. Replacing an earliest occurrence with a later one loses longer candidates."
      },
      {
        "type": "Complexity",
        "front": "Longest Balanced Binary Slice: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-012",
    "number": 12,
    "title": "Balance Point",
    "slug": "balance-point",
    "difficulty": "Easy",
    "tags": "Array, Prefix sum",
    "context": "Given an integer array, find the first index where the sum strictly to the left equals the sum strictly to the right. Exclude the value at the index itself. An empty side has sum 0.",
    "examples": "Input\n8 -3 9 5\nOutput\n2\nCovering 9 leaves 8 − 3 on one side and 5 on the other.",
    "solution": "Compute the total and sweep with the sum strictly before i. The right sum is total-left-nums[i]. Return the first equality, then update left only after checking.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Exclude the pivot value from both sides. Checking after adding it to the left changes the condition.",
    "followUp": "Could multiple pivots exist when zeros occur?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int pivotIndex(int[] nums) {\n        int total = 0;\n        for (int x : nums) total += x;\n        int left = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (left == total - left - nums[i]) return i;\n            left += nums[i];\n        }\n        return -1;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.pivotIndex(new int[]{2,1,-1})!=0)throw new AssertionError();if(s.pivotIndex(new int[]{1,2,3})!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Balance Point: what invariant or exchange argument makes the solution correct?",
        "back": "Compute the total and sweep with the sum strictly before i. The right sum is total-left-nums[i]. Return the first equality, then update left only after checking."
      },
      {
        "type": "Edge case",
        "front": "Balance Point: what implementation trap should you check before submitting?",
        "back": "Exclude the pivot value from both sides. Checking after adding it to the left changes the condition."
      },
      {
        "type": "Complexity",
        "front": "Balance Point: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-013",
    "number": 13,
    "title": "Consistent Character Mapping",
    "slug": "consistent-character-mapping",
    "difficulty": "Easy",
    "tags": "String, Hash map",
    "context": "Given two strings, decide whether the first can be transformed into the second by consistently replacing each character with a single character. Different characters must map to different replacements.",
    "examples": "Input\ntint\n5935\nOutput\ntrue\nBoth copies of t become 5. The other letters receive distinct digits.",
    "solution": "Track the last position of each character in both strings. Paired characters must have identical previous occurrence positions. This enforces both consistent reuse and one-to-one mapping.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1), fixed ASCII alphabet",
    "pitfall": "A forward map alone permits two source characters to map to the same target. Enforce the reverse direction too.",
    "followUp": "How can two hash maps replace the fixed-size character arrays?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isIsomorphic(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] a = new int[128],\n            b = new int[128];\n        for (int i = 0; i < s.length(); i++) {\n            char x = s.charAt(i),\n                y = t.charAt(i);\n            if (a[x] != b[y]) return false;\n            a[x] = b[y] = i + 1;\n        }\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.isIsomorphic(\"paper\",\"title\"))throw new AssertionError();if(s.isIsomorphic(\"ab\",\"cc\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Consistent Character Mapping: what invariant or exchange argument makes the solution correct?",
        "back": "Track the last position of each character in both strings. Paired characters must have identical previous occurrence positions. This enforces both consistent reuse and one-to-one mapping."
      },
      {
        "type": "Edge case",
        "front": "Consistent Character Mapping: what implementation trap should you check before submitting?",
        "back": "A forward map alone permits two source characters to map to the same target. Enforce the reverse direction too."
      },
      {
        "type": "Complexity",
        "front": "Consistent Character Mapping: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1), fixed ASCII alphabet."
      }
    ]
  },
  {
    "id": "rc-014",
    "number": 14,
    "title": "Word-to-Symbol Bijection",
    "slug": "word-to-symbol-bijection",
    "difficulty": "Easy",
    "tags": "String, Hash map",
    "context": "Given a pattern and a sequence of words, decide whether each pattern character corresponds to exactly one word and each word to exactly one character. The mapping must hold at every position.",
    "examples": "Input\nxyyxz\ntap hold hold tap end\nOutput\ntrue\nThe expansion pairs x with tap, y with hold and z with end.",
    "solution": "Maintain both letter-to-word and word-to-letter maps while scanning paired positions. Each established association must agree in both directions, which is exactly a bijection.",
    "timeComplexity": "O(total input characters)",
    "spaceComplexity": "O(distinct words + pattern letters)",
    "pitfall": "Matching repeated letters is not enough: pattern ab cannot match dog dog.",
    "followUp": "Can last-seen position maps unify the two mapping checks?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean wordPattern(String pattern, String s) {\n        String[] w = s.split(\" \");\n        if (w.length != pattern.length()) return false;\n        Map<Character, String> a = new HashMap<>();\n        Map<String, Character> b = new HashMap<>();\n        for (int i = 0; i < w.length; i++) {\n            char c = pattern.charAt(i);\n            if (a.containsKey(c) && !a.get(c).equals(w[i])) return false;\n            if (b.containsKey(w[i]) && b.get(w[i]) != c) return false;\n            a.put(c, w[i]);\n            b.put(w[i], c);\n        }\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.wordPattern(\"abba\",\"red blue blue red\"))throw new AssertionError();if(s.wordPattern(\"ab\",\"dog dog\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Word-to-Symbol Bijection: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain both letter-to-word and word-to-letter maps while scanning paired positions. Each established association must agree in both directions, which is exactly a bijection."
      },
      {
        "type": "Edge case",
        "front": "Word-to-Symbol Bijection: what implementation trap should you check before submitting?",
        "back": "Matching repeated letters is not enough: pattern ab cannot match dog dog."
      },
      {
        "type": "Complexity",
        "front": "Word-to-Symbol Bijection: state the time and extra-space costs of this implementation.",
        "back": "Time: O(total input characters). Extra space: O(distinct words + pattern letters)."
      }
    ]
  },
  {
    "id": "rc-015",
    "number": 15,
    "title": "Build a Message from Letters",
    "slug": "build-a-message-from-letters",
    "difficulty": "Easy",
    "tags": "String, Frequency counting",
    "context": "Given a message and a supply of letters, decide whether you can form the message using each supplied letter at most once. The order of the supplied letters does not matter.",
    "examples": "Input\nlevel\nvelvetl\nOutput\ntrue\nTwo tiles each of l and e are available, along with a v.",
    "solution": "Count the available magazine letters. Decrement once for each required letter and fail when any count becomes negative. Nonnegative counters mean all demands have been met.",
    "timeComplexity": "O(n+m)",
    "spaceComplexity": "O(1)",
    "pitfall": "One available occurrence cannot satisfy multiple copies of a required letter.",
    "followUp": "How would you report which letters and counts are missing?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean canConstruct(String ransomNote, String magazine) {\n        int[] c = new int[26];\n        for (char x : magazine.toCharArray()) c[x - 'a']++;\n        for (char x : ransomNote.toCharArray())\n            if (--c[x - 'a'] < 0) return false;\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.canConstruct(\"eel\",\"level\"))throw new AssertionError();if(s.canConstruct(\"eee\",\"level\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Build a Message from Letters: what invariant or exchange argument makes the solution correct?",
        "back": "Count the available magazine letters. Decrement once for each required letter and fail when any count becomes negative. Nonnegative counters mean all demands have been met."
      },
      {
        "type": "Edge case",
        "front": "Build a Message from Letters: what implementation trap should you check before submitting?",
        "back": "One available occurrence cannot satisfy multiple copies of a required letter."
      },
      {
        "type": "Complexity",
        "front": "Build a Message from Letters: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n+m). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-016",
    "number": 16,
    "title": "First Unpaired Letter",
    "slug": "first-unpaired-letter",
    "difficulty": "Easy",
    "tags": "String, Frequency counting",
    "context": "Given a string, return the zero-based index of its first character that appears exactly once in the entire string. Return −1 if every character repeats.",
    "examples": "Input\ntattler\nOutput\n1\nThe t occurs three times, while the a occurs only once.",
    "solution": "Count all characters, then scan the original order for count one. The second pass preserves the required earliest position instead of relying on map iteration order.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "A character that is unique early in the scan may repeat later; finish counting before selecting.",
    "followUp": "How would a streaming API maintain the current first unique character?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int firstUniqChar(String s) {\n        int[] c = new int[26];\n        for (char x : s.toCharArray()) c[x - 'a']++;\n        for (int i = 0; i < s.length(); i++) if (\n            c[s.charAt(i) - 'a'] == 1\n        ) return i;\n        return -1;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.firstUniqChar(\"swiss\")!=1)throw new AssertionError();if(s.firstUniqChar(\"aabb\")!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "First Unpaired Letter: what invariant or exchange argument makes the solution correct?",
        "back": "Count all characters, then scan the original order for count one. The second pass preserves the required earliest position instead of relying on map iteration order."
      },
      {
        "type": "Edge case",
        "front": "First Unpaired Letter: what implementation trap should you check before submitting?",
        "back": "A character that is unique early in the scan may repeat later; finish counting before selecting."
      },
      {
        "type": "Complexity",
        "front": "First Unpaired Letter: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-017",
    "number": 17,
    "title": "Strict Majority Vote",
    "slug": "strict-majority-vote",
    "difficulty": "Easy",
    "tags": "Array, Voting",
    "context": "Given an array of length n, return the value that appears more than n/2 times. Such a value is guaranteed to exist. Use one pass and constant extra space.",
    "examples": "Input\n8 4 4 8 4 4 2\nOutput\n4\nFour of the seven ballots name candidate 4.",
    "solution": "Maintain a candidate and a balance. Equal values reinforce it; different values cancel a vote. Removing unlike pairs cannot eliminate a strict majority, so the final candidate is the answer.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The guarantee matters. Without it, count the candidate in a second pass before claiming a majority.",
    "followUp": "How would you adapt cancellation to elements occurring more than n/3 times?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int majorityElement(int[] nums) {\n        int candidate = 0,\n            count = 0;\n        for (int x : nums) {\n            if (count == 0) candidate = x;\n            count += x == candidate ? 1 : -1;\n        }\n        return candidate;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.majorityElement(new int[]{7,2,7,7,3})!=7)throw new AssertionError();if(s.majorityElement(new int[]{9})!=9)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Strict Majority Vote: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain a candidate and a balance. Equal values reinforce it; different values cancel a vote. Removing unlike pairs cannot eliminate a strict majority, so the final candidate is the answer."
      },
      {
        "type": "Edge case",
        "front": "Strict Majority Vote: what implementation trap should you check before submitting?",
        "back": "The guarantee matters. Without it, count the candidate in a second pass before claiming a majority."
      },
      {
        "type": "Complexity",
        "front": "Strict Majority Vote: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-018",
    "number": 18,
    "title": "Votes Above One Third",
    "slug": "votes-above-one-third",
    "difficulty": "Medium",
    "tags": "Array, Voting",
    "context": "Given an integer array of length n, find all distinct values that appear strictly more than n/3 times. Use constant extra space, excluding the result.",
    "examples": "Input\n8 6 8 2 6 6 8\nOutput\n8 6\nEach of 8 and 6 appears three times. Two occurrences would fall short.",
    "solution": "Track two candidate balances. Match existing candidates first, occupy an empty slot next, otherwise cancel one vote from both. Removing triples of distinct values preserves potential n/3 winners. Verify both survivors in a second pass.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) excluding output",
    "pitfall": "Candidate selection only produces possibilities. Verification is required, and duplicate candidates must not be counted twice.",
    "followUp": "Why can there be at most two values above the n/3 threshold?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<Integer> majorityElement(int[] nums) {\n        int a = 0,\n            b = 1,\n            ca = 0,\n            cb = 0;\n        for (int x : nums) {\n            if (x == a) ca++;\n            else if (x == b) cb++;\n            else if (ca == 0) {\n                a = x;\n                ca = 1;\n            } else if (cb == 0) {\n                b = x;\n                cb = 1;\n            } else {\n                ca--;\n                cb--;\n            }\n        }\n        ca = cb = 0;\n        for (int x : nums) {\n            if (x == a) ca++;\n            else if (x == b) cb++;\n        }\n        List<Integer> out = new ArrayList<>();\n        if (ca > nums.length / 3) out.add(a);\n        if (cb > nums.length / 3) out.add(b);\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();List<Integer>a=s.majorityElement(new int[]{4,4,2,2,4,2,9});if(a.size()!=2||!a.containsAll(Arrays.asList(4,2)))throw new AssertionError();if(!s.majorityElement(new int[]{1,2,3}).isEmpty())throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Votes Above One Third: what invariant or exchange argument makes the solution correct?",
        "back": "Track two candidate balances. Match existing candidates first, occupy an empty slot next, otherwise cancel one vote from both. Removing triples of distinct values preserves potential n/3 winners. Verify both survivors in a second pass."
      },
      {
        "type": "Edge case",
        "front": "Votes Above One Third: what implementation trap should you check before submitting?",
        "back": "Candidate selection only produces possibilities. Verification is required, and duplicate candidates must not be counted twice."
      },
      {
        "type": "Complexity",
        "front": "Votes Above One Third: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1) excluding output."
      }
    ]
  },
  {
    "id": "rc-019",
    "number": 19,
    "title": "Filter a Value in Place",
    "slug": "filter-a-value-in-place",
    "difficulty": "Easy",
    "tags": "Array, Two pointers",
    "context": "Given an array and a value to remove, move all other elements into the first k positions of the same array. Their order may change. Return k, the number of retained elements.",
    "examples": "Input\n8 -5 13 8 9 8\n8\nOutput\n3\nDiscarding all three copies of 8 leaves −5, 13 and 9.",
    "solution": "Use a write index for the next retained value. Scan each value once and copy only nonmatches. The prefix before write always contains exactly the retained elements seen so far.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The judge checks only the first k entries. Do not mistake the backing array length for the logical output length.",
    "followUp": "Can swapping with the last unprocessed element reduce writes when removals are rare?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int removeElement(int[] nums, int val) {\n        int w = 0;\n        for (int x : nums) if (x != val) nums[w++] = x;\n        return w;\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={5,2,5,3};if(s.removeElement(a,5)!=2||a[0]!=2||a[1]!=3)throw new AssertionError();if(s.removeElement(new int[]{5,5},5)!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Filter a Value in Place: what invariant or exchange argument makes the solution correct?",
        "back": "Use a write index for the next retained value. Scan each value once and copy only nonmatches. The prefix before write always contains exactly the retained elements seen so far."
      },
      {
        "type": "Edge case",
        "front": "Filter a Value in Place: what implementation trap should you check before submitting?",
        "back": "The judge checks only the first k entries. Do not mistake the backing array length for the logical output length."
      },
      {
        "type": "Complexity",
        "front": "Filter a Value in Place: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-020",
    "number": 20,
    "title": "Collapse Sorted Runs",
    "slug": "collapse-sorted-runs",
    "difficulty": "Easy",
    "tags": "Array, Two pointers",
    "context": "Given a sorted array, remove duplicates in place so that the first k entries contain the distinct values in ascending order. Return k.",
    "examples": "Input\n-6 -6 0 4 4 12\nOutput\n4\nThe compacted prefix is −6, 0, 4, 12.",
    "solution": "Keep a write pointer and append a scanned value only when it differs from the last written value. Sorted order makes all duplicates contiguous, so one comparison identifies each new group.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Compare against the retained prefix, and handle an empty prefix before reading write-1.",
    "followUp": "What changes when each distinct value may appear twice?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int removeDuplicates(int[] nums) {\n        int w = 0;\n        for (int x : nums) if (w == 0 || x != nums[w - 1]) nums[w++] = x;\n        return w;\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={1,1,4,4,6};if(s.removeDuplicates(a)!=3||a[2]!=6)throw new AssertionError();int[]b={2,2};if(s.removeDuplicates(b)!=1||b[0]!=2)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Collapse Sorted Runs: what invariant or exchange argument makes the solution correct?",
        "back": "Keep a write pointer and append a scanned value only when it differs from the last written value. Sorted order makes all duplicates contiguous, so one comparison identifies each new group."
      },
      {
        "type": "Edge case",
        "front": "Collapse Sorted Runs: what implementation trap should you check before submitting?",
        "back": "Compare against the retained prefix, and handle an empty prefix before reading write-1."
      },
      {
        "type": "Complexity",
        "front": "Collapse Sorted Runs: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-021",
    "number": 21,
    "title": "Limit Each Run to Two",
    "slug": "limit-each-run-to-two",
    "difficulty": "Medium",
    "tags": "Array, Two pointers",
    "context": "Given a sorted integer array, keep at most two copies of each value in place. Preserve sorted order and return the length of the resulting prefix.",
    "examples": "Input\n4 4 4 4 9 9 13\nOutput\n5\nKeep two fours, both nines and the single 13.",
    "solution": "Accept the first two values. Thereafter accept x only if it differs from output[write-2]. In sorted order, equality there means two copies of x are already retained.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The comparison uses write-2, not the original read index minus two, because discarded values change positions.",
    "followUp": "How would you generalize the allowed count from two to k?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int removeDuplicates(int[] nums) {\n        int w = 0;\n        for (int x : nums) if (w < 2 || x != nums[w - 2]) nums[w++] = x;\n        return w;\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={1,1,1,2,2,2};if(s.removeDuplicates(a)!=4||!Arrays.equals(Arrays.copyOf(a,4),new int[]{1,1,2,2}))throw new AssertionError();if(s.removeDuplicates(new int[]{8})!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Limit Each Run to Two: what invariant or exchange argument makes the solution correct?",
        "back": "Accept the first two values. Thereafter accept x only if it differs from output[write-2]. In sorted order, equality there means two copies of x are already retained."
      },
      {
        "type": "Edge case",
        "front": "Limit Each Run to Two: what implementation trap should you check before submitting?",
        "back": "The comparison uses write-2, not the original read index minus two, because discarded values change positions."
      },
      {
        "type": "Complexity",
        "front": "Limit Each Run to Two: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-022",
    "number": 22,
    "title": "Shift Zeros to the Tail",
    "slug": "shift-zeros-to-the-tail",
    "difficulty": "Easy",
    "tags": "Array, Two pointers",
    "context": "Given an integer array, move all zeros to the end in place. Preserve the original relative order of the nonzero elements.",
    "examples": "Input\n0 7 -2 0 3 0\nOutput\n7 -2 3 0 0 0\nThe three live entries stay in the sequence 7, −2, 3.",
    "solution": "Compact nonzero values into the prefix using a write index, then fill the remaining suffix with zeros. Stable scanning preserves the relative order of retained values.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Swapping every zero with the final element can change nonzero order, violating the requirement.",
    "followUp": "How could you reduce redundant writes on an array with no zeros?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void moveZeroes(int[] nums) {\n        int w = 0;\n        for (int x : nums) if (x != 0) nums[w++] = x;\n        while (w < nums.length) nums[w++] = 0;\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={0,4,0,2};s.moveZeroes(a);if(!Arrays.equals(a,new int[]{4,2,0,0}))throw new AssertionError();int[]b={0};s.moveZeroes(b);if(b[0]!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shift Zeros to the Tail: what invariant or exchange argument makes the solution correct?",
        "back": "Compact nonzero values into the prefix using a write index, then fill the remaining suffix with zeros. Stable scanning preserves the relative order of retained values."
      },
      {
        "type": "Edge case",
        "front": "Shift Zeros to the Tail: what implementation trap should you check before submitting?",
        "back": "Swapping every zero with the final element can change nonzero order, violating the requirement."
      },
      {
        "type": "Complexity",
        "front": "Shift Zeros to the Tail: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-023",
    "number": 23,
    "title": "Combine Sorted Buffers",
    "slug": "combine-sorted-buffers",
    "difficulty": "Easy",
    "tags": "Array, Two pointers",
    "context": "Given two sorted arrays, merge them into the first array in nondecreasing order. Only its first m entries contain data. Its final n slots are reserved for the n values from the second array.",
    "examples": "Input\n-5 0 8 0 0\n3\n-2 9\n2\nOutput\n-5 -2 0 8 9\nOnly the first zero belongs to the original log. Insert −2 before it and 9 after 8.",
    "solution": "Fill nums1 from the back, choosing the larger remaining tail each time. Writing at the highest free index cannot overwrite an unread value in nums1.",
    "timeComplexity": "O(m+n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Forward writes overwrite valid nums1 values. Zero capacity placeholders are not part of the initial sorted data.",
    "followUp": "Why can the loop stop once nums2 is exhausted?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1,\n            j = n - 1,\n            w = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[w--] = nums1[i--];\n            else nums1[w--] = nums2[j--];\n        }\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={2,6,0,0};s.merge(a,2,new int[]{1,5},2);if(!Arrays.equals(a,new int[]{1,2,5,6}))throw new AssertionError();int[]b={0};s.merge(b,0,new int[]{7},1);if(b[0]!=7)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Combine Sorted Buffers: what invariant or exchange argument makes the solution correct?",
        "back": "Fill nums1 from the back, choosing the larger remaining tail each time. Writing at the highest free index cannot overwrite an unread value in nums1."
      },
      {
        "type": "Edge case",
        "front": "Combine Sorted Buffers: what implementation trap should you check before submitting?",
        "back": "Forward writes overwrite valid nums1 values. Zero capacity placeholders are not part of the initial sorted data."
      },
      {
        "type": "Complexity",
        "front": "Combine Sorted Buffers: state the time and extra-space costs of this implementation.",
        "back": "Time: O(m+n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-024",
    "number": 24,
    "title": "Circular Array Shift",
    "slug": "circular-array-shift",
    "difficulty": "Medium",
    "tags": "Array, Reversal",
    "context": "Given an array and a nonnegative integer k, rotate the array k positions to the right in place. Elements that pass the end wrap to the beginning.",
    "examples": "Input\n7 -2 9 8 1\n7\nOutput\n8 1 7 -2 9\nFive shifts restore the row. The last two bring 8 and 1 to the front.",
    "solution": "Reduce k modulo n. Reverse the entire array, then reverse its first k values and remaining values separately. The first reversal exchanges the two blocks; the next two restore each block order.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Normalize k before indexing. With k=0, reversing the entire array twice restores the original.",
    "followUp": "Can you derive the destination index of each element and use cycle replacement?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void rotate(int[] nums, int k) {\n        k %= nums.length;\n        reverse(nums, 0, nums.length - 1);\n        reverse(nums, 0, k - 1);\n        reverse(nums, k, nums.length - 1);\n    }\n\n    private void reverse(int[] a, int l, int r) {\n        while (l < r) {\n            int t = a[l];\n            a[l++] = a[r];\n            a[r--] = t;\n        }\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={1,2,3,4,5};s.rotate(a,2);if(!Arrays.equals(a,new int[]{4,5,1,2,3}))throw new AssertionError();int[]b={1,2};s.rotate(b,4);if(!Arrays.equals(b,new int[]{1,2}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Circular Array Shift: what invariant or exchange argument makes the solution correct?",
        "back": "Reduce k modulo n. Reverse the entire array, then reverse its first k values and remaining values separately. The first reversal exchanges the two blocks; the next two restore each block order."
      },
      {
        "type": "Edge case",
        "front": "Circular Array Shift: what implementation trap should you check before submitting?",
        "back": "Normalize k before indexing. With k=0, reversing the entire array twice restores the original."
      },
      {
        "type": "Complexity",
        "front": "Circular Array Shift: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-025",
    "number": 25,
    "title": "Three-Way Color Partition",
    "slug": "three-way-color-partition",
    "difficulty": "Medium",
    "tags": "Array, Three-way partition",
    "context": "Given an array containing only 0, 1 and 2, rearrange it in place so all zeros come first, followed by all ones and then all twos. Do not call a sorting routine.",
    "examples": "Input\n1 0 2 1 0 1\nOutput\n0 0 1 1 1 2\nThere are two zeros, three ones and one two.",
    "solution": "Maintain regions: before low are zeros, low through mid-1 are ones, after high are twos, and mid through high is unknown. Move 0 left, 2 right, and advance over 1 until the unknown region is empty.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "After swapping a 2 with high, do not advance mid: the incoming value has not been classified.",
    "followUp": "How do the four regions prove termination and correctness?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void sortColors(int[] nums) {\n        int lo = 0,\n            mid = 0,\n            hi = nums.length - 1;\n        while (mid <= hi) {\n            if (nums[mid] == 0) {\n                int t = nums[lo];\n                nums[lo++] = nums[mid];\n                nums[mid++] = t;\n            } else if (nums[mid] == 2) {\n                int t = nums[hi];\n                nums[hi--] = nums[mid];\n                nums[mid] = t;\n            } else mid++;\n        }\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={2,0,1,2,0};s.sortColors(a);if(!Arrays.equals(a,new int[]{0,0,1,2,2}))throw new AssertionError();int[]b={2,2,0};s.sortColors(b);if(!Arrays.equals(b,new int[]{0,2,2}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Three-Way Color Partition: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain regions: before low are zeros, low through mid-1 are ones, after high are twos, and mid through high is unknown. Move 0 left, 2 right, and advance over 1 until the unknown region is empty."
      },
      {
        "type": "Edge case",
        "front": "Three-Way Color Partition: what implementation trap should you check before submitting?",
        "back": "After swapping a 2 with high, do not advance mid: the incoming value has not been classified."
      },
      {
        "type": "Complexity",
        "front": "Three-Way Color Partition: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-026",
    "number": 26,
    "title": "Next Lexicographic Ordering",
    "slug": "next-lexicographic-ordering",
    "difficulty": "Medium",
    "tags": "Array, Two pointers",
    "context": "Given an array of integers, rearrange it in place into the next larger lexicographic ordering of the same values. If it is already the largest ordering, return to the smallest.",
    "examples": "Input\n2 8 6 6\nOutput\n6 2 6 8\nThe suffix 8, 6, 6 is already maximal. Promote a 6 and minimize the rest.",
    "solution": "Find the rightmost ascent: its suffix is nonincreasing and cannot improve without changing the pivot. Swap the pivot with the smallest larger suffix value, found from the right, then reverse the suffix into its smallest order.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Use strict greater-than for the successor. If there is no pivot, reverse the entire array.",
    "followUp": "Why does reversing the suffix suffice instead of sorting it?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void nextPermutation(int[] nums) {\n        int i = nums.length - 2;\n        while (i >= 0 && nums[i] >= nums[i + 1]) i--;\n        if (i >= 0) {\n            int j = nums.length - 1;\n            while (nums[j] <= nums[i]) j--;\n            swap(nums, i, j);\n        }\n        int l = i + 1,\n            r = nums.length - 1;\n        while (l < r) swap(nums, l++, r--);\n    }\n\n    private void swap(int[] a, int i, int j) {\n        int t = a[i];\n        a[i] = a[j];\n        a[j] = t;\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[]a={1,4,3,2};s.nextPermutation(a);if(!Arrays.equals(a,new int[]{2,1,3,4}))throw new AssertionError();int[]b={3,2,1};s.nextPermutation(b);if(!Arrays.equals(b,new int[]{1,2,3}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Next Lexicographic Ordering: what invariant or exchange argument makes the solution correct?",
        "back": "Find the rightmost ascent: its suffix is nonincreasing and cannot improve without changing the pivot. Swap the pivot with the smallest larger suffix value, found from the right, then reverse the suffix into its smallest order."
      },
      {
        "type": "Edge case",
        "front": "Next Lexicographic Ordering: what implementation trap should you check before submitting?",
        "back": "Use strict greater-than for the successor. If there is no pivot, reverse the entire array."
      },
      {
        "type": "Complexity",
        "front": "Next Lexicographic Ordering: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-027",
    "number": 27,
    "title": "Mirror Check with Normalization",
    "slug": "mirror-check-with-normalization",
    "difficulty": "Easy",
    "tags": "String, Two pointers",
    "context": "Given a string, ignore every character except ASCII letters and digits and ignore letter case. Return true if the remaining sequence reads the same forward and backward.",
    "examples": "Input\nStep on no pets!\nOutput\ntrue\nRemoving spaces and the exclamation mark gives steponnopets, which reads identically in reverse.",
    "solution": "Move pointers inward, skipping punctuation independently. Compare normalized endpoint characters; any mismatch disproves the palindrome. All previously consumed pairs match.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Skip punctuation before comparing, and recheck pointer bounds when only punctuation remains.",
    "followUp": "How would Unicode normalization affect the definition of a matching character?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isPalindrome(String s) {\n        int l = 0,\n            r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (\n                Character.toLowerCase(s.charAt(l++)) !=\n                Character.toLowerCase(s.charAt(r--))\n            ) return false;\n        }\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.isPalindrome(\"No lemon, no melon!\"))throw new AssertionError();if(s.isPalindrome(\"race a car\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Mirror Check with Normalization: what invariant or exchange argument makes the solution correct?",
        "back": "Move pointers inward, skipping punctuation independently. Compare normalized endpoint characters; any mismatch disproves the palindrome. All previously consumed pairs match."
      },
      {
        "type": "Edge case",
        "front": "Mirror Check with Normalization: what implementation trap should you check before submitting?",
        "back": "Skip punctuation before comparing, and recheck pointer bounds when only punctuation remains."
      },
      {
        "type": "Complexity",
        "front": "Mirror Check with Normalization: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-028",
    "number": 28,
    "title": "Mirror Check with One Deletion",
    "slug": "mirror-check-with-one-deletion",
    "difficulty": "Easy",
    "tags": "String, Two pointers",
    "context": "Given a string, determine whether deleting at most one character can make it a palindrome. You may leave the string unchanged if it already reads the same in both directions.",
    "examples": "Input\nrotatorx\nOutput\ntrue\nDropping the last x leaves rotator.",
    "solution": "Match inward until the first mismatch. Any successful single deletion must remove one of these two endpoints; test both remaining ranges as ordinary palindromes.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Try both deletions at the first mismatch. Greedily choosing only one side can reject a valid answer.",
    "followUp": "Why are deletions strictly inside the mismatching endpoints unable to repair that mismatch?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean validPalindrome(String s) {\n        int l = 0,\n            r = s.length() - 1;\n        while (l < r) {\n            if (s.charAt(l) != s.charAt(r)) return (\n                pal(s, l + 1, r) || pal(s, l, r - 1)\n            );\n            l++;\n            r--;\n        }\n        return true;\n    }\n\n    private boolean pal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.validPalindrome(\"radkar\"))throw new AssertionError();if(s.validPalindrome(\"abc\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Mirror Check with One Deletion: what invariant or exchange argument makes the solution correct?",
        "back": "Match inward until the first mismatch. Any successful single deletion must remove one of these two endpoints; test both remaining ranges as ordinary palindromes."
      },
      {
        "type": "Edge case",
        "front": "Mirror Check with One Deletion: what implementation trap should you check before submitting?",
        "back": "Try both deletions at the first mismatch. Greedily choosing only one side can reject a valid answer."
      },
      {
        "type": "Complexity",
        "front": "Mirror Check with One Deletion: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-029",
    "number": 29,
    "title": "Target Pair in Sorted Data",
    "slug": "target-pair-in-sorted-data",
    "difficulty": "Medium",
    "tags": "Array, Two pointers",
    "context": "Given a sorted integer array and a target, find the two different positions whose values add to the target. Return the one-based positions in increasing order. Exactly one pair exists. Use constant extra space.",
    "examples": "Input\n-7 2 9 22\n15\nOutput\n1 4\nRow 1 contributes −7 and row 4 contributes 22.",
    "solution": "Compare the sum of the smallest and largest remaining values. If too small, the left value cannot pair with any remaining value, so discard it. If too large, discard the right value analogously.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Return one-based indices. Equal values can be used when they occupy different positions.",
    "followUp": "Which assumption allows eliminating an entire endpoint after one sum comparison?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] twoSum(int[] numbers, int target) {\n        int l = 0,\n            r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[] { l + 1, r + 1 };\n            if (sum < target) l++;\n            else r--;\n        }\n        throw new IllegalArgumentException();\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.equals(s.twoSum(new int[]{1,4,6,8},10),new int[]{2,3}))throw new AssertionError();if(!Arrays.equals(s.twoSum(new int[]{3,3},6),new int[]{1,2}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Target Pair in Sorted Data: what invariant or exchange argument makes the solution correct?",
        "back": "Compare the sum of the smallest and largest remaining values. If too small, the left value cannot pair with any remaining value, so discard it. If too large, discard the right value analogously."
      },
      {
        "type": "Edge case",
        "front": "Target Pair in Sorted Data: what implementation trap should you check before submitting?",
        "back": "Return one-based indices. Equal values can be used when they occupy different positions."
      },
      {
        "type": "Complexity",
        "front": "Target Pair in Sorted Data: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-030",
    "number": 30,
    "title": "Zero-Sum Triples",
    "slug": "zero-sum-triples",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Two pointers",
    "context": "Given an integer array, find every unique triple of values whose sum is zero. Each triple must use three distinct indices. Different choices of indices yielding the same values count only once.",
    "examples": "Input\n-8 -5 1 4 4 7\nOutput\n-8 1 7\n-8 4 4\n-5 1 4\nThe two fours can balance −8 together. Either four also works with −5 and 1.",
    "solution": "Sort, fix each distinct first value, and solve a two-pointer pair sum in the suffix. Monotonic sums justify pointer moves. Skip equal fixed values and equal endpoint values after a match to emit each value triple once.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(log n) sorting stack, excluding output",
    "pitfall": "Deduplicate values, not indices. Two equal numbers at distinct indices may belong to a valid triple.",
    "followUp": "How does fixing one value reduce 3Sum to the sorted two-sum problem?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1,\n                r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum < 0) l++;\n                else if (sum > 0) r--;\n                else {\n                    out.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    int a = nums[l],\n                        b = nums[r];\n                    while (l < r && nums[l] == a) l++;\n                    while (l < r && nums[r] == b) r--;\n                }\n            }\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.threeSum(new int[]{-2,0,1,1,2}).equals(Arrays.asList(Arrays.asList(-2,0,2),Arrays.asList(-2,1,1))))throw new AssertionError();if(s.threeSum(new int[]{0,0,0,0}).size()!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Zero-Sum Triples: what invariant or exchange argument makes the solution correct?",
        "back": "Sort, fix each distinct first value, and solve a two-pointer pair sum in the suffix. Monotonic sums justify pointer moves. Skip equal fixed values and equal endpoint values after a match to emit each value triple once."
      },
      {
        "type": "Edge case",
        "front": "Zero-Sum Triples: what implementation trap should you check before submitting?",
        "back": "Deduplicate values, not indices. Two equal numbers at distinct indices may belong to a valid triple."
      },
      {
        "type": "Complexity",
        "front": "Zero-Sum Triples: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n²). Extra space: O(log n) sorting stack, excluding output."
      }
    ]
  },
  {
    "id": "rc-031",
    "number": 31,
    "title": "Nearest Triple Total",
    "slug": "nearest-triple-total",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Two pointers",
    "context": "Given an integer array and a target, choose three distinct indices whose values have the closest possible sum to the target. Return the sum. The best sum is unique.",
    "examples": "Input\n-6 4 8 15\n14\nOutput\n13\nTaking −6, 4 and 15 misses by one. The other totals are 6, 17 and 27.",
    "solution": "Sort and fix the first index. Move two suffix pointers according to whether the sum is below or above target, recording the smallest absolute difference. Discarded endpoint pairs cannot improve in the direction needed.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(log n) sorting stack",
    "pitfall": "Return the sum, not the distance. Initialize best from an actual triple.",
    "followUp": "How would you define a deterministic tie rule if uniqueness were removed?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int threeSumClosest(int[] nums, int target) {\n        Arrays.sort(nums);\n        int best = nums[0] + nums[1] + nums[2];\n        for (int i = 0; i < nums.length - 2; i++) {\n            int l = i + 1,\n                r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (Math.abs(sum - target) < Math.abs(best - target)) best =\n                    sum;\n                if (sum == target) return sum;\n                if (sum < target) l++;\n                else r--;\n            }\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.threeSumClosest(new int[]{1,3,6,9},12)!=13)throw new AssertionError();if(s.threeSumClosest(new int[]{0,0,0},1)!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Nearest Triple Total: what invariant or exchange argument makes the solution correct?",
        "back": "Sort and fix the first index. Move two suffix pointers according to whether the sum is below or above target, recording the smallest absolute difference. Discarded endpoint pairs cannot improve in the direction needed."
      },
      {
        "type": "Edge case",
        "front": "Nearest Triple Total: what implementation trap should you check before submitting?",
        "back": "Return the sum, not the distance. Initialize best from an actual triple."
      },
      {
        "type": "Complexity",
        "front": "Nearest Triple Total: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n²). Extra space: O(log n) sorting stack."
      }
    ]
  },
  {
    "id": "rc-032",
    "number": 32,
    "title": "Four-Value Target",
    "slug": "four-value-target",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Two pointers",
    "context": "Given an integer array and a target, find every distinct group of four values that sum to the target. Use four different indices. Equal values may be used when they occur at separate positions.",
    "examples": "Input\n-8 2 5 6 11\n5\nOutput\n-8 2 5 6\nThe four smallest entries total 5. Replacing any of them with 11 overshoots.",
    "solution": "Sort, fix two distinct indices, then use inward pointers on the suffix. Skip repeated values at each fixed level and after each match. Use long for the sum so comparisons preserve their meaning.",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(log n) sorting stack, excluding output",
    "pitfall": "Cast before adding: casting an already overflowed int sum does not recover the correct result.",
    "followUp": "How can minimum and maximum possible sums prune the fixed-index loops?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> fourSum(int[] nums, int target) {\n        Arrays.sort(nums);\n        List<List<Integer>> out = new ArrayList<>();\n        for (int i = 0; i < nums.length - 3; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            for (int j = i + 1; j < nums.length - 2; j++) {\n                if (j > i + 1 && nums[j] == nums[j - 1]) continue;\n                int l = j + 1,\n                    r = nums.length - 1;\n                while (l < r) {\n                    long sum = (long) nums[i] + nums[j] + nums[l] + nums[r];\n                    if (sum < target) l++;\n                    else if (sum > target) r--;\n                    else {\n                        out.add(\n                            Arrays.asList(nums[i], nums[j], nums[l], nums[r])\n                        );\n                        int a = nums[l],\n                            b = nums[r];\n                        while (l < r && nums[l] == a) l++;\n                        while (l < r && nums[r] == b) r--;\n                    }\n                }\n            }\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.fourSum(new int[]{-2,-1,0,1,2},0).equals(Arrays.asList(Arrays.asList(-2,-1,1,2))))throw new AssertionError();if(!s.fourSum(new int[]{1000000000,1000000000,1000000000,1000000000},-294967296).isEmpty())throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Four-Value Target: what invariant or exchange argument makes the solution correct?",
        "back": "Sort, fix two distinct indices, then use inward pointers on the suffix. Skip repeated values at each fixed level and after each match. Use long for the sum so comparisons preserve their meaning."
      },
      {
        "type": "Edge case",
        "front": "Four-Value Target: what implementation trap should you check before submitting?",
        "back": "Cast before adding: casting an already overflowed int sum does not recover the correct result."
      },
      {
        "type": "Complexity",
        "front": "Four-Value Target: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n³). Extra space: O(log n) sorting stack, excluding output."
      }
    ]
  },
  {
    "id": "rc-033",
    "number": 33,
    "title": "Widest Reservoir by Capacity",
    "slug": "widest-reservoir-by-capacity",
    "difficulty": "Medium",
    "tags": "Array, Two pointers",
    "context": "Given an array of vertical wall heights, choose indices i < j that maximize the area between the walls. The area is (j − i) × min(height[i], height[j]). Return the maximum area.",
    "examples": "Input\n5 8 2 7 3\nOutput\n15\nPositions 0 and 3 span three units at depth 5, beating the taller pair at positions 1 and 3.",
    "solution": "Start at the outermost pair and record its area. Move the shorter line inward: retaining that line while reducing width cannot improve this pair. This safely removes every inferior pair containing that endpoint.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The container is limited by the shorter wall, not the sum of heights. This is not the trapped-water problem.",
    "followUp": "Why is moving the taller endpoint alone not a safe elimination?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxArea(int[] height) {\n        int l = 0,\n            r = height.length - 1,\n            best = 0;\n        while (l < r) {\n            best = Math.max(best, (r - l) * Math.min(height[l], height[r]));\n            if (height[l] <= height[r]) l++;\n            else r--;\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.maxArea(new int[]{3,1,4,2})!=6)throw new AssertionError();if(s.maxArea(new int[]{1,1})!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Widest Reservoir by Capacity: what invariant or exchange argument makes the solution correct?",
        "back": "Start at the outermost pair and record its area. Move the shorter line inward: retaining that line while reducing width cannot improve this pair. This safely removes every inferior pair containing that endpoint."
      },
      {
        "type": "Edge case",
        "front": "Widest Reservoir by Capacity: what implementation trap should you check before submitting?",
        "back": "The container is limited by the shorter wall, not the sum of heights. This is not the trapped-water problem."
      },
      {
        "type": "Complexity",
        "front": "Widest Reservoir by Capacity: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-034",
    "number": 34,
    "title": "Water Above a Skyline",
    "slug": "water-above-a-skyline",
    "difficulty": "Hard",
    "tags": "Array, Two pointers",
    "context": "Given the nonnegative heights of adjacent columns of width one, calculate the total units of rainwater trapped between columns after water drains from both ends.",
    "examples": "Input\n6 1 4 2 5\nOutput\n8\nThe rim on the right caps the level at 5. The interior gaps hold 4, 1 and 3 units.",
    "solution": "Track left and right maxima while moving the side with the smaller current height. That side has a sufficient opposite boundary, so its water depth is determined by its running maximum. Each position is finalized once.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Add boundaryMaximum-height only after updating the boundary maximum, preventing negative water.",
    "followUp": "How does a prefix/suffix-max solution explain the two-pointer optimization?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int trap(int[] height) {\n        int l = 0,\n            r = height.length - 1,\n            lm = 0,\n            rm = 0,\n            water = 0;\n        while (l <= r) {\n            if (height[l] <= height[r]) {\n                lm = Math.max(lm, height[l]);\n                water += lm - height[l++];\n            } else {\n                rm = Math.max(rm, height[r]);\n                water += rm - height[r--];\n            }\n        }\n        return water;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.trap(new int[]{3,0,2,0,4})!=7)throw new AssertionError();if(s.trap(new int[]{1,2,3})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Water Above a Skyline: what invariant or exchange argument makes the solution correct?",
        "back": "Track left and right maxima while moving the side with the smaller current height. That side has a sufficient opposite boundary, so its water depth is determined by its running maximum. Each position is finalized once."
      },
      {
        "type": "Edge case",
        "front": "Water Above a Skyline: what implementation trap should you check before submitting?",
        "back": "Add boundaryMaximum-height only after updating the boundary maximum, preventing negative water."
      },
      {
        "type": "Complexity",
        "front": "Water Above a Skyline: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-035",
    "number": 35,
    "title": "Sorted Square Values",
    "slug": "sorted-square-values",
    "difficulty": "Easy",
    "tags": "Array, Two pointers",
    "context": "Given a sorted array of integers, return the squares of all elements in nondecreasing order. The input can contain negative numbers. Use linear time.",
    "examples": "Input\n-8 -1 2 6 7\nOutput\n1 4 36 49 64\nThe position closest to zero is −1. The farthest is −8.",
    "solution": "The largest remaining absolute value lies at an endpoint. Compare endpoint squares and fill the output from right to left, removing the larger endpoint each time.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n) output; O(1) auxiliary",
    "pitfall": "Squaring preserves order among nonnegatives but reverses order among negatives.",
    "followUp": "Could you merge squares from the negative and nonnegative portions instead?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] sortedSquares(int[] nums) {\n        int[] out = new int[nums.length];\n        int l = 0,\n            r = nums.length - 1;\n        for (int w = r; w >= 0; w--) {\n            int a = nums[l] * nums[l],\n                b = nums[r] * nums[r];\n            if (a > b) {\n                out[w] = a;\n                l++;\n            } else {\n                out[w] = b;\n                r--;\n            }\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.equals(s.sortedSquares(new int[]{-5,-1,2,4}),new int[]{1,4,16,25}))throw new AssertionError();if(!Arrays.equals(s.sortedSquares(new int[]{-3,-2}),new int[]{4,9}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Sorted Square Values: what invariant or exchange argument makes the solution correct?",
        "back": "The largest remaining absolute value lies at an endpoint. Compare endpoint squares and fill the output from right to left, removing the larger endpoint each time."
      },
      {
        "type": "Edge case",
        "front": "Sorted Square Values: what implementation trap should you check before submitting?",
        "back": "Squaring preserves order among nonnegatives but reverses order among negatives."
      },
      {
        "type": "Complexity",
        "front": "Sorted Square Values: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(n) output; O(1) auxiliary."
      }
    ]
  },
  {
    "id": "rc-036",
    "number": 36,
    "title": "Reverse a Character Buffer",
    "slug": "reverse-a-character-buffer",
    "difficulty": "Easy",
    "tags": "String, Two pointers",
    "context": "Given a character array, reverse its elements in place using constant extra space. Spaces are characters too.",
    "examples": "Input\n9@xoB\nOutput\nBox@9\nThe last three characters become Box when read from the right.",
    "solution": "Swap symmetric endpoints and move inward. After each swap, both endpoint characters are in their final positions; the unprocessed interval strictly shrinks.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Stop when left meets right so the middle character of an odd-length input stays in place.",
    "followUp": "How would reversing words differ from reversing individual characters?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void reverseString(char[] s) {\n        int l = 0,\n            r = s.length - 1;\n        while (l < r) {\n            char t = s[l];\n            s[l++] = s[r];\n            s[r--] = t;\n        }\n    }\n}\n",
    "testCode": "Solution s=new Solution();char[]a=\"code\".toCharArray();s.reverseString(a);if(!new String(a).equals(\"edoc\"))throw new AssertionError();char[]b={'x'};s.reverseString(b);if(b[0]!='x')throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Reverse a Character Buffer: what invariant or exchange argument makes the solution correct?",
        "back": "Swap symmetric endpoints and move inward. After each swap, both endpoint characters are in their final positions; the unprocessed interval strictly shrinks."
      },
      {
        "type": "Edge case",
        "front": "Reverse a Character Buffer: what implementation trap should you check before submitting?",
        "back": "Stop when left meets right so the middle character of an odd-length input stays in place."
      },
      {
        "type": "Complexity",
        "front": "Reverse a Character Buffer: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-037",
    "number": 37,
    "title": "Swap Vowels from the Ends",
    "slug": "swap-vowels-from-the-ends",
    "difficulty": "Easy",
    "tags": "String, Two pointers",
    "context": "Given a string, reverse only the vowels while keeping every other character in its original position. Both uppercase and lowercase a, e, i, o and u are vowels. Preserve the case of each moving character.",
    "examples": "Input\nOrbit AU\nOutput\nUrbAt iO\nThe occupied vowel slots receive U, A, i and O in that order.",
    "solution": "Scan inward to the next vowel at each end, then swap those two vowels. Nonvowel positions never move; each vowel pair reaches its final reversed position.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n) mutable character copy",
    "pitfall": "Uppercase vowels must be recognized. Do not lowercase the output itself.",
    "followUp": "Can you reverse only a caller-supplied set of characters with the same structure?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public String reverseVowels(String s) {\n        char[] a = s.toCharArray();\n        int l = 0,\n            r = a.length - 1;\n        while (l < r) {\n            while (l < r && !vowel(a[l])) l++;\n            while (l < r && !vowel(a[r])) r--;\n            char t = a[l];\n            a[l++] = a[r];\n            a[r--] = t;\n        }\n        return new String(a);\n    }\n\n    private boolean vowel(char c) {\n        return \"aeiouAEIOU\".indexOf(c) >= 0;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.reverseVowels(\"coding\").equals(\"cidong\"))throw new AssertionError();if(!s.reverseVowels(\"aE\").equals(\"Ea\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Swap Vowels from the Ends: what invariant or exchange argument makes the solution correct?",
        "back": "Scan inward to the next vowel at each end, then swap those two vowels. Nonvowel positions never move; each vowel pair reaches its final reversed position."
      },
      {
        "type": "Edge case",
        "front": "Swap Vowels from the Ends: what implementation trap should you check before submitting?",
        "back": "Uppercase vowels must be recognized. Do not lowercase the output itself."
      },
      {
        "type": "Complexity",
        "front": "Swap Vowels from the Ends: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(n) mutable character copy."
      }
    ]
  },
  {
    "id": "rc-038",
    "number": 38,
    "title": "Pack Character Runs",
    "slug": "pack-character-runs",
    "difficulty": "Medium",
    "tags": "String, Two pointers",
    "context": "Encode each maximal run directly in the character array. Write its symbol once, followed by the decimal count only for runs longer than one. Report the number of occupied slots.",
    "examples": "Input\nzzzzRRx99\nOutput\n7\nThe prefix z4R2x92 uses seven slots.",
    "solution": "Read one maximal run at a time and write its character and count to the front. Encoded runs never exceed their original lengths, so writing cannot overtake unread input.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1), bounded count digits",
    "pitfall": "Counts of ten or more occupy multiple characters. Return the written length, not a new string.",
    "followUp": "Why is it safe to compress in the same array while scanning forward?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int compress(char[] chars) {\n        int r = 0,\n            w = 0;\n        while (r < chars.length) {\n            int start = r;\n            char c = chars[r];\n            while (r < chars.length && chars[r] == c) r++;\n            chars[w++] = c;\n            int count = r - start;\n            if (count > 1) for (char d : Integer.toString(count).toCharArray())\n                chars[w++] = d;\n        }\n        return w;\n    }\n}\n",
    "testCode": "Solution s=new Solution();char[]a=\"aaabbc\".toCharArray();int n=s.compress(a);if(n!=5||!new String(a,0,n).equals(\"a3b2c\"))throw new AssertionError();char[]b=\"xxxxxxxxxxxx\".toCharArray();if(s.compress(b)!=3||!new String(b,0,3).equals(\"x12\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Pack Character Runs: what invariant or exchange argument makes the solution correct?",
        "back": "Read one maximal run at a time and write its character and count to the front. Encoded runs never exceed their original lengths, so writing cannot overtake unread input."
      },
      {
        "type": "Edge case",
        "front": "Pack Character Runs: what implementation trap should you check before submitting?",
        "back": "Counts of ten or more occupy multiple characters. Return the written length, not a new string."
      },
      {
        "type": "Complexity",
        "front": "Pack Character Runs: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1), bounded count digits."
      }
    ]
  },
  {
    "id": "rc-039",
    "number": 39,
    "title": "Longest Unique Window",
    "slug": "longest-unique-window",
    "difficulty": "Medium",
    "tags": "String, Sliding window",
    "context": "Given a string, find the length of the longest contiguous substring that contains no repeated character. Spaces count as characters.",
    "examples": "Input\npqqrstqp\nOutput\n5\nThe final five letters rstqp are distinct. Extending left repeats q.",
    "solution": "Track the last index of each character and a left boundary. On seeing a repeated character, move left past its previous occurrence only if that occurrence is inside the window. The current window remains duplicate-free.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(alphabet size)",
    "pitfall": "Never move left backward when a repeated character lies before the window; use max(left,last+1).",
    "followUp": "Why does the input abba expose a backward-left-pointer bug?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int lengthOfLongestSubstring(String s) {\n        Map<Character, Integer> last = new HashMap<>();\n        int l = 0,\n            best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            l = Math.max(l, last.getOrDefault(c, -1) + 1);\n            last.put(c, r);\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.lengthOfLongestSubstring(\"abcaef\")!=5)throw new AssertionError();if(s.lengthOfLongestSubstring(\"abba\")!=2)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Unique Window: what invariant or exchange argument makes the solution correct?",
        "back": "Track the last index of each character and a left boundary. On seeing a repeated character, move left past its previous occurrence only if that occurrence is inside the window. The current window remains duplicate-free."
      },
      {
        "type": "Edge case",
        "front": "Longest Unique Window: what implementation trap should you check before submitting?",
        "back": "Never move left backward when a repeated character lies before the window; use max(left,last+1)."
      },
      {
        "type": "Complexity",
        "front": "Longest Unique Window: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(alphabet size)."
      }
    ]
  },
  {
    "id": "rc-040",
    "number": 40,
    "title": "Shortest Covering Window",
    "slug": "shortest-covering-window",
    "difficulty": "Hard",
    "tags": "String, Sliding window",
    "context": "Given a source string and a target string, find the shortest contiguous substring of the source containing every target character at least as many times as it occurs in the target. Order does not matter. The shortest answer is unique when it exists.",
    "examples": "Input\nKXBMKRB\nBKK\nOutput\nKXBMK\nBoth copies of K are essential. The strip between them already contains a B.",
    "solution": "Maintain deficit counts and the total number of target occurrences still missing. Expand until missing is zero, then shrink while valid and record shorter windows. Removing a required occurrence makes the window invalid and triggers expansion again.",
    "timeComplexity": "O(source length + target length)",
    "spaceComplexity": "O(1), ASCII counters",
    "pitfall": "Repeated target letters are separate requirements. A set of required characters is insufficient.",
    "followUp": "Why does each left endpoint move at most once despite the nested loop?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(),\n            l = 0,\n            start = 0,\n            best = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;\n            while (missing == 0) {\n                if (r - l + 1 < best) {\n                    best = r - l + 1;\n                    start = l;\n                }\n                if (++need[s.charAt(l++)] > 0) missing++;\n            }\n        }\n        return best == Integer.MAX_VALUE\n            ? \"\"\n            : s.substring(start, start + best);\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.minWindow(\"cabefab\",\"aab\").equals(\"abefa\"))throw new AssertionError();if(!s.minWindow(\"a\",\"aa\").equals(\"\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest Covering Window: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain deficit counts and the total number of target occurrences still missing. Expand until missing is zero, then shrink while valid and record shorter windows. Removing a required occurrence makes the window invalid and triggers expansion again."
      },
      {
        "type": "Edge case",
        "front": "Shortest Covering Window: what implementation trap should you check before submitting?",
        "back": "Repeated target letters are separate requirements. A set of required characters is insufficient."
      },
      {
        "type": "Complexity",
        "front": "Shortest Covering Window: state the time and extra-space costs of this implementation.",
        "back": "Time: O(source length + target length). Extra space: O(1), ASCII counters."
      }
    ]
  },
  {
    "id": "rc-041",
    "number": 41,
    "title": "Uniform Window with Replacements",
    "slug": "uniform-window-with-replacements",
    "difficulty": "Medium",
    "tags": "String, Sliding window",
    "context": "Given a string and an integer k, you can replace at most k characters. Find the greatest possible length of a contiguous substring consisting of one repeated character after those changes.",
    "examples": "Input\nQQRQQST\n1\nOutput\n5\nRepainting R gives five Qs. A length of six would require two edits.",
    "solution": "Keep a window and its letter counts. It is feasible exactly when window length minus its largest letter count is at most k. Recompute that largest count over the fixed 26-letter alphabet while shrinking to preserve an exactly valid window.",
    "timeComplexity": "O(26n), hence O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The most frequent letter may change after removing the left endpoint; this implementation recomputes it to keep the invariant exact.",
    "followUp": "How does the stale-maximum optimization differ from maintaining an exactly valid current window?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int characterReplacement(String s, int k) {\n        int[] c = new int[26];\n        int l = 0,\n            best = 0;\n        for (int r = 0; r < s.length(); r++) {\n            c[s.charAt(r) - 'A']++;\n            while (r - l + 1 - max(c) > k) c[s.charAt(l++) - 'A']--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n\n    private int max(int[] c) {\n        int v = 0;\n        for (int x : c) v = Math.max(v, x);\n        return v;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.characterReplacement(\"ABABA\",1)!=3)throw new AssertionError();if(s.characterReplacement(\"AAAA\",0)!=4)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Uniform Window with Replacements: what invariant or exchange argument makes the solution correct?",
        "back": "Keep a window and its letter counts. It is feasible exactly when window length minus its largest letter count is at most k. Recompute that largest count over the fixed 26-letter alphabet while shrinking to preserve an exactly valid window."
      },
      {
        "type": "Edge case",
        "front": "Uniform Window with Replacements: what implementation trap should you check before submitting?",
        "back": "The most frequent letter may change after removing the left endpoint; this implementation recomputes it to keep the invariant exact."
      },
      {
        "type": "Complexity",
        "front": "Uniform Window with Replacements: state the time and extra-space costs of this implementation.",
        "back": "Time: O(26n), hence O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-042",
    "number": 42,
    "title": "Detect a Rearranged Pattern",
    "slug": "detect-a-rearranged-pattern",
    "difficulty": "Medium",
    "tags": "String, Sliding window",
    "context": "Given a pattern and a text string, return true if the text contains a contiguous substring that is a rearrangement of the pattern. Repeated letters must occur the correct number of times.",
    "examples": "Input\necho\nxxoheczz\nOutput\ntrue\nThe four letters ohec match the pattern inventory.",
    "solution": "Maintain counts for a fixed window of length s1 in s2. Add the entering character and remove the leaving one. Equal 26-letter count vectors mean the window is an anagram.",
    "timeComplexity": "O(26n+m), hence O(n+m)",
    "spaceComplexity": "O(1)",
    "pitfall": "The window length must equal s1.length; a larger window containing the letters does not qualify.",
    "followUp": "How can a mismatch counter avoid comparing all 26 counts after each shift?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean checkInclusion(String s1, String s2) {\n        int[] need = new int[26],\n            win = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        for (int r = 0; r < s2.length(); r++) {\n            win[s2.charAt(r) - 'a']++;\n            if (r >= s1.length()) win[s2.charAt(r - s1.length()) - 'a']--;\n            if (r + 1 >= s1.length() && Arrays.equals(need, win)) return true;\n        }\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.checkInclusion(\"ac\",\"xxcayy\"))throw new AssertionError();if(s.checkInclusion(\"aa\",\"ab\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Detect a Rearranged Pattern: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain counts for a fixed window of length s1 in s2. Add the entering character and remove the leaving one. Equal 26-letter count vectors mean the window is an anagram."
      },
      {
        "type": "Edge case",
        "front": "Detect a Rearranged Pattern: what implementation trap should you check before submitting?",
        "back": "The window length must equal s1.length; a larger window containing the letters does not qualify."
      },
      {
        "type": "Complexity",
        "front": "Detect a Rearranged Pattern: state the time and extra-space costs of this implementation.",
        "back": "Time: O(26n+m), hence O(n+m). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-043",
    "number": 43,
    "title": "Locate Anagram Windows",
    "slug": "locate-anagram-windows",
    "difficulty": "Medium",
    "tags": "String, Sliding window",
    "context": "Given a text and a pattern, find every starting index of a substring that is an anagram of the pattern. Include overlapping matches.",
    "examples": "Input\nxkikkiz\nikk\nOutput\n1 2 3\nThe windows kik, ikk and kki all have two k characters and one i.",
    "solution": "Slide a fixed-size frequency window through s. Once it has p.length characters, compare its counts with the pattern and record the window start on equality. Update one entering and one leaving letter per shift.",
    "timeComplexity": "O(26n+m), hence O(n+m)",
    "spaceComplexity": "O(1) excluding output",
    "pitfall": "Do not skip ahead after a match: valid windows can overlap.",
    "followUp": "How would the result differ from finding nonoverlapping occurrences of the literal pattern?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<Integer> findAnagrams(String s, String p) {\n        int[] need = new int[26],\n            win = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        List<Integer> out = new ArrayList<>();\n        for (int r = 0; r < s.length(); r++) {\n            win[s.charAt(r) - 'a']++;\n            if (r >= p.length()) win[s.charAt(r - p.length()) - 'a']--;\n            if (r + 1 >= p.length() && Arrays.equals(need, win)) out.add(\n                r - p.length() + 1\n            );\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.findAnagrams(\"abab\",\"ab\").equals(Arrays.asList(0,1,2)))throw new AssertionError();if(!s.findAnagrams(\"a\",\"aa\").isEmpty())throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Locate Anagram Windows: what invariant or exchange argument makes the solution correct?",
        "back": "Slide a fixed-size frequency window through s. Once it has p.length characters, compare its counts with the pattern and record the window start on equality. Update one entering and one leaving letter per shift."
      },
      {
        "type": "Edge case",
        "front": "Locate Anagram Windows: what implementation trap should you check before submitting?",
        "back": "Do not skip ahead after a match: valid windows can overlap."
      },
      {
        "type": "Complexity",
        "front": "Locate Anagram Windows: state the time and extra-space costs of this implementation.",
        "back": "Time: O(26n+m), hence O(n+m). Extra space: O(1) excluding output."
      }
    ]
  },
  {
    "id": "rc-044",
    "number": 44,
    "title": "Shortest Slice Meeting a Threshold",
    "slug": "shortest-slice-meeting-a-threshold",
    "difficulty": "Medium",
    "tags": "Array, Sliding window",
    "context": "Given an array of positive integers and a target, return the minimum length of a contiguous subarray whose sum is at least the target. Return 0 when no such subarray exists.",
    "examples": "Input\n18\n3 6 7 9 2\nOutput\n3\nEven the best pair totals only 16. The stretch 6, 7, 9 reaches 22.",
    "solution": "Expand the right endpoint and add its value. While the sum meets the target, record the length and remove from the left. Positivity makes shrinking decrease the sum, so the first invalid state ends useful shrinking.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The positivity assumption is essential. Negative values can make shrinking increase the sum and invalidate this reasoning.",
    "followUp": "Why is this algorithm not correct for arbitrary signed arrays?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minSubArrayLen(int target, int[] nums) {\n        int l = 0,\n            best = Integer.MAX_VALUE;\n        long sum = 0;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                best = Math.min(best, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.minSubArrayLen(6,new int[]{1,4,2,3})!=2)throw new AssertionError();if(s.minSubArrayLen(20,new int[]{1,4})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest Slice Meeting a Threshold: what invariant or exchange argument makes the solution correct?",
        "back": "Expand the right endpoint and add its value. While the sum meets the target, record the length and remove from the left. Positivity makes shrinking decrease the sum, so the first invalid state ends useful shrinking."
      },
      {
        "type": "Edge case",
        "front": "Shortest Slice Meeting a Threshold: what implementation trap should you check before submitting?",
        "back": "The positivity assumption is essential. Negative values can make shrinking increase the sum and invalidate this reasoning."
      },
      {
        "type": "Complexity",
        "front": "Shortest Slice Meeting a Threshold: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-045",
    "number": 45,
    "title": "Count Low-Product Windows",
    "slug": "count-low-product-windows",
    "difficulty": "Medium",
    "tags": "Array, Sliding window",
    "context": "Given an array of positive integers and a threshold, count the nonempty contiguous subarrays whose product is strictly less than the threshold.",
    "examples": "Input\n3 4 2 5\n12\nOutput\n6\nAll four singles qualify, as do 4 × 2 and 2 × 5. The product 12 is too large.",
    "solution": "Maintain the longest valid window ending at right by dividing away left values while product>=k. Every suffix of this positive-integer window is also valid, contributing right-left+1 new subarrays.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Return zero immediately for k<=1. Strict inequality means product equal to k is invalid.",
    "followUp": "Why can all valid subarrays ending at one index be counted without enumerating them?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numSubarrayProductLessThanK(int[] nums, int k) {\n        if (k <= 1) return 0;\n        long product = 1;\n        int l = 0,\n            ans = 0;\n        for (int r = 0; r < nums.length; r++) {\n            product *= nums[r];\n            while (product >= k) product /= nums[l++];\n            ans += r - l + 1;\n        }\n        return ans;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.numSubarrayProductLessThanK(new int[]{2,3,4},10)!=4)throw new AssertionError();if(s.numSubarrayProductLessThanK(new int[]{1,1},1)!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Low-Product Windows: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain the longest valid window ending at right by dividing away left values while product>=k. Every suffix of this positive-integer window is also valid, contributing right-left+1 new subarrays."
      },
      {
        "type": "Edge case",
        "front": "Count Low-Product Windows: what implementation trap should you check before submitting?",
        "back": "Return zero immediately for k<=1. Strict inequality means product equal to k is invalid."
      },
      {
        "type": "Complexity",
        "front": "Count Low-Product Windows: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-046",
    "number": 46,
    "title": "Longest Run After Bit Flips",
    "slug": "longest-run-after-bit-flips",
    "difficulty": "Medium",
    "tags": "Array, Sliding window",
    "context": "Given a binary array, change at most k zeros to ones. Return the maximum length of a consecutive run of ones you can obtain.",
    "examples": "Input\n0 1 1 0 1 0 1 1\n2\nOutput\n7\nRepair the two internal outages and skip the first minute.",
    "solution": "Count zeros in the current window. Expand right, then move left until at most k zeros remain. The resulting longest valid window ending at right is a candidate for the answer.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Count zeros, not the number of runs of zeros; each zero consumes one flip.",
    "followUp": "How does this become a general longest-window-with-at-most-k-bad-items template?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int longestOnes(int[] nums, int k) {\n        int l = 0,\n            z = 0,\n            best = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) z++;\n            while (z > k) if (nums[l++] == 0) z--;\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.longestOnes(new int[]{1,0,1,0,1},1)!=3)throw new AssertionError();if(s.longestOnes(new int[]{0,0},0)!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Run After Bit Flips: what invariant or exchange argument makes the solution correct?",
        "back": "Count zeros in the current window. Expand right, then move left until at most k zeros remain. The resulting longest valid window ending at right is a candidate for the answer."
      },
      {
        "type": "Edge case",
        "front": "Longest Run After Bit Flips: what implementation trap should you check before submitting?",
        "back": "Count zeros, not the number of runs of zeros; each zero consumes one flip."
      },
      {
        "type": "Complexity",
        "front": "Longest Run After Bit Flips: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-047",
    "number": 47,
    "title": "Longest Two-Category Window",
    "slug": "longest-two-category-window",
    "difficulty": "Medium",
    "tags": "Array, Sliding window, Hash map",
    "context": "Given an integer array, return the length of the longest contiguous subarray containing at most two distinct values.",
    "examples": "Input\n9 4 4 6 4 6 8\nOutput\n5\nThe middle five entries use only types 4 and 6.",
    "solution": "Keep counts for the current batch. Extend its right end one item at a time. While a third type remains, discard items from the left. The first legal start gives the longest usable batch ending here.",
    "timeComplexity": "O(n) expected",
    "spaceComplexity": "O(1), at most three transient types",
    "pitfall": "Remove keys when their counts reach zero; otherwise map size overstates the number of active types.",
    "followUp": "How would you support a different limit on active types for each run?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int longestBatch(int[] items) {\n        Map<Integer, Integer> c = new HashMap<>();\n        int l = 0,\n            best = 0;\n        for (int r = 0; r < items.length; r++) {\n            c.merge(items[r], 1, Integer::sum);\n            while (c.size() > 2) {\n                int x = items[l++];\n                int v = c.get(x) - 1;\n                if (v == 0) c.remove(x);\n                else c.put(x, v);\n            }\n            best = Math.max(best, r - l + 1);\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.longestBatch(new int[]{1,2,1,3,3})!=3)throw new AssertionError();if(s.longestBatch(new int[]{7,7,7,7})!=4)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Two-Category Window: what invariant or exchange argument makes the solution correct?",
        "back": "Keep counts for the current batch. Extend its right end one item at a time. While a third type remains, discard items from the left. The first legal start gives the longest usable batch ending here."
      },
      {
        "type": "Edge case",
        "front": "Longest Two-Category Window: what implementation trap should you check before submitting?",
        "back": "Remove keys when their counts reach zero; otherwise map size overstates the number of active types."
      },
      {
        "type": "Complexity",
        "front": "Longest Two-Category Window: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n) expected. Extra space: O(1), at most three transient types."
      }
    ]
  },
  {
    "id": "rc-048",
    "number": 48,
    "title": "Vowel Density in a Fixed Window",
    "slug": "vowel-density-in-a-fixed-window",
    "difficulty": "Medium",
    "tags": "String, Sliding window",
    "context": "Given a lowercase string and an integer k, find the maximum number of vowels in any substring of exactly k characters. The vowels are a, e, i, o and u.",
    "examples": "Input\nsequoia\n4\nOutput\n4\nThe final frame uoia has a vowel in every position.",
    "solution": "Keep the vowel count in a fixed-length sliding window. Add the entering character contribution and subtract the leaving contribution. After the first full window, maximize this exact count.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Do not compare partial windows before k characters have arrived.",
    "followUp": "When can the algorithm stop early with a proven optimal result?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxVowels(String s, int k) {\n        int count = 0,\n            best = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (v(s.charAt(i))) count++;\n            if (i >= k && v(s.charAt(i - k))) count--;\n            if (i >= k - 1) best = Math.max(best, count);\n        }\n        return best;\n    }\n\n    private boolean v(char c) {\n        return \"aeiou\".indexOf(c) >= 0;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.maxVowels(\"education\",3)!=2)throw new AssertionError();if(s.maxVowels(\"rhythm\",2)!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Vowel Density in a Fixed Window: what invariant or exchange argument makes the solution correct?",
        "back": "Keep the vowel count in a fixed-length sliding window. Add the entering character contribution and subtract the leaving contribution. After the first full window, maximize this exact count."
      },
      {
        "type": "Edge case",
        "front": "Vowel Density in a Fixed Window: what implementation trap should you check before submitting?",
        "back": "Do not compare partial windows before k characters have arrived."
      },
      {
        "type": "Complexity",
        "front": "Vowel Density in a Fixed Window: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-049",
    "number": 49,
    "title": "Best Fixed-Width Average",
    "slug": "best-fixed-width-average",
    "difficulty": "Easy",
    "tags": "Array, Sliding window",
    "context": "Given an integer array and a length k, return the largest arithmetic mean of any contiguous subarray of exactly k elements.",
    "examples": "Input\n-8 7 12 6 -1\n2\nOutput\n9.5\nThe largest adjacent sum is 19 from 7 and 12. Divide by two.",
    "solution": "Every candidate has the same denominator k, so maximize its sum. Compute the first sum, then add one entering and subtract one leaving value per shift. Divide the maximum by k using floating-point arithmetic.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Initialize best from the first real window, not zero, because all sums may be negative.",
    "followUp": "Why does maximizing sum fail to maximize average when window lengths differ?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public double findMaxAverage(int[] nums, int k) {\n        long sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        long best = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            best = Math.max(best, sum);\n        }\n        return (double) best / k;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findMaxAverage(new int[]{-4,2,6,0},2)!=4.0)throw new AssertionError();if(s.findMaxAverage(new int[]{-5,-3},2)!=-4.0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Best Fixed-Width Average: what invariant or exchange argument makes the solution correct?",
        "back": "Every candidate has the same denominator k, so maximize its sum. Compute the first sum, then add one entering and subtract one leaving value per shift. Divide the maximum by k using floating-point arithmetic."
      },
      {
        "type": "Edge case",
        "front": "Best Fixed-Width Average: what implementation trap should you check before submitting?",
        "back": "Initialize best from the first real window, not zero, because all sums may be negative."
      },
      {
        "type": "Complexity",
        "front": "Best Fixed-Width Average: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-050",
    "number": 50,
    "title": "Binary Search in Sorted Data",
    "slug": "binary-search-in-sorted-data",
    "difficulty": "Easy",
    "tags": "Array, Binary search",
    "context": "Given a strictly increasing integer array and a target, return the target’s zero-based index or −1 if it is absent. Use at most logarithmically many comparisons.",
    "examples": "Input\n-18 -4 0 11 25 90\n11\nOutput\n3\nThree keys precede 11, so its slot is 3.",
    "solution": "Maintain a closed candidate interval [left,right]. Compare its midpoint with target and discard the half whose values cannot match. If the interval becomes empty, the target is absent.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Use left+(right-left)/2 and update by mid±1 so each iteration shrinks the closed interval.",
    "followUp": "How does a half-open interval implementation change the loop condition?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int search(int[] nums, int target) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            if (nums[m] < target) l = m + 1;\n            else r = m - 1;\n        }\n        return -1;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.search(new int[]{2,5,8,11},8)!=2)throw new AssertionError();if(s.search(new int[]{2,5,8,11},6)!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Binary Search in Sorted Data: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain a closed candidate interval [left,right]. Compare its midpoint with target and discard the half whose values cannot match. If the interval becomes empty, the target is absent."
      },
      {
        "type": "Edge case",
        "front": "Binary Search in Sorted Data: what implementation trap should you check before submitting?",
        "back": "Use left+(right-left)/2 and update by mid±1 so each iteration shrinks the closed interval."
      },
      {
        "type": "Complexity",
        "front": "Binary Search in Sorted Data: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-051",
    "number": 51,
    "title": "First Insertion Boundary",
    "slug": "first-insertion-boundary",
    "difficulty": "Easy",
    "tags": "Array, Binary search",
    "context": "Given a strictly increasing integer array and a target, return its zero-based index if present. Otherwise return the index where inserting it would preserve sorted order.",
    "examples": "Input\n-9 0 4 17 38\n5\nOutput\n3\nThe keys −9, 0 and 4 all precede the new ID.",
    "solution": "Find the first index with value at least target using a half-open interval [left,right). Values before left are smaller; values at or after right are large enough. Their meeting point is the insertion position.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Initialize right to n, not n-1, so insertion after the last value is representable.",
    "followUp": "How would you find the insertion point after all copies of the target?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int searchInsert(int[] nums, int target) {\n        int l = 0,\n            r = nums.length;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] < target) l = m + 1;\n            else r = m;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.searchInsert(new int[]{2,5,8},6)!=2)throw new AssertionError();if(s.searchInsert(new int[]{2,5,8},10)!=3)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "First Insertion Boundary: what invariant or exchange argument makes the solution correct?",
        "back": "Find the first index with value at least target using a half-open interval [left,right). Values before left are smaller; values at or after right are large enough. Their meeting point is the insertion position."
      },
      {
        "type": "Edge case",
        "front": "First Insertion Boundary: what implementation trap should you check before submitting?",
        "back": "Initialize right to n, not n-1, so insertion after the last value is representable."
      },
      {
        "type": "Complexity",
        "front": "First Insertion Boundary: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-052",
    "number": 52,
    "title": "Locate an Equal Range",
    "slug": "locate-an-equal-range",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "Given a sorted integer array that may contain duplicates, find the first and last indices of the target. Return −1 for both indices if the target is missing.",
    "examples": "Input\n-2 6 6 6 9 15\n6\nOutput\n1 3\nThe first 6 follows −2 and the last one sits just before 9.",
    "solution": "Binary-search the first value >=target and the first value >target. If the first boundary contains target, the inclusive answer ends one before the second boundary.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Avoid searching for target+1 because target may be Integer.MAX_VALUE. Change the comparison instead.",
    "followUp": "Why does finding any occurrence and expanding linearly violate the requested bound?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] searchRange(int[] nums, int target) {\n        int a = bound(nums, target, false);\n        if (a == nums.length || nums[a] != target) return new int[] { -1, -1 };\n        return new int[] { a, bound(nums, target, true) - 1 };\n    }\n\n    private int bound(int[] a, int t, boolean upper) {\n        int l = 0,\n            r = a.length;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] < t || (upper && a[m] == t)) l = m + 1;\n            else r = m;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.equals(s.searchRange(new int[]{1,4,4,4,9},4),new int[]{1,3}))throw new AssertionError();if(!Arrays.equals(s.searchRange(new int[]{},4),new int[]{-1,-1}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Locate an Equal Range: what invariant or exchange argument makes the solution correct?",
        "back": "Binary-search the first value >=target and the first value >target. If the first boundary contains target, the inclusive answer ends one before the second boundary."
      },
      {
        "type": "Edge case",
        "front": "Locate an Equal Range: what implementation trap should you check before submitting?",
        "back": "Avoid searching for target+1 because target may be Integer.MAX_VALUE. Change the comparison instead."
      },
      {
        "type": "Complexity",
        "front": "Locate an Equal Range: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-053",
    "number": 53,
    "title": "Lookup in a Shifted Sequence",
    "slug": "lookup-in-a-shifted-sequence",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "A circular buffer holds distinct ascending serials but the dump starts at an arbitrary point. Find the target’s physical offset in the dump in logarithmic time.",
    "examples": "Input\n25 40 -6 -2 11 16\n11\nOutput\n4\nThe dump wraps after 40, leaving 11 at index 4.",
    "solution": "At each midpoint, at least one half is sorted. Check whether target lies within that half using its endpoint bounds; keep that half if so, otherwise keep the other half.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Check nums[mid]==target first and include the correct endpoint equality when deciding which sorted half contains target.",
    "followUp": "What ambiguity appears when duplicate values are allowed?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int search(int[] nums, int target) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            if (nums[l] <= nums[m]) {\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else {\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return -1;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.search(new int[]{6,8,1,3,5},3)!=3)throw new AssertionError();if(s.search(new int[]{1},0)!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Lookup in a Shifted Sequence: what invariant or exchange argument makes the solution correct?",
        "back": "At each midpoint, at least one half is sorted. Check whether target lies within that half using its endpoint bounds; keep that half if so, otherwise keep the other half."
      },
      {
        "type": "Edge case",
        "front": "Lookup in a Shifted Sequence: what implementation trap should you check before submitting?",
        "back": "Check nums[mid]==target first and include the correct endpoint equality when deciding which sorted half contains target."
      },
      {
        "type": "Complexity",
        "front": "Lookup in a Shifted Sequence: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-054",
    "number": 54,
    "title": "Shifted Lookup with Repeats",
    "slug": "shifted-lookup-with-repeats",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "Given a nondecreasing integer array rotated at an unknown position, determine whether a target value occurs in the array. Duplicate values are allowed.",
    "examples": "Input\n6 6 8 9 3 6\n3\nOutput\ntrue\nThe only 3 follows the largest entry at the cut.",
    "solution": "Check the midpoint, then identify a sorted half as in rotated search. When both endpoints and midpoint are equal, discard the endpoints: they are not target and reveal no sorted direction. Otherwise select the viable half.",
    "timeComplexity": "O(log n) when comparisons disambiguate; O(n) worst case",
    "spaceComplexity": "O(1)",
    "pitfall": "Duplicates can force linear behavior; do not promise logarithmic worst-case complexity.",
    "followUp": "Construct an input where almost every comparison requires discarding equal endpoints.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean search(int[] nums, int target) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return true;\n            if (nums[l] == nums[m] && nums[m] == nums[r]) {\n                l++;\n                r--;\n                continue;\n            }\n            if (nums[l] <= nums[m]) {\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else {\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.search(new int[]{2,2,3,1,2},1))throw new AssertionError();if(s.search(new int[]{2,2,3,1,2},4))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shifted Lookup with Repeats: what invariant or exchange argument makes the solution correct?",
        "back": "Check the midpoint, then identify a sorted half as in rotated search. When both endpoints and midpoint are equal, discard the endpoints: they are not target and reveal no sorted direction. Otherwise select the viable half."
      },
      {
        "type": "Edge case",
        "front": "Shifted Lookup with Repeats: what implementation trap should you check before submitting?",
        "back": "Duplicates can force linear behavior; do not promise logarithmic worst-case complexity."
      },
      {
        "type": "Complexity",
        "front": "Shifted Lookup with Repeats: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n) when comparisons disambiguate; O(n) worst case. Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-055",
    "number": 55,
    "title": "Minimum After Rotation",
    "slug": "minimum-after-rotation",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "Distinct readings originally rose from smallest to largest. The recorder began replay at an arbitrary position and wrapped once. Recover the minimum in logarithmic time.",
    "examples": "Input\n8 13 16 -5 2\nOutput\n-5\nThe drop from 16 to −5 marks the start of the original recording.",
    "solution": "Compare midpoint with the right endpoint. A larger midpoint lies before the rotation break, so the minimum is strictly to its right. Otherwise midpoint can be the minimum, so retain it as the right boundary.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "When nums[mid]<=nums[right], use right=mid, not mid-1; mid may itself be the minimum.",
    "followUp": "Why is the right endpoint a more convenient reference than the first original value?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findMin(int[] nums) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] > nums[r]) l = m + 1;\n            else r = m;\n        }\n        return nums[l];\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findMin(new int[]{7,9,2,4})!=2)throw new AssertionError();if(s.findMin(new int[]{1,2,3})!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum After Rotation: what invariant or exchange argument makes the solution correct?",
        "back": "Compare midpoint with the right endpoint. A larger midpoint lies before the rotation break, so the minimum is strictly to its right. Otherwise midpoint can be the minimum, so retain it as the right boundary."
      },
      {
        "type": "Edge case",
        "front": "Minimum After Rotation: what implementation trap should you check before submitting?",
        "back": "When nums[mid]<=nums[right], use right=mid, not mid-1; mid may itself be the minimum."
      },
      {
        "type": "Complexity",
        "front": "Minimum After Rotation: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-056",
    "number": 56,
    "title": "Minimum After Rotation with Ties",
    "slug": "minimum-after-rotation-with-ties",
    "difficulty": "Hard",
    "tags": "Array, Binary search",
    "context": "Recover the smallest reading from a circularly shifted sorted file. Repetitions may obscure the point where the order wraps.",
    "examples": "Input\n6 6 8 1 1 6\nOutput\n1\nThe run of ones after 8 contains the smallest value.",
    "solution": "Compare midpoint to right. Greater means search right of midpoint; smaller means retain midpoint and search left. Equality allows dropping right because midpoint provides an equal alternative if right was a minimum.",
    "timeComplexity": "O(log n) when distinct enough; O(n) worst case",
    "spaceComplexity": "O(1)",
    "pitfall": "Equality does not identify which half contains the rotation break. Discard only one endpoint safely.",
    "followUp": "Why can all-equal input prevent repeated halving?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findMin(int[] nums) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] > nums[r]) l = m + 1;\n            else if (nums[m] < nums[r]) r = m;\n            else r--;\n        }\n        return nums[l];\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findMin(new int[]{3,3,1,3})!=1)throw new AssertionError();if(s.findMin(new int[]{2,2,2})!=2)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum After Rotation with Ties: what invariant or exchange argument makes the solution correct?",
        "back": "Compare midpoint to right. Greater means search right of midpoint; smaller means retain midpoint and search left. Equality allows dropping right because midpoint provides an equal alternative if right was a minimum."
      },
      {
        "type": "Edge case",
        "front": "Minimum After Rotation with Ties: what implementation trap should you check before submitting?",
        "back": "Equality does not identify which half contains the rotation break. Discard only one endpoint safely."
      },
      {
        "type": "Complexity",
        "front": "Minimum After Rotation with Ties: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n) when distinct enough; O(n) worst case. Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-057",
    "number": 57,
    "title": "Find a Local Peak",
    "slug": "find-a-local-peak",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "Adjacent samples have different values. Find any index higher than each of its immediate neighbors, treating missing neighbors as lower. Aim for logarithmic time.",
    "examples": "Input\n-5 0 8 14 7\nOutput\n3\nThe reading 14 exceeds the adjacent readings 8 and 7.",
    "solution": "Inspect the slope from mid to mid+1. An upward slope guarantees some peak to the right; a downward slope guarantees a peak at mid or to its left. Keep a region that contains at least one peak.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The array need not be globally sorted. The argument relies on slopes and unequal adjacent values, not ordinary target search.",
    "followUp": "How do the imaginary negative-infinity endpoints guarantee that a peak exists?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findPeakElement(int[] nums) {\n        int l = 0,\n            r = nums.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] < nums[m + 1]) l = m + 1;\n            else r = m;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findPeakElement(new int[]{1,4,2})!=1)throw new AssertionError();if(s.findPeakElement(new int[]{1,2,3})!=2)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Find a Local Peak: what invariant or exchange argument makes the solution correct?",
        "back": "Inspect the slope from mid to mid+1. An upward slope guarantees some peak to the right; a downward slope guarantees a peak at mid or to its left. Keep a region that contains at least one peak."
      },
      {
        "type": "Edge case",
        "front": "Find a Local Peak: what implementation trap should you check before submitting?",
        "back": "The array need not be globally sorted. The argument relies on slopes and unequal adjacent values, not ordinary target search."
      },
      {
        "type": "Complexity",
        "front": "Find a Local Peak: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-058",
    "number": 58,
    "title": "Summit of a Unimodal Array",
    "slug": "summit-of-a-unimodal-array",
    "difficulty": "Medium",
    "tags": "Array, Binary search",
    "context": "A calibration sweep rises strictly to one interior maximum and then falls strictly. Locate the turning point without scanning the full sweep.",
    "examples": "Input\n3 6 11 14 13 4\nOutput\n3\nThe last upward step ends at 14 in slot 3.",
    "solution": "Use the adjacent slope as a monotone predicate: before the peak nums[mid]<nums[mid+1]; at or after it, the predicate is false. Binary-search the first downward slope.",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The mountain guarantee excludes plateaus and endpoint peaks; do not assume the method validates an arbitrary array.",
    "followUp": "How is this a special case of searching for the first false in a monotone predicate?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int peakIndexInMountainArray(int[] arr) {\n        int l = 0,\n            r = arr.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (arr[m] < arr[m + 1]) l = m + 1;\n            else r = m;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.peakIndexInMountainArray(new int[]{1,3,8,6,2})!=2)throw new AssertionError();if(s.peakIndexInMountainArray(new int[]{0,2,1})!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Summit of a Unimodal Array: what invariant or exchange argument makes the solution correct?",
        "back": "Use the adjacent slope as a monotone predicate: before the peak nums[mid]<nums[mid+1]; at or after it, the predicate is false. Binary-search the first downward slope."
      },
      {
        "type": "Edge case",
        "front": "Summit of a Unimodal Array: what implementation trap should you check before submitting?",
        "back": "The mountain guarantee excludes plateaus and endpoint peaks; do not assume the method validates an arbitrary array."
      },
      {
        "type": "Complexity",
        "front": "Summit of a Unimodal Array: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-059",
    "number": 59,
    "title": "Lookup in a Row-Major Grid",
    "slug": "lookup-in-a-row-major-grid",
    "difficulty": "Medium",
    "tags": "Matrix, Binary search",
    "context": "Reading a rectangular table row by row gives a sorted sequence. Check for a key with logarithmically many probes and without copying the table.",
    "examples": "Input\n[[3,7,9],[12,15,22]]\n15\nOutput\ntrue\nThe sought key is the middle entry of the second row.",
    "solution": "The row-order guarantee makes the matrix a sorted virtual one-dimensional array. Map flat index i to row i/columns and column i%columns, then perform ordinary binary search.",
    "timeComplexity": "O(log(rows×cols))",
    "spaceComplexity": "O(1)",
    "pitfall": "This flattening is invalid when rows and columns are sorted but adjacent rows overlap in value range.",
    "followUp": "How does the stronger ordering here differ from Search a 2D Matrix II?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int cols = matrix[0].length,\n            l = 0,\n            r = matrix.length * cols - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2,\n                x = matrix[m / cols][m % cols];\n            if (x == target) return true;\n            if (x < target) l = m + 1;\n            else r = m - 1;\n        }\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.searchMatrix(new int[][]{{1,4,7},{9,12,15}},12))throw new AssertionError();if(s.searchMatrix(new int[][]{{1,4,7},{9,12,15}},8))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Lookup in a Row-Major Grid: what invariant or exchange argument makes the solution correct?",
        "back": "The row-order guarantee makes the matrix a sorted virtual one-dimensional array. Map flat index i to row i/columns and column i%columns, then perform ordinary binary search."
      },
      {
        "type": "Edge case",
        "front": "Lookup in a Row-Major Grid: what implementation trap should you check before submitting?",
        "back": "This flattening is invalid when rows and columns are sorted but adjacent rows overlap in value range."
      },
      {
        "type": "Complexity",
        "front": "Lookup in a Row-Major Grid: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log(rows×cols)). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-060",
    "number": 60,
    "title": "Lookup in a Monotone Grid",
    "slug": "lookup-in-a-monotone-grid",
    "difficulty": "Medium",
    "tags": "Matrix, Ordered search",
    "context": "Given a matrix whose rows and columns are each sorted in nondecreasing order, decide whether it contains the target. The ranges of different rows may overlap.",
    "examples": "Input\n[[2,8,9],[5,8,14],[7,10,18]]\n7\nOutput\ntrue\nThe first column reaches 7 in the bottom row.",
    "solution": "Start at top-right. If the value is too large, eliminate its column; if too small, eliminate its row. Sorted rows and columns justify each elimination, leaving a smaller candidate rectangle.",
    "timeComplexity": "O(rows+cols)",
    "spaceComplexity": "O(1)",
    "pitfall": "Flattening this matrix does not necessarily produce a sorted list. Use a corner that permits two different elimination directions.",
    "followUp": "Why do top-left and bottom-right not offer the same one-comparison choice?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int r = 0,\n            c = matrix[0].length - 1;\n        while (r < matrix.length && c >= 0) {\n            int x = matrix[r][c];\n            if (x == target) return true;\n            if (x > target) c--;\n            else r++;\n        }\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.searchMatrix(new int[][]{{1,4},{2,5}},2))throw new AssertionError();if(s.searchMatrix(new int[][]{{1,4},{2,5}},3))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Lookup in a Monotone Grid: what invariant or exchange argument makes the solution correct?",
        "back": "Start at top-right. If the value is too large, eliminate its column; if too small, eliminate its row. Sorted rows and columns justify each elimination, leaving a smaller candidate rectangle."
      },
      {
        "type": "Edge case",
        "front": "Lookup in a Monotone Grid: what implementation trap should you check before submitting?",
        "back": "Flattening this matrix does not necessarily produce a sorted list. Use a corner that permits two different elimination directions."
      },
      {
        "type": "Complexity",
        "front": "Lookup in a Monotone Grid: state the time and extra-space costs of this implementation.",
        "back": "Time: O(rows+cols). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-061",
    "number": 61,
    "title": "Minimum Batch Processing Rate",
    "slug": "minimum-batch-processing-rate",
    "difficulty": "Medium",
    "tags": "Array, Binary search on answer",
    "context": "A processor dedicates each hour to one unfinished queue. It can clear up to r items in that hour. Find the least positive integer r that empties every queue within h hours. Assume at least one hour per queue.",
    "examples": "Input\n13 5 8\n6\nOutput\n5\nRate 5 costs 3 + 1 + 2 hours. Rate 4 costs 4 + 2 + 2.",
    "solution": "At speed k, required hours are the sum of ceil(queue/k). This decreases as speed increases, creating an infeasible-then-feasible predicate. Binary-search the first feasible speed between 1 and the largest queue.",
    "timeComplexity": "O(n log(max pile))",
    "spaceComplexity": "O(1)",
    "pitfall": "Use long when summing hours and compute ceiling division with a long intermediate to avoid overflow.",
    "followUp": "Why is max(queues) always a feasible upper bound under the h>=n assumption?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minimumRate(int[] sizes, int h) {\n        int l = 1,\n            r = 0;\n        for (int p : sizes) r = Math.max(r, p);\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            long hours = 0;\n            for (int p : sizes) hours += (p + (long) m - 1) / m;\n            if (hours <= h) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.minimumRate(new int[]{4,8},4)!=4)throw new AssertionError();if(s.minimumRate(new int[]{1000000000,1000000000},2)!=1000000000)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Batch Processing Rate: what invariant or exchange argument makes the solution correct?",
        "back": "At speed k, required hours are the sum of ceil(queue/k). This decreases as speed increases, creating an infeasible-then-feasible predicate. Binary-search the first feasible speed between 1 and the largest queue."
      },
      {
        "type": "Edge case",
        "front": "Minimum Batch Processing Rate: what implementation trap should you check before submitting?",
        "back": "Use long when summing hours and compute ceiling division with a long intermediate to avoid overflow."
      },
      {
        "type": "Complexity",
        "front": "Minimum Batch Processing Rate: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log(max queue)). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-062",
    "number": 62,
    "title": "Shipping Capacity by Deadline",
    "slug": "shipping-capacity-by-deadline",
    "difficulty": "Medium",
    "tags": "Array, Binary search on answer",
    "context": "Orders leave in arrival order in one shipment per day. Find the smallest fixed load limit that lets all packages leave within the deadline without splitting any package.",
    "examples": "Input\n8 6 4 9 3\n3\nOutput\n12\nShip 8, then 6 and 4, then 9 and 3. A limit of 11 leaves the final 3 for a fourth day.",
    "solution": "For a candidate capacity, greedily fill each day until the next package would exceed it. This uses the fewest days at that capacity. Feasibility is monotone, so binary-search from the largest weight to the total weight.",
    "timeComplexity": "O(n log(sum weights))",
    "spaceComplexity": "O(1)",
    "pitfall": "Preserve package order. Sorting weights changes the problem.",
    "followUp": "Why does filling each day greedily minimize the number of days for a fixed capacity?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int shipWithinDays(int[] weights, int days) {\n        int l = 0,\n            r = 0;\n        for (int w : weights) {\n            l = Math.max(l, w);\n            r += w;\n        }\n        while (l < r) {\n            int m = l + (r - l) / 2,\n                used = 1,\n                load = 0;\n            for (int w : weights) {\n                if (load + w > m) {\n                    used++;\n                    load = 0;\n                }\n                load += w;\n            }\n            if (used <= days) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.shipWithinDays(new int[]{2,3,4},2)!=5)throw new AssertionError();if(s.shipWithinDays(new int[]{2,3,4},1)!=9)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shipping Capacity by Deadline: what invariant or exchange argument makes the solution correct?",
        "back": "For a candidate capacity, greedily fill each day until the next package would exceed it. This uses the fewest days at that capacity. Feasibility is monotone, so binary-search from the largest weight to the total weight."
      },
      {
        "type": "Edge case",
        "front": "Shipping Capacity by Deadline: what implementation trap should you check before submitting?",
        "back": "Preserve package order. Sorting weights changes the problem."
      },
      {
        "type": "Complexity",
        "front": "Shipping Capacity by Deadline: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log(sum weights)). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-063",
    "number": 63,
    "title": "Earliest Contiguous Harvest",
    "slug": "earliest-contiguous-harvest",
    "difficulty": "Medium",
    "tags": "Array, Binary search on answer",
    "context": "A harvest crew needs m disjoint strips of k consecutive plots each. Each plot becomes ready on its recorded day and stays ready. When can the crew collect all strips?",
    "examples": "Input\n4 2 9 6 5 12\n2 2\nOutput\n6\nAt day 6 the first two plots and plots four and five form separate ready pairs.",
    "solution": "Test a day by counting adjacent ready plots. Each time the run reaches k, claim one strip and restart the count. A plot that is still growing breaks the run. Since delaying the harvest never removes an option, binary search for the earliest successful day.",
    "timeComplexity": "O(n log(max bloom day))",
    "spaceComplexity": "O(1)",
    "pitfall": "Compute m × k in 64 bits before searching. Isolated ready plots cannot be combined across a gap.",
    "followUp": "Why can taking the earliest complete strip never block a better packing?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minDays(int[] readyDay, int m, int k) {\n        if ((long) m * k > readyDay.length) return -1;\n        int l = 1,\n            r = 0;\n        for (int d : readyDay) r = Math.max(r, d);\n        while (l < r) {\n            int mid = l + (r - l) / 2,\n                run = 0,\n                made = 0;\n            for (int d : readyDay) {\n                if (d <= mid) {\n                    if (++run == k) {\n                        made++;\n                        run = 0;\n                    }\n                } else run = 0;\n            }\n            if (made >= m) r = mid;\n            else l = mid + 1;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.minDays(new int[]{1,3,2,4},2,2)!=4)throw new AssertionError();if(s.minDays(new int[]{1,2},2,2)!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Earliest Contiguous Harvest: what invariant or exchange argument makes the solution correct?",
        "back": "Test a day by counting adjacent ready plots. Each time the run reaches k, claim one strip and restart the count. A plot that is still growing breaks the run. Since delaying the harvest never removes an option, binary search for the earliest successful day."
      },
      {
        "type": "Edge case",
        "front": "Earliest Contiguous Harvest: what implementation trap should you check before submitting?",
        "back": "Compute m × k in 64 bits before searching. Isolated ready plots cannot be combined across a gap."
      },
      {
        "type": "Complexity",
        "front": "Earliest Contiguous Harvest: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log(max bloom day)). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-064",
    "number": 64,
    "title": "Maximize the Minimum Gap",
    "slug": "maximize-the-minimum-gap",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Binary search on answer",
    "context": "Install m sensors at distinct listed coordinates along a rail. Place them so the closest two are as far apart as possible. Return that distance.",
    "examples": "Input\n14 2 9 21 28\n4\nOutput\n7\nChoosing 2, 9, 21 and 28 gives gaps of 7, 12 and 7. No four sites allow gaps of 8.",
    "solution": "Sort positions. For a candidate gap, greedily place the first sensor at the first mounting point and each next sensor at the earliest mounting point far enough away. This leaves maximal room for later sensors. Search for the largest feasible gap.",
    "timeComplexity": "O(n log n + n log(position range))",
    "spaceComplexity": "O(log n) sorting stack",
    "pitfall": "Use an upper midpoint when left is updated to mid; otherwise a two-value search interval may not shrink.",
    "followUp": "Why is earliest feasible placement optimal for testing a fixed minimum gap?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int sensorGap(int[] position, int m) {\n        Arrays.sort(position);\n        int l = 0,\n            r = position[position.length - 1] - position[0];\n        while (l < r) {\n            int gap = l + (r - l + 1) / 2,\n                count = 1,\n                last = position[0];\n            for (int i = 1; i < position.length; i++) if (\n                position[i] - last >= gap\n            ) {\n                count++;\n                last = position[i];\n            }\n            if (count >= m) l = gap;\n            else r = gap - 1;\n        }\n        return l;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.sensorGap(new int[]{1,4,8,10},3)!=3)throw new AssertionError();if(s.sensorGap(new int[]{1,10},2)!=9)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Maximize the Minimum Gap: what invariant or exchange argument makes the solution correct?",
        "back": "Sort positions. For a candidate gap, greedily place the first sensor at the first mounting point and each next sensor at the earliest mounting point far enough away. This leaves maximal room for later sensors. Search for the largest feasible gap."
      },
      {
        "type": "Edge case",
        "front": "Maximize the Minimum Gap: what implementation trap should you check before submitting?",
        "back": "Use an upper midpoint when left is updated to mid; otherwise a two-value search interval may not shrink."
      },
      {
        "type": "Complexity",
        "front": "Maximize the Minimum Gap: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n + n log(position range)). Extra space: O(log n) sorting stack."
      }
    ]
  },
  {
    "id": "rc-065",
    "number": 65,
    "title": "Median Across Sorted Inputs",
    "slug": "median-across-sorted-inputs",
    "difficulty": "Hard",
    "tags": "Array, Binary search",
    "context": "Given two sorted integer arrays with at least one value between them, find the median of their combined values without constructing the merged array. Aim for logarithmic time.",
    "examples": "Input\n-8 4 17\n1 9 15\nOutput\n6.5\nThe central readings are 4 and 9. Their mean is 6.5.",
    "solution": "Binary-search the partition in the shorter array, deriving the other partition so the left side holds half the elements, rounded up. A valid partition has both left maxima <= the opposite right minima. Then the middle value or middle pair gives the median.",
    "timeComplexity": "O(log(min(m,n)+1))",
    "spaceComplexity": "O(1)",
    "pitfall": "Use sentinels for empty partition sides. For an even total, average with floating-point division rather than integer division.",
    "followUp": "Why does searching the shorter array keep the derived partition within the other array?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public double findMedianSortedArrays(int[] a, int[] b) {\n        if (a.length > b.length) return findMedianSortedArrays(b, a);\n        int m = a.length,\n            n = b.length,\n            l = 0,\n            r = m;\n        while (l <= r) {\n            int i = l + (r - l) / 2,\n                j = (m + n + 1) / 2 - i;\n            int al = i == 0 ? Integer.MIN_VALUE : a[i - 1],\n                ar = i == m ? Integer.MAX_VALUE : a[i],\n                bl = j == 0 ? Integer.MIN_VALUE : b[j - 1],\n                br = j == n ? Integer.MAX_VALUE : b[j];\n            if (al <= br && bl <= ar) {\n                if ((m + n) % 2 == 1) return Math.max(al, bl);\n                return ((long) Math.max(al, bl) + Math.min(ar, br)) / 2.0;\n            }\n            if (al > br) r = i - 1;\n            else l = i + 1;\n        }\n        throw new IllegalArgumentException();\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.findMedianSortedArrays(new int[]{1,5},new int[]{2,3})!=2.5)throw new AssertionError();if(s.findMedianSortedArrays(new int[]{},new int[]{4})!=4.0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Median Across Sorted Inputs: what invariant or exchange argument makes the solution correct?",
        "back": "Binary-search the partition in the shorter array, deriving the other partition so the left side holds half the elements, rounded up. A valid partition has both left maxima <= the opposite right minima. Then the middle value or middle pair gives the median."
      },
      {
        "type": "Edge case",
        "front": "Median Across Sorted Inputs: what implementation trap should you check before submitting?",
        "back": "Use sentinels for empty partition sides. For an even total, average with floating-point division rather than integer division."
      },
      {
        "type": "Complexity",
        "front": "Median Across Sorted Inputs: state the time and extra-space costs of this implementation.",
        "back": "Time: O(log(min(m,n)+1)). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-066",
    "number": 66,
    "title": "Coalesce Time Ranges",
    "slug": "coalesce-time-ranges",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Intervals",
    "context": "Combine all overlapping maintenance windows, including those that meet at a single instant. Return the smallest ordered set of closed windows representing the same coverage.",
    "examples": "Input\n12 18\n2 7\n6 9\n9 10\nOutput\n2 10\n12 18\nThe first run connects 2 through 10. The gap before 12 separates the final window.",
    "solution": "Sort by start. Maintain the last merged interval: extend its end when the next start is within it, otherwise append a new interval. Sorted starts guarantee no future interval can bridge a completed gap.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n) output and sorting workspace",
    "pitfall": "For closed intervals, start==previousEnd merges. Extend with max(end), because a nested interval must not shorten the union.",
    "followUp": "How would endpoint rules change for half-open intervals?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, Comparator.comparingInt(a -> a[0]));\n        List<int[]> out = new ArrayList<>();\n        for (int[] x : intervals) {\n            if (out.isEmpty() || x[0] > out.get(out.size() - 1)[1]) out.add(\n                x.clone()\n            );\n            else out.get(out.size() - 1)[1] = Math.max(\n                out.get(out.size() - 1)[1],\n                x[1]\n            );\n        }\n        return out.toArray(new int[0][]);\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.deepEquals(s.merge(new int[][]{{1,3},{3,6},{9,10}}),new int[][]{{1,6},{9,10}}))throw new AssertionError();if(!Arrays.deepEquals(s.merge(new int[][]{{1,9},{2,3}}),new int[][]{{1,9}}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Coalesce Time Ranges: what invariant or exchange argument makes the solution correct?",
        "back": "Sort by start. Maintain the last merged interval: extend its end when the next start is within it, otherwise append a new interval. Sorted starts guarantee no future interval can bridge a completed gap."
      },
      {
        "type": "Edge case",
        "front": "Coalesce Time Ranges: what implementation trap should you check before submitting?",
        "back": "For closed intervals, start==previousEnd merges. Extend with max(end), because a nested interval must not shorten the union."
      },
      {
        "type": "Complexity",
        "front": "Coalesce Time Ranges: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n). Extra space: O(n) output and sorting workspace."
      }
    ]
  },
  {
    "id": "rc-067",
    "number": 67,
    "title": "Add a Booking to a Schedule",
    "slug": "add-a-booking-to-a-schedule",
    "difficulty": "Medium",
    "tags": "Array, Intervals",
    "context": "An ordered list of disjoint closed bookings receives one more booking. Fold its overlaps into a single booking and return the updated schedule in start order.",
    "examples": "Input\n[[0,2],[7,10],[14,19]]\n2 12\nOutput\n[[0,12],[14,19]]\nThe new booking touches the first and covers the second, ending before the third starts.",
    "solution": "Copy intervals strictly before the new one. Merge every interval whose start reaches the growing merged end. Append that merged interval, then copy the remaining intervals. Existing sorted disjoint order makes three linear phases sufficient.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n) output",
    "pitfall": "The merged end may expand during scanning, allowing overlap with intervals that did not overlap the original new interval.",
    "followUp": "Why is sorting unnecessary given the input invariant?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        List<int[]> out = new ArrayList<>();\n        int i = 0,\n            start = newInterval[0],\n            end = newInterval[1];\n        while (i < intervals.length && intervals[i][1] < start)\n            out.add(intervals[i++].clone());\n        while (i < intervals.length && intervals[i][0] <= end) {\n            start = Math.min(start, intervals[i][0]);\n            end = Math.max(end, intervals[i++][1]);\n        }\n        out.add(new int[] { start, end });\n        while (i < intervals.length) out.add(intervals[i++].clone());\n        return out.toArray(new int[0][]);\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.deepEquals(s.insert(new int[][]{{1,2},{6,8}},new int[]{2,7}),new int[][]{{1,8}}))throw new AssertionError();if(!Arrays.deepEquals(s.insert(new int[][]{},new int[]{2,3}),new int[][]{{2,3}}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Add a Booking to a Schedule: what invariant or exchange argument makes the solution correct?",
        "back": "Copy intervals strictly before the new one. Merge every interval whose start reaches the growing merged end. Append that merged interval, then copy the remaining intervals. Existing sorted disjoint order makes three linear phases sufficient."
      },
      {
        "type": "Edge case",
        "front": "Add a Booking to a Schedule: what implementation trap should you check before submitting?",
        "back": "The merged end may expand during scanning, allowing overlap with intervals that did not overlap the original new interval."
      },
      {
        "type": "Complexity",
        "front": "Add a Booking to a Schedule: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(n) output."
      }
    ]
  },
  {
    "id": "rc-068",
    "number": 68,
    "title": "Fewest Conflicting Ranges to Drop",
    "slug": "fewest-conflicting-ranges-to-drop",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Greedy, Intervals",
    "context": "A room can host a session as soon as the previous session ends. Cancel as few sessions as possible so the remaining intervals all fit in that room.",
    "examples": "Input\n[[0,9],[1,4],[4,7],[7,10]]\nOutput\n1\nDropping the long session leaves three that meet only at their endpoints.",
    "solution": "Sort by finishing time and greedily retain the next interval starting at or after the last retained end. An earlier finish leaves at least as much room as any alternative, so this maximizes retained count. Subtract from n.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n) Java object-array sorting workspace",
    "pitfall": "This problem allows touching intervals, unlike merging closed unions where touching intervals combine.",
    "followUp": "State the exchange argument for replacing an optimal first interval by the earliest-finishing one.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int eraseOverlapIntervals(int[][] intervals) {\n        Arrays.sort(intervals, Comparator.comparingInt(a -> a[1]));\n        int kept = 0,\n            end = Integer.MIN_VALUE;\n        for (int[] x : intervals)\n            if (x[0] >= end) {\n                kept++;\n                end = x[1];\n            }\n        return intervals.length - kept;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.eraseOverlapIntervals(new int[][]{{1,3},{2,4},{3,5}})!=1)throw new AssertionError();if(s.eraseOverlapIntervals(new int[][]{{1,2},{2,3}})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Fewest Conflicting Ranges to Drop: what invariant or exchange argument makes the solution correct?",
        "back": "Sort by finishing time and greedily retain the next interval starting at or after the last retained end. An earlier finish leaves at least as much room as any alternative, so this maximizes retained count. Subtract from n."
      },
      {
        "type": "Edge case",
        "front": "Fewest Conflicting Ranges to Drop: what implementation trap should you check before submitting?",
        "back": "This problem allows touching intervals, unlike merging closed unions where touching intervals combine."
      },
      {
        "type": "Complexity",
        "front": "Fewest Conflicting Ranges to Drop: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n). Extra space: O(n) Java object-array sorting workspace."
      }
    ]
  },
  {
    "id": "rc-069",
    "number": 69,
    "title": "Minimum Points Covering Intervals",
    "slug": "minimum-points-covering-intervals",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Greedy, Intervals",
    "context": "Given closed intervals, find the minimum number of points needed so that each interval contains at least one chosen point. A single point can cover several intervals.",
    "examples": "Input\n[[4,9],[1,5],[9,12],[10,14]]\nOutput\n2\nChecks at 5 and 12 cover all four windows. The first and last have no common time.",
    "solution": "Sort by right endpoint and place a check at the earliest ending uncovered interval end. Every interval containing that point is covered. Moving an optimal first check to this end cannot lose coverage among remaining intervals that began before it.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n) Java object-array sorting workspace",
    "pitfall": "Use Integer.compare or comparingInt, not subtraction, when sorting endpoints to avoid overflow. Touching windows can share a check.",
    "followUp": "How does the greedy choice resemble interval scheduling, and how does its equality condition differ?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minimumChecks(int[][] points) {\n        if (points.length == 0) return 0;\n        Arrays.sort(points, Comparator.comparingInt(a -> a[1]));\n        int arrows = 1,\n            end = points[0][1];\n        for (int[] p : points)\n            if (p[0] > end) {\n                arrows++;\n                end = p[1];\n            }\n        return arrows;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.minimumChecks(new int[][]{{1,4},{2,5},{6,8}})!=2)throw new AssertionError();if(s.minimumChecks(new int[][]{{-2147483648,-1},{-1,2147483647}})!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Points Covering Intervals: what invariant or exchange argument makes the solution correct?",
        "back": "Sort by right endpoint and place a check at the earliest ending uncovered interval end. Every interval containing that point is covered. Moving an optimal first check to this end cannot lose coverage among remaining intervals that began before it."
      },
      {
        "type": "Edge case",
        "front": "Minimum Points Covering Intervals: what implementation trap should you check before submitting?",
        "back": "Use Integer.compare or comparingInt, not subtraction, when sorting endpoints to avoid overflow. Touching windows can share a check."
      },
      {
        "type": "Complexity",
        "front": "Minimum Points Covering Intervals: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n). Extra space: O(n) Java object-array sorting workspace."
      }
    ]
  },
  {
    "id": "rc-070",
    "number": 70,
    "title": "Overlap of Two Schedules",
    "slug": "overlap-of-two-schedules",
    "difficulty": "Medium",
    "tags": "Array, Two pointers, Intervals",
    "context": "Find all times when two stations are both online. Each station lists its own disjoint closed windows in start order. Keep even a single instant of shared availability.",
    "examples": "Input\n[[0,6],[10,17]]\n[[3,12],[15,20]]\nOutput\n[[3,6],[10,12],[15,17]]\nThe first window of station two spans both windows of station one. Its next window adds the overlap from 15 to 17.",
    "solution": "For the current pair, intersect using max(starts) and min(ends). Emit if start<=end. Advance the interval with the smaller end because it cannot intersect any later interval beyond that endpoint.",
    "timeComplexity": "O(m+n)",
    "spaceComplexity": "O(1) excluding output",
    "pitfall": "Use <= when testing an intersection so touching endpoints are retained.",
    "followUp": "Why is advancing both pointers safe when the current ends are equal?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[][] intervalIntersection(int[][] firstList, int[][] secondList) {\n        List<int[]> out = new ArrayList<>();\n        int i = 0,\n            j = 0;\n        while (i < firstList.length && j < secondList.length) {\n            int lo = Math.max(firstList[i][0], secondList[j][0]),\n                hi = Math.min(firstList[i][1], secondList[j][1]);\n            if (lo <= hi) out.add(new int[] { lo, hi });\n            if (firstList[i][1] < secondList[j][1]) i++;\n            else j++;\n        }\n        return out.toArray(new int[0][]);\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!Arrays.deepEquals(s.intervalIntersection(new int[][]{{1,4},{7,9}},new int[][]{{3,8}}),new int[][]{{3,4},{7,8}}))throw new AssertionError();if(!Arrays.deepEquals(s.intervalIntersection(new int[][]{{1,2}},new int[][]{{2,3}}),new int[][]{{2,2}}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Overlap of Two Schedules: what invariant or exchange argument makes the solution correct?",
        "back": "For the current pair, intersect using max(starts) and min(ends). Emit if start<=end. Advance the interval with the smaller end because it cannot intersect any later interval beyond that endpoint."
      },
      {
        "type": "Edge case",
        "front": "Overlap of Two Schedules: what implementation trap should you check before submitting?",
        "back": "Use <= when testing an intersection so touching endpoints are retained."
      },
      {
        "type": "Complexity",
        "front": "Overlap of Two Schedules: state the time and extra-space costs of this implementation.",
        "back": "Time: O(m+n). Extra space: O(1) excluding output."
      }
    ]
  },
  {
    "id": "rc-071",
    "number": 71,
    "title": "Compact Consecutive Ranges",
    "slug": "compact-consecutive-ranges",
    "difficulty": "Easy",
    "tags": "Array, Intervals",
    "context": "Compress an ascending list of distinct IDs into maximal gapless runs. Write a singleton as its ID and a longer run as first->last.",
    "examples": "Input\n-4 -3 -2 6 8 9\nOutput\n-4->-2 6 8->9\nThe gaps around 6 make it a singleton between two runs.",
    "solution": "Start a run at each unprocessed value and extend while the next value is exactly one larger. Emit the run and continue. Each maximal consecutive run becomes exactly one range.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) auxiliary, excluding output strings",
    "pitfall": "Use long for the adjacency comparison to avoid overflow at Integer.MAX_VALUE.",
    "followUp": "Why does the distinct-and-sorted assumption eliminate the need for sorting or deduplication?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<String> summaryRanges(int[] nums) {\n        List<String> out = new ArrayList<>();\n        int i = 0;\n        while (i < nums.length) {\n            int start = i;\n            while (\n                    i + 1 < nums.length &&\n                    (long) nums[i + 1] == (long) nums[i] + 1\n                )\n                i++;\n            out.add(\n                start == i\n                    ? Integer.toString(nums[i])\n                    : nums[start] + \"->\" + nums[i]\n            );\n            i++;\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.summaryRanges(new int[]{1,2,3,7,9,10}).equals(Arrays.asList(\"1->3\",\"7\",\"9->10\")))throw new AssertionError();if(!s.summaryRanges(new int[]{Integer.MIN_VALUE,Integer.MAX_VALUE}).equals(Arrays.asList(\"-2147483648\",\"2147483647\")))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Compact Consecutive Ranges: what invariant or exchange argument makes the solution correct?",
        "back": "Start a run at each unprocessed value and extend while the next value is exactly one larger. Emit the run and continue. Each maximal consecutive run becomes exactly one range."
      },
      {
        "type": "Edge case",
        "front": "Compact Consecutive Ranges: what implementation trap should you check before submitting?",
        "back": "Use long for the adjacency comparison to avoid overflow at Integer.MAX_VALUE."
      },
      {
        "type": "Complexity",
        "front": "Compact Consecutive Ranges: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1) auxiliary, excluding output strings."
      }
    ]
  },
  {
    "id": "rc-072",
    "number": 72,
    "title": "Best Single Trade",
    "slug": "best-single-trade",
    "difficulty": "Easy",
    "tags": "Array, Greedy",
    "context": "Given a list of daily prices, you may buy one unit on one day and sell it on a later day. Return the largest profit possible with at most one trade. If no trade makes a profit, return 0.",
    "examples": "Input\n15 8 13 4 12 9\nOutput\n8\nBuying at 4 and selling at 12 beats the earlier rise from 8 to 13.",
    "solution": "Track the lowest price seen so far and the best profit from selling today. Every legal transaction has a sell day; pairing it with the cheapest earlier buy day is optimal for that sell day.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "A high price before the minimum is not a legal later sale. Preserve chronological order.",
    "followUp": "How would you return buy and sell indices as well as profit?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int[] prices) {\n        int low = Integer.MAX_VALUE,\n            best = 0;\n        for (int p : prices) {\n            low = Math.min(low, p);\n            best = Math.max(best, p - low);\n        }\n        return best;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.maxProfit(new int[]{8,3,6,2,7})!=5)throw new AssertionError();if(s.maxProfit(new int[]{5,4,2})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Best Single Trade: what invariant or exchange argument makes the solution correct?",
        "back": "Track the lowest price seen so far and the best profit from selling today. Every legal transaction has a sell day; pairing it with the cheapest earlier buy day is optimal for that sell day."
      },
      {
        "type": "Edge case",
        "front": "Best Single Trade: what implementation trap should you check before submitting?",
        "back": "A high price before the minimum is not a legal later sale. Preserve chronological order."
      },
      {
        "type": "Complexity",
        "front": "Best Single Trade: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-073",
    "number": 73,
    "title": "Profit Across Multiple Trades",
    "slug": "profit-across-multiple-trades",
    "difficulty": "Medium",
    "tags": "Array, Greedy",
    "context": "With no fees and storage for one unit, trade at daily quotes as often as desired. Sales must use an owned unit. Find the maximum cash gain after closing every position.",
    "examples": "Input\n6 11 8 9 14 2\nOutput\n11\nThe first rise earns 5. Holding from 8 to 14 adds 6.",
    "solution": "Sum every positive adjacent price difference. A rising run telescopes to its buy-low/sell-high profit, while declining steps should be skipped. Without fees or cooldowns, splitting a rising run changes no total gain.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "This reasoning fails once transaction fees, cooldowns, or a transaction-count limit are introduced.",
    "followUp": "Which state variables become necessary when a per-transaction fee is added?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int[] prices) {\n        int profit = 0;\n        for (int i = 1; i < prices.length; i++) profit += Math.max(\n            0,\n            prices[i] - prices[i - 1]\n        );\n        return profit;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.maxProfit(new int[]{2,5,1,4})!=6)throw new AssertionError();if(s.maxProfit(new int[]{4,3,2})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Profit Across Multiple Trades: what invariant or exchange argument makes the solution correct?",
        "back": "Sum every positive adjacent price difference. A rising run telescopes to its buy-low/sell-high profit, while declining steps should be skipped. Without fees or cooldowns, splitting a rising run changes no total gain."
      },
      {
        "type": "Edge case",
        "front": "Profit Across Multiple Trades: what implementation trap should you check before submitting?",
        "back": "This reasoning fails once transaction fees, cooldowns, or a transaction-count limit are introduced."
      },
      {
        "type": "Complexity",
        "front": "Profit Across Multiple Trades: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-074",
    "number": 74,
    "title": "Reach the Final Index",
    "slug": "reach-the-final-index",
    "difficulty": "Medium",
    "tags": "Array, Greedy",
    "context": "Starting at slot zero, advance any positive distance up to the number in your current slot. Is there a sequence of advances ending on the last slot?",
    "examples": "Input\n2 0 3 0 0 8\nOutput\ntrue\nSlot 0 can reach slot 2, which can jump directly to slot 5.",
    "solution": "Maintain the farthest index reachable from processed positions. If the current index lies beyond it, no earlier reachable position can bridge the gap. Otherwise extend reach using currentIndex+jumpLimit.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "A zero is not automatically fatal; earlier jumps may skip over it. Only a gap beyond the reachable frontier proves failure.",
    "followUp": "How would you reconstruct an actual valid path rather than only reachability?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean canJump(int[] nums) {\n        int reach = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > reach) return false;\n            reach = Math.max(reach, i + nums[i]);\n            if (reach >= nums.length - 1) return true;\n        }\n        return true;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.canJump(new int[]{2,0,1,0}))throw new AssertionError();if(s.canJump(new int[]{1,0,2}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Reach the Final Index: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain the farthest index reachable from processed positions. If the current index lies beyond it, no earlier reachable position can bridge the gap. Otherwise extend reach using currentIndex+jumpLimit."
      },
      {
        "type": "Edge case",
        "front": "Reach the Final Index: what implementation trap should you check before submitting?",
        "back": "A zero is not automatically fatal; earlier jumps may skip over it. Only a gap beyond the reachable frontier proves failure."
      },
      {
        "type": "Complexity",
        "front": "Reach the Final Index: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-075",
    "number": 75,
    "title": "Fewest Leaps to the End",
    "slug": "fewest-leaps-to-the-end",
    "difficulty": "Medium",
    "tags": "Array, Greedy",
    "context": "Find the smallest number of moves from the first slot to the last. At each slot its value caps the distance of one forward move. A route is guaranteed.",
    "examples": "Input\n3 1 2 1 4 0 0\nOutput\n3\nA shortest route visits slots 0, 2, 4 and 6. No slot reachable in one move can reach 6.",
    "solution": "Treat the current reachable range as one jump layer. Scan it while computing the farthest next reach. When the scan hits the current layer end, commit one jump and replace the layer end with the next reach. This is breadth-first layering without an explicit queue.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Do not process the final index as a new jump boundary; reaching it already completes the trip.",
    "followUp": "How would you detect impossible inputs if the reachability guarantee were removed?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int jump(int[] nums) {\n        int end = 0,\n            far = 0,\n            jumps = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            far = Math.max(far, i + nums[i]);\n            if (i == end) {\n                jumps++;\n                end = far;\n            }\n        }\n        return jumps;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.jump(new int[]{2,1,2,1,1})!=2)throw new AssertionError();if(s.jump(new int[]{0})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Fewest Leaps to the End: what invariant or exchange argument makes the solution correct?",
        "back": "Treat the current reachable range as one jump layer. Scan it while computing the farthest next reach. When the scan hits the current layer end, commit one jump and replace the layer end with the next reach. This is breadth-first layering without an explicit queue."
      },
      {
        "type": "Edge case",
        "front": "Fewest Leaps to the End: what implementation trap should you check before submitting?",
        "back": "Do not process the final index as a new jump boundary; reaching it already completes the trip."
      },
      {
        "type": "Complexity",
        "front": "Fewest Leaps to the End: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-076",
    "number": 76,
    "title": "Circular Fuel Route",
    "slug": "circular-fuel-route",
    "difficulty": "Medium",
    "tags": "Array, Greedy",
    "context": "A vehicle starts empty at a chosen stop on a ring. At each stop collect its fuel before paying the cost of the next leg. Find a starting stop that permits a full lap, or report failure.",
    "examples": "Input\n2 9 3 1\n5 4 4 2\nOutput\n1\nStarting at stop 1 leaves successive balances of 5, 4, 3 and 0.",
    "solution": "Track total net fuel and the running balance since a candidate start. When that balance becomes negative, every start within the failed segment is impossible, so restart after it. A nonnegative total guarantees the surviving candidate completes the cycle.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "A locally nonnegative final segment is insufficient; the total fuel across the complete circle must also cover total cost.",
    "followUp": "Prove why every station inside a failed candidate segment can be skipped.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0,\n            tank = 0,\n            start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int d = gas[i] - cost[i];\n            total += d;\n            tank += d;\n            if (tank < 0) {\n                start = i + 1;\n                tank = 0;\n            }\n        }\n        return total < 0 ? -1 : start;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.canCompleteCircuit(new int[]{2,4,1},new int[]{3,1,3})!=1)throw new AssertionError();if(s.canCompleteCircuit(new int[]{1,1},new int[]{2,2})!=-1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Circular Fuel Route: what invariant or exchange argument makes the solution correct?",
        "back": "Track total net fuel and the running balance since a candidate start. When that balance becomes negative, every start within the failed segment is impossible, so restart after it. A nonnegative total guarantees the surviving candidate completes the cycle."
      },
      {
        "type": "Edge case",
        "front": "Circular Fuel Route: what implementation trap should you check before submitting?",
        "back": "A locally nonnegative final segment is insufficient; the total fuel across the complete circle must also cover total cost."
      },
      {
        "type": "Complexity",
        "front": "Circular Fuel Route: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  },
  {
    "id": "rc-077",
    "number": 77,
    "title": "Minimum Rating-Based Rewards",
    "slug": "minimum-rating-based-rewards",
    "difficulty": "Hard",
    "tags": "Array, Greedy",
    "context": "Allocate positive whole rewards along a ranked row. Whenever adjacent scores differ, the higher score must earn more. Minimize the sum of all rewards.",
    "examples": "Input\n8 5 5 9 11\nOutput\n9\nThe least feasible rewards are 2, 1, 1, 2 and 3.",
    "solution": "A left-to-right pass assigns the minimum satisfying left-neighbor constraints. A right-to-left pass raises values as needed for right-neighbor constraints, taking the maximum with existing assignments. The pointwise maxima meet both lower bounds minimally.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pitfall": "During the backward pass use max(existing,right+1). Overwriting can destroy a left-neighbor constraint.",
    "followUp": "Can slopes of increasing and decreasing runs yield a constant-space variant?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int rewardBudget(int[] ratings) {\n        int n = ratings.length;\n        int[] c = new int[n];\n        Arrays.fill(c, 1);\n        for (int i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) c[i] =\n            c[i - 1] + 1;\n        for (int i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) c[i] =\n            Math.max(c[i], c[i + 1] + 1);\n        int total = 0;\n        for (int x : c) total += x;\n        return total;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.rewardBudget(new int[]{1,3,2})!=4)throw new AssertionError();if(s.rewardBudget(new int[]{2,2,2})!=3)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Rating-Based Rewards: what invariant or exchange argument makes the solution correct?",
        "back": "A left-to-right pass assigns the minimum satisfying left-neighbor constraints. A right-to-left pass raises values as needed for right-neighbor constraints, taking the maximum with existing assignments. The pointwise maxima meet both lower bounds minimally."
      },
      {
        "type": "Edge case",
        "front": "Minimum Rating-Based Rewards: what implementation trap should you check before submitting?",
        "back": "During the backward pass use max(existing,right+1). Overwriting can destroy a left-neighbor constraint."
      },
      {
        "type": "Complexity",
        "front": "Minimum Rating-Based Rewards: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-078",
    "number": 78,
    "title": "Match Requests to Supplies",
    "slug": "match-requests-to-supplies",
    "difficulty": "Easy",
    "tags": "Array, Sorting, Greedy",
    "context": "Each job needs a single memory block of at least its requested size. Blocks cannot be shared or joined. How many jobs can be served at once?",
    "examples": "Input\n8 3 12 6\n4 7 9\nOutput\n3\nAssign blocks of 4, 7 and 9 to jobs requesting 3, 6 and 8.",
    "solution": "Sort both arrays and give the smallest sufficient remaining block to the least demanding unsatisfied job. Using a larger block cannot help that job more, while preserving larger blocks can help harder-to-satisfy jobs.",
    "timeComplexity": "O(g log g + s log s)",
    "spaceComplexity": "O(log g + log s) sorting stack",
    "pitfall": "A block smaller than the easiest remaining job can be discarded, but a satisfied job advances only once.",
    "followUp": "What exchange argument justifies choosing the smallest sufficient block?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int placeJobs(int[] g, int[] s) {\n        Arrays.sort(g);\n        Arrays.sort(s);\n        int child = 0;\n        for (int cookie : s)\n            if (child < g.length && cookie >= g[child]) child++;\n        return child;\n    }\n}\n",
    "testCode": "Solution x=new Solution();if(x.placeJobs(new int[]{2,3},new int[]{1,2,4})!=2)throw new AssertionError();if(x.placeJobs(new int[]{2},new int[]{})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Match Requests to Supplies: what invariant or exchange argument makes the solution correct?",
        "back": "Sort both arrays and give the smallest sufficient remaining block to the least demanding unsatisfied job. Using a larger block cannot help that job more, while preserving larger blocks can help harder-to-satisfy jobs."
      },
      {
        "type": "Edge case",
        "front": "Match Requests to Supplies: what implementation trap should you check before submitting?",
        "back": "A block smaller than the easiest remaining job can be discarded, but a satisfied job advances only once."
      },
      {
        "type": "Complexity",
        "front": "Match Requests to Supplies: state the time and extra-space costs of this implementation.",
        "back": "Time: O(g log g + s log s). Extra space: O(log g + log s) sorting stack."
      }
    ]
  },
  {
    "id": "rc-079",
    "number": 79,
    "title": "Rebuild an Ordered Line",
    "slug": "rebuild-an-ordered-line",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Greedy",
    "context": "Recover a valid dispatch order from a shuffled audit. A record [p,k] says that exactly k earlier records had priority at least p. A consistent ordering exists.",
    "examples": "Input\n[[4,2],[9,0],[7,1],[6,0]]\nOutput\n[[6,0],[9,0],[4,2],[7,1]]\nThe 4 follows two higher priorities. Only the 9 counts toward the final 7.",
    "solution": "Place records from highest priority to lowest, processing equal priorities in order of increasing k. Inserting at offset k gives the required count because all records already placed qualify. Lower priorities inserted later cannot affect it.",
    "timeComplexity": "O(n²) due to indexed ArrayList insertion",
    "spaceComplexity": "O(n)",
    "pitfall": "For equal priorities start with the smallest k. Otherwise an insertion may refer to a position beyond the current list.",
    "followUp": "How could an order-statistics structure improve the reconstruction complexity?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[][] dispatchOrder(int[][] records) {\n        Arrays.sort(records, (a, b) ->\n            a[0] != b[0]\n                ? Integer.compare(b[0], a[0])\n                : Integer.compare(a[1], b[1])\n        );\n        List<int[]> out = new ArrayList<>();\n        for (int[] p : records) out.add(p[1], p.clone());\n        return out.toArray(new int[0][]);\n    }\n}\n",
    "testCode": "Solution s=new Solution();int[][]a=s.dispatchOrder(new int[][]{{5,0},{7,0},{5,1}});if(!Arrays.deepEquals(a,new int[][]{{5,0},{5,1},{7,0}}))throw new AssertionError();if(!Arrays.deepEquals(s.dispatchOrder(new int[][]{{4,0}}),new int[][]{{4,0}}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Rebuild an Ordered Line: what invariant or exchange argument makes the solution correct?",
        "back": "Place records from highest priority to lowest, processing equal priorities in order of increasing k. Inserting at offset k gives the required count because all records already placed qualify. Lower priorities inserted later cannot affect it."
      },
      {
        "type": "Edge case",
        "front": "Rebuild an Ordered Line: what implementation trap should you check before submitting?",
        "back": "For equal priorities start with the smallest k. Otherwise an insertion may refer to a position beyond the current list."
      },
      {
        "type": "Complexity",
        "front": "Rebuild an Ordered Line: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n²) due to indexed ArrayList insertion. Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-080",
    "number": 80,
    "title": "Split at Last Occurrences",
    "slug": "split-at-last-occurrences",
    "difficulty": "Medium",
    "tags": "String, Greedy",
    "context": "Split a lowercase identifier into as many consecutive pieces as possible while keeping every occurrence of each letter in one piece. Return the piece lengths.",
    "examples": "Input\nxyxzzmpmq\nOutput\n3 2 3 1\nThe smallest independent pieces are xyx, zz, mpm and q.",
    "solution": "Record the final position of every letter. While scanning a part, extend its required end to the farthest last occurrence of any letter seen. When the scan reaches that end, no letter in the part appears later, so cutting there is safe and maximizes the number of parts.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) excluding output",
    "pitfall": "Every newly encountered letter can extend the current boundary. Do not close a part using only its first letter last occurrence.",
    "followUp": "Why does taking the earliest safe cut never reduce the maximum number of later parts?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> out = new ArrayList<>();\n        int start = 0,\n            end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) {\n                out.add(i - start + 1);\n                start = i + 1;\n            }\n        }\n        return out;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.partitionLabels(\"abacddc\").equals(Arrays.asList(3,4)))throw new AssertionError();if(!s.partitionLabels(\"abc\").equals(Arrays.asList(1,1,1)))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Split at Last Occurrences: what invariant or exchange argument makes the solution correct?",
        "back": "Record the final position of every letter. While scanning a part, extend its required end to the farthest last occurrence of any letter seen. When the scan reaches that end, no letter in the part appears later, so cutting there is safe and maximizes the number of parts."
      },
      {
        "type": "Edge case",
        "front": "Split at Last Occurrences: what implementation trap should you check before submitting?",
        "back": "Every newly encountered letter can extend the current boundary. Do not close a part using only its first letter last occurrence."
      },
      {
        "type": "Complexity",
        "front": "Split at Last Occurrences: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1) excluding output."
      }
    ]
  },
  {
    "id": "rc-081",
    "number": 81,
    "title": "Pair Passengers Under a Limit",
    "slug": "pair-passengers-under-a-limit",
    "difficulty": "Medium",
    "tags": "Array, Sorting, Two pointers, Greedy",
    "context": "A shuttle can carry at most two passengers per trip subject to a combined weight limit. Each person fits alone. Minimize trips to transport the group.",
    "examples": "Input\n48 33 27 19 36\n60\nOutput\n3\nSend 48 alone and pair 33 with 27 and 36 with 19. Five passengers require at least three trips.",
    "solution": "Sort by weight. Give the heaviest passenger the lightest available partner if they fit. Otherwise no partner is possible. Exchanging a heavier partner for the lightest never prevents a feasible pairing among the rest.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(log n) sorting stack",
    "pitfall": "The two-person limit is essential. This greedy rule is not a solution to general bin packing with unlimited passengers.",
    "followUp": "Why is testing the lightest partner enough to decide whether the heaviest must go alone?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minimumTrips(int[] weights, int limit) {\n        Arrays.sort(weights);\n        int l = 0,\n            r = weights.length - 1,\n            boats = 0;\n        while (l <= r) {\n            if (l < r && weights[l] + weights[r] <= limit) l++;\n            r--;\n            boats++;\n        }\n        return boats;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.minimumTrips(new int[]{1,2,2,3},3)!=3)throw new AssertionError();if(s.minimumTrips(new int[]{2},2)!=1)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Pair Passengers Under a Limit: what invariant or exchange argument makes the solution correct?",
        "back": "Sort by weight. Give the heaviest passenger the lightest available partner if they fit. Otherwise no partner is possible. Exchanging a heavier partner for the lightest never prevents a feasible pairing among the rest."
      },
      {
        "type": "Edge case",
        "front": "Pair Passengers Under a Limit: what implementation trap should you check before submitting?",
        "back": "The two-person limit is essential. This greedy rule is not a solution to general bin packing with unlimited passengers."
      },
      {
        "type": "Complexity",
        "front": "Pair Passengers Under a Limit: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n). Extra space: O(log n) sorting stack."
      }
    ]
  },
  {
    "id": "rc-082",
    "number": 82,
    "title": "Largest Concatenated Integer",
    "slug": "largest-concatenated-integer",
    "difficulty": "Medium",
    "tags": "Array, Sorting, String",
    "context": "Arrange decimal labels side by side to make the numerically greatest possible string. Each label must remain intact, including its internal zeros.",
    "examples": "Input\n42 4 421 8\nOutput\n8442421\nUse 8 first. The single 4 precedes 42, and 42 precedes 421.",
    "solution": "Sort strings by comparing b+a with a+b, placing a first exactly when a+b is larger. This pairwise ordering prevents any adjacent swap from improving the concatenation. Join in that order and normalize an all-zero result.",
    "timeComplexity": "O(n log n × d), d is maximum decimal digits",
    "spaceComplexity": "O(nd)",
    "pitfall": "Numeric descending order is incorrect: 3 should precede 30. Return \"0\" for inputs containing only zeros.",
    "followUp": "Why does lexicographic comparison work when the two concatenations have equal length?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public String largestNumber(int[] nums) {\n        String[] s = new String[nums.length];\n        for (int i = 0; i < nums.length; i++) s[i] = Integer.toString(nums[i]);\n        Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));\n        if (s[0].equals(\"0\")) return \"0\";\n        return String.join(\"\", s);\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.largestNumber(new int[]{9,34,3}).equals(\"9343\"))throw new AssertionError();if(!s.largestNumber(new int[]{0,0}).equals(\"0\"))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Largest Concatenated Integer: what invariant or exchange argument makes the solution correct?",
        "back": "Sort strings by comparing b+a with a+b, placing a first exactly when a+b is larger. This pairwise ordering prevents any adjacent swap from improving the concatenation. Join in that order and normalize an all-zero result."
      },
      {
        "type": "Edge case",
        "front": "Largest Concatenated Integer: what implementation trap should you check before submitting?",
        "back": "Numeric descending order is incorrect: 3 should precede 30. Return \"0\" for inputs containing only zeros."
      },
      {
        "type": "Complexity",
        "front": "Largest Concatenated Integer: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n log n × d), d is maximum decimal digits. Extra space: O(nd)."
      }
    ]
  },
  {
    "id": "rc-083",
    "number": 83,
    "title": "Citation Threshold",
    "slug": "citation-threshold",
    "difficulty": "Medium",
    "tags": "Array, Counting",
    "context": "Given the citation count for each paper, find the largest integer h such that at least h papers have each received at least h citations.",
    "examples": "Input\n11 2 8 4 4 1\nOutput\n4\nFour papers reach four citations, while only two reach five.",
    "solution": "Bucket citation counts at min(count,n), because h cannot exceed the number of papers. Scan thresholds downward while accumulating how many papers meet them. The first threshold with enough papers is the largest feasible h.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pitfall": "The h-index need not equal any existing citation count. Cap large counts at n to keep the bucket array bounded.",
    "followUp": "How would sorting provide an alternative O(n log n) solution?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int hIndex(int[] citations) {\n        int n = citations.length;\n        int[] buckets = new int[n + 1];\n        for (int c : citations) buckets[Math.min(c, n)]++;\n        int papers = 0;\n        for (int h = n; h >= 0; h--) {\n            papers += buckets[h];\n            if (papers >= h) return h;\n        }\n        return 0;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(s.hIndex(new int[]{4,0,5,2,6})!=3)throw new AssertionError();if(s.hIndex(new int[]{0,0})!=0)throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Citation Threshold: what invariant or exchange argument makes the solution correct?",
        "back": "Bucket citation counts at min(count,n), because h cannot exceed the number of papers. Scan thresholds downward while accumulating how many papers meet them. The first threshold with enough papers is the largest feasible h."
      },
      {
        "type": "Edge case",
        "front": "Citation Threshold: what implementation trap should you check before submitting?",
        "back": "The h-index need not equal any existing citation count. Cap large counts at n to keep the bucket array bounded."
      },
      {
        "type": "Complexity",
        "front": "Citation Threshold: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(n)."
      }
    ]
  },
  {
    "id": "rc-084",
    "number": 84,
    "title": "Three Increasing Positions",
    "slug": "three-increasing-positions",
    "difficulty": "Medium",
    "tags": "Array, Greedy",
    "context": "Check for three increasing readings in chronological order. The positions may be separated by other readings, but both increases must be strict. Use linear time and constant memory.",
    "examples": "Input\n12 4 11 3 8 9\nOutput\ntrue\nThe nonconsecutive readings 4, 8 and 9 rise twice.",
    "solution": "Maintain the smallest first value and the smallest possible tail of an increasing pair seen so far. A value larger than both completes a triplet. Updating first later does not invalidate the earlier witness behind second.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Use <= when updating first and second so equal values do not create a strictly increasing subsequence.",
    "followUp": "Why can first and second stop representing the same pair while the existence argument remains valid?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean increasingTriplet(int[] nums) {\n        int first = Integer.MAX_VALUE,\n            second = Integer.MAX_VALUE;\n        for (int x : nums) {\n            if (x <= first) first = x;\n            else if (x <= second) second = x;\n            else return true;\n        }\n        return false;\n    }\n}\n",
    "testCode": "Solution s=new Solution();if(!s.increasingTriplet(new int[]{5,1,4,2,3}))throw new AssertionError();if(s.increasingTriplet(new int[]{2,2,2}))throw new AssertionError();",
    "cards": [
      {
        "type": "Key insight",
        "front": "Three Increasing Positions: what invariant or exchange argument makes the solution correct?",
        "back": "Maintain the smallest first value and the smallest possible tail of an increasing pair seen so far. A value larger than both completes a triplet. Updating first later does not invalidate the earlier witness behind second."
      },
      {
        "type": "Edge case",
        "front": "Three Increasing Positions: what implementation trap should you check before submitting?",
        "back": "Use <= when updating first and second so equal values do not create a strictly increasing subsequence."
      },
      {
        "type": "Complexity",
        "front": "Three Increasing Positions: state the time and extra-space costs of this implementation.",
        "back": "Time: O(n). Extra space: O(1)."
      }
    ]
  }
];
