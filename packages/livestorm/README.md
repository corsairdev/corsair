# @corsair-dev/livestorm

Manage Livestorm events, sessions, attendees, teams, asynchronous registration jobs and webhooks.

## Install

```bash
pnpm add @corsair-dev/livestorm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.addTag` | `livestorm.api.events.addTag` | `write` | Assign a tag to an event. If the tag does not exist, it will be created. |
| `events.create` | `livestorm.api.events.create` | `destructive` | Create a new event or duplicate an existing one. |
| `events.createSession` | `livestorm.api.events.createSession` | `destructive` | Create a new session for an event. |
| `events.delete` | `livestorm.api.events.delete` | `destructive` | Delete a single event. |
| `events.get` | `livestorm.api.events.get` | `read` | Retrieve a single event. |
| `events.getPerson` | `livestorm.api.events.getPerson` | `read` | Get the details of someone who engaged with an event (who either registered or attended a session of this event). |
| `events.list` | `livestorm.api.events.list` | `read` | List the events of your workspace. |
| `events.listPeople` | `livestorm.api.events.listPeople` | `read` | List all the people linked to all the sessions of an event. |
| `events.listSessions` | `livestorm.api.events.listSessions` | `read` | List all the sessions of an event. |
| `events.removeTag` | `livestorm.api.events.removeTag` | `destructive` | Remove a tag from an event. The tag itself is not deleted. |
| `events.replace` | `livestorm.api.events.replace` | `destructive` | Update an event with its full list of attributes. |
| `events.update` | `livestorm.api.events.update` | `destructive` | Partially update an event with some of its attributes. |
| `identity.getOrganization` | `livestorm.api.identity.getOrganization` | `read` | Get the currently connected workspace organization. |
| `identity.ping` | `livestorm.api.identity.ping` | `read` | Test whether your API token or OAuth2 access token works. |
| `jobs.get` | `livestorm.api.jobs.get` | `read` | Retrieve job's status. |
| `jobs.listTasks` | `livestorm.api.jobs.listTasks` | `read` | List all the tasks of a job. |
| `people.get` | `livestorm.api.people.get` | `read` | Retrieve someone's details. |
| `people.list` | `livestorm.api.people.list` | `read` | List all the people belonging to your workspace, who engaged with one of your event sessions at some point, including your team members. |
| `people.listAttributes` | `livestorm.api.people.listAttributes` | `read` | List the people_attributes of your workspace. |
| `sessions.delete` | `livestorm.api.sessions.delete` | `destructive` | Delete a single session. |
| `sessions.get` | `livestorm.api.sessions.get` | `read` | Retrieve a single session. |
| `sessions.getPerson` | `livestorm.api.sessions.getPerson` | `read` | Get the details of someone who engaged with a session (who either registered or attended the session). |
| `sessions.list` | `livestorm.api.sessions.list` | `read` | List all your event sessions. |
| `sessions.listChatMessages` | `livestorm.api.sessions.listChatMessages` | `read` | List all the chat messages of a session. |
| `sessions.listPeople` | `livestorm.api.sessions.listPeople` | `read` | List all the participants of a session. |
| `sessions.listQuestions` | `livestorm.api.sessions.listQuestions` | `read` | List all the questions of a session. |
| `sessions.listRecordings` | `livestorm.api.sessions.listRecordings` | `read` | List all the recordings of a session. |
| `sessions.register` | `livestorm.api.sessions.register` | `destructive` | Register a new participant for a session (either an external registrant or internal team member). |
| `sessions.registerBulk` | `livestorm.api.sessions.registerBulk` | `destructive` | Creates a job for registering multiple registrants to a session in the connected Livestorm workspace. |
| `sessions.removePerson` | `livestorm.api.sessions.removePerson` | `destructive` | Remove a registrant from a session using his/her ID. |
| `sessions.removePersonByEmail` | `livestorm.api.sessions.removePersonByEmail` | `destructive` | Remove a registrant from a session using his/her email address. |
| `sessions.replace` | `livestorm.api.sessions.replace` | `destructive` | Update a session with its full list of attributes. |
| `sessions.update` | `livestorm.api.sessions.update` | `destructive` | Partially update a session with some of its attributes. |
| `sessions.updatePerson` | `livestorm.api.sessions.updatePerson` | `destructive` | Update a contact's registration data for a specific session. This endpoint allows updating UTM tracking data (referrer, utm_source, utm_medium, etc.) and custom registration fields. Protected fields like email cannot be modified. For a team member, it also sets their role on this session (session_role). The role adds to the event's default roles, the member's event-level role and their workspace role: a lower session role does not remove what those already allow, so an event organizer set to session viewer stays an organizer. The event owner's session role cannot be set. |
| `users.create` | `livestorm.api.users.create` | `destructive` | Create a new team member user. |
| `users.delete` | `livestorm.api.users.delete` | `destructive` | Delete a team member user. |
| `users.list` | `livestorm.api.users.list` | `read` | List organization team members. |
| `webhooks.create` | `livestorm.api.webhooks.create` | `destructive` | Create a new webhook subscription. |
| `webhooks.delete` | `livestorm.api.webhooks.delete` | `destructive` | Delete a single webhook subscription. |
| `webhooks.list` | `livestorm.api.webhooks.list` | `read` | List all your webhook subscriptions. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/livestorm

## License

Apache-2.0
