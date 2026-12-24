const allowed = new Set(["GET config", "PUT subscription", "DELETE subscription", "POST test"]);
const fail = (status) => Response.json({ error: "Reminder request unavailable." }, { status });
export async function forwardReminder(request, operation, upstream, send = fetch) {
  const { method } = request;
  if (!allowed.has(method + " " + operation)) return fail(404);
  if (!upstream) return fail(503);
  const origin = new URL(request.url).origin;
  if (method !== "GET" && request.headers.get("Origin") !== origin) return fail(403);
  const headers = new Headers({ Origin: origin, "Content-Type": "application/json" });
  if (method !== "GET") {
    const token = request.headers.get("Authorization");
    if (!/^Bearer [a-f0-9]{64}$/.test(token || "")) return fail(401);
    headers.set("Authorization", token);
  }
  try {
    if (method === "PUT" && Number(request.headers.get("Content-Length")) > 8192) return fail(413);
    const response = await send(upstream + "/" + operation, {
      method, headers, redirect: "manual", signal: AbortSignal.timeout(15000),
      body: method === "PUT" ? request.body : undefined,
    });
    if ((response.status >= 300 && response.status < 400) ||
        !response.headers.get("Content-Type")?.includes("application/json")) return fail(502);
    return Response.json(await response.json(), {
      status: response.status, headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return fail(502);
  }
}
