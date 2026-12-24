// Independent small-input oracles. Compare each with a named, deliberately faulty solver.
const sum = (a) => a.reduce((x, y) => x + y, 0);
const join = (a) => a.join(" ");
const sorted = (a) => [...a].sort((x, y) => x - y);
const unique = (a) => [...new Set(a)];
function slices(a) {
  return a.flatMap((_, i) => a.slice(i).map((_, j) => a.slice(i, i + j + 1)));
}
function longest(a, ok) {
  return Math.max(
    0,
    ...slices(a)
      .filter(ok)
      .map((b) => b.length),
  );
}
function depth(tokens, min) {
  const levels = [1],
    leaves = [];
  let i = 1;
  for (const level of levels) {
    const pair = tokens.slice(i, i + 2).filter((v) => v !== "null");
    i += 2;
    if (!pair.length) leaves.push(level);
    for (const _ of pair) levels.push(level + 1);
  }
  return (min ? Math.min : Math.max)(...leaves);
}
function reachable(g) {
  const seen = new Set([0]);
  for (const i of seen) for (const j of g[i]) seen.add(j);
  return seen.size === g.length;
}
function cost(g, i = 0, j = 0) {
  if (!g[i] || j === g[i].length) return Infinity;
  if (i === g.length - 1 && j === g[i].length - 1) return g[i][j];
  return g[i][j] + Math.min(cost(g, i + 1, j), cost(g, i, j + 1));
}
function tri(n) {
  return n < 2 ? n : n === 2 ? 1 : tri(n - 1) + tri(n - 2) + tri(n - 3);
}
const ones = (n) => n.toString(2).replaceAll("0", "").length;
const matrix = JSON.stringify;
const search = ([a, t]) => join(a) + "\n" + t;
export function pilot(seed = 20261224) {
  const random = (n) =>
    Math.floor(
      ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * n,
    );
  const arr = (n = 1 + random(8), k = 9) =>
    Array.from({ length: n }, () => random(k));
  const seq = () => arr().map((v) => v - 4);
  const grid = () => {
    const width = 1 + random(4);
    return Array.from({ length: 1 + random(4) }, () => arr(width));
  };
  const trees = () => [...arr(3), "null", ...arr()].slice(0, 8);
  const result = new Map();
  function add(id, name, encode, boundary, generate, solve, mutant) {
    const inputs = [boundary, ...Array.from({ length: 16 }, generate)];
    const cases = new Map();
    let caught = 0;
    for (const x of inputs) {
      const expected = String(solve(x));
      if (expected !== String(mutant(x))) caught++;
      cases.set(encode(x), expected);
    }
    if (!caught) throw Error("Surviving mutant " + id + " " + name);
    result.set(id, { name, caught, cases: [...cases] });
  }
  add(
    2,
    "adjacent duplicates only",
    join,
    [1, 2, 1],
    seq,
    (a) => unique(a).length < a.length,
    (a) => a.some((v, i) => v === a[i - 1]),
  );
  add(
    5,
    "discard zero factors",
    join,
    [0, 2, 0],
    () => arr(5, 4),
    (a) =>
      join(a.map((_, i) => a.reduce((v, x, j) => (j === i ? v : v * x), 1))),
    (a) =>
      join(
        a.map((_, i) => a.reduce((v, x, j) => (j === i || !x ? v : v * x), 1)),
      ),
  );
  add(
    6,
    "count duplicates in a run",
    join,
    [2, 2],
    seq,
    (a) => longest(unique(sorted(a)), (b) => b.at(-1) - b[0] === b.length - 1),
    (a) =>
      longest(sorted(a), (b) => b.every((v, i) => !i || v - b[i - 1] <= 1)),
  );
  add(
    11,
    "balanced prefixes only",
    join,
    [1, 1, 0],
    () => arr(7, 2),
    (a) => longest(a, (b) => sum(b) * 2 === b.length),
    (a) =>
      Math.max(
        0,
        ...a.map((_, i) => (2 * sum(a.slice(0, i + 1)) === i + 1 ? i + 1 : 0)),
      ),
  );
  add(
    12,
    "skip first pivot",
    join,
    [0],
    seq,
    (a) => a.findIndex((_, i) => sum(a.slice(0, i)) === sum(a.slice(i + 1))),
    (a) =>
      a.findIndex((_, i) => i && sum(a.slice(0, i)) === sum(a.slice(i + 1))),
  );
  add(
    17,
    "assume first vote wins",
    join,
    [2, 1, 1],
    () => [random(4), ...Array(4).fill(random(4)), ...arr(2)],
    (a) => sorted(a)[a.length >> 1],
    (a) => a[0],
  );
  add(
    25,
    "drop repeated colors",
    join,
    [0, 0],
    () => arr(8, 3),
    (a) => join(sorted(a)),
    (a) => join(unique(sorted(a))),
  );
  add(
    34,
    "use immediate neighbors",
    join,
    [2, 0, 0, 2],
    () => arr(),
    (a) =>
      sum(
        a.map(
          (v, i) =>
            Math.min(Math.max(...a.slice(0, i + 1)), Math.max(...a.slice(i))) -
            v,
        ),
      ),
    (a) =>
      sum(
        a.map((v, i) =>
          Math.max(0, Math.min(a[i - 1] ?? 0, a[i + 1] ?? 0) - v),
        ),
      ),
  );
  add(
    39,
    "count globally distinct characters",
    (a) => a.join(""),
    [1, 2, 2, 3],
    () => arr(8, 5),
    (a) => longest(a, (b) => unique(b).length === b.length),
    (a) => unique(a).length,
  );
  add(
    50,
    "exclude right endpoint",
    search,
    [[3], 3],
    () => [unique(sorted(seq())), random(7) - 3],
    ([a, t]) => a.indexOf(t),
    ([a, t]) => a.slice(0, -1).indexOf(t),
  );
  add(
    59,
    "search first row only",
    ([g, t]) => matrix(g) + "\n" + t,
    [[[1], [2]], 2],
    () => [
      [
        [1, 3],
        [5, 8],
      ],
      random(10),
    ],
    ([g, t]) => g.flat().includes(t),
    ([g, t]) => g[0].includes(t),
  );
  add(
    72,
    "ignore chronology",
    join,
    [9, 1],
    () => arr(),
    (a) => Math.max(...a.map((v, i) => v - Math.min(...a.slice(0, i + 1)))),
    (a) => Math.max(...a) - Math.min(...a),
  );
  add(
    87,
    "deduplicate merged chains",
    (a) => a.map(join).join("\n"),
    [[1], [1]],
    () => [sorted(seq()), sorted(seq())],
    (a) => join(sorted(a.flat())),
    (a) => join(unique(sorted(a.flat()))),
  );
  add(
    103,
    "omit the old head",
    join,
    [1],
    seq,
    (a) => join([...a].reverse()),
    (a) => join(a.slice(1).reverse()),
  );
  add(
    149,
    "count edges",
    join,
    [1],
    trees,
    (a) => depth(a, false),
    (a) => depth(a, false) - 1,
  );
  add(
    154,
    "use maximum depth",
    join,
    [1, 2, 3, 4],
    trees,
    (a) => depth(a, true),
    (a) => depth(a, false),
  );
  add(
    175,
    "inspect first room only",
    matrix,
    [[1], [2], []],
    () =>
      Array.from({ length: 5 }, (_, i) =>
        unique(arr(3, 5)).filter((j) => i !== j),
      ),
    reachable,
    (g) => g[0].length === g.length - 1,
  );
  add(
    222,
    "exclude starting cost",
    matrix,
    [[7]],
    grid,
    (g) => cost(g),
    (g) => cost(g) - g[0][0],
  );
  add(
    237,
    "omit third term",
    String,
    4,
    () => random(14),
    tri,
    (n) => (n < 3 ? tri(n) : tri(n - 1) + tri(n - 2)),
  );
  add(
    245,
    "truncate to one byte",
    String,
    2147483647,
    () => 1 + random(65535),
    ones,
    (n) => ones(n & 255),
  );
  return result;
}
