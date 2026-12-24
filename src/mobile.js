let promptEvent;
const installed = () => navigator.standalone || matchMedia("(display-mode: standalone)").matches;

export function installPanel() {
  return `<details id="install-help"><summary>Install RecallCode</summary>
    <p data-installed ${installed() ? "" : "hidden"}>Running as an installed app.</p>
    <button type="button" id="install-now" ${promptEvent ? "" : "hidden"}>Install RecallCode</button>
    <p>On iPhone or iPad, open this page in Safari, tap Share, then Add to Home Screen. On Android, open the browser menu and choose Install app or Add to Home screen.</p>
    <p>Open the app once online. You can revisit saved cards and quick quizzes offline. Sync, code execution and notifications need a connection.</p>
  </details><hr>`;
}

export function setupMobile() {
  if ("serviceWorker" in navigator)
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    promptEvent = event;
    const button = document.querySelector("#install-now");
    if (button) button.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    promptEvent = null;
    document.querySelector("#install-now")?.setAttribute("hidden", "");
    document.querySelector("[data-installed]")?.removeAttribute("hidden");
    document.querySelector('[data-action="install-help"]')?.setAttribute("hidden", "");
  });
  document.addEventListener("click", async (event) => {
    if (event.target.id !== "install-now" || !promptEvent) return;
    const request = promptEvent;
    promptEvent = null;
    event.target.hidden = true;
    try {
      await request.prompt();
    } catch {
      // Manual instructions remain available if the prompt expires.
    }
  });
}
