/**
 * @file src/components/features/MeetingScheduler/index.jsx
 * @description First-party meeting-request form for the portfolio Contact page.
 * @module components/features/MeetingScheduler
 */

import { useMemo, useState } from "react";
import Btn from "components/ui/Btn";
import { Variant } from "types/ui.types";
import "./styles.css";

const MEETING_TIME_OPTIONS = Object.freeze([
  { label: "10:00 AM Central Time", value: "10:00" },
  { label: "1:00 PM Central Time", value: "13:00" },
  { label: "3:00 PM Central Time", value: "15:00" },
]);

/**
 * Return tomorrow's local calendar date for the native date input.
 *
 * @returns {string} Minimum selectable date in `YYYY-MM-DD` format.
 */
function getMinimumMeetingDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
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
  const minimumDate = useMemo(getMinimumMeetingDate, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const meetingRequest = readMeetingRequest(form);

    if (!isWeekday(meetingRequest.preferredDate)) {
      setStatusMessage("Please choose a Monday-through-Friday meeting date.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("Sending meeting request...");

    try {
      const responseMessage = await onSubmit(meetingRequest);
      setStatusMessage(responseMessage || "Meeting request sent. I will confirm by email.");
      form.reset();
    } catch {
      setStatusMessage("Meeting request could not be sent. Please use email or phone instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-meeting-section" aria-labelledby="contact-meeting-title">
      <div className="contact-meeting-intro">
        <h2 id="contact-meeting-title">Schedule a conversation</h2>
        <p>
          Choose a preferred 30-minute time. This sends a request directly through my portfolio; the
          meeting is reserved after I confirm it by email.
        </p>
      </div>

      <form
        className="contact-meeting-form"
        aria-label="Schedule a conversation"
        onSubmit={handleSubmit}
      >
        <div className="contact-meeting-grid">
          <div className="contact-meeting-field">
            <label htmlFor="meeting-full-name">Your name</label>
            <input
              id="meeting-full-name"
              name="fullName"
              autoComplete="name"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="contact-meeting-field">
            <label htmlFor="meeting-email">Your email</label>
            <input
              id="meeting-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="contact-meeting-field">
            <label htmlFor="meeting-date">Preferred date</label>
            <input
              id="meeting-date"
              name="preferredDate"
              type="date"
              min={minimumDate}
              required
              disabled={isSubmitting}
              aria-describedby="meeting-date-help"
            />
            <small id="meeting-date-help">Weekdays only.</small>
          </div>
          <div className="contact-meeting-field">
            <label htmlFor="meeting-time">Preferred time (Central Time)</label>
            <select
              id="meeting-time"
              name="preferredTime"
              required
              disabled={isSubmitting}
              defaultValue=""
            >
              <option value="" disabled>
                Choose a time
              </option>
              {MEETING_TIME_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="contact-meeting-field">
          <label htmlFor="meeting-discussion">What would you like to discuss?</label>
          <textarea
            id="meeting-discussion"
            name="discussion"
            rows={4}
            maxLength={1200}
            required
            disabled={isSubmitting}
            aria-describedby="meeting-discussion-help"
          />
          <small id="meeting-discussion-help">
            A short agenda helps me prepare for the conversation.
          </small>
        </div>
        <div className="contact-meeting-actions">
          <Btn
            type="submit"
            text={isSubmitting ? "Sending request..." : "Request meeting"}
            variant={Variant.PRIMARY}
            disabled={isSubmitting}
          />
          <p className="contact-meeting-status" role="status" aria-live="polite">
            {statusMessage}
          </p>
        </div>
      </form>
    </section>
  );
}
