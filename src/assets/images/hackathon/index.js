/**
 * @file src\assets\images\hackathon\index.js
 * @description Accessible descriptions for Daimler hackathon photographs and Tech Assist artwork.
 * @module src\assets\images\hackathon\index
 */

import check from "./big-check.jpg";
import chat from "./chat-botting.jpg";
import focus from "./focus.jpg";
import group from "./hack-group.jpg";
import taLogo from "./tech-assist-logo.jpg";

export { check, chat, focus, group, taLogo };

const imgObjs = {
  focused: {
    id: "hack_focused_img",
    src: focus,
    alt: "Kyle Foster and Team Reinforce working together in their project room",
    title: "Team Reinforce during development",
    caption: "Our team working together in the project room during the hackathon.",
    ariaLabel: "Kyle Foster and Team Reinforce working in their project room",
  },
  chatbotting: {
    id: "hack_chatbotting_img",
    src: chat,
    alt: "Kyle Foster demonstrating how spoken commands are parsed into search keywords",
    title: "Demonstrating voice-command parsing",
    caption:
      "I'm demonstrating how our voice-command parser identifies keywords from a spoken request.",
    ariaLabel: "Kyle Foster demonstrating spoken-command keyword extraction",
  },
  groupPhoto: {
    id: "hack_group_photo_img",
    src: group,
    alt: "Team Reinforce group photo at the 2019 Daimler Truck North America hackathon",
    title: "Team Reinforce",
    caption: "Our Team Reinforce group photo at the 2019 Daimler Truck North America hackathon.",
    ariaLabel: "Team Reinforce group photo at the 2019 Daimler hackathon",
  },
  check: {
    id: "hack_check_img",
    src: check,
    alt: "Team Reinforce holding the winning check at the 2019 Daimler hackathon",
    title: "Celebrating the hackathon win",
    caption: "Our team celebrating first place at the 2019 Daimler Truck North America hackathon.",
    ariaLabel: "Team Reinforce holding the winning check at the 2019 Daimler hackathon",
  },
  taLogo: {
    id: "hack_ta_logo_img",
    src: taLogo,
    alt: "Logo for the Tech Assist mobile application showing a microphone and sound waves.",
    title: "Tech Assist logo",
    caption:
      "The Tech Assist mobile app logo uses a microphone and sound waves to represent voice commands.",
    ariaLabel: "Logo for the Tech Assist mobile application showing a microphone and sound waves.",
  },
};

export default imgObjs;
