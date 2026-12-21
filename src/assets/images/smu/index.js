/**
 * @file src\assets\images\smu\index.js
 * @description Accessible image metadata for SMU projects and university artwork.
 * @module src\assets\images\smu\index
 */

import gifFreak from "./gif-freak.png";
import smuLogo from "./smu-logo-75.png";
import smuCampus from "./smu-zoom-campus.jpg";
import stockMeme from "./stock-memer.png";

export { gifFreak, smuLogo, smuCampus, stockMeme };

const imgObjs = {
  freak: {
    id: "smu_gif_freak_img",
    src: gifFreak,
    alt: "Gif Freak search page with category buttons and a grid of GIF results",
    title: "Gif Freak (Giphy API project)",
    caption: "Users can search for and view GIFs retrieved from the Giphy API.",
    ariaLabel: "Gif Freak with search controls and GIF results",
  },
  logo: {
    id: "smu_logo_img",
    src: smuLogo,
    alt: "Southern Methodist University logo",
    title: "SMU logo",
    caption: "The official logo of Southern Methodist University.",
    ariaLabel: "Southern Methodist University logo",
  },
  campus: {
    id: "smu_campus_img",
    src: smuCampus,
    alt: "Aerial view of the Southern Methodist University campus",
    title: "SMU campus",
    caption: "An aerial view of the Southern Methodist University campus.",
    ariaLabel: "Aerial view of the Southern Methodist University campus",
  },
  stocks: {
    id: "smu_stock_memer_img",
    src: stockMeme,
    alt: "Stock Memer application showing stock information and user-created memes",
    title: "Stock Memer",
    caption:
      "Stock Memer combines live stock information with memes created for individual stocks.",
    ariaLabel: "Stock Memer with stock data and user-created memes",
  },
};

export default imgObjs;
