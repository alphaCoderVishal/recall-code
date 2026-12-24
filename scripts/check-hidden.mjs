import {pilot} from "./assessment-pilot.mjs";
import bank from "../judge/cases.json" with { type: "json" };
import { matchesOutput } from "../src/grading.js";
const extra = pilot();
const checks = q => [...bank[q.id], ...(extra.get(q.number)?.cases ?? [])];
const strings = (xs) =>
  "new String[]{" + xs.map((v) => JSON.stringify(v)).join(",") + "}";
const numbers = (s) => s.trim().split(/\s+/).map(Number);
const array = (s) => "new int[]{" + numbers(s).join(",") + "}";
const matrix = (xs) =>
  "new int[][]" + JSON.stringify(xs).replaceAll("[", "{").replaceAll("]", "}");
const list = (s) =>
  numbers(s).reduceRight(
    (next, v) => "new ListNode(" + v + "," + next + ")",
    "null",
  );
const chars = (xs) =>
  "new char[][]{" +
  xs.map((v) => JSON.stringify(v) + ".toCharArray()").join(",") +
  "}";
const javaList = (xs) =>
  Array.isArray(xs)
    ? "List.of(" + xs.map(javaList).join(",") + ")"
    : JSON.stringify(xs);
const commands = {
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
function commandCase(n, lines) {
  let init = "",
    type = commands[n] ?? "Solution";
  if (n === 8) init = array(lines.shift());
  if (n === 9) init = matrix(JSON.parse(lines.shift()));
  if (n === 139) init = lines.shift() + "," + array(lines.shift());
  if (n === 129) lines = lines[0].split(" ").map((v) => "next " + v);
  let code = `var obj=new ${type}(${init});List<Object> out=new ArrayList<>();`;
  for (const line of lines) {
    const [method, ...args] = (
      n === 8 ? "sumRange " : n === 9 ? "sumRegion " : ""
    )
      .concat(line)
      .split(" ");
    const call =
      "obj." +
      method +
      "(" +
      args.map((x) => (/^-?\d+$/.test(x) ? x : JSON.stringify(x))).join(",") +
      ")";
    code +=
      [
        "push",
        "addAtTail",
        "addAtHead",
        "addAtIndex",
        "deleteAtIndex",
        "addNum",
        "insert",
        "addWord",
      ].includes(method) ||
      (n === 118 && method === "pop")
        ? call + ";"
        : "out.add(" + call + ");";
  }
  return code + "emit(out);";
}
function tree(s) {
  const nodes = s.split(" ");
  let i = 0;
  function build() {
    const v = nodes[i++];
    return v === undefined || v === "null" ? null : { v };
  }
  const root = build(),
    queue = [root];
  for (const node of queue)
    for (const side of ["l", "r"]) {
      node[side] = build();
      if (node[side]) queue.push(node[side]);
    }
  const toJava = (node) =>
    node ? `treeNode(${node.v},${toJava(node.l)},${toJava(node.r)})` : "null";
  return toJava(root);
}
function harness({ number: n, code }, input) {
  const lines = input.split("\n");
  if (commands[n] || [8, 9].includes(n)) return commandCase(n, lines);
  const [a, b, c] = lines;
  let setup = "";
  if (n === 96 || n === 97)
    return `ListNode h=${list(a)},p=h;while(p.next!=null)p=p.next;p.next=h.next${".next".repeat(Math.max(0, +b - 1))};${+b < 0 ? "p.next=null;" : +b === 0 ? "p.next=h;" : ""}${n === 96 ? "emit(new Solution().hasCycle(h));" : "var hit=new Solution().detectCycle(h);emit(hit==null?null:hit.val);"}`;
  if (n === 101)
    return `var h=${list(c)};var a=${list(a)};var b=${list(b)};for(ListNode p:new ListNode[]{a,b}){while(p.next!=null)p=p.next;p.next=h;}emit(new Solution().getIntersectionNode(a,b).val);`;
  if (n === 105)
    return `var h=${list(a)};var p=h;while(p.val!=${b})p=p.next;new Solution().deleteNode(p);emitNodes(h);`;
  if (n === 109) {
    const rows = JSON.parse(a);
    return (
      "Node[] nodes={" +
      rows.map(([v]) => "new Node(" + v + ")").join(",") +
      "};" +
      rows
        .map(
          ([, r], i) =>
            (i ? "nodes[" + (i - 1) + "].next=nodes[" + i + "];" : "") +
            (r === null ? "" : "nodes[" + i + "].random=nodes[" + r + "];"),
        )
        .join("") +
      "List<Node> copy=new ArrayList<>();for(Node p=new Solution().copyRandomList(nodes[0]);p!=null;p=p.next)copy.add(p);List<Object> out=new ArrayList<>();for(Node p:copy)out.add(Arrays.asList(p.val,p.random==null?null:copy.indexOf(p.random)));emit(out);"
    );
  }
  if (n === 110) {
    const [parent, values] = b.split(":");
    let stmts = "";
    for (const group of [a, values])
      numbers(group).forEach((v, i, x) => {
        stmts +=
          `Node n${v}=new Node(${v});` +
          (i ? `n${x[i - 1]}.next=n${v};n${v}.prev=n${x[i - 1]};` : "");
      });
    return (
      stmts +
      `n${parent}.child=n${numbers(values)[0]};List<Integer> out=new ArrayList<>();for(Node p=new Solution().flatten(n${numbers(a)[0]});p!=null;p=p.next)out.add(p.val);emit(out);`
    );
  }
  if (n === 169) {
    const rows = JSON.parse(a);
    return (
      "Node[] nodes={" +
      rows.map((_, i) => "new Node(" + (i + 1) + ")").join(",") +
      "};" +
      rows
        .flatMap((row, i) =>
          row.map((j) => `nodes[${i}].neighbors.add(nodes[${j - 1}]);`),
        )
        .join("") +
      "Map<Integer,List<Integer>> seen=new TreeMap<>();Queue<Node> queue=new ArrayDeque<>();queue.add(new Solution().cloneGraph(nodes[0]));while(!queue.isEmpty()){Node node=queue.remove();if(seen.containsKey(node.val))continue;List<Integer> row=new ArrayList<>();seen.put(node.val,row);for(Node v:node.neighbors){row.add(v.val);queue.add(v);}}emit(seen.values());"
    );
  }
  if (n === 173) {
    const data = lines.map((s) => s.split(" ")),
      equations = data.filter((x) => x.length === 3);
    return `emit(new Solution().calcEquation(${javaList(equations.map((x) => x.slice(0, 2)))},new double[]{${equations.map((x) => x[2]).join(",")}},${javaList(data.filter((x) => x.length === 2))}));`;
  }
  const [, ret, method, params] = code.match(/public (\S+) (\w+)\(([^)]*)\)/);
  let inputs = lines;
  if ([201, 208, 220, 248, 249].includes(n)) inputs = a.split(" ");
  if ([63, 95, 186, 187, 240].includes(n))
    inputs = [...lines.slice(0, -1), ...lines.at(-1).split(" ")];
  if (n === 66) inputs = [JSON.stringify(lines.map(numbers))];
  if ([176, 191, 194, 195, 221].includes(n))
    inputs = [JSON.stringify(lines.map((v) => v.split("").map(Number)))];
  if (n === 192 || n === 204) inputs = [lines.slice(0, -1), lines.at(-1)];
  const args = params.split(/, */).map((param, i) => {
    const type = param.trim().split(" ")[0],
      v = inputs[i];
    let expr;
    switch (type) {
      case "String":
        expr = JSON.stringify(v);
        break;
      case "int[]":
        expr = array(v);
        break;
      case "char[]":
        expr = JSON.stringify(v) + ".toCharArray()";
        break;
      case "char[][]":
        expr = chars(Array.isArray(v) ? v : lines);
        break;
      case "int[][]":
        expr = matrix(JSON.parse(v));
        break;
      case "String[]":
        expr = strings(v.split(" "));
        break;
      case "TreeNode":
      case "Node":
        expr = tree(v);
        break;
      case "ListNode":
        expr = list(v);
        break;
      case "ListNode[]":
        expr =
          "new ListNode[]{" +
          JSON.parse(v)
            .map((x) => (x.length ? list(x.join(" ")) : "null"))
            .join(",") +
          "}";
        break;
      default:
        expr = type.startsWith("List<")
          ? javaList(v.startsWith("[") ? JSON.parse(v) : v.split(" "))
          : v;
    }
    setup += type + " a" + i + "=" + expr + ";";
    return "a" + i;
  });
  const call = "new Solution()." + method + "(" + args.join(",") + ")";
  if (ret === "void")
    return (
      setup +
      call +
      ";" +
      (n === 98
        ? "emitNodes(a0);"
        : n === 157
          ? "List<Integer> out=new ArrayList<>();for(TreeNode p=a0;p!=null;p=p.right)out.add(p.val);emit(out);"
          : "emit(a0);")
    );
  if ([158, 159].includes(n))
    return (
      setup +
      `List<Object> out=new ArrayList<>();for(Node row=${call};row!=null;){Node next=null;for(Node p=row;p!=null;p=p.next){out.add(p.val);if(next==null)next=p.left!=null?p.left:p.right;}row=next;out.add("#");}emit(out);`
    );
  if (n === 108) return setup + "emit(" + call + ".val);";
  if (ret === "ListNode") return setup + "emitNodes(" + call + ");";
  if (ret === "TreeNode")
    return (
      setup +
      `List<Object> out=new ArrayList<>();List<TreeNode> q=new ArrayList<>();q.add(${call});for(int i=0;i<q.size();i++){TreeNode p=q.get(i);out.add(p==null?null:p.val);if(p!=null){q.add(p.left);q.add(p.right);}}while(out.get(out.size()-1)==null)out.remove(out.size()-1);emit(out);`
    );
  return setup + "emit(" + call + ");";
}
export function hiddenSource(q) {
  const n = q.number;
  const t = [158, 159].includes(n) ? "Node" : "TreeNode";
  return `static void emit(Object obj){String text=Arrays.deepToString(new Object[]{obj});System.out.println("RC:"+text.substring(1,text.length()-1));}
 ${n >= 85 && n <= 108 ? "static void emitNodes(ListNode h){List<Integer> out=new ArrayList<>();while(h!=null){out.add(h.val);h=h.next;}emit(out);}" : ""}
 ${n >= 143 && n <= 167 && ![164, 165].includes(n) ? "static " + t + " treeNode(int v," + t + " l," + t + " r){" + t + " node=new " + t + "(v);node.left=l;node.right=r;return node;}" : ""}
 static void hidden() throws Exception {
 ${checks(q).map(([input]) => "{" + harness(q, input) + "}").join("\n")}
 }`;
}
function format(n, actual) {
  if ([30, 32, 66].includes(n))
    return JSON.parse(actual)
      .map((row) => row.join(" "))
      .join("\n");
  if (
    [
      67, 70, 79, 109, 136, 141, 147, 148, 156, 169, 190, 193, 197, 198, 199,
      200, 201, 202, 203, 208,
    ].includes(n)
  )
    return actual;
  if ([4, 185, 205, 206].includes(n)) {
    const rows = JSON.parse(
      actual.replace(/[a-zA-Z@.]+/g, (s) => JSON.stringify(s)),
    );
    return n === 4
      ? rows.map((row) => row.join(" ")).join(";")
      : JSON.stringify(rows);
  }
  if (n === 171 && actual === "[]") return actual;
  if (n === 36) return actual.replace(/[\[\], ]/g, "");
  if (n === 172)
    return actual
      .slice(2, -2)
      .split("], [")
      .map((s) => s.replaceAll(", ", ""))
      .join("\n");
  if (n === 246) return String(Number(actual) >>> 0);
  if (n === 117 || n === 114 || n === 112) return actual;
  return actual.startsWith("[")
    ? actual.slice(1, -1).replaceAll(", ", " ")
    : actual;
}
export function hiddenErrors(q, stdout) {
  const answers = stdout
    .split(/\r?\n/)
    .filter((s) => s.startsWith("RC:"))
    .map((s) => format(q.number, s.slice(3)));
  return checks(q).flatMap(([input, expected], i) =>
    matchesOutput(q.id, input, answers[i] ?? "", expected)
      ? []
      : [{ id: q.id, input, expected, actual: answers[i] }],
  );
}
