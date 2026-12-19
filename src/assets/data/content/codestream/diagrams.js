/**
 * @file diagrams.js
 * @description Product-story diagrams for the CodeStream Studios case study.
 * @module assets/data/content/codestream/diagrams
 */

import {
  diagramConfig,
  resolveDiagram,
  diagram,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  panelEditor: {
    id: "diagram-3panel-editor",
    type: "diagram",
    title: "3-Panel Editor - Delivery Architecture",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Lesson["Lesson"] --> IDE["Three-panel IDE"]
IDE --> Run["Web / Python"]
Run --> Output["Output"]
Output -. edit .-> IDE
IDE -->|Save| Store[("S3 project")]
Output -->|Save| Store
Store --> Review["Teacher review"]
Review --> Feedback["Feedback"]`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Author["Browser authoring"]
  direction TB
  Markdown["Lesson Markdown"] --> Instructions["Instruction panel"]
  Instructions --> Editor["Ace editor"]
  Editor --> Action{"Run or save?"}
end

subgraph Runtime["Execution and diagnostics"]
  direction TB
  Router["Execution router"] --> Target{"Runtime?"}
  Target -->|Web| Web["Sandboxed web output"]
  Target -->|Python| Python["In-browser Python"]
  Web --> Result["Output or diagnostics"]
  Python --> Result
end

subgraph Projects["Saved work and review"]
  direction TB
  Save["Explicit save"] --> Storage[("AWS S3 project storage")]
  Storage --> Retrieve["Teacher and student retrieval"]
  Retrieve --> Review["Feedback"]
end

Author -->|Run| Runtime
Author -->|Save| Projects
Runtime -. edit from diagnostics .-> Author
Projects -. revision .-> Author
class Editor layerPresentation
class Router layerApplication
class Web,Python layerInfrastructure
class Storage datastore`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The editor connects lesson context to a deliberate run-or-save decision. Web and Python work share an execution router but use separate browser runtimes; diagnostics return students to editing, while successful work can be saved to S3, retrieved in classroom context, and revised from teacher feedback.",
          },
        ],
      },
    ],
  },
  organizationLicenseModel: {
    id: "diagram-organization-license-model",
    type: "diagram",
    title: "Organization & License Model",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

User["Identity + personal work"] --> Role["Membership"]
Role --> License{"License active?"}
License -->|Yes| Permissions["Role access"]
Permissions --> Class["Classroom"]
Class --> Work["Assignments"]
License -->|No| ReadOnly["Personal / read-only"]
ReadOnly -. renew .-> License`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Identity["Identity and ownership"]
  direction TB
  User(["User"]) --> Personal[("Personal projects")]
  User --> Member["Organization membership"]
  Member --> Role{"Membership role?"}
  Role -->|None| Personal
end

subgraph License["License governance"]
  direction TB
  Active{"Active license?"}
  Active -->|Yes| Gate["Institutional access"]
  Active -->|No| ReadOnly["Read-only continuity"]
  ReadOnly --> Renew["License renewal"]
  Renew -. restore .-> Active
end

subgraph Access["Role-specific access"]
  direction TB
  Permissions["Role permissions"] --> Teacher["Teacher capabilities"]
  Permissions --> Student["Student capabilities"]
  Teacher --> Classroom["Classroom workspace"]
  Student --> Classroom
end

Identity -->|Organization role| License
License -->|Active license| Access
class User layerPresentation
class Personal datastore
class Active,Gate layerApplication`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Identity and personal projects remain independent of organization membership. Membership resolves a classroom role, active licensing opens role-specific capabilities, and expiration preserves historical work as read-only until renewal restores institutional access.",
          },
        ],
      },
    ],
  },
  classroomFlow: {
    id: "diagram-classroom-flow",
    type: "diagram",
    title: "Classroom to Project Flow",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

User["Signed-in user"] --> Role["Role-based list"]
Role --> Class["Classroom"]
Class --> Allowed{"Lesson access?"}
Allowed -->|No| Class
Allowed -->|Yes| Project["Open / clone work"]
Project --> Submit["Submit work"]
Submit --> Grade["Grade + feedback"]
Grade -. revise .-> Project`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Entry["Role-aware entry"]
  direction TB
  User(["Authenticated user"]) --> Classrooms["Classrooms page"]
  Classrooms --> Role{"User role?"}
  Role -->|Teacher| Teacher["Teacher classrooms"]
  Role -->|Student| Student["Student classrooms"]
  Teacher --> Dashboard["Classroom dashboard"]
  Student --> Dashboard
end

subgraph Lesson["Assignment and project"]
  direction TB
  Select["Select lesson"] --> Allowed{"Access allowed?"}
  Allowed -->|No| Guidance["Review permissions"]
  Allowed -->|Yes| Existing{"Project exists?"}
  Existing -->|Yes| Open["Open saved project"]
  Existing -->|No| Clone["Clone lesson template"]
  Open --> Project["Student project and grade record"]
  Clone --> Project
end

subgraph Review["Submission and review"]
  direction TB
  Submit["Submit work"] --> Grade["Teacher review"]
  Grade --> Feedback["Grade and feedback"]
end

Entry -->|Selected classroom| Lesson
Lesson -->|Accessible project| Review
Review -. revision .-> Lesson
class User layerPresentation
class Project datastore`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Role-aware entry converges on one classroom dashboard, where lesson permissions are checked before project resolution. Existing work opens directly, first-time work clones the lesson template with a grade record, and submitted work returns through feedback for revision.",
          },
        ],
      },
    ],
  },
  curriculumModel: {
    id: "diagram-curriculum-model",
    type: "diagram",
    title: "Curriculum Composition Model",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Org["Organization"] --> Course["Course and unit"]
Course --> Draft["Lesson draft"]
Draft --> Ready{"Publish ready?"}
Ready -->|No| Draft
Ready -->|Yes| Published["Published lesson"]
Published --> Class["Assign to class"]
Class --> Work["Student project"]
Work --> Feedback["Delivery feedback"]
Feedback -. refine .-> Draft`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Author["Central authoring"]
  direction TB
  Org["Organization"] --> Curriculum["Curriculum dashboard"]
  Curriculum --> Course["Course and unit"]
  Course --> Draft["Lesson draft"]
  Draft --> Ready{"Ready to publish?"}
  Ready -->|No| Draft
  Ready -->|Yes| Published["Published lesson"]
end

subgraph Reusable["Reusable resources"]
  direction TB
  Lesson["Lesson content"] --> Template["Project template"]
  Lesson --> Resources["Supporting resources"]
end

subgraph Delivery["Classroom delivery"]
  direction TB
  Assignment["Classroom assignment"] --> Project[("Student project instance")]
  Project --> Feedback["Delivery feedback"]
end

Author -->|Published lesson| Reusable
Reusable -->|Assigned content| Delivery
Delivery -. future revision .-> Author
class Published layerApplication
class Project datastore`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Curriculum remains centrally authored through course, unit, and lesson composition. Publication validates the draft before exposing reusable templates and resources; classrooms consume the published structure as assignments, while delivery feedback informs a future revision without rewriting existing student projects.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams).map(resolveDiagram);
