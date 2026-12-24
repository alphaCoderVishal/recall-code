import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { starter } from "../src/starters.js";
import { readCatalog } from "./catalog.mjs";
import { briefFor } from "../src/briefs.js";
import { pilot } from "./assessment-pilot.mjs";

const submissions = {
  59: [
    'for(int[] row:matrix)for(int v:row)if(v==target)return "true";return "false";',
    "return str(any(target in row for row in matrix)).lower()",
    'for(auto &row:matrix)for(int v:row)if(v==target)return "true";return "false";',
  ],
  103: [
    'String out="";for(;head!=null;head=head.next)out=head.val+" "+out;return out.trim();',
    `a=[]
while head:
    a.append(str(head.val))
    head=head.next
return " ".join(reversed(a))`,
    'string out;for(;head;head=head->next)out=to_string(head->val)+" "+out;return out;',
  ],
  145: [
    'if(first==null||second==null)return String.valueOf(first==second);return String.valueOf(first.val==second.val&&solve(first.left,second.left).equals("true")&&solve(first.right,second.right).equals("true"));',
    'if first is None or second is None: return str(first is second).lower()\nreturn str(first.val == second.val and solve(first.left,second.left) == "true" and solve(first.right,second.right) == "true").lower()',
    'if(!first||!second)return first==second?"true":"false";return first->val==second->val&&solve(first->left,second->left)=="true"&&solve(first->right,second->right)=="true"?"true":"false";',
  ],
  149: [
    `int d=0;
Queue<TreeNode> q=new ArrayDeque<>();
if(root!=null)q.add(root);
while(!q.isEmpty()){d++;for(int k=q.size();k>0;k--){TreeNode n=q.remove();if(n.left!=null)q.add(n.left);if(n.right!=null)q.add(n.right);}}
return ""+d;`,
    `def depth(node):
    return 1+max(depth(node.left),depth(node.right)) if node else 0
return str(depth(root))`,
    "function<int(TreeNode*)> depth=[&](TreeNode* n){return n?1+max(depth(n->left),depth(n->right)):0;};return to_string(depth(root));",
  ],
  175: [
    "Set<Integer> seen=new HashSet<>();Queue<Integer> q=new ArrayDeque<>();q.add(0);while(!q.isEmpty()){int i=q.remove();if(seen.add(i))for(int j:rooms[i])q.add(j);}return String.valueOf(seen.size()==rooms.length);",
    `seen=set()
q=[0]
for i in q:
    if i not in seen:
        seen.add(i)
        q.extend(rooms[i])
return str(len(seen)==len(rooms)).lower()`,
    'set<int> seen;queue<int> q;q.push(0);while(!q.empty()){int i=q.front();q.pop();if(seen.insert(i).second)for(int j:rooms[i])q.push(j);}return seen.size()==rooms.size()?"true":"false";',
  ],
  195: [
    "int p=0;for(int i=0;i<grid.length;i++)for(int j=0;j<grid[i].length;j++)if(grid[i][j]==1)p+=4-(i>0?2*grid[i-1][j]:0)-(j>0?2*grid[i][j-1]:0);return String.valueOf(p);",
    "return str(sum(4-2*(row[j-1] if j else 0)-2*(grid[i-1][j] if i else 0) for i,row in enumerate(grid) for j,v in enumerate(row) if v))",
    "int p=0;for(int i=0;i<grid.size();i++)for(int j=0;j<grid[i].size();j++)if(grid[i][j])p+=4-(i?2*grid[i-1][j]:0)-(j?2*grid[i][j-1]:0);return to_string(p);",
  ],
};
const cwd = mkdtempSync(join(tmpdir(), "rc-parity-"));
const run = (cmd, args, input) =>
  execFileSync(cmd, args, {
    input,
    cwd,
    timeout: 30000,
    encoding: "utf8",
    windowsHide: true,
    stdio: ["pipe", "pipe", "pipe"],
  });
const extra = pilot();
for (const q of await readCatalog()) {
  const refs = submissions[q.number];
  if (!refs) continue;
  const cases = [
    ...briefFor(q).examples,
    ...(q.number === 145
      ? [
          ["[]\n1", "false"],
          ["[]\n[]", "true"],
        ]
      : []),
    ...(q.number === 149
      ? [
          ["[]", "0"],
          ["-7", "1"],
          ["8 null 2 -1", "3"],
        ]
      : []),
    ...(extra.get(q.number)?.cases ?? []),
  ];
  for (const [i, language] of ["Java", "Python", "C++"].entries()) {
    const file = ["Main.java", "solve.py", "solve.cpp"][i];
    const source = starter(q, language).replace(
      /return "";?/,
      refs[i].replaceAll("\n", "\n    "),
    );
    writeFileSync(join(cwd, file), source);
    if (i === 0) run("javac", ["--release", "17", file]);
    if (i === 2) run("g++", ["-std=c++17", file, "-o", "solve"]);
    for (const [input, expected] of cases) {
      const result = run(
        ["java", "python3", "./solve"][i],
        [["Main"], [file], []][i],
        input + "\n",
      );
      assert.equal(
        result.trim(),
        expected.trim(),
        q.id + " " + language + " " + input,
      );
    }
    console.log(language, q.id, cases.length, "passed");
  }
}
