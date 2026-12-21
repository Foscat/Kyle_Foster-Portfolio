/**
 * @file diagrams.js
 * @description Mermaid diagram registry for the Sanderson Technology Enterprises case study.
 * @module assets/data/content/sanderson-technology-enterprises/diagrams
 */

import {
  diagram,
  diagramConfig,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  platformComposition: {
    id: "diagram-ste-platform-composition",
    type: "diagram",
    title: "STE platform composition",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Selection["Release selection"]
  direction TB
  Record[("Immutable platform record")]
  Setup["STE-Setup"] --> Config["Versioned consumer configuration"]
  Record --> Setup
  Rollback["Recorded rollback selection"] -. select .-> Setup
end

subgraph Runtime["Consumer runtime"]
  direction TB
  App["Product application"] --> Modules["Capability modules"]
  Modules --> Providers["Provider adapters"]
  Core["STE-Core contracts and lifecycle"] -. contracts .-> App
  Core -. contracts .-> Modules
  Core -. contracts .-> Providers
end

subgraph Inspection["Read-only SDK and CLI"]
  direction TB
  Local["Manifest, lock and installed bytes"] --> Doctor["Compatibility and doctor checks"]
  Release["Exact published record"] --> Doctor
  Doctor --> Pass{"Installed evidence passes?"}
  Pass -->|Yes| Verified["Verified installed packages"]
  Pass -->|No| Correct["Correct selection or adoption"]
  Fleet["Separate runtime and provider evidence"] --> Report["Fleet evidence report"]
  Verified --> Report
end

Selection -->|Selected configuration| Runtime
Runtime -. installed consumer evidence .-> Inspection
Selection -. published release record .-> Inspection
Inspection -. corrective action .-> Selection
class Record,Release datastore
class Core,Modules layerApplication
class Providers layerExternal
class Doctor,Fleet layerInfrastructure`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Record["Release record"] --> Setup["STE-Setup"]
Setup --> App["Consumer app"]
App --> Runtime["Core + modules"]
Runtime --> Providers["Provider ports"]
Providers -. installed evidence .-> SDK["SDK / CLI"]
SDK --> Check{"Compatible?"}
Check -->|No| Setup
Check -->|Yes| Local["Local evidence"]
Local --> Fleet["Fleet report"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "STE-Setup selects versioned configuration from an immutable platform record. Consumer applications combine Core contracts, capability modules, and provider adapters. The SDK and CLI inspect installed packages and release records. Fleet reports track hosted behavior and provider acceptance separately, and failed compatibility checks lead to corrected configuration or the recorded rollback selection.",
          },
        ],
      },
    ],
  },

  publicSiteJourney: {
    id: "diagram-ste-public-site-journey",
    type: "diagram",
    title: "How prospective clients use the company website",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Discovery["Discovery"]
  direction TB
  Prospect(["Prospective client"]) --> Entry["Search or referral"]
  Entry --> Need["Business need"]
  Need --> Match{"Service fit clear?"}
  Match -->|No| Browse["Explore capabilities"]
  Browse -. clarify .-> Need
end

subgraph Evidence["Evaluation"]
  direction TB
  Service["Relevant service or product"] --> Work["Portfolio and trust evidence"]
  Work --> Relevant{"Relevant to the need?"}
  Relevant -->|No| Related["Explore related work"]
  Relevant -->|Yes| Contact["Choose contact or consultation"]
end

subgraph Review["Inquiry and follow-up"]
  direction TB
  Inquiry["Submit inquiry"] --> Complete{"Details complete?"}
  Complete -->|No| Correct["Correct contact details"]
  Correct -. resubmit .-> Inquiry
  Complete -->|Yes| Received["Request reviewed"]
  Received --> Call["Discovery conversation"]
  Call --> Fit{"Mutual fit?"}
  Fit -->|Yes| Scope["Scoped follow-up"]
  Fit -->|No| Referral["Resource or referral"]
end

Discovery -->|Service fit| Evidence
Evidence -->|Qualified interest| Review
Evidence -. compare services .-> Discovery
class Prospect layerPresentation
class Received,Scope layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Prospect["Prospect"] --> Discover["Search / referral"]
Discover --> Need["Service need"]
Need --> Fit{"Service fit?"}
Fit -->|No| Need
Fit -->|Yes| Proof["Work evidence"]
Proof --> Inquiry["Contact request"]
Inquiry --> Review["Request review"]
Review --> Call["Discovery call"]
Call --> Result["Scope / referral"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "Prospective clients can find STE through search, browse services and relevant work, and contact the company or request a consultation. During follow-up, we clarify their requirements and determine whether to scope a project or point them toward a more relevant resource.",
          },
        ],
      },
    ],
  },

  contentCreatorPlatformFlow: {
    id: "diagram-ste-content-creator-platform-flow",
    type: "diagram",
    title: "Digital Creator System workflow",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Creator["Branded creator workspace"]
  direction TB
  Owner(["Creator"]) --> Brand["Tenant brand configuration"]
  Brand --> Author["Author content and media"]
  Author --> Publish{"Ready to publish?"}
  Publish -->|No| Author
  Publish -->|Yes| Library["Published content library"]
end

subgraph Audience["Audience access"]
  direction TB
  Visitor(["Visitor"]) --> Discover["Branded discovery"]
  Discover --> Identity["Sign in or join"]
  Identity --> Access{"Entitlement granted?"}
  Access -->|No| Join["Membership or subscription"]
  Join -. verify entitlement .-> Access
  Access -->|Yes| Protected["Protected content and media"]
end

subgraph Operations["Creator operations"]
  direction TB
  Dashboard["Role-based dashboard"] --> Engagement["First-party engagement"]
  Engagement --> Review["Review content performance"]
  Dashboard --> Compliance["Account and compliance operations"]
end

Creator -->|Published offering| Audience
Audience -->|Activity and access records| Operations
Operations -. refine content .-> Creator
class Owner,Visitor layerPresentation
class Library datastore
class Access,Protected layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Creator["Creator"] --> Brand["Brand + content"]
Brand --> Publish{"Publish ready?"}
Publish -->|No| Brand
Publish -->|Yes| Library["Published library"]
Library --> Audience["Audience"]
Audience --> Access{"Entitled?"}
Access -->|No| Join["Join / subscribe"]
Join -. verify .-> Access
Access -->|Yes| Media["Protected media"]
Media --> Review["Creator insights"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "DCS configures the creator's brand and content library. Publication settings determine which content appears publicly, and membership or subscription entitlements control access to protected media. Role-based dashboards support creator operations and first-party review of engagement with the content.",
          },
        ],
      },
    ],
  },

  scrapyardCommerceLoop: {
    id: "diagram-ste-scrapyard-commerce-loop",
    type: "diagram",
    title: "Salvage yard inventory and sales",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Inventory["Vehicle and part intake"]
  direction TB
  Staff(["Yard staff"]) --> VIN["VIN and vehicle intake"]
  VIN --> Parts["Identify and inspect parts"]
  Parts --> Location["Inventory record and yard location"]
  Location --> Ready{"Ready to sell?"}
  Ready -->|No| Hold["Hold or correct"]
  Hold -. review .-> Parts
  Ready -->|Yes| Catalog[("Authoritative inventory")]
end

subgraph Sales["Catalog and sales"]
  direction TB
  Listing["Publish current catalog"] --> Channel{"Sales channel?"}
  Channel -->|Online| Browse["Customer order"]
  Channel -->|Counter| POS["Point-of-sale checkout"]
  Browse --> Available{"Stock available?"}
  POS --> Available
  Available -->|No| Unavailable["Correct listing or notify"]
  Available -->|Yes| Reserve["Reserve available part"]
end

subgraph Operations["Fulfillment and reconciliation"]
  direction TB
  Checkout["Record order and payment"] --> Fulfill["Pick and fulfill part"]
  Fulfill --> Stock["Update authoritative stock"]
  Checkout --> Payment["Provider payment reconciliation"]
  Stock --> Notify["Customer notification"]
  Payment --> Review["Review exceptions"]
end

Inventory -->|Sellable records| Sales
Sales -->|Reserved order| Operations
Operations -. reconcile stock .-> Inventory
Sales -. availability correction .-> Inventory
class Staff layerPresentation
class Catalog datastore
class Payment layerExternal
class Reserve,Stock layerApplication`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

VIN["VIN intake"] --> Parts["Parts + yard location"]
Parts --> Ready{"Sellable?"}
Ready -->|No| Parts
Ready -->|Yes| Catalog[("Inventory")]
Catalog --> Order["Storefront or POS"]
Order --> Stock{"Stock available?"}
Stock -->|No| Catalog
Stock -->|Yes| Reserve["Reserve part"]
Reserve --> Sale["Order and payment"]
Sale --> Fulfill["Fulfill and update"]
Fulfill -. reconcile .-> Catalog`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "SYS ties VIN-based intake, part identification, and yard location to the inventory records. Sellable parts are available through the storefront and counter POS. Orders check and reserve stock, record payment and fulfillment, and reconcile inventory and provider records as transactions or availability change.",
          },
        ],
      },
    ],
  },

  interfaceSystemFlow: {
    id: "diagram-ste-interface-system-flow",
    type: "diagram",
    title: "Composition of the STE interface system",
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart TB

Config["Consumer configuration: palette, UI, layout, density, surface"]
App["Product application"]
React["STE-USK-React: accessible composition"]
Markup["Shared semantic HTML"]

Config --> App
App --> React --> Markup
App -->|Direct CSS adoption| Markup

subgraph Contracts["Independent interface packages"]
  direction LR
  Structure["Layout CSS: structure"]
  Paint["UI Style Kit CSS: theme and presets"]
  Icons["UI Style Kit Icons: themed artwork"]
  Behavior["Interactive Surface CSS: state feedback"]
  Motion["Motion Style CSS: lifecycle"]
end

Markup --> Contracts
Config -. appearance settings .-> Contracts

subgraph Product["Product verification"]
  direction LR
  Surface["Rendered interface"] --> Checks{"Responsive and accessible?"}
  Checks -->|No| Fix["Correct integration"]
  Checks -->|Yes| Lab["STE Systems Lab"]
  Lab --> Release["Versioned release"]
end

Contracts --> Product
Product -. compatibility feedback .-> App
class App,React,Markup layerPresentation
class Structure,Paint,Icons,Behavior,Motion layerApplication
class Lab,Release layerInfrastructure`
      ),
    },
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Config["App appearance"] --> Semantics["HTML / React"]
Semantics --> Contracts["CSS + themed icons"]
Contracts --> Product["Product surface"]
Product --> Check{"UI checks pass?"}
Check -->|No| Semantics
Check -->|Yes| Lab["Systems Lab"]
Lab --> Release["Versioned release"]`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The application defines the markup and appearance settings. Layout, UI Style Kit CSS, Icons, Interactive Surface CSS, Motion, and STE-USK-React provide structure, themes, artwork, feedback, transitions, and accessible components. We verify how they work together in STE Systems Lab and consumer applications before release.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams);
