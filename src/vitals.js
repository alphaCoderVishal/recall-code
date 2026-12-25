import { count } from "./reliability.js";
export function monitor() {
  for (const name of ["error", "unhandledrejection"])
    window.addEventListener(name, () => count("exceptions"));
  let lcp = 0,
    cls = 0,
    start = 0,
    last = 0,
    windowScore = 0,
    flushed = false;
  const interactions = new Map();
  for (const type of ["largest-contentful-paint", "layout-shift", "event"]) {
    try {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint") lcp = e.startTime;
          if (type === "layout-shift" && !e.hadRecentInput) {
            if (e.startTime - last > 1000 || e.startTime - start > 5000) {
              start = e.startTime;
              windowScore = 0;
            }
            last = e.startTime;
            windowScore += e.value;
            cls = Math.max(cls, windowScore);
          }
          if (e.interactionId)
            interactions.set(
              e.interactionId,
              Math.max(interactions.get(e.interactionId) || 0, e.duration),
            );
        }
      }).observe({ type, buffered: true, durationThreshold: 16 });
    } catch {}
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !flushed) {
      flushed = true;
      if (lcp) {
        count("paints");
        count("paintMs", Math.round(lcp));
        count("shift", Math.round(cls * 1000));
      }
      if (interactions.size) {
        count("interactions");
        count(
          "inputMs",
          [...interactions.values()].sort((a, b) => b - a)[
            Math.floor(interactions.size / 50)
          ],
        );
      }
    }
  });
}
