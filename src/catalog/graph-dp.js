// RecallCode curriculum. See docs/catalog-audit.md for scope and provenance.
export default [
  {
    "id": "rc-168",
    "number": 168,
    "title": "Count Connected Land Regions",
    "slug": "count-connected-land-regions",
    "difficulty": "Medium",
    "tags": "Graph, BFS, Grid",
    "context": "Given a grid of 1s for land and 0s for water, count the connected regions of land. Cells connect across shared edges only. Diagonally touching cells do not connect.",
    "examples": "Input\n10110\n10001\n01101\nOutput\n4\nThe left column, upper middle pair, far right pair and lower middle pair are separate. Diagonal touches do not join them.",
    "solution": "Start a flood at each unseen land cell and increment the count. Mark when enqueuing: every land cell enters the queue once, and one flood visits exactly one connected component.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols) queue",
    "pitfall": "Mark on enqueue, not on dequeue; otherwise neighbors can enqueue the same cell repeatedly.",
    "followUp": "How would you preserve the input or support land additions online?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numIslands(char[][] g) {\n        int m = g.length,\n            n = g[0].length,\n            ans = 0;\n        int[] d = { 1, 0, -1, 0, 1 };\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (\n            g[r][c] == '1'\n        ) {\n            ans++;\n            Queue<Integer> q = new ArrayDeque<>();\n            q.add(r * n + c);\n            g[r][c] = '0';\n            while (!q.isEmpty()) {\n                int v = q.remove(),\n                    x = v / n,\n                    y = v % n;\n                for (int k = 0; k < 4; k++) {\n                    int a = x + d[k],\n                        b = y + d[k + 1];\n                    if (a >= 0 && a < m && b >= 0 && b < n && g[a][b] == '1') {\n                        g[a][b] = '0';\n                        q.add(a * n + b);\n                    }\n                }\n            }\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Connected Land Regions: what state or invariant makes the solution work?",
        "back": "Start a flood at each unseen land cell and increment the count. Mark when enqueuing: every land cell enters the queue once, and one flood visits exactly one connected component."
      },
      {
        "type": "Edge case",
        "front": "Count Connected Land Regions: what implementation trap should you check before submitting?",
        "back": "Mark on enqueue, not on dequeue; otherwise neighbors can enqueue the same cell repeatedly."
      },
      {
        "type": "Complexity",
        "front": "Count Connected Land Regions: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols) queue. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Connected Land Regions: what result do you get on this input, and why?\n10110\n10001\n01101",
        "back": "4\n\nThe left column, upper middle pair, far right pair and lower middle pair are separate. Diagonal touches do not join them."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.numIslands(new char[][]{{'1','0'},{'0','1'}})!=2)throw new AssertionError(); if(s.numIslands(new char[][]{{'0'}})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-169",
    "number": 169,
    "title": "Deep Copy a Network",
    "slug": "deep-copy-a-network",
    "difficulty": "Medium",
    "tags": "Graph, DFS, Identity map",
    "context": "Make an independent in-memory replica of a connected undirected network given one node. Preserve labels, neighbor order and shared destinations. Each original node must have exactly one fresh counterpart.",
    "examples": "Input\n[[2,3],[1,3],[1,2]]\nOutput\n[[2,3],[1,3],[1,2]]\nAll three nodes form a triangle. The two routes to the third node must reach the same copy.",
    "solution": "Map each original node identity to its clone before exploring neighbors. A repeated encounter returns the already allocated clone, preserving cycles and shared references.",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V) map and recursion, plus O(V + E) output",
    "pitfall": "Register the clone before recursion; registering afterward loops forever on a cycle.",
    "followUp": "Replace recursion with BFS and explain how you would test object independence.",
    "code": "import java.util.*;\n\nclass Node {\n\n    public int val;\n    public List<Node> neighbors;\n\n    public Node() {\n        this(0);\n    }\n\n    public Node(int v) {\n        val = v;\n        neighbors = new ArrayList<>();\n    }\n\n    public Node(int v, ArrayList<Node> n) {\n        val = v;\n        neighbors = n;\n    }\n}\n\nclass Solution {\n\n    public Node cloneGraph(Node node) {\n        return copy(node, new IdentityHashMap<>());\n    }\n\n    private Node copy(Node n, Map<Node, Node> m) {\n        if (n == null) return null;\n        if (m.containsKey(n)) return m.get(n);\n        Node c = new Node(n.val);\n        m.put(n, c);\n        for (Node v : n.neighbors) c.neighbors.add(copy(v, m));\n        return c;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Deep Copy a Network: what state or invariant makes the solution work?",
        "back": "Map each original node identity to its clone before exploring neighbors. A repeated encounter returns the already allocated clone, preserving cycles and shared references."
      },
      {
        "type": "Edge case",
        "front": "Deep Copy a Network: what implementation trap should you check before submitting?",
        "back": "Register the clone before recursion; registering afterward loops forever on a cycle."
      },
      {
        "type": "Complexity",
        "front": "Deep Copy a Network: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(V + E). Space: O(V) map and recursion, plus O(V + E) output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Deep Copy a Network: what result do you get on this input, and why?\n[[2,3],[1,3],[1,2]]",
        "back": "[[2,3],[1,3],[1,2]]\n\nAll three nodes form a triangle. The two routes to the third node must reach the same copy."
      }
    ],
    "testCode": "Solution s = new Solution();\nNode a=new Node(7),b=new Node(9);a.neighbors.add(b);b.neighbors.add(a);Node c=s.cloneGraph(a);if(c==a||c.val!=7||c.neighbors.get(0)==b||c.neighbors.get(0).neighbors.get(0)!=c)throw new AssertionError();if(s.cloneGraph(null)!=null)throw new AssertionError();"
  },
  {
    "id": "rc-170",
    "number": 170,
    "title": "Prerequisite Feasibility",
    "slug": "prerequisite-feasibility",
    "difficulty": "Medium",
    "tags": "Graph, Topological sort",
    "context": "Given n courses numbered 0 through n − 1 and a list of prerequisites, determine whether you can complete all courses. Each pair [a,b] requires b to finish before a.",
    "examples": "Input\n5\n[[2,1],[3,2],[1,3],[4,0]]\nOutput\nfalse\nModules 1, 2 and 3 depend on one another in a cycle. None can be the first to finish.",
    "solution": "Build edges prerequisite -> dependent. Repeatedly remove indegree-zero courses. Their prerequisites are already removed; a remaining directed cycle prevents the processed count from reaching n.",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "pitfall": "Reverse prerequisite pairs consistently; count all courses, including isolated vertices.",
    "followUp": "How could you produce a concrete cycle when completion is impossible?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean canFinish(int n, int[][] p) {\n        List<List<Integer>> g = new ArrayList<>();\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        int[] in = new int[n];\n        for (int[] e : p) {\n            g.get(e[1]).add(e[0]);\n            in[e[0]]++;\n        }\n        Queue<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (in[i] == 0) q.add(i);\n        int seen = 0;\n        while (!q.isEmpty()) {\n            int u = q.remove();\n            seen++;\n            for (int v : g.get(u)) if (--in[v] == 0) q.add(v);\n        }\n        return seen == n;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Prerequisite Feasibility: what state or invariant makes the solution work?",
        "back": "Build edges prerequisite -> dependent. Repeatedly remove indegree-zero courses. Their prerequisites are already removed; a remaining directed cycle prevents the processed count from reaching n."
      },
      {
        "type": "Edge case",
        "front": "Prerequisite Feasibility: what implementation trap should you check before submitting?",
        "back": "Reverse prerequisite pairs consistently; count all courses, including isolated vertices."
      },
      {
        "type": "Complexity",
        "front": "Prerequisite Feasibility: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(V + E). Space: O(V + E). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Prerequisite Feasibility: what result do you get on this input, and why?\n5\n[[2,1],[3,2],[1,3],[4,0]]",
        "back": "false\n\nModules 1, 2 and 3 depend on one another in a cycle. None can be the first to finish."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.canFinish(3,new int[][]{{1,0},{2,1}}))throw new AssertionError();if(s.canFinish(3,new int[][]{{1,0},{2,1},{0,2}}))throw new AssertionError();"
  },
  {
    "id": "rc-171",
    "number": 171,
    "title": "Build a Prerequisite Order",
    "slug": "build-a-prerequisite-order",
    "difficulty": "Medium",
    "tags": "Graph, Topological sort",
    "context": "Produce an ordering of all modules that respects each prerequisite pair [a,b], where b must come before a. Return an empty list when the requirements conflict.",
    "examples": "Input\n4\n[[0,3],[3,1],[1,2]]\nOutput\n2 1 3 0\nOnly 2 can begin. Completing it unlocks 1, then 3 and finally 0.",
    "solution": "Kahn traversal emits each indegree-zero course before its dependents. If exactly n vertices are emitted, every prerequisite edge points forward in the returned order.",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "pitfall": "A partial topological order is not a valid answer when a disconnected component contains a cycle.",
    "followUp": "What changes if the lexicographically smallest valid ordering is required?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] findOrder(int n, int[][] p) {\n        List<List<Integer>> g = new ArrayList<>();\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        int[] in = new int[n],\n            out = new int[n];\n        for (int[] e : p) {\n            g.get(e[1]).add(e[0]);\n            in[e[0]]++;\n        }\n        Queue<Integer> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (in[i] == 0) q.add(i);\n        int k = 0;\n        while (!q.isEmpty()) {\n            int u = q.remove();\n            out[k++] = u;\n            for (int v : g.get(u)) if (--in[v] == 0) q.add(v);\n        }\n        return k == n ? out : new int[0];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Build a Prerequisite Order: what state or invariant makes the solution work?",
        "back": "Kahn traversal emits each indegree-zero course before its dependents. If exactly n vertices are emitted, every prerequisite edge points forward in the returned order."
      },
      {
        "type": "Edge case",
        "front": "Build a Prerequisite Order: what implementation trap should you check before submitting?",
        "back": "A partial topological order is not a valid answer when a disconnected component contains a cycle."
      },
      {
        "type": "Complexity",
        "front": "Build a Prerequisite Order: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(V + E). Space: O(V + E). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Build a Prerequisite Order: what result do you get on this input, and why?\n4\n[[0,3],[3,1],[1,2]]",
        "back": "2 1 3 0\n\nOnly 2 can begin. Completing it unlocks 1, then 3 and finally 0."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!Arrays.equals(s.findOrder(3,new int[][]{{1,0},{2,1}}),new int[]{0,1,2}))throw new AssertionError();if(s.findOrder(2,new int[][]{{0,1},{1,0}}).length!=0)throw new AssertionError();"
  },
  {
    "id": "rc-172",
    "number": 172,
    "title": "Capture Enclosed Cells",
    "slug": "capture-enclosed-cells",
    "difficulty": "Medium",
    "tags": "Graph, Flood fill",
    "context": "A stencil has open cells O and solid cells X. Fill each open cell with X unless a path of open cells reaches the outer edge. Paths can turn but cannot move diagonally.",
    "examples": "Input\nXOXX\nXXOX\nXXXX\nOutput\nXOXX\nXXXX\nXXXX\nThe inner O touches the top opening only at a corner, so the inner cell is filled.",
    "solution": "Flood boundary O cells first, marking safe cells. Every unmarked O lacks a path to the boundary, so capture it; then restore marked cells.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "Do not capture a region merely because its starting cell is interior; it may have a long path to the boundary.",
    "followUp": "How would eight-direction connectivity change the traversal?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public void solve(char[][] b) {\n        int m = b.length,\n            n = b[0].length;\n        Queue<Integer> q = new ArrayDeque<>();\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (\n            (r == 0 || c == 0 || r == m - 1 || c == n - 1) && b[r][c] == 'O'\n        ) {\n            b[r][c] = '#';\n            q.add(r * n + c);\n        }\n        int[] d = { 1, 0, -1, 0, 1 };\n        while (!q.isEmpty()) {\n            int v = q.remove();\n            for (int k = 0; k < 4; k++) {\n                int r = v / n + d[k],\n                    c = (v % n) + d[k + 1];\n                if (r >= 0 && r < m && c >= 0 && c < n && b[r][c] == 'O') {\n                    b[r][c] = '#';\n                    q.add(r * n + c);\n                }\n            }\n        }\n        for (char[] row : b)\n            for (int j = 0; j < n; j++) row[j] = row[j] == '#' ? 'O' : 'X';\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Capture Enclosed Cells: what state or invariant makes the solution work?",
        "back": "Flood boundary O cells first, marking safe cells. Every unmarked O lacks a path to the boundary, so capture it; then restore marked cells."
      },
      {
        "type": "Edge case",
        "front": "Capture Enclosed Cells: what implementation trap should you check before submitting?",
        "back": "Do not capture a region merely because its starting cell is interior; it may have a long path to the boundary."
      },
      {
        "type": "Complexity",
        "front": "Capture Enclosed Cells: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Capture Enclosed Cells: what result do you get on this input, and why?\nXOXX\nXXOX\nXXXX",
        "back": "XOXX\nXXXX\nXXXX\n\nThe inner O touches the top opening only at a corner, so the inner cell is filled."
      }
    ],
    "testCode": "Solution s = new Solution();\nchar[][] a={{'X','X','X'},{'X','O','X'},{'X','X','X'}};s.solve(a);if(a[1][1]!='X')throw new AssertionError();char[][] b={{'O'}};s.solve(b);if(b[0][0]!='O')throw new AssertionError();"
  },
  {
    "id": "rc-173",
    "number": 173,
    "title": "Ratios Along a Graph",
    "slug": "ratios-along-a-graph",
    "difficulty": "Medium",
    "tags": "Graph, Weighted traversal",
    "context": "A calibration table gives positive consistent ratios between named units. Infer each requested quotient through known relationships. Unknown units and unrelated groups yield −1.",
    "examples": "Input\nrod span 4\nspan mark 5\nrod mark\nmark span\nOutput\n20 0.2\nEach rod spans four units of five marks. A mark is one fifth of a span.",
    "solution": "Store a forward weighted edge and its reciprocal. DFS multiplies weights along a path; telescoping ratios give the requested quotient. A visited set prevents cycles.",
    "timeComplexity": "O(E + Q(V + E))",
    "spaceComplexity": "O(V + E)",
    "pitfall": "Unknown x/x is -1, not 1; check graph membership before the equality base case.",
    "followUp": "Compare traversal per query with a weighted union-find for many queries.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public double[] calcEquation(\n        List<List<String>> eq,\n        double[] values,\n        List<List<String>> qs\n    ) {\n        Map<String, Map<String, Double>> g = new HashMap<>();\n        for (int i = 0; i < eq.size(); i++) {\n            String a = eq.get(i).get(0),\n                b = eq.get(i).get(1);\n            g.computeIfAbsent(a, k -> new HashMap<>()).put(b, values[i]);\n            g.computeIfAbsent(b, k -> new HashMap<>()).put(a, 1 / values[i]);\n        }\n        double[] ans = new double[qs.size()];\n        for (int i = 0; i < ans.length; i++) {\n            String a = qs.get(i).get(0),\n                b = qs.get(i).get(1);\n            ans[i] =\n                !g.containsKey(a) || !g.containsKey(b)\n                    ? -1\n                    : dfs(a, b, g, new HashSet<>());\n        }\n        return ans;\n    }\n\n    private double dfs(\n        String a,\n        String b,\n        Map<String, Map<String, Double>> g,\n        Set<String> seen\n    ) {\n        if (a.equals(b)) return 1;\n        seen.add(a);\n        for (var e : g.get(a).entrySet())\n            if (!seen.contains(e.getKey())) {\n                double v = dfs(e.getKey(), b, g, seen);\n                if (v != -1) return e.getValue() * v;\n            }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Ratios Along a Graph: what state or invariant makes the solution work?",
        "back": "Store a forward weighted edge and its reciprocal. DFS multiplies weights along a path; telescoping ratios give the requested quotient. A visited set prevents cycles."
      },
      {
        "type": "Edge case",
        "front": "Ratios Along a Graph: what implementation trap should you check before submitting?",
        "back": "Unknown x/x is -1, not 1; check graph membership before the equality base case."
      },
      {
        "type": "Complexity",
        "front": "Ratios Along a Graph: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(E + Q(V + E)). Space: O(V + E). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Ratios Along a Graph: what result do you get on this input, and why?\nrod span 4\nspan mark 5\nrod mark\nmark span",
        "back": "20 0.2\n\nEach rod spans four units of five marks. A mark is one fifth of a span."
      }
    ],
    "testCode": "Solution s = new Solution();\ndouble[] a=s.calcEquation(List.of(List.of(\"p\",\"q\"),List.of(\"q\",\"r\")),new double[]{4,2},List.of(List.of(\"p\",\"r\"),List.of(\"z\",\"z\")));if(Math.abs(a[0]-8)>1e-9)throw new AssertionError();if(a[1]!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-174",
    "number": 174,
    "title": "Count Network Components",
    "slug": "count-network-components",
    "difficulty": "Medium",
    "tags": "Graph, Connected components",
    "context": "A symmetric connection matrix lists direct links between sites. Group sites whenever a chain of links connects them, even through intermediaries. How many groups remain?",
    "examples": "Input\n[[1,0,1,0],[0,1,0,1],[1,0,1,0],[0,1,0,1]]\nOutput\n2\nSites 0 and 2 share one network. Sites 1 and 3 form another.",
    "solution": "Start a traversal at any unvisited site and mark all the sites it reaches. That search accounts for exactly one group. Repeat until no unvisited site remains.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n)",
    "pitfall": "A diagonal entry refers to the current site. Mark the site before scanning the row so that self-links cannot restart the traversal.",
    "followUp": "If edges arrive online, how would union-find maintain the count?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int countGroups(int[][] a) {\n        boolean[] seen = new boolean[a.length];\n        int ans = 0;\n        for (int i = 0; i < a.length; i++) if (!seen[i]) {\n            ans++;\n            dfs(i, a, seen);\n        }\n        return ans;\n    }\n\n    private void dfs(int u, int[][] a, boolean[] seen) {\n        seen[u] = true;\n        for (int v = 0; v < a.length; v++) if (a[u][v] == 1 && !seen[v]) dfs(\n            v,\n            a,\n            seen\n        );\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Network Components: what state or invariant makes the solution work?",
        "back": "Start a traversal at any unvisited site and mark all the sites it reaches. That search accounts for exactly one group. Repeat until no unvisited site remains."
      },
      {
        "type": "Edge case",
        "front": "Count Network Components: what implementation trap should you check before submitting?",
        "back": "A diagonal entry refers to the current site. Mark the site before scanning the row so that self-links cannot restart the traversal."
      },
      {
        "type": "Complexity",
        "front": "Count Network Components: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Network Components: what result do you get on this input, and why?\n[[1,0,1,0],[0,1,0,1],[1,0,1,0],[0,1,0,1]]",
        "back": "2\n\nSites 0 and 2 share one network. Sites 1 and 3 form another."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.countGroups(new int[][]{{1,1,0},{1,1,0},{0,0,1}})!=2)throw new AssertionError();if(s.countGroups(new int[][]{{1}})!=1)throw new AssertionError();"
  },
  {
    "id": "rc-175",
    "number": 175,
    "title": "Reach Every Locked Room",
    "slug": "reach-every-locked-room",
    "difficulty": "Medium",
    "tags": "Graph, Reachability",
    "context": "Begin in room 0. Visiting a room gives permanent access to every room on its key list. Does this process let you enter every room in the building?",
    "examples": "Input\n[[2,3],[],[1],[2]]\nOutput\ntrue\nThe first room opens 2 and 3. Room 2 supplies the remaining key for 1.",
    "solution": "Treat keys as directed edges. Traverse from room 0 and count distinct visited rooms; access expands only from rooms already reached.",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "pitfall": "Keys are directed permissions; do not assume that a key from a to b unlocks a from b.",
    "followUp": "How would you return the rooms that remain unreachable?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean canVisitAllRooms(List<List<Integer>> rooms) {\n        boolean[] seen = new boolean[rooms.size()];\n        Queue<Integer> q = new ArrayDeque<>();\n        q.add(0);\n        seen[0] = true;\n        int count = 0;\n        while (!q.isEmpty()) {\n            int u = q.remove();\n            count++;\n            for (int v : rooms.get(u))\n                if (!seen[v]) {\n                    seen[v] = true;\n                    q.add(v);\n                }\n        }\n        return count == rooms.size();\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Reach Every Locked Room: what state or invariant makes the solution work?",
        "back": "Treat keys as directed edges. Traverse from room 0 and count distinct visited rooms; access expands only from rooms already reached."
      },
      {
        "type": "Edge case",
        "front": "Reach Every Locked Room: what implementation trap should you check before submitting?",
        "back": "Keys are directed permissions; do not assume that a key from a to b unlocks a from b."
      },
      {
        "type": "Complexity",
        "front": "Reach Every Locked Room: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(V + E). Space: O(V). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Reach Every Locked Room: what result do you get on this input, and why?\n[[2,3],[],[1],[2]]",
        "back": "true\n\nThe first room opens 2 and 3. Room 2 supplies the remaining key for 1."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.canVisitAllRooms(List.of(List.of(1),List.of(2),List.of())))throw new AssertionError();if(s.canVisitAllRooms(List.of(List.of(1),List.of(),List.of())))throw new AssertionError();"
  },
  {
    "id": "rc-176",
    "number": 176,
    "title": "Grid Propagation Time",
    "slug": "grid-propagation-time",
    "difficulty": "Medium",
    "tags": "Graph, Multi-source BFS",
    "context": "A network occupies a grid. Each minute all active nodes activate waiting neighbors across shared edges. Newly active nodes begin transmitting the next minute. How long until none are waiting?",
    "examples": "Input\n2111\n1001\n1112\nOutput\n2\nThe two senders cover the perimeter together. Every waiting node is at most two links from a sender.",
    "solution": "Enqueue all initially active cells as distance zero. Each BFS layer is one simultaneous minute. Decrement waiting count exactly when a waiting cell becomes active.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "Starting a separate BFS per active cell incorrectly serializes simultaneous spread.",
    "followUp": "How would unequal transmission times change BFS into a shortest-path problem?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int activationTime(int[][] g) {\n        int m = g.length,\n            n = g[0].length,\n            fresh = 0,\n            t = 0;\n        Queue<Integer> q = new ArrayDeque<>();\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (\n            g[r][c] == 2\n        ) q.add(r * n + c);\n        else if (g[r][c] == 1) fresh++;\n        int[] d = { 1, 0, -1, 0, 1 };\n        while (fresh > 0 && !q.isEmpty()) {\n            int size = q.size();\n            while (size-- > 0) {\n                int v = q.remove();\n                for (int k = 0; k < 4; k++) {\n                    int r = v / n + d[k],\n                        c = (v % n) + d[k + 1];\n                    if (r >= 0 && r < m && c >= 0 && c < n && g[r][c] == 1) {\n                        g[r][c] = 2;\n                        fresh--;\n                        q.add(r * n + c);\n                    }\n                }\n            }\n            t++;\n        }\n        return fresh == 0 ? t : -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Grid Propagation Time: what state or invariant makes the solution work?",
        "back": "Enqueue all initially active cells as distance zero. Each BFS layer is one simultaneous minute. Decrement waiting count exactly when a waiting cell becomes active."
      },
      {
        "type": "Edge case",
        "front": "Grid Propagation Time: what implementation trap should you check before submitting?",
        "back": "Starting a separate BFS per active cell incorrectly serializes simultaneous spread."
      },
      {
        "type": "Complexity",
        "front": "Grid Propagation Time: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Grid Propagation Time: what result do you get on this input, and why?\n2111\n1001\n1112",
        "back": "2\n\nThe two senders cover the perimeter together. Every waiting node is at most two links from a sender."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.activationTime(new int[][]{{2,1,1}})!=2)throw new AssertionError();if(s.activationTime(new int[][]{{1,0,2}})!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-177",
    "number": 177,
    "title": "Shortest Valid Sequence Mutation",
    "slug": "shortest-valid-sequence-mutation",
    "difficulty": "Medium",
    "tags": "Graph, BFS",
    "context": "A display stores eight symbols chosen from A, C, G and T. Change one position per command. Each resulting display must be on the approved list. Find the fewest commands from start to goal.",
    "examples": "Input\nACGTACGT\nTCGTACGA\nTCGTACGT TCGTACGA\nOutput\n2\nFirst change the leftmost symbol to T. Then change the rightmost symbol to A.",
    "solution": "Treat each approved display as a vertex. Explore one edit at a time in breadth-first order. Mark each newly discovered display immediately, since every command costs one step and the earliest arrival is optimal.",
    "timeComplexity": "O(B * L² * 4), L=8",
    "spaceComplexity": "O(B * L)",
    "pitfall": "The initial state is available for free. After a change, even the final display needs approval.",
    "followUp": "When would bidirectional BFS reduce the search?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int fewestChanges(String start, String end, String[] approved) {\n        Set<String> left = new HashSet<>(Arrays.asList(approved));\n        Queue<String> q = new ArrayDeque<>();\n        q.add(start);\n        left.remove(start);\n        int steps = 0;\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                String u = q.remove();\n                if (u.equals(end)) return steps;\n                char[] a = u.toCharArray();\n                for (int i = 0; i < a.length; i++) {\n                    char old = a[i];\n                    for (char c : new char[] { 'A', 'C', 'G', 'T' }) {\n                        a[i] = c;\n                        String v = new String(a);\n                        if (left.remove(v)) q.add(v);\n                    }\n                    a[i] = old;\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest Valid Sequence Mutation: what state or invariant makes the solution work?",
        "back": "Treat each approved display as a vertex. Explore one edit at a time in breadth-first order. Mark each newly discovered display immediately, since every command costs one step and the earliest arrival is optimal."
      },
      {
        "type": "Edge case",
        "front": "Shortest Valid Sequence Mutation: what implementation trap should you check before submitting?",
        "back": "The initial state is available for free. After a change, even the final display needs approval."
      },
      {
        "type": "Complexity",
        "front": "Shortest Valid Sequence Mutation: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(B * L² * 4), L=8. Space: O(B * L). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Shortest Valid Sequence Mutation: what result do you get on this input, and why?\nACGTACGT\nTCGTACGA\nTCGTACGT TCGTACGA",
        "back": "2\n\nFirst change the leftmost symbol to T. Then change the rightmost symbol to A."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.fewestChanges(\"AAAAAAAA\",\"AAAAAAAC\",new String[]{\"AAAAAAAC\"})!=1)throw new AssertionError();if(s.fewestChanges(\"AAAAAAAA\",\"AAAAAAAC\",new String[]{})!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-178",
    "number": 178,
    "title": "Shortest One-Letter Transformation",
    "slug": "shortest-one-letter-transformation",
    "difficulty": "Hard",
    "tags": "Graph, BFS",
    "context": "Build a word chain by changing exactly one letter at a time. Every word after the first must occur in the dictionary. Return the length in words of a shortest chain, or zero if none exists.",
    "examples": "Input\ncold\nwarm\ncord card ward warm worn\nOutput\n5\nThe chain cold, cord, card, ward, warm changes each of the four differing positions once.",
    "solution": "Explore one-character dictionary neighbors by BFS. Layer depth counts words, starting at one. Remove visited words on enqueue so each dictionary vertex is processed once.",
    "timeComplexity": "O(26 * N * L²), including Java string creation",
    "spaceComplexity": "O(N * L)",
    "pitfall": "Return word count rather than mutation count, and return zero if the target is absent.",
    "followUp": "Design wildcard buckets or bidirectional BFS; compare their memory costs.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int chainLength(String begin, String end, List<String> words) {\n        Set<String> left = new HashSet<>(words);\n        if (!left.contains(end)) return 0;\n        Queue<String> q = new ArrayDeque<>();\n        q.add(begin);\n        left.remove(begin);\n        int depth = 1;\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                String u = q.remove();\n                if (u.equals(end)) return depth;\n                char[] a = u.toCharArray();\n                for (int i = 0; i < a.length; i++) {\n                    char old = a[i];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        a[i] = c;\n                        String v = new String(a);\n                        if (left.remove(v)) q.add(v);\n                    }\n                    a[i] = old;\n                }\n            }\n            depth++;\n        }\n        return 0;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest One-Letter Transformation: what state or invariant makes the solution work?",
        "back": "Explore one-character dictionary neighbors by BFS. Layer depth counts words, starting at one. Remove visited words on enqueue so each dictionary vertex is processed once."
      },
      {
        "type": "Edge case",
        "front": "Shortest One-Letter Transformation: what implementation trap should you check before submitting?",
        "back": "Return word count rather than mutation count, and return zero if the target is absent."
      },
      {
        "type": "Complexity",
        "front": "Shortest One-Letter Transformation: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(26 * N * L²), including Java string creation. Space: O(N * L). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Shortest One-Letter Transformation: what result do you get on this input, and why?\ncold\nwarm\ncord card ward warm worn",
        "back": "5\n\nThe chain cold, cord, card, ward, warm changes each of the four differing positions once."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.chainLength(\"cat\",\"dog\",List.of(\"cot\",\"dot\",\"dog\"))!=4)throw new AssertionError();if(s.chainLength(\"cat\",\"dog\",List.of(\"cot\",\"dot\"))!=0)throw new AssertionError();"
  },
  {
    "id": "rc-179",
    "number": 179,
    "title": "Shortest Route with Board Portals",
    "slug": "shortest-route-with-board-portals",
    "difficulty": "Medium",
    "tags": "Graph, BFS, Coordinate mapping",
    "context": "Navigate a numbered square panel from cell 1 to cell n². Each action advances one to six labels. A destination with a redirect immediately sends you to its indicated label once. Minimize actions.",
    "examples": "Input\n[[-1,-1,-1],[-1,-1,-1],[-1,9,-1]]\nOutput\n1\nAdvance one position to cell 2. Its redirect takes you straight to cell 9.",
    "solution": "Search the numbered cells in layers. Map each possible advance into its row and column, follow the redirect once if present and enqueue the final cell of the action. Its first appearance determines the shortest distance.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n²)",
    "pitfall": "A redirect landing on another redirect ends the current action immediately. Do not follow the second one.",
    "followUp": "How could you report the actual advances on a shortest route?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int panelDistance(int[][] b) {\n        int n = b.length,\n            target = n * n;\n        boolean[] seen = new boolean[target + 1];\n        Queue<Integer> q = new ArrayDeque<>();\n        q.add(1);\n        seen[1] = true;\n        int rolls = 0;\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                int u = q.remove();\n                if (u == target) return rolls;\n                for (int v = u + 1; v <= Math.min(u + 6, target); v++) {\n                    int row = (v - 1) / n,\n                        col = (v - 1) % n;\n                    int jump = b[n - 1 - row][row % 2 == 0 ? col : n - 1 - col];\n                    int w = jump == -1 ? v : jump;\n                    if (!seen[w]) {\n                        seen[w] = true;\n                        q.add(w);\n                    }\n                }\n            }\n            rolls++;\n        }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest Route with Board Portals: what state or invariant makes the solution work?",
        "back": "Search the numbered cells in layers. Map each possible advance into its row and column, follow the redirect once if present and enqueue the final cell of the action. Its first appearance determines the shortest distance."
      },
      {
        "type": "Edge case",
        "front": "Shortest Route with Board Portals: what implementation trap should you check before submitting?",
        "back": "A redirect landing on another redirect ends the current action immediately. Do not follow the second one."
      },
      {
        "type": "Complexity",
        "front": "Shortest Route with Board Portals: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n²). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Shortest Route with Board Portals: what result do you get on this input, and why?\n[[-1,-1,-1],[-1,-1,-1],[-1,9,-1]]",
        "back": "1\n\nAdvance one position to cell 2. Its redirect takes you straight to cell 9."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.panelDistance(new int[][]{{-1,-1},{-1,-1}})!=1)throw new AssertionError();if(s.panelDistance(new int[][]{{-1,-1,-1},{-1,-1,-1},{-1,-1,-1}})!=2)throw new AssertionError();"
  },
  {
    "id": "rc-180",
    "number": 180,
    "title": "Dial Combination Search",
    "slug": "dial-combination-search",
    "difficulty": "Medium",
    "tags": "Graph, BFS",
    "context": "A four-digit display starts at 0000. Each press increments or decrements one digit modulo ten. Find the least number of presses to reach the target while avoiding every forbidden display.",
    "examples": "Input\n0001\n0002\nOutput\n4\nUse 0010, 0011 and 0012 before 0002. The direct two-press path would pass through 0001.",
    "solution": "BFS explores eight neighboring combinations per state. Use the forbidden set as a combined blocked/visited set; first arrival has minimum moves.",
    "timeComplexity": "O(10⁴) for fixed four-wheel lock",
    "spaceComplexity": "O(10⁴)",
    "pitfall": "Check whether the starting state is forbidden before accepting even target 0000.",
    "followUp": "Generalize the state-space size to w wheels with base b.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int displayMoves(String[] dead, String target) {\n        Set<String> seen = new HashSet<>(Arrays.asList(dead));\n        if (!seen.add(\"0000\")) return -1;\n        Queue<String> q = new ArrayDeque<>();\n        q.add(\"0000\");\n        int steps = 0;\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                String u = q.remove();\n                if (u.equals(target)) return steps;\n                char[] a = u.toCharArray();\n                for (int i = 0; i < 4; i++) {\n                    char old = a[i];\n                    for (int d : new int[] { -1, 1 }) {\n                        a[i] = (char) ('0' + ((old - '0' + d + 10) % 10));\n                        String v = new String(a);\n                        if (seen.add(v)) q.add(v);\n                    }\n                    a[i] = old;\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Dial Combination Search: what state or invariant makes the solution work?",
        "back": "BFS explores eight neighboring combinations per state. Use the forbidden set as a combined blocked/visited set; first arrival has minimum moves."
      },
      {
        "type": "Edge case",
        "front": "Dial Combination Search: what implementation trap should you check before submitting?",
        "back": "Check whether the starting state is forbidden before accepting even target 0000."
      },
      {
        "type": "Complexity",
        "front": "Dial Combination Search: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(10⁴) for fixed four-wheel lock. Space: O(10⁴). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Dial Combination Search: what result do you get on this input, and why?\n0001\n0002",
        "back": "4\n\nUse 0010, 0011 and 0012 before 0002. The direct two-press path would pass through 0001."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.displayMoves(new String[]{},\"0009\")!=1)throw new AssertionError();if(s.displayMoves(new String[]{\"0000\"},\"0000\")!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-181",
    "number": 181,
    "title": "Two-Color a Graph",
    "slug": "two-color-a-graph",
    "difficulty": "Medium",
    "tags": "Graph, Two-coloring",
    "context": "Assign one of two colors to every vertex of an undirected network. Can you make the endpoints of every edge different, even across disconnected components?",
    "examples": "Input\n[[1,3],[0,2],[1,3],[0,2],[]]\nOutput\ntrue\nAlternate colors around the four-cycle. The isolated vertex can use either color.",
    "solution": "BFS each uncolored component and assign opposite colors across edges. An equal-color edge is an odd-cycle contradiction; without contradictions the colors form the partition.",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "pitfall": "Start a traversal for every component, not only vertex zero.",
    "followUp": "How would you reconstruct an odd cycle as a failure certificate?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isBipartite(int[][] g) {\n        int[] c = new int[g.length];\n        for (int root = 0; root < g.length; root++) if (c[root] == 0) {\n            Queue<Integer> q = new ArrayDeque<>();\n            q.add(root);\n            c[root] = 1;\n            while (!q.isEmpty()) {\n                int u = q.remove();\n                for (int v : g[u]) {\n                    if (c[v] == c[u]) return false;\n                    if (c[v] == 0) {\n                        c[v] = -c[u];\n                        q.add(v);\n                    }\n                }\n            }\n        }\n        return true;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Two-Color a Graph: what state or invariant makes the solution work?",
        "back": "BFS each uncolored component and assign opposite colors across edges. An equal-color edge is an odd-cycle contradiction; without contradictions the colors form the partition."
      },
      {
        "type": "Edge case",
        "front": "Two-Color a Graph: what implementation trap should you check before submitting?",
        "back": "Start a traversal for every component, not only vertex zero."
      },
      {
        "type": "Complexity",
        "front": "Two-Color a Graph: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(V + E). Space: O(V). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Two-Color a Graph: what result do you get on this input, and why?\n[[1,3],[0,2],[1,3],[0,2],[]]",
        "back": "true\n\nAlternate colors around the four-cycle. The isolated vertex can use either color."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.isBipartite(new int[][]{{1},{0,2},{1}}))throw new AssertionError();if(s.isBipartite(new int[][]{{1,2},{0,2},{0,1}}))throw new AssertionError();"
  },
  {
    "id": "rc-182",
    "number": 182,
    "title": "Split Incompatible Pairs",
    "slug": "split-incompatible-pairs",
    "difficulty": "Medium",
    "tags": "Graph, Two-coloring",
    "context": "Split IDs 1 through n into two groups so that no listed conflict pair shares a group. Decide whether all conflicts can be honored.",
    "examples": "Input\n5\n[[1,4],[2,4],[2,5],[3,5]]\nOutput\ntrue\nPlacing 1, 2 and 3 together opposite 4 and 5 separates every listed pair.",
    "solution": "Construct an undirected dislike graph and two-color each component. Every processed edge enforces opposite colors, and a conflict proves no valid partition exists.",
    "timeComplexity": "O(n + dislikes.length)",
    "spaceComplexity": "O(n + dislikes.length)",
    "pitfall": "Input is one-indexed; allocate n+1 slots or translate consistently.",
    "followUp": "How would you return the actual groups when a solution exists?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean possibleBipartition(int n, int[][] edges) {\n        List<List<Integer>> g = new ArrayList<>();\n        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());\n        for (int[] e : edges) {\n            g.get(e[0]).add(e[1]);\n            g.get(e[1]).add(e[0]);\n        }\n        int[] c = new int[n + 1];\n        for (int r = 1; r <= n; r++) if (c[r] == 0) {\n            Queue<Integer> q = new ArrayDeque<>();\n            q.add(r);\n            c[r] = 1;\n            while (!q.isEmpty()) {\n                int u = q.remove();\n                for (int v : g.get(u)) {\n                    if (c[v] == c[u]) return false;\n                    if (c[v] == 0) {\n                        c[v] = -c[u];\n                        q.add(v);\n                    }\n                }\n            }\n        }\n        return true;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Split Incompatible Pairs: what state or invariant makes the solution work?",
        "back": "Construct an undirected dislike graph and two-color each component. Every processed edge enforces opposite colors, and a conflict proves no valid partition exists."
      },
      {
        "type": "Edge case",
        "front": "Split Incompatible Pairs: what implementation trap should you check before submitting?",
        "back": "Input is one-indexed; allocate n+1 slots or translate consistently."
      },
      {
        "type": "Complexity",
        "front": "Split Incompatible Pairs: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n + dislikes.length). Space: O(n + dislikes.length). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Split Incompatible Pairs: what result do you get on this input, and why?\n5\n[[1,4],[2,4],[2,5],[3,5]]",
        "back": "true\n\nPlacing 1, 2 and 3 together opposite 4 and 5 separates every listed pair."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.possibleBipartition(3,new int[][]{{1,2},{2,3}}))throw new AssertionError();if(s.possibleBipartition(3,new int[][]{{1,2},{2,3},{1,3}}))throw new AssertionError();"
  },
  {
    "id": "rc-183",
    "number": 183,
    "title": "Find the Extra Tree Edge",
    "slug": "find-the-extra-tree-edge",
    "difficulty": "Medium",
    "tags": "Graph, Union-find",
    "context": "One extra link was added to a tree on labels 1 through n. Find the latest listed link you can remove to recover a tree. Retain its input orientation.",
    "examples": "Input\n[[1,4],[2,4],[2,3],[1,3],[3,5]]\nOutput\n1 3\nThe path through 4 and 2 already joins 1 to 3. The final link to 5 must remain.",
    "solution": "Union endpoints in input order. A failed union identifies the edge closing the unique cycle; because its other cycle edges appeared earlier, it is the last removable cycle edge.",
    "timeComplexity": "O(n α(n))",
    "spaceComplexity": "O(n)",
    "pitfall": "Compare representatives, not immediate parents. Path compression alone does not make parent labels equal automatically.",
    "followUp": "How does the directed redundant-edge variant differ?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] findRedundantConnection(int[][] e) {\n        int[] p = new int[e.length + 1],\n            size = new int[p.length];\n        for (int i = 0; i < p.length; i++) {\n            p[i] = i;\n            size[i] = 1;\n        }\n        for (int[] a : e) {\n            int x = find(p, a[0]),\n                y = find(p, a[1]);\n            if (x == y) return a;\n            if (size[x] < size[y]) {\n                int t = x;\n                x = y;\n                y = t;\n            }\n            p[y] = x;\n            size[x] += size[y];\n        }\n        return new int[0];\n    }\n\n    private int find(int[] p, int x) {\n        while (p[x] != x) {\n            p[x] = p[p[x]];\n            x = p[x];\n        }\n        return x;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Find the Extra Tree Edge: what state or invariant makes the solution work?",
        "back": "Union endpoints in input order. A failed union identifies the edge closing the unique cycle; because its other cycle edges appeared earlier, it is the last removable cycle edge."
      },
      {
        "type": "Edge case",
        "front": "Find the Extra Tree Edge: what implementation trap should you check before submitting?",
        "back": "Compare representatives, not immediate parents. Path compression alone does not make parent labels equal automatically."
      },
      {
        "type": "Complexity",
        "front": "Find the Extra Tree Edge: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n α(n)). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Find the Extra Tree Edge: what result do you get on this input, and why?\n[[1,4],[2,4],[2,3],[1,3],[3,5]]",
        "back": "1 3\n\nThe path through 4 and 2 already joins 1 to 3. The final link to 5 must remain."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!Arrays.equals(s.findRedundantConnection(new int[][]{{1,2},{2,3},{1,3}}),new int[]{1,3}))throw new AssertionError();if(!Arrays.equals(s.findRedundantConnection(new int[][]{{1,2},{1,3},{2,3}}),new int[]{2,3}))throw new AssertionError();"
  },
  {
    "id": "rc-184",
    "number": 184,
    "title": "Minimum Cable Reassignments",
    "slug": "minimum-cable-reassignments",
    "difficulty": "Medium",
    "tags": "Graph, Union-find",
    "context": "A network technician can detach a cable and reconnect it between any two computers. Find the least number of cable moves needed for full connectivity. No extra cables are available.",
    "examples": "Input\n6\n[[0,2],[2,4],[0,4],[1,3],[3,5]]\nOutput\n1\nThe triangle among 0, 2 and 4 has a spare cable that can join the two groups.",
    "solution": "At least n-1 cables are necessary. If enough cables exist, count components with union-find; exactly components-1 spare cables can join them, because the remaining cables exceed a spanning forest by that amount.",
    "timeComplexity": "O(n + E α(n))",
    "spaceComplexity": "O(n)",
    "pitfall": "Check the total cable count before returning components-1; isolated vertices still count as components.",
    "followUp": "Prove why sufficient total cables guarantee enough redundant cables.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int makeConnected(int n, int[][] e) {\n        if (e.length < n - 1) return -1;\n        int[] p = new int[n],\n            sz = new int[n];\n        for (int i = 0; i < n; i++) {\n            p[i] = i;\n            sz[i] = 1;\n        }\n        int parts = n;\n        for (int[] a : e) {\n            int x = find(p, a[0]),\n                y = find(p, a[1]);\n            if (x != y) {\n                if (sz[x] < sz[y]) {\n                    int t = x;\n                    x = y;\n                    y = t;\n                }\n                p[y] = x;\n                sz[x] += sz[y];\n                parts--;\n            }\n        }\n        return parts - 1;\n    }\n\n    private int find(int[] p, int x) {\n        while (p[x] != x) {\n            p[x] = p[p[x]];\n            x = p[x];\n        }\n        return x;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Cable Reassignments: what state or invariant makes the solution work?",
        "back": "At least n-1 cables are necessary. If enough cables exist, count components with union-find; exactly components-1 spare cables can join them, because the remaining cables exceed a spanning forest by that amount."
      },
      {
        "type": "Edge case",
        "front": "Minimum Cable Reassignments: what implementation trap should you check before submitting?",
        "back": "Check the total cable count before returning components-1; isolated vertices still count as components."
      },
      {
        "type": "Complexity",
        "front": "Minimum Cable Reassignments: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n + E α(n)). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Minimum Cable Reassignments: what result do you get on this input, and why?\n6\n[[0,2],[2,4],[0,4],[1,3],[3,5]]",
        "back": "1\n\nThe triangle among 0, 2 and 4 has a spare cable that can join the two groups."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.makeConnected(4,new int[][]{{0,1},{1,2},{2,0}})!=1)throw new AssertionError();if(s.makeConnected(4,new int[][]{{0,1}})!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-185",
    "number": 185,
    "title": "Unify Records by Shared Email",
    "slug": "unify-records-by-shared-email",
    "difficulty": "Medium",
    "tags": "Graph, Union-find",
    "context": "Combine directory entries linked by a shared email, including indirect matches. Keep one name followed by the sorted set of addresses. Two identical names alone are insufficient evidence.",
    "examples": "Input\n[[\"Ira\",\"z@a\",\"m@b\"],[\"Ira\",\"b@c\",\"z@a\"],[\"Ira\",\"b@c\",\"d@a\"]]\nOutput\n[[\"Ira\",\"b@c\",\"d@a\",\"m@b\",\"z@a\"]]\nThe middle entry shares z@a with the first and b@c with the last, joining all three.",
    "solution": "Assign every email an owning account index and union accounts whenever an email repeats. Group emails by final representative, sort each group, and prepend the representative name.",
    "timeComplexity": "O(M α(A) + M log M), M=email occurrences, A=accounts",
    "spaceComplexity": "O(M + A)",
    "pitfall": "Do not merge solely by name; connectivity through shared emails is transitive.",
    "followUp": "How would you preserve original account IDs as provenance?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<String>> accountsMerge(List<List<String>> accounts) {\n        int n = accounts.size();\n        int[] p = new int[n],\n            sz = new int[n];\n        for (int i = 0; i < n; i++) {\n            p[i] = i;\n            sz[i] = 1;\n        }\n        Map<String, Integer> owner = new HashMap<>();\n        for (int i = 0; i < n; i++) for (\n            int j = 1;\n            j < accounts.get(i).size();\n            j++\n        ) {\n            String email = accounts.get(i).get(j);\n            Integer prev = owner.putIfAbsent(email, i);\n            if (prev != null) {\n                int a = find(p, i),\n                    b = find(p, prev);\n                if (a != b) {\n                    if (sz[a] < sz[b]) {\n                        int t = a;\n                        a = b;\n                        b = t;\n                    }\n                    p[b] = a;\n                    sz[a] += sz[b];\n                }\n            }\n        }\n        Map<Integer, List<String>> groups = new HashMap<>();\n        for (var e : owner.entrySet())\n            groups\n                .computeIfAbsent(find(p, e.getValue()), k -> new ArrayList<>())\n                .add(e.getKey());\n        List<List<String>> ans = new ArrayList<>();\n        for (var e : groups.entrySet()) {\n            Collections.sort(e.getValue());\n            e.getValue().add(0, accounts.get(e.getKey()).get(0));\n            ans.add(e.getValue());\n        }\n        return ans;\n    }\n\n    private int find(int[] p, int x) {\n        while (p[x] != x) {\n            p[x] = p[p[x]];\n            x = p[x];\n        }\n        return x;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Unify Records by Shared Email: what state or invariant makes the solution work?",
        "back": "Assign every email an owning account index and union accounts whenever an email repeats. Group emails by final representative, sort each group, and prepend the representative name."
      },
      {
        "type": "Edge case",
        "front": "Unify Records by Shared Email: what implementation trap should you check before submitting?",
        "back": "Do not merge solely by name; connectivity through shared emails is transitive."
      },
      {
        "type": "Complexity",
        "front": "Unify Records by Shared Email: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(M α(A) + M log M), M=email occurrences, A=accounts. Space: O(M + A). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Unify Records by Shared Email: what result do you get on this input, and why?\n[[\"Ira\",\"z@a\",\"m@b\"],[\"Ira\",\"b@c\",\"z@a\"],[\"Ira\",\"b@c\",\"d@a\"]]",
        "back": "[[\"Ira\",\"b@c\",\"d@a\",\"m@b\",\"z@a\"]]\n\nThe middle entry shares z@a with the first and b@c with the last, joining all three."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.accountsMerge(List.of(List.of(\"Ana\",\"a@x\",\"b@x\"),List.of(\"Ana\",\"b@x\",\"c@x\")));if(a.size()!=1||!a.get(0).equals(List.of(\"Ana\",\"a@x\",\"b@x\",\"c@x\")))throw new AssertionError();if(s.accountsMerge(List.of(List.of(\"Ana\",\"a@x\"),List.of(\"Ana\",\"b@x\"))).size()!=2)throw new AssertionError();"
  },
  {
    "id": "rc-186",
    "number": 186,
    "title": "Signal Arrival Times",
    "slug": "signal-arrival-times",
    "difficulty": "Medium",
    "tags": "Graph, Dijkstra",
    "context": "A message starts at k and travels through directed links with the listed delays. A receiver forwards immediately on every outgoing link. When will all nodes numbered 1 through n have a copy?",
    "examples": "Input\n[[3,1,6],[3,2,2],[2,1,1],[1,4,5]]\n4 3\nOutput\n8\nRouting through 2 reaches 1 at time 3. The last receiver, 4, gets the message at time 8.",
    "solution": "Dijkstra finalizes the smallest known arrival time because edge costs are nonnegative. Relax outgoing edges and skip stale queue entries; the maximum shortest distance is the total delay.",
    "timeComplexity": "O((V + E) log(V + E))",
    "spaceComplexity": "O(V + E)",
    "pitfall": "The answer is the maximum shortest arrival, not a sum of distances or a minimum spanning-tree weight.",
    "followUp": "Why would negative edges invalidate the greedy finalization?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int networkDelayTime(int[][] times, int n, int k) {\n        List<List<int[]>> g = new ArrayList<>();\n        for (int i = 0; i <= n; i++) g.add(new ArrayList<>());\n        for (int[] e : times) g.get(e[0]).add(new int[] { e[1], e[2] });\n        int[] d = new int[n + 1];\n        Arrays.fill(d, Integer.MAX_VALUE);\n        d[k] = 0;\n        PriorityQueue<int[]> q = new PriorityQueue<>(\n            Comparator.comparingInt(a -> a[1])\n        );\n        q.add(new int[] { k, 0 });\n        while (!q.isEmpty()) {\n            int[] u = q.remove();\n            if (u[1] != d[u[0]]) continue;\n            for (int[] e : g.get(u[0]))\n                if (d[e[0]] > u[1] + e[1]) {\n                    d[e[0]] = u[1] + e[1];\n                    q.add(new int[] { e[0], d[e[0]] });\n                }\n        }\n        int ans = 0;\n        for (int i = 1; i <= n; i++) {\n            if (d[i] == Integer.MAX_VALUE) return -1;\n            ans = Math.max(ans, d[i]);\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Signal Arrival Times: what state or invariant makes the solution work?",
        "back": "Dijkstra finalizes the smallest known arrival time because edge costs are nonnegative. Relax outgoing edges and skip stale queue entries; the maximum shortest distance is the total delay."
      },
      {
        "type": "Edge case",
        "front": "Signal Arrival Times: what implementation trap should you check before submitting?",
        "back": "The answer is the maximum shortest arrival, not a sum of distances or a minimum spanning-tree weight."
      },
      {
        "type": "Complexity",
        "front": "Signal Arrival Times: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O((V + E) log(V + E)). Space: O(V + E). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Signal Arrival Times: what result do you get on this input, and why?\n[[3,1,6],[3,2,2],[2,1,1],[1,4,5]]\n4 3",
        "back": "8\n\nRouting through 2 reaches 1 at time 3. The last receiver, 4, gets the message at time 8."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.networkDelayTime(new int[][]{{1,2,3},{2,3,4}},3,1)!=7)throw new AssertionError();if(s.networkDelayTime(new int[][]{{1,2,3}},3,1)!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-187",
    "number": 187,
    "title": "Lowest Fare with a Stop Limit",
    "slug": "lowest-fare-with-a-stop-limit",
    "difficulty": "Medium",
    "tags": "Graph, Bellman-Ford, Dynamic programming",
    "context": "Choose a route through directed flights with at most k intermediate cities. Return the lowest combined price between the requested endpoints or −1 if the stop limit rules out all routes.",
    "examples": "Input\n4\n[[0,1,26],[1,2,9],[2,3,18],[0,2,44],[0,3,85]]\n0 3 1\nOutput\n62\nGoing through 2 costs 44 + 18. The cheaper route through both 1 and 2 exceeds the stop limit.",
    "solution": "Run k+1 bounded Bellman-Ford rounds. Read only the previous distance array and write a clone, so round i represents routes using at most i edges.",
    "timeComplexity": "O((k + 1)(V + E))",
    "spaceComplexity": "O(V)",
    "pitfall": "In-place relaxation can use several flights in one round and violate the stop limit.",
    "followUp": "How would you reconstruct the optimal route while retaining the edge budget?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findCheapestPrice(\n        int n,\n        int[][] flights,\n        int src,\n        int dst,\n        int k\n    ) {\n        int inf = 1_000_000_000;\n        int[] d = new int[n];\n        Arrays.fill(d, inf);\n        d[src] = 0;\n        for (int i = 0; i <= k; i++) {\n            int[] next = d.clone();\n            for (int[] e : flights)\n                if (d[e[0]] != inf) next[e[1]] = Math.min(\n                    next[e[1]],\n                    d[e[0]] + e[2]\n                );\n            d = next;\n        }\n        return d[dst] == inf ? -1 : d[dst];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Lowest Fare with a Stop Limit: what state or invariant makes the solution work?",
        "back": "Run k+1 bounded Bellman-Ford rounds. Read only the previous distance array and write a clone, so round i represents routes using at most i edges."
      },
      {
        "type": "Edge case",
        "front": "Lowest Fare with a Stop Limit: what implementation trap should you check before submitting?",
        "back": "In-place relaxation can use several flights in one round and violate the stop limit."
      },
      {
        "type": "Complexity",
        "front": "Lowest Fare with a Stop Limit: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O((k + 1)(V + E)). Space: O(V). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Lowest Fare with a Stop Limit: what result do you get on this input, and why?\n4\n[[0,1,26],[1,2,9],[2,3,18],[0,2,44],[0,3,85]]\n0 3 1",
        "back": "62\n\nGoing through 2 costs 44 + 18. The cheaper route through both 1 and 2 exceeds the stop limit."
      }
    ],
    "testCode": "Solution s = new Solution();\nint[][] f={{0,1,3},{1,2,3},{0,2,9}};if(s.findCheapestPrice(3,f,0,2,0)!=9)throw new AssertionError();if(s.findCheapestPrice(3,f,0,2,1)!=6)throw new AssertionError();"
  },
  {
    "id": "rc-188",
    "number": 188,
    "title": "Connect Points by Manhattan Cost",
    "slug": "connect-points-by-manhattan-cost",
    "difficulty": "Medium",
    "tags": "Graph, Minimum spanning tree, Prim",
    "context": "Join all survey points into one network. A connection costs the Manhattan distance between its endpoints. Minimize the sum paid for the chosen connections.",
    "examples": "Input\n[[-2,1],[2,1],[2,4],[6,4]]\nOutput\n11\nLink consecutive listed points at costs 4, 3 and 4. No cheaper edge crosses either outer gap.",
    "solution": "Dense Prim keeps each unchosen point’s cheapest edge to the chosen set. Repeatedly add the minimum such point; the cut property guarantees a safe spanning-tree edge.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n)",
    "pitfall": "A shortest-path tree and a minimum spanning tree optimize different objectives.",
    "followUp": "When is Kruskal practical compared with this implicit dense graph?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minCostConnectPoints(int[][] p) {\n        int n = p.length,\n            ans = 0;\n        int[] best = new int[n];\n        Arrays.fill(best, Integer.MAX_VALUE);\n        best[0] = 0;\n        boolean[] used = new boolean[n];\n        for (int z = 0; z < n; z++) {\n            int u = -1;\n            for (int i = 0; i < n; i++) if (\n                !used[i] && (u == -1 || best[i] < best[u])\n            ) u = i;\n            used[u] = true;\n            ans += best[u];\n            for (int v = 0; v < n; v++) if (!used[v]) best[v] = Math.min(\n                best[v],\n                Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1])\n            );\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Connect Points by Manhattan Cost: what state or invariant makes the solution work?",
        "back": "Dense Prim keeps each unchosen point’s cheapest edge to the chosen set. Repeatedly add the minimum such point; the cut property guarantees a safe spanning-tree edge."
      },
      {
        "type": "Edge case",
        "front": "Connect Points by Manhattan Cost: what implementation trap should you check before submitting?",
        "back": "A shortest-path tree and a minimum spanning tree optimize different objectives."
      },
      {
        "type": "Complexity",
        "front": "Connect Points by Manhattan Cost: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Connect Points by Manhattan Cost: what result do you get on this input, and why?\n[[-2,1],[2,1],[2,4],[6,4]]",
        "back": "11\n\nLink consecutive listed points at costs 4, 3 and 4. No cheaper edge crosses either outer gap."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minCostConnectPoints(new int[][]{{0,0},{2,0},{2,3}})!=5)throw new AssertionError();if(s.minCostConnectPoints(new int[][]{{4,7}})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-189",
    "number": 189,
    "title": "Minimum Bottleneck Grid Route",
    "slug": "minimum-bottleneck-grid-route",
    "difficulty": "Medium",
    "tags": "Graph, Dijkstra, Minimax",
    "context": "Walk from the upper left corner of an elevation grid to the lower right using shared edges. Rate a route by its largest single change in height. Find the lowest possible rating.",
    "examples": "Input\n[[3,10,8],[5,6,9]]\nOutput\n3\nFollowing 3, 5, 6, 9 costs at most 3 per step. A limit of 2 leaves the last column unreachable.",
    "solution": "Use Dijkstra with path extension max(current effort, edge difference). This cost never decreases when extending a path, so extracting the smallest effort safely finalizes a cell.",
    "timeComplexity": "O(rows * cols * log(rows * cols))",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "Relax using max, not addition; the objective is a bottleneck, not total elevation change.",
    "followUp": "Compare binary-search plus reachability with union-find over sorted edges.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minimumEffortPath(int[][] h) {\n        int m = h.length,\n            n = h[0].length;\n        int[][] dist = new int[m][n];\n        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);\n        dist[0][0] = 0;\n        PriorityQueue<int[]> q = new PriorityQueue<>(\n            Comparator.comparingInt(a -> a[2])\n        );\n        q.add(new int[] { 0, 0, 0 });\n        int[] d = { 1, 0, -1, 0, 1 };\n        while (!q.isEmpty()) {\n            int[] u = q.remove();\n            if (u[2] != dist[u[0]][u[1]]) continue;\n            if (u[0] == m - 1 && u[1] == n - 1) return u[2];\n            for (int k = 0; k < 4; k++) {\n                int r = u[0] + d[k],\n                    c = u[1] + d[k + 1];\n                if (r >= 0 && r < m && c >= 0 && c < n) {\n                    int v = Math.max(u[2], Math.abs(h[r][c] - h[u[0]][u[1]]));\n                    if (v < dist[r][c]) {\n                        dist[r][c] = v;\n                        q.add(new int[] { r, c, v });\n                    }\n                }\n            }\n        }\n        return 0;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Bottleneck Grid Route: what state or invariant makes the solution work?",
        "back": "Use Dijkstra with path extension max(current effort, edge difference). This cost never decreases when extending a path, so extracting the smallest effort safely finalizes a cell."
      },
      {
        "type": "Edge case",
        "front": "Minimum Bottleneck Grid Route: what implementation trap should you check before submitting?",
        "back": "Relax using max, not addition; the objective is a bottleneck, not total elevation change."
      },
      {
        "type": "Complexity",
        "front": "Minimum Bottleneck Grid Route: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols * log(rows * cols)). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Minimum Bottleneck Grid Route: what result do you get on this input, and why?\n[[3,10,8],[5,6,9]]",
        "back": "3\n\nFollowing 3, 5, 6, 9 costs at most 3 per step. A limit of 2 leaves the last column unreachable."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minimumEffortPath(new int[][]{{1,4},{2,3}})!=1)throw new AssertionError();if(s.minimumEffortPath(new int[][]{{8}})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-190",
    "number": 190,
    "title": "Enumerate Directed Routes",
    "slug": "enumerate-directed-routes",
    "difficulty": "Medium",
    "tags": "Graph, DAG, Backtracking",
    "context": "Enumerate every route from node 0 to the last node of a directed acyclic graph. Treat two different sequences of visited nodes as different routes.",
    "examples": "Input\n[[1,3],[2],[3],[]]\nOutput\n[[0,1,2,3],[0,3]]\nOne route takes the direct edge to 3. The other passes through both intermediate nodes.",
    "solution": "Backtrack with the current path. Append a neighbor, explore its suffixes, and remove it. The DAG assumption prevents cycles; copy a path only at the target.",
    "timeComplexity": "O(total emitted path length + explored prefixes), O(n * 2^n) upper bound",
    "spaceComplexity": "O(n) working recursion, plus output",
    "pitfall": "A global visited set loses valid paths that share a suffix.",
    "followUp": "How would you count paths without materializing them?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> allPathsSourceTarget(int[][] g) {\n        List<List<Integer>> ans = new ArrayList<>();\n        List<Integer> path = new ArrayList<>();\n        path.add(0);\n        dfs(0, g, path, ans);\n        return ans;\n    }\n\n    private void dfs(\n        int u,\n        int[][] g,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (u == g.length - 1) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int v : g[u]) {\n            p.add(v);\n            dfs(v, g, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Enumerate Directed Routes: what state or invariant makes the solution work?",
        "back": "Backtrack with the current path. Append a neighbor, explore its suffixes, and remove it. The DAG assumption prevents cycles; copy a path only at the target."
      },
      {
        "type": "Edge case",
        "front": "Enumerate Directed Routes: what implementation trap should you check before submitting?",
        "back": "A global visited set loses valid paths that share a suffix."
      },
      {
        "type": "Complexity",
        "front": "Enumerate Directed Routes: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(total emitted path length + explored prefixes), O(n * 2^n) upper bound. Space: O(n) working recursion, plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Enumerate Directed Routes: what result do you get on this input, and why?\n[[1,3],[2],[3],[]]",
        "back": "[[0,1,2,3],[0,3]]\n\nOne route takes the direct edge to 3. The other passes through both intermediate nodes."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.allPathsSourceTarget(new int[][]{{1,2},{3},{3},{}});if(a.size()!=2||!a.contains(List.of(0,2,3)))throw new AssertionError();if(!s.allPathsSourceTarget(new int[][]{{1},{}}).equals(List.of(List.of(0,1))))throw new AssertionError();"
  },
  {
    "id": "rc-191",
    "number": 191,
    "title": "Shortest Eight-Way Grid Route",
    "slug": "shortest-eight-way-grid-route",
    "difficulty": "Medium",
    "tags": "Graph, BFS, Grid",
    "context": "In a square grid, 0 permits travel and 1 blocks it. From the top left, find a route visiting the fewest cells to the bottom right. Steps may cross an edge or a corner.",
    "examples": "Input\n000\n110\n000\nOutput\n4\nThe route right, diagonally down-right, down visits four cells. The central obstacle prevents a shorter route.",
    "solution": "BFS over open cells counts layers from one. The first destination visit is shortest because every allowed move costs one.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n²)",
    "pitfall": "This problem allows diagonals and counts cells, unlike four-direction problems that count edges.",
    "followUp": "What heuristic would an A* implementation use for eight-direction unit movement?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int shortestPathBinaryMatrix(int[][] g) {\n        int n = g.length;\n        if (g[0][0] != 0 || g[n - 1][n - 1] != 0) return -1;\n        Queue<Integer> q = new ArrayDeque<>();\n        q.add(0);\n        g[0][0] = 1;\n        int len = 1;\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                int u = q.remove(),\n                    r = u / n,\n                    c = u % n;\n                if (r == n - 1 && c == n - 1) return len;\n                for (int dr = -1; dr <= 1; dr++) for (\n                    int dc = -1;\n                    dc <= 1;\n                    dc++\n                ) {\n                    int a = r + dr,\n                        b = c + dc;\n                    if (a >= 0 && a < n && b >= 0 && b < n && g[a][b] == 0) {\n                        g[a][b] = 1;\n                        q.add(a * n + b);\n                    }\n                }\n            }\n            len++;\n        }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shortest Eight-Way Grid Route: what state or invariant makes the solution work?",
        "back": "BFS over open cells counts layers from one. The first destination visit is shortest because every allowed move costs one."
      },
      {
        "type": "Edge case",
        "front": "Shortest Eight-Way Grid Route: what implementation trap should you check before submitting?",
        "back": "This problem allows diagonals and counts cells, unlike four-direction problems that count edges."
      },
      {
        "type": "Complexity",
        "front": "Shortest Eight-Way Grid Route: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n²). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Shortest Eight-Way Grid Route: what result do you get on this input, and why?\n000\n110\n000",
        "back": "4\n\nThe route right, diagonally down-right, down visits four cells. The central obstacle prevents a shorter route."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.shortestPathBinaryMatrix(new int[][]{{0,1},{1,0}})!=2)throw new AssertionError();if(s.shortestPathBinaryMatrix(new int[][]{{1}})!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-192",
    "number": 192,
    "title": "Nearest Maze Boundary",
    "slug": "nearest-maze-boundary",
    "difficulty": "Medium",
    "tags": "Graph, BFS, Grid",
    "context": "From the marked start in a maze, reach any other boundary cell using the fewest horizontal or vertical moves. Walk only on dots. Plus signs are walls and the start cannot be an exit.",
    "examples": "Input\n+++.+\n+...+\n+++++\n1 1\nOutput\n3\nMove right twice along the middle corridor and then up to the only open edge.",
    "solution": "BFS from the entrance and test boundary status after at least one step. Mark cells on enqueue; the first eligible boundary cell is the closest exit.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "Exclude the entrance even when it lies on the boundary; preserve this distinction before marking cells.",
    "followUp": "How would multiple entrances be handled in one traversal?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int nearestExit(char[][] maze, int[] entrance) {\n        int m = maze.length,\n            n = maze[0].length;\n        Queue<Integer> q = new ArrayDeque<>();\n        q.add(entrance[0] * n + entrance[1]);\n        maze[entrance[0]][entrance[1]] = '+';\n        int steps = 0;\n        int[] d = { 1, 0, -1, 0, 1 };\n        while (!q.isEmpty()) {\n            int z = q.size();\n            while (z-- > 0) {\n                int u = q.remove(),\n                    r = u / n,\n                    c = u % n;\n                if (\n                    steps > 0 && (r == 0 || c == 0 || r == m - 1 || c == n - 1)\n                ) return steps;\n                for (int k = 0; k < 4; k++) {\n                    int a = r + d[k],\n                        b = c + d[k + 1];\n                    if (\n                        a >= 0 && a < m && b >= 0 && b < n && maze[a][b] == '.'\n                    ) {\n                        maze[a][b] = '+';\n                        q.add(a * n + b);\n                    }\n                }\n            }\n            steps++;\n        }\n        return -1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Nearest Maze Boundary: what state or invariant makes the solution work?",
        "back": "BFS from the entrance and test boundary status after at least one step. Mark cells on enqueue; the first eligible boundary cell is the closest exit."
      },
      {
        "type": "Edge case",
        "front": "Nearest Maze Boundary: what implementation trap should you check before submitting?",
        "back": "Exclude the entrance even when it lies on the boundary; preserve this distinction before marking cells."
      },
      {
        "type": "Complexity",
        "front": "Nearest Maze Boundary: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Nearest Maze Boundary: what result do you get on this input, and why?\n+++.+\n+...+\n+++++\n1 1",
        "back": "3\n\nMove right twice along the middle corridor and then up to the only open edge."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.nearestExit(new char[][]{{'.','.','.'}},new int[]{0,1})!=1)throw new AssertionError();if(s.nearestExit(new char[][]{{'.'}},new int[]{0,0})!=-1)throw new AssertionError();"
  },
  {
    "id": "rc-193",
    "number": 193,
    "title": "Drainage to Opposite Borders",
    "slug": "drainage-to-opposite-borders",
    "difficulty": "Medium",
    "tags": "Graph, Reverse reachability",
    "context": "A drainage tray has two collectors. One covers the top and left edges, the other the bottom and right. Find cells from which each collector can be reached by moving to equal or lower edge neighbors.",
    "examples": "Input\n[[9,5],[6,2]]\nOutput\n[[0,0],[0,1],[1,0]]\nThe two side corners already touch both collectors. The high corner drains toward either, while 2 cannot climb out.",
    "solution": "Work backward from one collector, visiting neighbors at least as high as the current cell. Repeat from the other collector. A marked cell has a downhill or level path to the corresponding edge, so report the intersection of the two sets.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "In the reversed traversal, compare neighbor >= current; using <= explores the wrong direction.",
    "followUp": "How would you handle three collectors placed at arbitrary edges?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> sharedDrainage(int[][] h) {\n        int m = h.length,\n            n = h[0].length;\n        boolean[][] p = new boolean[m][n],\n            a = new boolean[m][n];\n        Queue<Integer> pq = new ArrayDeque<>(),\n            aq = new ArrayDeque<>();\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {\n            if (r == 0 || c == 0) {\n                p[r][c] = true;\n                pq.add(r * n + c);\n            }\n            if (r == m - 1 || c == n - 1) {\n                a[r][c] = true;\n                aq.add(r * n + c);\n            }\n        }\n        flood(h, p, pq);\n        flood(h, a, aq);\n        List<List<Integer>> ans = new ArrayList<>();\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (\n            p[r][c] && a[r][c]\n        ) ans.add(List.of(r, c));\n        return ans;\n    }\n\n    private void flood(int[][] h, boolean[][] seen, Queue<Integer> q) {\n        int m = h.length,\n            n = h[0].length;\n        int[] d = { 1, 0, -1, 0, 1 };\n        while (!q.isEmpty()) {\n            int u = q.remove(),\n                r = u / n,\n                c = u % n;\n            for (int k = 0; k < 4; k++) {\n                int x = r + d[k],\n                    y = c + d[k + 1];\n                if (\n                    x >= 0 &&\n                    x < m &&\n                    y >= 0 &&\n                    y < n &&\n                    !seen[x][y] &&\n                    h[x][y] >= h[r][c]\n                ) {\n                    seen[x][y] = true;\n                    q.add(x * n + y);\n                }\n            }\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Drainage to Opposite Borders: what state or invariant makes the solution work?",
        "back": "Work backward from one collector, visiting neighbors at least as high as the current cell. Repeat from the other collector. A marked cell has a downhill or level path to the corresponding edge, so report the intersection of the two sets."
      },
      {
        "type": "Edge case",
        "front": "Drainage to Opposite Borders: what implementation trap should you check before submitting?",
        "back": "In the reversed traversal, compare neighbor >= current; using <= explores the wrong direction."
      },
      {
        "type": "Complexity",
        "front": "Drainage to Opposite Borders: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Drainage to Opposite Borders: what result do you get on this input, and why?\n[[9,5],[6,2]]",
        "back": "[[0,0],[0,1],[1,0]]\n\nThe two side corners already touch both collectors. The high corner drains toward either, while 2 cannot climb out."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.sharedDrainage(new int[][]{{1,2},{4,3}}).size()!=3)throw new AssertionError();if(!s.sharedDrainage(new int[][]{{9}}).equals(List.of(List.of(0,0))))throw new AssertionError();"
  },
  {
    "id": "rc-194",
    "number": 194,
    "title": "Largest Connected Land Region",
    "slug": "largest-connected-land-region",
    "difficulty": "Medium",
    "tags": "Graph, Flood fill",
    "context": "Measure the largest connected patch of land on a survey grid. Ones mark land and zeros mark water. Count cells connected by a sequence of horizontal or vertical land steps, returning zero for no land.",
    "examples": "Input\n1011\n1010\n0011\nOutput\n5\nThe right patch contains two cells at the top, one in the middle and two at the bottom.",
    "solution": "Flood each unseen land component, counting removed land cells. Track the maximum component count. Mark on enqueue to count each cell once.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "Diagonal cells belong to separate components unless connected through side neighbors.",
    "followUp": "How would you also report the component’s bounding rectangle?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxAreaOfIsland(int[][] g) {\n        int m = g.length,\n            n = g[0].length,\n            ans = 0;\n        int[] d = { 1, 0, -1, 0, 1 };\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (\n            g[r][c] == 1\n        ) {\n            Queue<Integer> q = new ArrayDeque<>();\n            q.add(r * n + c);\n            g[r][c] = 0;\n            int area = 0;\n            while (!q.isEmpty()) {\n                int u = q.remove();\n                area++;\n                for (int k = 0; k < 4; k++) {\n                    int x = u / n + d[k],\n                        y = (u % n) + d[k + 1];\n                    if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] == 1) {\n                        g[x][y] = 0;\n                        q.add(x * n + y);\n                    }\n                }\n            }\n            ans = Math.max(ans, area);\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Largest Connected Land Region: what state or invariant makes the solution work?",
        "back": "Flood each unseen land component, counting removed land cells. Track the maximum component count. Mark on enqueue to count each cell once."
      },
      {
        "type": "Edge case",
        "front": "Largest Connected Land Region: what implementation trap should you check before submitting?",
        "back": "Diagonal cells belong to separate components unless connected through side neighbors."
      },
      {
        "type": "Complexity",
        "front": "Largest Connected Land Region: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Largest Connected Land Region: what result do you get on this input, and why?\n1011\n1010\n0011",
        "back": "5\n\nThe right patch contains two cells at the top, one in the middle and two at the bottom."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxAreaOfIsland(new int[][]{{1,1,0},{0,1,0},{1,0,1}})!=3)throw new AssertionError();if(s.maxAreaOfIsland(new int[][]{{0}})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-195",
    "number": 195,
    "title": "Coastline Length",
    "slug": "coastline-length",
    "difficulty": "Easy",
    "tags": "Grid, Counting",
    "context": "A single lake-free landmass occupies the ones of a binary map. Measure its boundary by counting land edges beside water or outside the map.",
    "examples": "Input\n0110\n1110\n0100\nOutput\n12\nSix cells supply 24 edges before joining. Six shared sides remove two edges each.",
    "solution": "Add four for each land cell, then subtract two for each land neighbor above or to the left. Each shared edge is seen once and removes two exposed sides.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(1)",
    "pitfall": "If you inspect all four neighbors, subtract one per shared side rather than two, or edges are double-subtracted.",
    "followUp": "Would the same formula include shorelines around internal lakes?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int islandPerimeter(int[][] g) {\n        int ans = 0;\n        for (int r = 0; r < g.length; r++) for (\n            int c = 0;\n            c < g[0].length;\n            c++\n        ) if (g[r][c] == 1) {\n            ans += 4;\n            if (r > 0 && g[r - 1][c] == 1) ans -= 2;\n            if (c > 0 && g[r][c - 1] == 1) ans -= 2;\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Coastline Length: what state or invariant makes the solution work?",
        "back": "Add four for each land cell, then subtract two for each land neighbor above or to the left. Each shared edge is seen once and removes two exposed sides."
      },
      {
        "type": "Edge case",
        "front": "Coastline Length: what implementation trap should you check before submitting?",
        "back": "If you inspect all four neighbors, subtract one per shared side rather than two, or edges are double-subtracted."
      },
      {
        "type": "Complexity",
        "front": "Coastline Length: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Coastline Length: what result do you get on this input, and why?\n0110\n1110\n0100",
        "back": "12\n\nSix cells supply 24 edges before joining. Six shared sides remove two edges each."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.islandPerimeter(new int[][]{{1,1}})!=6)throw new AssertionError();if(s.islandPerimeter(new int[][]{{1}})!=4)throw new AssertionError();"
  },
  {
    "id": "rc-196",
    "number": 196,
    "title": "Keypad Word Generator",
    "slug": "keypad-word-generator",
    "difficulty": "Medium",
    "tags": "Backtracking, Cartesian product",
    "context": "A keypad emits one letter per digit, using digits 2 through 9. List every possible text in digit order. Return an empty list for an empty dial sequence.",
    "examples": "Input\n58\nOutput\njt ju jv kt ku kv lt lu lv\nChoose j, k or l for the first position and t, u or v for the second. The choices multiply to nine.",
    "solution": "At position i choose each letter mapped to digit i, recurse, then remove it. A full-length path contains exactly one choice for every position.",
    "timeComplexity": "O(L * 4^L)",
    "spaceComplexity": "O(L) working space plus output",
    "pitfall": "Empty digits have no combinations in this API, not a list containing the empty string.",
    "followUp": "How would you stream combinations instead of storing all of them?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    private final String[] keys = {\n        \"\",\n        \"\",\n        \"abc\",\n        \"def\",\n        \"ghi\",\n        \"jkl\",\n        \"mno\",\n        \"pqrs\",\n        \"tuv\",\n        \"wxyz\",\n    };\n\n    public List<String> letterCombinations(String digits) {\n        List<String> ans = new ArrayList<>();\n        if (!digits.isEmpty()) dfs(digits, 0, new StringBuilder(), ans);\n        return ans;\n    }\n\n    private void dfs(String d, int i, StringBuilder p, List<String> a) {\n        if (i == d.length()) {\n            a.add(p.toString());\n            return;\n        }\n        for (char c : keys[d.charAt(i) - '0'].toCharArray()) {\n            p.append(c);\n            dfs(d, i + 1, p, a);\n            p.deleteCharAt(p.length() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Keypad Word Generator: what state or invariant makes the solution work?",
        "back": "At position i choose each letter mapped to digit i, recurse, then remove it. A full-length path contains exactly one choice for every position."
      },
      {
        "type": "Edge case",
        "front": "Keypad Word Generator: what implementation trap should you check before submitting?",
        "back": "Empty digits have no combinations in this API, not a list containing the empty string."
      },
      {
        "type": "Complexity",
        "front": "Keypad Word Generator: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(L * 4^L). Space: O(L) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Keypad Word Generator: what result do you get on this input, and why?\n58",
        "back": "jt ju jv kt ku kv lt lu lv\n\nChoose j, k or l for the first position and t, u or v for the second. The choices multiply to nine."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.letterCombinations(\"27\");if(a.size()!=12||!a.contains(\"cs\"))throw new AssertionError();if(!s.letterCombinations(\"\").isEmpty())throw new AssertionError();"
  },
  {
    "id": "rc-197",
    "number": 197,
    "title": "Reusable Values for a Target",
    "slug": "reusable-values-for-a-target",
    "difficulty": "Medium",
    "tags": "Backtracking, Unbounded choices",
    "context": "Given distinct positive integers and a target, list all unique combinations that sum to the target. Each value may be used any number of times. Reordering the same values does not create a new combination.",
    "examples": "Input\n4 6 9\n18\nOutput\n[[4,4,4,6],[6,6,6],[9,9]]\nUsing a 9 requires another 9 because every other size is even. Without nines there are two options.",
    "solution": "Sort candidates and recurse with a minimum allowed index. Choosing i recurses at i again to allow reuse. Nondecreasing choices give one canonical ordering per combination.",
    "timeComplexity": "O(n^(T/min + 1)) coarse upper bound, plus output",
    "spaceComplexity": "O(T/min) recursion plus output",
    "pitfall": "Use index i for reuse; i+1 would silently change the problem to single-use candidates.",
    "followUp": "What pruning relies on candidates being strictly positive?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> combinationSum(int[] a, int target) {\n        Arrays.sort(a);\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, 0, target, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        int start,\n        int left,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (left == 0) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int i = start; i < a.length && a[i] <= left; i++) {\n            p.add(a[i]);\n            dfs(a, i, left - a[i], p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Reusable Values for a Target: what state or invariant makes the solution work?",
        "back": "Sort candidates and recurse with a minimum allowed index. Choosing i recurses at i again to allow reuse. Nondecreasing choices give one canonical ordering per combination."
      },
      {
        "type": "Edge case",
        "front": "Reusable Values for a Target: what implementation trap should you check before submitting?",
        "back": "Use index i for reuse; i+1 would silently change the problem to single-use candidates."
      },
      {
        "type": "Complexity",
        "front": "Reusable Values for a Target: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n^(T/min + 1)) coarse upper bound, plus output. Space: O(T/min) recursion plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Reusable Values for a Target: what result do you get on this input, and why?\n4 6 9\n18",
        "back": "[[4,4,4,6],[6,6,6],[9,9]]\n\nUsing a 9 requires another 9 because every other size is even. Without nines there are two options."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.combinationSum(new int[]{2,5},7).equals(List.of(List.of(2,5))))throw new AssertionError();if(!s.combinationSum(new int[]{2,5},3).isEmpty())throw new AssertionError();"
  },
  {
    "id": "rc-198",
    "number": 198,
    "title": "Single-Use Values for a Target",
    "slug": "single-use-values-for-a-target",
    "difficulty": "Medium",
    "tags": "Backtracking, Duplicate handling",
    "context": "From a batch of positive weights, select entries totaling the requested weight. Each entry is available once. Report each sorted set of chosen values with multiplicity only once.",
    "examples": "Input\n3 4 3 7 1\n7\nOutput\n[[1,3,3],[3,4],[7]]\nEither copy of 3 can join 4 but both give the same combination. The two threes can also join 1.",
    "solution": "Sort, advance to i+1 after choosing an element, and skip equal values only among siblings at the same recursion depth. This removes duplicate combinations while allowing repeated values from distinct positions.",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n) working space plus output",
    "pitfall": "The duplicate check is i>start, not i>0; otherwise a valid pair of equal numbers is forbidden.",
    "followUp": "Compare the recursion state with unlimited reuse in Combination Sum.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> combinationSum2(int[] a, int target) {\n        Arrays.sort(a);\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, 0, target, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        int start,\n        int left,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (left == 0) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int i = start; i < a.length && a[i] <= left; i++) {\n            if (i > start && a[i] == a[i - 1]) continue;\n            p.add(a[i]);\n            dfs(a, i + 1, left - a[i], p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Single-Use Values for a Target: what state or invariant makes the solution work?",
        "back": "Sort, advance to i+1 after choosing an element, and skip equal values only among siblings at the same recursion depth. This removes duplicate combinations while allowing repeated values from distinct positions."
      },
      {
        "type": "Edge case",
        "front": "Single-Use Values for a Target: what implementation trap should you check before submitting?",
        "back": "The duplicate check is i>start, not i>0; otherwise a valid pair of equal numbers is forbidden."
      },
      {
        "type": "Complexity",
        "front": "Single-Use Values for a Target: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * 2^n). Space: O(n) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Single-Use Values for a Target: what result do you get on this input, and why?\n3 4 3 7 1\n7",
        "back": "[[1,3,3],[3,4],[7]]\n\nEither copy of 3 can join 4 but both give the same combination. The two threes can also join 1."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.combinationSum2(new int[]{1,1,2},2);if(a.size()!=2||!a.contains(List.of(1,1))||!a.contains(List.of(2)))throw new AssertionError();if(!s.combinationSum2(new int[]{3},2).isEmpty())throw new AssertionError();"
  },
  {
    "id": "rc-199",
    "number": 199,
    "title": "Enumerate Distinct-Value Orders",
    "slug": "enumerate-distinct-value-orders",
    "difficulty": "Medium",
    "tags": "Backtracking, Permutations",
    "context": "Given an array of distinct integers, generate every possible ordering of the elements. Each ordering must use every element exactly once.",
    "examples": "Input\n-4 7\nOutput\n[[-4,7],[7,-4]]\nEach job can run first. That choice determines the remaining slot.",
    "solution": "Track used indices and choose any unused element for the next slot. Backtrack the chosen index and copy the completed path; each root-to-leaf path is one permutation.",
    "timeComplexity": "O(n * n!)",
    "spaceComplexity": "O(n) working space plus output",
    "pitfall": "Store a copy of each full path; storing the mutable path itself corrupts all results.",
    "followUp": "Can you generate permutations in place with swaps?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> permute(int[] a) {\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, new boolean[a.length], new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        boolean[] used,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (p.size() == a.length) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int i = 0; i < a.length; i++) if (!used[i]) {\n            used[i] = true;\n            p.add(a[i]);\n            dfs(a, used, p, ans);\n            p.remove(p.size() - 1);\n            used[i] = false;\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Enumerate Distinct-Value Orders: what state or invariant makes the solution work?",
        "back": "Track used indices and choose any unused element for the next slot. Backtrack the chosen index and copy the completed path; each root-to-leaf path is one permutation."
      },
      {
        "type": "Edge case",
        "front": "Enumerate Distinct-Value Orders: what implementation trap should you check before submitting?",
        "back": "Store a copy of each full path; storing the mutable path itself corrupts all results."
      },
      {
        "type": "Complexity",
        "front": "Enumerate Distinct-Value Orders: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * n!). Space: O(n) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Enumerate Distinct-Value Orders: what result do you get on this input, and why?\n-4 7",
        "back": "[[-4,7],[7,-4]]\n\nEach job can run first. That choice determines the remaining slot."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.permute(new int[]{4,7});if(a.size()!=2||!a.contains(List.of(7,4)))throw new AssertionError();if(!s.permute(new int[]{4}).equals(List.of(List.of(4))))throw new AssertionError();"
  },
  {
    "id": "rc-200",
    "number": 200,
    "title": "Enumerate Orders with Ties",
    "slug": "enumerate-orders-with-ties",
    "difficulty": "Medium",
    "tags": "Backtracking, Duplicate handling",
    "context": "List the possible sequences formed by rearranging a batch containing repeated labels. Exchanging two copies of the same label must not produce a duplicate sequence.",
    "examples": "Input\n4 9 9\nOutput\n[[4,9,9],[9,4,9],[9,9,4]]\nThere are three choices for the position of 4. Both remaining slots must hold 9.",
    "solution": "Sort and track used positions. Skip a duplicate value when its previous equal position is unused, enforcing a canonical order among indistinguishable copies at each depth.",
    "timeComplexity": "O(n * n!) upper bound",
    "spaceComplexity": "O(n) working space plus output",
    "pitfall": "The duplicate guard checks !used[i-1]; equal values already on the current path must remain selectable.",
    "followUp": "How would a value-to-count map express the same search?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> permuteUnique(int[] a) {\n        Arrays.sort(a);\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, new boolean[a.length], new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        boolean[] used,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (p.size() == a.length) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int i = 0; i < a.length; i++) {\n            if (\n                used[i] || (i > 0 && a[i] == a[i - 1] && !used[i - 1])\n            ) continue;\n            used[i] = true;\n            p.add(a[i]);\n            dfs(a, used, p, ans);\n            p.remove(p.size() - 1);\n            used[i] = false;\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Enumerate Orders with Ties: what state or invariant makes the solution work?",
        "back": "Sort and track used positions. Skip a duplicate value when its previous equal position is unused, enforcing a canonical order among indistinguishable copies at each depth."
      },
      {
        "type": "Edge case",
        "front": "Enumerate Orders with Ties: what implementation trap should you check before submitting?",
        "back": "The duplicate guard checks !used[i-1]; equal values already on the current path must remain selectable."
      },
      {
        "type": "Complexity",
        "front": "Enumerate Orders with Ties: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * n!) upper bound. Space: O(n) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Enumerate Orders with Ties: what result do you get on this input, and why?\n4 9 9",
        "back": "[[4,9,9],[9,4,9],[9,9,4]]\n\nThere are three choices for the position of 4. Both remaining slots must hold 9."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.permuteUnique(new int[]{1,1,2});if(a.size()!=3||new HashSet<>(a).size()!=3)throw new AssertionError();if(!s.permuteUnique(new int[]{2,2}).equals(List.of(List.of(2,2))))throw new AssertionError();"
  },
  {
    "id": "rc-201",
    "number": 201,
    "title": "Choose a Fixed-Size Group",
    "slug": "choose-a-fixed-size-group",
    "difficulty": "Medium",
    "tags": "Backtracking, Combinations",
    "context": "Choose k different representatives from IDs 1 through n. List every possible group once, using increasing order within each group.",
    "examples": "Input\n4 3\nOutput\n[[1,2,3],[1,2,4],[1,3,4],[2,3,4]]\nEvery three-person group is determined by the single person omitted.",
    "solution": "Build strictly increasing choices. If need positions remain, the next value cannot exceed n-need+1; pruning this bound avoids branches with too few remaining values.",
    "timeComplexity": "O(k * C(n,k))",
    "spaceComplexity": "O(k) working space plus output",
    "pitfall": "Advance the start index after selection; choosing from 1 each time produces permutations and duplicates.",
    "followUp": "How would you return only the lexicographically r-th combination?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> combine(int n, int k) {\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(1, n, k, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int start,\n        int n,\n        int need,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (need == 0) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int x = start; x <= n - need + 1; x++) {\n            p.add(x);\n            dfs(x + 1, n, need - 1, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Choose a Fixed-Size Group: what state or invariant makes the solution work?",
        "back": "Build strictly increasing choices. If need positions remain, the next value cannot exceed n-need+1; pruning this bound avoids branches with too few remaining values."
      },
      {
        "type": "Edge case",
        "front": "Choose a Fixed-Size Group: what implementation trap should you check before submitting?",
        "back": "Advance the start index after selection; choosing from 1 each time produces permutations and duplicates."
      },
      {
        "type": "Complexity",
        "front": "Choose a Fixed-Size Group: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(k * C(n,k)). Space: O(k) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Choose a Fixed-Size Group: what result do you get on this input, and why?\n4 3",
        "back": "[[1,2,3],[1,2,4],[1,3,4],[2,3,4]]\n\nEvery three-person group is determined by the single person omitted."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.combine(4,2).size()!=6)throw new AssertionError();if(!s.combine(3,3).equals(List.of(List.of(1,2,3))))throw new AssertionError();"
  },
  {
    "id": "rc-202",
    "number": 202,
    "title": "Enumerate a Power Set",
    "slug": "enumerate-a-power-set",
    "difficulty": "Medium",
    "tags": "Backtracking, Power set",
    "context": "Each distinct feature ID can be enabled or disabled independently. List the enabled IDs for every possible configuration, including the configuration with all features disabled.",
    "examples": "Input\n-2 7\nOutput\n[[],[-2],[-2,7],[7]]\nEach of the two features has two states. This gives four configurations.",
    "solution": "Record the current path at every recursion node. Append only later indices so each subset is represented in input order exactly once.",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n) working space plus output",
    "pitfall": "Record the empty path before exploring; subsets are valid at every depth, not only at leaves.",
    "followUp": "How would bit masks enumerate the same power set?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> subsets(int[] a) {\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, 0, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        int start,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        ans.add(new ArrayList<>(p));\n        for (int i = start; i < a.length; i++) {\n            p.add(a[i]);\n            dfs(a, i + 1, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Enumerate a Power Set: what state or invariant makes the solution work?",
        "back": "Record the current path at every recursion node. Append only later indices so each subset is represented in input order exactly once."
      },
      {
        "type": "Edge case",
        "front": "Enumerate a Power Set: what implementation trap should you check before submitting?",
        "back": "Record the empty path before exploring; subsets are valid at every depth, not only at leaves."
      },
      {
        "type": "Complexity",
        "front": "Enumerate a Power Set: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * 2^n). Space: O(n) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Enumerate a Power Set: what result do you get on this input, and why?\n-2 7",
        "back": "[[],[-2],[-2,7],[7]]\n\nEach of the two features has two states. This gives four configurations."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.subsets(new int[]{2,5});if(a.size()!=4||!a.contains(List.of())||!a.contains(List.of(2,5)))throw new AssertionError();if(s.subsets(new int[]{7}).size()!=2)throw new AssertionError();"
  },
  {
    "id": "rc-203",
    "number": 203,
    "title": "Power Set with Repeated Inputs",
    "slug": "power-set-with-repeated-inputs",
    "difficulty": "Medium",
    "tags": "Backtracking, Duplicate handling",
    "context": "A stockroom has multiple copies of some item types. List each possible selection once, distinguishing how many copies of a type are taken but ignoring their identities.",
    "examples": "Input\n3 3 6\nOutput\n[[],[3],[3,3],[3,3,6],[3,6],[6]]\nTake zero, one or two threes. Each choice works with or without the six.",
    "solution": "Sort the array. Record each path and skip equal values only when they would begin sibling branches at the same depth. Deeper equal values remain allowed.",
    "timeComplexity": "O(n * 2^n) upper bound",
    "spaceComplexity": "O(n) working space plus output",
    "pitfall": "Deduplicate sibling choices, not all occurrences of a number globally.",
    "followUp": "Derive the number of unique subsets from the frequency of each distinct value.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> subsetsWithDup(int[] a) {\n        Arrays.sort(a);\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(a, 0, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int[] a,\n        int start,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        ans.add(new ArrayList<>(p));\n        for (int i = start; i < a.length; i++) {\n            if (i > start && a[i] == a[i - 1]) continue;\n            p.add(a[i]);\n            dfs(a, i + 1, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Power Set with Repeated Inputs: what state or invariant makes the solution work?",
        "back": "Sort the array. Record each path and skip equal values only when they would begin sibling branches at the same depth. Deeper equal values remain allowed."
      },
      {
        "type": "Edge case",
        "front": "Power Set with Repeated Inputs: what implementation trap should you check before submitting?",
        "back": "Deduplicate sibling choices, not all occurrences of a number globally."
      },
      {
        "type": "Complexity",
        "front": "Power Set with Repeated Inputs: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * 2^n) upper bound. Space: O(n) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Power Set with Repeated Inputs: what result do you get on this input, and why?\n3 3 6",
        "back": "[[],[3],[3,3],[3,3,6],[3,6],[6]]\n\nTake zero, one or two threes. Each choice works with or without the six."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.subsetsWithDup(new int[]{2,2});if(a.size()!=3||!a.contains(List.of(2,2)))throw new AssertionError();if(s.subsetsWithDup(new int[]{1,2,2}).size()!=6)throw new AssertionError();"
  },
  {
    "id": "rc-204",
    "number": 204,
    "title": "Trace a Word on a Grid",
    "slug": "trace-a-word-on-a-grid",
    "difficulty": "Medium",
    "tags": "Backtracking, Grid",
    "context": "Read the requested word by starting anywhere on a letter grid and moving one cell horizontally or vertically per letter. A route cannot reuse a cell. Does a route exist?",
    "examples": "Input\nLAM\nOEP\nLOG\nLAMP\nOutput\ntrue\nRead L, A and M along the top and move down one cell to P.",
    "solution": "Try each matching start. During DFS temporarily mark the current cell, search the next letter in four directions, and restore the cell on every return. The marked path enforces no reuse.",
    "timeComplexity": "O(rows * cols * 4^L) upper bound",
    "spaceComplexity": "O(L) recursion",
    "pitfall": "Restore the cell even when a successful recursive branch is found, so later callers see the original board.",
    "followUp": "Prune with letter counts or start from the rarer end of the word.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean exist(char[][] b, String w) {\n        for (int r = 0; r < b.length; r++) for (\n            int c = 0;\n            c < b[0].length;\n            c++\n        ) if (dfs(b, w, r, c, 0)) return true;\n        return false;\n    }\n\n    private boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (\n            r < 0 ||\n            r >= b.length ||\n            c < 0 ||\n            c >= b[0].length ||\n            b[r][c] != w.charAt(i)\n        ) return false;\n        char old = b[r][c];\n        b[r][c] = '#';\n        boolean ok =\n            dfs(b, w, r + 1, c, i + 1) ||\n            dfs(b, w, r - 1, c, i + 1) ||\n            dfs(b, w, r, c + 1, i + 1) ||\n            dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = old;\n        return ok;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Trace a Word on a Grid: what state or invariant makes the solution work?",
        "back": "Try each matching start. During DFS temporarily mark the current cell, search the next letter in four directions, and restore the cell on every return. The marked path enforces no reuse."
      },
      {
        "type": "Edge case",
        "front": "Trace a Word on a Grid: what implementation trap should you check before submitting?",
        "back": "Restore the cell even when a successful recursive branch is found, so later callers see the original board."
      },
      {
        "type": "Complexity",
        "front": "Trace a Word on a Grid: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols * 4^L) upper bound. Space: O(L) recursion. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Trace a Word on a Grid: what result do you get on this input, and why?\nLAM\nOEP\nLOG\nLAMP",
        "back": "true\n\nRead L, A and M along the top and move down one cell to P."
      }
    ],
    "testCode": "Solution s = new Solution();\nchar[][] a={{'A','B'}};if(!s.exist(a,\"AB\")||a[0][0]!='A')throw new AssertionError();if(s.exist(a,\"ABA\"))throw new AssertionError();"
  },
  {
    "id": "rc-205",
    "number": 205,
    "title": "Split into Mirror Strings",
    "slug": "split-into-mirror-strings",
    "difficulty": "Medium",
    "tags": "Backtracking, Dynamic programming",
    "context": "Cut a word into consecutive pieces so every piece reads the same in either direction. Enumerate every valid placement of cuts, including no cuts when possible.",
    "examples": "Input\neve\nOutput\n[[\"e\",\"v\",\"e\"],[\"eve\"]]\nThe whole word is symmetric and so are all single letters. Neither two-letter piece is symmetric.",
    "solution": "Precompute palindrome intervals using equal endpoints and the inner interval. Backtrack over every palindromic prefix of the remaining suffix; copied paths partition the entire string.",
    "timeComplexity": "O(n² + n * 2^n)",
    "spaceComplexity": "O(n²) working space plus output",
    "pitfall": "A partition must cover every character exactly once; a collection of palindromic subsequences is a different problem.",
    "followUp": "How would you find the minimum number of cuts instead of all partitions?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<String>> partition(String s) {\n        int n = s.length();\n        boolean[][] pal = new boolean[n][n];\n        for (int i = n - 1; i >= 0; i--) for (int j = i; j < n; j++) pal[i][j] =\n            s.charAt(i) == s.charAt(j) && (j - i < 2 || pal[i + 1][j - 1]);\n        List<List<String>> ans = new ArrayList<>();\n        dfs(s, 0, pal, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        String s,\n        int start,\n        boolean[][] pal,\n        List<String> p,\n        List<List<String>> ans\n    ) {\n        if (start == s.length()) {\n            ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int end = start; end < s.length(); end++) if (pal[start][end]) {\n            p.add(s.substring(start, end + 1));\n            dfs(s, end + 1, pal, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Split into Mirror Strings: what state or invariant makes the solution work?",
        "back": "Precompute palindrome intervals using equal endpoints and the inner interval. Backtrack over every palindromic prefix of the remaining suffix; copied paths partition the entire string."
      },
      {
        "type": "Edge case",
        "front": "Split into Mirror Strings: what implementation trap should you check before submitting?",
        "back": "A partition must cover every character exactly once; a collection of palindromic subsequences is a different problem."
      },
      {
        "type": "Complexity",
        "front": "Split into Mirror Strings: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n² + n * 2^n). Space: O(n²) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Split into Mirror Strings: what result do you get on this input, and why?\neve",
        "back": "[[\"e\",\"v\",\"e\"],[\"eve\"]]\n\nThe whole word is symmetric and so are all single letters. Neither two-letter piece is symmetric."
      }
    ],
    "testCode": "Solution s = new Solution();\nvar a=s.partition(\"aba\");if(a.size()!=2||!a.contains(List.of(\"aba\")))throw new AssertionError();if(!s.partition(\"ab\").equals(List.of(List.of(\"a\",\"b\"))))throw new AssertionError();"
  },
  {
    "id": "rc-206",
    "number": 206,
    "title": "Place Nonattacking Queens",
    "slug": "place-nonattacking-queens",
    "difficulty": "Hard",
    "tags": "Backtracking, Constraint search",
    "context": "Place n queens on an n by n board without sharing any row, column or diagonal. Return every layout, using Q for queens and dots for empty squares.",
    "examples": "Input\n4\nOutput\n[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]\nReading columns from one, the placements 2, 4, 1, 3 and 3, 1, 4, 2 avoid all diagonal clashes.",
    "solution": "Place one queen per row. Track occupied columns and the diagonals r+c and r-c+n-1. Each placement preserves nonattacking constraints; undo all marks on backtracking.",
    "timeComplexity": "O(n * n! + S * n²), S=number of solutions",
    "spaceComplexity": "O(n²) working board plus output",
    "pitfall": "Offset r-c before using it as an array index; both diagonal arrays need 2n-1 positions.",
    "followUp": "How can bit masks replace the three occupancy arrays?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<String>> solveNQueens(int n) {\n        List<List<String>> ans = new ArrayList<>();\n        char[][] b = new char[n][n];\n        for (char[] row : b) Arrays.fill(row, '.');\n        dfs(0, b, new boolean[n], new boolean[2 * n], new boolean[2 * n], ans);\n        return ans;\n    }\n\n    private void dfs(\n        int r,\n        char[][] b,\n        boolean[] col,\n        boolean[] d1,\n        boolean[] d2,\n        List<List<String>> ans\n    ) {\n        int n = b.length;\n        if (r == n) {\n            List<String> out = new ArrayList<>();\n            for (char[] row : b) out.add(new String(row));\n            ans.add(out);\n            return;\n        }\n        for (int c = 0; c < n; c++) if (\n            !col[c] && !d1[r + c] && !d2[r - c + n - 1]\n        ) {\n            col[c] = d1[r + c] = d2[r - c + n - 1] = true;\n            b[r][c] = 'Q';\n            dfs(r + 1, b, col, d1, d2, ans);\n            b[r][c] = '.';\n            col[c] = d1[r + c] = d2[r - c + n - 1] = false;\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Place Nonattacking Queens: what state or invariant makes the solution work?",
        "back": "Place one queen per row. Track occupied columns and the diagonals r+c and r-c+n-1. Each placement preserves nonattacking constraints; undo all marks on backtracking."
      },
      {
        "type": "Edge case",
        "front": "Place Nonattacking Queens: what implementation trap should you check before submitting?",
        "back": "Offset r-c before using it as an array index; both diagonal arrays need 2n-1 positions."
      },
      {
        "type": "Complexity",
        "front": "Place Nonattacking Queens: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * n! + S * n²), S=number of solutions. Space: O(n²) working board plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Place Nonattacking Queens: what result do you get on this input, and why?\n4",
        "back": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]\n\nReading columns from one, the placements 2, 4, 1, 3 and 3, 1, 4, 2 avoid all diagonal clashes."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.solveNQueens(1).equals(List.of(List.of(\"Q\"))))throw new AssertionError();if(!s.solveNQueens(2).isEmpty()||s.solveNQueens(4).size()!=2)throw new AssertionError();"
  },
  {
    "id": "rc-207",
    "number": 207,
    "title": "Count Nonattacking Queen Layouts",
    "slug": "count-nonattacking-queen-layouts",
    "difficulty": "Hard",
    "tags": "Backtracking, Bitmask",
    "context": "Count ways to put n queens on a square board of side n so every row and column contains one queen and every diagonal contains at most one.",
    "examples": "Input\n5\nOutput\n10\nEach of the five first-row columns admits two complete placements.",
    "solution": "Track occupied columns and diagonal attacks for the current row in bit masks. Available bits are the board mask minus attacks. Isolate one low bit, recurse with shifted diagonal masks, and sum complete placements.",
    "timeComplexity": "O(n!) upper bound",
    "spaceComplexity": "O(n) recursion",
    "pitfall": "Mask available columns to n bits, and use an unsigned right shift for the right-going attack mask.",
    "followUp": "Can symmetry around the central column reduce the first-row search?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int totalNQueens(int n) {\n        return count((1 << n) - 1, 0, 0, 0);\n    }\n\n    private int count(int mask, int cols, int left, int right) {\n        if (cols == mask) return 1;\n        int free = mask & ~(cols | left | right),\n            ans = 0;\n        while (free != 0) {\n            int bit = free & -free;\n            free -= bit;\n            ans += count(\n                mask,\n                cols | bit,\n                (left | bit) << 1,\n                (right | bit) >>> 1\n            );\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Nonattacking Queen Layouts: what state or invariant makes the solution work?",
        "back": "Track occupied columns and diagonal attacks for the current row in bit masks. Available bits are the board mask minus attacks. Isolate one low bit, recurse with shifted diagonal masks, and sum complete placements."
      },
      {
        "type": "Edge case",
        "front": "Count Nonattacking Queen Layouts: what implementation trap should you check before submitting?",
        "back": "Mask available columns to n bits, and use an unsigned right shift for the right-going attack mask."
      },
      {
        "type": "Complexity",
        "front": "Count Nonattacking Queen Layouts: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n!) upper bound. Space: O(n) recursion. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Nonattacking Queen Layouts: what result do you get on this input, and why?\n5",
        "back": "10\n\nEach of the five first-row columns admits two complete placements."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.totalNQueens(1)!=1)throw new AssertionError();if(s.totalNQueens(4)!=2||s.totalNQueens(2)!=0)throw new AssertionError();"
  },
  {
    "id": "rc-208",
    "number": 208,
    "title": "Fixed-Size Digit Totals",
    "slug": "fixed-size-digit-totals",
    "difficulty": "Medium",
    "tags": "Backtracking, Combinations",
    "context": "Build a panel of exactly k distinct digits drawn from 1 through 9 whose total is n. List each panel once in increasing digit order.",
    "examples": "Input\n3 10\nOutput\n[[1,2,7],[1,3,6],[1,4,5],[2,3,5]]\nThree panels include 1. Without 1 the only feasible smallest pair is 2 and 3.",
    "solution": "Build increasing digits while tracking remaining count and sum. Emit only when both reach zero. Positivity allows stopping when the candidate exceeds the remaining sum.",
    "timeComplexity": "O(k * C(9,k)) output-scale bound",
    "spaceComplexity": "O(k) working space plus output",
    "pitfall": "Reaching the sum with too few digits is not sufficient; enforce exactly k choices.",
    "followUp": "Add lower and upper bounds on the sum achievable by the remaining digits.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public List<List<Integer>> combinationSum3(int k, int n) {\n        List<List<Integer>> ans = new ArrayList<>();\n        dfs(1, k, n, new ArrayList<>(), ans);\n        return ans;\n    }\n\n    private void dfs(\n        int start,\n        int k,\n        int left,\n        List<Integer> p,\n        List<List<Integer>> ans\n    ) {\n        if (k == 0) {\n            if (left == 0) ans.add(new ArrayList<>(p));\n            return;\n        }\n        for (int x = start; x <= 9 - k + 1 && x <= left; x++) {\n            p.add(x);\n            dfs(x + 1, k - 1, left - x, p, ans);\n            p.remove(p.size() - 1);\n        }\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Fixed-Size Digit Totals: what state or invariant makes the solution work?",
        "back": "Build increasing digits while tracking remaining count and sum. Emit only when both reach zero. Positivity allows stopping when the candidate exceeds the remaining sum."
      },
      {
        "type": "Edge case",
        "front": "Fixed-Size Digit Totals: what implementation trap should you check before submitting?",
        "back": "Reaching the sum with too few digits is not sufficient; enforce exactly k choices."
      },
      {
        "type": "Complexity",
        "front": "Fixed-Size Digit Totals: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(k * C(9,k)) output-scale bound. Space: O(k) working space plus output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Fixed-Size Digit Totals: what result do you get on this input, and why?\n3 10",
        "back": "[[1,2,7],[1,3,6],[1,4,5],[2,3,5]]\n\nThree panels include 1. Without 1 the only feasible smallest pair is 2 and 3."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.combinationSum3(3,6).equals(List.of(List.of(1,2,3))))throw new AssertionError();if(!s.combinationSum3(2,2).isEmpty())throw new AssertionError();"
  },
  {
    "id": "rc-209",
    "number": 209,
    "title": "Count One- and Two-Step Routes",
    "slug": "count-one-and-two-step-routes",
    "difficulty": "Easy",
    "tags": "Dynamic programming, Fibonacci",
    "context": "A cursor starts at zero and moves forward one or two positions per command. Count command sequences that end exactly at position n.",
    "examples": "Input\n6\nOutput\n13\nThe last command comes from position 5 or 4. Their eight and five routes combine to thirteen.",
    "solution": "The last move comes from step n-1 or n-2, disjoint cases, so ways[n]=ways[n-1]+ways[n-2]. Keep only those two predecessor counts.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Count ordered sequences, not unordered combinations of one-step and two-step moves.",
    "followUp": "How would matrix exponentiation handle extremely large n modulo a prime?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int climbStairs(int n) {\n        int a = 1,\n            b = 1;\n        for (int i = 2; i <= n; i++) {\n            int c = a + b;\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count One- and Two-Step Routes: what state or invariant makes the solution work?",
        "back": "The last move comes from step n-1 or n-2, disjoint cases, so ways[n]=ways[n-1]+ways[n-2]. Keep only those two predecessor counts."
      },
      {
        "type": "Edge case",
        "front": "Count One- and Two-Step Routes: what implementation trap should you check before submitting?",
        "back": "Count ordered sequences, not unordered combinations of one-step and two-step moves."
      },
      {
        "type": "Complexity",
        "front": "Count One- and Two-Step Routes: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count One- and Two-Step Routes: what result do you get on this input, and why?\n6",
        "back": "13\n\nThe last command comes from position 5 or 4. Their eight and five routes combine to thirteen."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.climbStairs(4)!=5)throw new AssertionError();if(s.climbStairs(1)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-210",
    "number": 210,
    "title": "Maximum Nonadjacent Total",
    "slug": "maximum-nonadjacent-total",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Take or skip",
    "context": "Given an array of payments, select positions with the largest possible total such that no two selected positions are adjacent. Return that total.",
    "examples": "Input\n8 3 4 12 5 6\nOutput\n26\nTaking 8, 12 and 6 avoids every conflict. The 12 alone beats the adjacent 4 and 5 together.",
    "solution": "At each slot choose between skipping it (best through previous slot) and taking it (value plus best through two slots back). The two stored states summarize all legal prefixes.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Update both states from old values; overwriting the two-back state too early can combine adjacent slots.",
    "followUp": "How would you reconstruct the chosen slot indices?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int bestSchedule(int[] nums) {\n        int prev2 = 0,\n            prev1 = 0;\n        for (int x : nums) {\n            int cur = Math.max(prev1, prev2 + x);\n            prev2 = prev1;\n            prev1 = cur;\n        }\n        return prev1;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Maximum Nonadjacent Total: what state or invariant makes the solution work?",
        "back": "At each slot choose between skipping it (best through previous slot) and taking it (value plus best through two slots back). The two stored states summarize all legal prefixes."
      },
      {
        "type": "Edge case",
        "front": "Maximum Nonadjacent Total: what implementation trap should you check before submitting?",
        "back": "Update both states from old values; overwriting the two-back state too early can combine adjacent slots."
      },
      {
        "type": "Complexity",
        "front": "Maximum Nonadjacent Total: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Maximum Nonadjacent Total: what result do you get on this input, and why?\n8 3 4 12 5 6",
        "back": "26\n\nTaking 8, 12 and 6 avoids every conflict. The 12 alone beats the adjacent 4 and 5 together."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.bestSchedule(new int[]{4,1,5})!=9)throw new AssertionError();if(s.bestSchedule(new int[]{0})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-211",
    "number": 211,
    "title": "Maximum Nonadjacent Circular Total",
    "slug": "maximum-nonadjacent-circular-total",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Circular constraint",
    "context": "Choose paid slots in a repeating timetable where the last and first slots are adjacent. No two chosen slots may be neighbors. Maximize total payment.",
    "examples": "Input\n9 3 5 7 10\nOutput\n16\nChoosing 9 with 7 earns 16. The apparently better pair of 9 and 10 conflicts at the wrap.",
    "solution": "Every valid selection excludes either the first slot or the last. Solve the two linear ranges and take their maximum; handle the single-slot overlap separately.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "A one-element input must return that value; both exclusion ranges would otherwise be empty.",
    "followUp": "How would the state change if slots within distance two also conflicted?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int bestCircularSchedule(int[] a) {\n        if (a.length == 1) return a[0];\n        return Math.max(line(a, 0, a.length - 2), line(a, 1, a.length - 1));\n    }\n\n    private int line(int[] a, int lo, int hi) {\n        int p = 0,\n            q = 0;\n        for (int i = lo; i <= hi; i++) {\n            int cur = Math.max(q, p + a[i]);\n            p = q;\n            q = cur;\n        }\n        return q;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Maximum Nonadjacent Circular Total: what state or invariant makes the solution work?",
        "back": "Every valid selection excludes either the first slot or the last. Solve the two linear ranges and take their maximum; handle the single-slot overlap separately."
      },
      {
        "type": "Edge case",
        "front": "Maximum Nonadjacent Circular Total: what implementation trap should you check before submitting?",
        "back": "A one-element input must return that value; both exclusion ranges would otherwise be empty."
      },
      {
        "type": "Complexity",
        "front": "Maximum Nonadjacent Circular Total: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Maximum Nonadjacent Circular Total: what result do you get on this input, and why?\n9 3 5 7 10",
        "back": "16\n\nChoosing 9 with 7 earns 16. The apparently better pair of 9 and 10 conflicts at the wrap."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.bestCircularSchedule(new int[]{4,1,5})!=5)throw new AssertionError();if(s.bestCircularSchedule(new int[]{6})!=6)throw new AssertionError();"
  },
  {
    "id": "rc-212",
    "number": 212,
    "title": "Fewest Coins for a Total",
    "slug": "fewest-coins-for-a-total",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Unbounded knapsack",
    "context": "Given positive coin denominations and a target amount, find the minimum number of coins needed to make the exact amount. You may use each denomination any number of times. Return −1 if the amount is impossible.",
    "examples": "Input\n3 7 9\n17\nOutput\n3\nTwo sevens and a three make 17. No pair of listed denominations sums to 17.",
    "solution": "Let dp[x] be the minimum coins for amount x, with dp[0]=0. For every coin c<=x, extend an optimal solution to x-c. Increasing amounts ensure all predecessors are ready.",
    "timeComplexity": "O(amount * number of coins)",
    "spaceComplexity": "O(amount)",
    "pitfall": "A greedy choice of the largest coin is not generally optimal; use an unreachable sentinel that cannot overflow on +1.",
    "followUp": "Store the last chosen coin to reconstruct one optimal combination.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int x = 1; x <= amount; x++) for (int c : coins)\n            if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Fewest Coins for a Total: what state or invariant makes the solution work?",
        "back": "Let dp[x] be the minimum coins for amount x, with dp[0]=0. For every coin c<=x, extend an optimal solution to x-c. Increasing amounts ensure all predecessors are ready."
      },
      {
        "type": "Edge case",
        "front": "Fewest Coins for a Total: what implementation trap should you check before submitting?",
        "back": "A greedy choice of the largest coin is not generally optimal; use an unreachable sentinel that cannot overflow on +1."
      },
      {
        "type": "Complexity",
        "front": "Fewest Coins for a Total: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(amount * number of coins). Space: O(amount). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Fewest Coins for a Total: what result do you get on this input, and why?\n3 7 9\n17",
        "back": "3\n\nTwo sevens and a three make 17. No pair of listed denominations sums to 17."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.coinChange(new int[]{3,4},6)!=2)throw new AssertionError();if(s.coinChange(new int[]{3,4},5)!=-1||s.coinChange(new int[]{3},0)!=0)throw new AssertionError();"
  },
  {
    "id": "rc-213",
    "number": 213,
    "title": "Count Coin Combinations",
    "slug": "count-coin-combinations",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Unbounded knapsack",
    "context": "Count distinct ways to pay an exact amount from an unlimited supply of each coin type. Two payments are the same if they use the same quantity of every denomination.",
    "examples": "Input\n12\n3 4 6\nOutput\n4\nThe options are four threes, three fours, two sixes, or one six with two threes.",
    "solution": "Initialize ways[0]=1. Process each denomination outside and amounts increasingly inside; ways[x] adds combinations ending with that denomination while preserving a canonical denomination order.",
    "timeComplexity": "O(amount * number of coins)",
    "spaceComplexity": "O(amount)",
    "pitfall": "Putting amounts outside and coins inside counts ordered sequences rather than combinations.",
    "followUp": "How would the recurrence change if each coin were usable once?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int change(int amount, int[] coins) {\n        long[] dp = new long[amount + 1];\n        dp[0] = 1;\n        for (int c : coins)\n            for (int x = c; x <= amount; x++) dp[x] += dp[x - c];\n        return (int) dp[amount];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Coin Combinations: what state or invariant makes the solution work?",
        "back": "Initialize ways[0]=1. Process each denomination outside and amounts increasingly inside; ways[x] adds combinations ending with that denomination while preserving a canonical denomination order."
      },
      {
        "type": "Edge case",
        "front": "Count Coin Combinations: what implementation trap should you check before submitting?",
        "back": "Putting amounts outside and coins inside counts ordered sequences rather than combinations."
      },
      {
        "type": "Complexity",
        "front": "Count Coin Combinations: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(amount * number of coins). Space: O(amount). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Coin Combinations: what result do you get on this input, and why?\n12\n3 4 6",
        "back": "4\n\nThe options are four threes, three fours, two sixes, or one six with two threes."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.change(4,new int[]{1,3})!=2)throw new AssertionError();if(s.change(0,new int[]{2})!=1||s.change(3,new int[]{2})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-214",
    "number": 214,
    "title": "Longest Strictly Rising Sequence",
    "slug": "longest-strictly-rising-sequence",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Subsequences",
    "context": "Given an array of integers, return the length of the longest strictly increasing subsequence. You may skip elements, but you must preserve the relative order of those you choose.",
    "examples": "Input\n8 2 6 3 7 4 11\nOutput\n4\nThe readings 2, 3, 4 and 11 form a rising sequence. Neither 6 nor 7 fits between 3 and 4.",
    "solution": "Let dp[i] be the longest valid subsequence ending exactly at i. Start at one and extend every earlier j with nums[j]<nums[i]. Taking the maximum covers all possible final indices.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n)",
    "pitfall": "Use a strict comparison; <= solves a nondecreasing variant instead.",
    "followUp": "Derive the O(n log n) minimum-tail representation and explain why tails need not itself be a subsequence.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int lengthOfLIS(int[] a) {\n        int[] dp = new int[a.length];\n        int ans = 0;\n        for (int i = 0; i < a.length; i++) {\n            dp[i] = 1;\n            for (int j = 0; j < i; j++) if (a[j] < a[i]) dp[i] = Math.max(\n                dp[i],\n                dp[j] + 1\n            );\n            ans = Math.max(ans, dp[i]);\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Strictly Rising Sequence: what state or invariant makes the solution work?",
        "back": "Let dp[i] be the longest valid subsequence ending exactly at i. Start at one and extend every earlier j with nums[j]<nums[i]. Taking the maximum covers all possible final indices."
      },
      {
        "type": "Edge case",
        "front": "Longest Strictly Rising Sequence: what implementation trap should you check before submitting?",
        "back": "Use a strict comparison; <= solves a nondecreasing variant instead."
      },
      {
        "type": "Complexity",
        "front": "Longest Strictly Rising Sequence: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Longest Strictly Rising Sequence: what result do you get on this input, and why?\n8 2 6 3 7 4 11",
        "back": "4\n\nThe readings 2, 3, 4 and 11 form a rising sequence. Neither 6 nor 7 fits between 3 and 4."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.lengthOfLIS(new int[]{3,1,2,2,4})!=3)throw new AssertionError();if(s.lengthOfLIS(new int[]{5,5,5})!=1)throw new AssertionError();"
  },
  {
    "id": "rc-215",
    "number": 215,
    "title": "Longest Shared Subsequence",
    "slug": "longest-shared-subsequence",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Two strings",
    "context": "Two words may lose letters without reordering the survivors. Find the maximum length of an identical result obtainable from both.",
    "examples": "Input\nplanet\nplate\nOutput\n4\nBoth can keep plat. Keeping e as well would reverse its order relative to t in one word.",
    "solution": "dp[i][j] compares prefixes. Equal final characters extend dp[i-1][j-1]; otherwise discard one final character and take max(dp[i-1][j],dp[i][j-1]).",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "pitfall": "A subsequence need not be contiguous; resetting to zero on a mismatch solves common substring instead.",
    "followUp": "Reconstruct one LCS, then reduce memory when only its length is required.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int longestCommonSubsequence(String a, String b) {\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++) for (\n            int j = 1;\n            j <= b.length();\n            j++\n        ) dp[i][j] =\n            a.charAt(i - 1) == b.charAt(j - 1)\n                ? dp[i - 1][j - 1] + 1\n                : Math.max(dp[i - 1][j], dp[i][j - 1]);\n        return dp[a.length()][b.length()];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Shared Subsequence: what state or invariant makes the solution work?",
        "back": "dp[i][j] compares prefixes. Equal final characters extend dp[i-1][j-1]; otherwise discard one final character and take max(dp[i-1][j],dp[i][j-1])."
      },
      {
        "type": "Edge case",
        "front": "Longest Shared Subsequence: what implementation trap should you check before submitting?",
        "back": "A subsequence need not be contiguous; resetting to zero on a mismatch solves common substring instead."
      },
      {
        "type": "Complexity",
        "front": "Longest Shared Subsequence: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(mn). Space: O(mn). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Longest Shared Subsequence: what result do you get on this input, and why?\nplanet\nplate",
        "back": "4\n\nBoth can keep plat. Keeping e as well would reverse its order relative to t in one word."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.longestCommonSubsequence(\"axby\",\"aby\")!=3)throw new AssertionError();if(s.longestCommonSubsequence(\"ab\",\"cd\")!=0)throw new AssertionError();"
  },
  {
    "id": "rc-216",
    "number": 216,
    "title": "Minimum Text Edits",
    "slug": "minimum-text-edits",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Two strings",
    "context": "Turn one word into another at minimum cost. One operation inserts one letter, removes one letter or replaces one letter. Each operation costs one.",
    "examples": "Input\nbake\nbrakes\nOutput\n2\nInsert r after b and append s. The length difference rules out using fewer steps.",
    "solution": "dp[i][j] is the cost between prefixes. Matching characters reuse the diagonal; otherwise add one to the minimum of delete, insert, or replace predecessor. Empty-prefix borders equal prefix length.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "pitfall": "Initialize both empty-prefix borders; zero-filled borders would allow free insertions or deletions.",
    "followUp": "How would weighted edit costs or adjacent transpositions change the transitions?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minDistance(String a, String b) {\n        int m = a.length(),\n            n = b.length();\n        int[][] d = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) d[i][0] = i;\n        for (int j = 0; j <= n; j++) d[0][j] = j;\n        for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) d[i][j] =\n            a.charAt(i - 1) == b.charAt(j - 1)\n                ? d[i - 1][j - 1]\n                : 1 +\n                  Math.min(d[i - 1][j - 1], Math.min(d[i - 1][j], d[i][j - 1]));\n        return d[m][n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Minimum Text Edits: what state or invariant makes the solution work?",
        "back": "dp[i][j] is the cost between prefixes. Matching characters reuse the diagonal; otherwise add one to the minimum of delete, insert, or replace predecessor. Empty-prefix borders equal prefix length."
      },
      {
        "type": "Edge case",
        "front": "Minimum Text Edits: what implementation trap should you check before submitting?",
        "back": "Initialize both empty-prefix borders; zero-filled borders would allow free insertions or deletions."
      },
      {
        "type": "Complexity",
        "front": "Minimum Text Edits: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(mn). Space: O(mn). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Minimum Text Edits: what result do you get on this input, and why?\nbake\nbrakes",
        "back": "2\n\nInsert r after b and append s. The length difference rules out using fewer steps."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minDistance(\"cat\",\"cut\")!=1)throw new AssertionError();if(s.minDistance(\"\",\"abc\")!=3)throw new AssertionError();"
  },
  {
    "id": "rc-217",
    "number": 217,
    "title": "Segment Text with a Dictionary",
    "slug": "segment-text-with-a-dictionary",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Prefix feasibility",
    "context": "A message lost all word separators. Can it be fully reconstructed as successive entries from a dictionary? Each entry may be used repeatedly.",
    "examples": "Input\nfoglampfog\nlamp fog ago\nOutput\ntrue\nUse fog twice with lamp between the occurrences.",
    "solution": "dp[i] means the first i characters can be segmented. For each endpoint, test a dictionary suffix after a feasible prefix. dp[0]=true seeds the first word.",
    "timeComplexity": "O(n² * L) upper bound with substring hashing, L=max word length",
    "spaceComplexity": "O(n + dictionary characters)",
    "pitfall": "Do not greedily pick the first or longest matching word; a different split may be required.",
    "followUp": "How would a trie avoid repeatedly constructing candidate substrings?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean wordBreak(String s, List<String> words) {\n        Set<String> set = new HashSet<>(words);\n        int max = 0;\n        for (String w : words) max = Math.max(max, w.length());\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++) for (\n            int j = Math.max(0, i - max);\n            j < i;\n            j++\n        ) if (dp[j] && set.contains(s.substring(j, i))) {\n            dp[i] = true;\n            break;\n        }\n        return dp[s.length()];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Segment Text with a Dictionary: what state or invariant makes the solution work?",
        "back": "dp[i] means the first i characters can be segmented. For each endpoint, test a dictionary suffix after a feasible prefix. dp[0]=true seeds the first word."
      },
      {
        "type": "Edge case",
        "front": "Segment Text with a Dictionary: what implementation trap should you check before submitting?",
        "back": "Do not greedily pick the first or longest matching word; a different split may be required."
      },
      {
        "type": "Complexity",
        "front": "Segment Text with a Dictionary: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n² * L) upper bound with substring hashing, L=max word length. Space: O(n + dictionary characters). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Segment Text with a Dictionary: what result do you get on this input, and why?\nfoglampfog\nlamp fog ago",
        "back": "true\n\nUse fog twice with lamp between the occurrences."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.wordBreak(\"redblue\",List.of(\"red\",\"blue\")))throw new AssertionError();if(s.wordBreak(\"redblu\",List.of(\"red\",\"blue\")))throw new AssertionError();"
  },
  {
    "id": "rc-218",
    "number": 218,
    "title": "Split into Equal Totals",
    "slug": "split-into-equal-totals",
    "difficulty": "Medium",
    "tags": "Dynamic programming, 0/1 knapsack",
    "context": "Divide an entire set of parcels into two groups with equal total weight. Each parcel must go to exactly one group. Return whether such a split exists.",
    "examples": "Input\n8 3 7 4 6\nOutput\ntrue\nThe 8 and 6 weigh 14 together. The other three also weigh 14.",
    "solution": "An odd total is impossible. Otherwise ask whether a subset reaches total/2. For each item, update reachable sums downward so that item contributes at most once.",
    "timeComplexity": "O(n * total)",
    "spaceComplexity": "O(total)",
    "pitfall": "Ascending sums would reuse the same item several times, changing 0/1 knapsack into unbounded knapsack.",
    "followUp": "How would negative numbers change the state range and update strategy?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean canPartition(int[] a) {\n        int sum = 0;\n        for (int x : a) sum += x;\n        if ((sum & 1) != 0) return false;\n        int target = sum / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : a) for (int j = target; j >= x; j--) dp[j] |= dp[j - x];\n        return dp[target];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Split into Equal Totals: what state or invariant makes the solution work?",
        "back": "An odd total is impossible. Otherwise ask whether a subset reaches total/2. For each item, update reachable sums downward so that item contributes at most once."
      },
      {
        "type": "Edge case",
        "front": "Split into Equal Totals: what implementation trap should you check before submitting?",
        "back": "Ascending sums would reuse the same item several times, changing 0/1 knapsack into unbounded knapsack."
      },
      {
        "type": "Complexity",
        "front": "Split into Equal Totals: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * total). Space: O(total). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Split into Equal Totals: what result do you get on this input, and why?\n8 3 7 4 6",
        "back": "true\n\nThe 8 and 6 weigh 14 together. The other three also weigh 14."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.canPartition(new int[]{2,3,5}))throw new AssertionError();if(s.canPartition(new int[]{1,2,4})||s.canPartition(new int[]{1,2,5}))throw new AssertionError();"
  },
  {
    "id": "rc-219",
    "number": 219,
    "title": "Assign Signs to Reach a Target",
    "slug": "assign-signs-to-reach-a-target",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Subset counting",
    "context": "Assign a plus or minus to every reading and add the signed readings. Count assignments reaching the target, distinguishing the two signs even on zero.",
    "examples": "Input\n2 3 5 0\n0\nOutput\n4\nEither 5 cancels 2 + 3 or the signs all reverse. The independent sign on zero doubles those two possibilities.",
    "solution": "If positive-signed elements sum to P and all numbers sum to S, then 2P=S+target. Reject impossible range/parity and count 0/1 subsets summing to P. Descending updates use each position once; zeros correctly double counts.",
    "timeComplexity": "O(n * (S + target)) within feasible range",
    "spaceComplexity": "O(S + target)",
    "pitfall": "Zero contributes two sign choices; do not remove zeros or skip the j=0 update.",
    "followUp": "Compare this transformed knapsack with a map from signed sum to count.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findTargetSumWays(int[] a, int target) {\n        int sum = 0;\n        for (int x : a) sum += x;\n        if (Math.abs(target) > sum || ((sum + target) & 1) != 0) return 0;\n        int p = (sum + target) / 2;\n        int[] dp = new int[p + 1];\n        dp[0] = 1;\n        for (int x : a) for (int j = p; j >= x; j--) dp[j] += dp[j - x];\n        return dp[p];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Assign Signs to Reach a Target: what state or invariant makes the solution work?",
        "back": "If positive-signed elements sum to P and all numbers sum to S, then 2P=S+target. Reject impossible range/parity and count 0/1 subsets summing to P. Descending updates use each position once; zeros correctly double counts."
      },
      {
        "type": "Edge case",
        "front": "Assign Signs to Reach a Target: what implementation trap should you check before submitting?",
        "back": "Zero contributes two sign choices; do not remove zeros or skip the j=0 update."
      },
      {
        "type": "Complexity",
        "front": "Assign Signs to Reach a Target: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * (S + target)) within feasible range. Space: O(S + target). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Assign Signs to Reach a Target: what result do you get on this input, and why?\n2 3 5 0\n0",
        "back": "4\n\nEither 5 cancels 2 + 3 or the signs all reverse. The independent sign on zero doubles those two possibilities."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.findTargetSumWays(new int[]{0,1},1)!=2)throw new AssertionError();if(s.findTargetSumWays(new int[]{1,2},0)!=0||s.findTargetSumWays(new int[]{1},-1)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-220",
    "number": 220,
    "title": "Count Right-and-Down Routes",
    "slug": "count-right-and-down-routes",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Grid paths",
    "context": "Count routes from the top left cell to the bottom right cell of a rectangular floor. Each move crosses one edge to the right or downward.",
    "examples": "Input\n4 5\nOutput\n35\nEach route uses three down moves among seven moves. There are 35 ways to choose those positions.",
    "solution": "Paths into a cell arrive from above or left. One row of counts starts at ones; updating left-to-right adds the new left count to the old above count.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(n)",
    "pitfall": "Every cell in the first row or column has one path, not zero.",
    "followUp": "Derive a binomial-coefficient formula and discuss overflow-safe evaluation.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int uniquePaths(int m, int n) {\n        int[] dp = new int[n];\n        Arrays.fill(dp, 1);\n        for (int r = 1; r < m; r++) for (int c = 1; c < n; c++) dp[c] += dp[\n            c - 1\n        ];\n        return dp[n - 1];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Right-and-Down Routes: what state or invariant makes the solution work?",
        "back": "Paths into a cell arrive from above or left. One row of counts starts at ones; updating left-to-right adds the new left count to the old above count."
      },
      {
        "type": "Edge case",
        "front": "Count Right-and-Down Routes: what implementation trap should you check before submitting?",
        "back": "Every cell in the first row or column has one path, not zero."
      },
      {
        "type": "Complexity",
        "front": "Count Right-and-Down Routes: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(mn). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Right-and-Down Routes: what result do you get on this input, and why?\n4 5",
        "back": "35\n\nEach route uses three down moves among seven moves. There are 35 ways to choose those positions."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.uniquePaths(2,3)!=3)throw new AssertionError();if(s.uniquePaths(1,7)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-221",
    "number": 221,
    "title": "Count Routes Around Obstacles",
    "slug": "count-routes-around-obstacles",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Grid paths",
    "context": "A grid marks blocked cells with ones and open cells with zeros. How many ways lead from the upper left to the lower right using only right and down moves through open cells?",
    "examples": "Input\n0000\n0100\n0000\nOutput\n4\nOf ten unrestricted routes, six pass through the obstacle. The other four avoid it.",
    "solution": "Keep one row of path counts. A blocked cell resets its count to zero; otherwise add the left count to the old count from above. Seed only the start with one.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(cols)",
    "pitfall": "Reset blocked cells even if their dp slot contains a count from a previous row.",
    "followUp": "How would you count paths that may remove exactly one obstacle?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int uniquePathsWithObstacles(int[][] g) {\n        int n = g[0].length;\n        int[] dp = new int[n];\n        dp[0] = 1;\n        for (int[] row : g)\n            for (int c = 0; c < n; c++) {\n                if (row[c] == 1) dp[c] = 0;\n                else if (c > 0) dp[c] += dp[c - 1];\n            }\n        return dp[n - 1];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Routes Around Obstacles: what state or invariant makes the solution work?",
        "back": "Keep one row of path counts. A blocked cell resets its count to zero; otherwise add the left count to the old count from above. Seed only the start with one."
      },
      {
        "type": "Edge case",
        "front": "Count Routes Around Obstacles: what implementation trap should you check before submitting?",
        "back": "Reset blocked cells even if their dp slot contains a count from a previous row."
      },
      {
        "type": "Complexity",
        "front": "Count Routes Around Obstacles: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Routes Around Obstacles: what result do you get on this input, and why?\n0000\n0100\n0000",
        "back": "4\n\nOf ten unrestricted routes, six pass through the obstacle. The other four avoid it."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.uniquePathsWithObstacles(new int[][]{{0,1},{0,0}})!=1)throw new AssertionError();if(s.uniquePathsWithObstacles(new int[][]{{1}})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-222",
    "number": 222,
    "title": "Cheapest Right-and-Down Route",
    "slug": "cheapest-right-and-down-route",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Grid paths",
    "context": "Pay the listed cost of each cell visited, including the starting cell. Find the cheapest way across a rectangle from top left to bottom right using right and down steps only.",
    "examples": "Input\n[[4,2,8],[6,1,3]]\nOutput\n10\nGo right, down and right to pay 4 + 2 + 1 + 3.",
    "solution": "Each cell’s best sum is its value plus the minimum reachable predecessor from above or left. Rolling storage retains above values until overwritten and left values after update.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(cols)",
    "pitfall": "Do not treat an absent predecessor as zero, which would invent a path entering from outside the board.",
    "followUp": "Store parent directions to return a minimum-cost path.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minPathSum(int[][] g) {\n        int n = g[0].length;\n        int[] dp = new int[n];\n        Arrays.fill(dp, Integer.MAX_VALUE);\n        dp[0] = 0;\n        for (int[] row : g)\n            for (int c = 0; c < n; c++) {\n                int best = c == 0 ? dp[c] : Math.min(dp[c], dp[c - 1]);\n                dp[c] = best + row[c];\n            }\n        return dp[n - 1];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Cheapest Right-and-Down Route: what state or invariant makes the solution work?",
        "back": "Each cell’s best sum is its value plus the minimum reachable predecessor from above or left. Rolling storage retains above values until overwritten and left values after update."
      },
      {
        "type": "Edge case",
        "front": "Cheapest Right-and-Down Route: what implementation trap should you check before submitting?",
        "back": "Do not treat an absent predecessor as zero, which would invent a path entering from outside the board."
      },
      {
        "type": "Complexity",
        "front": "Cheapest Right-and-Down Route: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Cheapest Right-and-Down Route: what result do you get on this input, and why?\n[[4,2,8],[6,1,3]]",
        "back": "10\n\nGo right, down and right to pay 4 + 2 + 1 + 3."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minPathSum(new int[][]{{1,4},{2,3}})!=6)throw new AssertionError();if(s.minPathSum(new int[][]{{7}})!=7)throw new AssertionError();"
  },
  {
    "id": "rc-223",
    "number": 223,
    "title": "Cheapest Descent Through Rows",
    "slug": "cheapest-descent-through-rows",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Bottom-up",
    "context": "Descend from the top of a triangular cost table to its last row. From column j choose column j or j + 1 in the next row. Minimize the sum including both endpoints.",
    "examples": "Input\n[[6],[2,4],[7,-3,5],[2,9,4,6]]\nOutput\n9\nThe low route follows 6, 2, −3 and 4. The 2 at the bottom left is unreachable from −3.",
    "solution": "Process rows bottom-up. dp[c] becomes value[r][c]+min(dp[c],dp[c+1]), where both predecessor values still describe the row below. The top state is the optimum.",
    "timeComplexity": "O(number of triangle cells)",
    "spaceComplexity": "O(number of rows)",
    "pitfall": "Update columns left-to-right so dp[c+1] still belongs to the row below.",
    "followUp": "Can the triangle itself hold the DP if mutation is permitted?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minimumTotal(List<List<Integer>> t) {\n        int[] dp = new int[t.size() + 1];\n        for (int r = t.size() - 1; r >= 0; r--) for (int c = 0; c <= r; c++) dp[\n            c\n        ] = t.get(r).get(c) + Math.min(dp[c], dp[c + 1]);\n        return dp[0];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Cheapest Descent Through Rows: what state or invariant makes the solution work?",
        "back": "Process rows bottom-up. dp[c] becomes value[r][c]+min(dp[c],dp[c+1]), where both predecessor values still describe the row below. The top state is the optimum."
      },
      {
        "type": "Edge case",
        "front": "Cheapest Descent Through Rows: what implementation trap should you check before submitting?",
        "back": "Update columns left-to-right so dp[c+1] still belongs to the row below."
      },
      {
        "type": "Complexity",
        "front": "Cheapest Descent Through Rows: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(number of triangle cells). Space: O(number of rows). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Cheapest Descent Through Rows: what result do you get on this input, and why?\n[[6],[2,4],[7,-3,5],[2,9,4,6]]",
        "back": "9\n\nThe low route follows 6, 2, −3 and 4. The 2 at the bottom left is unreachable from −3."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minimumTotal(List.of(List.of(2),List.of(3,4),List.of(6,1,5)))!=6)throw new AssertionError();if(s.minimumTotal(List.of(List.of(-3)))!=-3)throw new AssertionError();"
  },
  {
    "id": "rc-224",
    "number": 224,
    "title": "Largest Filled Grid Square",
    "slug": "largest-filled-grid-square",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Grid",
    "context": "Find the largest square section of a binary image made entirely of ones. Return the number of cells in that square, counting zero for a blank image.",
    "examples": "Input\n0111\n1111\n0111\nOutput\n9\nThe last three columns contain a solid three-by-three square.",
    "solution": "For a 1 cell, the largest square ending there has side one plus the minimum of upper, left, and upper-left square sides. A zero ends no square. Track the largest side and square it.",
    "timeComplexity": "O(rows * cols)",
    "spaceComplexity": "O(rows * cols)",
    "pitfall": "All three neighboring states constrain the side; using their maximum permits holes inside the square.",
    "followUp": "Reduce the table to one row while preserving the old diagonal.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maximalSquare(char[][] a) {\n        int m = a.length,\n            n = a[0].length,\n            best = 0;\n        int[][] dp = new int[m + 1][n + 1];\n        for (int r = 1; r <= m; r++) for (int c = 1; c <= n; c++) if (\n            a[r - 1][c - 1] == '1'\n        ) {\n            dp[r][c] =\n                1 +\n                Math.min(\n                    dp[r - 1][c - 1],\n                    Math.min(dp[r - 1][c], dp[r][c - 1])\n                );\n            best = Math.max(best, dp[r][c]);\n        }\n        return best * best;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Largest Filled Grid Square: what state or invariant makes the solution work?",
        "back": "For a 1 cell, the largest square ending there has side one plus the minimum of upper, left, and upper-left square sides. A zero ends no square. Track the largest side and square it."
      },
      {
        "type": "Edge case",
        "front": "Largest Filled Grid Square: what implementation trap should you check before submitting?",
        "back": "All three neighboring states constrain the side; using their maximum permits holes inside the square."
      },
      {
        "type": "Complexity",
        "front": "Largest Filled Grid Square: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(rows * cols). Space: O(rows * cols). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Largest Filled Grid Square: what result do you get on this input, and why?\n0111\n1111\n0111",
        "back": "9\n\nThe last three columns contain a solid three-by-three square."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maximalSquare(new char[][]{{'1','1'},{'1','1'}})!=4)throw new AssertionError();if(s.maximalSquare(new char[][]{{'1','0'},{'1','1'}})!=1)throw new AssertionError();"
  },
  {
    "id": "rc-225",
    "number": 225,
    "title": "Highest Product Slice",
    "slug": "highest-product-slice",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Extremal states",
    "context": "Given an integer array, find the maximum product of any nonempty contiguous subarray. Values can be negative, positive or zero.",
    "examples": "Input\n4 -3 2 -5 0 -8\nOutput\n120\nThe first four factors contain two negatives. Their product is 120 and crossing zero would erase it.",
    "solution": "Track both maximum and minimum products ending here. Multiplying by a negative swaps their roles. The next extrema are chosen from x, x*oldMax, and x*oldMin; a zero naturally restarts the states.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Tracking only the maximum loses a large positive product formed by two negatives.",
    "followUp": "Why is this state pair sufficient while enumerating every starting index is unnecessary?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProduct(int[] a) {\n        int hi = a[0],\n            lo = a[0],\n            ans = a[0];\n        for (int i = 1; i < a.length; i++) {\n            int x = a[i],\n                p = hi * x,\n                q = lo * x;\n            hi = Math.max(x, Math.max(p, q));\n            lo = Math.min(x, Math.min(p, q));\n            ans = Math.max(ans, hi);\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Highest Product Slice: what state or invariant makes the solution work?",
        "back": "Track both maximum and minimum products ending here. Multiplying by a negative swaps their roles. The next extrema are chosen from x, x*oldMax, and x*oldMin; a zero naturally restarts the states."
      },
      {
        "type": "Edge case",
        "front": "Highest Product Slice: what implementation trap should you check before submitting?",
        "back": "Tracking only the maximum loses a large positive product formed by two negatives."
      },
      {
        "type": "Complexity",
        "front": "Highest Product Slice: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Highest Product Slice: what result do you get on this input, and why?\n4 -3 2 -5 0 -8",
        "back": "120\n\nThe first four factors contain two negatives. Their product is 120 and crossing zero would erase it."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxProduct(new int[]{-2,3,-4})!=24)throw new AssertionError();if(s.maxProduct(new int[]{-2,0,-1})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-226",
    "number": 226,
    "title": "Count Numeric Message Decodings",
    "slug": "count-numeric-message-decodings",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Prefix counting",
    "context": "A stream stores letter numbers without separators. Count the ways to parse it into codes 1 through 26, rejecting empty codes and leading zeros.",
    "examples": "Input\n1210\nOutput\n2\nThe final zero must pair with 1. The preceding 12 works either together or separately.",
    "solution": "dp[i] counts decodings of the first i digits. Add dp[i-1] for a nonzero single digit and dp[i-2] for a two-digit value 10..26. These choices differ in final code length.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pitfall": "Allow 10 and 20 as pairs but never decode 0 or 06 by themselves.",
    "followUp": "Extend the state transitions when a wildcard can represent digits 1..9.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numDecodings(String s) {\n        int n = s.length();\n        int[] dp = new int[n + 1];\n        dp[0] = 1;\n        for (int i = 1; i <= n; i++) {\n            if (s.charAt(i - 1) != '0') dp[i] += dp[i - 1];\n            if (i >= 2) {\n                int x = (s.charAt(i - 2) - '0') * 10 + s.charAt(i - 1) - '0';\n                if (x >= 10 && x <= 26) dp[i] += dp[i - 2];\n            }\n        }\n        return dp[n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Numeric Message Decodings: what state or invariant makes the solution work?",
        "back": "dp[i] counts decodings of the first i digits. Add dp[i-1] for a nonzero single digit and dp[i-2] for a two-digit value 10..26. These choices differ in final code length."
      },
      {
        "type": "Edge case",
        "front": "Count Numeric Message Decodings: what implementation trap should you check before submitting?",
        "back": "Allow 10 and 20 as pairs but never decode 0 or 06 by themselves."
      },
      {
        "type": "Complexity",
        "front": "Count Numeric Message Decodings: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Numeric Message Decodings: what result do you get on this input, and why?\n1210",
        "back": "2\n\nThe final zero must pair with 1. The preceding 12 works either together or separately."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.numDecodings(\"121\")!=3)throw new AssertionError();if(s.numDecodings(\"01\")!=0||s.numDecodings(\"10\")!=1)throw new AssertionError();"
  },
  {
    "id": "rc-227",
    "number": 227,
    "title": "Longest Mirror Substring",
    "slug": "longest-mirror-substring",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Palindrome intervals",
    "context": "Find a longest contiguous piece of the input that reads identically in reverse. Return the piece itself, choosing any one in case of a tie.",
    "examples": "Input\nxlevel73\nOutput\nlevel\nThe five letters of level mirror around v. The surrounding x and 7 differ.",
    "solution": "An interval is palindromic when its endpoints match and its interior is palindromic, with length one or two as base cases. Fill start indices backward so inner intervals are ready, tracking the longest.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(n²)",
    "pitfall": "This asks for a substring, so skipping characters is not allowed.",
    "followUp": "Compare center expansion using constant auxiliary space with Manacher’s linear-time algorithm.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public String longestPalindrome(String s) {\n        int n = s.length(),\n            start = 0,\n            len = 1;\n        boolean[][] p = new boolean[n][n];\n        for (int i = n - 1; i >= 0; i--) for (int j = i; j < n; j++) if (\n            s.charAt(i) == s.charAt(j) && (j - i < 2 || p[i + 1][j - 1])\n        ) {\n            p[i][j] = true;\n            if (j - i + 1 > len) {\n                start = i;\n                len = j - i + 1;\n            }\n        }\n        return s.substring(start, start + len);\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Longest Mirror Substring: what state or invariant makes the solution work?",
        "back": "An interval is palindromic when its endpoints match and its interior is palindromic, with length one or two as base cases. Fill start indices backward so inner intervals are ready, tracking the longest."
      },
      {
        "type": "Edge case",
        "front": "Longest Mirror Substring: what implementation trap should you check before submitting?",
        "back": "This asks for a substring, so skipping characters is not allowed."
      },
      {
        "type": "Complexity",
        "front": "Longest Mirror Substring: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(n²). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Longest Mirror Substring: what result do you get on this input, and why?\nxlevel73",
        "back": "level\n\nThe five letters of level mirror around v. The surrounding x and 7 differ."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.longestPalindrome(\"cabbad\").equals(\"abba\"))throw new AssertionError();if(!s.longestPalindrome(\"a\").equals(\"a\"))throw new AssertionError();"
  },
  {
    "id": "rc-228",
    "number": 228,
    "title": "Count Mirror Substrings",
    "slug": "count-mirror-substrings",
    "difficulty": "Medium",
    "tags": "Palindrome, Center expansion",
    "context": "Count pairs of start and end positions defining a substring that reads the same in reverse. Count equal text at different positions separately.",
    "examples": "Input\nnoon\nOutput\n6\nThe four individual letters qualify, along with oo and noon.",
    "solution": "Each palindrome has one center: either a character or a gap. Expand around all 2n-1 centers and count every successful equal-endpoint expansion exactly once.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(1)",
    "pitfall": "Include even-length centers between characters; checking only characters misses strings such as aa.",
    "followUp": "Can you derive the count from palindromic radii computed by Manacher’s algorithm?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int countSubstrings(String s) {\n        int ans = 0,\n            n = s.length();\n        for (int center = 0; center < 2 * n - 1; center++) {\n            int l = center / 2,\n                r = l + (center % 2);\n            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {\n                ans++;\n                l--;\n                r++;\n            }\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Mirror Substrings: what state or invariant makes the solution work?",
        "back": "Each palindrome has one center: either a character or a gap. Expand around all 2n-1 centers and count every successful equal-endpoint expansion exactly once."
      },
      {
        "type": "Edge case",
        "front": "Count Mirror Substrings: what implementation trap should you check before submitting?",
        "back": "Include even-length centers between characters; checking only characters misses strings such as aa."
      },
      {
        "type": "Complexity",
        "front": "Count Mirror Substrings: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n²). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Mirror Substrings: what result do you get on this input, and why?\nnoon",
        "back": "6\n\nThe four individual letters qualify, along with oo and noon."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.countSubstrings(\"aaa\")!=6)throw new AssertionError();if(s.countSubstrings(\"abc\")!=3)throw new AssertionError();"
  },
  {
    "id": "rc-229",
    "number": 229,
    "title": "Weave Two Strings in Order",
    "slug": "weave-two-strings-in-order",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Two strings",
    "context": "Two ordered streams produce a combined text by taking the next character of either stream on every step. Decide whether all characters can be consumed to produce the target exactly.",
    "examples": "Input\nmap\nsun\nmsaunp\nOutput\ntrue\nThe letters m, a, p retain their order, as do s, u, n.",
    "solution": "dp[i][j] means prefixes of lengths i and j can form target prefix i+j. The last character comes from a[i-1] or b[j-1], provided the matching predecessor state is reachable.",
    "timeComplexity": "O(mn)",
    "spaceComplexity": "O(mn)",
    "pitfall": "Matching character counts is insufficient: each source’s order must be preserved, and total lengths must match.",
    "followUp": "Compress to one row and identify which value represents the old row.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isInterleave(String a, String b, String c) {\n        int m = a.length(),\n            n = b.length();\n        if (m + n != c.length()) return false;\n        boolean[][] dp = new boolean[m + 1][n + 1];\n        dp[0][0] = true;\n        for (int i = 0; i <= m; i++) for (int j = 0; j <= n; j++) {\n            if (i > 0) dp[i][j] |=\n                dp[i - 1][j] && a.charAt(i - 1) == c.charAt(i + j - 1);\n            if (j > 0) dp[i][j] |=\n                dp[i][j - 1] && b.charAt(j - 1) == c.charAt(i + j - 1);\n        }\n        return dp[m][n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Weave Two Strings in Order: what state or invariant makes the solution work?",
        "back": "dp[i][j] means prefixes of lengths i and j can form target prefix i+j. The last character comes from a[i-1] or b[j-1], provided the matching predecessor state is reachable."
      },
      {
        "type": "Edge case",
        "front": "Weave Two Strings in Order: what implementation trap should you check before submitting?",
        "back": "Matching character counts is insufficient: each source’s order must be preserved, and total lengths must match."
      },
      {
        "type": "Complexity",
        "front": "Weave Two Strings in Order: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(mn). Space: O(mn). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Weave Two Strings in Order: what result do you get on this input, and why?\nmap\nsun\nmsaunp",
        "back": "true\n\nThe letters m, a, p retain their order, as do s, u, n."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.isInterleave(\"ab\",\"cd\",\"acbd\"))throw new AssertionError();if(s.isInterleave(\"ab\",\"cd\",\"adbc\")||!s.isInterleave(\"\",\"\",\"\"))throw new AssertionError();"
  },
  {
    "id": "rc-230",
    "number": 230,
    "title": "Count Subsequence Matches",
    "slug": "count-subsequence-matches",
    "difficulty": "Hard",
    "tags": "Dynamic programming, Subsequence counting",
    "context": "Choose increasing positions in a source word that spell the target word. Count how many different position sequences work.",
    "examples": "Input\nbanana\nban\nOutput\n3\nUsing the first a permits either following n. Using the middle a permits only the last n.",
    "solution": "dp[j] counts ways to form the first j target letters from the processed source prefix. For each source character, update matching target positions backward so the same source position is never reused.",
    "timeComplexity": "O(|s| * |t|)",
    "spaceComplexity": "O(|t|)",
    "pitfall": "An empty target has one construction. Iterate target indices downward; upward iteration reuses the current source character.",
    "followUp": "How would you answer when counts exceed 64-bit range?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numDistinct(String s, String t) {\n        long[] dp = new long[t.length() + 1];\n        dp[0] = 1;\n        for (int i = 0; i < s.length(); i++) for (\n            int j = t.length();\n            j >= 1;\n            j--\n        ) if (s.charAt(i) == t.charAt(j - 1)) dp[j] = Math.min(\n            Integer.MAX_VALUE,\n            (long) dp[j] + dp[j - 1]\n        );\n        return (int) dp[t.length()];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Subsequence Matches: what state or invariant makes the solution work?",
        "back": "dp[j] counts ways to form the first j target letters from the processed source prefix. For each source character, update matching target positions backward so the same source position is never reused."
      },
      {
        "type": "Edge case",
        "front": "Count Subsequence Matches: what implementation trap should you check before submitting?",
        "back": "An empty target has one construction. Iterate target indices downward; upward iteration reuses the current source character."
      },
      {
        "type": "Complexity",
        "front": "Count Subsequence Matches: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(|s| * |t|). Space: O(|t|). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Subsequence Matches: what result do you get on this input, and why?\nbanana\nban",
        "back": "3\n\nUsing the first a permits either following n. Using the middle a permits only the last n."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.numDistinct(\"aaa\",\"aa\")!=3)throw new AssertionError();if(s.numDistinct(\"ab\",\"abc\")!=0)throw new AssertionError();"
  },
  {
    "id": "rc-231",
    "number": 231,
    "title": "Best Reward for Removing Neighbors",
    "slug": "best-reward-for-removing-neighbors",
    "difficulty": "Hard",
    "tags": "Dynamic programming, Interval DP",
    "context": "Remove every token from a line, one at a time. Each removal earns the token’s value times the values of its current neighbors. Use 1 for a missing neighbor. Maximize the final reward.",
    "examples": "Input\n2 4 3\nOutput\n33\nRemoving 4 first earns 24. Then remove 2 for 6 and finally 3 for 3.",
    "solution": "Pad with ones and choose the last token k removed in each open interval (l,r). Its neighbors are then fixed at l and r, so the two subinterval optima are independent. Maximize left+right+a[l]*a[k]*a[r].",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(n²)",
    "pitfall": "Choosing the first token leaves changing boundaries; choosing the last fixes them and enables independent subproblems.",
    "followUp": "How would you reconstruct a maximizing removal order from the chosen split points?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int tokenReward(int[] nums) {\n        int n = nums.length;\n        int[] a = new int[n + 2];\n        a[0] = a[n + 1] = 1;\n        System.arraycopy(nums, 0, a, 1, n);\n        int[][] dp = new int[n + 2][n + 2];\n        for (int len = 2; len < n + 2; len++) for (\n            int l = 0;\n            l + len < n + 2;\n            l++\n        ) {\n            int r = l + len;\n            for (int k = l + 1; k < r; k++) dp[l][r] = Math.max(\n                dp[l][r],\n                dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]\n            );\n        }\n        return dp[0][n + 1];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Best Reward for Removing Neighbors: what state or invariant makes the solution work?",
        "back": "Pad with ones and choose the last token k removed in each open interval (l,r). Its neighbors are then fixed at l and r, so the two subinterval optima are independent. Maximize left+right+a[l]*a[k]*a[r]."
      },
      {
        "type": "Edge case",
        "front": "Best Reward for Removing Neighbors: what implementation trap should you check before submitting?",
        "back": "Choosing the first token leaves changing boundaries; choosing the last fixes them and enables independent subproblems."
      },
      {
        "type": "Complexity",
        "front": "Best Reward for Removing Neighbors: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n³). Space: O(n²). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Best Reward for Removing Neighbors: what result do you get on this input, and why?\n2 4 3",
        "back": "33\n\nRemoving 4 first earns 24. Then remove 2 for 6 and finally 3 for 3."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.tokenReward(new int[]{2,3})!=9)throw new AssertionError();if(s.tokenReward(new int[]{5})!=5)throw new AssertionError();"
  },
  {
    "id": "rc-232",
    "number": 232,
    "title": "Trading with a Rest Day",
    "slug": "trading-with-a-rest-day",
    "difficulty": "Medium",
    "tags": "Dynamic programming, State machine",
    "context": "Trade one unit at a time using the given daily prices. A sale forces a full day without buying immediately afterward. With no fees, maximize realized profit.",
    "examples": "Input\n4 9 3 2 8\nOutput\n11\nSell at 9 after buying at 4, rest on day three, then earn 6 on the remaining rise.",
    "solution": "Maintain hold, sold-today, and rest states. A purchase comes only from yesterday’s rest; today’s rest may come from yesterday’s sale. Compute all transitions from old states to enforce a full cooldown.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Buying from yesterday’s sold state violates the one-day cooldown.",
    "followUp": "How would a cooldown of d days change the required history?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int[] p) {\n        int hold = -p[0],\n            sold = Integer.MIN_VALUE / 2,\n            rest = 0;\n        for (int i = 1; i < p.length; i++) {\n            int nh = Math.max(hold, rest - p[i]),\n                ns = hold + p[i],\n                nr = Math.max(rest, sold);\n            hold = nh;\n            sold = ns;\n            rest = nr;\n        }\n        return Math.max(rest, sold);\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Trading with a Rest Day: what state or invariant makes the solution work?",
        "back": "Maintain hold, sold-today, and rest states. A purchase comes only from yesterday’s rest; today’s rest may come from yesterday’s sale. Compute all transitions from old states to enforce a full cooldown."
      },
      {
        "type": "Edge case",
        "front": "Trading with a Rest Day: what implementation trap should you check before submitting?",
        "back": "Buying from yesterday’s sold state violates the one-day cooldown."
      },
      {
        "type": "Complexity",
        "front": "Trading with a Rest Day: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Trading with a Rest Day: what result do you get on this input, and why?\n4 9 3 2 8",
        "back": "11\n\nSell at 9 after buying at 4, rest on day three, then earn 6 on the remaining rise."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxProfit(new int[]{1,2,3,0,2})!=3)throw new AssertionError();if(s.maxProfit(new int[]{5})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-233",
    "number": 233,
    "title": "Trading with a Fixed Fee",
    "slug": "trading-with-a-fixed-fee",
    "difficulty": "Medium",
    "tags": "Dynamic programming, State machine",
    "context": "A trading account may hold zero or one unit. Each completed buy and sell pair incurs the same fee. Maximize the gain after paying all fees.",
    "examples": "Input\n2 9 4 12\n3\nOutput\n9\nThe two rises pay 7 and 8 before fees. Deduct 3 from each.",
    "solution": "Track cash without a share and hold with a share. Sell from old hold and charge the fee once; buy from old cash. Taking maxima preserves the best result for each holding state.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Charge the fee once per complete transaction, not on both buy and sell.",
    "followUp": "Compare charging the fee at purchase versus sale and prove equivalence.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int[] p, int fee) {\n        int cash = 0,\n            hold = -p[0];\n        for (int i = 1; i < p.length; i++) {\n            int oldCash = cash;\n            cash = Math.max(cash, hold + p[i] - fee);\n            hold = Math.max(hold, oldCash - p[i]);\n        }\n        return cash;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Trading with a Fixed Fee: what state or invariant makes the solution work?",
        "back": "Track cash without a share and hold with a share. Sell from old hold and charge the fee once; buy from old cash. Taking maxima preserves the best result for each holding state."
      },
      {
        "type": "Edge case",
        "front": "Trading with a Fixed Fee: what implementation trap should you check before submitting?",
        "back": "Charge the fee once per complete transaction, not on both buy and sell."
      },
      {
        "type": "Complexity",
        "front": "Trading with a Fixed Fee: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Trading with a Fixed Fee: what result do you get on this input, and why?\n2 9 4 12\n3",
        "back": "9\n\nThe two rises pay 7 and 8 before fees. Deduct 3 from each."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxProfit(new int[]{1,4,2,7},2)!=4)throw new AssertionError();if(s.maxProfit(new int[]{7,3,1},2)!=0)throw new AssertionError();"
  },
  {
    "id": "rc-234",
    "number": 234,
    "title": "Profit with Two Trades",
    "slug": "profit-with-two-trades",
    "difficulty": "Hard",
    "tags": "Dynamic programming, Transaction states",
    "context": "Starting with no inventory, choose up to two nonoverlapping buy and sell pairs. Each trade handles one unit. What is the largest total gain?",
    "examples": "Input\n8 2 9 4 11 3 8\nOutput\n14\nBuy at 2 and sell at 9, then buy at 4 and sell at 11. Each trade earns 7.",
    "solution": "Track best balances after first buy, first sell, second buy, and second sell. Each state either persists or performs its corresponding action from the previous state. Reverse update order reads previous-day states.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Second purchase must be funded from the best completed first sale, not from the original zero balance alone.",
    "followUp": "Generalize the four states to at most k transactions.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int[] p) {\n        int b1 = Integer.MIN_VALUE / 2,\n            s1 = 0,\n            b2 = Integer.MIN_VALUE / 2,\n            s2 = 0;\n        for (int x : p) {\n            s2 = Math.max(s2, b2 + x);\n            b2 = Math.max(b2, s1 - x);\n            s1 = Math.max(s1, b1 + x);\n            b1 = Math.max(b1, -x);\n        }\n        return s2;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Profit with Two Trades: what state or invariant makes the solution work?",
        "back": "Track best balances after first buy, first sell, second buy, and second sell. Each state either persists or performs its corresponding action from the previous state. Reverse update order reads previous-day states."
      },
      {
        "type": "Edge case",
        "front": "Profit with Two Trades: what implementation trap should you check before submitting?",
        "back": "Second purchase must be funded from the best completed first sale, not from the original zero balance alone."
      },
      {
        "type": "Complexity",
        "front": "Profit with Two Trades: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Profit with Two Trades: what result do you get on this input, and why?\n8 2 9 4 11 3 8",
        "back": "14\n\nBuy at 2 and sell at 9, then buy at 4 and sell at 11. Each trade earns 7."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxProfit(new int[]{1,4,2,7})!=8)throw new AssertionError();if(s.maxProfit(new int[]{8,4,1})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-235",
    "number": 235,
    "title": "Profit with a Trade Limit",
    "slug": "profit-with-a-trade-limit",
    "difficulty": "Hard",
    "tags": "Dynamic programming, Transaction states",
    "context": "A desk is allowed at most k trades across a sequence of daily prices. One trade buys a unit and later sells it. Hold at most one unit and maximize total gain.",
    "examples": "Input\n2\n9 2 7 4 12 3 6\nOutput\n13\nThe trades from 2 to 7 and 4 to 12 earn 5 and 8. The later gain of 3 cannot improve that total.",
    "solution": "For transaction number t, maintain buy[t] and sell[t]. A buy uses sell[t-1]-price; a sale uses buy[t]+price. Update t downward. When k>=n/2 the limit cannot bind, so collect every positive adjacent rise.",
    "timeComplexity": "O(n * min(k,n)), with O(n) unlimited branch",
    "spaceComplexity": "O(k), O(1) in unlimited branch",
    "pitfall": "Handle k=0 and empty prices; initialize buy states to negative infinity rather than zero.",
    "followUp": "Add a cooldown or fee while preserving the transaction-count dimension.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxProfit(int k, int[] p) {\n        int n = p.length;\n        if (k == 0 || n == 0) return 0;\n        if (k >= n / 2) {\n            int ans = 0;\n            for (int i = 1; i < n; i++) ans += Math.max(0, p[i] - p[i - 1]);\n            return ans;\n        }\n        int[] buy = new int[k + 1],\n            sell = new int[k + 1];\n        Arrays.fill(buy, Integer.MIN_VALUE / 2);\n        for (int x : p)\n            for (int t = k; t >= 1; t--) {\n                sell[t] = Math.max(sell[t], buy[t] + x);\n                buy[t] = Math.max(buy[t], sell[t - 1] - x);\n            }\n        return sell[k];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Profit with a Trade Limit: what state or invariant makes the solution work?",
        "back": "For transaction number t, maintain buy[t] and sell[t]. A buy uses sell[t-1]-price; a sale uses buy[t]+price. Update t downward. When k>=n/2 the limit cannot bind, so collect every positive adjacent rise."
      },
      {
        "type": "Edge case",
        "front": "Profit with a Trade Limit: what implementation trap should you check before submitting?",
        "back": "Handle k=0 and empty prices; initialize buy states to negative infinity rather than zero."
      },
      {
        "type": "Complexity",
        "front": "Profit with a Trade Limit: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * min(k,n)), with O(n) unlimited branch. Space: O(k), O(1) in unlimited branch. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Profit with a Trade Limit: what result do you get on this input, and why?\n2\n9 2 7 4 12 3 6",
        "back": "13\n\nThe trades from 2 to 7 and 4 to 12 earn 5 and 8. The later gain of 3 cannot improve that total."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxProfit(1,new int[]{1,4,2,7})!=6)throw new AssertionError();if(s.maxProfit(2,new int[]{1,4,2,7})!=8||s.maxProfit(0,new int[]{1,4})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-236",
    "number": 236,
    "title": "Cheapest Step Sequence",
    "slug": "cheapest-step-sequence",
    "difficulty": "Easy",
    "tags": "Dynamic programming, Rolling state",
    "context": "A staircase charges you each time you leave a step. Start at index 0 or 1 and move up one or two steps each time. Minimize the toll to reach the free landing beyond the array.",
    "examples": "Input\n8 3 6 2 9 4\nOutput\n9\nPay 3 at index 1, 2 at index 3 and 4 at index 5 before stepping onto the landing.",
    "solution": "dp[i] is the cheapest cost to stand at position i before paying it. For i>=2, choose between dp[i-1]+cost[i-1] and dp[i-2]+cost[i-2]. Both allowed starting positions cost zero initially.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The target is index n, beyond the array; do not force payment for the final physical step.",
    "followUp": "Return the paid step indices along one cheapest route.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int minCostClimbingStairs(int[] cost) {\n        int a = 0,\n            b = 0;\n        for (int i = 2; i <= cost.length; i++) {\n            int c = Math.min(b + cost[i - 1], a + cost[i - 2]);\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Cheapest Step Sequence: what state or invariant makes the solution work?",
        "back": "dp[i] is the cheapest cost to stand at position i before paying it. For i>=2, choose between dp[i-1]+cost[i-1] and dp[i-2]+cost[i-2]. Both allowed starting positions cost zero initially."
      },
      {
        "type": "Edge case",
        "front": "Cheapest Step Sequence: what implementation trap should you check before submitting?",
        "back": "The target is index n, beyond the array; do not force payment for the final physical step."
      },
      {
        "type": "Complexity",
        "front": "Cheapest Step Sequence: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Cheapest Step Sequence: what result do you get on this input, and why?\n8 3 6 2 9 4",
        "back": "9\n\nPay 3 at index 1, 2 at index 3 and 4 at index 5 before stepping onto the landing."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.minCostClimbingStairs(new int[]{4,2,7})!=2)throw new AssertionError();if(s.minCostClimbingStairs(new int[]{0,0})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-237",
    "number": 237,
    "title": "Three-Term Recurrence",
    "slug": "three-term-recurrence",
    "difficulty": "Easy",
    "tags": "Dynamic programming, Rolling state",
    "context": "A counter begins with 0, 1, 1. Generate every later reading by adding the previous three readings. Report the reading at index n.",
    "examples": "Input\n7\nOutput\n24\nAfter the initial readings come 2, 4, 7, 13 and 24.",
    "solution": "Carry exactly the previous three terms and shift them after calculating the next. The recurrence needs no earlier history.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Handle n=0 separately from the two initial ones, and compute the next term before shifting.",
    "followUp": "Express the recurrence as a 3x3 matrix for logarithmic-time exponentiation.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int tribonacci(int n) {\n        if (n == 0) return 0;\n        if (n <= 2) return 1;\n        int a = 0,\n            b = 1,\n            c = 1;\n        for (int i = 3; i <= n; i++) {\n            int d = a + b + c;\n            a = b;\n            b = c;\n            c = d;\n        }\n        return c;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Three-Term Recurrence: what state or invariant makes the solution work?",
        "back": "Carry exactly the previous three terms and shift them after calculating the next. The recurrence needs no earlier history."
      },
      {
        "type": "Edge case",
        "front": "Three-Term Recurrence: what implementation trap should you check before submitting?",
        "back": "Handle n=0 separately from the two initial ones, and compute the next term before shifting."
      },
      {
        "type": "Complexity",
        "front": "Three-Term Recurrence: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Three-Term Recurrence: what result do you get on this input, and why?\n7",
        "back": "24\n\nAfter the initial readings come 2, 4, 7, 13 and 24."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.tribonacci(4)!=4)throw new AssertionError();if(s.tribonacci(0)!=0||s.tribonacci(2)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-238",
    "number": 238,
    "title": "Tile a Two-Row Board",
    "slug": "tile-a-two-row-board",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Profile states",
    "context": "Cover a two-row strip of width n exactly with dominoes and L-shaped trominoes. Pieces may rotate but cannot overlap. Count distinct coverings by the sets of cells occupied together. Return the count modulo 1,000,000,007.",
    "examples": "Input\n4\nOutput\n11\nFive coverings use only dominoes. Six more include a pair of L pieces.",
    "solution": "Full-board and one-cell-gap states reduce to f[n]=2*f[n-1]+f[n-3]. Base counts are f[0]=1, f[1]=1, f[2]=2. The gap states account for paired tromino boundaries that a Fibonacci recurrence misses.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "pitfall": "Use long for 2*f[n-1]+f[n-3] before taking the modulus; an int can overflow.",
    "followUp": "Derive the compressed recurrence explicitly from full and gap states.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numTilings(int n) {\n        if (n <= 2) return n;\n        long mod = 1_000_000_007L;\n        long[] dp = new long[n + 1];\n        dp[0] = 1;\n        dp[1] = 1;\n        dp[2] = 2;\n        for (int i = 3; i <= n; i++) dp[i] = (2 * dp[i - 1] + dp[i - 3]) % mod;\n        return (int) dp[n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Tile a Two-Row Board: what state or invariant makes the solution work?",
        "back": "Full-board and one-cell-gap states reduce to f[n]=2*f[n-1]+f[n-3]. Base counts are f[0]=1, f[1]=1, f[2]=2. The gap states account for paired tromino boundaries that a Fibonacci recurrence misses."
      },
      {
        "type": "Edge case",
        "front": "Tile a Two-Row Board: what implementation trap should you check before submitting?",
        "back": "Use long for 2*f[n-1]+f[n-3] before taking the modulus; an int can overflow."
      },
      {
        "type": "Complexity",
        "front": "Tile a Two-Row Board: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Tile a Two-Row Board: what result do you get on this input, and why?\n4",
        "back": "11\n\nFive coverings use only dominoes. Six more include a pair of L pieces."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.numTilings(2)!=2)throw new AssertionError();if(s.numTilings(3)!=5||s.numTilings(4)!=11)throw new AssertionError();"
  },
  {
    "id": "rc-239",
    "number": 239,
    "title": "Maximize Block Replacement Totals",
    "slug": "maximize-block-replacement-totals",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Partition boundaries",
    "context": "Split the array into consecutive blocks of at most k entries. In each block raise every entry to that block’s largest value. Find the greatest total obtainable.",
    "examples": "Input\n3 8 2 6 1\n2\nOutput\n31\nUsing blocks [3,8], [2,6] and [1] totals 29. Choosing [3], [8,2] and [6,1] gives 31.",
    "solution": "dp[i] is the best total for the first i items. Try every final block length up to k, maintaining its maximum while extending backward; candidate score is dp[i-length]+length*blockMax.",
    "timeComplexity": "O(nk)",
    "spaceComplexity": "O(n)",
    "pitfall": "A locally attractive block can hurt later choices; maximize over every valid final boundary.",
    "followUp": "Store the winning block length to reconstruct an optimal partition.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int maxSumAfterPartitioning(int[] a, int k) {\n        int[] dp = new int[a.length + 1];\n        for (int i = 1; i <= a.length; i++) {\n            int max = 0;\n            for (int len = 1; len <= k && len <= i; len++) {\n                max = Math.max(max, a[i - len]);\n                dp[i] = Math.max(dp[i], dp[i - len] + max * len);\n            }\n        }\n        return dp[a.length];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Maximize Block Replacement Totals: what state or invariant makes the solution work?",
        "back": "dp[i] is the best total for the first i items. Try every final block length up to k, maintaining its maximum while extending backward; candidate score is dp[i-length]+length*blockMax."
      },
      {
        "type": "Edge case",
        "front": "Maximize Block Replacement Totals: what implementation trap should you check before submitting?",
        "back": "A locally attractive block can hurt later choices; maximize over every valid final boundary."
      },
      {
        "type": "Complexity",
        "front": "Maximize Block Replacement Totals: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(nk). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Maximize Block Replacement Totals: what result do you get on this input, and why?\n3 8 2 6 1\n2",
        "back": "31\n\nUsing blocks [3,8], [2,6] and [1] totals 29. Choosing [3], [8,2] and [6,1] gives 31."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.maxSumAfterPartitioning(new int[]{1,5,2},2)!=12)throw new AssertionError();if(s.maxSumAfterPartitioning(new int[]{1,5,2},1)!=8)throw new AssertionError();"
  },
  {
    "id": "rc-240",
    "number": 240,
    "title": "Binary Strings Under Two Budgets",
    "slug": "binary-strings-under-two-budgets",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Two-budget knapsack",
    "context": "Select as many listed binary strings as possible without exceeding separate total budgets for zeros and ones. Each entry is available once, even if strings repeat.",
    "examples": "Input\n01 00 1 10 0\n3 2\nOutput\n3\nSelecting 00, 1 and 10 spends three zeros and two ones. Any four entries require at least six bits.",
    "solution": "dp[z][o] stores the maximum chosen count within budgets z and o. For each string count its zeros/ones, then update both budgets downward to enforce single use.",
    "timeComplexity": "O(total input characters + number of strings * m * n)",
    "spaceComplexity": "O(mn)",
    "pitfall": "Both budget loops must descend; ascending either dimension can reuse the same string.",
    "followUp": "How would you reconstruct which string indices were selected?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int findMaxForm(String[] strs, int m, int n) {\n        int[][] dp = new int[m + 1][n + 1];\n        for (String s : strs) {\n            int zero = 0;\n            for (char c : s.toCharArray()) if (c == '0') zero++;\n            int one = s.length() - zero;\n            for (int z = m; z >= zero; z--) for (int o = n; o >= one; o--) dp[\n                z\n            ][o] = Math.max(dp[z][o], 1 + dp[z - zero][o - one]);\n        }\n        return dp[m][n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Binary Strings Under Two Budgets: what state or invariant makes the solution work?",
        "back": "dp[z][o] stores the maximum chosen count within budgets z and o. For each string count its zeros/ones, then update both budgets downward to enforce single use."
      },
      {
        "type": "Edge case",
        "front": "Binary Strings Under Two Budgets: what implementation trap should you check before submitting?",
        "back": "Both budget loops must descend; ascending either dimension can reuse the same string."
      },
      {
        "type": "Complexity",
        "front": "Binary Strings Under Two Budgets: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(total input characters + number of strings * m * n). Space: O(mn). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Binary Strings Under Two Budgets: what result do you get on this input, and why?\n01 00 1 10 0\n3 2",
        "back": "3\n\nSelecting 00, 1 and 10 spends three zeros and two ones. Any four entries require at least six bits."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.findMaxForm(new String[]{\"0\",\"1\",\"01\"},1,1)!=2)throw new AssertionError();if(s.findMaxForm(new String[]{\"00\"},1,2)!=0)throw new AssertionError();"
  },
  {
    "id": "rc-241",
    "number": 241,
    "title": "Fewest Square Terms",
    "slug": "fewest-square-terms",
    "difficulty": "Medium",
    "tags": "Dynamic programming, Unbounded choices",
    "context": "Represent a positive total using as few positive perfect squares as possible. A square may be used repeatedly. Return the least number of terms.",
    "examples": "Input\n23\nOutput\n4\nNine plus nine plus four plus one gives 23. No choice of three or fewer squares from 1, 4, 9 and 16 works.",
    "solution": "Let dp[x] be the minimum count for x. Try each square j*j<=x as the final summand and extend dp[x-j*j]. Start dp[0]=0; all smaller sums are already solved.",
    "timeComplexity": "O(n * sqrt(n))",
    "spaceComplexity": "O(n)",
    "pitfall": "Greedily taking the largest square can fail, such as 12: 9+1+1+1 loses to 4+4+4.",
    "followUp": "Compare DP with BFS over residual sums and number-theoretic bounds.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int numSquares(int n) {\n        int[] dp = new int[n + 1];\n        for (int x = 1; x <= n; x++) {\n            dp[x] = x;\n            for (int j = 1; j * j <= x; j++) dp[x] = Math.min(\n                dp[x],\n                dp[x - j * j] + 1\n            );\n        }\n        return dp[n];\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Fewest Square Terms: what state or invariant makes the solution work?",
        "back": "Let dp[x] be the minimum count for x. Try each square j*j<=x as the final summand and extend dp[x-j*j]. Start dp[0]=0; all smaller sums are already solved."
      },
      {
        "type": "Edge case",
        "front": "Fewest Square Terms: what implementation trap should you check before submitting?",
        "back": "Greedily taking the largest square can fail, such as 12: 9+1+1+1 loses to 4+4+4."
      },
      {
        "type": "Complexity",
        "front": "Fewest Square Terms: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n * sqrt(n)). Space: O(n). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Fewest Square Terms: what result do you get on this input, and why?\n23",
        "back": "4\n\nNine plus nine plus four plus one gives 23. No choice of three or fewer squares from 1, 4, 9 and 16 works."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.numSquares(13)!=2)throw new AssertionError();if(s.numSquares(12)!=3)throw new AssertionError();"
  },
  {
    "id": "rc-242",
    "number": 242,
    "title": "Unpaired Value Among Pairs",
    "slug": "unpaired-value-among-pairs",
    "difficulty": "Easy",
    "tags": "Bit manipulation, XOR",
    "context": "Every ID in a batch occurs twice except one ID that occurs once. Recover the lone ID without allocating a table.",
    "examples": "Input\n18 -7 2 18 2\nOutput\n-7\nThe copies of 18 and 2 cancel in pairs, leaving −7.",
    "solution": "XOR all values. Equal pairs cancel because x XOR x=0, and zero is the identity. Associativity and commutativity leave exactly the unpaired bit pattern.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "The cancellation proof depends on the exact multiplicity guarantee; it does not solve arbitrary frequency anomalies.",
    "followUp": "How does the problem change when other values occur three times?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int singleNumber(int[] nums) {\n        int ans = 0;\n        for (int x : nums) ans ^= x;\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Unpaired Value Among Pairs: what state or invariant makes the solution work?",
        "back": "XOR all values. Equal pairs cancel because x XOR x=0, and zero is the identity. Associativity and commutativity leave exactly the unpaired bit pattern."
      },
      {
        "type": "Edge case",
        "front": "Unpaired Value Among Pairs: what implementation trap should you check before submitting?",
        "back": "The cancellation proof depends on the exact multiplicity guarantee; it does not solve arbitrary frequency anomalies."
      },
      {
        "type": "Complexity",
        "front": "Unpaired Value Among Pairs: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Unpaired Value Among Pairs: what result do you get on this input, and why?\n18 -7 2 18 2",
        "back": "-7\n\nThe copies of 18 and 2 cancel in pairs, leaving −7."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.singleNumber(new int[]{7,2,7})!=2)throw new AssertionError();if(s.singleNumber(new int[]{-4})!=-4)throw new AssertionError();"
  },
  {
    "id": "rc-243",
    "number": 243,
    "title": "Unpaired Value Among Triples",
    "slug": "unpaired-value-among-triples",
    "difficulty": "Medium",
    "tags": "Bit manipulation, Modular counting",
    "context": "All signed readings except one were recorded three times. Identify the reading recorded only once using linear time and constant extra storage.",
    "examples": "Input\n-11 9 4 9 -11 -11 9\nOutput\n4\nThere are three copies each of −11 and 9. Only 4 appears once.",
    "solution": "For each of the 32 bit positions, sum that bit across all integers modulo three. Reassemble the positions whose residue is one. Java’s sign bit is reconstructed like every other bit.",
    "timeComplexity": "O(32n), hence O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Inspect all 32 bits, including bit 31; ignoring the sign bit breaks negative answers.",
    "followUp": "Derive the two-register finite-state machine that tracks bit counts modulo three in one pass.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int singleNumber(int[] nums) {\n        int ans = 0;\n        for (int b = 0; b < 32; b++) {\n            int residue = 0;\n            for (int x : nums) residue = (residue + ((x >>> b) & 1)) % 3;\n            if (residue == 1) ans |= 1 << b;\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Unpaired Value Among Triples: what state or invariant makes the solution work?",
        "back": "For each of the 32 bit positions, sum that bit across all integers modulo three. Reassemble the positions whose residue is one. Java’s sign bit is reconstructed like every other bit."
      },
      {
        "type": "Edge case",
        "front": "Unpaired Value Among Triples: what implementation trap should you check before submitting?",
        "back": "Inspect all 32 bits, including bit 31; ignoring the sign bit breaks negative answers."
      },
      {
        "type": "Complexity",
        "front": "Unpaired Value Among Triples: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(32n), hence O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Unpaired Value Among Triples: what result do you get on this input, and why?\n-11 9 4 9 -11 -11 9",
        "back": "4\n\nThere are three copies each of −11 and 9. Only 4 appears once."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.singleNumber(new int[]{5,5,5,-2})!=-2)throw new AssertionError();if(s.singleNumber(new int[]{0,4,4,4})!=0)throw new AssertionError();"
  },
  {
    "id": "rc-244",
    "number": 244,
    "title": "Two Unpaired Values",
    "slug": "two-unpaired-values",
    "difficulty": "Medium",
    "tags": "Bit manipulation, XOR partition",
    "context": "A batch contains exactly two distinct IDs with no partner. Every other ID occurs twice. Recover both lone IDs in linear time using constant working space.",
    "examples": "Input\n8 3 6 8 11 3\nOutput\n6 11\nThe repeated IDs are 8 and 3. Neither 6 nor 11 has a partner.",
    "solution": "XOR gives a XOR b, which is nonzero. Isolate one set bit and partition all values by it. The unique values land in different groups while each duplicate pair stays together and cancels.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "pitfall": "Use a differentiating bit of the combined XOR; partitioning by an arbitrary bit may put both unique values together.",
    "followUp": "Explain why x & -x works even when only the sign bit is set in Java.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] singleNumber(int[] nums) {\n        int x = 0;\n        for (int v : nums) x ^= v;\n        int bit = x & -x,\n            a = 0,\n            b = 0;\n        for (int v : nums)\n            if ((v & bit) == 0) a ^= v;\n            else b ^= v;\n        return new int[] { a, b };\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Two Unpaired Values: what state or invariant makes the solution work?",
        "back": "XOR gives a XOR b, which is nonzero. Isolate one set bit and partition all values by it. The unique values land in different groups while each duplicate pair stays together and cancels."
      },
      {
        "type": "Edge case",
        "front": "Two Unpaired Values: what implementation trap should you check before submitting?",
        "back": "Use a differentiating bit of the combined XOR; partitioning by an arbitrary bit may put both unique values together."
      },
      {
        "type": "Complexity",
        "front": "Two Unpaired Values: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Two Unpaired Values: what result do you get on this input, and why?\n8 3 6 8 11 3",
        "back": "6 11\n\nThe repeated IDs are 8 and 3. Neither 6 nor 11 has a partner."
      }
    ],
    "testCode": "Solution s = new Solution();\nint[] a=s.singleNumber(new int[]{1,2,1,3});Arrays.sort(a);if(!Arrays.equals(a,new int[]{2,3}))throw new AssertionError();int[] b=s.singleNumber(new int[]{0,Integer.MIN_VALUE});Arrays.sort(b);if(!Arrays.equals(b,new int[]{Integer.MIN_VALUE,0}))throw new AssertionError();"
  },
  {
    "id": "rc-245",
    "number": 245,
    "title": "Count Set Bits",
    "slug": "count-set-bits",
    "difficulty": "Easy",
    "tags": "Bit manipulation, Brian Kernighan",
    "context": "Given an integer, return the number of bits equal to 1 in its binary representation.",
    "examples": "Input\n86\nOutput\n4\nThe binary digits of 86 are 1010110, with four ones.",
    "solution": "Repeatedly apply n &= n-1, which clears the lowest set bit. Each iteration removes exactly one bit, so the iteration count is the population count.",
    "timeComplexity": "O(number of set bits), at most 32",
    "spaceComplexity": "O(1)",
    "pitfall": "Use n!=0 rather than n>0 if the API can supply an unsigned bit pattern represented as a negative Java int.",
    "followUp": "Compare this with a byte lookup table or a hardware population-count instruction.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) {\n            n &= n - 1;\n            count++;\n        }\n        return count;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Count Set Bits: what state or invariant makes the solution work?",
        "back": "Repeatedly apply n &= n-1, which clears the lowest set bit. Each iteration removes exactly one bit, so the iteration count is the population count."
      },
      {
        "type": "Edge case",
        "front": "Count Set Bits: what implementation trap should you check before submitting?",
        "back": "Use n!=0 rather than n>0 if the API can supply an unsigned bit pattern represented as a negative Java int."
      },
      {
        "type": "Complexity",
        "front": "Count Set Bits: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(number of set bits), at most 32. Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Count Set Bits: what result do you get on this input, and why?\n86",
        "back": "4\n\nThe binary digits of 86 are 1010110, with four ones."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.hammingWeight(10)!=2)throw new AssertionError();if(s.hammingWeight(1)!=1||s.hammingWeight(-1)!=32)throw new AssertionError();"
  },
  {
    "id": "rc-246",
    "number": 246,
    "title": "Reverse a Binary Word",
    "slug": "reverse-a-binary-word",
    "difficulty": "Easy",
    "tags": "Bit manipulation, Fixed-width representation",
    "context": "A device transmits a fixed 32-bit word in the opposite bit order. Move bit i to position 31 − i and return the resulting integer, retaining all 32 positions.",
    "examples": "Input\n10\nOutput\n1342177280\nBits 1 and 3 move to positions 30 and 28. Their values add to 1342177280.",
    "solution": "Repeat exactly 32 times: shift the result left, append the source low bit, and unsigned-shift the source right. After i steps the result contains the reverse of the first i consumed bits.",
    "timeComplexity": "O(32), hence O(1)",
    "spaceComplexity": "O(1)",
    "pitfall": "Do not stop when n becomes zero; remaining leading zeros must become trailing zeros in the fixed-width reversal.",
    "followUp": "How could a precomputed reversed-byte table accelerate repeated calls?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int reverseBits(int n) {\n        int ans = 0;\n        for (int i = 0; i < 32; i++) {\n            ans = (ans << 1) | (n & 1);\n            n >>>= 1;\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Reverse a Binary Word: what state or invariant makes the solution work?",
        "back": "Repeat exactly 32 times: shift the result left, append the source low bit, and unsigned-shift the source right. After i steps the result contains the reverse of the first i consumed bits."
      },
      {
        "type": "Edge case",
        "front": "Reverse a Binary Word: what implementation trap should you check before submitting?",
        "back": "Do not stop when n becomes zero; remaining leading zeros must become trailing zeros in the fixed-width reversal."
      },
      {
        "type": "Complexity",
        "front": "Reverse a Binary Word: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(32), hence O(1). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Reverse a Binary Word: what result do you get on this input, and why?\n10",
        "back": "1342177280\n\nBits 1 and 3 move to positions 30 and 28. Their values add to 1342177280."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.reverseBits(2)!=1073741824)throw new AssertionError();if(s.reverseBits(0)!=0||s.reverseBits(1)!=Integer.MIN_VALUE||s.reverseBits(Integer.MIN_VALUE)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-247",
    "number": 247,
    "title": "Population Counts Through a Limit",
    "slug": "population-counts-through-a-limit",
    "difficulty": "Easy",
    "tags": "Bit manipulation, Dynamic programming",
    "context": "Build a lookup table giving the number of one bits in each integer from zero through n. Fill it in linear total time.",
    "examples": "Input\n7\nOutput\n0 1 1 2 1 2 2 3\nThe values 4 through 7 prepend a one to the two-bit patterns for 0 through 3.",
    "solution": "Removing the lowest set bit leaves a smaller already-solved integer. Thus bits[i]=bits[i&(i-1)]+1, with bits[0]=0.",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) auxiliary beyond O(n) output",
    "pitfall": "Include index zero and allocate n+1 entries; n itself is part of the required range.",
    "followUp": "Show the alternative recurrence bits[i]=bits[i>>>1]+(i&1).",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int[] countBits(int n) {\n        int[] bits = new int[n + 1];\n        for (int i = 1; i <= n; i++) bits[i] = bits[i & (i - 1)] + 1;\n        return bits;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Population Counts Through a Limit: what state or invariant makes the solution work?",
        "back": "Removing the lowest set bit leaves a smaller already-solved integer. Thus bits[i]=bits[i&(i-1)]+1, with bits[0]=0."
      },
      {
        "type": "Edge case",
        "front": "Population Counts Through a Limit: what implementation trap should you check before submitting?",
        "back": "Include index zero and allocate n+1 entries; n itself is part of the required range."
      },
      {
        "type": "Complexity",
        "front": "Population Counts Through a Limit: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(n). Space: O(1) auxiliary beyond O(n) output. Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Population Counts Through a Limit: what result do you get on this input, and why?\n7",
        "back": "0 1 1 2 1 2 2 3\n\nThe values 4 through 7 prepend a one to the two-bit patterns for 0 through 3."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!Arrays.equals(s.countBits(4),new int[]{0,1,1,2,1}))throw new AssertionError();if(!Arrays.equals(s.countBits(0),new int[]{0}))throw new AssertionError();"
  },
  {
    "id": "rc-248",
    "number": 248,
    "title": "Shared Bits Across a Range",
    "slug": "shared-bits-across-a-range",
    "difficulty": "Medium",
    "tags": "Bit manipulation, Common prefix",
    "context": "Given two integers left and right, compute the bitwise AND of every integer in the inclusive interval [left, right]. Return the result as a decimal integer.",
    "examples": "Input\n24 29\nOutput\n24\nAll six numbers begin with binary 11 in the top two occupied places. Lower bits each disappear somewhere.",
    "solution": "Right-shift both endpoints until they are equal, counting shifts. All differing suffix positions encounter a zero somewhere in the interval; shift the common prefix back to obtain the AND.",
    "timeComplexity": "O(31)",
    "spaceComplexity": "O(1)",
    "pitfall": "Do not iterate through every integer in a potentially billion-element range.",
    "followUp": "Prove that every bit below the highest differing endpoint bit becomes zero.",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public int rangeBitwiseAnd(int left, int right) {\n        int shift = 0;\n        while (left != right) {\n            left >>>= 1;\n            right >>>= 1;\n            shift++;\n        }\n        return left << shift;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Shared Bits Across a Range: what state or invariant makes the solution work?",
        "back": "Right-shift both endpoints until they are equal, counting shifts. All differing suffix positions encounter a zero somewhere in the interval; shift the common prefix back to obtain the AND."
      },
      {
        "type": "Edge case",
        "front": "Shared Bits Across a Range: what implementation trap should you check before submitting?",
        "back": "Do not iterate through every integer in a potentially billion-element range."
      },
      {
        "type": "Complexity",
        "front": "Shared Bits Across a Range: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(31). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Shared Bits Across a Range: what result do you get on this input, and why?\n24 29",
        "back": "24\n\nAll six numbers begin with binary 11 in the top two occupied places. Lower bits each disappear somewhere."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(s.rangeBitwiseAnd(12,15)!=12)throw new AssertionError();if(s.rangeBitwiseAnd(0,Integer.MAX_VALUE)!=0||s.rangeBitwiseAnd(7,7)!=7)throw new AssertionError();"
  },
  {
    "id": "rc-249",
    "number": 249,
    "title": "Integer Exponentiation",
    "slug": "integer-exponentiation",
    "difficulty": "Medium",
    "tags": "Math, Binary exponentiation",
    "context": "Compute x raised to an integer power n without using a library power routine. Use logarithmically many multiplications and handle negative powers.",
    "examples": "Input\n4 -2\nOutput\n0.0625\nA power of −2 takes the reciprocal of 4 squared, giving one sixteenth.",
    "solution": "Promote the exponent to long before negating. For a negative exponent invert the base. Scan exponent bits: multiply the result on a set bit, square the base, then halve the exponent.",
    "timeComplexity": "O(log(|n| + 1))",
    "spaceComplexity": "O(1)",
    "pitfall": "Negating Integer.MIN_VALUE as an int overflows; convert to long first.",
    "followUp": "How would modular exponentiation differ, especially for negative exponents?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public double myPow(double x, int n) {\n        long exp = n;\n        if (exp < 0) {\n            x = 1 / x;\n            exp = -exp;\n        }\n        double ans = 1;\n        while (exp > 0) {\n            if ((exp & 1) == 1) ans *= x;\n            x *= x;\n            exp >>= 1;\n        }\n        return ans;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Integer Exponentiation: what state or invariant makes the solution work?",
        "back": "Promote the exponent to long before negating. For a negative exponent invert the base. Scan exponent bits: multiply the result on a set bit, square the base, then halve the exponent."
      },
      {
        "type": "Edge case",
        "front": "Integer Exponentiation: what implementation trap should you check before submitting?",
        "back": "Negating Integer.MIN_VALUE as an int overflows; convert to long first."
      },
      {
        "type": "Complexity",
        "front": "Integer Exponentiation: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(log(|n| + 1)). Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Integer Exponentiation: what result do you get on this input, and why?\n4 -2",
        "back": "0.0625\n\nA power of −2 takes the reciprocal of 4 squared, giving one sixteenth."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(Math.abs(s.myPow(2,-3)-0.125)>1e-12)throw new AssertionError();if(s.myPow(3,0)!=1||s.myPow(1,Integer.MIN_VALUE)!=1)throw new AssertionError();"
  },
  {
    "id": "rc-250",
    "number": 250,
    "title": "Repeated Digit-Square Totals",
    "slug": "repeated-digit-square-totals",
    "difficulty": "Easy",
    "tags": "Math, Cycle detection",
    "context": "Replace a positive counter by the sum of the squares of its decimal digits, then repeat. Decide whether the counter ever reaches 1 or becomes trapped in another cycle.",
    "examples": "Input\n28\nOutput\ntrue\nThe sequence runs from 28 through 68, 100 and finally 1.",
    "solution": "The digit-square transform maps into a bounded set, so every sequence reaches one or a cycle. Floyd’s slow/fast pointers detect the cycle in constant space; a meeting at one means happiness.",
    "timeComplexity": "O(log n + C), C=bounded digit-square state traversal for fixed-width integers",
    "spaceComplexity": "O(1)",
    "pitfall": "A non-one value can repeat forever; the loop needs cycle detection rather than only a check for one.",
    "followUp": "Why does summing digit squares eventually enter a small bounded state space?",
    "code": "import java.util.*;\n\nclass Solution {\n\n    public boolean isHappy(int n) {\n        int slow = n,\n            fast = n;\n        do {\n            slow = next(slow);\n            fast = next(next(fast));\n        } while (slow != fast);\n        return slow == 1;\n    }\n\n    private int next(int n) {\n        int sum = 0;\n        while (n > 0) {\n            int d = n % 10;\n            sum += d * d;\n            n /= 10;\n        }\n        return sum;\n    }\n}\n",
    "cards": [
      {
        "type": "Key insight",
        "front": "Repeated Digit-Square Totals: what state or invariant makes the solution work?",
        "back": "The digit-square transform maps into a bounded set, so every sequence reaches one or a cycle. Floyd’s slow/fast pointers detect the cycle in constant space; a meeting at one means happiness."
      },
      {
        "type": "Edge case",
        "front": "Repeated Digit-Square Totals: what implementation trap should you check before submitting?",
        "back": "A non-one value can repeat forever; the loop needs cycle detection rather than only a check for one."
      },
      {
        "type": "Complexity",
        "front": "Repeated Digit-Square Totals: give the time and auxiliary-space bounds, and explain the dominant work.",
        "back": "Time: O(log n + C), C=bounded digit-square state traversal for fixed-width integers. Space: O(1). Count the states/transitions in the supplied solution; include recursion and output where stated."
      },
      {
        "type": "Algorithm steps",
        "front": "Repeated Digit-Square Totals: what result do you get on this input, and why?\n28",
        "back": "true\n\nThe sequence runs from 28 through 68, 100 and finally 1."
      }
    ],
    "testCode": "Solution s = new Solution();\nif(!s.isHappy(7))throw new AssertionError();if(s.isHappy(2))throw new AssertionError();"
  }
];
