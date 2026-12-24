import { shapes, colors } from "./diagram.js";
const inks = ["#08785e", "#2863bd", "#7b49b3", "#a8630e", "#b93d62", "#50647e"];
const fills = [
  "#dcf8ed",
  "#e5f0ff",
  "#f0e9ff",
  "#fff1cc",
  "#ffe6ed",
  "#ebeff6",
];
const symbols = {
  client: "M3 4h18v12H3z M8 20h8m-4-4v4",
  service: "M3 4h18v6H3z M3 14h18v6H3z M6 7h2m-2 10h2",
  database:
    "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  cache: "M14 2 4 14h7l-1 8 10-12h-7z",
  queue: "M2 6h4v12H2z M10 6h4v12h-4z M18 6h4v12h-4z",
  decision: "M12 2 22 12 12 22 2 12Z",
  class: "M3 3h18v18H3z M3 9h18M7 13h10M7 17h5",
  note: "M4 3h16v12l-6 6H4z M14 21v-6h6M8 8h8M8 12h4",
  connect: "M3 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0m6 0h4q5 0 5 5v7m-5-5 5 5 5-5",
  undo: "M9 5 3 11l6 6M4 11h10q7 0 7 8",
  redo: "m15 5 6 6-6 6m5-6H10q-7 0-7 8",
  export: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6 M8 8h8v8H8z",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  close: "M6 6l12 12M18 6 6 18",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
};
export const icon = (name, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[name]}"/></svg>`;
export const esc = (text) =>
  String(text)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const ink = (c) => inks[colors.indexOf(c)];
export const tone = (c) => `var(--dg-${c}, ${ink(c)})`;
function lines(text, length, max = Infinity) {
  const result = [];
  for (const paragraph of text.split("\n")) {
    let rest = paragraph.trim();
    while (rest.length > length) {
      const split = rest.lastIndexOf(" ", length);
      const n = split > length / 2 ? split : length;
      result.push(rest.slice(0, n));
      rest = rest.slice(n).trimStart();
    }
    result.push(rest);
  }
  if (result.length > max) result[max - 1] = result[max - 1].slice(0, -1) + "…";
  return result.slice(0, max);
}
function component(n, selected, interactive) {
  const { w, h, kind, color } = n,
    mid = w / 2;
  const decision = kind === "decision",
    db = kind === "database";
  const shape = decision
    ? `<path d="M${mid} 0L${w} ${h / 2} ${mid} ${h} 0 ${h / 2}Z"/>`
    : db
      ? `<path d="M0 12C0 -4 ${w} -4 ${w} 12V${h - 12}c0 16 ${-w} 16 ${-w} 0ZM0 12c0 16 ${w} 16 ${w} 0"/>`
      : kind === "note"
        ? `<path d="M0 0H${w}V${h - 16}L${w - 16} ${h}H0ZM${w - 16} ${h}v-16h16"/>`
        : `<rect width="${w}" height="${h}" rx="${kind === "queue" ? h / 2 : 12}"/>`;
  const offset = decision || db || h <= 70 ? 0 : 13;
  const rows = lines(
    n.label || shapes[kind][0],
    Math.max(7, Math.floor((decision ? w * 0.64 : w - 20) / 8)),
    Math.max(
      1,
      Math.min(4, Math.floor((h - (offset ? 36 : db ? 30 : 20)) / 17)),
    ),
  );
  const center = h / 2 + offset + (db ? 7 : 0);
  return `<g transform="translate(${n.x} ${n.y})" data-node="${n.id}" ${interactive ? 'tabindex="0" role="button" aria-label="' + esc(n.label || kind) + '"' : ""}>
 <title>${esc(n.label + (n.note ? " — " + n.note : ""))}</title>
 <g fill="var(--dg-${color}-bg,${fills[colors.indexOf(color)]})" stroke="${tone(color)}" stroke-width="1.6">${shape}</g>
 ${offset ? `<g transform="translate(${mid - 10} ${center - rows.length * 8 - 27})" color="${tone(color)}">${icon(kind, 20)}</g>` : ""}
 ${rows.map((line, i) => `<text x="${mid}" y="${center + 5 + (i - (rows.length - 1) / 2) * 17}" text-anchor="middle" font-weight="600" fill="${tone(color)}">${esc(line)}</text>`).join("")}
 ${selected ? `<rect x="-5" y="-5" width="${w + 10}" height="${h + 10}" fill="none" rx="12" stroke="var(--accent,#08785e)" stroke-width="2" stroke-dasharray="5 3"/><rect data-resize="true" x="${w - 7}" y="${h - 7}" width="16" height="16" rx="4" fill="var(--accent,#08785e)" stroke="var(--panel,#fff)" stroke-width="2"/>` : ""}</g>`;
}
export function bounds(nodes) {
  if (!nodes.length) return { x: 0, y: 0, w: 800, h: 400 };
  const x = Math.min(...nodes.map((n) => n.x)) - 55,
    y = Math.min(...nodes.map((n) => n.y)) - 55;
  return {
    x,
    y,
    w: Math.max(...nodes.map((n) => n.x + n.w)) + 55 - x,
    h: Math.max(...nodes.map((n) => n.y + n.h)) + 55 - y,
  };
}
export function renderGraph(graph, mode, selection = {}) {
  const nodes = new Map(graph.nodes.map((n) => [n.id, n])),
    interactive = mode === "edit";
  const linkColor = "var(--dg-link,#56708d)";
  const labels = [],
    routes = new Map();
  // Keep return traffic distinguishable from requests between the same nodes.
  const pair = (e) => [e.from, e.to].sort().join(":");
  for (const edge of graph.edges) {
    if (!routes.has(pair(edge))) routes.set(pair(edge), []);
    routes.get(pair(edge)).push(edge);
  }
  const edges = graph.edges
    .map((e) => {
      const a = nodes.get(e.from),
        b = nodes.get(e.to);
      const dx = b.x + b.w / 2 - a.x - a.w / 2,
        dy = b.y + b.h / 2 - a.y - a.h / 2;
      const horiz = Math.abs(dx) >= Math.abs(dy),
        sx = horiz ? Math.sign(dx || 1) : 0,
        sy = horiz ? 0 : Math.sign(dy);
      const group = routes.get(pair(e));
      const span = Math.min(
        48,
        (horiz ? Math.min(a.h, b.h) : Math.min(a.w, b.w)) * 0.52,
      );
      const offset =
        group.length === 1
          ? 0
          : span * (group.indexOf(e) / (group.length - 1) - 0.5);
      const ox = horiz ? 0 : offset,
        oy = horiz ? offset : 0;
      const x = a.x + (a.w / 2) * (1 + sx) + ox,
        y = a.y + (a.h / 2) * (1 + sy) + oy,
        endX = b.x + (b.w / 2) * (1 - sx) - sx * 3 + ox,
        endY = b.y + (b.h / 2) * (1 - sy) - sy * 3 + oy;
      const bend = Math.max(24, Math.abs(horiz ? endX - x : endY - y) / 2);
      const path = `M${x} ${y}C${x + sx * bend} ${y + sy * bend},${endX - sx * bend} ${endY - sy * bend},${endX} ${endY}`;
      const selected = selection.group === "edges" && selection.id === e.id;
      if (e.label) {
        const maxLength = horiz
          ? Math.min(20, Math.max(6, Math.floor(Math.abs(endX - x) / 7)))
          : 14;
        const label =
          e.label.length > maxLength
            ? e.label.slice(0, maxLength - 1) + "…"
            : e.label;
        const tx = (x + endX) / 2,
          ty = (y + endY) / 2 + (horiz ? -7 : 4 + offset);
        labels.push(
          `<text data-edge-label="${e.id}" text-anchor="middle" x="${tx}" y="${ty}" stroke="var(--panel,#fff)" stroke-width="5" stroke-linejoin="round" paint-order="stroke" font-size="13" fill="var(--ink,#192c42)">${esc(label)}</text>`,
        );
      }
      return `<g data-edge="${e.id}" ${interactive ? 'tabindex="0" role="button" aria-label="Connection ' + esc(a.label + " to " + b.label) + '"' : ""}>
     <title>${esc([a.label, b.label, e.label, e.note].join(" · "))}</title>
     ${interactive ? `<path d="${path}" stroke="transparent" stroke-width="18" fill="none"/>` : ""}
     <path d="${path}" stroke="${selected ? "var(--accent,#08785e)" : linkColor}" fill="none" stroke-width="${selected ? 3.5 : 2}" marker-end="url(#arrow-${mode})"/>
     </g>`;
    })
    .join("");
  return `<defs><marker id="arrow-${mode}" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L10 5L0 10Z" fill="${linkColor}"/></marker></defs><g font-family="Inter,system-ui,sans-serif" font-size="14">${edges}${graph.nodes.map((n) => component(n, selection.group === "nodes" && n.id === selection.id, interactive)).join("")}${labels.join("")}</g>`;
}
function captions(graph) {
  const label = (id) => graph.nodes.find((n) => n.id === id).label;
  return [
    graph.explanation,
    ...graph.nodes.filter((n) => n.note).map((n) => n.label + " — " + n.note),
    ...graph.edges
      .filter((e) => e.note || e.label)
      .map((e) =>
        [label(e.from) + " → " + label(e.to), e.label, e.note]
          .filter(Boolean)
          .join(" · "),
      ),
  ].filter(Boolean);
}
export function preview(form) {
  const graph = JSON.parse(form.dataset.diagram);
  const holder = form.querySelector("#diagram-preview");
  holder.replaceChildren();
  const info = form.querySelector("#diagram-info");
  form.querySelector('[data-action="diagram-open"]').textContent = graph
    ? "Edit diagram"
    : "Draw diagram";
  if (!graph) {
    info.textContent = "Connect components and explain how they work together.";
    return;
  }
  info.textContent =
    graph.nodes.length + " components · " + graph.edges.length + " connections";
  const { x, y, w, h } = bounds(graph.nodes);
  holder.innerHTML =
    (graph.nodes.length
      ? `<svg role="img" aria-label="Saved architecture diagram" viewBox="${x} ${y} ${w} ${h}">${renderGraph(graph, "preview")}</svg>`
      : "") +
    captions(graph)
      .map((s) => `<div class="diagram-caption">${esc(s)}</div>`)
      .join("");
}
export function exportSVG(graph, title) {
  const { x, y, w, h } = bounds(graph.nodes);
  const width = Math.max(640, w);
  const rows = captions(graph).flatMap((t) => [
    ...lines(t, Math.floor((width - 80) / 9)),
    "",
  ]);
  const height = h + 70 + rows.length * 22;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#fff"/><g font-family="system-ui,sans-serif" fill="#183343"><text x="38" y="40" font-weight="700" font-size="22">${esc(title)}</text><g transform="translate(${(width - w) / 2 - x} ${48 - y})">${renderGraph(graph, "file")}</g>${rows.map((line, i) => `<text x="38" y="${h + 58 + i * 22}" font-size="14">${esc(line)}</text>`).join("")}</g></svg>`;
}
