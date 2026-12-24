export const languages = ["Java", "Python", "C++"];
const flavors = {
  Java: /^openjdk-jdk-(\d+)/,
  Python: /^cpython-3\.(\d+)\./,
  "C++": /^gcc-(\d+)/,
};
const api = "https://wandbox.org/api/";
export const starters = {
  Java: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        // Read input and print the result\n    }\n}",
  Python:
    "import sys\n\ndef solve(data):\n    # Return the result\n    pass\n\nprint(solve(sys.stdin.read()))",
  "C++":
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // Read input and print the result\n    return 0;\n}",
};
// Standalone programs read the values on each input line, separated by spaces.
const samples = {
  71: [["/a/./b/../c/", "/a/c"]],
  49: [["eat tea fox", "eat tea;fox"]],
  238: [["2 3 4", "12 8 6"]],
  128: [["4 1 2 3 9", "4"]],
  36: [
    [
      "11.......\n.........\n.........\n.........\n.........\n.........\n.........\n.........\n.........",
      "false",
    ],
  ],
  303: [["2 5 4\n1 2", "9"]],
  304: [["[[2,4],[3,1]]\n0 1 1 1", "5"]],
  560: [["1 1 1\n2", "2"]],
  525: [["0 1 0", "2"]],
  724: [["1 2 1", "1"]],
  205: [["egg\nadd", "true"]],
  290: [["abba\nred blue blue red", "true"]],
  383: [["aa\nab", "false"]],
  387: [["aba", "1"]],
  169: [["2 1 2", "2"]],
  229: [["3 2 3", "3"]],
  27: [["2 3 2\n2", "1"]],
  26: [["1 1 2", "2"]],
  80: [["1 1 1 2", "3"]],
  283: [["0 1 0 2", "1 2 0 0"]],
  88: [["1 3 0 0\n2\n2 4\n2", "1 2 3 4"]],
  189: [["1 2 3 4\n1", "4 1 2 3"]],
  75: [["2 0 1 2", "0 1 2 2"]],
  31: [["1 3 2", "2 1 3"]],
  125: [["A man, a plan, a canal: Panama", "true"]],
  680: [["abca", "true"]],
  167: [["1 3 8\n9", "1 3"]],
  15: [["-1 0 1", "-1 0 1"]],
  16: [["-1 2 1 -4\n1", "2"]],
  18: [["1 2 3 4\n10", "1 2 3 4"]],
  11: [["3 1 4 2", "6"]],
  977: [["-3 0 2", "0 4 9"]],
  344: [["abc", "cba"]],
  345: [["hello", "holle"]],
  443: [["aabbc", "5"]],
  76: [["ADOBECODEBANC\nABC", "BANC"]],
  424: [["ABAB\n2", "4"]],
  567: [["ab\neidbaooo", "true"]],
  438: [["cbaebabacd\nabc", "0 6"]],
  209: [["7\n2 3 1 2 4 3", "2"]],
  713: [["10 5 2 6\n100", "8"]],
  1004: [["1 1 0 1 0\n1", "4"]],
  904: [["1 2 1 3", "3"]],
  1456: [["abciiidef\n3", "3"]],
  643: [["1 12 -5 -6 50 3\n4", "12.75"]],
  35: [["1 3 5\n4", "2"]],
  34: [["1 2 2 4\n2", "1 2"]],
  33: [["4 5 1 2 3\n2", "3"]],
  81: [["2 2 3 1 2\n3", "true"]],
  153: [["3 4 1 2", "1"]],
  154: [["2 2 0 1", "0"]],
  162: [["1 3 2", "1"]],
  852: [["1 4 2", "1"]],
  74: [["[[1,2],[4,5]]\n4", "true"]],
  240: [["[[1,3],[2,4]]\n5", "false"]],
  875: [["4 8\n4", "4"]],
  1011: [["1 2 3 4\n2", "6"]],
  1482: [["1 10 3 10 2\n3 1", "3"]],
  1552: [["1 2 3 4 7\n3", "3"]],
  4: [["1 5\n2 3", "2.5"]],
  57: [["[[1,3],[6,9]]\n2 5", "[[1,5],[6,9]]"]],
  435: [["[[1,3],[2,4],[4,5]]", "1"]],
  452: [["[[1,3],[2,4],[6,7]]", "2"]],
  986: [["[[1,4]]\n[[2,5]]", "[[2,4]]"]],
  228: [["0 1 2 4", "0->2 4"]],
  122: [["2 5 1 4", "6"]],
  55: [["3 2 1 0 4", "false"]],
  45: [["2 3 1 1 4", "2"]],
  134: [["1 2 3 4 5\n3 4 5 1 2", "3"]],
  135: [["1 0 2", "5"]],
  455: [["1 2 3\n1 1", "1"]],
  406: [["[[5,1],[6,0]]", "[[6,0],[5,1]]"]],
  763: [["ababcbacadefegdehijhklij", "9 7 8"]],
  881: [["3 2 2 1\n3", "3"]],
  179: [["3 30 34 5 9", "9534330"]],
  274: [["3 0 6 1 5", "3"]],
  334: [["2 1 5 0 4 6", "true"]],
  2: [["2 4 3\n5 6 4", "7 0 8"]],
  19: [["1 2 3\n2", "1 3"]],
  21: [["1 3\n2 4", "1 2 3 4"]],
  23: [["[[1,4],[2,3],[5]]", "1 2 3 4 5"]],
  24: [["2 4 8", "4 2 8"]],
  25: [["1 2 3 4 5\n2", "2 1 4 3 5"]],
  61: [["1 2 3 4\n2", "3 4 1 2"]],
  82: [["1 2 2 3", "1 3"]],
  83: [["1 1 2 2", "1 2"]],
  86: [["1 4 2 5\n3", "1 2 4 5"]],
  92: [["1 2 3 4\n2 3", "1 3 2 4"]],
  141: [["3 2 0 -4\n1", "true"]],
  142: [["3 2 0 -4\n1", "2"]],
  143: [["1 2 3 4", "1 4 2 3"]],
  147: [["4 2 1 3", "1 2 3 4"]],
  148: [["4 1 2", "1 2 4"]],
  160: [["1 2\n3\n8 9", "8"]],
  203: [["2 1 2 3\n2", "1 3"]],
  234: [["1 2 2 1", "true"]],
  237: [["1 4 7\n4", "1 7"]],
  328: [["1 2 3 4 5", "1 3 5 2 4"]],
  445: [["7 2 4 3\n5 6 4", "7 8 0 7"]],
  876: [["1 2 3 4", "3"]],
  138: [["[[7,null],[13,0]]", "[[7,null],[13,0]]"]],
  430: [["1 2 3\n2:4 5", "1 2 4 5 3"]],
  707: [["addAtHead 1\naddAtTail 2\nget 1", "2"]],
  32: [["())(())", "4"]],
  84: [["2 1 5 6 2 3", "10"]],
  85: [["101\n111", "3"]],
  150: [["2 1 + 3 *", "9"]],
  155: [["push 4\npush 1\ngetMin", "1"]],
  224: [["1-(2-3)", "2"]],
  225: [["push 1\npush 2\npop", "2"]],
  232: [["push 1\npush 2\npop", "1"]],
  316: [["bcabc", "abc"]],
  394: [["2[a3[b]]", "abbbabbb"]],
  402: [["1432219\n3", "1219"]],
  496: [["4 1 2\n1 3 4 2", "-1 3 -1"]],
  503: [["1 2 1", "2 -1 2"]],
  739: [["30 40 35 45", "1 2 1 0"]],
  895: [["push 5\npush 7\npush 5\npop", "5"]],
  901: [["30 20 25 35", "1 1 2 4"]],
  1047: [["abbaca", "ca"]],
  1249: [["a)b(c)d", "ab(c)d"]],
  2390: [["abc**d", "ad"]],
  215: [["3 2 1 5 6 4\n2", "5"]],
  295: [["addNum 2\naddNum 4\nfindMedian", "3"]],
  347: [["1 1 1 2 2 3\n2", "1 2"]],
  373: [["1 7 11\n2 4 6\n2", "[[1,2],[1,4]]"]],
  378: [["[[1,3],[2,4]]\n3", "3"]],
  621: [["AAABBB\n2", "8"]],
  703: [["2\n4 5\nadd 8", "5"]],
  767: [["aab", "aba"]],
  973: [["[[1,3],[-2,2]]\n1", "[[-2,2]]"]],
  1046: [["2 7 4 1 8 1", "1"]],
  94: [["2 1 3", "1 2 3"]],
  98: [["2 1 3", "true"]],
  100: [["2 1 3\n2 1 3", "true"]],
  101: [["1 2 2", "true"]],
  102: [["2 1 3", "[[2],[1,3]]"]],
  103: [["2 1 3", "[[2],[3,1]]"]],
  104: [["2 1 3", "2"]],
  105: [["2 1 3\n1 2 3", "2 1 3"]],
  106: [["1 2 3\n1 3 2", "2 1 3"]],
  108: [["1 2 3", "2 1 3"]],
  110: [["1 2 null 3", "false"]],
  111: [["1 2 3 4", "2"]],
  112: [["1 2 3\n4", "true"]],
  113: [["1 2 3\n4", "[[1,3]]"]],
  114: [["1 2 3", "1 2 3"]],
  116: [["1 2 3", "1 # 2 3 #"]],
  117: [["1 2 3 null 4", "1 # 2 3 # 4 #"]],
  124: [["-10 9 20 null null 15 7", "42"]],
  144: [["2 1 3", "2 1 3"]],
  145: [["2 1 3", "1 3 2"]],
  199: [["1 2 3 null 4", "1 3 4"]],
  208: [["insert cat\nsearch cat\nstartsWith ca", "true true"]],
  211: [["addWord cat\nsearch c.t", "true"]],
  226: [["1 2 3", "1 3 2"]],
  230: [["2 1 3\n2", "2"]],
  133: [["[[2],[1]]", "[[2],[1]]"]],
  207: [["2\n[[1,0],[0,1]]", "false"]],
  210: [["2\n[[1,0]]", "0 1"]],
  130: [["XXX\nXOX\nXXX", "XXX\nXXX\nXXX"]],
  399: [["a b 2\nb c 3\na c", "6"]],
  547: [["[[1,1,0],[1,1,0],[0,0,1]]", "2"]],
  841: [["[[1],[2],[]]", "true"]],
  994: [["211\n110\n011", "4"]],
  433: [["AAAAAAAA\nAAAAAAAC\nAAAAAAAC", "1"]],
  127: [["hit\ncog\nhot dot dog lot log cog", "5"]],
  909: [["[[-1,-1],[-1,-1]]", "1"]],
  752: [["8888\n0009", "1"]],
  785: [["[[1,2],[0,2],[0,1]]", "false"]],
  886: [["3\n[[1,2],[2,3],[1,3]]", "false"]],
  684: [["[[1,2],[1,3],[2,3]]", "2 3"]],
  1319: [["4\n[[0,1],[0,2],[1,2]]", "1"]],
  721: [
    [
      '[["Ana","a@x","b@x"],["Ana","b@x","c@x"]]',
      '[["Ana","a@x","b@x","c@x"]]',
    ],
  ],
  743: [["[[1,2,3],[2,3,2]]\n3 1", "5"]],
  787: [["3\n[[0,1,100],[1,2,100],[0,2,500]]\n0 2 1", "200"]],
  1584: [["[[0,0],[1,0],[1,2]]", "3"]],
  1631: [["[[1,2],[4,3]]", "1"]],
  797: [["[[1,2],[3],[3],[]]", "[[0,1,3],[0,2,3]]"]],
  1091: [["01\n10", "2"]],
  1926: [["+.+\n...\n+++\n1 1", "1"]],
  417: [["[[1,2],[4,3]]", "[[0,1],[1,0],[1,1]]"]],
  695: [["110\n010\n001", "3"]],
  463: [["11\n10", "8"]],
  17: [["2", "a b c"]],
  39: [["2 3 6 7\n7", "[[2,2,3],[7]]"]],
  40: [["1 1 2\n2", "[[1,1],[2]]"]],
  46: [["1 2", "[[1,2],[2,1]]"]],
  47: [["1 1", "[[1,1]]"]],
  77: [["3 2", "[[1,2],[1,3],[2,3]]"]],
  78: [["1", "[[],[1]]"]],
  90: [["1 1", "[[],[1],[1,1]]"]],
  79: [["AB\nCD\nABD", "true"]],
  131: [["aa", '[["a","a"],["aa"]]']],
  51: [["1", '[["Q"]]']],
  52: [["4", "2"]],
  216: [["3 7", "[[1,2,4]]"]],
  213: [["2 3 2", "3"]],
  518: [["5\n1 2 5", "4"]],
  1143: [["abcde\nace", "3"]],
  72: [["horse\nros", "3"]],
  139: [["redblue\nred blue", "true"]],
  416: [["1 5 11 5", "true"]],
  494: [["1 1 1 1 1\n3", "5"]],
  62: [["3 7", "28"]],
  63: [["000\n010\n000", "2"]],
  64: [["[[1,3,1],[1,5,1],[4,2,1]]", "7"]],
  120: [["[[2],[3,4],[6,5,7],[4,1,8,3]]", "11"]],
  221: [["11\n11", "4"]],
  152: [["-2 3 -4", "24"]],
  91: [["226", "3"]],
  5: [["cbbd", "bb"]],
  647: [["aaa", "6"]],
  97: [["ab\ncd\nacbd", "true"]],
  115: [["rabbbit\nrabbit", "3"]],
  312: [["3 1 5 8", "167"]],
  309: [["1 2 3 0 2", "3"]],
  714: [["1 3 2 8 4 9\n2", "8"]],
  123: [["3 3 5 0 0 3 1 4", "6"]],
  188: [["2\n3 2 6 5 0 3", "7"]],
  746: [["10 15 20", "15"]],
  1137: [["4", "4"]],
  790: [["3", "5"]],
  1043: [["1 5 2\n2", "12"]],
  474: [["0 1 01\n1 1", "2"]],
  279: [["13", "2"]],
  137: [["2 2 3 2", "3"]],
  260: [["1 2 1 3 2 5", "3 5"]],
  191: [["11", "3"]],
  190: [["2", "1073741824"]],
  338: [["4", "0 1 1 2 1"]],
  201: [["5 7", "4"]],
  50: [["2 -3", "0.125"]],
  202: [["19", "true"]],
  1: [
    ["4 9 6\n10", "0 2"],
    ["3 3\n6", "0 1"],
  ],
  121: [
    ["7 1 5 3 6 4", "5"],
    ["7 6 4 3 1", "0"],
  ],
  20: [
    ["([])", "true"],
    ["([)]", "false"],
  ],
  3: [
    ["abcabcbb", "3"],
    ["bbbbb", "1"],
  ],
  42: [
    ["4 2 0 3 2 5", "9"],
    ["2 1 2", "1"],
  ],
  70: [
    ["4", "5"],
    ["1", "1"],
  ],
  704: [
    ["-1 0 3 5 9 12\n9", "4"],
    ["1 3 5\n4", "-1"],
  ],
  206: [
    ["1 2 3 4", "4 3 2 1"],
    ["5", "5"],
  ],
  200: [
    ["110\n010\n001", "2"],
    ["000\n000", "0"],
  ],
  322: [
    ["1 2 5\n11", "3"],
    ["2\n3", "-1"],
  ],
  56: [
    ["1 3\n2 6\n8 10", "1 6\n8 10"],
    ["1 4\n4 5", "1 5"],
  ],
  217: [
    ["1 2 3 1", "true"],
    ["1 2 3", "false"],
  ],
  242: [
    ["anagram\nnagaram", "true"],
    ["rat\ncar", "false"],
  ],
  198: [
    ["2 7 9 3 1", "12"],
    ["2 1 1 2", "4"],
  ],
  300: [
    ["10 9 2 5 3 7 101 18", "4"],
    ["7 7 7", "1"],
  ],
  136: [
    ["2 2 1", "1"],
    ["4 1 2 1 2", "4"],
  ],
};
export function casesFor(id) {
  return (samples[id.slice(3)] ?? [["", ""]]).map(([input, expected]) => ({
    input,
    expected,
  }));
}
export function compilerFor(list, language) {
  const re = flavors[language];
  const supported = list.filter(
    (c) => c.language === language && re.test(c.name),
  );
  const compiler = supported.sort(
    (a, b) => Number(b.name.match(re)[1]) - Number(a.name.match(re)[1]),
  )[0];
  if (!compiler)
    throw Error(
      "The compiler is unavailable. Try another language or retry later.",
    );
  return compiler.name;
}
export function verdict(result, expected) {
  const output = String(result.program_output ?? "");
  const normalize = (s) => s.replace(/\r\n/g, "\n").trimEnd();
  const ok = String(result.status) === "0" && !result.signal;
  const details = [result.compiler_error, result.program_error, result.signal]
    .filter(Boolean)
    .join("\n");
  const state = !ok
    ? "Error"
    : expected === ""
      ? "Ran"
      : normalize(output) === normalize(expected)
        ? "Passed"
        : "Failed";
  return {
    state,
    output: output.slice(0, 4000),
    details: details.slice(0, 2000),
    expected,
  };
}
export async function runCases(
  { language, draft, cases },
  signal,
  request = fetch,
) {
  if (
    !languages.includes(language) ||
    !draft.trim() ||
    draft.length > 50000 ||
    !cases.length ||
    cases.length > 5
  )
    throw Error("Enter a program and one to five test cases.");
  async function send(path, options) {
    const res = await request(api + path, {
      ...options,
      signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!res.ok)
      throw Error("Wandbox is unavailable (" + res.status + "). Retry later.");
    return res.json();
  }
  const compiler = compilerFor(await send("list.json"), language);
  const results = [];
  for (const { input, expected } of cases) {
    const response = await send("compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        compiler,
        code: draft,
        stdin: input,
        save: false,
      }),
    });
    const result = verdict(response, expected);
    results.push(result);
    if (result.state === "Error" && response.compiler_error) break;
  }
  return { compiler, results };
}
export function restoreTools(r, saved) {
  r.casesOpen = saved.casesOpen === true;
  r.language = languages.includes(saved.language) ? saved.language : "Java";
  r.cases =
    Array.isArray(saved.cases) &&
    saved.cases.length >= 1 &&
    saved.cases.length <= 5 &&
    saved.cases.every(
      (c) =>
        c &&
        typeof c.input === "string" &&
        typeof c.expected === "string" &&
        c.input.length <= 4000 &&
        c.expected.length <= 4000,
    )
      ? saved.cases
      : casesFor(r.id);
  r.mock = saved.mock === true;
  r.reasoning =
    typeof saved.reasoning === "string" ? saved.reasoning.slice(0, 1800) : "";
  r.turns =
    Array.isArray(saved.turns) &&
    saved.turns.length <= 3 &&
    saved.turns.every(
      (t) =>
        t &&
        ["key", "question", "answer", "feedback"].every(
          (k) => typeof t[k] === "string" && t[k].length <= 2000,
        ),
    )
      ? saved.turns
      : [];
  r.deviceFeedback =
    typeof saved.deviceFeedback === "string"
      ? saved.deviceFeedback.slice(0, 2500)
      : "";
  return r;
}
export function editorPanel(r, esc) {
  return `<section class="sheet workbench"><div class="split"><h2>Code editor</h2><select aria-label="Language" id="language">${languages.map((l) => `<option ${l === r.language ? "selected" : ""}>${l}</option>`).join("")}</select></div>
 <div id="editor"></div>
 <div class="split editor-actions"><button data-action="template">Insert starter</button><small>${r.language === "Java" ? "Use class Main with a main method." : "Read stdin and print to stdout."}</small></div>
 <details class="cases" ${r.casesOpen ? "open" : ""}><summary>Test cases (${r.cases.length})</summary>
 <p class="small muted">${samples[r.id.slice(3)] ? "Match the sample formatting exactly. Trees use level order. For problems with multiple answers, edit the expected output to match your ordering." : "Add your own examples below."} Leave expected output blank to inspect stdout.</p>
 ${r.cases
   .map(
     (
       { input, expected },
       i,
     ) => `<div class="test-case"><div class="split"><strong>Case ${i + 1}</strong>${r.cases.length > 1 ? `<button class="quiet" data-action="remove-case" data-value="${i}">Remove</button>` : ""}</div>
 <div class="form-grid"><label>Input ${i + 1}<textarea data-case="${i}" data-field="input" maxlength="4000">${esc(input)}</textarea></label><label>Expected output ${i + 1}<textarea data-case="${i}" data-field="expected" maxlength="4000">${esc(expected)}</textarea></label></div></div>`,
   )
   .join("")}
 ${r.cases.length < 5 ? '<button data-action="add-case">Add test case</button>' : ""}</details>
 <p class="small muted">Run sends your code and test inputs to Wandbox for execution. Keep private data out. Results are sample checks only.</p>
 <div class="split"><button data-action="run">Run on Wandbox</button><button class="primary" data-action="finish">Finish round</button></div>
 <div id="run-output" aria-live="polite"></div></section>`;
}
export function resultsText({ compiler, results }) {
  return [
    compiler,
    ...results.map(({ state, details, output, expected }, i) =>
      [
        `Case ${i + 1} · ${state}`,
        state === "Failed" ? "Expected " + expected : "",
        output ? "Output " + output : "",
        details,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  ].join("\n\n");
}
