import { forecast } from "../src/insights.js";
import { catalogById } from "../src/catalog.js";
import { independentSolve } from "../src/evidence.js";
// Evaluate a fixed target on each unseen problem. Only use strictly earlier rows.
export function backtest(data) {
  const rows = [...(data.attempts ?? [])].sort((a, b) => a.at - b.at),
    seen = new Set(),
    groups = new Map();
  for (const a of rows) {
    if (seen.has(a.id)) continue;
    seen.add(a.id);
    if (!forecast({ ...data, attempts: [a] }, a.at).n) continue;
    const difficulty = catalogById.get(a.id).difficulty;
    const earlier = rows.filter(
      (r) => r.at < a.at && catalogById.get(r.id)?.difficulty === difficulty,
    );
    const f = forecast({ ...data, attempts: earlier }, a.at);
    if (f.n < 5) continue;
    const key = f.label + " / " + difficulty;
    const g = groups.get(key) ?? { n: 0, first: 0, recent: 0 };
    g.n++;
    for (const [name, n] of [
      ["first", f.solved],
      ["recent", f.latest],
    ])
      g[name] += (n / f.n - Number(independentSolve(a))) ** 2;
    groups.set(key, g);
  }
  return [...groups].map(([target, g]) => ({
    target,
    n: g.n,
    firstBrier: g.first / g.n,
    recentBrier: g.recent / g.n,
  }));
}
