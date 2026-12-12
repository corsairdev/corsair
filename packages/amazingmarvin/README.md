# @corsair-dev/amazingmarvin

Manage Amazing Marvin tasks, projects, calendars, reminders, time tracking, and habits.

## Install

```bash
pnpm add @corsair-dev/amazingmarvin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `amazingmarvin.api.account.get` | `read` | Retrieve information about your account. |
| `account.testKey` | `amazingmarvin.api.account.testKey` | `read` | Test whether your credentials are correct (stable). |
| `attachments.getDownloadLink` | `amazingmarvin.api.attachments.getDownloadLink` | `read` | Get an expiring direct download URL for a task or project attachment. |
| `categories.list` | `amazingmarvin.api.categories.list` | `read` | Get a list of all categories (stable). |
| `documents.create` | `amazingmarvin.api.documents.create` | `destructive` | Create any document (experimental). Be careful with this API!. |
| `documents.delete` | `amazingmarvin.api.documents.delete` | `destructive` | Delete any document (experimental). Be careful - Marvin's Trash functionality is client-side only!. |
| `documents.get` | `amazingmarvin.api.documents.get` | `read` | Get any individual document in the couchdb database by ID (stable). |
| `documents.update` | `amazingmarvin.api.documents.update` | `destructive` | Update any document (experimental). Be careful with this API!. |
| `events.create` | `amazingmarvin.api.events.create` | `write` | Create a Marvin item. The response can contain the new item ID. |
| `goals.list` | `amazingmarvin.api.goals.list` | `read` | Get a list of all goals (stable). |
| `habits.get` | `amazingmarvin.api.habits.get` | `read` | Retrieve a Habit including its full history (experimental). |
| `habits.list` | `amazingmarvin.api.habits.list` | `read` | List recorded habit history. Set raw to 1 to list full habit documents with the full-access token. |
| `habits.update` | `amazingmarvin.api.habits.update` | `destructive` | Record a habit, undo the last recording, or replace its history. Choose one of time and value, undo, or history. |
| `items.listChildren` | `amazingmarvin.api.items.listChildren` | `read` | Get all items that have parentId equal to the ID you provide (experimental). |
| `items.listCompleted` | `amazingmarvin.api.items.listCompleted` | `read` | List tasks and projects completed on a date. |
| `items.listDue` | `amazingmarvin.api.items.listDue` | `read` | Get open Tasks and Projects that are due today or earlier (stable). |
| `items.listScheduled` | `amazingmarvin.api.items.listScheduled` | `read` | Get tasks and projects scheduled today, including rollover/auto-schedule due items if enabled (stable). |
| `labels.list` | `amazingmarvin.api.labels.list` | `read` | Get a list of all labels in their sort order (stable). |
| `notebooks.get` | `amazingmarvin.api.notebooks.get` | `read` | Read a notebook and its pages by notebook ID or parent ID. |
| `notebooks.list` | `amazingmarvin.api.notebooks.list` | `read` | List notebook metadata and page titles. |
| `projects.create` | `amazingmarvin.api.projects.create` | `write` | Create a Marvin item. The response can contain the new item ID. |
| `reminders.delete` | `amazingmarvin.api.reminders.delete` | `destructive` | Delete reminders by their IDs. |
| `reminders.deleteAll` | `amazingmarvin.api.reminders.deleteAll` | `destructive` | Delete all reminders. |
| `reminders.list` | `amazingmarvin.api.reminders.list` | `read` | Get an array of all reminders that are currently scheduled. |
| `reminders.set` | `amazingmarvin.api.reminders.set` | `write` | Set one or more reminders (currently only pushed to mobile phones). |
| `rewards.claim` | `amazingmarvin.api.rewards.claim` | `write` | Claim reward points for completing a task or celebrating. |
| `rewards.getKudos` | `amazingmarvin.api.rewards.getKudos` | `read` | Get kudos, level, and remaining kudos information. |
| `rewards.reset` | `amazingmarvin.api.rewards.reset` | `destructive` | Permanently deletes earn/spend history and resets reward points to 0. |
| `rewards.spend` | `amazingmarvin.api.rewards.spend` | `destructive` | Spend reward points. |
| `rewards.unclaim` | `amazingmarvin.api.rewards.unclaim` | `destructive` | Unclaim reward points for user error or task marked incomplete. |
| `tasks.complete` | `amazingmarvin.api.tasks.complete` | `destructive` | Mark a task done by POSTing its ID (experimental). |
| `tasks.create` | `amazingmarvin.api.tasks.create` | `write` | Create a Marvin item. The response can contain the new item ID. |
| `timeBlocks.list` | `amazingmarvin.api.timeBlocks.list` | `read` | Get a list of today's time blocks (experimental). |
| `tracking.getCurrent` | `amazingmarvin.api.tracking.getCurrent` | `read` | Get the currently tracked task (stable, but will be extended to include how long tracked). |
| `tracking.list` | `amazingmarvin.api.tracking.list` | `read` | Read time tracking by up to 100 task IDs or by date and timezone offset in minutes. A date query returns at most 100 tasks. |
| `tracking.set` | `amazingmarvin.api.tracking.set` | `write` | Start or stop time tracking a task by its ID. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 23 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/amazingmarvin

## License

Apache-2.0
