/**
 * @file productVideos.js
 * @description Shared public video facts for watch pages, embedded players, JSON-LD, and sitemaps.
 * @module assets/data/productVideos
 */

import { PageRoute } from "../../types/navigation.types.js";

// Both files first appeared in public commit b2497fc32dbf1f094015277ca7623a4b300d6fc3.
// Preserve that publication date; a new watch page does not make the video new.
const FIRST_PUBLISHED = "2026-08-03T08:42:24Z";

/**
 * Public product demonstrations with stable media URLs and measured durations.
 * Durations were read from the original MP4 files with ffprobe.
 * @type {Readonly<Record<string, object>>}
 */
export const PRODUCT_VIDEOS = Object.freeze({
  dcs: Object.freeze({
    path: PageRoute.DCS_VIDEO,
    name: "Digital Creator System demonstration",
    title: "Digital Creator System Demo | Kyle Foster",
    description:
      "Watch Kyle Foster's Digital Creator System demonstration covering branded discovery, memberships, protected media, analytics and creator operations.",
    src: "/media/digital-creator-system-demo.mp4",
    poster: "/media/digital-creator-system-poster.jpg",
    captionSrc: "/media/digital-creator-system.en.vtt",
    uploadDate: FIRST_PUBLISHED,
    durationSeconds: 161.82,
    productUrl: "https://sandersontechnologyenterprises.com/work/digital-creator-system",
    outline: Object.freeze([
      "0:14 - Golden Goose brings a creator's brand, audience, revenue, and business metrics into an owned destination.",
      "0:28 - Shared channels support discovery while the creator's own site supports the business.",
      "0:41 - Attract, convert, and compound: connect social and email channels to a branded home.",
      "0:55 - Public discovery, memberships, member access, the creator CMS, analytics, and operations share one stack.",
      "1:10 - Fans can preview content and choose recurring memberships or one-time unlocks.",
      "1:20 - Creator dashboards combine revenue, processor fees, churn, and retention information.",
      "1:34 - Publishing and media-library workflows connect content states, access rules, and protected delivery.",
      "1:58 - Merchant reporting and a controlled launch process support the transition from showcase to release.",
    ]),
  }),
  sys: Object.freeze({
    path: PageRoute.SYS_VIDEO,
    name: "Salvage Yard System demonstration",
    title: "Salvage Yard System Demo | Kyle Foster",
    description:
      "Watch Kyle Foster's Salvage Yard System demonstration covering searchable parts inventory, customer ordering, staff queues and yard operations.",
    src: "/media/salvage-yard-system-demo.mp4",
    poster: "/media/salvage-yard-system-poster.jpg",
    uploadDate: FIRST_PUBLISHED,
    durationSeconds: 129.38,
    productUrl: "https://sandersontechnologyenterprises.com/work/salvage-yard-system",
    outline: Object.freeze([
      "0:04 - Modernize yard operations while retaining established workflows. The STE identity appears against a dark backdrop.",
      "0:18 - Valuable inventory can be difficult to find through phone calls and manual walk checks.",
      "0:36 - Existing inventory sheets can become a searchable, branded e-commerce catalog.",
      "0:55 - Buyers can find parts by vehicle, part, condition, color, location, availability, and price.",
      "1:16 - Customer reservations and orders flow into organized work for staff at the yard.",
      "1:36 - The owner dashboard presents search demand, inventory movement, sales activity, and workflow performance.",
      "1:52 - The platform adapts to yard branding, CSV/XLSX data imports, English and US-Spanish customer journeys, inventory controls, team roles, and future expansion.",
      "2:06 - STE invites operators to schedule a modernization consultation around their own workflows.",
    ]),
  }),
});
