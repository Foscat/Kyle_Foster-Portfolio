/**
 * @file src\assets\images\sideProjects\socialCards.js
 * @description Lightweight social-card image registry for Home and side-project previews.
 * @module src\assets\images\sideProjects\socialCards
 */

import enigmaLive from "./enigma-live.png";
import interactiveSurfaceSocialCard from "./interactive-surface-social-card.webp";
import layoutStyleSocialCard from "./layout-style-social-card.jpg";
import mernTemplateSocialCard from "./mern-template-social-card.webp";
import uiStyleKitSocialCard from "./ui-style-kit-social-card.webp";

const sideProjectSocialCards = {
  enigma: {
    id: "enigma_live_img",
    src: enigmaLive,
    alt: "Enigma private message-encryption workspace",
    title: "Enigma",
    caption: "The deployed Enigma message-encryption application.",
    ariaLabel: "Enigma private message-encryption workspace preview",
  },
  interactiveSurface: {
    id: "interactive_surface_social_card_img",
    src: interactiveSurfaceSocialCard,
    alt: "Interactive Surface CSS documentation preview",
    title: "Interactive Surface CSS documentation preview",
    caption: "Documentation and interactive examples for the surface library.",
    ariaLabel: "Interactive Surface CSS documentation preview",
  },
  layoutStyle: {
    id: "layout_style_social_card_img",
    src: layoutStyleSocialCard,
    alt: "Layout Style CSS documentation preview",
    title: "Layout Style CSS documentation preview",
    caption: "Documentation and responsive layout demonstrations for Layout Style CSS.",
    ariaLabel: "Layout Style CSS documentation preview",
  },
  mernTemplate: {
    id: "mern_template_social_card_img",
    src: mernTemplateSocialCard,
    alt: "MERN App Template with Auth repository preview",
    title: "MERN App Template repository",
    caption: "The MERN App Template with Auth repository on GitHub.",
    ariaLabel: "MERN App Template with Auth repository preview",
  },
  uiStyleKit: {
    id: "ui_style_kit_social_card_img",
    src: uiStyleKitSocialCard,
    alt: "ui-style-kit-css preview image",
    title: "UI Style Kit CSS package artwork",
    caption: "Social-sharing artwork for the ui-style-kit-css package.",
    ariaLabel: "ui-style-kit-css preview image",
  },
};

export default sideProjectSocialCards;
