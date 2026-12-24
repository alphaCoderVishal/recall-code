import { count } from "./reliability.js";
import { catalogById } from "./catalog.js";
import { outcomes } from "./prep.js";
export const key = (user) => "recallcode.loop.v1." + (user ?? "guest");
const pending = new Map();
export function handoff(user) {
  return pending.get(user);
}
export function beginDesign(user, record, selection) {
  const state = {
    stage: 1,
    selection,
    id: record.id,
    outcome: record.outcome,
    seconds: record.seconds,
    design: ["", "", ""],
    story: ["", "", "", ""],
    start: Date.now(),
  };
  if (!saveSimulation(user, state)) {
    pending.set(user, state);
    return false;
  }
  pending.delete(user);
  return true;
}

export function saveSimulation(user, state) {
  try {
    sessionStorage.setItem(key(user), JSON.stringify(state));
    return true;
  } catch {
    count("simulationSave");
    return false;
  }
}

export function advanceSimulation(user, state, now = Date.now()) {
  if (![1, 2].includes(state.stage)) return false;
  const field = state.stage === 1 ? "design" : "story";
  if (state[field].some((v) => !v.trim())) return false;
  const next = {
    ...state,
    stage: state.stage + 1,
    start: now,
    [field + "Ms"]: Math.max(0, now - state.start),
  };
  if (!saveSimulation(user, next)) return false;
  if (next.stage === 3) count("simulationComplete");
  return true;
}
export function restoreSimulation(user) {
  try {
    const raw = sessionStorage.getItem(key(user));
    if (!raw || raw === "null") return null;
    const state = readSimulation(raw);
    if (!state) count("simulationRestore");
    return state;
  } catch {
    count("simulationRestore");
    return null;
  }
}

export function readSimulation(raw) {
  try {
    const state = JSON.parse(raw);
    const valid = (values, length) =>
      Array.isArray(values) &&
      values.length === length &&
      values.every((v) => typeof v === "string" && v.length <= 4000);
    if (
      !state ||
      ![1, 2, 3].includes(state.stage) ||
      !catalogById.has(state.id) ||
      !Object.hasOwn(outcomes, state.outcome) ||
      !valid(state.design, 3) ||
      !valid(state.story, 4) ||
      !Number.isSafeInteger(state.start) ||
      !Number.isSafeInteger(state.seconds)
    )
      return null;
    return state;
  } catch {
    return null;
  }
}
export function clearSimulation(user) {
  try {
    sessionStorage.removeItem(key(user));
    pending.delete(user);
    return true;
  } catch {
    count("simulationSave");
    return false;
  }
}
