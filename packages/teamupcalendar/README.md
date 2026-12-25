# @corsair-dev/teamupcalendar

Manage a Teamup calendar: find, create, change and undo events, work with sub-calendars, comments, signups, attachments and reminders, and give or take back access.

## Install

```bash
pnpm add @corsair-dev/teamupcalendar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.upload` | `teamupcalendar.api.attachments.upload` | `write` | Upload a file, from content or an https address. Give the reply to attachments of events.create or events.update within a few minutes. |
| `calendar.get` | `teamupcalendar.api.calendar.get` | `read` | Get the calendar: title, time zone, custom fields, sub-calendars and what this key may do. |
| `comments.create` | `teamupcalendar.api.comments.create` | `destructive` | Add a comment to an event, which others with access can see. |
| `comments.delete` | `teamupcalendar.api.comments.delete` | `destructive` | Delete a comment on an event. |
| `comments.update` | `teamupcalendar.api.comments.update` | `destructive` | Change a comment on an event. |
| `events.create` | `teamupcalendar.api.events.create` | `write` | Create an event, or a recurring one with rrule. People who follow the calendar can get a notification from Teamup. |
| `events.delete` | `teamupcalendar.api.events.delete` | `destructive` | Delete an event. For a recurring event, redit says which occurrences go. events.undo can bring it back for an hour. |
| `events.exportIcs` | `teamupcalendar.api.events.exportIcs` | `read` | Get an event as an iCalendar file, for another calendar program. |
| `events.get` | `teamupcalendar.api.events.get` | `read` | Get one event with its comments, signups, reminders and history. |
| `events.getPageUrl` | `teamupcalendar.api.events.getPageUrl` | `destructive` | Get the address of the page of an event. Whoever has it can see the event without access to the calendar, and can comment and sign up where the event allows it. |
| `events.list` | `teamupcalendar.api.events.list` | `read` | List events in a date range, with every occurrence of recurring events. Without dates it is today only. |
| `events.listChanged` | `teamupcalendar.api.events.listChanged` | `read` | List events that were created, changed or deleted since a Unix time of at most 30 days ago. Events that were created and deleted since then are left out unless mode is monitor. Use timestamp from the reply for the next call. |
| `events.search` | `teamupcalendar.api.events.search` | `read` | Find events by words in a date range. Without dates it is today only. |
| `events.undo` | `teamupcalendar.api.events.undo` | `destructive` | Undo a change, creation or deletion of an event from the past hour. It needs the undo_id from the reply to that change. |
| `events.update` | `teamupcalendar.api.events.update` | `destructive` | Change an event. Send the whole event: read it with events.get first. Teamup documents a default for notes (empty), rrule (empty) and all_day (false) when they are left out, so they are required here. For other values it does not say what happens. For a recurring event, redit says which occurrences change. People who follow the calendar can get a notification. |
| `keys.create` | `teamupcalendar.api.keys.create` | `destructive` | Give access to the calendar with a new link. key in the reply is the last part of that link and is not shown again, so keep it. Needs an administrator link. |
| `keys.delete` | `teamupcalendar.api.keys.delete` | `destructive` | Take access away for good. The link stops working at once. Needs an administrator link. |
| `keys.get` | `teamupcalendar.api.keys.get` | `read` | Get one access key with its role, without the secret key itself. Needs an administrator link. |
| `keys.list` | `teamupcalendar.api.keys.list` | `read` | List who has access to the calendar and with which role. The secret keys themselves are left out. Needs an administrator link. |
| `keys.update` | `teamupcalendar.api.keys.update` | `destructive` | Change what an access key may do, or switch it off with active false. Needs an administrator link. |
| `reminders.getDefaults` | `teamupcalendar.api.reminders.getDefaults` | `read` | Get the default reminders of this user for one sub-calendar. |
| `reminders.listDefaults` | `teamupcalendar.api.reminders.listDefaults` | `read` | List the default reminders of this user for all sub-calendars. |
| `reminders.setDefaults` | `teamupcalendar.api.reminders.setDefaults` | `destructive` | Replace the default reminders of this user for one sub-calendar. The ones you leave out are removed. |
| `reminders.setForEvent` | `teamupcalendar.api.reminders.setForEvent` | `destructive` | Replace the reminders of this user for one event, in place of the defaults. |
| `signups.create` | `teamupcalendar.api.signups.create` | `destructive` | Sign someone up for an event with their name and email address. Teamup can email them. |
| `signups.delete` | `teamupcalendar.api.signups.delete` | `destructive` | Take someone off the list of an event. |
| `signups.list` | `teamupcalendar.api.signups.list` | `read` | List who signed up for an event. |
| `signups.update` | `teamupcalendar.api.signups.update` | `destructive` | Change the name or email address of a signup. |
| `subcalendars.create` | `teamupcalendar.api.subcalendars.create` | `write` | Create a sub-calendar. Needs an administrator link. |
| `subcalendars.delete` | `teamupcalendar.api.subcalendars.delete` | `destructive` | Delete a sub-calendar. Needs an administrator link. |
| `subcalendars.get` | `teamupcalendar.api.subcalendars.get` | `read` | Get one sub-calendar. |
| `subcalendars.list` | `teamupcalendar.api.subcalendars.list` | `read` | List sub-calendars with their ids, names and colors. |
| `subcalendars.update` | `teamupcalendar.api.subcalendars.update` | `destructive` | Change a sub-calendar. feed_url cannot be the masked address from a reply. active false hides it and its events from others. Needs an administrator link. |

## Auth

Request a free API key at https://teamup.com/api-keys/request. Then open Settings > Sharing in your Teamup calendar, create a link with the permission you need, and copy it.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/teamupcalendar

## License

Apache-2.0
