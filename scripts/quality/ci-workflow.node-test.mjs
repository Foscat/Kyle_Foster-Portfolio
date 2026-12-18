/**
 * @file ci-workflow.node-test.mjs
 * @description Protect the primary-branch, immutable action, documentation-publishing, and production-test contracts.
 * @module scripts/quality/ci-workflow.node-test
 */

import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const workflows = new URL("../../.github/workflows/", import.meta.url);
const { scripts } = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8")
);

test("CI runs for pushes and pull requests targeting the repository's master branch", () => {
  const workflow = readFileSync(new URL("ci.yml", workflows), "utf8");
  assert.match(workflow, /push:\s*\n\s*branches:\s*\[master\]/u);
  assert.match(workflow, /pull_request:\s*\n\s*branches:\s*\[master\]/u);
});

test("one workflow publishes generated documentation to GitHub Pages", () => {
  const publishers = readdirSync(workflows)
    .filter((file) => file.endsWith(".yml"))
    .filter((file) =>
      /uses:\s*actions\/deploy-pages@/u.test(readFileSync(new URL(file, workflows), "utf8"))
    );
  assert.deepEqual(publishers, ["pages.yml"]);
});

test("external workflow actions are pinned to immutable commit SHAs", () => {
  const externalReferences = readdirSync(workflows)
    .filter((file) => file.endsWith(".yml"))
    .flatMap((file) => {
      const workflow = readFileSync(new URL(file, workflows), "utf8");
      return Array.from(workflow.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/gmu), ([, reference]) => ({
        file,
        reference,
      }));
    })
    .filter(({ reference }) => !reference.startsWith("./"));

  assert.ok(externalReferences.length > 0);
  for (const { file, reference } of externalReferences) {
    assert.match(reference, /@[0-9a-f]{40}$/u, `${file} must pin ${reference} to a full commit SHA`);
  }
});

test("the local CI gate keeps source unchanged and checks the built production routes", () => {
  assert.doesNotMatch(scripts["ci:gate"], /lint:cleanup|quality:fix|diagrams:format/u);
  assert.match(
    scripts["ci:gate"],
    /\btest-functions\b.*\bbuild\b.*\bquality:bundle-budgets\b.*\btest-ui:route-budgets\b/u
  );
  assert.match(scripts["test-ui"], /--grep-invert @route-budget/u);
  assert.match(scripts.test, /npm run build\s*&&\s*npm run test-ui:route-budgets/u);
});

test("documentation drift checks both changed and newly generated files after regeneration", () => {
  assert.equal(
    scripts["docs:diff"],
    "npm run docs:build && node scripts/docs/check-generated-docs.mjs"
  );
  const checker = readFileSync(
    new URL("../docs/check-generated-docs.mjs", import.meta.url),
    "utf8"
  );
  assert.match(checker, /"status",\s*"--porcelain",\s*"--untracked-files=all",\s*"--",\s*"docs"/u);
});
