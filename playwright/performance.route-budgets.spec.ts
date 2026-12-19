/**
 * @file playwright/performance.route-budgets.spec.ts
 * @description Deterministic route payload budgets with bounded response accounting.
 * @module playwright/performance.route-budgets.spec
 */

import { expect, test, type Response } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

type Budget = {
  route: string;
  name: string;
  jsKb: number;
  cssKb: number;
  imageKb: number;
};

type Totals = {
  js: number;
  css: number;
  image: number;
};

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || process.env.BASE_URL || "http://localhost:5173";
const BASE_ORIGIN = new URL(BASE_URL).origin;
const KB = 1024;

// Measure the production build, including the intentional full theme and preset catalog.
// The build asset gate separately enforces a 450 KiB compressed stylesheet budget.
const BUDGETS: Budget[] = [
  { route: "/", name: "Home", jsKb: 9500, cssKb: 3584, imageKb: 9000 },
  { route: "/contact", name: "Contact", jsKb: 9100, cssKb: 3584, imageKb: 120 },
  { route: "/codestream", name: "CodeStream", jsKb: 9950, cssKb: 3584, imageKb: 3200 },
];

const parseSize = async (response: Response) => {
  const contentLength = response.headers()["content-length"];
  if (contentLength) {
    const parsed = Number.parseInt(contentLength, 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  try {
    const body = await response.body();
    return body?.byteLength ?? 0;
  } catch {
    return 0;
  }
};

const bucketFor = (response: Response): keyof Totals | null => {
  const requestType = response.request().resourceType();
  if (requestType === "script") return "js";
  if (requestType === "stylesheet") return "css";
  if (requestType === "image") return "image";

  const contentType = response.headers()["content-type"] || "";
  if (contentType.includes("javascript")) return "js";
  if (contentType.includes("text/css")) return "css";
  if (contentType.startsWith("image/")) return "image";
  return null;
};

const shouldTrack = (response: Response) => {
  if (!response.ok()) return false;
  const url = response.url();
  if (!url || url.startsWith("data:") || url.startsWith("blob:")) return false;
  try {
    return new URL(url).origin === BASE_ORIGIN;
  } catch {
    return false;
  }
};

test.describe("Route-level performance budgets @route-budget", () => {
  for (const budget of BUDGETS) {
    test(`${budget.name} route payload stays under budget`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await preparePageForStableTests(page, { theme: "light" });

      const totals: Totals = { js: 0, css: 0, image: 0 };
      const optionalElkRequests = new Set<string>();
      const pendingSizeReads: Promise<void>[] = [];
      const responseHandler = (response: Response) => {
        if (!shouldTrack(response)) return;
        const bucket = bucketFor(response);
        if (!bucket) return;
        if (
          bucket === "image" &&
          /\/clay-grain-[\w-]+\.png$/u.test(new URL(response.url()).pathname)
        )
          return;

        pendingSizeReads.push(
          parseSize(response).then((size) => {
            totals[bucket] += size;
          })
        );
      };

      page.on("response", responseHandler);
      page.on("request", (request) => {
        const url = new URL(request.url());
        if (url.origin === BASE_ORIGIN && /\/assets\/elk-[\w-]+\.js$/u.test(url.pathname)) {
          optionalElkRequests.add(url.pathname);
        }
      });
      await page.goto(new URL(budget.route, BASE_URL).toString());
      await stabilizePage(page, { theme: "light" });
      await page.waitForLoadState("networkidle");
      page.off("response", responseHandler);
      await Promise.all(pendingSizeReads);

      expect(
        [...optionalElkRequests],
        `${budget.route} must not request the unused ELK layout`
      ).toEqual([]);

      const jsKb = totals.js / KB;
      const cssKb = totals.css / KB;
      const imageKb = totals.image / KB;

      expect(
        jsKb,
        `${budget.route} JS ${jsKb.toFixed(1)}KB > ${budget.jsKb}KB`
      ).toBeLessThanOrEqual(budget.jsKb);
      expect(
        cssKb,
        `${budget.route} CSS ${cssKb.toFixed(1)}KB > ${budget.cssKb}KB`
      ).toBeLessThanOrEqual(budget.cssKb);
      expect(
        imageKb,
        `${budget.route} image ${imageKb.toFixed(1)}KB > ${budget.imageKb}KB`
      ).toBeLessThanOrEqual(budget.imageKb);
    });
  }
});
