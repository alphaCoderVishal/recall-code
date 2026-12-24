const screens = new Set([
  "dashboard",
  "catalog",
  "interviews",
  "coach",
  "design",
  "behavior",
  "tracks",
  "review",
  "quiz",
  "progress",
  "library",
  "studio",
  "history",
  "leaderboard",
  "settings",
  "profile",
  "submissions",
]);
export function readRoute(hash) {
  const [path, search] = hash.replace(/^#\/?/, "").split("?");
  const [name, id] = path.split("/");
  const screen = screens.has(name) ? name : "dashboard";
  const params = new URLSearchParams(search);
  return {
    screen,
    id: id || "",
    topic: params.get("topic") ?? "",
    difficulty: params.get("level") ?? "",
    search: params.get("q") ?? "",
    page: Math.max(
      0,
      Math.min(12, Number.parseInt(params.get("page"), 10) - 1 || 0),
    ),
  };
}
export function routeURL(screen, id, filters = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters))
    if (value) params.set(key, value);
  return screen === "dashboard"
    ? ""
    : "#/" +
        screen +
        (id ? "/" + encodeURIComponent(id) : "") +
        (params.size ? "?" + params : "");
}
