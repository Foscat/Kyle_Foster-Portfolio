/**
 * @file build-icon-assets.mjs
 * @description Makes the installed UI Style Kit icon artwork available at the configured same-origin URL.
 * @module scripts/assets/build-icon-assets
 */
import { createRequire } from "node:module";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const source = path.dirname(require.resolve("ui-style-kit-icons/package.json"));
const target = path.resolve(root, "public", "vendor", "ui-style-kit-icons");
const manifest = JSON.parse(await readFile(path.join(source, "manifest.json"), "utf8"));
const version = manifest.version;
const directories = ["svg", "monochrome"];
const stamp = path.join(target, ".version");

/**
 * Checks the generated asset tree against the installed collection's canonical families and icons.
 * @returns {Promise<boolean>} Whether the existing generated tree is complete and current.
 */
async function assetsAreCurrent() {
  try {
    if ((await readFile(stamp, "utf8")).trim() !== version) return false;
    for (const variant of directories) {
      for (const family of Object.keys(manifest.styles)) {
        const files = await readdir(path.join(target, variant, family));
        if (files.filter((file) => file.endsWith(".svg")).length !== manifest.iconsPerStyle)
          return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Copies the published SVG directories, preserving their public paths and replacing stale generated builds.
 * @returns {Promise<void>} Resolves after the current icon collection is available locally.
 */
export async function buildIconAssets() {
  if (await assetsAreCurrent()) return;
  if (path.relative(root, target) !== path.join("public", "vendor", "ui-style-kit-icons")) {
    throw new Error("Unexpected generated icon asset directory");
  }
  await rm(target, { recursive: true, force: true });
  await mkdir(target, { recursive: true });
  for (const variant of directories) {
    await cp(path.join(source, variant), path.join(target, variant), { recursive: true });
  }
  await writeFile(stamp, `${version}\n`);
  if (!(await assetsAreCurrent())) throw new Error("The copied icon collection is incomplete");
  console.log(
    `Prepared ${manifest.iconsPerStyle * manifest.styleCount * directories.length} UI Style Kit Icons ${version} assets.`
  );
}

await buildIconAssets();
