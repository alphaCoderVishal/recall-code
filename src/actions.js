export function bindActions(app, action, setMenu, notify) {
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (!b) return;
    e.preventDefault();
    if (b.dataset.action === "copy-submission") {
      const program = b
        .closest(".submission")
        .querySelector("code").textContent;
      void navigator.clipboard
        .writeText(program)
        .then(() => notify("Code copied."))
        .catch(() => notify("Select the code to copy it."));
      return;
    }
    if (b.closest("#site-nav")) setMenu(false);
    action(b.dataset.action, b.dataset.value, b.dataset.id, {
      imported: b.dataset.imported === "yes",
      recommended: b.dataset.recommended === "yes",
      mode: b.dataset.mode,
      limitSeconds: b.dataset.seconds ? Number(b.dataset.seconds) : undefined,
    }).catch(() =>
      notify(
        "That action could not be completed. Your saved data is unchanged.",
      ),
    );
  });
}
