# @corsair-dev/icloudcalendar

Read and manage iCloud calendars and events: list, search, create, edit, repeat, invite and check free time.

## Install

```bash
pnpm add @corsair-dev/icloudcalendar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `icloudcalendar.api.account.get` | `read` | Get the account owner's name, email addresses and phone numbers |
| `availability.get` | `icloudcalendar.api.availability.get` | `read` | Get the busy times in a date range, without event details. Free, cancelled and declined events are left out |
| `calendars.create` | `icloudcalendar.api.calendars.create` | `write` | Add a new, empty calendar |
| `calendars.delete` | `icloudcalendar.api.calendars.delete` | `destructive` | Delete a calendar and every event in it. Guests of those events may be told they are cancelled |
| `calendars.list` | `icloudcalendar.api.calendars.list` | `read` | List the calendars in the iCloud account, with their ids, names and colors |
| `calendars.update` | `icloudcalendar.api.calendars.update` | `write` | Change a calendar's name, color or description |
| `events.create` | `icloudcalendar.api.events.create` | `write` | Add an event to a calendar, once or repeating. To invite people, call events.invite afterwards |
| `events.delete` | `icloudcalendar.api.events.delete` | `destructive` | Delete an event, its whole series, or one date of it. Guests get a cancellation; deleting an invitation declines it |
| `events.export` | `icloudcalendar.api.events.export` | `read` | Get an event as an .ics file, to hand to another app |
| `events.get` | `icloudcalendar.api.events.get` | `read` | Get one event, or one date of a repeating event |
| `events.import` | `icloudcalendar.api.events.import` | `write` | Add the events of an .ics file to a calendar. Guest lists and email alerts are left out, so nobody is emailed |
| `events.invite` | `icloudcalendar.api.events.invite` | `destructive` | Add guests to an event. iCloud emails each one an invitation, and notified on each guest says whether it could |
| `events.list` | `icloudcalendar.api.events.list` | `read` | List or search the events in a date range, in all calendars or some. A repeating event appears once for each date |
| `events.move` | `icloudcalendar.api.events.move` | `write` | Move an event to another calendar in the same account. People who share that calendar can then see it |
| `events.respond` | `icloudcalendar.api.events.respond` | `destructive` | Accept, decline or tentatively accept an invitation. iCloud tells the organizer |
| `events.uninvite` | `icloudcalendar.api.events.uninvite` | `destructive` | Take guests off an event. iCloud emails each one a cancellation, but does not report whether it could |
| `events.update` | `icloudcalendar.api.events.update` | `write` | Change an event, its whole series, or one date of it. Only the fields you send change. Dates of a series that were changed on their own keep their own values. Refuses an event with guests: use events.updateAndNotify for those |
| `events.updateAndNotify` | `icloudcalendar.api.events.updateAndNotify` | `destructive` | Change an event that has guests. iCloud normally emails them about it, and notified on each guest says whether it did. The change is saved either way, so when notified is false or null, do not count on them knowing |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/icloudcalendar

## License

Apache-2.0
