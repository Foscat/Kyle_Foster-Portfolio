/**
 * @file diagrams.js
 * @description Home-page diagram block definitions used by section data composition.
 * @module assets/data/content/home/diagrams
 */

import {
  diagramConfig,
  resolveDiagram,
  diagram,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  engineeringFlow: {
    id: "hero-engineering-flow",
    title: "Engineering Process",
    type: "diagram",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Problem["Business need"] --> Rules["Domain rules"]
Rules --> Framed{"Problem clear?"}
Framed -->|No| Refine["Refine scope"]
Refine -. revisit .-> Problem
Framed -->|Yes| Design["Design"]
Design --> Build["Build"]
Build --> Verify{"Checks pass?"}
Verify -->|No| Build
Verify -->|Yes| Release["Release"]
Release --> Feedback["Observe"]
Feedback -. learn .-> Problem`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Discover["1. Discover"]
  direction TB
  Problem["Business problem"] --> Constraints["Domain rules and constraints"]
  Constraints --> Framed{"Problem framed?"}
  Framed -->|No| Research["Research and reframe"]
  Research -. refine .-> Problem
  Framed -->|Yes| Criteria["Acceptance criteria"]
end

subgraph Deliver["2. Design and build"]
  direction TB
  Design["Interaction design"] --> Implement["Implementation and integration"]
  Implement --> Verify["Automated and browser checks"]
  Verify --> Ready{"Checks pass?"}
  Ready -->|No| Implement
end

subgraph Learn["3. Release and learn"]
  direction TB
  Deploy["Release candidate"] --> Observe["Deployment and observation"]
  Observe --> Feedback["Production feedback"]
end

Discover -->|Agreed scope| Deliver
Deliver -->|Verified candidate| Learn
Learn -. next iteration .-> Discover
class Problem,Criteria layerPresentation
class Implement,Verify layerApplication
class Deploy,Observe layerInfrastructure`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          { type: "strong", text: "How I ship." },
          {
            type: "text",
            text: " I clarify the domain and constraints before committing to a solution, reframe weak assumptions, and then move through interaction design, implementation, and evidence-based release checks. Failed checks return to delivery work, while observed production feedback shapes the next iteration.",
          },
        ],
      },
    ],
  },
  platformDesign: {
    id: "professional-platform-diagram",
    title: "Platform Architecture",
    type: "diagram",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

User["Student or teacher"] --> Org["Role and license"]
Org --> Access{"Licensed?"}
Access -->|No| Personal["Personal project"]
Access -->|Yes| Lesson["Classroom lesson"]
Lesson --> IDE["Browser IDE"]
Personal --> IDE
IDE --> Run["Web or Python"]
Run -. output .-> IDE
IDE --> Save[("Project storage")]
Save -->|Assigned work| Feedback["Classroom feedback"]`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Governance["Identity and licensing"]
  direction TB
  Admin(["Administrator"]) --> Org["Organization roles"]
  Learner(["Student or teacher"]) --> Gate{"Institutional access?"}
  Org --> Gate
  Gate -->|No| Personal["Personal project access"]
  Gate -->|Yes| Access["Licensed classroom access"]
end

subgraph Workspace["Learning workspace"]
  direction TB
  Lesson["Lesson instructions"] --> Editor["Three-panel browser IDE"]
  Editor --> Runtime["Web or Python execution"]
  Runtime -. output .-> Editor
  Editor --> Save[("Project storage")]
end

subgraph Classroom["Classroom operations"]
  direction TB
  Teacher(["Teacher"]) --> ClassroomView["Classroom workspace"]
  StudentWork["Student submissions"] --> ClassroomView
  ClassroomView --> Feedback["Grades and feedback"]
end

Governance -->|Learning or personal work| Workspace
Workspace -->|Licensed assignments| Classroom
Classroom -. revision feedback .-> Workspace
class Admin,Learner,Teacher layerPresentation
class Save datastore
class Runtime layerInfrastructure`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          { type: "strong", text: "Three connected systems." },
          {
            type: "text",
            text: " Organization roles and license state determine the institutional entry path without taking away personal project ownership. Lesson content moves through the browser IDE and its web or Python runtime, saved projects feed the classroom workspace, and teachers complete the loop through feedback and reporting.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams).map(resolveDiagram);
