/**
 * @file diagrams.js
 * @description Product-story diagrams for projects completed through SMU.
 * @module assets/data/content/smu/diagrams
 */

import {
  diagramConfig,
  diagram,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  gifSystemFlow: {
    id: "diagram-gif-freak-system-flow",
    type: "diagram",
    title: "GIF Freak - Search and Render Lifecycle",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Input["Search input"]
  direction TB
  User(["User"]) --> Query["Enter search query"]
  Query --> Valid{"Valid input?"}
  Valid -->|No| Prompt["Input guidance"]
  Prompt -. revise .-> Query
end

subgraph Request["Giphy request"]
  direction TB
  Loading["Set loading state"] --> Fetch["Async API request"]
  Fetch --> Giphy["Giphy API"]
  Giphy --> OK{"Request successful?"}
  OK -->|No| Failure["Request error and retry"]
  OK -->|Yes| Normalize["Normalize GIF results"]
end

subgraph Result["Gallery state"]
  direction TB
  Found{"GIFs found?"}
  Found -->|Yes| Gallery["Render gallery"]
  Found -->|No| Empty["Empty state"]
end

Input -->|Valid query| Request
Request -->|Response results| Result
Result -. refine search .-> Input
Request -. retry .-> Input
class User layerPresentation
class Giphy layerExternal`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Query["Search query"] --> Valid{"Valid?"}
Valid -->|No| Query
Valid -->|Yes| Load["Loading"]
Load --> API["Giphy request"]
API --> OK{"Request OK?"}
OK -->|No| Query
OK -->|Yes| Normalize["GIF results"]
Normalize --> Found{"GIFs found?"}
Found -->|Yes| Gallery["GIF gallery"]
Found -->|No| Query`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "GIF Freak treats search as a stateful lifecycle rather than a direct UI-to-API line. The client validates input, exposes loading state, normalizes a successful Giphy response, and gives empty or failed requests explicit recovery paths before rendering the gallery.",
          },
        ],
      },
    ],
  },
  stockMemerFlow: {
    id: "diagram-stock-memer-architecture",
    type: "diagram",
    title: "Stock Memer - Market and Meme Flow",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Symbol["Stock symbol"] --> Fetch["Market API"]
Fetch --> Data{"Data available?"}
Data -->|No| Symbol
Data -->|Yes| State["App state"]
State --> Chart["Chart"]
Chart --> Meme["Compose meme"]
Meme --> Ready{"Save ready?"}
Ready -->|No| Meme
Ready -->|Yes| Saved[("Firebase")]
Saved --> Gallery["Saved gallery"]
Gallery -. reopen .-> State`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Market["Market data"]
  direction TB
  User(["User"]) --> Symbol["Stock symbol"]
  Symbol --> API["Stock data API"]
  API --> Normalize["Normalize market response"]
  Normalize --> Available{"Data available?"}
  Available -->|No| Guidance["Input or request guidance"]
  Guidance -. retry .-> Symbol
end

subgraph Compose["Chart and meme"]
  direction TB
  State["Central state store"] --> Chart["Market chart"]
  Chart --> Meme["Compose meme"]
  Meme --> Ready{"Ready to save?"}
  Ready -->|No| Meme
end

subgraph Persistence["Saved content"]
  direction TB
  Firebase[("Firebase database")] --> Gallery["Saved meme gallery"]
end

Market -->|Market context| Compose
Compose -->|Completed meme| Persistence
Persistence -. reopen .-> Compose
class User layerPresentation
class API layerExternal
class Firebase datastore`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Stock Memer combines two related flows: market data is validated and normalized for the chart experience, while the resulting context feeds meme composition and persistence. Missing market data returns to the input path, and saved memes can be reopened through the central application state.",
          },
        ],
      },
    ],
  },
  matchFlow: {
    id: "diagram-scion-algorithm-flow",
    type: "diagram",
    title: "Compatibility Engine Architecture",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Intake["Survey intake"]
  direction TB
  Survey["Survey response"] --> Validate{"Answers complete?"}
  Validate -->|No| Missing["Request missing answers"]
  Missing -. complete .-> Survey
end

subgraph Engine["Scoring engine"]
  direction TB
  Normalize["Normalize responses"] --> Features["Feature vectors"]
  Features --> Weight["Weighted compatibility factors"]
  Weight --> Aggregate["Aggregate score"]
  Aggregate --> Threshold{"Meets threshold?"}
end

subgraph Review["Match review"]
  direction TB
  Ranking["Ranked matches"] --> Human["Human review"]
  Explanation["Score explanation"] --> Human
  Human --> Refine["Refine survey inputs"]
end

Intake -->|Complete responses| Engine
Engine -->|Scores and threshold outcome| Review
Review -. refine inputs .-> Intake
class Survey layerPresentation
class Features,Aggregate layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Survey["Survey answers"] --> Ready{"Complete?"}
Ready -->|No| Survey
Ready -->|Yes| Normalize["Normalize"]
Normalize --> Weights["Weighted factors"]
Weights --> Score["Compatibility score"]
Score --> Threshold{"Meets threshold?"}
Threshold -->|Yes| Rank["Rank matches"]
Threshold -->|No| Review["Review results"]
Rank --> Review
Review -. refine .-> Survey`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The compatibility engine validates survey completeness before normalizing responses into weighted features. Its aggregate produces both ranked candidates and an explanation, while threshold and human-review paths make weak matches visible and allow the underlying survey inputs to be refined.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams);
