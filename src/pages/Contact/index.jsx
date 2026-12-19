/**
 * @file src\pages\Contact\index.jsx
 * @description Contact page composed from section-driven content, resume actions, and a schema-driven form.
 * @module src\pages\Contact\index
 */

import { useCallback, useMemo, useState } from "react";
import SectionRegistryProvider from "assets/context/SectionRegistryProvider.jsx";
import { Footer, UnifiedNavigation } from "components/navigation";
import { PageHeader } from "components/layout";
import { SectionRenderer } from "components/renderers";
import resumeData from "assets/data/content/resumeData.js";
import { CONTACT_INTRO } from "assets/data/content/portfolioCopy.js";
import { PageRoute } from "types/navigation.types";
import ResumePreviewTrigger from "components/features/ResumePreview/ResumePreviewTrigger";
import {
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
} from "components/features/ResumePreview/resumePdfExport.js";
import Btn from "components/ui/Btn";
import MeetingScheduler from "components/features/MeetingScheduler";
import "./styles.css";
import { contactSections } from "@/assets/data";
import contactForm, { requiresPhoneContact } from "@/assets/data/content/contact/contactForm.js";
import { BlockType, Size, Variant } from "types/ui.types";

const CONTACT_ENDPOINT_PATH = "/api/contact";
const CONTACT_REQUEST_TIMEOUT_MS = 60_000;

/**
 * JSON payload shared by the portfolio contact and meeting-request forms.
 * @typedef {Object} ContactRequestPayload
 * @property {string} name - Sender's name.
 * @property {string} email - Sender's email address.
 * @property {string} message - Formatted contact or meeting-request details.
 */

/**
 * Resolve the contact API endpoint from Vite configuration.
 *
 * The deployed portfolio is static, so production needs a full cross-origin
 * Render endpoint while tests and local preview can keep using `/api/contact`.
 *
 * @param {string} [configuredUrl] - Optional base URL or full contact endpoint.
 * @returns {string} Normalized contact API URL.
 */
export function resolveContactApiUrl(configuredUrl = import.meta.env.VITE_CONTACT_API_URL) {
  const normalizedUrl = typeof configuredUrl === "string" ? configuredUrl.trim() : "";

  if (!normalizedUrl) {
    return CONTACT_ENDPOINT_PATH;
  }

  const withoutTrailingSlash = normalizedUrl.replace(/\/+$/u, "");

  if (withoutTrailingSlash.endsWith(CONTACT_ENDPOINT_PATH)) {
    return withoutTrailingSlash;
  }

  return `${withoutTrailingSlash}${CONTACT_ENDPOINT_PATH}`;
}

const formatContactMessageValue = (value) => {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value ?? "").trim();
};

const buildContactMessage = (formValue) => {
  const lines = [
    "Portfolio Contact Submission",
    `Full Name: ${formatContactMessageValue(formValue.fullName)}`,
    `Email: ${formatContactMessageValue(formValue.email)}`,
    formValue.reason ? `Reason: ${formatContactMessageValue(formValue.reason)}` : null,
    formValue.budget ? `Estimated budget: ${formatContactMessageValue(formValue.budget)}` : null,
    Array.isArray(formValue.contactMethods) && formValue.contactMethods.length
      ? `Preferred contact method: ${formValue.contactMethods.map(formatContactMessageValue).join(", ")}`
      : null,
    requiresPhoneContact(formValue) && formatContactMessageValue(formValue.phone)
      ? `Phone number: ${formatContactMessageValue(formValue.phone)}`
      : null,
    formValue.timeline ? `Timeline: ${formatContactMessageValue(formValue.timeline)}` : null,
    formValue.wantsNda ? "NDA required: Yes" : null,
    formValue.launchDate
      ? `Target launch date: ${formatContactMessageValue(formValue.launchDate)}`
      : null,
    `Project details: ${formatContactMessageValue(formValue.message)}`,
  ];

  return lines.filter(Boolean).join("\n");
};

/**
 * Build the payload expected by the deployed email microservice.
 *
 * @param {Object} formValue - Form values emitted by the schema-driven form.
 * @returns {ContactRequestPayload} Contact API payload.
 */
export function buildContactRequestPayload(formValue = {}) {
  return {
    name: formatContactMessageValue(formValue.fullName),
    email: formatContactMessageValue(formValue.email),
    message: buildContactMessage(formValue),
  };
}

const MEETING_TIME_LABELS = Object.freeze({
  "10:00": "10:00 AM Central Time",
  "13:00": "1:00 PM Central Time",
  "15:00": "3:00 PM Central Time",
});

/**
 * Build the email-service payload for a first-party meeting request.
 *
 * @param {Object} meetingRequest - Values emitted by the meeting-request form.
 * @returns {ContactRequestPayload} Contact API payload.
 */
export function buildMeetingRequestPayload(meetingRequest = {}) {
  const preferredTime = formatContactMessageValue(meetingRequest.preferredTime);
  const preferredTimeLabel = MEETING_TIME_LABELS[preferredTime] || preferredTime;
  const message = [
    "Portfolio Meeting Request",
    "Status: Pending confirmation",
    `Preferred date: ${formatContactMessageValue(meetingRequest.preferredDate)}`,
    `Preferred time: ${preferredTimeLabel}`,
    "Duration: 30 minutes",
    `Discussion: ${formatContactMessageValue(meetingRequest.discussion)}`,
  ].join("\n");

  return {
    name: formatContactMessageValue(meetingRequest.fullName),
    email: formatContactMessageValue(meetingRequest.email),
    message,
  };
}

/**
 * Send a normalized JSON request to the portfolio contact service using POST /api/contact.
 * The configured URL may identify the service base or the complete endpoint.
 * Successful HTTP responses may provide a JSON message for the confirmation.
 * Non-success responses reject the request, and requests time out after 60 seconds.
 *
 * @param {ContactRequestPayload} requestPayload - Payload sent as application/json.
 * @returns {Promise<string>} Service confirmation message or default success text.
 * @throws {Error} When the service rejects the request or a network failure occurs.
 * @throws {DOMException} When the client aborts a timed-out request.
 */
async function postContactRequest(requestPayload) {
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(new DOMException("The request timed out.", "TimeoutError")),
    CONTACT_REQUEST_TIMEOUT_MS
  );
  try {
    const response = await fetch(resolveContactApiUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestPayload),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (controller.signal.aborted) throw controller.signal.reason;

    if (!response.ok) {
      throw new Error(payload?.message || "Contact request failed.");
    }
    return payload?.message || "Request sent successfully.";
  } catch (error) {
    if (controller.signal.aborted) throw controller.signal.reason;
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Contact page.
 *
 * Responsibilities:
 * - Render resume preview actions.
 * - Render the schema-driven contact form via SectionRenderer.
 * - Handle async form submission state.
 * - Surface success and error feedback to the user.
 *
 * @returns {JSX.Element} Rendered contact page.
 */
export default function Contact() {
  const [statusMessage, setStatusMessage] = useState("");
  const handleContactSubmit = useCallback(async (formValue) => {
    const request = buildContactRequestPayload(formValue);
    if (!request.name || !request.email || !formatContactMessageValue(formValue.message)) {
      setStatusMessage("Please provide your name, email address, and project details.");
      return;
    }
    if (requiresPhoneContact(formValue) && !formatContactMessageValue(formValue.phone)) {
      setStatusMessage("Please provide a phone number for your preferred contact method.");
      return;
    }
    setStatusMessage("Sending message...");

    try {
      const responseMessage = await postContactRequest(request);
      setStatusMessage(responseMessage || "Message sent successfully.");
    } catch (error) {
      setStatusMessage(
        error?.name === "TimeoutError"
          ? "The request timed out. Please contact me directly to confirm delivery."
          : "Message could not be sent. Please use email or phone instead."
      );
    }
  }, []);
  const handleMeetingSubmit = useCallback(
    (meetingRequest) => postContactRequest(buildMeetingRequestPayload(meetingRequest)),
    []
  );
  const contactFormSection = useMemo(
    () => ({
      id: "contact-form-section",
      title: contactForm.title,
      navLabel: "Message",
      blocks: [
        {
          id: "contact-form-block",
          type: BlockType.FORM,
          schema: contactForm,
          onSubmit: handleContactSubmit,
        },
      ],
    }),
    [handleContactSubmit]
  );

  return (
    <SectionRegistryProvider>
      <div className="contact-page page-wrapper ly-wrapper ly-wrapper--wide ly-stack">
        <UnifiedNavigation activePage={PageRoute.CONTACT} />

        <main className="contact-content app-main" role="main">
          <div className="contact-centered-stack ly-stack">
            <PageHeader
              className="contact-page-header"
              title="Contact Kyle Foster"
              subTitle={CONTACT_INTRO}
            />
            <SectionRenderer section={contactSections[0]} />
            <div className="contact-resume-actions">
              <ResumePreviewTrigger
                buttonText="Preview Resume"
                resume={resumeData}
                variant={Variant.PRIMARY}
                size={Size.MD}
              />
              <Btn
                text="Download PDF"
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                variant={Variant.SUBTLE}
                size={Size.MD}
                icon="download"
              />
            </div>
            <SectionRenderer section={contactFormSection} />
            <p className="contact-form-status" role="status" aria-live="polite">
              {statusMessage}
            </p>
            <MeetingScheduler onSubmit={handleMeetingSubmit} />
          </div>
        </main>
        <Footer />
      </div>
    </SectionRegistryProvider>
  );
}
