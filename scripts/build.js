// Build step: produce a deployable dist/ directory.
// The asset list below IS the build. If a source is missing, the build fails —
// which is exactly what should happen.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const ASSETS = ["src", "data", "public"];

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

for (const asset of ASSETS) {
  cpSync(join(ROOT, asset), join(DIST, asset), { recursive: true });
}

console.log(`Build OK -> dist/ (${ASSETS.join(", ")})`);
