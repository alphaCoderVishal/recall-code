import { renderBrief, renderPattern } from "../src/briefs.js";

export function problemPage(q, esc) {
  const steps = q.solution.split(/(?<=[.!?])\s+/);
  return `<nav class="problem-nav" aria-label="Problem sections"><a href="#problem">Problem</a><a href="#example">Examples</a><a href="#solution">Solution</a></nav>
<section id="problem">${renderBrief(q, esc, true, true).replace("<h3>Example 1</h3>", '<h3 id="example">Example 1</h3>')}</section>
<p><a class="solve-link" href="/#/practice/${q.id}">Practice this problem →</a></p>
<h2 id="solution">Solution</h2>${renderPattern(q, esc)}
<h3>Approach</h3><ol>${steps.map((line) => "<li>" + esc(line) + "</li>").join("")}</ol>
<p><strong>Time</strong> ${esc(q.timeComplexity)} · <strong>Space</strong> ${esc(q.spaceComplexity)}</p>
<details><summary>Reference Java solution</summary><p>This is the core implementation. For the timed editor, add a Main class that reads the input and prints the result.</p><pre><code>${esc(q.code)}</code></pre></details>
<h3>Common mistake</h3><p>${esc(q.pitfall)}</p>`;
}
