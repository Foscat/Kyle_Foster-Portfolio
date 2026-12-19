/**
 * @file ci-workflow.node-test.mjs
 * @description Protect the primary-branch, immutable action, documentation-publishing, and production-test contracts.
 * @module scripts/quality/ci-workflow.node-test
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const workflows = new URL("../../.github/workflows/", import.meta.url);
const { scripts } = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8")
);

test("only the pinned optional Mermaid ELK asset receives its measured allowance", () => {
  const fixture = mkdtempSync(join(tmpdir(), "portfolio-bundle-"));
  const dist = join(fixture, "dist");
  const assets = join(dist, "assets");
  const app = join(assets, "app-fixture.js");
  const elk = join(assets, "elk-O5DQBFGD-fixture.js");
  const unrelated = join(assets, "elk-unknown-fixture.js");
  const budgetScript = fileURLToPath(new URL("check-bundle-budgets.mjs", import.meta.url));
  const runBudget = () =>
    spawnSync(process.execPath, [budgetScript], {
      cwd: fixture,
      encoding: "utf8",
      env: { ...process.env, BUNDLE_BUDGET_STAGE: "1" },
    });

  try {
    mkdirSync(assets, { recursive: true });
    writeFileSync(app, Buffer.alloc(640 * 1024));
    writeFileSync(elk, Buffer.alloc(1456 * 1024));
    const supported = runBudget();
    assert.equal(supported.status, 0, supported.stdout + supported.stderr);

    writeFileSync(unrelated, Buffer.alloc(651 * 1024));
    const unsupported = runBudget();
    assert.equal(unsupported.status, 1);
    assert.match(unsupported.stderr, /JS single-asset budget exceeded/u);
    rmSync(unrelated);

    writeFileSync(elk, Buffer.alloc(1473 * 1024));
    const oversized = runBudget();
    assert.equal(oversized.status, 1);
    assert.match(oversized.stderr, /optional Mermaid ELK asset exceeds/u);
  } finally {
    for (const file of [app, elk, unrelated]) rmSync(file, { force: true });
    rmdirSync(assets);
    rmdirSync(dist);
    rmdirSync(fixture);
  }
});

test("CI runs for pushes and pull requests targeting the repository's master branch", () => {
  const workflow = readFileSync(new URL("ci.yml", workflows), "utf8");
  assert.match(workflow, /push:\s*\n\s*branches:\s*\[master\]/u);
  assert.match(workflow, /pull_request:\s*\n\s*branches:\s*\[master\]/u);
});

test("CI uses an Ubuntu runner supported by the locked Playwright version", () => {
  const workflow = readFileSync(new URL("ci.yml", workflows), "utf8");
  const runners = Array.from(workflow.matchAll(/^\s*runs-on:\s*(\S+)/gmu), ([, runner]) => runner);
  assert.ok(runners.length > 0);
  for (const runner of runners) {
    assert.equal(runner, "ubuntu-24.04");
  }
});

test("strict JSDoc audits the capitalized Docs route and reports the offending file", () => {
  const fixture = mkdtempSync(join(tmpdir(), "portfolio-jsdoc-"));
  try {
    const sourceDir = join(fixture, "src", "pages", "Docs");
    mkdirSync(sourceDir, { recursive: true });
    writeFileSync(
      join(sourceDir, "index.jsx"),
      "export default function Docs() { return null; }\n"
    );

    const auditor = fileURLToPath(new URL("../check-jsdoc2md-compat.mjs", import.meta.url));
    const result = spawnSync(process.execPath, [auditor, "--strict", "--require-export-docs"], {
      cwd: fixture,
      encoding: "utf8",
    });

    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stderr, /src\/pages\/Docs\/index\.jsx/u);
    assert.match(result.stderr, /Missing top-of-file JSDoc block/u);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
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
      return Array.from(
        workflow.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/gmu),
        ([, reference]) => ({
          file,
          reference,
        })
      );
    })
    .filter(({ reference }) => !reference.startsWith("./"));

  assert.ok(externalReferences.length > 0);
  for (const { file, reference } of externalReferences) {
    assert.match(
      reference,
      /@[0-9a-f]{40}$/u,
      `${file} must pin ${reference} to a full commit SHA`
    );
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
