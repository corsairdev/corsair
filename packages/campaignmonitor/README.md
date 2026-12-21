# @corsair-dev/campaignmonitor

Manage Campaign Monitor lists and subscribers, send campaigns and review campaign and journey reports.

## Install

```bash
pnpm add @corsair-dev/campaignmonitor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.billing` | `campaignmonitor.api.account.billing` | `read` | Check the remaining account credits. |
| `account.countries` | `campaignmonitor.api.account.countries` | `read` | List country names accepted by Campaign Monitor. |
| `account.date` | `campaignmonitor.api.account.date` | `read` | Read the current account date and time. |
| `account.timezones` | `campaignmonitor.api.account.timezones` | `read` | List the available client time zones. |
| `campaigns.audience` | `campaignmonitor.api.campaigns.audience` | `read` | Identify lists and segments targeted by a campaign. |
| `campaigns.bounces` | `campaignmonitor.api.campaigns.bounces` | `read` | Read a page of campaign bounces. |
| `campaigns.clicks` | `campaignmonitor.api.campaigns.clicks` | `read` | Read a page of campaign clicks. |
| `campaigns.create` | `campaignmonitor.api.campaigns.create` | `write` | Prepare a draft using hosted HTML and selected lists or segments. |
| `campaigns.delete` | `campaignmonitor.api.campaigns.delete` | `destructive` | Delete a campaign and its associated reporting history. |
| `campaigns.drafts` | `campaignmonitor.api.campaigns.drafts` | `read` | List drafts available for preview or sending. |
| `campaigns.emailClientUsage` | `campaignmonitor.api.campaigns.emailClientUsage` | `read` | Review the email clients used to read a sent campaign. |
| `campaigns.opens` | `campaignmonitor.api.campaigns.opens` | `read` | Read a page of campaign opens. |
| `campaigns.preview` | `campaignmonitor.api.campaigns.preview` | `destructive` | Send a draft preview to the specified recipients. |
| `campaigns.recipients` | `campaignmonitor.api.campaigns.recipients` | `read` | Read a page of campaign recipients. |
| `campaigns.scheduled` | `campaignmonitor.api.campaigns.scheduled` | `read` | List scheduled campaigns and their sending time zones. |
| `campaigns.send` | `campaignmonitor.api.campaigns.send` | `destructive` | Send now or schedule a draft in the client time zone. This can incur charges. |
| `campaigns.sent` | `campaignmonitor.api.campaigns.sent` | `read` | Page through sent campaigns matching a date window and all supplied tags. |
| `campaigns.spam` | `campaignmonitor.api.campaigns.spam` | `read` | Read a page of campaign spam complaints. |
| `campaigns.summary` | `campaignmonitor.api.campaigns.summary` | `read` | Read aggregate performance for a sent campaign. |
| `campaigns.unschedule` | `campaignmonitor.api.campaigns.unschedule` | `destructive` | Stop a scheduled campaign before sending begins. |
| `campaigns.unsubscribes` | `campaignmonitor.api.campaigns.unsubscribes` | `read` | Read a page of campaign unsubscribes. |
| `clients.list` | `campaignmonitor.api.clients.list` | `read` | Discover clients visible to this account. |
| `clients.lists` | `campaignmonitor.api.clients.lists` | `read` | List subscriber lists owned by a client. |
| `clients.listsForEmail` | `campaignmonitor.api.clients.listsForEmail` | `read` | Find lists containing a specific email address and inspect subscription status. |
| `clients.segments` | `campaignmonitor.api.clients.segments` | `read` | List all segments belonging to a client. |
| `clients.tags` | `campaignmonitor.api.clients.tags` | `read` | List campaign tags with their usage counts. |
| `fields.create` | `campaignmonitor.api.fields.create` | `write` | Create a list field and return its generated key. |
| `fields.delete` | `campaignmonitor.api.fields.delete` | `destructive` | Delete a custom field and its saved subscriber values. |
| `fields.list` | `campaignmonitor.api.fields.list` | `read` | List available custom field keys and their allowed options. |
| `fields.update` | `campaignmonitor.api.fields.update` | `write` | Rename a custom field and return its replacement key. |
| `fields.updateOptions` | `campaignmonitor.api.fields.updateOptions` | `destructive` | Add or replace options on a multi-value field. |
| `journeys.bounces` | `campaignmonitor.api.journeys.bounces` | `read` | Page through bounces for an individual journey email. |
| `journeys.clicks` | `campaignmonitor.api.journeys.clicks` | `read` | Page through clicks for an individual journey email. |
| `journeys.get` | `campaignmonitor.api.journeys.get` | `read` | Get journey status, trigger type and per-email performance. |
| `journeys.list` | `campaignmonitor.api.journeys.list` | `read` | List journeys belonging to a client. |
| `journeys.opens` | `campaignmonitor.api.journeys.opens` | `read` | Page through opens for an individual journey email. |
| `journeys.recipients` | `campaignmonitor.api.journeys.recipients` | `read` | Page through recipients for an individual journey email. |
| `journeys.unsubscribes` | `campaignmonitor.api.journeys.unsubscribes` | `read` | Page through unsubscribes for an individual journey email. |
| `lists.create` | `campaignmonitor.api.lists.create` | `write` | Create a subscriber list with explicit confirmation and unsubscribe settings. |
| `lists.delete` | `campaignmonitor.api.lists.delete` | `destructive` | Delete an entire list and its subscribers. |
| `lists.get` | `campaignmonitor.api.lists.get` | `read` | Read list confirmation and unsubscribe settings. |
| `lists.segments` | `campaignmonitor.api.lists.segments` | `read` | List segments defined on this list. |
| `lists.stats` | `campaignmonitor.api.lists.stats` | `read` | Read active, unsubscribed, deleted and bounced subscriber totals. |
| `lists.update` | `campaignmonitor.api.lists.update` | `destructive` | Change list settings including confirmation and unsubscribe behavior. |
| `segments.active` | `campaignmonitor.api.segments.active` | `read` | Page through active subscribers belonging to this segment. |
| `segments.addRules` | `campaignmonitor.api.segments.addRules` | `destructive` | Append a rule group to an existing segment. |
| `segments.clearRules` | `campaignmonitor.api.segments.clearRules` | `destructive` | Remove every rule from the segment. |
| `segments.create` | `campaignmonitor.api.segments.create` | `write` | Create a segment from rule groups. |
| `segments.delete` | `campaignmonitor.api.segments.delete` | `destructive` | Delete the selected segment. |
| `segments.get` | `campaignmonitor.api.segments.get` | `read` | Read a segment and its current rules. |
| `segments.update` | `campaignmonitor.api.segments.update` | `destructive` | Replace a segment’s name and rules. |
| `subscribers.active` | `campaignmonitor.api.subscribers.active` | `read` | Page through active list members and optionally include tracking and SMS preferences. |
| `subscribers.add` | `campaignmonitor.api.subscribers.add` | `destructive` | Add or update a subscriber. Requires permission to email and an explicit tracking choice. Can trigger automation. |
| `subscribers.bounced` | `campaignmonitor.api.subscribers.bounced` | `read` | Page through bounced list members and optionally include tracking and SMS preferences. |
| `subscribers.delete` | `campaignmonitor.api.subscribers.delete` | `destructive` | Delete a subscriber without suppressing the address. Use unsubscribe for opt-outs. |
| `subscribers.deleted` | `campaignmonitor.api.subscribers.deleted` | `read` | Page through deleted list members and optionally include tracking and SMS preferences. |
| `subscribers.get` | `campaignmonitor.api.subscribers.get` | `read` | Read subscriber state and optional tracking permission. |
| `subscribers.history` | `campaignmonitor.api.subscribers.history` | `read` | Read campaign engagement history for a subscriber. |
| `subscribers.importMany` | `campaignmonitor.api.subscribers.importMany` | `destructive` | Import up to 1,000 subscribers. A 400 can mean partial success. Check memberships before retrying. |
| `subscribers.unconfirmed` | `campaignmonitor.api.subscribers.unconfirmed` | `read` | Page through unconfirmed list members and optionally include tracking and SMS preferences. |
| `subscribers.unsubscribe` | `campaignmonitor.api.subscribers.unsubscribe` | `destructive` | Unsubscribe an address in accordance with the list’s suppression settings. |
| `subscribers.unsubscribed` | `campaignmonitor.api.subscribers.unsubscribed` | `read` | Page through unsubscribed list members and optionally include tracking and SMS preferences. |
| `subscribers.update` | `campaignmonitor.api.subscribers.update` | `destructive` | Update an existing subscriber by current email address. Only resubscribe with renewed permission. |
| `suppressions.add` | `campaignmonitor.api.suppressions.add` | `destructive` | Suppress future mail to these addresses across the client. |
| `suppressions.list` | `campaignmonitor.api.suppressions.list` | `read` | Review suppressed addresses and reasons. |
| `templates.get` | `campaignmonitor.api.templates.get` | `read` | Look up template metadata by ID. |
| `templates.list` | `campaignmonitor.api.templates.list` | `read` | List client templates without preview URLs. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/campaignmonitor

## License

Apache-2.0
