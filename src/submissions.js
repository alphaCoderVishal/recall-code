import { prepare } from "./catalog-data.js";
// IndexedDB serializes writes from other tabs and keeps code outside cloud snapshots.
const limit = 100;
export function submissions(account, update) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("recallcode.submissions", 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore("accounts");
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("accounts", update ? "readwrite" : "readonly");
      const store = tx.objectStore("accounts"),
        key = account ? "user:" + account : "guest";
      const read = store.get(key);
      let list;
      read.onsuccess = () => {
        list = read.result ?? [];
        if (update) {
          list = update(list).slice(0, limit);
          store.put(list, key);
        }
      };
      tx.oncomplete = () => {
        db.close();
        resolve(list);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
export async function showSubmissions(host, account, question, esc, catalog) {
  try {
    const list = (await submissions(account)).filter(
      (a) => catalog.has(a.id) && (!question || a.id === question),
    );
    if (!host.isConnected) return;
    host.innerHTML =
      list
        .map(
          (a) =>
            `<details class="submission"><summary><strong>${esc(a.state)}</strong> · ${esc(a.language)} · ${esc(catalog.get(a.id).title)}<br><small>${esc(new Date(a.at).toLocaleString())} · ${a.hint ? "Assisted" : "No hint"}</small></summary><p>${esc(a.summary)}</p><pre class="code"><code>${esc(a.code)}</code></pre><div class="actions"><button data-coach>Review submission</button><button data-action="copy-submission">Copy code</button><button data-action="delete-submission" data-value="${esc(a.key)}">Delete submission</button></div><div class="review-host"></div></details>`,
        )
        .join("") ||
      "<p>No submissions yet. Use Submit solution during a coding round.</p>";
    host.querySelectorAll("[data-coach]").forEach((button, i) => {
      button.onclick = async () => {
        const target = button.closest("details").querySelector(".review-host");
        if (target.childElementCount) return;
        const record = list[i];
        button.disabled = true;
        try {
          const [{ offerReview }] = await Promise.all([
            import("./submission-coach.js"),
            prepare([record.id]),
          ]);
          if (target.isConnected)
            offerReview(target, catalog.get(record.id), record);
        } catch {
          target.textContent =
            "Could not load the review. Try again when online.";
        } finally {
          button.disabled = false;
        }
      };
    });
  } catch {
    if (host.isConnected)
      host.textContent =
        "History unavailable. Allow site storage to save submissions.";
  }
}
export const submissionPanel = (inRound = false) =>
  `<section class="sheet submission-panel"><h2>Submission history</h2><p class="small muted">${inRound ? "Previous solutions for this question. " : ""}Your last 100 submissions stay in this browser for this profile. Clearing site data deletes them.</p><div id="submissions">Loading history…</div></section>`;
