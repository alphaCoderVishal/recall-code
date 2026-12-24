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
const combinations = [
  "rc-197",
  "rc-198",
  "rc-201",
  "rc-202",
  "rc-203",
  "rc-208",
];
const collections = [
  ...combinations,
  "rc-199",
  "rc-200",
  "rc-206",
  "rc-156",
  "rc-205",
  "rc-193",
  "rc-185",
  "rc-190",
  "rc-141",
];
const ordered = [
  "rc-067",
  "rc-147",
  "rc-148",
  "rc-169",
  "rc-109",
  "rc-079",
  "rc-070",
];
function rows(id, s) {
  const table = JSON.parse(s);
  if (!Array.isArray(table) || !table.every(Array.isArray))
    throw Error("Expected rows");
  if (ordered.includes(id)) return table;
  if (["rc-198", "rc-201", "rc-208"].includes(id)) {
    const strict = id !== "rc-198";
    for (const row of table)
      if (
        row.some(
          (value, i) =>
            !Number.isInteger(value) ||
            (i && (strict ? row[i - 1] >= value : row[i - 1] > value)),
        )
      )
        throw Error("Invalid group order");
  } else if (combinations.includes(id)) {
    for (const row of table) row.sort();
  }
  if (id === "rc-136") {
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
  if (a === b && !["rc-198", "rc-201", "rc-208"].includes(id)) return true;
  if (!a || !b || a.length > 50000) return false;
  try {
    if (["rc-065", "rc-249", "rc-134", "rc-173", "rc-049"].includes(id))
      return numeric(a, b);
    if (["rc-196", "rc-018", "rc-244", "rc-135"].includes(id))
      return same(words(a).sort(), words(b).sort());
    if (id === "rc-030" || id === "rc-032" || id === "rc-004") {
      const groups = (s) =>
        s
          .split(id === "rc-004" ? ";" : "\n")
          .map((line) => {
            const parts = words(line);
            return (id === "rc-004" ? parts.sort() : parts).join(" ");
          })
          .sort();
      return same(groups(a), groups(b));
    }
    if (collections.includes(id) || ordered.includes(id) || id === "rc-136")
      return same(rows(id, a), rows(id, b));
    if (id === "rc-227")
      return (
        a.length === b.length &&
        input.includes(a) &&
        a === [...a].reverse().join("")
      );
    if (id === "rc-152") return validTree(input, a);
    if (id === "rc-057") {
      const nums = words(input).map(Number),
        i = Number(a);
      return (
        /^\d+$/.test(a) &&
        i < nums.length &&
        nums[i] > (nums[i - 1] ?? -Infinity) &&
        nums[i] > (nums[i + 1] ?? -Infinity)
      );
    }
    if (id === "rc-171") return validOrder(input, a);
    if (id === "rc-140")
      return !/(.)\1/.test(a) && same([...a].sort(), [...input].sort());
    if (id === "rc-131") return a.length === b.length && balanced(input, a);
  } catch {
    return false;
  }
  return false;
}
