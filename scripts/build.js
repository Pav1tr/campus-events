// LANE: broken-build — this file references a missing asset and must FAIL the
// build stage of the pipeline (cpSync throws ENOENT for "publics").
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const ASSETS = ["src", "data", "publics"]; // <-- typo: "publics" does not exist

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

for (const asset of ASSETS) {
  cpSync(join(ROOT, asset), join(DIST, asset), { recursive: true });
}

console.log(`Build OK -> dist/ (${ASSETS.join(", ")})`);
