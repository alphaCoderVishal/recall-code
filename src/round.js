import { count } from "./reliability.js";
import {
  creditFor,
  verdictFor,
  orderedGroups,
  suiteVersion,
} from "./evidence.js";
import { results, summary } from "./mock-coach.js";
import { restoreTools } from "./runner.js";
import { currentId } from "./migration.js";
import { catalogById } from "./catalog.js";
import { validAttempt } from "./prep.js";
const key = (account) => `recallcode.round.${account ?? "guest"}`;
export function startRound(
  id,
  minutes,
  now = Date.now(),
  { mode = "practice", recommended = false, limitSeconds = minutes * 60 } = {},
) {
  if (
    !catalogById.has(id) ||
    !Number.isInteger(minutes) ||
    minutes < 1 ||
    minutes > 120 ||
    !Number.isInteger(limitSeconds) ||
    Math.ceil(limitSeconds / 60) !== minutes ||
    !["practice", "mock"].includes(mode)
  )
    throw new Error("Invalid interview");
  return restoreTools(
    {
      id,
      minutes,
      ...(recommended === true ? { recommended: true } : {}),
      start: now,
      end: now + limitSeconds * 1000,
      ...(limitSeconds === minutes * 60 ? {} : { limitSeconds }),
      hint: false,
      draft: "",
    },
    { mock: mode === "mock" },
  );
}
export function finishRound(r, now = Date.now()) {
  if (r.finished != null) return;
  r.timeout = now >= r.end;
  r.finished = Math.min(r.end, Math.max(r.start, now));
  r.seconds = Math.ceil((r.finished - r.start) / 1000);
}
export function assessment(r, outcome) {
  const a = {
    id: r.id,
    minutes: r.minutes,
    ...(r.limitSeconds ? { limitSeconds: r.limitSeconds } : {}),
    seconds: r.seconds,
    at: r.finished,
    hint: r.hint,
    outcome,
  };
  if (r.recommended) a.recommended = true;
  if (orderedGroups(r.id)) a.gradingVersion = suiteVersion;
  if (r.mock) a.mockReport = summary(r);
  else if (r.evidence) a.verdict = verdictFor(r);
  if (
    !validAttempt(a) ||
    r.timeout !== (outcome === "timeout") ||
    (["accepted", "verified"].includes(outcome) && creditFor(r) !== outcome) ||
    (outcome === "solo" &&
      (!r.draft.trim() ||
        ["hidden", "incorrect", "error"].includes(verdictFor(r))))
  )
    throw new Error("Invalid assessment");
  return a;
}
export function saveRound(account, r) {
  try {
    if (r) sessionStorage.setItem(key(account), JSON.stringify(r));
    else sessionStorage.removeItem(key(account));
    return true;
  } catch {
    count("save");
    return false;
  }
}
export function loadRound(account) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key(account)));
    if (!saved) return null;
    if (
      !Number.isSafeInteger(saved.start) ||
      saved.start < 1 ||
      typeof saved.draft !== "string" ||
      saved.draft.length > 50000 ||
      typeof saved.hint !== "boolean"
    )
      throw Error("Invalid saved round");
    const r = startRound(currentId(saved.id), saved.minutes, saved.start, {
      recommended: saved.recommended,
      limitSeconds: saved.limitSeconds,
    });
    restoreTools(r, saved);
    if (saved.simulation && r.mock) r.simulation = saved.simulation;
    if(saved.direct===true)r.direct=true;
    if(saved.imported===true)r.imported=true;
    if (saved.fromCatalog === true) r.fromCatalog = true;
    if (saved.fromTrack === true) r.fromTrack = true;
    r.draft = saved.draft;
    r.hint = saved.hint;
    if (r.hint)
      r.hintCount = [1, 2, 3].includes(saved.hintCount) ? saved.hintCount : 1;
    if (saved.evidence !== undefined) r.evidence = saved.evidence;
    else if (results.includes(saved.verdict)) r.verdict = saved.verdict;
    if (r.mock && saved.codeReview === true && r.draft.trim()) {
      r.codeReview = true;
      r.codeAnswer =
        typeof saved.codeAnswer === "string"
          ? saved.codeAnswer.slice(0, 1800)
          : "";
      r.codeDiscussed = saved.codeDiscussed === true && !!r.codeAnswer.trim();
    }
    if (Number.isSafeInteger(saved.finished)) finishRound(r, saved.finished);
    else if (saved.pendingEditor === true) r.pendingEditor = true;
    else if (Date.now() >= r.end) finishRound(r);
    if (r.mock && r.finished != null && typeof saved.alternative === "string")
      r.alternative = saved.alternative.slice(0, 1800);
    return r;
  } catch {
    count("restore");
    return null;
  }
}
