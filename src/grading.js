const words = (s) => s.trim().split(/\s+/);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const decimal = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
function numeric(a, b) {
  const values = words(a),
    targets = words(b);
  return (
    values.length === targets.length &&
    values.every((v, i) => {
      const t = targets[i];
      return (
        decimal.test(v) &&
        decimal.test(t) &&
        Number.isFinite(+v) &&
        Number.isFinite(+t) &&
        Math.abs(+v - +t) <= 1e-6 * Math.max(1, Math.abs(+t))
      );
    })
  );
}

// Preserve multiplicity. Only disregard order at levels allowed by the brief.
const combinations = [39, 40, 77, 78, 90, 216];
const collections = [...combinations, 46, 47, 51, 113, 131, 417, 721, 797, 973];
const ordered = [57, 102, 103, 133, 138, 406, 986];
function rows(n, s) {
  const table = JSON.parse(s);
  if (!Array.isArray(table) || !table.every(Array.isArray))
    throw Error("Expected rows");
  if (ordered.includes(n)) return table;
  if (combinations.includes(n)) for (const row of table) row.sort();
  if (n === 373) {
    const sum = (pair) => pair[0] + pair[1];
    if (
      table.some(
        (p, i) =>
          p.length !== 2 ||
          !p.every(Number.isInteger) ||
          (i && sum(p) < sum(table[i - 1])),
      )
    )
      throw Error("Expected sorted pairs");
  }
  return table.map((row) => JSON.stringify(row)).sort();
}
function validOrder(input, actual) {
  const [size, edges] = input.split("\n");
  const order = words(actual);
  if (
    order.length !== Number(size) ||
    !order.every((v) => /^\d+$/.test(v) && Number(v) < Number(size))
  )
    return false;
  const positions = new Map(order.map((v, i) => [Number(v), i]));
  return (
    positions.size === order.length &&
    JSON.parse(edges).every(([a, b]) => positions.get(b) < positions.get(a))
  );
}
function balanced(input, actual) {
  if (input.replace(/[()]/g, "") !== actual.replace(/[()]/g, "")) return false;
  let depth = 0,
    pos = 0;
  for (const c of actual) {
    pos = input.indexOf(c, pos) + 1;
    if (!pos) return false;
    if (c === "(") depth++;
    if (c === ")" && --depth < 0) return false;
  }
  return depth === 0;
}
function validTree(input, actual) {
  const values = words(input),
    tokens = words(actual);
  if (tokens.at(-1) === "null") return false;
  const queue = [{ value: tokens[0] }];
  let next = 1;
  for (const node of queue) {
    for (const side of ["left", "right"]) {
      const value = tokens[next++];
      if (value !== undefined && value !== "null") {
        node[side] = { value };
        queue.push(node[side]);
      }
    }
  }
  if (next < tokens.length || queue.length !== values.length) return false;
  let index = 0;
  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    if (values[index++] !== node.value) throw Error("Invalid traversal");
    const right = height(node.right);
    if (Math.abs(left - right) > 1) throw Error("Unbalanced");
    return Math.max(left, right) + 1;
  }
  return height(queue[0]) > 0;
}
export function matchesOutput(id, input, output, expected) {
  const normalize = (s) => s.replace(/\r\n/g, "\n").trimEnd();
  const a = normalize(output),
    b = normalize(expected);
  if (a === b) return true;
  if (!a || !b || a.length > 50000) return false;
  const n = Number(id?.slice(3));
  try {
    if ([4, 50, 295, 399, 643].includes(n)) return numeric(a, b);
    if ([17, 229, 260, 347].includes(n))
      return same(words(a).sort(), words(b).sort());
    if (n === 15 || n === 18 || n === 49) {
      const groups = (s) =>
        s
          .split(n === 49 ? ";" : "\n")
          .map((line) => {
            const parts = words(line);
            return (n === 49 ? parts.sort() : parts).join(" ");
          })
          .sort();
      return same(groups(a), groups(b));
    }
    if (collections.includes(n) || ordered.includes(n) || n === 373)
      return same(rows(n, a), rows(n, b));
    if (n === 5)
      return (
        a.length === b.length &&
        input.includes(a) &&
        a === [...a].reverse().join("")
      );
    if (n === 108) return validTree(input, a);
    if (n === 162) {
      const nums = words(input).map(Number),
        i = Number(a);
      return (
        /^\d+$/.test(a) &&
        i < nums.length &&
        nums[i] > (nums[i - 1] ?? -Infinity) &&
        nums[i] > (nums[i + 1] ?? -Infinity)
      );
    }
    if (n === 210) return validOrder(input, a);
    if (n === 767)
      return !/(.)\1/.test(a) && same([...a].sort(), [...input].sort());
    if (n === 1249) return a.length === b.length && balanced(input, a);
  } catch {
    return false;
  }
  return false;
}
