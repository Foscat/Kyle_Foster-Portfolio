# Pages

## pages/index

Barrel export for top-level page modules used by route composition.

## src\\pages\\CodeStream\\index

Render the CodeStream Online Studio case study and its section navigation.

## pages/CodeStream

Professional work case study page for CodeStream Online Studio, featuring a data-driven layout with synchronized sticky navigation and scroll-spy behavior.

### CodeStream

Professional work case study page for CodeStream Online Studio. Renders a data-driven set of sections and wires them into the sticky section navigation for long-form scanning.
Features:
- Data-driven layout defined by structured section and block metadata
- Sticky top navigation for global page access
- Sticky section navigation that auto-syncs with scroll position for easy intra-page navigation
- Responsive design with mobile-friendly navigation patterns
- Uses `SectionRenderer` to dynamically render content blocks based on type, allowing for flexible and maintainable page composition
Accessibility:
- Semantic HTML structure with landmarks and headings
- Keyboard navigable sticky navigation components

**Returns**

- `JSX.Element`

## src\\pages\\Contact\\index

Contact page composed from section-driven content, resume actions, and a schema-driven form.

### module.exports()

Contact page.

Responsibilities:
- Render resume preview actions.
- Render the schema-driven contact form via SectionRenderer.
- Handle async form submission state.
- Surface success and error feedback to the user.

**Returns**

- `JSX.Element` - Rendered contact page.

### resolveContactApiUrl()

Resolve the contact API endpoint from Vite configuration.

The deployed portfolio is static, so production needs a full cross-origin
Render endpoint while tests and local preview can keep using `/api/contact`.

**Parameters**

- `configuredUrl` (`string`, optional) - Optional base URL or full contact endpoint.

**Returns**

- `string` - Normalized contact API URL.

### buildContactRequestPayload()

Build the payload expected by the deployed email microservice.

**Parameters**

- `formValue` (`Object`) - Form values emitted by the schema-driven form.

**Returns**

- `ContactRequestPayload` - Contact API payload.

### buildMeetingRequestPayload()

Build the email-service payload for a first-party meeting request.

**Parameters**

- `meetingRequest` (`Object`) - Values emitted by the meeting-request form.

**Returns**

- `ContactRequestPayload` - Contact API payload.

### postContactRequest()

Send a normalized JSON request to the portfolio contact service using POST /api/contact.
The configured URL may identify the service base or the complete endpoint.
Successful HTTP responses may provide a JSON message for the confirmation.
Non-success responses reject the request, and requests time out after 60 seconds.

**Parameters**

- `requestPayload` (`ContactRequestPayload`) - Payload sent as application/json.

**Returns**

- `Promise<string>` - Service confirmation message or default success text.

**Throws**

- `Error` - When the service rejects the request or a network failure occurs.
- `DOMException` - When the client aborts a timed-out request.

### ContactRequestPayload

JSON payload shared by the portfolio contact and meeting-request forms.

- Type: `Object`

**Properties**

- `name` (`string`) - Sender's name.
- `email` (`string`) - Sender's email address.
- `message` (`string`) - Formatted contact or meeting-request details.

## pages/Docs

Renders the portfolio's generated technical reference documentation.

### Docs()

Render reference content for the project architecture, navigation, scripts,
tests, and shared type systems.

**Returns**

- `JSX.Element` - Documentation page.

## pages/Hackathon

Hackathon case-study page built from structured section data and sticky navigation.

### Hackathon()

Hackathon Page
---------------------------------------------------------------------------
Long-form narrative + technical breakdown of the Daimler hackathon project.
The page is rendered from `hackathonData` for consistency with other pages.

**Returns**

- `JSX.Element`

## src\\pages\\Health\\index

src\pages\Health\index module.

## components/Health

Lightweight diagnostic component that displays basic
runtime and build environment information.

### Health()

Health
---------------------------------------------------------------------------
Displays basic system and environment health information for the application.

Intended usage:
- Developer diagnostics
- Build verification
- Quick runtime sanity checks during development or demos

Displayed information:
- React version
- Current Vite environment mode
- Build tool identification
- Shared STE interface-library availability

Notes:
- This component is informational only
- No side effects or external dependencies beyond environment variables

**Returns**

- `JSX.Element` - Rendered system health panel.

## pages/Home

Personal portfolio landing page for hiring teams and STE product clients.

### module.exports()

Render the current portfolio with an editorial introduction and evidence from delivered work.

**Returns**

- `JSX.Element` - Portfolio landing page.

## pages/InterfaceSystem

Portfolio case study for the published STE interface system.

### module.exports()

Render the package versions consumed by this portfolio and their responsibility boundaries.

**Returns**

- `JSX.Element` - Interface system case study.

## pages/NotFound

404 fallback page with navigation recovery action and branded messaging.

### NotFound()

NotFound Component
------------------------------------------------------------
A polished 404 error page using native semantic elements and the
frosted-glass UI system.

Features:
- Centered layout with layout-style-css utilities
- Frosted glass panel styling
- Clear error messaging and recovery path
- Accessible, keyboard-friendly navigation

**Returns**

- `JSX.Element`

## pages/Privacy

Public notice for the portfolio's limited security logging.

### module.exports()

Explain the portfolio's visitor evidence collection, retention, and limits.

**Returns**

- `JSX.Element` - Public visitor privacy and security-logging notice.

## pages/SandersonTechnologyEnterprises

Public case-study page for Sanderson Technology Enterprises work.

### SandersonTechnologyEnterprises()

Public Sanderson Technology Enterprises case-study page.

**Returns**

- `JSX.Element`

## pages/SideProjects

Side-projects page that renders portfolio sections from structured content metadata.

### SideProjects()

SideProjects Page
---------------------------------------------------------------------------
Data-driven portfolio page showcasing personal projects.
Renders `sideProjectsData` into consistent frosted UI sections.

**Returns**

- `JSX.Element`

## pages/SMU

Academic-project showcase page rendered from SMU content metadata.

### Smu()

SMU Page
---------------------------------------------------------------------------
Academic project showcase page.
Uses the same section/block rendering system as professional work and
side projects to keep UI and content structure consistent.

**Returns**

- `JSX.Element`

## pages/VideoWatch

Dedicated watch pages that make one product video the primary content.

### module.exports()

Render the current route's video immediately after its title and short introduction.
Shared STE components own layout, paint, controls, and responsive media framing.

**Returns**

- `JSX.Element` - A single-video watch page or the unknown-route fallback.

## ProjectRow()

Display a case study with the original project artwork, role and direct destination.

**Parameters**

- `props` (`object`) - Curated case-study summary.
- `props.project` (`object`) - Project contents and destination.

**Returns**

- `JSX.Element` - Shared case-study card.
