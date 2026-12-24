import { catalogById } from "./catalog.js";
import { outcomes } from "./prep.js";
export const key = (user) => "recallcode.loop.v1." + (user ?? "guest");
export function beginDesign(user, record) {
  const state = {
    stage: 1,
    id: record.id,
    outcome: record.outcome,
    seconds: record.seconds,
    design: ["", "", ""],
    story: ["", "", "", ""],
    start: Date.now(),
  };
  try {
    sessionStorage.setItem(key(user), JSON.stringify(state));
    return true;
  } catch {
    return false;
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
  } catch {}
}
