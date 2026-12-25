import { bank } from "./challenge-bank.js";
export const bugs = [
  [
    "Python",
    "What does the second row contain?",
    "a = [[0]] * 2\na[0][0] = 7\nprint(a[1])",
    "[7]",
    "[0]",
    "An error",
    "Both slots point to one list. Build each row with a comprehension.",
  ],
  [
    "Java",
    "Which value is printed?",
    "Integer a = 200, b = 200;\nSystem.out.print(a.equals(b));",
    "true",
    "false",
    "Depends on the cache",
    "equals compares values. Object caching only affects identity here.",
  ],
  [
    "Python",
    "What reaches the console?",
    "print(-3 // 2)",
    "-2",
    "-1",
    "-1.5",
    "Floor division rounds toward negative infinity.",
  ],
  [
    "JavaScript",
    "What is the result?",
    "const a = [10, 2, 9];\na.sort();\nconsole.log(a[0]);",
    "10",
    "2",
    "9",
    "Default sorting compares strings. Supply (a,b) => a-b to sort numbers.",
  ],
  [
    "Python",
    "What does this return?",
    "def add(x, a=[]):\n    a.append(x)\n    return len(a)\nadd(1)\nprint(add(2))",
    "2",
    "1",
    "An error",
    "Python creates the default list once when defining the function.",
  ],
  [
    "Java",
    "What does this print?",
    "int n = 5;\ndouble x = n / 2;\nSystem.out.print(x);",
    "2.0",
    "2.5",
    "3.0",
    "Integer division happens before conversion to double.",
  ],
  [
    "Python",
    "Will the search finish?",
    "lo, hi = 4, 5\nwhile lo < hi:\n    lo = (lo + hi) // 2",
    "No",
    "After one step",
    "After two steps",
    "The midpoint stays at 4. Round up when assigning the midpoint to lo.",
  ],
  [
    "JavaScript",
    "Which line runs first?",
    "setTimeout(() => log(1), 0);\nPromise.resolve().then(() => log(2));\nlog(3);\n// log prints its input",
    "3",
    "1",
    "2",
    "Synchronous code runs before promise callbacks and timers.",
  ],
  [
    "Python",
    "Which key survives?",
    "d = {True: 'a', 1: 'b'}\nprint(len(d))",
    "1 key",
    "2 keys",
    "An error",
    "True equals 1 and shares its hash. The second value replaces the first.",
  ],
  [
    "JavaScript",
    "What does the array contain?",
    "const a = [1, 2];\nconst b = a;\nb.pop();\nconsole.log(a);",
    "[1]",
    "[1, 2]",
    "[]",
    "Both names reference the same mutable array.",
  ],
  [
    "Python",
    "What gets printed?",
    "xs = [2, 4, 6]\nprint(xs[1:3])",
    "[4, 6]",
    "[2, 4]",
    "[4]",
    "Index 1 is included and index 3 is excluded.",
  ],
  [
    "Java",
    "What is printed?",
    "int x = 3;\nSystem.out.print(x++);",
    "3",
    "4",
    "2",
    "Post-increment yields the original value, then updates x.",
  ],
  [
    "System design",
    "How many requests pass?",
    "Fixed limit = 100 per minute\n00:59   100 arrive\n01:00   100 arrive\nNo other requests",
    "200",
    "100",
    "101",
    "The counter resets at the boundary. For a rolling limit, track the last 60 seconds.",
  ],
  [
    "System design",
    "What is in the cache at the end?",
    "A deletes cached v1\nB reads v1 from the database\nA commits v2\nB caches its earlier read",
    "v1",
    "v2",
    "Nothing",
    "A delayed reader writes stale data. Check a version before filling the cache.",
  ],
  [
    "Python",
    "How many items are left?",
    "a = [1, 2, 3, 4]\nfor x in a:\n    a.remove(x)\nprint(len(a))",
    "2",
    "0",
    "1",
    "Removing items shifts the next element past the iterator. The survivors are 2 and 4.",
  ],
  [
    "JavaScript",
    "Which result is printed?",
    "console.log(0.1 + 0.2 === 0.3);",
    "false",
    "true",
    "An error",
    "Binary floating point rounds these fractions. Compare with a suitable tolerance.",
  ],
  [
    "Java",
    "What does this print?",
    'String a = new String("ok");\nString b = "ok";\nSystem.out.print(a == b);',
    "false",
    "true",
    "Compilation fails",
    "new constructs a distinct object. Use equals for string contents.",
  ],
  [
    "Python",
    "What is printed?",
    "a = [3, 1]\nprint(a.sort())",
    "None",
    "[1, 3]",
    "[3, 1]",
    "sort mutates the list in place. sorted returns a new list.",
  ],
  [
    "JavaScript",
    "What is logged?",
    "const n = 0;\nconsole.log(n || 7);",
    "7",
    "0",
    "undefined",
    "Zero is falsy. Use ?? if only null and undefined need a fallback.",
  ],
  [
    "Python",
    "What does this print?",
    "print(bool('False'))",
    "True",
    "False",
    "An error",
    "Nonempty strings are truthy, even when they spell False.",
  ],
];
const rows = [...bugs.map((q, i) => ({ q, tier: i % 3 })), ...bank()];
bugs.push(...rows.slice(bugs.length).map((r) => r.q));
export function deck(seed) {
  let x = 81427;
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      x = (Math.imul(1664525, x) + 1013904223) >>> 0;
      let j = x % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const selected = [2, 2, 1].flatMap((n, tier) => {
    const pool = shuffle(rows.filter((r) => r.tier === tier));
    return Array.from(
      { length: n },
      (_, i) => pool[(seed * n + i) % pool.length],
    );
  });
  x = seed >>> 0;
  return selected.map(({ q, tier }) => ({
    q,
    tier,
    choices: shuffle([3, 4, 5]),
  }));
}
export function streak(scores, today) {
  let day = today in scores ? today : today - 1,
    n = 0;
  while (day in scores) {
    n++;
    day--;
  }
  return n;
}
