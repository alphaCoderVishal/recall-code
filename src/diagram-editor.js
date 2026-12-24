import { cases } from "./design-cases.js";
import {
  board,
  shapes,
  colors,
  clamp,
  snap,
  emptyDiagram,
  place,
  connect,
  removeItem,
  maxNodes,
  maxEdges,
} from "./diagram.js";
import {
  icon,
  esc,
  tone,
  bounds,
  renderGraph,
  preview,
  exportSVG,
} from "./diagram-view.js";
export { preview };

const tool = (name, label, symbol = name, visible = false) =>
  `<button type="button" data-tool="${name}" title="${label}" aria-label="${label}">${icon(symbol)}${visible ? label : ""}</button>`;
function markup(task) {
  return `<header class="dg-header">
  <div><small>DESIGN STUDIO</small><h2 id="dg-title">${esc(task.title)}</h2></div>
  <div class="dg-actions"><span class="dg-status" aria-live="polite"></span>
  ${tool("export", "Download SVG", "export", true)}
  <button type="button" class="primary" data-tool="save">Save diagram</button>
  ${tool("close", "Close editor")}</div></header>
 <div class="dg-tools">
   ${tool("undo", "Undo")}${tool("redo", "Redo")}<i></i>
   ${tool("connect", "Connect", "connect", true)}${tool("trash", "Delete selected")}
   <span class="dg-spacer"></span>
   ${tool("minus", "Zoom out")}<button data-tool="actual" type="button" title="Reset zoom"></button>${tool("plus", "Zoom in")}${tool("fit", "Fit diagram")}
 </div>
 <div class="dg-workspace">
  <div class="dg-palette"><h3>Components</h3>
  <div>${Object.entries(shapes)
    .map(
      ([kind, [label, color]]) =>
        `<button draggable="true" type="button" data-kind="${kind}" aria-label="Add ${label}" style="--shape:${tone(color)}">${icon(kind, 23)}${label}</button>`,
    )
    .join("")}</div>
  <p>Click or drag to add. Select a component, then Connect to draw an arrow.</p></div>
  <div class="dg-viewport">
    <div class="dg-scroll"><svg class="dg-board" aria-label="Diagram canvas" viewBox="0 0 ${board.width} ${board.height}" tabindex="0"></svg></div>
    <div class="dg-empty">${icon("connect", 32)}<strong>Map your design</strong><span>Add a component from the palette or try a simple flow.</span><button type="button" data-tool="example">Use example</button></div>
    <div class="dg-message" aria-live="polite"></div>
  </div>
  <aside class="dg-properties">
    <div class="dg-inspector"></div>
    <label>Diagram explanation<textarea maxlength="4000" data-field="explanation" placeholder="Walk through the flow. What trade-offs did you make?"></textarea></label>
    <p>Save diagram also saves your exercise answers. Close to leave a draft in this tab.</p>
  </aside>
 </div>`;
}
function properties(item) {
  if (!item)
    return `<h3>Details</h3><p>Select a component or an arrow to edit its label and explanation.</p>`;
  const name = item.kind ? "Component" : "Connection";
  return `<h3>${name} details</h3><label>${name} label<input data-field="label" maxlength="60" placeholder="${item.kind ? "Name" : "e.g. Read key"}" value="${esc(item.label)}"></label>
 ${item.kind ? `<div class="dg-swatches">${colors.map((c) => `<button type="button" data-color="${c}" aria-label="Color ${c}" title="${c}" style="--shape:${tone(c)}" aria-pressed="${item.color === c}"></button>`).join("")}</div>` : ""}
 <label>${name} notes<textarea data-field="note" maxlength="1000" placeholder="${item.kind ? "Responsibility, state, failure modes…" : "Protocol, payload, retries…"}">${esc(item.note)}</textarea></label>
 ${item.kind ? "" : '<button type="button" data-tool="reverse">Reverse direction</button>'}`;
}
export function openDiagram(form, task, autosave, save) {
  const dlg = document.createElement("dialog");
  dlg.className = "drawing-dialog";
  dlg.setAttribute("aria-labelledby", "dg-title");
  dlg.innerHTML = markup(task);
  form.after(dlg);
  const $ = (s) => dlg.querySelector(s),
    button = (name) => $('[data-tool="' + name + '"]');
  const svg = $(".dg-board"),
    scroll = $(".dg-scroll"),
    inspector = $(".dg-inspector"),
    explanation = $('[data-field="explanation"]'),
    message = $(".dg-message");
  let graph = JSON.parse(form.dataset.diagram) ?? emptyDiagram();
  let selection = {},
    linking = false,
    zoom = 1,
    drag = null,
    typing = null;
  const past = [],
    future = [];
  const selected = () =>
    graph[selection.group]?.find((x) => x.id === selection.id);
  const snapshot = () => JSON.stringify(graph);
  function persist() {
    form.dataset.diagram =
      graph.nodes.length || graph.explanation ? snapshot() : "null";
    form
      .querySelector('[data-review="graph"] + .lab-response')
      ?.replaceChildren();
    autosave();
    $(".dg-status").textContent =
      form.querySelector("#design-autosave").textContent;
  }
  function checkpoint(before = snapshot()) {
    if (past.at(-1) !== before) past.push(before);
    if (past.length > 60) past.shift();
    future.length = 0;
  }
  function draw() {
    svg.innerHTML = renderGraph(graph, "edit", selection);
    $(".dg-empty").hidden = !!graph.nodes.length;
    button("undo").disabled = !past.length;
    button("redo").disabled = !future.length;
    button("trash").disabled = !selected();
    button("connect").disabled = graph.nodes.length < 2;
    button("export").disabled = !graph.nodes.length && !graph.explanation;
    button("connect").setAttribute("aria-pressed", String(linking));
    svg.classList.toggle("dg-connecting", linking);
  }
  function refresh() {
    typing = null;
    inspector.innerHTML = properties(selected());
    $(".dg-properties").scrollTop = 0;
    explanation.value = graph.explanation;
    message.textContent = linking
      ? selected()
        ? "Choose a destination · Esc to cancel"
        : "Choose a starting component · Esc to cancel"
      : "";
    draw();
  }
  function change(fn) {
    checkpoint();
    fn();
    linking = false;
    refresh();
    persist();
  }
  function history(from, to) {
    if (!from.length) return;
    to.push(snapshot());
    graph = JSON.parse(from.pop());
    selection = {};
    linking = false;
    refresh();
    persist();
  }
  function size(scale, cx, cy) {
    const w = scroll.clientWidth,
      h = scroll.clientHeight;
    cx ??= (scroll.scrollLeft + w / 2) / zoom;
    cy ??= (scroll.scrollTop + h / 2) / zoom;
    zoom = clamp(scale, 0.15, 2);
    svg.style.width = board.width * zoom + "px";
    svg.style.height = board.height * zoom + "px";
    svg.style.backgroundSize = 20 * zoom + "px " + 20 * zoom + "px";
    button("actual").textContent = Math.round(zoom * 100) + "%";
    scroll.scrollLeft = cx * zoom - w / 2;
    scroll.scrollTop = cy * zoom - h / 2;
  }
  function fit() {
    const { x, y, w, h } = bounds(graph.nodes);
    size(
      Math.min(scroll.clientWidth / w, scroll.clientHeight / h, 1.25),
      x + w / 2,
      y + h / 2,
    );
  }
  function add(kind, point) {
    if (graph.nodes.length >= maxNodes) {
      message.textContent = "This diagram has reached 60 components.";
      return;
    }
    const x0 = scroll.scrollLeft / zoom + 40,
      y0 = scroll.scrollTop / zoom + 60;
    let x = point ? point.x - 80 : x0,
      y = point ? point.y - 45 : y0;
    if (!point) {
      const columns = Math.max(
        1,
        Math.floor((scroll.clientWidth / zoom + 30) / 270),
      );
      // Search the visible area first, then the full board if the viewport is packed.
      const fits = (x, y) =>
        x + 160 <= board.width &&
        y + 110 <= board.height &&
        !graph.nodes.some(
          (n) =>
            n.x < x + 180 &&
            n.x + n.w > x - 20 &&
            n.y < y + 130 &&
            n.y + n.h > y - 20,
        );
      for (let i = 0; i < 2 * maxNodes; i++) {
        if (i < maxNodes) {
          x = x0 + (i % columns) * 270;
          y = y0 + Math.floor(i / columns) * 175;
        } else {
          x = 20 + ((i - maxNodes) % 10) * 200;
          y = 20 + Math.floor((i - maxNodes) / 10) * 160;
        }
        if (fits(x, y)) break;
      }
    }
    change(() => {
      const n = place(graph, kind, x, y);
      selection = { group: "nodes", id: n.id };
    });
    svg
      .querySelector('[data-node="' + selection.id + '"]')
      .scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function example() {
    if (graph.nodes.length) return;
    change(() => {
      const path = cases[task.id]?.path;
      const kinds =
        task.kind === "System design"
          ? ["client", "service", "database"]
          : ["client", "class", "class"];
      const vertical = scroll.clientWidth < 530 && scroll.clientHeight > 320;
      const nodes = kinds.map((kind, i) =>
        vertical
          ? place(graph, kind, 100, 55 + 165 * i)
          : place(graph, kind, 80 + 270 * i, 150),
      );
      const labels = path ?? [
        "Client",
        "Controller",
        "Model",
        "Request",
        "Update",
      ];
      nodes.forEach((n, i) => (n.label = labels[i]));
      connect(graph, 1, 2).label = labels[3];
      connect(graph, 2, 3).label = labels[4];
    });
    fit();
  }
  function select(group, id) {
    if (linking && group === "nodes" && selection.group === "nodes") {
      if (id === selection.id) {
        message.textContent = "Choose a different component.";
        return;
      }
      if (graph.edges.length >= maxEdges) {
        message.textContent = "This diagram has reached 120 connections.";
        return;
      }
      change(() => {
        const edge = connect(graph, selection.id, id);
        selection = { group: "edges", id: edge.id };
      });
      return;
    }
    selection = { group, id };
    if (group !== "nodes") linking = false;
    refresh();
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([exportSVG(graph, task.title)], { type: "image/svg+xml" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "recallcode-" + task.id + ".svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const actions = {
    undo: () => history(past, future),
    redo: () => history(future, past),
    connect: () => {
      linking = !linking;
      if (selection.group !== "nodes") selection = {};
      refresh();
    },
    reverse: () =>
      change(() => {
        const e = selected();
        [e.to, e.from] = [e.from, e.to];
      }),
    trash: () => {
      if (selected())
        change(() => {
          removeItem(graph, selection.group, selection.id);
          selection = {};
        });
    },
    plus: () => size(zoom * 1.2),
    minus: () => size(zoom / 1.2),
    actual: () => size(1),
    fit,
    example,
    export: download,
    close: () => dlg.close(),
    save: () => {
      dlg.close();
      save();
    },
  };
  dlg.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.kind) add(b.dataset.kind);
    if (b.dataset.tool) actions[b.dataset.tool]();
    if (b.dataset.color) change(() => (selected().color = b.dataset.color));
  });
  dlg.addEventListener("input", (e) => {
    const field = e.target.dataset.field;
    if (!field) return;
    const target = field === "explanation" ? graph : selected();
    if (!target) return;
    if (typing !== e.target) checkpoint();
    typing = e.target;
    target[field] = e.target.value;
    draw();
    persist();
  });
  dlg.addEventListener("focusout", (e) => {
    if (typing === e.target) typing = null;
  });
  function point(e) {
    const box = svg.getBoundingClientRect();
    return {
      x: (e.clientX - box.left) / zoom,
      y: (e.clientY - box.top) / zoom,
    };
  }
  dlg.addEventListener("dragstart", (e) => {
    const kind = e.target.closest("[data-kind]")?.dataset.kind;
    if (kind) e.dataTransfer.setData("application/x-recallcode-shape", kind);
  });
  svg.addEventListener("dragover", (e) => e.preventDefault());
  svg.addEventListener("drop", (e) => {
    e.preventDefault();
    const kind = e.dataTransfer.getData("application/x-recallcode-shape");
    if (Object.hasOwn(shapes, kind)) add(kind, point(e));
  });
  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const node = e.target.closest("[data-node]"),
      edge = e.target.closest("[data-edge],[data-edge-label]");
    const resize = e.target.hasAttribute("data-resize"),
      wasLinking = linking;
    if (edge) {
      select("edges", Number(edge.dataset.edge ?? edge.dataset.edgeLabel));
      svg.focus({ preventScroll: true });
      return;
    }
    if (node) select("nodes", +node.dataset.node);
    else select(null, null);
    if (wasLinking) return;
    svg.focus({ preventScroll: true });
    if (!node && e.pointerType === "touch") return;
    const item = selected();
    drag = {
      id: e.pointerId,
      resize,
      item,
      start: { ...item },
      x: e.clientX,
      y: e.clientY,
      left: scroll.scrollLeft,
      top: scroll.scrollTop,
      before: snapshot(),
    };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const { item, start } = drag;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!item) {
      scroll.scrollLeft = drag.left - dx;
      scroll.scrollTop = drag.top - dy;
      return;
    }
    if (drag.resize) {
      item.w = clamp(
        start.w + snap(dx / zoom),
        100,
        Math.min(360, board.width - start.x),
      );
      item.h = clamp(
        start.h + snap(dy / zoom),
        60,
        Math.min(220, board.height - start.y),
      );
    } else {
      item.x = clamp(start.x + snap(dx / zoom), 0, board.width - item.w);
      item.y = clamp(start.y + snap(dy / zoom), 0, board.height - item.h);
    }
    draw();
  });
  function finishDrag(e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.before !== snapshot()) {
      checkpoint(drag.before);
      persist();
      draw();
    }
    drag = null;
  }
  svg.addEventListener("lostpointercapture", finishDrag);
  svg.addEventListener("pointerup", finishDrag);
  svg.addEventListener("pointercancel", finishDrag);
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && linking) {
      e.preventDefault();
      linking = false;
      refresh();
      return;
    }
    if (e.target.matches("input,textarea")) return;
    const key = e.key.toLowerCase(),
      mod = e.ctrlKey || e.metaKey;
    const group = e.target.closest("[data-node],[data-edge]");
    if (group && (key === "enter" || key === " ")) {
      e.preventDefault();
      if (group.dataset.node) select("nodes", +group.dataset.node);
      else select("edges", +group.dataset.edge);
      svg.focus({ preventScroll: true });
      return;
    }
    const moves = {
      arrowleft: [-10, 0],
      arrowright: [10, 0],
      arrowup: [0, -10],
      arrowdown: [0, 10],
    };
    if (mod && key === "z") actions[e.shiftKey ? "redo" : "undo"]();
    else if (mod && key === "y") actions.redo();
    else if (key === "delete" || key === "backspace") actions.trash();
    else if (Object.hasOwn(moves, key) && selection.group === "nodes")
      change(() => {
        const n = selected(),
          [x, y] = moves[key];
        n.x = clamp(n.x + x, 0, board.width - n.w);
        n.y = clamp(n.y + y, 0, board.height - n.h);
      });
    else return;
    e.preventDefault();
  });
  dlg.addEventListener(
    "close",
    () => {
      dlg.remove();
      if (form.isConnected) preview(form);
    },
    { once: true },
  );
  refresh();
  dlg.showModal();
  if (graph.nodes.length) fit();
  else size(1, 0, 0);
}
