/**
 * @file projectMetas.js
 * @description Static registry of project metadata for portfolio cards and detail surfaces.
 * @module assets/data/projectMetas
 */

export default {
  Codestream: {
    id: "codestream",
    title: "CodeStream Online Studio",
    description:
      "At CodeStream Studios LLC, I was the sole frontend engineer for a React learning platform used by students, teachers, and administrators. I established the frontend architecture, built product features, fixed issues, wrote documentation, and supported releases on a small team.",
    jobTitle: "Senior Frontend Engineer",
    timespan: "2019 - 2025",
    url: "https://codestreamonlinestudio.com",
    repo: "Private",
    tech: [
      "React.js",
      "AWS (S3, RDS, ELB, Lambda)",
      "Google OAuth",
      "RSuite",
      "Asana API",
      "Skulpt.js",
      "Ace Editor",
      "Postgres",
      "Jest",
      "Swagger API",
    ],
  },
  Freelance_1: {
    id: "nodemailer",
    title: "Nodemailer Microservice",
    description:
      "I built a Nodemailer email microservice so websites could send contact-form messages through a simple request containing sender information and message content.",
    jobTitle: "Software Engineer",
    timespan: "1 hour",
    tech: ["Node.js", "Express.js", "Nodemailer", "Render"],
    url: "The public service endpoint is no longer available.",
    repo: "The repository is no longer public.",
  },
  Freelance_2: {
    id: "menOfHan",
    title: "Men of Han Models",
    description:
      "I built a subscription-based modeling website for Han Modeling's male talent brand. Visitors could browse public photos and registered members could purchase tiers that provided access to additional content.",
    jobTitle: "MERN Stack Developer",
    tech: [
      "React",
      "MongoDB",
      "Express.js",
      "Node.js",
      "Subscription Fees and Tiers",
      "AWS S3",
      "Render",
      "RSuite",
    ],
    url: "No public link is provided because the site includes NSFW content.",
    repo: "Private",
    images: [],
  },
  Freelance_3: {
    id: "hvac",
    title: "Emergency Air Services",
    url: "The site is offline because hosting is no longer active.",
    repo: "The repository is no longer public.",
    description:
      "I built a website for Emergency Air Services where customers could view services, browse job-site photos, and find contact details and social links.",
    jobTitle: "MERN Stack Developer",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Mobile-First Design"],
    images: [],
  },
  Hackathon: {
    id: "hackathon",
    title: "Daimler Trucking Hackathon: Tech Assist / Reinforce",
    description:
      "Our team built the winning Daimler hackathon prototype to help fleet technicians follow repair procedures hands-free. It searched model-specific service information, parsed XML repair documentation into spoken steps, and captured timing and feedback data while technicians worked.",
    tech: [
      "React.js",
      "React Native",
      "AWS Lambda",
      "AWS Lex",
      "Custom Microservices",
      "react-native-tts",
      "react-native-voice",
      "XML Parsing",
      "Reverse Engineering",
      "Team Project",
    ],
    jobTitle: "Lead Application Developer",
    url: "The original cloud-based client app is no longer online.",
    timespan: "July 19-21, 2019",
    repo: "https://github.com/Foscat/TechAssist_Public",
    images: [
      {
        id: "h1",
        title: "Building with the team during the hackathon",
        alt: "Kyle Foster and Team Reinforce working together during the hackathon",
        src: "../images/hackathon/focus.jpg",
        caption: "",
      },
      {
        id: "h2",
        title: "Demonstrating voice parsing for the search flow",
        alt: "Kyle Foster demonstrating how the voice-to-text flow identifies search keywords",
        src: "../images/hackathon/chat-botting.jpg",
        caption: "",
      },
      {
        id: "h3",
        title: "Tech Assist prototype logo",
        alt: "Application logo for the Tech Assist app, featuring a microphone in the foreground and sound waves in the background.",
        src: "../images/hackathon/tech-assist-logo.jpg",
        caption: "",
      },
    ],
  },
  SidePro_1: {
    id: "layout-style-css",
    title: "Layout Style CSS",
    description:
      "I built Layout Style CSS as the responsive layout layer in the STE interface system. It provides reusable wrappers, sections, stacks, grids, sidebars, spacing utilities, and switchable layout personalities. ui-style-kit-css provides themes, and interactive-surface-css handles interaction states.",
    jobTitle: "CSS Library Author",
    timespan: "2026",
    tech: ["CSS", "Design Systems", "Responsive Layout", "npm", "GitHub Pages"],
    url: "https://foscat.github.io/Layout-Style-CSS/",
    repo: "https://github.com/Foscat/layout-style-css",
    images: [
      {
        id: "layout-style-1",
        title: "Layout Style CSS documentation and demo preview",
        alt: "Layout Style CSS documentation and responsive layout demo preview",
        src: "../images/sideProjects/layout-style-social-card.jpg",
        caption: "",
      },
    ],
  },
  SidePro_2: {
    id: "greenhouse",
    title: "Greenhouse Climate Controller",
    description:
      "I built the Greenhouse Climate Controller for a friend who needed more consistent growing conditions. A Raspberry Pi Zero running Python monitored temperature and humidity and controlled connected equipment using the configured target ranges.",
    jobTitle: "Software Developer",
    timespan: "1 day",
    tech: ["Python", "Raspberry Pi Sense HAT", "IoT", "Custom Hardware"],
    url: "Offline software built for Raspberry Pi Zero",
    repo: "https://github.com/Foscat/greenhouse",
    images: [
      {
        id: "g1",
        title: "Greenhouse control board",
        alt: "Greenhouse climate control board",
        src: "../images/sideProjects/greenhouse-controls.jpg",
        caption:
          "Temperature and humidity sensors feed readings into the Raspberry Pi. Relay-controlled outlets manage heaters, fans, humidifiers, dehumidifiers, vents, and lighting. Three profiles called Veg, Flower, and Final Flower define target ranges for different stages of growth. My father helped with the soldering and wiring.",
      },
      {
        id: "g2",
        title: "Greenhouse control board hooked up and operating",
        alt: "Greenhouse control board connected and running",
        src: "../images/sideProjects/greenhouse-hooked-up.jpg",
        caption: "",
      },
    ],
  },
  SidePro_3: {
    id: "d20",
    title: "D20 King",
    description:
      "I built D20 King for Dungeon Masters planning tabletop role-playing games, particularly Dungeons & Dragons. Starting with my MERN App Template with BCrypt, I developed campaign planning, organized notes, and structured story development.",
    jobTitle: "Software Engineer",
    timespan: "1 year",
    url: "",
    repo: "The repository is private to protect the underlying intellectual property.",
    images: [
      {
        id: "d1",
        title: "D20 King landing page",
        alt: "Screenshot of the D20 tabletop campaign creator website",
        src: "../images/sideProjects/d20-dashboard.png",
        caption:
          "I drew inspiration from the collaborative structure of GitHub repositories. Each Storybook contains Acts and Rooms that organize characters, locations, opponents, and treasures for a longer campaign.",
      },
    ],
  },
  SMU_1: {
    id: "gifFreak",
    title: "Gif Freak",
    description:
      "I built Gif Freak during my time at SMU. Using HTML, JavaScript, jQuery, AJAX, and the Giphy API, it displays up to 10 GIFs for a search term. Users can choose a preset search or add their own. I deployed it to GitHub Pages.",
    jobTitle: "Student Developer",
    timespan: "3 days",
    tech: ["HTML", "CSS", "jQuery", "AJAX", "Third-Party APIs"],
    url: "https://foscat.github.io/gif-buttons/",
    repo: "https://github.com/Foscat/gif-buttons",
    images: [
      {
        id: "gif1",
        title: "Original Gif Freak website",
        alt: "Screenshot of the original Gif Freak page",
        src: "../images/smu/gif-freak.png",
        caption: "",
      },
    ],
  },
  SMU_2: {
    id: "StockMemer",
    title: "Stock Memer",
    description:
      "Stock Memer was my first group project at SMU. It used live stock data to show Nasdaq company information and let users create memes tied to individual stocks. Memes and their stock associations were saved in Firebase. The meme generator integration no longer works because its API key expired.",
    url: "The deployed version is no longer active.",
    repo: "https://github.com/Foscat/Stock-Memer",
    jobTitle: "JavaScript Developer",
    tech: [
      "HTML",
      "JavaScript",
      "Third-Party APIs",
      "Bootstrap CSS",
      "Materialize",
      "AJAX",
      "Firebase",
      "Team Project",
    ],
    images: [
      {
        id: "s1",
        title: "Deployed version of the website",
        alt: "Screenshot of the Stock Memer website",
        src: "../images/smu/stock-memer.png",
        caption:
          "I worked primarily on API and database integration, while my teammates handled the interface and graph generation.",
      },
    ],
  },
  SMU_3: {
    id: "scion",
    title: "Scion Matches",
    description:
      "Scion Matches was my capstone project at SMU. We built a platform to help match Intended Parents and Gestational Carriers using survey responses. I developed the compatibility algorithm that compared responses and produced weighted scores to help users decide whom to connect with.",
    url: "The deployed version is no longer active.",
    repo: "https://github.com/justinkunz/scion/tree/master",
    jobTitle: "JavaScript Developer",
    timespan: "2 weeks",
    tech: ["React.js", "Express.js", "MongoDB", "Node.js", "Team Project"],
    images: [],
  },
};
