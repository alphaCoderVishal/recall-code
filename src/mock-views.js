import {
  codeQuestion,
  communication,
  excerpts,
  discussionText,
} from "./mock-coach.js";

const checks = {
  unchecked:
    "No test result for this draft. Run both examples before rating yourself.",
  unavailable: "The runner did not complete. Retry before drawing conclusions.",
  custom:
    "Only custom tests were checked. Restore the examples or submit for a comparable result.",
  examples: "Both examples passed. Submit to test two hidden cases.",
  accepted:
    "Both examples and two hidden cases passed. Try another boundary input.",
  incorrect:
    "An example failed. Trace the first difference between expected and actual output.",
  hidden:
    "Both examples passed, but a hidden check failed. Try the smallest and largest valid inputs.",
  error:
    "Execution failed. Address the first compiler or runtime diagnostic and rerun.",
};

function matchingEvidence(text, r, esc) {
  const matches = excerpts(text);
  const items = Object.entries(matches)
    .filter(([, value]) => value)
    .map(([key, value]) => `<li>${key} · <mark>${esc(value)}</mark></li>`)
    .join("");
  const focus = codeQuestion(r);
  return `${items ? `<strong>Matched phrases</strong><ul>${items}</ul>` : ""}
  ${matches.time || matches.space ? `<p>What operation accounts for that bound? ${focus?.line ? `Consider line ${focus.line} · <code>${esc(focus.excerpt)}</code>.` : ""} How often does it run and what stays in memory?</p>` : ""}
  <p class="small muted">These cues are advisory. A matching phrase cannot verify an argument or a complexity bound.</p>`;
}

function comparison(r, esc) {
  return `<div class="mock-evidence">${matchingEvidence(discussionText(r), r, esc)}
    <label>Explain an alternative approach
    <textarea id="alternative" maxlength="1800" placeholder="If your bounds differ from the reference, identify the operation, assumption or trade-off that explains why.">${esc(r.alternative ?? "")}</textarea></label>
    <small>For reflection in this tab. This stays out of your score and is cleared when you close the round.</small></div>`;
}

function reasoning(m) {
  if (!m.reason)
    return "Explain why each step preserves the information needed for the answer.";
  if (!m.example) return "You gave a reason. Add a concrete boundary input.";
  if (!m.trace)
    return "You mentioned an example. Trace the state changes and predict its output.";
  return "Detected a justification and a concrete example. Check that the trace supports your argument.";
}
function cost(m) {
  if (m.time && m.space)
    return "Both bounds were mentioned. Justify the dominant operation and peak storage.";
  if (m.time)
    return "Time was addressed. Add auxiliary space, including the call stack.";
  if (m.space)
    return "Space was addressed. Count operations to explain worst-case time.";
  return "Define the input size, then state time and auxiliary space separately.";
}

export function codeDiscussion(r, esc) {
  if (!r.codeReview)
    return r.finished != null
      ? ""
      : '<button data-action="review-code">Discuss my code</button><p class="small muted">Get a local follow-up here or submit to see one automatically.</p>';
  const q = codeQuestion(r);
  if (!q) return "";
  const signals = communication(r.codeAnswer || "");
  return `<div class="code-prompt"><h3>Code follow-up</h3>
 ${q.line ? `<small>Line ${q.line}</small><pre class="code">${esc(q.excerpt)}</pre>` : ""}<p>${esc(q.question)}</p>
 ${
   r.finished != null
     ? r.codeDiscussed
       ? `<p class="prose">${esc(r.codeAnswer)}</p>`
       : "<p>No explanation submitted.</p>"
     : `<label>Explain this code<textarea id="code-answer" maxlength="1800">${esc(r.codeAnswer || "")}</textarea></label>
 <button data-action="discuss">Check explanation</button><p class="muted small">Editing your code or language resets this follow-up.</p>`
 }
 <div role="status" id="code-feedback">${r.codeDiscussed ? `<p>${reasoning(signals)} ${cost(signals)}</p>${r.finished == null ? matchingEvidence(r.codeAnswer, r, esc) : ""}` : ""}</div></div>`;
}

export function renderReport(m, q, esc, round) {
  const full = !!round;
  const activity = m.replies || m.discussion;
  const next = !["examples", "accepted"].includes(m.verdict)
    ? "Test the current program and explain the result."
    : m.hints
      ? "Retry without hints and reconstruct the approach from memory."
      : !activity || !m.reason
        ? "Explain why the algorithm works before writing code."
        : !m.time || !m.space
          ? "Derive both bounds from the code, including any temporary data."
          : !m.trace
            ? "Walk through one boundary case out loud."
            : "Compare your solution with an alternative and defend the trade-off.";
  return `<section class="mock-report${full ? " sheet" : ""}">
 ${full ? "<h2>Mock interview report</h2>" : ""}
 <div class="report-columns">
 <div><h3>Correctness</h3><strong>${m.hints ? m.hints + "/3 hints used" : "No hints used"}</strong>
 <p>${checks[m.verdict]}</p>${full ? `<p class="small"><strong>Watch for</strong> · ${esc(q.pitfall)}</p>` : ""}</div>
 <div><h3>Communication</h3><strong>${m.replies}/3 replies · ${m.discussion ? "Code discussed" : "No code reply"}</strong>
 <p>${activity ? reasoning(m) : "No written explanation submitted. Talk through the key decision and a small example."}</p>
 ${m.focus !== "none" && m.focus !== "general" ? `<p class="small">Code focus · ${esc(m.focus)}</p>` : ""}</div>
 <div><h3>Complexity</h3><strong>${Number(m.time) + Number(m.space)}/2 bounds detected</strong><p>${cost(m)}</p>
 ${full ? `<p class="small"><strong>Reference approach</strong><br>Time · ${esc(q.timeComplexity)}<br>Space · ${esc(q.spaceComplexity)}</p>` : ""}</div>
 </div>${round ? comparison(round, esc) : ""}<p class="practice-next"><strong>Next practice</strong> · ${next}</p>
 <p class="small muted">Local text matching can miss details. It checks coverage only. Test cases cannot prove correctness.${full ? " Saving keeps the indicators, excluding the transcript and draft." : ""}</p></section>`;
}
