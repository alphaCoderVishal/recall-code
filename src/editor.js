import { basicSetup } from "codemirror";
import { EditorView, placeholder, keymap } from "@codemirror/view";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { java } from "@codemirror/lang-java";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
export function mount(parent, r, change) {
  const language = { Java: java, Python: python, "C++": cpp }[r.language];
  const theme = new Compartment(),
    wrap = new Compartment();
  const palette = () =>
    document.documentElement.dataset.theme === "dark" ? oneDark : [];
  const view = new EditorView({
    parent,
    doc: r.draft,
    extensions: [
      basicSetup,
      language(),
      theme.of(palette()),
      wrap.of(EditorView.lineWrapping),
      Prec.highest(
        keymap.of(
          ["run", "submit-code"].map((name, i) => ({
            key: i ? "Mod-Shift-Enter" : "Mod-Enter",
            run: () => {
              parent
                .closest(".workbench")
                .querySelector('[data-action="' + name + '"]')
                .click();
              return true;
            },
          })),
        ),
      ),
      placeholder("Write code here or insert a starter below…"),
      EditorView.contentAttributes.of({
        "aria-label": "Coding scratchpad",
        spellcheck: "false",
      }),
      EditorState.changeFilter.of(
        (tr) => tr.newDoc.length <= 50000 && Date.now() < r.end,
      ),
      EditorView.updateListener.of((update) => {
        if (update.docChanged) change(update.state.doc.toString());
      }),
    ],
  });
  const update = () => view.dispatch({ effects: theme.reconfigure(palette()) });
  window.addEventListener("recallcode-theme", update);
  return {
    wrap(enabled) {
      view.dispatch({
        effects: wrap.reconfigure(enabled ? EditorView.lineWrapping : []),
      });
    },
    destroy() {
      window.removeEventListener("recallcode-theme", update);
      view.destroy();
    },
  };
}
