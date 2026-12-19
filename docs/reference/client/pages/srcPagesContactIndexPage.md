# srcPagesContactIndexPage

- Source: `src/pages/Contact/index.jsx`

# srcPagesContactIndexPage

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
