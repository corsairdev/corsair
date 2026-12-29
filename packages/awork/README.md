# awork for Corsair

Run projects in awork: plan projects, tasks and milestones, assign people, comment, share files, track time, look after clients, see who is busy, and follow what changes as events.

## Connect

An admin of the workspace opens Settings > Integrations > API Clients in awork and adds a client. It needs a redirect address, but a key never uses it, so any address of your own will do. In the menu of the client, choose Manage API Keys and add a key with access to Work and Users, and to Workspace settings for events. Copy it right away: awork shows it only once.

Install `@corsair-dev/awork` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { awork } from '@corsair-dev/awork';

const corsair = createCorsair({
  plugins: [
    awork({
      key: process.env.AWORK_API_KEY,
    }),
  ],
});

const result = await corsair.awork.api.tasks.list({"filterby": "taskStatus/type ne 'done' and dueOn ge datetime'2026-12-01T00:00:00' and dueOn lt datetime'2027-01-01T00:00:00'", "orderby": "dueOn asc", "pageSize": 50});
```

## Good to know

An API key belongs to an API user, not to a person. Tasks, comments and private tasks made with it come from that user. To act as a person, sign in with an OAuth app of your own.

Lists come in pages of 100 unless you give pageSize. Go on with page until a page comes back shorter than pageSize.

filterby narrows a list, such as name eq 'Research' or projectStatus/type eq 'progress'. Join parts with and, or and not. IDs are written as guid'...' and dates as datetime'2026-12-01T00:00:00'. Two single quotes stand for one apostrophe inside a text.

Durations are in seconds.

Updates keep what you leave out. awork itself replaces the whole record, so the plugin reads it first and sends it back with your changes. A change that someone makes in awork at the same moment can be lost.

Comments, new assignees and new statuses can notify people. Their own settings in awork decide whether they get an email.

A project can have automations. A new task, tag, date, status, comment, checked item, assignee, predecessor or time entry can start them. They can email people, assign tasks, write to Slack or call another service, whatever the settings of a person are.

The user behind an API key is an admin unless someone changes that. The locks a workspace sets for closed projects and past days don't stop admins, so they don't stop the key.

Deleting a project, task or company also touches its tracked time, so these operations ask what to do with it.

awork allows 50 requests a second and 1,000 a minute.

To receive events on your own server, give the webhook in awork a header `x-awork-secret` with a long random secret, and save the same secret as webhook_signature. Without a database, pass it to the plugin as webhookSecret instead, which works for the default tenant only, and not for calls that name an account. Deliveries without it are refused.

[awork API reference](https://developers.awork.com)
