import { trackHero } from "./traffic.js";

export function mountDemo(hero) {
  const box = hero?.querySelector(".demo-body");
  if (!box) return;
  trackHero("shown");
  let hinted = false,
    timer,
    deadline;
  function reset() {
    clearInterval(timer);
    hinted = false;
    box.innerHTML = `<div class="demo-step">01 / 03 · Import</div>
      <h2>One problem you solved last week</h2>
      <div class="sample-file"><b>RC-001</b> Target Pair <span>✓ Solved</span></div>
      <p>Try a 30-second version of a blind round. Your practice history stays unchanged.</p>
      <button class="primary" data-demo="start" data-hero="demo">Import sample &amp; start</button>`;
  }
  function finish(correct) {
    clearInterval(timer);
    const result = correct
      ? hinted
        ? "Assisted · Used hint"
        : "Verified Independent"
      : "Try again";
    box.innerHTML = `<div class="demo-step">03 / 03 · Sample result</div>
      <h2>${result}</h2>
      <p>${correct ? "Correct. " : "The answer is [1, 3]. "}The values at indices 1 and 3 are 7 and 2. Together they make 9.</p>
      <p>${hinted ? "Using a hint marks this attempt as assisted." : "In a real round, pass the checks without hints to earn independent credit."}</p>
      <button data-demo="reset">Replay demo</button>`;
  }
  function tick() {
    if (!box.isConnected) return clearInterval(timer);
    const seconds = Math.ceil((deadline - Date.now()) / 1000);
    if (seconds <= 0) return finish(false);
    box.querySelector("time").textContent =
      "00:" + String(seconds).padStart(2, "0");
  }
  function start() {
    box.innerHTML = `<div class="demo-step">02 / 03 · Blind round <time aria-live="off"></time></div>
      <h2>Find the pair that sums to 9</h2>
      <pre>nums = [4, 7, 6, 2]\ntarget = 9</pre>
      <p>Choose indices whose values total 9. Start counting from 0.</p>
      <div class="sample-options"><button data-demo="wrong">[0, 1]</button><button data-demo="correct">[1, 3]</button><button data-demo="wrong">[2, 3]</button></div>
      <button class="text-link" data-demo="hint">Use a hint</button>`;
    deadline = Date.now() + 30000;
    timer = setInterval(tick, 500);
    tick();
  }
  hero.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const cta =
      button.dataset.hero || (button.closest(".founder-invite") && "signup");
    if (cta) trackHero(cta);
    const action = button.dataset.demo;
    if (!action) return;
    if (action === "start") start();
    else if (action === "reset") reset();
    else if (action === "hint") {
      hinted = true;
      button.replaceWith("Hint: Look for the complement of 7.");
    } else finish(action === "correct" && Date.now() < deadline);
  });
  reset();
}
