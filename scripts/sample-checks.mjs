// Bridge the catalog's text examples to its Java method-based exercises.
// The sample cases run alongside each question's separate edge-case program.
import { briefFor } from "../src/briefs.js";
const quote = JSON.stringify;
const words = (s) => (s.trim() ? s.trim().split(/\s+/) : []);
const list = (v) =>
  Array.isArray(v) ? "List.of(" + v.map(list).join(",") + ")" : quote(v);
const ints = (s) => words(s).map(Number);
const intArray = (v) => "new int[]{" + v.join(",") + "}";
function literal(type, line) {
  switch (type) {
    case "int":
    case "double":
      return String(Number(line));
    case "String":
      return quote(line);
    case "int[]":
      return intArray(ints(line));
    case "int[][]":
      return "new int[][]{" + JSON.parse(line).map(intArray).join(",") + "}";
    case "String[]":
      return "new String[]{" + words(line).map(quote).join(",") + "}";
    case "char[]":
      return quote(line) + ".toCharArray()";
    case "char[][]":
      return (
        "new char[][]{" +
        line
          .split("\n")
          .map((s) => literal("char[]", s))
          .join(",") +
        "}"
      );
    case "List<String>":
      return list(words(line));
    case "List<List<String>>":
    case "List<List<Integer>>":
      return list(JSON.parse(line));
    case "ListNode":
      return chain(ints(line));
    case "ListNode[]":
      return (
        "new ListNode[]{" +
        JSON.parse(line)
          .map((a) => chain(a))
          .join(",") +
        "}"
      );
    case "TreeNode":
      return tree(line);
    default:
      throw Error("Unhandled sample type " + type);
  }
}
function chain(values, tail = "null") {
  return values.reduceRight(
    (next, value) => "new ListNode(" + value + "," + next + ")",
    tail,
  );
}
function tree(line, type = "TreeNode") {
  const queue = [],
    items = words(line).map((w) =>
      w === "null" ? null : { value: Number(w) },
    );
  const root = items.shift();
  if (root) queue.push(root);
  while (items.length) {
    const parent = queue.shift();
    for (const side of ["left", "right"]) {
      const child = items.shift();
      if (child) {
        parent[side] = child;
        queue.push(child);
      }
    }
  }
  if (type === "Node") {
    let setup = "Node root=new Node(" + root.value + ");";
    function add(node, path) {
      for (const side of ["left", "right"]) {
        if (!node[side]) continue;
        const child = path + "." + side;
        setup += child + "=new Node(" + node[side].value + ");";
        add(node[side], child);
      }
    }
    add(root, "root");
    return setup;
  }
  const render = (t) =>
    t
      ? "new TreeNode(" +
        t.value +
        "," +
        render(t.left) +
        "," +
        render(t.right) +
        ")"
      : "null";
  return render(root);
}
// The design exercises consume one command per line and print only returned values.
const designs = {
  111: "MyLinkedList",
  118: "MinStack",
  120: "MyStack",
  121: "MyQueue",
  128: "FreqStack",
  129: "StockSpanner",
  134: "MedianFinder",
  139: "KthLargest",
  164: "Trie",
  165: "WordDictionary",
};
function commands(n, lines) {
  let args = "";
  if (n === 139)
    args = Number(lines.shift()) + "," + intArray(ints(lines.shift()));
  if (n === 129) lines = words(lines[0]).map((x) => "next " + x);
  let code = "var obj=new " + designs[n] + "(" + args + ");";
  for (const line of lines) {
    const [cmd, ...args] = words(line);
    if (!/^[a-zA-Z]+$/.test(cmd)) throw Error(line);
    const call =
      "obj." +
      cmd +
      "(" +
      args.map(n === 164 || n === 165 ? (x) => quote(x) : Number).join(",") +
      ")";
    const silent =
      [
        "push",
        "addNum",
        "insert",
        "addWord",
        "deleteAtIndex",
        "addAtHead",
        "addAtTail",
        "addAtIndex",
      ].includes(cmd) ||
      (n === 118 && cmd === "pop");
    code += silent ? call + ";" : "out.add(String.valueOf(" + call + "));";
  }
  return code;
}
function specialLinks(n, lines) {
  if (n === 109) {
    const nodes = JSON.parse(lines[0]);
    let code =
      "Node[] a=new Node[]{" +
      nodes.map(([v]) => "new Node(" + v + ")").join(",") +
      "};";
    nodes.forEach(([, r], i) => {
      if (i) code += "a[" + (i - 1) + "].next=a[" + i + "];";
      if (r !== null) code += "a[" + i + "].random=a[" + r + "];";
    });
    return (
      code +
      'List<Node> copy=new ArrayList<>(); for(Node z=new Solution().copyRandomList(a[0]);z!=null;z=z.next){if(Arrays.asList(a).contains(z))throw new AssertionError();copy.add(z);} for(Node z:copy)out.add("["+z.val+","+(z.random==null?"null":copy.indexOf(z.random))+"]");'
    );
  }
  if (n === 110) {
    const first = ints(lines[0])[0];
    let code = "Map<Integer,Node> nodes=new HashMap<>();";
    for (const l of lines) {
      const parts = l.split(":"),
        vals = ints(parts.pop());
      vals.forEach((v, i) => {
        code += "nodes.put(" + v + ",new Node(" + v + "));";
        if (i)
          code +=
            "nodes.get(" +
            vals[i - 1] +
            ").next=nodes.get(" +
            v +
            ");nodes.get(" +
            v +
            ").prev=nodes.get(" +
            vals[i - 1] +
            ");";
        else if (parts.length)
          code +=
            "nodes.get(" + Number(parts[0]) + ").child=nodes.get(" + v + ");";
      });
    }
    return (
      code +
      "Node prev=null;for(Node z=new Solution().flatten(nodes.get(" +
      first +
      '));z!=null;z=z.next){if(z.prev!=prev||z.child!=null)throw new AssertionError();out.add(""+z.val);prev=z;}'
    );
  }
  if (n === 158 || n === 159)
    return (
      tree(lines[0], "Node") +
      'for(Node row=new Solution().connect(root);row!=null;){Node first=null;for(Node z=row;z!=null;z=z.next){out.add(""+z.val);if(first==null)first=z.left!=null?z.left:z.right;}row=first;out.add("#");}'
    );
  if (n === 169) {
    const edges = JSON.parse(lines[0]);
    let code =
      "Node[] a=new Node[" +
      edges.length +
      "];for(int j=0;j<a.length;j++)a[j]=new Node(j+1);";
    edges.forEach((row, i) =>
      row.forEach(
        (v) => (code += "a[" + i + "].neighbors.add(a[" + (v - 1) + "]);"),
      ),
    );
    return (
      code +
      "Node[] copies=new Node[a.length];Queue<Node> todo=new ArrayDeque<>();todo.add(new Solution().cloneGraph(a[0]));while(!todo.isEmpty()){Node z=todo.remove();if(Arrays.asList(a).contains(z))throw new AssertionError();if(copies[z.val-1]!=null){if(copies[z.val-1]!=z)throw new AssertionError();continue;}copies[z.val-1]=z;todo.addAll(z.neighbors);}for(Node z:copies)out.add(z.neighbors.stream().map(v->v.val).toList().toString());"
    );
  }
}
function invoke(q, input) {
  const n = q.number,
    lines = input.split("\n");
  if (designs[n]) return commands(n, lines);
  if ([109, 110, 158, 159, 169].includes(n)) return specialLinks(n, lines);
  if (n === 8 || n === 9) {
    const data = literal(n === 8 ? "int[]" : "int[][]", lines.shift());
    return (
      "var obj=new Solution(" +
      data +
      ");" +
      lines
        .map(
          (s) =>
            'out.add(""+obj.' +
            (n === 8 ? "sumRange" : "sumRegion") +
            "(" +
            ints(s).join(",") +
            "));",
        )
        .join("")
    );
  }
  if (n === 173) {
    const equations = lines.map(words).filter((row) => row.length === 3),
      queries = lines.map(words).filter((row) => row.length === 2);
    return (
      "for(double d:new Solution().calcEquation(" +
      list(equations.map((row) => row.slice(0, 2))) +
      ",new double[]{" +
      equations.map((row) => Number(row[2])) +
      "}," +
      list(queries) +
      '))out.add(""+d);'
    );
  }
  const [, ret, name, params] = q.code.match(
    /public\s+(\S+)\s+(\w+)\s*\(([^)]*)\)/,
  );
  const types = params.split(",").map((arg) => arg.trim().split(/\s/)[0]);
  let args = lines,
    setup = "";
  if ([7, 116, 168, 172, 224].includes(n)) args = [input];
  if ([95, 63, 186, 187, 240].includes(n))
    args = [...lines.slice(0, -1), ...words(lines.at(-1))];
  if ([201, 208, 220, 248, 249].includes(n)) args = words(input);
  if (n === 66) args = [quote(lines.map(ints))];
  if ([176, 191, 194, 195, 221].includes(n))
    args = [quote(lines.map((row) => [...row].map(Number)))];
  if ([192, 204].includes(n))
    args = [lines.slice(0, -1).join("\n"), lines.at(-1)];
  if ([96, 97, 105].includes(n)) args = [lines[0]];
  if (n === 101) {
    setup = "ListNode shared=" + chain(ints(lines[2])) + ";";
    args = lines.slice(0, 2);
  }
  if (args.length !== types.length)
    throw Error("Wrong number of arguments for " + n);
  setup += types
    .map(
      (t, i) =>
        t +
        " arg" +
        i +
        "=" +
        (n === 101 ? chain(ints(args[i]), "shared") : literal(t, args[i])) +
        ";",
    )
    .join("");
  if ([96, 97].includes(n) && Number(lines[1]) >= 0)
    setup +=
      "ListNode tail=arg0,entry=arg0;while(tail.next!=null)tail=tail.next;for(int j=0;j<" +
      Number(lines[1]) +
      ";j++)entry=entry.next;tail.next=entry;";
  if (n === 105)
    setup +=
      "ListNode head=arg0;while(arg0.val!=" +
      Number(lines[1]) +
      ")arg0=arg0.next;";
  const call =
    "new Solution()." +
    name +
    "(" +
    types.map((_, i) => "arg" + i).join(",") +
    ")";
  setup +=
    ret === "void"
      ? call + ";var result=" + (n === 105 ? "head" : "arg0") + ";"
      : "var result=" + call + ";";
  if ([97, 101, 108].includes(n))
    return setup + 'out.add(result==null?"null":""+result.val);';
  if (ret === "ListNode" || [98, 105].includes(n))
    return setup + 'for(ListNode z=result;z!=null;z=z.next)out.add(""+z.val);';
  if (n === 157)
    return (
      setup +
      'for(TreeNode z=result;z!=null;z=z.right){if(z.left!=null)throw new AssertionError();out.add(""+z.val);}'
    );
  if (ret === "TreeNode")
    return (
      setup +
      'List<TreeNode> todo=new ArrayList<>();todo.add(result);for(int j=0;j<todo.size();j++){TreeNode z=todo.get(j);out.add(z==null?"null":""+z.val);if(z!=null){todo.add(z.left);todo.add(z.right);}}while(!out.isEmpty()&&out.get(out.size()-1).equals("null"))out.remove(out.size()-1);'
    );
  if (n === 36) return setup + "out.add(new String(result));";
  if (n === 172)
    return setup + "for(char[] row:result)out.add(new String(row));";
  if (ret === "int[][]" || n === 66)
    return setup + "for(int[] row:result)out.add(Arrays.toString(row));";
  if (ret === "int[]" || ret === "void")
    return setup + 'for(int v:result)out.add(""+v);';
  if (ret.startsWith("List"))
    return setup + "for(var v:result)out.add(v.toString());";
  return setup + "out.add(String.valueOf(result));";
}
function expectedTokens(n, s) {
  if (n === 109) return JSON.parse(s).map((row) => JSON.stringify(row));
  if ([36, 37, 40, 114, 122, 123, 124, 130, 131, 132, 140, 227].includes(n))
    return [s];
  if ([4, 30, 32, 66].includes(n))
    return s
      .split(n === 4 ? ";" : "\n")
      .map((x) => "[" + words(x).join(", ") + "]");
  if (s.startsWith("["))
    return JSON.parse(s).map((row) => "[" + row.join(", ") + "]");
  return words(s);
}
export function sampleChecks(q) {
  return briefFor(q)
    .examples.map(([input, expected], index) => {
      const n = q.number,
        tokens = expectedTokens(n, expected);
      const unordered = [
        4, 18, 30, 32, 135, 141, 156, 185, 190, 193, 196, 197, 198, 199, 200,
        201, 202, 203, 205, 206, 208, 244,
      ].includes(n);
      const numeric = [49, 65, 134, 173, 249].includes(n);
      return (
        "{List<String> out=new ArrayList<>();" +
        invoke(q, input) +
        "List<String> expected=new ArrayList<>(" +
        list(tokens) +
        ");" +
        (unordered ? "Collections.sort(out);Collections.sort(expected);" : "") +
        (numeric
          ? "out.replaceAll(v->Double.valueOf(v).toString());expected.replaceAll(v->Double.valueOf(v).toString());"
          : "") +
        'if(!out.equals(expected))throw new AssertionError("' +
        q.id +
        " example " +
        (index + 1) +
        ' expected "+expected+" but got "+out);}'
      );
    })
    .join("\n");
}
