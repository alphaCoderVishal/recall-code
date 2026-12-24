export const board = { width: 2000, height: 1400 };
export const shapes = {
  client: ["Client", "blue"],
  service: ["Service", "mint"],
  database: ["Database", "violet"],
  cache: ["Cache", "amber"],
  queue: ["Queue", "blue"],
  decision: ["Decision", "amber"],
  class: ["Class", "violet"],
  note: ["Note", "amber"],
};
export const colors = ["mint", "blue", "violet", "amber", "rose", "slate"];
export const maxNodes = 60,
  maxEdges = 120;
export const emptyDiagram = () => ({ nodes: [], edges: [], explanation: "" });

const text = (v, max) => typeof v === "string" && v.length <= max;
const id = (v) => Number.isSafeInteger(v) && v > 0;
function validItem(item) {
  return item && id(item.id) && text(item.label, 60) && text(item.note, 1000);
}
// Accept plain, bounded graph data only. Never store imported SVG or markup.
export function validDiagram(graph) {
  if (
    !graph ||
    !text(graph.explanation, 4000) ||
    !Array.isArray(graph.nodes) ||
    !Array.isArray(graph.edges) ||
    graph.nodes.length > maxNodes ||
    graph.edges.length > maxEdges
  )
    return false;
  const nodes = new Set(),
    ids = new Set();
  for (const n of graph.nodes) {
    if (
      !validItem(n) ||
      typeof n.kind !== "string" ||
      !Object.hasOwn(shapes, n.kind) ||
      !colors.includes(n.color) ||
      nodes.has(n.id) ||
      ![n.x, n.y, n.w, n.h].every(Number.isInteger) ||
      n.w < 100 ||
      n.w > 360 ||
      n.h < 60 ||
      n.h > 220 ||
      n.x < 0 ||
      n.y < 0 ||
      n.x + n.w > board.width ||
      n.y + n.h > board.height
    )
      return false;
    nodes.add(n.id);
  }
  for (const e of graph.edges) {
    if (
      !validItem(e) ||
      ids.has(e.id) ||
      !nodes.has(e.from) ||
      !nodes.has(e.to) ||
      e.from === e.to
    )
      return false;
    ids.add(e.id);
  }
  return true;
}
export function nextId(items) {
  const used = new Set(items.map((x) => x.id));
  let n = 1;
  while (used.has(n)) n++;
  return n;
}
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const snap = (n) => Math.round(n / 10) * 10;
export function place(graph, kind, x, y) {
  if (graph.nodes.length >= maxNodes) return;
  const [label, color] = shapes[kind];
  const w = 160,
    h = kind === "decision" ? 110 : 90;
  const node = {
    id: nextId(graph.nodes),
    kind,
    color,
    label,
    note: "",
    w,
    h,
    x: clamp(snap(x), 0, board.width - w),
    y: clamp(snap(y), 0, board.height - h),
  };
  graph.nodes.push(node);
  return node;
}
export function connect(graph, from, to) {
  if (
    from === to ||
    graph.edges.length >= maxEdges ||
    ![from, to].every((id) => graph.nodes.some((n) => n.id === id))
  )
    return;
  const edge = { id: nextId(graph.edges), from, to, label: "", note: "" };
  graph.edges.push(edge);
  return edge;
}
export function removeItem(graph, group, id) {
  graph[group] = graph[group].filter((item) => item.id !== id);
  if (group === "nodes")
    graph.edges = graph.edges.filter(
      (edge) => edge.from !== id && edge.to !== id,
    );
}
