# @corsair-dev/zohocalendar

Zoho Calendar API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohocalendar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.list` | `zohocalendar.api.activity.list` | `read` | List organization activity logs as a Calendar administrator. |
| `attachments.download` | `zohocalendar.api.attachments.download` | `read` | Download an attachment from a calendar event. |
| `attachments.upload` | `zohocalendar.api.attachments.upload` | `write` | Upload a file to attach to a calendar event. |
| `availability.get` | `zohocalendar.api.availability.get` | `read` | Check free and busy times for a calendar user. |
| `calendars.create` | `zohocalendar.api.calendars.create` | `write` | Create a new personal calendar. |
| `calendars.delete` | `zohocalendar.api.calendars.delete` | `destructive` | Delete a calendar and its data. |
| `calendars.get` | `zohocalendar.api.calendars.get` | `read` | Get the configuration and access privileges of a calendar. |
| `calendars.list` | `zohocalendar.api.calendars.list` | `read` | List the calendars accessible to the connected user. |
| `calendars.update` | `zohocalendar.api.calendars.update` | `destructive` | Update the calendar configuration and visibility. |
| `events.create` | `zohocalendar.api.events.create` | `destructive` | Create an event and notify attendees when requested. |
| `events.delete` | `zohocalendar.api.events.delete` | `destructive` | Delete an event or one of its recurring instances. |
| `events.get` | `zohocalendar.api.events.get` | `read` | Get a calendar event by its unique ID. |
| `events.list` | `zohocalendar.api.events.list` | `read` | List events in a date range of up to 31 days. |
| `events.listGroupAttendees` | `zohocalendar.api.events.listGroupAttendees` | `read` | List attendance responses for the members of an invited group. |
| `events.listInstances` | `zohocalendar.api.events.listInstances` | `read` | List occurrences of a recurring event in a date range. |
| `events.move` | `zohocalendar.api.events.move` | `destructive` | Move an existing event into another calendar. |
| `events.patch` | `zohocalendar.api.events.patch` | `destructive` | Update only the supplied event fields. |
| `events.search` | `zohocalendar.api.events.search` | `read` | Search for calendar events over a date range. |
| `events.smartAdd` | `zohocalendar.api.events.smartAdd` | `destructive` | Create an event from a natural language title. |
| `events.update` | `zohocalendar.api.events.update` | `destructive` | Replace event details, including attachment removals. |
| `groups.list` | `zohocalendar.api.groups.list` | `read` | List group calendars available to the connected user. |
| `notifications.get` | `zohocalendar.api.notifications.get` | `read` | Get the current calendar notification settings. |
| `notifications.update` | `zohocalendar.api.notifications.update` | `destructive` | Set notification recipients and reminder preferences. |
| `settings.get` | `zohocalendar.api.settings.get` | `read` | Get the current user calendar settings. |
| `settings.update` | `zohocalendar.api.settings.update` | `write` | Update display and invitation preferences. |
| `shares.list` | `zohocalendar.api.shares.list` | `read` | List how the calendar is shared. |
| `shares.update` | `zohocalendar.api.shares.update` | `destructive` | Add, edit, or revoke calendar access for a user or group. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohocalendar

## License

Apache-2.0
