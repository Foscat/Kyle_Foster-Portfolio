/**
 * @file src\assets\data\content\hackathon\index.js
 * @description Case-study sections for the Daimler hackathon prototype and subsequent mobile development.
 * @module src\assets\data\content\hackathon\index
 */

import { BlockType } from "types/ui.types.js";
import diagrams from "./diagrams.js";
import imageObjs from "assets/images/hackathon";
import { EARLIER_WORK_COPY } from "../portfolioCopy.js";

/**
 * @description Hackathon experience ------------------------------------------------------------ This file powers the Hackathon portfolio page using a data-driven approach. It is designed to work with: - Sticky Section Nav - AccordionList - InfoSection / ClickableImg / diagramDiagram components All UI layout should be derived from this data structure. /
 */

const hackathonSections = [
  {
    id: "overview",
    title: "How our team won",
    subtitle:
      "Our junior developer team won Daimler's 2019 hackathon by focusing on the needs of fleet technicians.",
    icon: "truck",
    isScroller: true,
    blocks: [
      {
        id: "overview-text",
        type: BlockType.RICH_TEXT,
        icon: "eye",
        title: "My experience at the hackathon",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "The 2019 Daimler Trucking Hackathon was one of my first opportunities to apply software development to an industry problem.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.hackathon.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We were competing against more experienced teams, so we focused on how mechanics worked and what would help them complete repairs.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Our team won the event.",
              },
            ],
          },
          {
            type: "p",
            children: [{ type: "text", text: EARLIER_WORK_COPY.mobilePrototype.body }],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The project later ended because of contract and organizational issues. It gave me experience in taking ownership of a product, planning delivery, and working with stakeholders.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The experience taught me to focus on solving the customer's problem and adapt when requirements change.",
              },
            ],
          },
        ],
      },
      {
        id: "overview-why-it-mattered",
        type: BlockType.CARD_GRID,
        title: "The repair problem and our approach",
        subtitle: "The needs of the technicians, the prototype, and my responsibilities.",
        items: [
          {
            id: "hackathon-who-it-served",
            title: "Who we built it for",
            subtitle: "Fleet technicians and repair teams",
            icon: "truck",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Technicians needed to follow repair steps while keeping their hands on their tools.",
                  },
                ],
              },
            ],
          },
          {
            id: "hackathon-problem-solved",
            title: "The problem",
            subtitle: "Repair instructions interrupted the work",
            icon: "warning",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Technicians had to switch between tools and documentation, slowing repairs and making it harder to capture consistent timing and feedback.",
                  },
                ],
              },
            ],
          },
          {
            id: "hackathon-solution",
            title: "Our prototype",
            subtitle: "Hands-free repair guidance",
            icon: "sparkles",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "We built a voice-guided assistant that read instructions aloud, recorded progress, and worked with existing shop equipment.",
                  },
                ],
              },
            ],
          },
          {
            id: "hackathon-what-i-owned",
            title: "My responsibilities",
            subtitle: "Voice-command development and mobile implementation",
            icon: "microphone",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I helped build the original prototype, then became the sole developer after the event and rebuilt it as a React Native mobile application.",
                  },
                ],
              },
            ],
          },
          {
            id: "hackathon-what-changed",
            title: "The result",
            subtitle: "A winning prototype and a follow-on mobile project",
            icon: "map",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Our team won the Daimler event. I continued working on the application and gained experience in product ownership, architecture, and development under time constraints.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "overview-links",
        type: BlockType.LINKS,
        items: [
          {
            id: "org-event-link",
            title: "See Event Info",
            url: "https://www.eventbrite.com/e/mobilityx-hr-hackathon-presented-by-daimler-financial-services-tickets-49355982071",
            icon: "receipt",
            ariaLabel: "View the original event information",
            local: false,
            isScroller: false,
          },
          {
            id: "overview-tech-assist-link",
            title: "View Tech Assist Build",
            url: "https://github.com/Foscat/TechAssist_Public",
            icon: "microphone",
            ariaLabel: "View the post-hackathon mobile app project",
            local: false,
            isScroller: false,
          },
        ],
      },
      {
        id: "overview-image",
        type: BlockType.IMAGE_GALLERY,
        title: "Working with Team Reinforce",
        icon: "message",
        items: [imageObjs.focused],
      },
    ],
  },
  {
    id: "reinforce",
    slug: "reinforce",
    title: "Reinforce App",
    navLabel: "Reinforce App",
    subtitle: "A voice-powered repair assistant for hands-busy technicians.",
    icon: "truck",
    isScroller: true,
    blocks: [
      {
        id: "problem-statement",
        type: BlockType.RICH_TEXT,
        title: "Repair instructions during hands-on work",
        icon: "warning",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "The technicians had to read instructions from screens and paper while carrying out mechanical repairs.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Referencing separate repair materials interrupted the work and could lead to inconsistencies in how technicians followed procedures.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Hands moved between tools, screens, and documentation.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Technicians could follow steps inconsistently." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Timing data lacked reliable information for individual steps.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Daimler also wanted to capture feedback from experienced technicians and use it to improve repair procedures.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Submitting feedback was difficult." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Suggestions were not clearly linked to repair performance.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Process improvements needed better performance data." },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We wanted the assistant to meet four practical requirements.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Guide technicians hands-free." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Record timing data for individual steps." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Make it easy to submit repair feedback." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Use existing shop equipment." }],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "Our goal was to help technicians follow repairs and collect better data without increasing the equipment or steps required.",
              },
            ],
          },
        ],
      },
      {
        id: "team-photo",
        type: BlockType.IMAGE_GALLERY,
        title: "Meet Team Reinforce",
        items: [imageObjs.groupPhoto],
      },
      {
        id: "the-solution",
        type: BlockType.RICH_TEXT,
        title: "Building a voice-guided assistant",
        icon: "sparkles",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "We built a voice-operated assistant that guided technicians through repairs hands-free.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.repair.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We assembled the prototype from several modular components.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "A backend based on my MERN starter template." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "An XML parser for Daimler's service documentation.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "An AWS Lambda function for step progression and timing data.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I was primarily responsible for interpreting spoken commands.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Recognize the technician's speech." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Convert the intended action into a structured command.",
                  },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Route the command to the backend API." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Return the next step through text-to-speech.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "That gave us a repeating interaction flow.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Listen → interpret → execute → respond → track progress.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "This workflow kept technicians focused on the repair while the application recorded timing and progress.",
              },
            ],
          },
        ],
      },
      {
        id: "group-collaboration",
        type: BlockType.IMAGE_GALLERY,
        title: "Working together on the prototype",
        items: [imageObjs.chatbotting],
      },
      diagrams.repairWorkflow,

      {
        id: "focused-collaboration",
        type: BlockType.IMAGE_GALLERY,
        title: "Voice-command integration",
        items: [
          {
            ...imageObjs.focused,
            id: "hack_focused_collaboration_img",
            caption: "Team Reinforce reviewing the voice-command integration during the hackathon.",
          },
        ],
      },
      diagrams.voiceCommands,
      {
        id: "outcome-text",
        title: "What the prototype achieved",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "The prototype demonstrated hands-free repair guidance with progress tracking.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Technicians could follow an entire procedure by voice while the application recorded progress and individual step times.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Fewer interruptions while following repair instructions.",
                  },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Consistent guidance through individual steps." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Recorded repair timing and progress." }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The application also let technicians suggest procedure improvements while carrying out repairs.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We focused on fitting the way technicians already worked. The prototype addressed Daimler's requirements using existing hardware.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The team won the hackathon with a working prototype that addressed the repair workflow and timing requirements.",
              },
            ],
          },
        ],
      },
      {
        id: "winners-circle",
        type: BlockType.IMAGE_GALLERY,
        title: "Team Reinforce after the win",
        items: [imageObjs.check],
      },
    ],
  },
  {
    id: "tech_assist",
    slug: "tech-assist",
    title: "Post-hackathon development (Tech Assist)",
    subtitle: "Turning the winning prototype into a mobile application for repair shops.",
    icon: "smartphone",
    isScroller: true,
    blocks: [
      {
        id: "transition-text",
        type: BlockType.RICH_TEXT,
        title: "Continuing the project",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "After the hackathon, we continued the prototype under the name Reinforce (Tech Assist).",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I became the sole developer responsible for turning the proof of concept into a mobile application.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Daimler's requirements expanded as we planned the next version.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Native deployment for iOS and Android." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Offline-first operation in low-connectivity warehouses.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Efficient processing of large, nested XML repair instructions.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Backend support for hundreds of repairs across truck models.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The XML documentation was more complex than the original prototype could handle.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Nested procedures, sub-procedures, and grouped steps.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Cross-referenced instruction blocks shared across repairs.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Conditional branches for model-specific variations.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Metadata for timing, safety information, and required tools.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Parsing the XML in memory was too demanding for mobile use. I refactored the process to produce normalized instruction data that the app could query efficiently, including during offline use.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Moved core logic into modular microservices." }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Rebuilt the application around mobile requirements." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Redesigned step coordination for technicians' repair workflows.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "Developing the mobile version required longer-term decisions about performance, deployment, and maintainability.",
              },
            ],
          },
        ],
      },
      {
        id: "development-challenges",
        type: BlockType.RICH_TEXT,
        title: "Mobile development and XML processing",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "I worked with Daimler stakeholders to refine the requirements and architecture for the mobile application.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Planning sessions clarified the operating environment, performance needs, and expected scale.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I selected ",
              },
              {
                type: "strong",
                children: [{ type: "text", text: "React Native" }],
              },
              {
                type: "text",
                text: " to build a single application for iOS and Android and continue iterating quickly.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "One of the most involved tasks was rebuilding the XML processing pipeline.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Ported the Python XML parsing logic to JavaScript." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Moved parsing into its own server-side microservice.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Expanded the parser to identify the correct file among more than 500 instruction sets for five truck types.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Built keyword matching from technician speech to find the intended repair procedure.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The revised request flow worked in four steps.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "A technician requests a service by voice." }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "The backend finds the appropriate XML instruction file." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The microservice parses and organizes the instruction set.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The application reads each step aloud.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "These components connected spoken requests, document matching, and repair instructions in a single voice-driven workflow.",
              },
            ],
          },
        ],
      },
      /**
       * @description Tech Assist Logo Image
       */
      {
        id: "tech-assist-logo",
        type: BlockType.IMAGE_GALLERY,
        title: "Tech Assist branding",
        items: [imageObjs.taLogo],
      },
      {
        id: "tech-assist-outcome-text",
        type: BlockType.RICH_TEXT,
        title: "Where the project ended",
        icon: "map",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "The project ended before we reached production deployment.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We made progress on requirements, architecture, and the mobile application. Contract and organizational issues brought development to an end.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I learned how important clearly defined agreements are when technical responsibilities and business decisions overlap.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Define the terms of technical ownership." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Establish decision-making authority." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Align responsibilities and expectations among stakeholders.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The project gave me experience in React Native, microservices, offline-first architecture, and processing large sets of structured documents.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "I took away a better understanding of both product development and the agreements needed to sustain it.",
              },
            ],
          },
        ],
      },
    ],
  },
];
Object.freeze(hackathonSections);
export default hackathonSections;
