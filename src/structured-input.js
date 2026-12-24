// Each pair describes a solver argument and its wire format, in input order.
export function structured(n) {
  const head = ["head", "chain"],
    root = ["root", "tree"],
    target = ["target", "int"];
  if ([85, 87, 107].includes(n))
    return [
      ["first", "chain"],
      ["second", "chain"],
    ];
  if ([86, 90, 91, 94, 102].includes(n))
    return [
      head,
      [
        { 86: "distance", 90: "size", 91: "shift", 94: "pivot", 102: "value" }[
          n
        ],
        "int",
      ],
    ];
  if ([89, 92, 93, 98, 99, 100, 103, 104, 106, 108].includes(n)) return [head];
  if (n === 145)
    return [
      ["first", "tree"],
      ["second", "tree"],
    ];
  if ([155, 156, 167].includes(n))
    return [root, n === 167 ? ["rank", "int"] : target];
  if (
    [
      143, 144, 146, 147, 148, 149, 153, 154, 157, 158, 159, 160, 161, 162, 163,
      166,
    ].includes(n)
  )
    return [root];
  if ([59, 60, 137, 141].includes(n))
    return [
      [n === 141 ? "points" : "matrix", "matrix"],
      n >= 137 ? ["k", "int"] : target,
    ];
  if ([170, 171, 182, 184].includes(n))
    return [
      ["count", "int"],
      ["edges", "matrix"],
    ];
  if (
    [
      68, 69, 79, 88, 169, 174, 175, 179, 181, 183, 188, 189, 190, 193, 222,
      223,
    ].includes(n)
  )
    return [
      [
        {
          68: "intervals",
          69: "intervals",
          79: "people",
          88: "chains",
          169: "neighbors",
          174: "connections",
          175: "rooms",
          181: "graph",
          183: "edges",
          188: "points",
          190: "graph",
          223: "triangle",
        }[n] ?? "grid",
        "matrix",
      ],
    ];
  if ([116, 168, 176, 191, 194, 195, 221, 224].includes(n))
    return [["grid", "digits"]];
}

export const decoders = {
  matrix: {
    Java: String.raw`    static int[][] matrix(String line) {
        String inner = line.replaceAll("\\s", "");
        if (inner.equals("[]")) return new int[0][];
        String[] rows = inner.substring(2, inner.length()-2).split("\\],\\[", -1);
        int[][] out = new int[rows.length][];
        for (int i=0; i<rows.length; ++i)
            out[i] = rows[i].isEmpty() ? new int[0] : Arrays.stream(rows[i].split(",")).mapToInt(Integer::parseInt).toArray();
        return out;
    }`,
    Python: `import json
matrix = json.loads`,
    "C++": `vector<vector<int>> matrix(string line) {
    vector<vector<int>> rows;
    istringstream in(line);
    char c;
    in >> c;
    while (in >> c && c == '[') {
        rows.emplace_back();
        while (in >> ws && in.peek() != ']') {
            int x;
            if (!(in >> x)) break;
            rows.back().push_back(x);
            if (in >> ws && in.peek() == ',') in.get();
        }
        in >> c;
        if (!(in >> c) || c != ',') break;
    }
    return rows;
}`,
  },
  digits: {
    Java: `    static int[][] digits(String[] lines) {
        return Arrays.stream(lines).filter(s -> !s.isBlank()).map(s -> s.trim().chars().map(c -> c-'0').toArray()).toArray(int[][]::new);
    }`,
    Python: `def digits(lines):
    return [list(map(int, row.strip())) for row in lines if row.strip()]`,
    "C++": `vector<vector<int>> digits(const vector<string>& lines) {
    vector<vector<int>> grid;
    for (auto &line : lines) {
        vector<int> row;
        for (char c : line) if (isdigit(c)) row.push_back(c-'0');
        if (!row.empty()) grid.push_back(row);
    }
    return grid;
}`,
  },
  chain: {
    Java: String.raw`    static class ListNode {
        int val; ListNode next;
        ListNode(int x) { val=x; }
    }
    static ListNode chain(String line) {
        ListNode dummy=new ListNode(0), tail=dummy;
        if (!line.isBlank())
            for (String x : line.trim().split("\\s+")) tail=tail.next=new ListNode(Integer.parseInt(x));
        return dummy.next;
    }`,
    Python: `class ListNode:
    def __init__(self, val):
        self.val, self.next = val, None

def chain(line):
    dummy = tail = ListNode(0)
    for x in line.split():
        tail.next = ListNode(int(x))
        tail = tail.next
    return dummy.next`,
    "C++": `struct ListNode {
    int val; ListNode* next = nullptr;
    ListNode(int x): val(x) {}
};
ListNode* chain(string line) {
    ListNode dummy(0), *tail=&dummy;
    istringstream in(line);
    for (int x; in >> x;) tail=tail->next=new ListNode(x);
    return dummy.next;
}`,
  },
  tree: {
    Java: `    static class TreeNode {
        int val; TreeNode left, right, next;
        TreeNode(int x) { val=x; }
    }
    static TreeNode tree(String line) {
        Scanner in=new Scanner(line);
        if (!in.hasNextInt()) return null;
        TreeNode root=new TreeNode(in.nextInt());
        Queue<TreeNode> queue=new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty() && in.hasNext()) {
            TreeNode parent=queue.remove();
            for(int i=0;i<2 && in.hasNext();i++) {
                String token=in.next();
                if (token.equals("null")) continue;
                TreeNode child=new TreeNode(Integer.parseInt(token));
                if(i==0) parent.left=child; else parent.right=child;
                queue.add(child);
            }
        }
        return root;
    }`,
    Python: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = self.right = self.next = None

def tree(line):
    tokens = iter(line.split())
    first = next(tokens, "null")
    if first in ("null", "[]"):
        return None
    root = TreeNode(int(first))
    queue = [root]
    for parent in queue:
        for side in ("left", "right"):
            token = next(tokens, "null")
            if token != "null":
                child = TreeNode(int(token))
                setattr(parent, side, child)
                queue.append(child)
    return root`,
    "C++": `struct TreeNode {
    int val; TreeNode *left=nullptr, *right=nullptr, *next=nullptr;
    TreeNode(int x): val(x) {}
};
TreeNode* tree(string line) {
    istringstream in(line);
    int x;
    if (!(in >> x)) return nullptr;
    auto root=new TreeNode(x);
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        auto parent=q.front(); q.pop();
        for(auto slot : {&parent->left,&parent->right}) {
            string token;
            if (!(in >> token)) return root;
            if (token!="null") q.push(*slot=new TreeNode(stoi(token)));
        }
    }
    return root;
}`,
  },
};
