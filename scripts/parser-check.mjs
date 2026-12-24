import { starter } from "../src/starters.js";
import { briefFor } from "../src/briefs.js";
import { readCatalog } from "./catalog.mjs";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
const cwd = mkdtempSync(join(tmpdir(), "rc-parser-"));
const run = (cmd, args, input) =>
  execFileSync(cmd, args, { cwd, input, timeout: 60000, stdio: "pipe" });
const catalog = await readCatalog();
const empty = new Set([
  143, 145, 147, 148, 149, 153, 154, 155, 156, 157, 159, 161, 162, 163, 166,
]);
try {
  for (const lang of ["Java", "Python", "C++"]) {
    const programs = new Map(),
      tasks = [];
    for (const q of catalog) {
      const code = starter(q, lang).replace(
        /^(?:#|\/\/) (?:Input \d+|Return):.*$/gm,
        "",
      );
      if (!programs.has(code)) programs.set(code, programs.size);
      const inputs = briefFor(q).examples.map(([input]) => input);
      if (empty.has(q.number))
        inputs.push(["[]", ...inputs[0].split("\n").slice(1)].join("\n"));
      if (q.number === 149) inputs.push("-7", "8 null 2 -1", "1 2");
      for (const input of inputs)
        tasks.push({ id: q.id, n: programs.get(code), input: input + "\n" });
    }
    const sources = [...programs.keys()];
    const write = (file, s) => writeFileSync(join(cwd, file), s);
    if (lang === "C++") {
      write(
        // Keep explicit global parser calls scoped to their starter in this batch.
        "cases.cpp",
        "#include <bits/stdc++.h>\n#include <sys/resource.h>\n" +
          sources
            .map(
              (s, i) =>
                `namespace P${i}{\n${s
                  .replace(/^#include.*$/gm, "")
                  .replaceAll(" = ::", " = P" + i + "::")
                  .replace("int main()", "void parse()")}\n}`,
            )
            .join("\n") +
          "\nint main(int argc,char** argv){switch(atoi(argv[1])){" +
          sources.map((_, i) => `case ${i}: P${i}::parse(); break;`).join("") +
          "}}",
      );
      run("g++", ["-std=c++17", "cases.cpp", "-o", "cases"]);
    } else if (lang === "Java") {
      write(
        "Cases.java",
        "import java.util.*;\n" +
          sources
            .map((s, i) =>
              s
                .replace(/^import .*$/gm, "")
                .replace("class Main {", "class Case" + i + " {"),
            )
            .join("\n") +
          "class Cases {public static void main(String[] args)throws Exception{" +
          tasks
            .map(
              ({ n, input, id }) =>
                `System.err.println("${id}");System.setIn(new java.io.ByteArrayInputStream(Base64.getDecoder().decode("${Buffer.from(input).toString("base64")}")));Case${n}.main(args);`,
            )
            .join("\n") +
          "}}",
      );
      run("javac", ["--release", "17", "Cases.java"]);
      run("java", ["Cases"]);
    } else sources.forEach((s, i) => write(i + ".py", s));
    if (lang !== "Java")
      for (const { id, n, input } of tasks) {
        try {
          if (lang === "Python") run("python3", [n + ".py"], input);
          else run("./cases", [String(n)], input);
        } catch (error) {
          throw Error("Parser failure " + lang + " " + id, { cause: error });
        }
      }
    console.log(
      lang,
      catalog.length,
      "starters",
      tasks.length,
      "parser inputs passed",
    );
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
