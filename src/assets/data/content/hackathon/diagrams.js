/**
 * @file diagrams.js
 * @description Product-story diagrams for the hands-free repair hackathon project.
 * @module assets/data/content/hackathon/diagrams
 */

import {
  diagramConfig,
  resolveDiagram,
  diagram,
} from "../../../../components/features/CustomDiagram/core/index.js";

const diagrams = {
  repairWorkflow: {
    id: "diagram-hands-free-repair-workflow",
    type: "diagram",
    title: "Hands-free repair workflow",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Tech["Technician"] --> Voice["Voice command"]
Voice --> Clear{"Intent clear?"}
Clear -->|No| Voice
Clear -->|Yes| Step["Find repair step"]
Step --> Guide["Speak guidance"]
Guide --> Action["Perform step"]
Action --> Done{"Confirmed?"}
Done -->|No| Guide
Done -->|Yes| Next["Advance or finish"]`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.FLOWCHART_INIT,
        `flowchart LR

subgraph Input["Hands-free input"]
  direction TB
  Tech(["Technician"]) --> Capture["Capture spoken command"]
  Capture --> Intent["Recognize repair intent"]
  Intent --> Clear{"Intent understood?"}
  Clear -->|No| Clarify["Ask for clarification"]
  Clarify -. repeat .-> Tech
end

subgraph Workflow["Repair context"]
  direction TB
  Identify["Load active repair"] --> Step["Resolve current step"]
  Step --> Guidance["Return spoken guidance"]
end

subgraph Confirm["Physical work"]
  direction TB
  Action["Perform repair action"] --> Done{"Step confirmed?"}
  Done -->|No| Repeat["Repeat guidance"]
  Done -->|Yes| Remaining{"More steps?"}
  Remaining -->|Yes| Advance["Advance repair state"]
  Remaining -->|No| Complete(["Repair complete"])
end

Input -->|Actionable intent| Workflow
Workflow -->|Current instruction| Confirm
Confirm -. repeat or next command .-> Input
class Tech layerPresentation
class Intent,Step layerApplication
class Complete layerPersistence`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The repair assistant checks spoken intent before it resolves the current repair state. If a command is unclear, the assistant asks for clarification. Once the technician confirms the work, the system completes the repair or updates the step before listening for the next command.",
          },
        ],
      },
    ],
  },
  voiceCommands: {
    id: "diagram-voice-command-lifecycle",
    type: "diagram",
    title: "Voice-command processing",
    mobile: {
      diagram: diagram(
        diagramConfig.MOBILE_FLOWCHART_INIT,
        `flowchart TB

Tech["Technician"] --> Speech["Capture + transcribe"]
Speech --> Clear{"Intent clear?"}
Clear -->|No| Tech
Clear -->|Yes| Lambda["AWS Lambda"]
Lambda --> Step["Resolve step"]
Step --> Done{"Repair done?"}
Done -->|No| Guide["Next instruction"]
Done -->|Yes| Finish["Confirm finish"]`
      ),
    },
    desktop: {
      diagram: diagram(
        diagramConfig.SEQUENCE_INIT,
        `sequenceDiagram

participant Tech as Technician
participant Mic as Capture
participant STT as Speech
participant NLP as Intent
participant API as Lambda
participant Engine as Repair engine
participant Audio as Audio

Tech ->> Mic: Speak command
Mic ->> STT: Captured audio
STT -->> NLP: Transcript
alt Unclear intent
  NLP -->> Audio: Clarify command
  Audio -->> Tech: Ask to repeat
else Actionable intent
  NLP ->> API: Structured intent
  API ->> Engine: Resolve repair step
  Engine -->> API: Step and repair state
  alt More steps
    API -->> Audio: Next instruction
    Audio -->> Tech: Speak guidance
  else Finished
    API -->> Audio: Completion
    Audio -->> Tech: Confirm repair
  end
end`
      ),
    },
    description: [
      {
        type: "p",
        children: [
          {
            type: "text",
            text: "The assistant can ask for clarification, read the next repair step, or confirm completion. Speech-to-text and natural-language processing check the command before Lambda requests the repair context, preventing an unclear transcript from silently advancing the procedure.",
          },
        ],
      },
    ],
  },
};

export default diagrams;
export const diagramValues = Object.values(diagrams).map(resolveDiagram);
