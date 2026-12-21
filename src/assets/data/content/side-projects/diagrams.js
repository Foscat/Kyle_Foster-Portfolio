/**
 * @file src\assets\data\content\side-projects\diagrams.js
 * @description Responsive Mermaid sources and explanatory descriptions for the work archive.
 * @module src\assets\data\content\side-projects\diagrams
 */

import {
  diagramConfig,
  diagram,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  interfaceSystemsLabContract: {
    id: "diagram-interface-systems-lab-contract",
    type: "diagram",
    title: "How the interface libraries work together",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart TB

Consumer["Consumer app and semantic markup"] --> Adoption{"Adoption path?"}
Adoption -->|Standalone| Single["Select an individual package"]
Adoption -->|Composed| Configuration["One consumer appearance configuration"]

subgraph Packages["Shared STE interface contract"]
  direction LR
  Layout["Layout CSS: structure"]
  Paint["UI Kit CSS: theme"]
  Icons["Icons: artwork"]
  Surface["Surface CSS: states"]
  Motion["Motion CSS: lifecycle"]
  React["USK React: composition"]
end

Single --> Packages
Configuration --> Packages

subgraph Workbench["Workbench and Component Atlas"]
  direction LR
  Preview["Render real controls"] --> Align{"Contracts align?"}
  Align -->|No| Correct["Correct integration"]
  Align -->|Yes| Proof["Verified behavior"]
  Proof --> Release["Versioned release"]
end

Packages --> Workbench
Workbench -. consumer feedback .-> Consumer
class Consumer layerPresentation
class Layout,Paint,Icons,Surface,Motion,React layerApplication
class Proof,Release layerInfrastructure`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

App["Consumer app"] --> Adopt["Single / composed"]
Adopt --> Contract["Shared markup"]
Contract --> Packages["STE contracts"]
Packages --> Lab["Systems Lab"]
Lab --> Check{"Contracts align?"}
Check -->|No| Contract
Check -->|Yes| Release["Release proof"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "STE Systems Lab tests the published packages individually and in combination. Layout, themes, icons, interaction, motion, and React components each have defined responsibilities. I use the workbench and Component Atlas to check how actual controls behave together before versioned releases.",
          },
        ],
      },
    ],
  },

  interactiveSurfaceStateModel: {
    id: "diagram-interactive-surface-state-model",
    type: "diagram",
    title: "Interaction states",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Eligibility["Control semantics"]
  direction TB
  Control["Native or application control"] --> Enabled{"Enabled?"}
  Enabled -->|No| Disabled["Disabled activation"]
  Enabled -->|Yes| Base["Base interactive surface"]
end

subgraph Feedback["Interaction states"]
  direction TB
  BaseEvent["Pointer, keyboard or touch"] --> Hover["Hover feedback"]
  BaseEvent --> Focus["Visible keyboard focus"]
  BaseEvent --> Press["Press feedback"]
  Press --> Selected{"Persistent app state?"}
  Selected -->|Yes| Active["Active or selected"]
  Selected -->|No| Released["Released state"]
end

subgraph Motion["Motion preference"]
  direction TB
  Preference{"Reduced motion?"}
  Preference -->|Yes| Instant["Reduced transition"]
  Preference -->|No| Transition["Configured feedback transition"]
  Instant --> Stable["Stable visual state"]
  Transition --> Stable
end

Eligibility -->|Enabled control| Feedback
Feedback --> Motion
Motion -. next input .-> Eligibility
class Control,Base layerPresentation
class Hover,Focus,Press layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Input["User input"] --> Enabled{"Enabled?"}
Enabled -->|No| Disabled["Disabled"]
Enabled -->|Yes| Base["Base surface"]
Base --> Feedback["Hover / focus / press"]
Feedback --> Selected["Active or released"]
Selected --> Motion["Motion preference"]
Motion --> Stable["Stable state"]
Stable -. next input .-> Base`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Interactive Surface CSS shows the available, hover, keyboard focus, pressed, and selected states of native and application controls. The browser or application controls whether a disabled element can activate. Motion preferences determine how the control transitions between its visual states.",
          },
        ],
      },
    ],
  },

  interactiveSurfaceTokenFlow: {
    id: "diagram-interactive-surface-token-flow",
    type: "diagram",
    title: "How surface tokens resolve",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Resolve["CSS fallback precedence"]
  direction TB
  Preferred{"Package override defined?"}
  Preferred -->|Yes| Chosen["Resolved value"]
  Preferred -->|No| Semantic{"UI semantic token defined?"}
  Semantic -->|Yes| Chosen
  Semantic -->|No| Legacy{"Legacy value defined?"}
  Legacy -->|Yes| Chosen
  Legacy -->|No| Default["Safe preset default"]
  Default --> Chosen
end

subgraph Surface["Interaction values"]
  direction TB
  Local["Foreground and background"] --> Depth["Surface level and border"]
  Depth --> States["Hover, focus and active feedback"]
end

subgraph Review["Consumer verification"]
  direction TB
  Render["Rendered surface"] --> Check{"Contrast and states pass?"}
  Check -->|No| Override["Adjust consumer values"]
  Check -->|Yes| Approved["Verified surface"]
end

Resolve -->|First available value| Surface
Surface --> Review
Review -. correct consumer values .-> Resolve
class Preferred,Semantic layerApplication
class Local,Depth,States layerPresentation`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Input["Surface config"] --> Override{"Override set?"}
Override -->|Yes| Values["Resolved tokens"]
Override -->|No| Semantic{"UI token set?"}
Semantic -->|Yes| Values
Semantic -->|No| Fallback["Legacy / default"]
Fallback --> Values
Values --> States["Interaction states"]
States --> Check{"Contrast passes?"}
Check -->|No| Input
Check -->|Yes| Verified["Verified"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Standalone surface styling checks package-specific overrides, UI semantic tokens, existing application tokens, and defaults in that order. CSS resolves the applicable value for each property. Consumers check contrast and interaction behavior in the rendered interface and correct the relevant tokens or component composition when needed.",
          },
        ],
      },
    ],
  },

  uiStyleKitTokenFlow: {
    id: "diagram-ui-style-kit-token-flow",
    type: "diagram",
    title: "UI Style Kit CSS theme resolution",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart TB

Config["Document root configuration"]

subgraph Inputs["Independent root selections"]
  direction LR
  Preset["data-ui: visual preset"]
  Palette["data-theme: color palette"]
  Mode["data-mode: light, dark, contrast"]
end

Config --> Inputs

subgraph Resolve["Visual contract"]
  direction LR
  Styles["Preset component styling"] --> Roles["Semantic paint roles"]
  Colors["Palette and mode values"] --> Roles
  Roles --> Icons["Themed icon color roles"]
end

Inputs --> Resolve

subgraph Review["Consumer paint and verification"]
  direction LR
  UI["Semantic components"] --> Contrast{"Contrast passes?"}
  Contrast -->|No| Correct["Correct roles or configuration"]
  Contrast -->|Yes| Output["Rendered theme"]
end

Resolve --> Review
Review -. consumer feedback .-> Config
class Config layerPresentation
class Roles,Styles,Colors layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Root["Document root"] --> Choose["UI, theme, mode"]
Choose --> Roles["Semantic roles"]
Roles --> Paint["Theme paint"]
Paint --> Components["Controls + icons"]
Components --> Check{"Contrast passes?"}
Check -->|No| Root
Check -->|Yes| Output["Rendered theme"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "UI Style Kit CSS applies one visual preset at the document root. The selected palette and mode determine semantic color roles independently of that preset. Components and themed icons use these resolved values, and consumer contrast checks can identify roles or settings that need adjusting.",
          },
        ],
      },
    ],
  },

  layoutStyleBundleFlow: {
    id: "diagram-layout-style-bundle-flow",
    type: "diagram",
    title: "Layout and the interface libraries",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Structure["Layout composition"]
  direction TB
  Needs["Page requirements"] --> Personality["Layout personality and density"]
  Personality --> Wrapper["ly-wrapper and ly-section"]
  Wrapper --> Primitives["ly-stack, ly-grid, ly-sidebar"]
  Primitives --> Fit{"Content fits?"}
  Fit -->|No| Adjust["Refine responsive composition"]
  Adjust -. reflow .-> Wrapper
end

subgraph Appearance["Independent visual layers"]
  direction TB
  Paint["UI Style Kit CSS paint"] --> Icons["Themed icon artwork"]
  Surface["Interactive Surface CSS"] --> Motion["Motion Style CSS lifecycle"]
end

subgraph Verify["Consumer verification"]
  direction TB
  Page["Rendered responsive interface"] --> Access{"Accessible and usable?"}
  Access -->|No| Correction["Correct layout or appearance"]
  Access -->|Yes| Complete["Verified interface"]
end

Structure -->|Intrinsic geometry| Verify
Appearance -->|Visual and interaction roles| Verify
Verify -. test feedback .-> Structure
class Needs layerPresentation
class Personality,Wrapper,Primitives layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Needs["Page needs"] --> Config["Layout + density"]
Config --> Layout["Wrapper / grid / stack"]
Layout --> Fit{"Content fits?"}
Fit -->|No| Layout
Fit -->|Yes| Style["UI + interaction"]
Style --> Page["Responsive page"]
Page --> Access{"Accessible?"}
Access -->|No| Needs
Access -->|Yes| Ready["Verified layout"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Layout Style CSS applies the selected layout personality and density. The other interface libraries use that structure independently, and consumer checks verify responsive behavior and accessibility.",
          },
        ],
      },
      {
        type: "ul",
        children: [
          {
            type: "li",
            children: [
              { type: "strong", text: "Structure" },
              {
                type: "text",
                text: " comes from the wrappers, sections, stacks, grids, and sidebars provided by layout-style-css.",
              },
            ],
          },
          {
            type: "li",
            children: [
              { type: "strong", text: "Theme" },
              {
                type: "text",
                text: " comes from the semantic color roles and visual surface styles provided by ui-style-kit-css.",
              },
            ],
          },
          {
            type: "li",
            children: [
              { type: "strong", text: "Interaction states" },
              {
                type: "text",
                text: " come from the hover, focus-visible, active, pressed, and disabled behavior provided by interactive-surface-css.",
              },
            ],
          },
        ],
      },
    ],
  },

  mernAuthLifecycle: {
    id: "diagram-mern-auth-lifecycle",
    type: "diagram",
    title: "Authentication and session renewal",
    desktop: {
      diagram: diagram(
        diagramConfig.SEQUENCE_INIT,
        `sequenceDiagram

participant User
participant Client as React client
participant API as Express API
participant DB as MongoDB

User ->> Client: Submit credentials
Client ->> API: POST /api/users/login
API ->> DB: Find user and credential hash
DB -->> API: User record
alt Invalid login
  API -->> Client: Authentication error
  Client -->> User: Remain signed out
else Valid login
  API -->> Client: Access token + HTTP-only refresh cookie
  Client ->> API: Bearer-authenticated request
  alt Access token valid
    API -->> Client: Protected response
  else Eligible 401
    Client ->> API: Single POST /api/users/refresh
    alt Refresh accepted
      API -->> Client: Rotate cookie + new access token
      Client ->> API: Retry queued request once
      API -->> Client: Protected response
    else Refresh rejected
      API -->> Client: Session expired
      Client -->> User: Sign in again
    end
  end
end`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Login["Sign in"] --> Valid{"Login valid?"}
Valid -->|No| Login
Valid -->|Yes| Session["Access + cookie"]
Session --> API["Protected API"]
API --> Expired{"Eligible 401?"}
Expired -->|No| Success["Response"]
Expired -->|Yes| Refresh["Refresh once"]
Refresh --> Accepted{"Accepted?"}
Accepted -->|Yes| Retry["Retry request"]
Retry --> Success
Accepted -->|No| Login`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The client sends a short-lived access token with authenticated API calls. An HTTP-only refresh cookie allows the session to continue. Eligible 401 responses queue behind a shared refresh request. A successful refresh rotates the cookie and retries queued requests once. The user returns to sign-in if refresh is rejected.",
          },
        ],
      },
    ],
  },

  mernDeploymentFlow: {
    id: "diagram-mern-deployment-flow",
    type: "diagram",
    title: "Single-service deployment",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Build["Build and config"]
  direction TB
  Client["React client source"] --> Vite["Vite production build"]
  Vite --> Assets[("Built client assets")]
  Backend["Express application"] --> Env["Validated runtime settings"]
end

subgraph Service["Single Express service"]
  direction TB
  Browser(["Browser"]) --> Entry{"Request type?"}
  Entry -->|Client route| Static["Serve React assets"]
  Entry -->|API route| API["Express API"]
  API --> Auth["Auth and route middleware"]
  Auth --> DB[("MongoDB")]
  Static --> Response["HTTP response"]
  DB --> Response
end

subgraph Health["Operational health"]
  direction TB
  Ready{"Dependencies healthy?"}
  Ready -->|No| Error["Log and recover"]
  Ready -->|Yes| Available["Service ready"]
end

Build -->|Production files and config| Service
Service -. health observations .-> Health
Health -. recovery .-> Service
class Assets,DB datastore
class Browser layerPresentation
class Env,Ready layerInfrastructure`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Source["React + Express"] --> Vite["Build client"]
Vite --> Server["Express service"]
Server --> Healthy{"Service ready?"}
Healthy -->|No| Server
Healthy -->|Yes| Route{"Request type?"}
Route -->|Client| Static["Static assets"]
Route -->|API| API["Auth + routes + DB"]
Static --> Reply["HTTP response"]
API --> Reply`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The template can run as one Express service that serves the built Vite and React client and the API routes. Runtime configuration, authentication middleware, and MongoDB are explicit dependencies. Health checks indicate whether the service is ready and help identify failures during recovery.",
          },
        ],
      },
      {
        type: "ul",
        children: [
          {
            type: "li",
            children: [
              { type: "strong", text: "Frontend" },
              {
                type: "text",
                text: " development and build output are handled by Vite for the React client.",
              },
            ],
          },
          {
            type: "li",
            children: [
              { type: "strong", text: "Backend" },
              {
                type: "text",
                text: " routing, authentication, and production hosting are handled by Express.",
              },
            ],
          },
          {
            type: "li",
            children: [
              { type: "strong", text: "Deployment" },
              {
                type: "text",
                text: " can run the API and built client together on one service.",
              },
            ],
          },
        ],
      },
    ],
  },
  greenhouseMentalModel: {
    id: "diagram-greenhouse-mental-model",
    type: "diagram",
    title: "Greenhouse sensor and control loop",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart TB

subgraph Sense["Sense"]
  direction LR
  Read["Sample DHT11 sensor"] --> Valid{"Reading valid?"}
  Valid -->|No| Safe["Preserve safe relay state"]
end

subgraph Decide["Decide"]
  direction LR
  Config["Growth mode configuration"] --> Engine["Compare thresholds"]
  Engine --> Band{"Outside allowed range?"}
  Band -->|No| Hold["Keep relay state"]
  Band -->|Yes| Change{"Desired state differs?"}
  Change -->|No| Hold
  Change -->|Yes| Update["Requested state"]
end

subgraph Act["Act and observe"]
  direction LR
  Relay["Apply relay update"] --> Verify{"State confirmed?"}
  Verify -->|No| Retry["Retry safe update"]
  Retry -. retry .-> Relay
  Verify -->|Yes| Log["Log outcome"]
  Log --> Delay["Stability delay"]
end

Valid -->|Yes| Engine
Safe -->|No update| Log
Hold -->|No update| Log
Update --> Relay
Delay -. next sample .-> Read
class Read,Relay layerInfrastructure
class Engine layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Read["Sensor sample"] --> Valid{"Valid reading?"}
Valid -->|No| Log["Log + delay"]
Valid -->|Yes| Range["Growth range"]
Range --> Change{"Update needed?"}
Change -->|No| Log
Change -->|Yes| Relay["Update relay"]
Relay --> Check{"Confirmed?"}
Check -->|No| Relay
Check -->|Yes| Log
Log -. sample .-> Read`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The Raspberry Pi checks each DHT11 reading before comparing it with the selected growth profile. Invalid readings preserve a safe relay state. Readings within the target range avoid unnecessary switching, and required device updates are verified. The controller logs results and repeats the cycle using configuration separate from GPIO control.",
          },
        ],
      },
    ],
  },
  domainModel: {
    id: "diagram-domain-model",
    type: "diagram",
    title: "Campaign hierarchy and encounter progression",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Aggregate["Campaign aggregate"]
  direction TB
  Storybook[("Storybook campaign root")] --> Valid{"References valid?"}
  Valid -->|No| Repair["Repair narrative references"]
  Repair -. recheck .-> Storybook
  Valid -->|Yes| Act["Act"]
  Act --> Room["Room"]
end

subgraph Encounter["Encounter resolution"]
  direction TB
  EncounterNode["Encounter"] --> Opponent["Opponent"]
  EncounterNode --> Treasure["Treasure"]
  Opponent --> Resolve["Resolve encounter"]
  Treasure --> Resolve
  Resolve --> Update["Update campaign state"]
end

subgraph Progression["Progression and storage"]
  direction TB
  Complete{"Act complete?"}
  Complete -->|Yes| Next["Open next act"]
  Complete -->|No| Continue["Continue current act"]
  Next --> Persist[("Persist campaign")]
  Continue --> Persist
end

Aggregate -->|Active room| Encounter
Encounter -->|Updated state| Progression
Progression -. reload campaign .-> Aggregate
class Storybook,Persist datastore
class Resolve,Update layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Root["Storybook"] --> Valid{"Valid links?"}
Valid -->|No| Root
Valid -->|Yes| Act["Act + room"]
Act --> Encounter["Encounter"]
Encounter --> Resolve["Opponent + loot"]
Resolve --> Update["Update state"]
Update --> Done{"Act complete?"}
Done -->|Yes| Next["Next act"]
Next --> Save["Save campaign"]
Done -->|No| Save`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The Storybook holds the campaign and validates references before progression. Acts contain Rooms and Encounters. Resolving Opponents and Treasure updates the campaign state, determines whether play continues within the current Act, and saves the campaign for the next session.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams);
