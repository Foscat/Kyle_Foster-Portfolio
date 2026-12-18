/**
 * @file check-generated-docs.mjs
 * @description Fail validation when regenerated reference documentation differs from the committed tree.
 * @module scripts/docs/check-generated-docs
 */

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const changes = execFileSync(
  "git",
  ["status", "--porcelain", "--untracked-files=all", "--", "docs"],
  { cwd: root, encoding: "utf8" }
).trim();

if (changes) {
  console.error(
    "Generated documentation differs from the committed reference. Regenerate and commit the affected files."
  );
  console.error(changes);
  process.exitCode = 1;
} else {
  console.log("Generated documentation matches the committed reference.");
}
