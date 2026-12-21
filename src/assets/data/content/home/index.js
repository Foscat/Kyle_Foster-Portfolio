/**
 * @file src\assets\data\content\home\index.js
 * @description Structured portfolio overview, career highlights, project summaries, and contact destinations.
 * @module src\assets\data\content\home\index
 */

import { BlockType, PageRoute } from "types/ui.types.js";
import diagrams from "./diagrams.js";
import sideProjectSocialCards from "assets/images/sideProjects/socialCards";

const homeSections = [
  {
    id: "hero",
    slug: "hero",
    icon: "code",
    title: "About me",
    subtitle:
      "I build React and TypeScript applications, configurable business platforms, and reusable interface libraries for real product workflows.",
    isScroller: true,
    blocks: [
      {
        id: "hero-overview",
        title: "My background",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "I'm a " },
              { type: "strong", text: "senior software engineer and platform architect" },
              {
                type: "text",
                text: " based in Wills Point, Texas. I design interfaces and application structures around the way users work and the business rules they need to follow.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I have worked on production applications and rapid prototypes. I built an education platform used in live classrooms, delivered a winning hackathon prototype, and use my side projects to explore ",
              },
              { type: "em", text: "practical constraints" },
              {
                type: "text",
                text: " such as hardware integration, session continuity, and larger content models. Those projects inform the software I build today.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "👨‍🔬" },
              {
                type: "text",
                text: " I start with the problem and validate the design against how the software will be used.",
              },
            ],
          },
        ],
      },
      {
        id: "hero-proof-strip",
        title: "Selected experience",
        type: BlockType.CARD_GRID,
        columns: 2,
        items: [
          {
            id: "hero-proof-sole-frontend-engineer",
            title: "Sole frontend engineer",
            subtitle: "Production education platform",
            icon: "building",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Led frontend architecture and delivery for a React platform used by students and teachers.",
                  },
                ],
              },
            ],
          },
          {
            id: "hero-proof-browser-ide-workflows",
            title: "Browser IDE and grading",
            subtitle: "Zero-install coding and classroom evaluation",
            icon: "code",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Built browser-based editors and integrated grading tools for classroom use.",
                  },
                ],
              },
            ],
          },
          {
            id: "hero-proof-daimler-hackathon",
            title: "Daimler Trucking Hackathon winner",
            subtitle: "Austin, Texas",
            icon: "star",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Helped build the winning voice-guided repair prototype around technicians' daily work.",
                  },
                ],
              },
            ],
          },
          {
            id: "hero-proof-reusable-systems-docs",
            title: "Reusable libraries and technical documentation",
            subtitle: "Shared frontend standards",
            icon: "file-text",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Created reusable frontend patterns and documentation to improve consistency across application features.",
                  },
                ],
              },
            ],
          },
        ],
      },
      diagrams.engineeringFlow,
    ],
  },
  {
    id: "professional",
    slug: "professional-work",
    title: "CodeStream Studios",
    subtitle: "Senior React / Frontend Engineer at CodeStream Studios LLC (2019-2025)",
    icon: "building",
    isScroller: true,
    blocks: [
      {
        id: "professional-codestream",
        title: "CodeStream Online Studio",
        subtitle: "Senior React / Frontend Engineer | 2019-2025",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "At CodeStream Studios, I built a ",
              },
              { type: "strong", text: "production education platform" },
              {
                type: "text",
                text: " for students, teachers, and organizations. It supported live and self-paced learning, lesson delivery, grading, classrooms, and administration.",
              },
            ],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "I was the " },
              { type: "em", text: "sole frontend engineer" },
              {
                type: "text",
                text: ", responsible for the interface from requirements through release. I developed the browser IDE, organization and classroom permissions, virtual classroom tools, grading, reporting, and admin dashboards.",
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
                    text: "Zero-install three-panel IDE for web and Python projects",
                  },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Organization-scoped permissions and licensing" }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Integrated grading and bug tracking that forwarded app issues to developers",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "professional-key-features",
        type: BlockType.CARD_GRID,
        title: "Platform features",
        subtitle: "Systems that supported teachers, students, and growing programs.",
        items: [
          {
            id: "pro-grading",
            title: "Teacher tools",
            subtitle: "Grading and feedback within the classroom",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers could review projects, assign scores, write feedback, and see student progress in one classroom workflow.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Secure project inspection and code execution" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Inline feedback and grades" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Exportable classroom reports" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "text", text: "Teachers can complete a review within the application." },
                ],
              },
            ],
            icon: "chart-bar",
            url: `${PageRoute.PROFESSIONAL}/#grades-and-reports`,
            ariaLabel: "View Teacher Tools Section",
          },
          {
            id: "pro-organizations",
            title: "Organizations and licensing",
            subtitle: "Roles and licensing across multiple schools",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The licensing and role model supported individual classrooms and multiple-school deployments, with permissions scoped to each organization.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Scoped Student, Teacher, and Admin roles" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Seat and curriculum access enforcement" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent access rules across features" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The same role model supports different organizations.",
                  },
                ],
              },
            ],
            icon: "user",
            url: `${PageRoute.PROFESSIONAL}/#organizations`,
            ariaLabel: "View Organizations and Licensing Section",
          },
          {
            id: "pro-editor",
            title: "Three-panel browser IDE",
            subtitle: "Browser coding for web and Python projects",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built a zero-install IDE so students and teachers could work on web and Python projects from the browser.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Instructions, code, and output visible together" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Live code execution and cloud persistence" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Browser access without local installation" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Students can read their lesson and run code in the same workspace.",
                  },
                ],
              },
            ],
            icon: "code",
            url: `${PageRoute.PROFESSIONAL}/#panel-editor`,
            ariaLabel: "View 3 Panel Browser-Based IDE Section",
          },
        ],
      },
      diagrams.platformDesign,
      {
        id: "professional-learn-more",
        title: "CodeStream project links",
        type: BlockType.LINKS,
        items: [
          {
            id: "pro-case-study",
            title: "View CodeStream Case Study",
            url: PageRoute.PROFESSIONAL,
            icon: "layers",
            size: "md",
            ariaLabel: "View CodeStream Case Study",
            local: true,
          },
          {
            id: "pro-website-link",
            title: "Visit CodeStream Studios Website",
            url: "https://codestreamonlinestudio.com",
            icon: "monitor",
            size: "md",
            ariaLabel: "Visit CodeStream Studios Website",
            local: false,
          },
        ],
      },
    ],
  },
  {
    id: "hackathon",
    title: "Daimler Trucking Hackathon",
    isScroller: true,
    icon: "star",
    blocks: [
      {
        id: "hackathon-overview",
        title: "The hackathon",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "In 2019, I participated in the " },
              { type: "strong", text: "Daimler Trucking Hackathon" },
              {
                type: "text",
                text: " in Austin, Texas. Teams were asked to improve vehicle repair processes under tight time constraints.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I joined a team of junior developers. We focused on the working conditions and needs of repair technicians.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🏆" },
              {
                type: "text",
                text: "Our team won in a field of more than 20 teams, including more experienced developers.",
              },
            ],
          },
        ],
      },
      {
        id: "hackathon-key-features",
        title: "Prototype features",
        subtitle: "How we addressed the repair workflow during the hackathon.",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "h-kf-mvp-solution",
            title: "Voice-guided repair prototype",
            subtitle: "Step-by-step instructions for fleet technicians",
            icon: "microphone",
            url: `${PageRoute.HACKATHON}/#reinforce`,
            local: true,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "We built a hands-free repair assistant around the way technicians carry out mechanical work. It delivered instructions without requiring them to stop and use a screen.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Spoken step-by-step repair instructions" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Repair timing and progress tracking" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fewer interruptions during repairs" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The prototype addressed the needs we observed in the repair workflow.",
                  },
                ],
              },
            ],
          },
          {
            id: "h-kf-voice-interface",
            title: "Hands-free voice interface",
            subtitle: "Voice controls for technicians working with both hands.",
            icon: "microphone",
            accent: "success",
            url: `${PageRoute.HACKATHON}/#hackathon-solution`,
            local: true,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "We used voice interaction so technicians could follow instructions while working without opening a separate device.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  { type: "li", children: [{ type: "text", text: "Spoken repair guidance" }] },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Uses existing hardware" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Interaction designed around shop conditions" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The interface was designed to fit the technician's physical work environment.",
                  },
                ],
              },
            ],
          },
          {
            id: "h-kf-post-hackathon",
            title: "Post-hackathon mobile development",
            subtitle: "Continuing the winning prototype as an iOS and Android application.",
            icon: "smartphone",
            accent: "warning",
            url: `${PageRoute.HACKATHON}/#tech_assist`,
            local: true,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "After the event, I became the sole engineer responsible for converting the web prototype into a mobile application. I refactored the repair flow and expanded the architecture to meet mobile requirements.",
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
                        text: "Refactored the voice-guided repair flow",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Moved to React Native for iOS and Android",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Expanded the parser to process more than 500 instruction sets across five truck types",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Moved complex processing to a microservice to address mobile memory limits",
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
                    text: "I learned how the requirements change when a prototype becomes a mobile product.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "hackathon-learn-more",
        title: "Hackathon project links",
        type: BlockType.LINKS,
        items: [
          {
            id: "hackathon-article-link",
            title: "View Hackathon Case Study",
            url: PageRoute.HACKATHON,
            isScroller: false,
            local: true,
            icon: "code",
          },
        ],
      },
    ],
  },
  {
    id: "side-projects",
    slug: "side-projects",
    title: "Side Projects",
    icon: "gauge",
    isScroller: true,
    blocks: [
      {
        id: "sp-projects-overview",
        title: "My side projects",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I use side projects to explore new tools and patterns and solve ",
              },
              { type: "strong", text: "practical problems" },
              { type: "text", text: " outside client or company requirements." },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I've worked on Raspberry Pi automation, reusable UI libraries, encryption, and campaign planning. I handle the technology choices, implementation, and iteration.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Hardware and software integration" }],
              },
              { type: "li", children: [{ type: "text", text: "Algorithm experiments" }] },
              {
                type: "li",
                children: [{ type: "text", text: "Project development and maintenance" }],
              },
            ],
          },
        ],
      },
      {
        id: "sp-focus-areas",
        type: BlockType.CARD_GRID,
        title: "Areas of work",
        subtitle: "The types of engineering I practice through side projects.",
        icon: "locate",
        items: [
          {
            id: "sp-agile-robust-programs",
            title: "Rapid prototyping and application structure",
            subtitle: "Testing new ideas on reusable foundations",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I use side projects to explore full-stack architecture and test application structure.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Rapid prototyping with my MERN template" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent application structure" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Reusing lessons in later professional work" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The starter helps me test ideas without rebuilding application foundations.",
                  },
                ],
              },
            ],
            icon: "layers",
          },
          {
            id: "sp-practical-applications",
            title: "Software for practical problems",
            subtitle: "Building software around real operating conditions",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "My hardware-integrated projects required me to account for physical limits, reliability, and how the system would actually be used.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Software and hardware integration" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Testing under operating conditions" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Design shaped by physical constraints" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Working software for a practical need",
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
                    text: "Hardware constraints influenced the control logic and system design.",
                  },
                ],
              },
            ],
            icon: "contrast",
          },
          {
            id: "sp-full-sdlc-experiance",
            title: "Owning the full development process",
            subtitle: "Requirements, implementation, release, and maintenance",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Side projects have given me experience handling the work from initial requirements to deployment and ongoing maintenance.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Requirements and solution planning" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Application implementation and deployment" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Maintenance and iteration" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Responsibility throughout the development process",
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
                    text: "Working through each phase helps me understand the trade-offs in my decisions.",
                  },
                ],
              },
            ],
            icon: "layers",
          },
        ],
      },
      {
        id: "sp-programs-of-note",
        type: BlockType.CARD_GRID,
        title: "Selected side projects",
        subtitle: "Software and libraries I've developed and maintained.",
        icon: "file-text",
        items: [
          {
            id: "sp-interactive-surface",
            title: "Interactive Surface CSS",
            subtitle: "CSS interaction states, motion, and depth for different frontend frameworks",
            icon: "palette",
            url: `${PageRoute.SIDE_PROJECTS}/#interactive-surface-css`,
            isScroller: false,
            previewImage: sideProjectSocialCards.interactiveSurface,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built an open-source CSS library for interactive surfaces, with shared state styling, depth, and motion. Its utility classes work with standard HTML elements across frontend stacks.",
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
                        text: "Utility classes for interaction-based depth and motion",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Hover, focus, active, and disabled states",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Reduced-motion and high-contrast support",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sp-ui-style-kit-css",
            title: "UI Style Kit CSS",
            subtitle: "20 UI styles and 25 color schemes using shared semantic roles",
            icon: "palette",
            url: `${PageRoute.SIDE_PROJECTS}/#ui-style-kit-css`,
            isScroller: false,
            previewImage: sideProjectSocialCards.uiStyleKit,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "This npm package lets teams choose from 20 UI styles and 25 color schemes while retaining the same interface markup.",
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
                        text: "20 UI styles with distinct visual treatments",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "25 color schemes that use the shared style system",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Installable through npm",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sp-enigma",
            title: "Enigma",
            subtitle: "Private, zero-storage message encryption in the browser and server",
            icon: "lock",
            url: `${PageRoute.SIDE_PROJECTS}/#enigma`,
            isScroller: false,
            previewImage: sideProjectSocialCards.enigma,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built a private message-encryption application that keeps plaintext and passphrases in browser memory. Its server receives encrypted envelope data.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "No message storage between operations" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Browser encryption and a private server transformation before sharing",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Deployed from a private repository on Render" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sp-mern-template",
            title: "MERN App Template with Authentication",
            subtitle: "A MERN starter with authentication and deployment scripts",
            icon: "lock",
            url: `${PageRoute.SIDE_PROJECTS}/#mern-template`,
            isScroller: false,
            previewImage: sideProjectSocialCards.mernTemplate,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built a MERN template with authentication and deployment scripts so a new application can begin with its main structure and session handling in place.",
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
                        text: "Deployment guides and scripts for supported cloud platforms.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Authentication routes with JWT, password hashing, and MongoDB schema scaffolding.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Generates JSDoc2md documentation for the application code.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sp-layout-style-css",
            title: "Layout Style CSS",
            subtitle: "Reusable wrappers, grids, stacks, sidebars, and switchable layouts.",
            icon: "layers",
            url: `${PageRoute.SIDE_PROJECTS}/#layout-style-css`,
            isScroller: false,
            previewImage: sideProjectSocialCards.layoutStyle,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "layout-style-css handles responsive page structure. ui-style-kit-css manages themes and visual paint, and interactive-surface-css handles interaction states.",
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
                        text: "Shared wrappers, sections, stacks, grids, sidebars, clusters, panes, and spacing",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Switchable layout personalities using the same components",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Published on npm with documentation and a live demo.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "sp-learn-more",
        title: "Side project links",
        type: BlockType.LINKS,
        items: [
          {
            id: "sp-explore-side-projects",
            title: "View Side Projects",
            url: `${PageRoute.SIDE_PROJECTS}`,
            icon: "gauge",
          },
          {
            id: "sp-github-profile",
            title: "View GitHub Profile",
            url: "https://github.com/Foscat",
            icon: "network",
          },
        ],
      },
    ],
  },
  {
    id: "education",
    slug: "education",
    title: "Education and early projects",
    subtitle: "The training and projects that started my career in software development.",
    icon: "file-text",
    isScroller: true,
    blocks: [
      {
        id: "ed-smu-experience",
        title: "My time at SMU",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "My training at " },
              { type: "strong", text: "Southern Methodist University" },
              {
                type: "text",
                text: " introduced me to web development, APIs, collaborative work, and building applications.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "During the bootcamp, I learned to build working software, collaborate with other developers, and take responsibility for technical decisions.",
              },
            ],
          },
        ],
      },
      {
        id: "ed-notable-projects",
        title: "Bootcamp projects",
        subtitle: "API integration, team projects, and matching logic.",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "ed-np-driven-interfaces",
            title: "API-driven interfaces",
            subtitle: "Loading and displaying external data in an interactive application",
            icon: "api",
            url: `${PageRoute.EDUCATION}/#gif-freak`,
            isScroller: false,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "My early projects focused on working with third-party APIs and asynchronous data in browser interfaces.",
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
                        text: "Designed loading, error, and success states",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Built data-driven interface elements",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Learned to manage the state of asynchronous requests",
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            id: "ed-np-collaborative-development",
            title: "Collaborative development",
            subtitle: "Working in a shared codebase with other developers",
            icon: "users",
            url: `${PageRoute.EDUCATION}/#stock-memer`,
            isScroller: false,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Team projects introduced shared responsibility for the code, integrations, and application interfaces.",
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
                        text: "Clarified frontend and backend responsibilities",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Divided work and coordinated integration",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Learned how shared decisions affect the application",
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            id: "ed-np-matching-algorithms",
            title: "Matching algorithms",
            subtitle: "Translating survey responses into weighted scores",
            icon: "network",
            url: `${PageRoute.EDUCATION}/#scion-matches`,
            isScroller: false,
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "My capstone focused on a compatibility algorithm for matching Intended Parents and Gestational Carriers.",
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
                        text: "Translated survey responses into weighted inputs",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Worked toward understandable and predictable scoring",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Modeled data from qualitative requirements",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "ed-learn-more",
        title: "Education project links",
        type: BlockType.LINKS,
        items: [
          {
            id: "ed-explore-smu-projects",
            title: "View SMU Projects",
            url: `${PageRoute.EDUCATION}`,
            icon: "file-text",
          },
        ],
      },
    ],
  },
  {
    id: "approach",
    slug: "approach",
    title: "My development approach",
    subtitle: "How I work from requirements through release.",
    icon: "chart-bar",
    isScroller: true,
    blocks: [
      {
        id: "approach-summary",
        title: "From problem to working software",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Across client work, hackathons, and side projects, I start by clarifying what the software needs to do. I design the application around those requirements and keep testing it as it develops.",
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
                    text: "Identify who uses the software and where their current process breaks down.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Define the system and its responsibilities around the requirements.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Test behavior, improve edge cases, and keep the implementation maintainable.",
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
                text: "I want the software to support the user's work as its requirements and scope grow.",
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "cta",
    slug: "contact",
    title: "Let's connect",
    subtitle: "I'm open to senior engineering roles and project collaborations.",
    icon: "send",
    isScroller: true,
    blocks: [
      {
        id: "cta-get-in-touch",
        title: "Get in touch",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "If you're looking for an engineer who can " },
              { type: "strong", text: "own UI architecture" },
              {
                type: "text",
                text: ", build full-stack products, and work closely with product and engineering teams, I'd like to hear about the role or project.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I'm interested in remote senior frontend and React roles, product development, and consulting conversations.",
              },
            ],
          },
        ],
      },
      {
        id: "cta-contact-links",
        type: BlockType.LINKS,
        items: [
          {
            id: "cta-contact-me",
            title: "Open Contact Form",
            url: PageRoute.CONTACT,
            icon: "mail",
            tooltip: "View contact page",
          },
          {
            id: "cta-download-resume",
            title: "Open Resume Preview",
            resumePreview: true,
            icon: "download",
            tooltip: "Open resume preview and download a PDF",
          },
        ],
      },
    ],
  },
];
Object.freeze(homeSections);
export default homeSections;
