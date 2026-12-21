/**
 * @file src\assets\data\content\smu\index.js
 * @description Case-study sections describing the projects completed during the SMU coding bootcamp.
 * @module src\assets\data\content\smu\index
 */

import { BlockType } from "types/ui.types.js";
import diagrams from "./diagrams.js";
import imgObjs from "assets/images/smu";
import { EARLIER_WORK_COPY } from "../portfolioCopy.js";

/**
 * @description SMU – Page Section Data ------------------------------------------------------------ Academic projects demonstrating early-stage growth, teamwork, and problem-solving progression. /
 */

const smuSections = [
  {
    id: "smu-education",
    icon: "file-text",
    title: "SMU full-stack coding bootcamp",
    navLabel: "SMU Bootcamp",
    subtitle: "The projects I built while learning software development",
    isScroller: true,
    blocks: [
      {
        id: "smu-overview-text",
        title: "Learning to build applications",
        type: BlockType.RICH_TEXT,
        icon: "eye",
        content: [
          {
            type: "p",
            children: [{ type: "text", text: EARLIER_WORK_COPY.education.body }],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "I worked on " },
              { type: "em", text: "complete applications" },
              {
                type: "text",
                text: " that required planning, implementation, iteration, and debugging. I learned to think about how each part of a system worked and how to maintain it after the first demo.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🎓" },
              {
                type: "text",
                text: " These projects helped me move from learning syntax to building software that people could use.",
              },
            ],
          },
        ],
      },
    ],
  },

  /* ============================================================
     GIF FREAK
     ============================================================ */

  {
    id: "gif-freak",
    title: "Gif Freak",
    icon: "images",
    isScroller: true,
    blocks: [
      {
        id: "gif-freak-problem",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Working with live API responses",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Early in my education, I needed experience working with ",
              },
              { type: "strong", text: "third-party APIs" },
              {
                type: "text",
                text: " and asynchronous JavaScript in a working application.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I wanted to understand several things that happen when a UI depends on an external service.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Network latency and unexpected responses" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "UI updates triggered by asynchronous data" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Using external data in the interface" }],
              },
            ],
          },
        ],
      },
      {
        id: "gif-freak-image",
        type: BlockType.IMAGE_GALLERY,
        items: [imgObjs.freak],
      },
      {
        id: "gif-freak-solution",
        type: BlockType.RICH_TEXT,
        icon: "sparkles",
        title: "Building a GIF search application",
        content: [
          {
            type: "p",
            children: [{ type: "text", text: EARLIER_WORK_COPY.api.body }],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Each interaction requested GIFs from the API and updated the interface when results arrived. The application kept its state during the session, giving me experience with several development concepts.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Asynchronous request and response lifecycles" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Loading and empty states" }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Transforming API responses into displayable data" },
                ],
              },
            ],
          },
        ],
      },
      diagrams.gifSystemFlow,
      {
        id: "gif-freak-takeaways",
        type: BlockType.CARD_GRID,
        title: "What I learned building Gif Freak",
        subtitle: "Working with third-party APIs, asynchronous JavaScript, and user feedback.",
        items: [
          {
            id: "smu-kt-1",
            title: "API integration",
            subtitle: "Handling external data and API limits",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "This was my first hands-on ",
                  },
                  { type: "strong", text: "third-party API integration" },
                  {
                    type: "text",
                    text: ". I learned to work with API responses, plan for errors, and display results in a way users could understand.",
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
                        text: "Mapped API responses into UI data.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Handled unexpected responses and empty results.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Learned to validate external responses and consider fallback behavior.",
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
                    text: "The quality of the API integration affects what the user experiences.",
                  },
                ],
              },
            ],
            icon: "network",
          },
          {
            id: "smu-kt-2",
            title: "Asynchronous JavaScript",
            subtitle: "Keeping the interface responsive while requests are in progress",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Asynchronous requests changed how I approached UI state. I needed to keep the interface responsive while waiting for data.",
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
                        text: "Implemented loading, empty, and success states.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Managed updates from asynchronous requests and user input.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Practiced writing non-blocking JavaScript in a working interface.",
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
                    text: "Showing the request state helps users understand when the interface is waiting or finished.",
                  },
                ],
              },
            ],
            icon: "code",
          },
          {
            id: "smu-kt-3",
            title: "User interaction",
            subtitle: "Clear feedback after each user action",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Gif Freak taught me to make search results and loading states understandable. Users need to know what happened when they select or add a search term.",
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
                        text: "Made interactions respond to user actions.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Used visible state changes to clarify results.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Considered the user's experience alongside the functional requirements.",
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
                    text: "The interface should tell users what is happening through its behavior.",
                  },
                ],
              },
            ],
            icon: "message",
          },
        ],
      },
      {
        id: "gif-freak-improvements",
        type: BlockType.RICH_TEXT,
        title: "What I'd improve today",
        subtitle: "Changes I would make with the experience I have now.",
        icon: "shield-check",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "If I rebuilt Gif Freak today, I would strengthen its API handling, data storage, and component structure.",
              },
            ],
          },

          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Persistent data" },
                  {
                    type: "text",
                    text: " would use structured backend storage for saved searches, usage history, and rate-limit management.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "API error handling" },
                  {
                    type: "text",
                    text: " would include error boundaries, retries, and clear states when the third-party API fails.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Reusable components" },
                  {
                    type: "text",
                    text: " would have clearly defined state responsibilities.",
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
                text: "I would also review keyboard accessibility, loading states, and unnecessary re-renders to improve responsiveness.",
              },
            ],
          },

          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🛠️" },
              {
                type: "text",
                text: "The original GIF search still illustrates the core integration. I would build stronger error recovery and a maintainable component structure around it.",
              },
            ],
          },
        ],
      },
      {
        id: "gif-freak-links",
        type: BlockType.LINKS,
        items: [
          {
            title: "View Source Code",
            url: "https://github.com/Foscat/gif-buttons",
            icon: "code",
            ariaLabel: "Link to the Gif Freak code repository on GitHub",
            local: false,
            tooltip: "GitHub Repository",
          },
          {
            title: "View Live Demo",
            url: "https://foscat.github.io/gif-buttons/",
            icon: "code",
            ariaLabel: "Link to the live Gif Freak project",
            local: false,
            tooltip: "Live Project",
          },
        ],
      },
    ],
  },

  /* ============================================================
     STOCK MEMER
     ============================================================ */

  {
    id: "stock-memer",
    slug: "stock-memer",
    title: "Stock Memer",
    icon: "chart-bar",
    isScroller: true,
    blocks: [
      {
        id: "stock-memer-problem",
        type: BlockType.RICH_TEXT,
        title: "Making stock data easier to explore",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Financial data can be difficult to read for people who are unfamiliar with market reporting. We wanted to make stock information more approachable.",
              },
            ],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "This was also my first project involving " },
              { type: "strong", text: "team-based development" },
              {
                type: "text",
                text: ". We had to coordinate responsibilities, merge code, and integrate several parts of the application.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "👤" },
              {
                type: "text",
                text: " I learned how shared code requires clear communication and ownership.",
              },
            ],
          },
        ],
      },
      {
        id: "stock-memer-image",
        type: BlockType.IMAGE_GALLERY,
        items: [imgObjs.stocks],
      },
      {
        id: "stock-memer-solution",
        type: BlockType.RICH_TEXT,
        title: "Combining stock data and user-created memes",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.stocks.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "I was responsible for " },
              { type: "strong", text: "API integrations and Firebase persistence" },
              {
                type: "text",
                text: ", including how live stock data and user-generated content were retrieved, stored, and associated in the application.",
              },
            ],
          },
          {
            type: "pre",
            language: "js",
            text: `// Example responsibility
        fetchStockData(symbol)
          .then(storeSnapshot)
          .then(renderUI);`,
          },
        ],
      },
      diagrams.stockMemerFlow,
      {
        id: "stock-memer-takeaways",
        type: BlockType.CARD_GRID,
        title: "What I learned building Stock Memer",
        subtitle: "Integrating stock data and working in a shared project repository.",
        items: [
          {
            id: "sm-kt-1",
            title: "Team development",
            subtitle: "Code ownership, integration, and merge conflicts",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "This was my first shared repository with overlapping responsibilities. I quickly learned how changes in one part of the application could affect a teammate's work.",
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
                        text: "Kept changes scoped to reduce merge conflicts.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Communicated ownership and implementation timing.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Learned how unclear planning creates integration rework.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sm-kt-2",
            title: "API and database integration",
            subtitle: "Connecting stock APIs with records stored in Firebase",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built the flows that connected stock API responses to user-created content stored in Firebase. The application needed a consistent way to associate memes with market information.",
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
                        text: "Mapped external payloads into usable application data.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Kept stored user content separate from frequently changing stock data.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Identified where external APIs needed clear integration boundaries.",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "sm-kt-3",
            title: "Coordinating with teammates",
            subtitle: "Agreeing on the shared interfaces used during development",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "We divided development responsibilities and coordinated the interfaces between our work to avoid problems during integration.",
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
                        text: "Agreed on API contracts before combining features.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Clarified ownership for debugging and decisions.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Checked assumptions with teammates as development progressed.",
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
        id: "stock-memer-improvements",
        type: BlockType.RICH_TEXT,
        title: "What I'd improve today",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "If I rebuilt Stock Memer today, I would organize external data services and persistence more deliberately.",
              },
            ],
          },

          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Separate data services" },
                  {
                    type: "text",
                    text: " would handle market data ingestion, transformation, and delivery through defined contracts.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "API lifecycle management" },
                  {
                    type: "text",
                    text: " would use versioned adapters to replace deprecated providers.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Server-side caching" },
                  {
                    type: "text",
                    text: " and controlled refresh intervals would reduce unnecessary API requests.",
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
                text: "I would also agree on API contracts and code ownership earlier in the project, using reviews and shared documentation to make team integration easier.",
              },
            ],
          },

          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "📈" },
              {
                type: "text",
                text: " Those changes would make the project easier to maintain if more contributors or data providers were added.",
              },
            ],
          },
        ],
      },
      {
        id: "stock-memer-links",
        type: BlockType.LINKS,
        items: [
          {
            title: "View Source Code",
            url: "https://github.com/Foscat/Stock-Memer",
            icon: "code",
          },
        ],
      },
    ],
  },

  /* ============================================================
     SCION MATCHES
     ============================================================ */

  {
    id: "scion-matches",
    slug: "scion-matches",
    title: "Scion Matches",
    icon: "heart",
    isScroller: true,
    blocks: [
      {
        id: "scion-problem",
        type: BlockType.RICH_TEXT,
        title: "Making compatibility matching easier to review",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Matching Intended Parents with Gestational Carriers involves emotional, financial, and logistical considerations. The project addressed a process that relied heavily on manual reviews.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🤍" },
              {
                type: "text",
                text: " I wanted the matching results to be understandable because they could affect important decisions.",
              },
            ],
          },
        ],
      },
      {
        id: "scion-solution",
        type: BlockType.RICH_TEXT,
        title: "A weighted compatibility scoring algorithm",
        content: [
          {
            type: "p",
            children: [{ type: "text", text: EARLIER_WORK_COPY.capstone.body }],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The algorithm compared several weighted factors so the basis for a compatibility score could be explained.",
              },
            ],
          },
          {
            type: "pre",
            language: "js",
            text: `score =
          valuesMatch * 0.4 +
          expectationsAlign * 0.35 +
          logisticsFit * 0.25;`,
          },
        ],
      },
      diagrams.matchFlow,
      {
        id: "scion-links",
        type: BlockType.LINKS,
        items: [
          {
            title: "View Source Code",
            url: "https://github.com/justinkunz/scion/tree/master",
            tooltip: "GitHub Repository",
            icon: "code",
            rel: "noopener noreferrer",
          },
        ],
      },
      {
        id: "scion-takeaways",
        type: BlockType.CARD_GRID,
        title: "What I learned building Scion Matches",
        subtitle: "Developing business logic whose results can affect people's decisions.",
        items: [
          {
            id: "scion-takeaway-1",
            title: "Compatibility scoring",
            subtitle: "Turning survey responses into a consistent, understandable score",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I translated qualitative survey responses into a structured set of weighted scoring factors. The calculation needed to produce understandable and predictable results.",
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
                        text: "Normalized survey inputs into comparable factors.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Assigned weights based on the matching requirements.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Kept the basis for compatibility scores understandable.",
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            id: "scion-takeaway-2",
            title: "Owning the matching logic",
            subtitle: "Defining, implementing, and evaluating the core algorithm",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I owned the matching logic from interpreting the requirements through implementation, including how the calculation handled ties, edge cases, and ambiguous responses.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The project taught me to make important business rules explicit and testable, particularly when their results matter to users.",
                  },
                ],
              },
            ],
          },

          {
            id: "scion-takeaway-3",
            title: "Designing for sensitive user decisions",
            subtitle: "Handling survey information and matching results with care",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Because matching results could affect people's decisions, I considered how data was handled, how scores were explained, and how the rules could be maintained over time.",
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "inlineIcon", icon: "⚖️" },
                  {
                    type: "text",
                    text: "For a matching system, the reasoning behind a result matters to the people using it.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
Object.freeze(smuSections);
export default smuSections;
