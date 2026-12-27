# @corsair-dev/addevent

Create and share events and calendars with AddEvent, manage RSVP attendees and calendar subscribers, and look up RSVP forms, page templates and time zones.

## Install

```bash
pnpm add @corsair-dev/addevent
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendars.create` | `addevent.api.calendars.create` | `write` | Create a calendar that people can follow. |
| `calendars.delete` | `addevent.api.calendars.delete` | `destructive` | Delete a calendar for good, with all its events, all RSVP answers to them and all its subscribers. The last calendar of an account cannot be deleted. |
| `calendars.get` | `addevent.api.calendars.get` | `read` | Get one calendar with its links and counts. |
| `calendars.list` | `addevent.api.calendars.list` | `read` | List calendars with their links and how many people follow each. |
| `calendars.update` | `addevent.api.calendars.update` | `write` | Change the title, texts, time zone or look of a calendar. What you leave out stays. |
| `events.create` | `addevent.api.events.create` | `destructive` | Create an event with a page to share. Everyone who follows the calendar gets it in their own calendar, and it shows up on the pages the calendar is embedded in. |
| `events.delete` | `addevent.api.events.delete` | `destructive` | Delete an event for good, with the answers of its RSVP attendees. It disappears from the calendars of everyone who follows this calendar, and stays with people who added it by itself. |
| `events.get` | `addevent.api.events.get` | `read` | Get one event with its links, RSVP settings and counts. |
| `events.list` | `addevent.api.events.list` | `read` | List events, or find them by words, calendar, time or a value in custom_data. |
| `events.update` | `addevent.api.events.update` | `destructive` | Change an event. What you leave out stays. The change also reaches the calendars of everyone who follows this calendar, and not those of people who added the event by itself. AddEvent emails nobody about it. |
| `rsvpForms.list` | `addevent.api.rsvpForms.list` | `read` | List the RSVP forms you made. |
| `rsvps.create` | `addevent.api.rsvps.create` | `write` | Add an attendee to an event without a confirmation email. Reminders and follow-ups the event is set up to send still go to this address. |
| `rsvps.createAndNotify` | `addevent.api.rsvps.createAndNotify` | `destructive` | Add an attendee to an event and email them the confirmation, if the event has one. The organizers can get an email too. |
| `rsvps.delete` | `addevent.api.rsvps.delete` | `destructive` | Delete an attendee for good. They get no more emails about the event. |
| `rsvps.get` | `addevent.api.rsvps.get` | `read` | Get one attendee with their answers. |
| `rsvps.list` | `addevent.api.rsvps.list` | `read` | List attendees, or find them by event, calendar or answer. |
| `rsvps.update` | `addevent.api.rsvps.update` | `write` | Change the email, the answer or the form values of an attendee. What you leave out stays. If the account has notification flows for attendees, those can send an email. |
| `subscribers.delete` | `addevent.api.subscribers.delete` | `destructive` | Cut off someone who follows a calendar, for good. At the next sync all its events disappear from their calendar. |
| `subscribers.get` | `addevent.api.subscribers.get` | `read` | Get one person who follows a calendar. |
| `subscribers.list` | `addevent.api.subscribers.list` | `read` | List the people who follow your calendars, by calendar or status. |
| `templates.listForCalendars` | `addevent.api.templates.listForCalendars` | `read` | List the page designs for calendars: their own page, or the one for embedding. |
| `templates.listForEvents` | `addevent.api.templates.listForEvents` | `read` | List the page designs for events. |
| `timezones.list` | `addevent.api.timezones.list` | `read` | List the time zones AddEvent knows, with the time there now. |

## Auth

In AddEvent, open the account settings (dashboard.addevent.com/account/settings) and copy the API key. The API needs the Small Business plan or higher.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/addevent

## License

Apache-2.0
