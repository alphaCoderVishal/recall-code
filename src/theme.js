// Run before stylesheets so the first paint matches the saved preference.
(() => {
  const key = "recallcode.appearance";
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const bar = document.querySelector('meta[name="theme-color"]');

  function apply(choice) {
    const preference = ["light", "dark"].includes(choice) ? choice : "system";
    const dark =
      preference === "system" ? system.matches : preference === "dark";
    const theme = dark ? "dark" : "light";
    const changed = root.dataset.theme !== theme;
    root.dataset.appearance = preference;
    root.dataset.theme = theme;
    bar.content = dark ? "#101c1f" : "#08765a";
    document
      .querySelector(".theme-toggle")
      ?.setAttribute("aria-pressed", String(dark));
    const select = document.getElementById("appearance");
    if (select) select.value = preference;
    if (changed) window.dispatchEvent(new Event("recallcode-theme"));
  }
  function choose(choice) {
    apply(choice);
    try {
      if (choice === "system") localStorage.removeItem(key);
      else localStorage.setItem(key, choice);
    } catch {
      // Keep the tab usable when storage is blocked.
    }
  }
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {}
  apply(saved);
  system.addEventListener("change", () => {
    if (root.dataset.appearance === "system") apply("system");
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest(".theme-toggle"))
      choose(root.dataset.theme === "dark" ? "light" : "dark");
  });
  document.addEventListener("change", (event) => {
    if (event.target.id === "appearance") choose(event.target.value);
  });
})();
