// Lightweight house-rules linter.
// Checks every JavaScript file in the project:
//   1. syntax (via `node --check`)
//   2. no leftover debug statements anywhere
//   3. no stray console.log() in src/ (src/server.js is exempt: it logs its startup)
//
// Replace with ESLint/PyLint/etc. if your team prefers — the pipeline only cares
// that a real lint step runs and can fail.
import { readdirSync, statSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCAN_DIRS = ["src", "scripts", "tests"];
const CONSOLE_LOG_EXEMPT = ["src/server.js"];
// The linter's own rule strings are not code — skip content checks for it.
const CONTENT_CHECK_EXEMPT = ["scripts/lint.js"];

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(join(ROOT, dir))) {
    const full = join(ROOT, dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules" || entry === ".git") continue;
      out.push(...walk(join(dir, entry)));
    } else if (full.endsWith(".js")) {
      out.push(join(dir, entry).replaceAll("\\", "/"));
    }
  }
  return out;
}

const problems = [];
const files = SCAN_DIRS.flatMap(walk);

for (const rel of files) {
  const abs = join(ROOT, rel);

  const check = spawnSync(process.execPath, ["--check", abs], { encoding: "utf8" });
  if (check.status !== 0) {
    const firstLine = (check.stderr || "unknown error").split("\n")[0];
    problems.push(`${rel}: syntax error -> ${firstLine}`);
    continue;
  }

  if (CONTENT_CHECK_EXEMPT.includes(rel)) continue;

  const source = readFileSync(abs, "utf8");

  if (/\bdebugger\s*;/.test(source)) {
    problems.push(`${rel}: contains a leftover debug statement`);
  }

  const inSrc = rel.startsWith("src/");
  if (inSrc && !CONSOLE_LOG_EXEMPT.includes(rel) && /console\.log\(/.test(source)) {
    problems.push(`${rel}: console.log() not allowed outside ${CONSOLE_LOG_EXEMPT.join(", ")}`);
  }
}

if (problems.length > 0) {
  console.error(`Lint failed (${problems.length} problem(s)):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exitCode = 1;
} else {
  console.log(`Lint OK — ${files.length} file(s) checked.`);
}
