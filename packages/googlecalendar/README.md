# @corsair-dev/googlecalendar

Google calendar plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/googlecalendar
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calendar.getAvailability` | `googlecalendar.api.calendar.getAvailability` | `read` | Busy time ranges only, no event details; use events.getMany to see the events |
| `events.create` | `googlecalendar.api.events.create` | `write` | Create a new calendar event |
| `events.delete` | `googlecalendar.api.events.delete` | `destructive` | Delete a calendar event [DESTRUCTIVE] |
| `events.get` | `googlecalendar.api.events.get` | `read` | Get one event by its event id, not the iCalUID. For one occurrence of a recurring event, use the instance id from events.getMany with singleEvents true |
| `events.getMany` | `googlecalendar.api.events.getMany` | `read` | List events in a time window. Set singleEvents true or recurring events appear once; page with pageToken until nextPageToken is empty |
| `events.update` | `googlecalendar.api.events.update` | `write` | Update an existing calendar event |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## For AI agents: `googlecalendarmcp`

Google asks AI agents to reach Google Calendar through its own MCP server. This package has a second plugin for that, which needs `corsair` 0.2.210 or newer. `googlecalendarmcp()` has the operations of `googlecalendar()` under the same names and with the same inputs, and calls `https://calendarmcp.googleapis.com/mcp/v1`. Use `googlecalendar()` for your own interface and `googlecalendarmcp()` for an agent.

```ts
import { googlecalendarmcp } from '@corsair-dev/googlecalendar/mcp';

createCorsair({ plugins: [googlecalendarmcp()], /* … */ });
```

- **OAuth client.** Give it a client of its own, marked "Use this client for an AI-powered agent" in Google Auth Platform. Its project needs `calendar-json.googleapis.com` and `calendarmcp.googleapis.com` turned on. The permissions are the ones `googlecalendar()` asks for.
- **Approvals.** Google can ask the person before a call runs. The call then fails with an approval link, and runs when it is repeated after they approve. This needs a `provider_request TEXT` column on `corsair_permissions`.
- **Storage.** It saves nothing it reads.

An input that Google's tools can't do fails with `NotCoveredError` before anything is sent. `googlecalendarmcp().remoteTools.covers(operation, input)` says so ahead of the call. What † marks can only be known from what Google holds, so it fails after a read, and before anything is changed.

On a company account Google can also ask the person before an agent reads an event of someone outside the company.

<!-- coverage -->
| Operation | Google tool | What differs | What it refuses |
|-----------|-------------|--------------|-----------------|
| `events.create` | `create_event` | Google asks the person to approve it when the event has other guests. The signed-in person is added as a guest when there are others. sendUpdates works; the googlecalendar plugin ignores it here. No kind, etag, iCalUID, sequence, source or conference id, nothing about working location, focus time or out of office, no anyoneCanAddSelf, locked, privateCopy or attendeesOmitted, and attachments have only a title and a link. | an event without a title, start or end, or with a day at one end and a time at the other; two time zones; a guest without an email or with a comment; a tentative, cancelled or confidential one; birthday, fromGmail and workingLocation events; a meeting link (conferenceDataVersion); attachments, source, anyoneCanAddSelf, sequence, originalStartTime and recurringEventId |
| `events.get` | `get_event` | No kind, etag, iCalUID, sequence, source or conference id, nothing about working location, focus time or out of office, no anyoneCanAddSelf, locked, privateCopy or attendeesOmitted, and attachments have only a title and a link. | maxAttendees |
| `events.getMany` | `list_events` | Without timeMax it ends at the start of the third year from now, or from timeMin if that is later. A page is at most 250 events. No nextSyncToken. No kind, etag, iCalUID, sequence, source or conference id, nothing about working location, focus time or out of office, no anyoneCanAddSelf, locked, privateCopy or attendeesOmitted, and attachments have only a title and a link. | singleEvents other than true; a list without timeMin; updatedMin, iCalUID, showDeleted and showHiddenInvitations; a page token from the googlecalendar plugin |
| `events.update` | `get_event`, `update_event`, `respond_to_event` | Google asks the person to approve it when the event has other guests. The event is read first and only what changed is sent. A colour, reminders, guest permissions, and a guest's answer or name that are left out stay as they are. maxAttendees does nothing. No kind, etag, iCalUID, sequence, source or conference id, nothing about working location, focus time or out of office, no anyoneCanAddSelf, locked, privateCopy or attendeesOmitted, and attachments have only a title and a link. | what events.create refuses about times, visibility and guests without an email; attachments, source and anyoneCanAddSelf; a meeting link (conferenceDataVersion); a change to how it repeats, so recurrence must be sent back as it was †; a change to its status or to a guest who is already there, except your own answer (not back to needsAction) and its comment †; your answer together with another change † |
| `events.delete` | `delete_event` | Google asks the person to approve it when the event has other guests. |  |
| `calendar.getAvailability` | `list_events` | Worked out from the events of each calendar: Google has no free/busy tool. A group is read as a calendar, so it comes back as not found. | groupExpansionMax; calendarExpansionMax; more than 2,500 events in one calendar † |
<!-- /coverage -->

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googlecalendar

## License

Apache-2.0
