export const utcDay = () => Math.floor(Date.now() / 86400000);
export function mergeScores(a, b, today = utcDay()) {
  const result = {};
  for (let day = today - 365; day <= today; day++) {
    const v = Math.max(a?.[day] ?? -1, b?.[day] ?? -1);
    if (Number.isInteger(v) && v >= 0 && v <= 5) result[day] = v;
  }
  return result;
}
export function scoreStore(storage) {
  const key = (id) => "rc.daily." + (id || "guest") + ".v1";
  function read(id) {
    try {
      return mergeScores({}, JSON.parse(storage.getItem(key(id))));
    } catch {
      return {};
    }
  }
  function save(id, values) {
    const next = mergeScores(read(id), values);
    storage.setItem(key(id), JSON.stringify(next));
    return next;
  }
  async function sync(client, id, legacy, guest = false) {
    const {
      data: { session },
    } = await client.auth.getSession();
    if (!id || session?.user.id !== id) throw Error("Session changed");
    const snapshot = guest ? storage.getItem(key()) : null;
    const pending = mergeScores(
      mergeScores(legacy, read(id)),
      guest ? read() : {},
    );
    const { data, error } = await client.rpc("sync_daily", {
      p_scores: pending,
      p_account: id,
    });
    if (error) throw error;
    if ((await client.auth.getSession()).data.session?.user.id !== id)
      throw Error("Session changed");
    const result = save(id, data);
    if (snapshot && snapshot === storage.getItem(key()))
      storage.removeItem(key());
    return result;
  }
  return { read, save, sync };
}
