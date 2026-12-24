import { structured, decoders } from "./structured-input.js";
import { briefFor } from "./briefs.js";
// Only use typed parameters for formats that are unambiguous across all inputs.
const listTarget = [
  1, 10, 19, 24, 29, 31, 32, 45, 46, 49, 50, 51, 52, 53, 54, 61, 62, 64, 81, 86,
  90, 91, 94, 96, 97, 102, 105, 133, 135, 197, 198, 212, 219, 233, 239,
];
const numbers = [
  2, 5, 6, 11, 12, 17, 18, 20, 21, 22, 25, 26, 30, 33, 34, 35, 47, 55, 56, 57,
  58, 71, 72, 73, 74, 75, 77, 82, 83, 84, 89, 92, 93, 98, 99, 100, 103, 104,
  106, 108, 115, 126, 127, 129, 142, 152, 199, 200, 202, 203, 210, 211, 214,
  218, 225, 231, 232, 234, 236, 242, 243, 244,
];
const text = [
  16, 27, 28, 36, 37, 38, 39, 80, 112, 113, 114, 119, 122, 123, 130, 131, 132,
  140, 226, 227, 228,
];
const pair = [3, 13, 14, 15, 40, 42, 43, 215, 216, 230];
const scalar = [196, 206, 207, 209, 237, 238, 241, 245, 246, 247, 250];
function parameters(n) {
  const schema = structured(n);
  if (schema) return schema;
  if (listTarget.includes(n))
    return [
      ["values", "array"],
      ["target", "int"],
    ];
  if (numbers.includes(n)) return [["values", "array"]];
  if (text.includes(n)) return [["text", "str"]];
  if (pair.includes(n))
    return [
      ["first", "str"],
      ["second", "str"],
    ];
  if (scalar.includes(n)) return [["value", n === 196 ? "str" : "long"]];
  return [["lines", "lines"]];
}
const types = {
  Java: {
    matrix: "int[][]",
    digits: "int[][]",
    chain: "ListNode",
    tree: "TreeNode",
    array: "int[]",
    int: "int",
    long: "long",
    str: "String",
    lines: "String[]",
  },
  Python: {
    matrix: "list[list[int]]",
    digits: "list[list[int]]",
    chain: "ListNode",
    tree: "TreeNode",
    array: "list[int]",
    int: "int",
    long: "int",
    str: "str",
    lines: "list[str]",
  },
  "C++": {
    matrix: "const vector<vector<int>>&",
    digits: "const vector<vector<int>>&",
    chain: "ListNode*",
    tree: "TreeNode*",
    array: "const vector<int>&",
    int: "int",
    long: "long long",
    str: "const string&",
    lines: "const vector<string>&",
  },
};
export function starter(q, language) {
  const parametersForQuestion = parameters(q.number);
  const helper =
    decoders[parametersForQuestion.find(([, kind]) => decoders[kind])?.[1]]?.[
      language
    ] ?? "";
  const comment = language === "Python" ? "#" : "//";
  const brief = briefFor(q);
  const guide = [
    ...brief.input.map((line, i) => `Input ${i + 1}: ${line}`),
    "Return: " + brief.output,
  ]
    .map((line) => comment + " " + line)
    .join("\n");
  const args = parametersForQuestion
    .map(([name, kind]) =>
      language === "Python"
        ? name + ": " + types.Python[kind]
        : types[language][kind] + " " + name,
    )
    .join(", ");
  const call = parametersForQuestion.map(([name]) => name).join(", ");
  const parse = parametersForQuestion
    .map(([name, kind], i) => {
      if (kind === "lines") return "";
      const line = `lines[${i}]`;
      if (decoders[kind]) {
        const call = (language === "C++" ? "::" : "") + kind + "(" + (kind === "digits" ? "lines" : line) + ")";
        return language === "Python"
          ? "    " + name + " = " + call + "\n"
          : "        " +
              (language === "Java" ? types.Java[kind] : "auto") +
              " " +
              name +
              " = " +
              call +
              ";\n";
      }
      if (language === "Python")
        return `    ${name} = ${kind === "array" ? "list(map(int, " + line + ".split()))" : kind === "str" ? line : "int(" + line + ")"}\n`;
      if (language === "Java")
        return `        ${types.Java[kind]} ${name} = ${kind === "array" ? line + ".isBlank() ? new int[0] : Arrays.stream(" + line + '.trim().split("\\\\s+")).mapToInt(Integer::parseInt).toArray()' : kind === "str" ? line : (kind === "long" ? "Long.parseLong" : "Integer.parseInt") + "(" + line + ".trim())"};\n`;
      if (kind === "array")
        return `    vector<int> values;\n    istringstream row(${line});\n    for (int x; row >> x;) values.push_back(x);\n`;
      return `    auto ${name} = ${kind === "str" ? line : (kind === "long" ? "stoll" : "stoi") + "(" + line + ")"};\n`;
    })
    .join("");
  if (language === "Python")
    return `import sys, time, resource

${helper}
${guide}
# RC solution
def solve(${args}) -> str:
    # Implement your solution here
    return ""

if __name__ == "__main__":
    lines = sys.stdin.read().split("\\n")
${parse}    start = time.perf_counter_ns()
    answer = solve(${call})
    elapsed = time.perf_counter_ns() - start
    print(answer)
    print("RC_METRICS", elapsed, resource.getrusage(resource.RUSAGE_SELF).ru_maxrss, file=sys.stderr)
`;
  if (language === "Java")
    return `import java.util.*;

${guide}
class Main {
${helper}
    // RC solution
    static String solve(${args}) {
        // Implement your solution here
        return "";
    }

    public static void main(String[] args) throws Exception {
        String[] lines = new String(System.in.readAllBytes()).split("\\\\n", -1);
${parse}        long start = System.nanoTime();
        String answer = solve(${call});
        long elapsed = System.nanoTime() - start;
        System.out.println(answer);
        Runtime jvm = Runtime.getRuntime();
        System.err.println("RC_METRICS " + elapsed + " " + (jvm.totalMemory() - jvm.freeMemory()) / 1024);
    }
}
`;
  return `#include <bits/stdc++.h>
#include <sys/resource.h>
using namespace std;

${helper}
${guide}
// RC solution
string solve(${args}) {
    // Implement your solution here
    return "";
}

int main() {
    vector<string> lines;
    for (string line; getline(cin, line);) lines.push_back(line);
    lines.resize(max(lines.size(), size_t(2)));
${parse}    auto start = chrono::steady_clock::now();
    string answer = solve(${call});
    auto elapsed = chrono::duration_cast<chrono::nanoseconds>(chrono::steady_clock::now()-start);
    cout << answer << '\\n';
    rusage usage{};
    getrusage(RUSAGE_SELF, &usage);
    cerr << "RC_METRICS " << elapsed.count() << " " << usage.ru_maxrss << '\\n';
}
`;
}
