/**
 * @file scripts/quality/check-bundle-budgets.mjs
 * @description Enforces aggregate and per-asset JS/CSS/image budgets for dist assets.
 * @module scripts/quality/check-bundle-budgets
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

const ROOT = process.cwd();
const DIST_ASSETS_DIR = path.join(ROOT, "dist", "assets");

const EXTENSION_TO_BUCKET = Object.freeze({
  ".js": "js",
  ".mjs": "js",
  ".css": "css",
  ".png": "image",
  ".jpg": "image",
  ".jpeg": "image",
  ".gif": "image",
  ".svg": "image",
  ".webp": "image",
  ".avif": "image",
});

const BUDGET_STAGES_KB = Object.freeze({
  1: Object.freeze({
    // Stage 1 reflects the public style picker, the responsive portfolio shell,
    // and the current UI, layout, interaction, and icon library releases.
    total: Object.freeze({
      js: 6000,
      css: 3584,
      image: 8000,
    }),
    maxAsset: Object.freeze({
      js: 650,
      css: 3584,
      image: 620,
    }),
    cssGzip: 450,
  }),
  2: Object.freeze({
    total: Object.freeze({
      js: 5600,
      css: 560,
      image: 7400,
    }),
    maxAsset: Object.freeze({
      js: 610,
      css: 195,
      image: 560,
    }),
  }),
  3: Object.freeze({
    total: Object.freeze({
      js: 5300,
      css: 520,
      image: 7000,
    }),
    maxAsset: Object.freeze({
      js: 575,
      css: 175,
      image: 520,
    }),
  }),
});

const resolveBudgetStage = () => {
  const requestedStage = process.env.BUNDLE_BUDGET_STAGE;
  if (requestedStage === "2" || requestedStage === "3") {
    return requestedStage;
  }
  return "1";
};

// The icon registry and exact upstream clay grain have independent vendor allowances.
const VENDOR_ICON_BUDGET_KB = 1536;
const VENDOR_ICON_GZIP_BUDGET_KB = 180;
const CLAY_GRAIN_SHA256 = "8ca8ced62b0af2d3bd60c061e3b9b46f67685d9638b7597e62aead2f91de45d4";
const CLAY_GRAIN_BYTES = 3163363;
// Mermaid 12.4.1 ships this optional ELK layout chunk (1,455.1 KiB raw, 449 KiB gzip).
// All authored diagrams select Dagre, and production route tests reject ELK requests.
const MERMAID_ELK_ASSET = /^elk-O5DQBFGD-[\w-]+\.js$/u;
const MERMAID_ELK_BUDGET_KB = 1472;
const MERMAID_ELK_GZIP_BUDGET_KB = 464;

const ACTIVE_BUDGET_STAGE = resolveBudgetStage();
const BUDGETS_KB = BUDGET_STAGES_KB[ACTIVE_BUDGET_STAGE];

const toKb = (bytes) => bytes / 1024;
const round = (value) => Number(value.toFixed(1));

const walkFiles = (directory) => {
  const output = [];
  const entries = fs.readdirSync(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      output.push(...walkFiles(fullPath));
      continue;
    }
    output.push(fullPath);
  }

  return output;
};

const createBucketSummary = () => ({
  assetCount: 0,
  totalBytes: 0,
  maxAssetBytes: 0,
  maxAssetName: "",
  gzipBytes: 0,
});

const summarizeAssets = () => {
  const summary = {
    js: createBucketSummary(),
    css: createBucketSummary(),
    image: createBucketSummary(),
    iconVendor: createBucketSummary(),
    clayTexture: createBucketSummary(),
    mermaidElk: createBucketSummary(),
  };

  const files = walkFiles(DIST_ASSETS_DIR);
  for (const filePath of files) {
    const extension = path.extname(filePath).toLowerCase();
    const fileName = path.basename(filePath);
    let bucket = EXTENSION_TO_BUCKET[extension];
    if (!bucket) {
      continue;
    }

    const stat = fs.statSync(filePath);
    const bytes = stat.size;
    if (bucket === "js" && /^vendor-ste-icons-[\w-]+\.js$/u.test(fileName)) {
      bucket = "iconVendor";
    }
    if (bucket === "js" && MERMAID_ELK_ASSET.test(fileName)) {
      bucket = "mermaidElk";
    }
    if (
      bucket === "image" &&
      /^clay-grain-[\w-]+\.png$/u.test(fileName) &&
      bytes === CLAY_GRAIN_BYTES &&
      createHash("sha256").update(fs.readFileSync(filePath)).digest("hex") === CLAY_GRAIN_SHA256
    ) {
      bucket = "clayTexture";
    }
    const relativeName = path.relative(ROOT, filePath).replaceAll("\\", "/");
    const bucketSummary = summary[bucket];

    bucketSummary.assetCount += 1;
    bucketSummary.totalBytes += bytes;
    if (bucket === "css" || bucket === "iconVendor" || bucket === "mermaidElk") {
      bucketSummary.gzipBytes += gzipSync(fs.readFileSync(filePath)).length;
    }
    if (bytes > bucketSummary.maxAssetBytes) {
      bucketSummary.maxAssetBytes = bytes;
      bucketSummary.maxAssetName = relativeName;
    }
  }

  return summary;
};

const main = () => {
  if (!fs.existsSync(DIST_ASSETS_DIR)) {
    console.error(`Bundle budgets check failed: ${DIST_ASSETS_DIR} was not found.`);
    console.error("Run `npm run build` before checking bundle budgets.");
    process.exit(1);
  }

  const summary = summarizeAssets();
  const errors = [];

  for (const bucket of Object.keys(BUDGETS_KB.total)) {
    const totalKb = round(toKb(summary[bucket].totalBytes));
    const maxAssetKb = round(toKb(summary[bucket].maxAssetBytes));
    const totalBudget = BUDGETS_KB.total[bucket];
    const maxAssetBudget = BUDGETS_KB.maxAsset[bucket];

    if (totalKb > totalBudget) {
      errors.push(
        `[stage ${ACTIVE_BUDGET_STAGE}] ${bucket.toUpperCase()} total budget exceeded: ${totalKb}KB > ${totalBudget}KB.`
      );
    }
    if (maxAssetKb > maxAssetBudget) {
      errors.push(
        `[stage ${ACTIVE_BUDGET_STAGE}] ${bucket.toUpperCase()} single-asset budget exceeded (${summary[bucket].maxAssetName}): ${maxAssetKb}KB > ${maxAssetBudget}KB.`
      );
    }
  }

  for (const bucket of ["js", "css", "image"]) {
    const totalKb = round(toKb(summary[bucket].totalBytes));
    const maxAssetKb = round(toKb(summary[bucket].maxAssetBytes));
    const totalBudget = BUDGETS_KB.total[bucket];
    const maxAssetBudget = BUDGETS_KB.maxAsset[bucket];
    const maxAssetName = summary[bucket].maxAssetName || "(none)";

    console.log(
      `[stage ${ACTIVE_BUDGET_STAGE}] ${bucket.toUpperCase()} total ${totalKb}KB / ${totalBudget}KB | largest ${maxAssetKb}KB / ${maxAssetBudget}KB (${maxAssetName})`
    );
  }

  // Independently verify the intentional vendor additions.
  const cssGzip = round(toKb(summary.css.gzipBytes));
  const iconsRaw = round(toKb(summary.iconVendor.totalBytes));
  const iconsGzip = round(toKb(summary.iconVendor.gzipBytes));
  if (BUDGETS_KB.cssGzip && cssGzip > BUDGETS_KB.cssGzip)
    errors.push(`CSS gzip ${cssGzip}KB exceeds ${BUDGETS_KB.cssGzip}KB.`);
  if (iconsRaw > VENDOR_ICON_BUDGET_KB || iconsGzip > VENDOR_ICON_GZIP_BUDGET_KB)
    errors.push(
      `STE icon registry exceeds its vendor budget (${iconsRaw}KB raw, ${iconsGzip}KB gzip).`
    );
  if (summary.clayTexture.totalBytes > CLAY_GRAIN_BYTES)
    errors.push("Unexpected duplicate upstream clay texture.");
  const elkRaw = round(toKb(summary.mermaidElk.totalBytes));
  const elkGzip = round(toKb(summary.mermaidElk.gzipBytes));
  if (
    summary.mermaidElk.assetCount > 1 ||
    elkRaw > MERMAID_ELK_BUDGET_KB ||
    elkGzip > MERMAID_ELK_GZIP_BUDGET_KB
  ) {
    errors.push(
      `The optional Mermaid ELK asset exceeds its measured vendor budget (${elkRaw}KB raw, ${elkGzip}KB gzip).`
    );
  }
  console.log(
    `CSS gzip ${cssGzip}KB | STE icons ${iconsRaw}KB raw, ${iconsGzip}KB gzip | clay texture ${round(toKb(summary.clayTexture.totalBytes))}KB`
  );
  console.log(
    `Optional Mermaid ELK ${elkRaw}KB / ${MERMAID_ELK_BUDGET_KB}KB raw, ${elkGzip}KB / ${MERMAID_ELK_GZIP_BUDGET_KB}KB gzip`
  );

  if (errors.length > 0) {
    console.error("Bundle budgets check failed:");
    for (const error of errors) {
      console.error(` - ${error}`);
    }
    process.exit(1);
  }

  console.log(`[stage ${ACTIVE_BUDGET_STAGE}] Bundle budgets check passed.`);
};

main();
