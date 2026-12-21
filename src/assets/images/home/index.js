/**
 * @file src\assets\images\home\index.js
 * @description Portrait metadata and web-optimized images derived from the supplied PNG originals.
 * @module src\assets\images\home\index
 */

import headshot from "./headshot.webp";
import stem from "./stem.jpg";
import suitSitting from "./suit-sitting.webp";
import suitStanding from "./suit-standing.webp";

export { headshot, stem, suitSitting, suitStanding };

const imgObjs = {
  headshot: {
    id: "home_headshot_img",
    src: headshot,
    alt: "Kyle Foster wearing sunglasses outdoors",
    title: "Outdoor portrait",
    caption: "An outdoor portrait in a navy and red polo.",
    ariaLabel: "Kyle Foster wearing sunglasses outdoors",
  },
  suitStanding: {
    id: "home_suit_standing_img",
    src: suitStanding,
    alt: "Kyle Foster standing in a suit",
    title: "Standing portrait",
    caption: "Standing in a navy suit beside a studio stool.",
    ariaLabel: "Kyle Foster standing in a suit",
  },
  suitSitting: {
    id: "home_suit_sitting_img",
    src: suitSitting,
    alt: "Kyle Foster seated in a suit",
    title: "Seated portrait",
    caption: "The seated studio portrait featured on my homepage.",
    ariaLabel: "Kyle Foster seated in a suit",
  },
  stem: {
    id: "home_stem_photo_img",
    src: stem,
    alt: "Illustration of a brain surrounded by science, technology, and creative symbols",
    title: "STEM illustration",
    caption: "An illustration of scientific and creative thinking.",
    ariaLabel: "Illustration of a brain surrounded by science, technology, and creative symbols",
  },
};

export default imgObjs;
