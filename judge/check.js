import cases from "./cases.json" with { type: "json" };
import { compilerFor, languages } from "../src/compilers.js";
import { matchesOutput } from "../src/grading.js";

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const maxBytes = 260000;
export async function judge(request, send = fetch) {
  const origin = new URL(request.url).origin;
  if (
    request.method !== "POST" ||
    request.headers.get("origin") !== origin ||
    !request.headers.get("content-type")?.startsWith("application/json")
  )
    return reply({ error: "Invalid request" }, 403);
  if (!request.body || Number(request.headers.get("content-length")) > maxBytes)
    return reply({ error: "Invalid size" }, 413);
  let submission;
  try {
    const reader = request.body.getReader(),
      decoder = new TextDecoder();
    let raw = "",
      size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) return reply({ error: "Invalid size" }, 413);
      raw += decoder.decode(value, { stream: true });
    }
    submission = JSON.parse(raw + decoder.decode());
  } catch {
    return reply({ error: "Invalid request" }, 400);
  }
  const { id, language, code } = submission ?? {};
  if (
    typeof id !== "string" ||
    !Object.hasOwn(cases, id) ||
    !languages.includes(language) ||
    typeof code !== "string" ||
    code.length > 50000 ||
    !code.trim()
  )
    return reply({ error: "Invalid submission" }, 400);
  const signal = AbortSignal.timeout(45000);
  async function api(path, body) {
    const response = await send("https://wandbox.org/api/" + path, {
      signal,
      // Workers supports manual redirects. Reject 3xx below without forwarding code.
      redirect: "manual",
      ...(body
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : {}),
    });
    if (!response.ok) throw Error("Runner unavailable");
    return response.json();
  }
  try {
    const compiler = compilerFor(await api("list.json"), language);
    const total = cases[id].length;
    let passed = 0;
    for (const [input, expected] of cases[id]) {
      const result = await api("compile.json", {
        code,
        compiler,
        stdin: input,
        save: false,
      });
      if (result.status == null && !result.signal && !result.compiler_error)
        throw Error("Missing result");
      if (
        String(result.status) !== "0" ||
        result.signal ||
        result.compiler_error
      )
        return reply({ passed, total, state: "Execution error" });
      if (
        !matchesOutput(id, input, String(result.program_output ?? ""), expected)
      )
        return reply({ passed, total, state: "Wrong answer" });
      passed++;
    }
    return reply({ passed, total, state: "Accepted" });
  } catch {
    return reply({ error: "Judge unavailable. Retry later." }, 503);
  }
}
