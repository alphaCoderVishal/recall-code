import { basicSetup } from "codemirror";
import { EditorView, placeholder } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { java } from "@codemirror/lang-java";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
export function mount(parent, r, change) {
  const language = { Java: java, Python: python, "C++": cpp }[r.language];
  return new EditorView({
    parent,
    doc: r.draft,
    extensions: [
      basicSetup,
      language(),
      oneDark,
      EditorView.lineWrapping,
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
}
