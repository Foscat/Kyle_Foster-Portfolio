# srcComponentsFeaturesMeetingschedulerIndexComponent

- Source: `src/components/features/MeetingScheduler/index.jsx`

# srcComponentsFeaturesMeetingschedulerIndexComponent

## components/features/MeetingScheduler

First-party meeting-request form for the portfolio Contact page.

### module.exports()

Render a first-party meeting-request workflow without loading a scheduling vendor.
Requests remain pending until Kyle confirms the proposed time by email.

**Parameters**

- `props` (`Object`) - Component props.
- `props.onSubmit` (`function`) - Sends normalized request values and resolves a status message.

**Returns**

- `JSX.Element` - Accessible meeting-request section.

## getMinimumMeetingDate()

Return tomorrow's calendar date in Central Time for the native date input.

**Returns**

- `string` - Minimum selectable date in `YYYY-MM-DD` format.

## isWeekday()

Determine whether a calendar date falls on a Monday-through-Friday workday.
UTC construction keeps the result independent from the visitor's local offset.

**Parameters**

- `dateValue` (`string`) - Calendar date in `YYYY-MM-DD` format.

**Returns**

- `boolean` - Whether the date is a weekday.

## readMeetingRequest()

Read normalized meeting-request values from a submitted native form.

**Parameters**

- `formElement` (`HTMLFormElement`) - Submitted form element.

**Returns**

- `Object` - Meeting request values.
