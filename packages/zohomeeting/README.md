# @corsair-dev/zohomeeting

Zoho Meeting v2 meetings, webinars, polls, recordings, reports, and AV SDK sessions.

## Install

```bash
pnpm add @corsair-dev/zohomeeting
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `departments.get` | `zohomeeting.api.departments.get` | `read` | Get specific department details using department Id. |
| `departments.getByName` | `zohomeeting.api.departments.getByName` | `read` | Get specific department details using department name. |
| `departments.list` | `zohomeeting.api.departments.list` | `read` | Get details of all departments. |
| `departments.listAdmins` | `zohomeeting.api.departments.listAdmins` | `read` | Get list of admins in a department. |
| `departments.listMembers` | `zohomeeting.api.departments.listMembers` | `read` | Get list of members in a department. |
| `departments.listUsers` | `zohomeeting.api.departments.listUsers` | `read` | Get list of users in a department. |
| `languages.getCurrent` | `zohomeeting.api.languages.getCurrent` | `read` | Get current language. |
| `languages.list` | `zohomeeting.api.languages.list` | `read` | Get list of languages. |
| `licenses.get` | `zohomeeting.api.licenses.get` | `read` | Get Current License Details. |
| `meetings.create` | `zohomeeting.api.meetings.create` | `destructive` | Schedule a meeting. Zoho may invite the supplied participants. |
| `meetings.delete` | `zohomeeting.api.meetings.delete` | `destructive` | Delete Meeting API. |
| `meetings.get` | `zohomeeting.api.meetings.get` | `read` | Get Meeting API. |
| `meetings.list` | `zohomeeting.api.meetings.list` | `read` | List of Meeting API. |
| `meetings.listParticipants` | `zohomeeting.api.meetings.listParticipants` | `read` | Meeting Participant Report. |
| `meetings.update` | `zohomeeting.api.meetings.update` | `destructive` | Change a scheduled meeting. Zoho may notify the participants. |
| `polls.create` | `zohomeeting.api.polls.create` | `write` | Create Poll. |
| `polls.delete` | `zohomeeting.api.polls.delete` | `destructive` | Delete Poll. |
| `polls.list` | `zohomeeting.api.polls.list` | `read` | Poll List. |
| `polls.update` | `zohomeeting.api.polls.update` | `write` | Update Poll. |
| `recordings.delete` | `zohomeeting.api.recordings.delete` | `destructive` | Delete specific recording using the erecording Id. |
| `recordings.download` | `zohomeeting.api.recordings.download` | `read` | Download a recording using the event ID and service from its download URL. |
| `recordings.get` | `zohomeeting.api.recordings.get` | `read` | Get specific recording using the meeting key. |
| `recordings.list` | `zohomeeting.api.recordings.list` | `read` | Get all recordings. |
| `reports.listAttendees` | `zohomeeting.api.reports.listAttendees` | `read` | Attendee Report. |
| `reports.listPollResults` | `zohomeeting.api.reports.listPollResults` | `read` | Poll Report. |
| `reports.listQuestions` | `zohomeeting.api.reports.listQuestions` | `read` | Question Report. |
| `sdkSessions.convert` | `zohomeeting.api.sdkSessions.convert` | `destructive` | Convert an existing Zoho Meeting into an AV SDK session. |
| `sdkSessions.get` | `zohomeeting.api.sdkSessions.get` | `read` | Get SDK Session. |
| `sdkSessions.list` | `zohomeeting.api.sdkSessions.list` | `read` | Get List of SDK Sessions. |
| `sdkSessions.schedule` | `zohomeeting.api.sdkSessions.schedule` | `destructive` | Schedule a SDK session. |
| `sdkSessions.start` | `zohomeeting.api.sdkSessions.start` | `destructive` | Create an Instant Session. |
| `timeZones.list` | `zohomeeting.api.timeZones.list` | `read` | Get list of time zones. |
| `users.get` | `zohomeeting.api.users.get` | `read` | Get the details of a specific user. |
| `users.list` | `zohomeeting.api.users.list` | `read` | Get the List of Users. |
| `users.me` | `zohomeeting.api.users.me` | `read` | Get User Details. |
| `webinars.create` | `zohomeeting.api.webinars.create` | `destructive` | Create a Webinar. |
| `webinars.delete` | `zohomeeting.api.webinars.delete` | `destructive` | Delete Webinar API. |
| `webinars.get` | `zohomeeting.api.webinars.get` | `read` | Get Webinar API. |
| `webinars.list` | `zohomeeting.api.webinars.list` | `read` | List of Webinar API. |
| `webinars.listAttendees` | `zohomeeting.api.webinars.listAttendees` | `read` | Webinar Attendee Report. |
| `webinars.listRegistrants` | `zohomeeting.api.webinars.listRegistrants` | `read` | Registration. |
| `webinars.registerMany` | `zohomeeting.api.webinars.registerMany` | `destructive` | Register multiple people for a webinar. Use sendMail to request email notifications. |
| `webinars.update` | `zohomeeting.api.webinars.update` | `destructive` | Change a scheduled webinar and notify its registrants. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohomeeting

## License

Apache-2.0
