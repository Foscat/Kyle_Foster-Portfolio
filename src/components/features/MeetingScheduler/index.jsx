/**
 * @file src/components/features/MeetingScheduler/index.jsx
 * @description First-party meeting-request form for the portfolio Contact page.
 * @module components/features/MeetingScheduler
 */

import { useRef, useState } from "react";
import { Card, Form, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import Btn from "components/ui/Btn";
import { Variant } from "types/ui.types";
import "./styles.css";

const MEETING_TIME_OPTIONS = Object.freeze([
  { label: "10:00 AM Central Time", value: "10:00" },
  { label: "1:00 PM Central Time", value: "13:00" },
  { label: "3:00 PM Central Time", value: "15:00" },
]);

/**
 * Return tomorrow's calendar date in Central Time for the native date input.
 *
 * @returns {string} Minimum selectable date in `YYYY-MM-DD` format.
 */
function getMinimumMeetingDate() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const calendar = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return new Date(
    Date.UTC(Number(calendar.year), Number(calendar.month) - 1, Number(calendar.day) + 1)
  )
    .toISOString()
    .slice(0, 10);
}

/**
 * Determine whether a calendar date falls on a Monday-through-Friday workday.
 * UTC construction keeps the result independent from the visitor's local offset.
 *
 * @param {string} dateValue - Calendar date in `YYYY-MM-DD` format.
 * @returns {boolean} Whether the date is a weekday.
 */
function isWeekday(dateValue) {
  const parts = String(dateValue)
    .split("-")
    .map((part) => Number.parseInt(part, 10));

  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) {
    return false;
  }

  const [year, month, day] = parts;
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

  return weekday >= 1 && weekday <= 5;
}

/**
 * Read normalized meeting-request values from a submitted native form.
 *
 * @param {HTMLFormElement} formElement - Submitted form element.
 * @returns {{fullName: string, email: string, preferredDate: string, preferredTime: string, discussion: string}} Meeting request values.
 */
function readMeetingRequest(formElement) {
  const formData = new FormData(formElement);

  return {
    fullName: String(formData.get("fullName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    preferredDate: String(formData.get("preferredDate") ?? "").trim(),
    preferredTime: String(formData.get("preferredTime") ?? "").trim(),
    discussion: String(formData.get("discussion") ?? "").trim(),
  };
}

/**
 * Render a first-party meeting-request workflow without loading a scheduling vendor.
 * Requests remain pending until Kyle confirms the proposed time by email.
 *
 * @param {Object} props - Component props.
 * @param {Function} props.onSubmit - Sends normalized request values and resolves a status message.
 * @returns {JSX.Element} Accessible meeting-request section.
 */
export default function MeetingScheduler({ onSubmit }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const requestPending = useRef(false);
  const minimumDate = getMinimumMeetingDate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (requestPending.current) return;
    const form = event.currentTarget;
    const meetingRequest = readMeetingRequest(form);

    if (!meetingRequest.fullName || !meetingRequest.email || !meetingRequest.discussion) {
      setStatusMessage("Please provide your name, email address, and discussion details.");
      return;
    }
    if (meetingRequest.preferredDate < getMinimumMeetingDate()) {
      setStatusMessage("Please choose a date starting tomorrow in Central Time.");
      return;
    }
    if (!isWeekday(meetingRequest.preferredDate)) {
      setStatusMessage("Please choose a Monday-through-Friday meeting date.");
      return;
    }

    requestPending.current = true;
    setIsSubmitting(true);
    setStatusMessage("Sending meeting request...");

    try {
      const responseMessage = await onSubmit(meetingRequest);
      setStatusMessage(responseMessage || "Meeting request sent. I will confirm by email.");
      form.reset();
    } catch (error) {
      setStatusMessage(
        error?.name === "TimeoutError"
          ? "The meeting request timed out. Please contact me directly to confirm delivery."
          : "Meeting request could not be sent. Please use email or phone instead."
      );
    } finally {
      requestPending.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <Card as="section" className="contact-meeting-section" aria-labelledby="contact-meeting-title">
      <Card.Header className="contact-meeting-intro">
        <h2 id="contact-meeting-title">Schedule a conversation</h2>
        <p>
          Send me your preferred 30-minute time. I&apos;ll confirm availability by email before the
          meeting is reserved.
        </p>
      </Card.Header>
      <Card.Body>
        <Form
          className="contact-meeting-form"
          aria-label="Schedule a conversation"
          aria-busy={isSubmitting}
          onSubmit={handleSubmit}
        >
          <Layout.Grid minColumnWidth="15rem" gap={3}>
            <Form.Input
              id="meeting-full-name"
              name="fullName"
              label="Your name"
              autoComplete="name"
              required
              disabled={isSubmitting}
            />
            <Form.Input
              id="meeting-email"
              name="email"
              label="Your email"
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
            />
            <Form.DatePicker
              id="meeting-date"
              name="preferredDate"
              label="Preferred date"
              min={minimumDate}
              helpText="Weekdays only, in Central Time."
              required
              disabled={isSubmitting}
            />
            <Form.Select
              id="meeting-time"
              name="preferredTime"
              label="Preferred time (Central Time)"
              placeholder="Choose a time"
              options={MEETING_TIME_OPTIONS}
              defaultValue=""
              required
              disabled={isSubmitting}
            />
          </Layout.Grid>
          <Form.TextArea
            id="meeting-discussion"
            name="discussion"
            label="What would you like to discuss?"
            rows={4}
            maxLength={1200}
            required
            disabled={isSubmitting}
            helpText="A short agenda helps me prepare for the conversation."
          />
          <Layout.Cluster gap={3} className="contact-meeting-actions">
            <Btn
              type="submit"
              text={isSubmitting ? "Sending request..." : "Request meeting"}
              variant={Variant.PRIMARY}
              disabled={isSubmitting}
              loading={isSubmitting}
            />
            <p className="contact-meeting-status" role="status" aria-live="polite">
              {statusMessage}
            </p>
          </Layout.Cluster>
        </Form>
      </Card.Body>
    </Card>
  );
}
