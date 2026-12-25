import { startRound, finishRound, assessment } from "./round.js";
import { readiness } from "./prep.js";
import { count } from "./reliability.js";

export function queueRound(id, minutes, options, fromTrack, now = Date.now()) {
  const r = startRound(id, minutes, now, options);
  if(options?.imported===true)r.imported=true;
  if (fromTrack) r.fromTrack = true;
  r.pendingEditor = true;
  return r;
}
export function editorReady(r, now = Date.now()) {
  if (!r.pendingEditor) return false;
  if (r.mock) {
    count("starts");
    count("startupMs", Math.max(0, now - r.start));
  }
  r.start = now;
  r.end = now + (r.limitSeconds ?? r.minutes * 60) * 1000;
  delete r.pendingEditor;
  return true;
}
export function remainingTime(r, now = Date.now()) {
  if (!r || r.finished != null || r.pendingEditor) return;
  const remaining = Math.ceil((r.end - now) / 1000);
  if (remaining <= 0) {
    finishRound(r, now);
    return 0;
  }
  return remaining;
}
export function roundResult(data, r, value) {
  const result = assessment(r, value);
  const attempts = [...(data.attempts ?? []), result].sort(
    (a, b) => a.at - b.at,
  );
  return {
    updated: { ...data, attempts },
    due: readiness(attempts).latest.get(result.id).due,
    at: result.at,
  };
}
export function returnScreen(data, r) {
  if (r.fromCatalog) return "catalog";
  return r.fromTrack ? "tracks" : r.direct||data.plan ? "dashboard" : "interviews";
}
