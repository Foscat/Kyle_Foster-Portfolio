/**
 * @file static-seo.node-test.mjs
 * @description Node-level tests for static route SEO artifact generation.
 * @module scripts/seo/static-seo.node-test
 */

import assert from "node:assert/strict";
import { access, cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { PageRoute } from "../../src/types/navigation.types.js";
import {
  PROFILE_IMAGE_PATH,
  SEO_ROUTE_REGISTRY,
  buildStructuredData,
  resolveRouteSeo,
} from "../../src/assets/data/seoRouteRegistry.js";
import {
  createSitemapXml,
  generateSeoArtifacts,
  renderRouteHtml,
  validateSeoArtifacts,
} from "./static-seo.mjs";

const SITE_ORIGIN = "https://kyle-foster.com";
const TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <!-- seo:managed-start -->
    <title>Placeholder</title>
    <!-- seo:managed-end -->
  </head>
  <body><div id="root"></div><script type="module" src="/assets/app.js"></script></body>
</html>`;

test("renderRouteHtml writes route-specific canonical and crawler metadata", () => {
  const contact = resolveRouteSeo(PageRoute.CONTACT, SITE_ORIGIN);
  const html = renderRouteHtml(TEMPLATE, contact);

  assert.match(html, /<title[^>]*>Contact Kyle Foster/u);
  assert.match(html, /<link rel="canonical" href="https:\/\/kyle-foster\.com\/contact"/u);
  assert.match(html, /<meta property="og:url" content="https:\/\/kyle-foster\.com\/contact"/u);
  assert.match(html, /<script type="application\/ld\+json"[^>]*>/u);
  assert.match(html, /data-static-route-snapshot/u);
  assert.match(html, /<h1>Contact Kyle Foster<\/h1>/u);
  assert.match(html, /Contact Kyle Foster about senior React and TypeScript software engineering/u);
  assert.match(
    html,
    /<p class="static-route-snapshot__eyebrow">Senior Software Engineer \| Platform Architect<\/p>/u
  );
  assert.match(html, /href="\/codestream"/u);
  assert.doesNotMatch(html, /<div id="root"><\/div>/u);
  assert.doesNotMatch(html, /name="keywords"/u);
});

test("publishes meaningful case-study content and direct evidence links in the initial HTML", () => {
  const home = renderRouteHtml(TEMPLATE, resolveRouteSeo(PageRoute.HOME, SITE_ORIGIN));
  assert.match(
    home,
    /<title[^>]*>Kyle Foster \| Senior React &amp; TypeScript Software Engineer<\/title>/u
  );
  assert.match(home, /<h2>Sanderson Technology Enterprises<\/h2>/u);
  assert.match(home, /<h2>CodeStream Studios<\/h2>/u);
  assert.match(home, /href="\/resume\/Kyle-Foster-Resume-2026-12\.pdf"/u);
  const ste = renderRouteHtml(
    TEMPLATE,
    resolveRouteSeo(PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES, SITE_ORIGIN)
  );
  assert.match(ste, /<h2>STE-SDK and CLI<\/h2>/u);
  assert.match(ste, /validating manifests, inspecting package compatibility/u);
  assert.match(ste, /<h2>Salvage Yard System<\/h2>/u);
  assert.match(
    ste,
    /href="https:\/\/sandersontechnologyenterprises\.com\/work\/salvage-yard-system"/u
  );
  const codeStream = renderRouteHtml(
    TEMPLATE,
    resolveRouteSeo(PageRoute.PROFESSIONAL, SITE_ORIGIN)
  );
  assert.match(codeStream, /Dallas ISD/u);
  assert.match(codeStream, /three-panel browser-based IDE/u);
  const system = renderRouteHtml(
    TEMPLATE,
    resolveRouteSeo(PageRoute.INTERFACE_SYSTEM, SITE_ORIGIN)
  );
  assert.match(system, /<h2>STE-USK-React<\/h2>/u);
  assert.match(
    system,
    /href="https:\/\/www\.npmjs\.com\/package\/@sanderson-technology-enterprises\/ste-usk-react"/u
  );
  const archive = renderRouteHtml(TEMPLATE, resolveRouteSeo(PageRoute.SIDE_PROJECTS, SITE_ORIGIN));
  assert.match(archive, /<h2>MERN App Template with Auth<\/h2>/u);
  assert.match(archive, /JWT authentication, protected routes/u);
  assert.match(archive, /<h2>Greenhouse Controller<\/h2>/u);
  assert.match(archive, /href="https:\/\/github\.com\/Foscat\/greenhouse"/u);
  for (const path of [
    PageRoute.SIDE_PROJECTS,
    PageRoute.HACKATHON,
    PageRoute.EDUCATION,
    PageRoute.CONTACT,
    PageRoute.DOCS,
    PageRoute.PRIVACY,
  ]) {
    assert.match(
      renderRouteHtml(TEMPLATE, resolveRouteSeo(path, SITE_ORIGIN)),
      /<h2>[^<]+<\/h2>/u,
      path
    );
  }
});

test("createSitemapXml includes only indexable registry routes", () => {
  const sitemap = createSitemapXml(SEO_ROUTE_REGISTRY, SITE_ORIGIN);

  assert.match(sitemap, /<loc>https:\/\/kyle-foster\.com\/side-projects<\/loc>/u);
  assert.match(sitemap, /<lastmod>2026-12-20<\/lastmod>/u);
  assert.doesNotMatch(sitemap, /\/health/u);
});

test("product watch pages expose a playable video and matching video sitemap metadata without JavaScript", () => {
  const sitemap = createSitemapXml(SEO_ROUTE_REGISTRY, SITE_ORIGIN);
  for (const slug of ["digital-creator-system", "salvage-yard-system"]) {
    const routeSeo = resolveRouteSeo(`/videos/${slug}`, SITE_ORIGIN);
    assert.equal(routeSeo.indexable, true, `${slug}: watch page must be indexable`);
    const html = renderRouteHtml(TEMPLATE, routeSeo);
    const graph = buildStructuredData(routeSeo)["@graph"];
    const video = graph.find((node) => node["@type"] === "VideoObject");
    assert.ok(video, `${slug}: missing VideoObject`);
    assert.equal(video.contentUrl, `${SITE_ORIGIN}/media/${slug}-demo.mp4`);
    assert.equal(video.thumbnailUrl, `${SITE_ORIGIN}/media/${slug}-poster.jpg`);
    assert.match(video.uploadDate, /^2026-08-03T08:42:24Z$/u);
    assert.match(video.duration, /^PT[\d.]+S$/u);
    assert.match(html, /<video\b[^>]*controls[^>]*poster=/u);
    assert.ok(html.includes(`src="/media/${slug}-demo.mp4"`));
    assert.ok(html.includes(`poster="/media/${slug}-poster.jpg"`));
    assert.ok(html.indexOf("<video") < html.indexOf("<section"));
    assert.ok(sitemap.includes(`<video:content_loc>${video.contentUrl}</video:content_loc>`));
    assert.ok(sitemap.includes(`<video:thumbnail_loc>${video.thumbnailUrl}</video:thumbnail_loc>`));
    assert.ok(
      sitemap.includes(`<video:publication_date>${video.uploadDate}</video:publication_date>`)
    );
  }
  assert.equal((sitemap.match(/<video:video>/gu) || []).length, 2);
});

test("source home metadata stays synchronized with the registry", async () => {
  const sourceHtml = await readFile(path.resolve("index.html"), "utf8");
  const home = resolveRouteSeo(PageRoute.HOME, SITE_ORIGIN);

  const sourceTitle = sourceHtml.match(/<title[^>]*>([^<]+)<\/title>/u);
  assert.equal(sourceTitle?.[1], home.title.replaceAll("&", "&amp;"));
  assert.ok(sourceHtml.includes(`content="${home.description}"`));
  assert.ok(sourceHtml.includes(`rel="canonical" href="${home.canonicalUrl}"`));
  assert.match(sourceHtml, /<html[^>]+data-theme="midnight-gold"[^>]+data-mode="dark"/u);
  assert.match(sourceHtml, /href="\/favicons\/favicon-midnight-gold-dark\.png"/u);
  assert.doesNotMatch(sourceHtml, /name="keywords"/u);

  const sourceJsonLd = sourceHtml.match(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/u
  );
  assert.ok(sourceJsonLd);
  assert.deepEqual(JSON.parse(sourceJsonLd[1]), buildStructuredData(home));
});

test("structured profile image resolves to the shipped professional portrait", async () => {
  const expectedProfileImagePath = "/profile-portrait.webp";
  const publicAssetPath = path.resolve("public", expectedProfileImagePath.slice(1));
  const home = resolveRouteSeo(PageRoute.HOME, SITE_ORIGIN);
  const structuredData = buildStructuredData(home);
  const person = structuredData["@graph"].find((node) => node["@type"] === "Person");

  assert.equal(PROFILE_IMAGE_PATH, expectedProfileImagePath);
  assert.equal(person.image, `${SITE_ORIGIN}${expectedProfileImagePath}`);
  await assert.doesNotReject(() => access(publicAssetPath));
});

test("Render routes known paths to static shells without rewriting unknown paths", async () => {
  const renderConfig = await readFile(path.resolve("render.yaml"), "utf8");

  assert.match(renderConfig, /source: \/\s+destination: \/index\.html/u);
  for (const route of Object.values(SEO_ROUTE_REGISTRY)) {
    if (route.path === PageRoute.HOME) continue;
    assert.ok(renderConfig.includes(`source: ${route.path}`));
    assert.ok(renderConfig.includes(`destination: ${route.path}/index.html`));
  }
  assert.doesNotMatch(renderConfig, /source: \/\*\s+destination: \/404\.html/u);
});

test("generateSeoArtifacts creates indexable, health, and noindex fallback shells", async () => {
  const distDir = await mkdtemp(path.join(os.tmpdir(), "portfolio-seo-"));

  try {
    await writeFile(path.join(distDir, "index.html"), TEMPLATE, "utf8");
    await cp(path.resolve("public/media"), path.join(distDir, "media"), { recursive: true });
    await generateSeoArtifacts({ distDir, siteOrigin: SITE_ORIGIN });

    const homeHtml = await readFile(path.join(distDir, "index.html"), "utf8");
    const contactHtml = await readFile(path.join(distDir, "contact", "index.html"), "utf8");
    const healthHtml = await readFile(path.join(distDir, "health", "index.html"), "utf8");
    const notFoundHtml = await readFile(path.join(distDir, "404.html"), "utf8");

    assert.match(homeHtml, /href="https:\/\/kyle-foster\.com\/"/u);
    assert.match(homeHtml, /<h1>Kyle Foster<\/h1>/u);
    assert.match(homeHtml, /Founder and Product Engineer at Sanderson Technology Enterprises LLC/u);
    assert.match(contactHtml, /href="https:\/\/kyle-foster\.com\/contact"/u);
    assert.match(contactHtml, /name="description"/u);
    assert.match(contactHtml, /"url":"https:\/\/kyle-foster\.com\/contact"/u);
    assert.match(contactHtml, /data-static-route-snapshot/u);
    assert.match(healthHtml, /noindex, nofollow/u);
    assert.match(notFoundHtml, /Page Not Found/u);
    assert.match(notFoundHtml, /<h1>Page not found<\/h1>/u);
    assert.match(notFoundHtml, /noindex, nofollow/u);
    await assert.doesNotReject(() => validateSeoArtifacts({ distDir, siteOrigin: SITE_ORIGIN }));
    const robots = await readFile(path.join(distDir, "robots.txt"), "utf8");
    assert.match(robots, /Sitemap: https:\/\/kyle-foster\.com\/sitemap\.xml/u);
    assert.doesNotMatch(robots, /Disallow:\s*\//u);
    await rm(path.join(distDir, "media/salvage-yard-system-poster.jpg"));
    await assert.rejects(
      () => validateSeoArtifacts({ distDir, siteOrigin: SITE_ORIGIN }),
      /missing public video asset \/media\/salvage-yard-system-poster\.jpg/u
    );
  } finally {
    await rm(distDir, { recursive: true, force: true });
  }
});
