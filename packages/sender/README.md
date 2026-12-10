# @corsair-dev/sender

Sender.net plugin for Corsair: subscribers, groups, segments, campaigns, transactional email, workflows and signed webhooks.

## Install

```bash
pnpm add @corsair-dev/sender
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.cancelFollowup` | `sender.api.campaigns.cancelFollowup` | `write` | Cancel a campaign's automatic follow-up. |
| `campaigns.cancelSchedule` | `sender.api.campaigns.cancelSchedule` | `write` | Cancel a scheduled campaign; it goes back to draft. |
| `campaigns.clicks` | `sender.api.campaigns.clicks` | `read` | List link clicks of a sent campaign. |
| `campaigns.complaints` | `sender.api.campaigns.complaints` | `read` | List spam complaints for a campaign. |
| `campaigns.copy` | `sender.api.campaigns.copy` | `write` | Copy a campaign into a new draft. |
| `campaigns.create` | `sender.api.campaigns.create` | `write` | Create a draft email campaign (plain text or HTML content). It is not sent until campaigns.send or campaigns.schedule. |
| `campaigns.delete` | `sender.api.campaigns.delete` | `destructive` | Delete campaigns by id ("all" deletes every campaign, optionally narrowed by status or title). |
| `campaigns.errors` | `sender.api.campaigns.errors` | `read` | Check a campaign before sending: blocking errors and warnings. |
| `campaigns.get` | `sender.api.campaigns.get` | `read` | Get a campaign with its content, groups and counts. |
| `campaigns.groupStats` | `sender.api.campaigns.groupStats` | `read` | Opens and clicks of a campaign per group. |
| `campaigns.hardBounces` | `sender.api.campaigns.hardBounces` | `read` | List a campaign's hard bounces. |
| `campaigns.list` | `sender.api.campaigns.list` | `read` | List email campaigns, optionally by status. |
| `campaigns.opens` | `sender.api.campaigns.opens` | `read` | List who opened a sent campaign. |
| `campaigns.schedule` | `sender.api.campaigns.schedule` | `destructive` | Schedule a campaign to send at a set time (it then emails its groups and segments). |
| `campaigns.send` | `sender.api.campaigns.send` | `destructive` | Send a campaign now to its groups and segments. Emails real subscribers and cannot be undone. |
| `campaigns.sent` | `sender.api.campaigns.sent` | `read` | List the recipients a campaign was sent to. |
| `campaigns.softBounces` | `sender.api.campaigns.softBounces` | `read` | List a campaign's soft bounces. |
| `campaigns.unsubscribes` | `sender.api.campaigns.unsubscribes` | `read` | List who unsubscribed from a campaign. |
| `events.create` | `sender.api.events.create` | `write` | Record a custom event for a subscriber (e.g. product_viewed); it can start workflows. |
| `fields.create` | `sender.api.fields.create` | `write` | Create a custom subscriber field. |
| `fields.delete` | `sender.api.fields.delete` | `destructive` | Delete a custom field and its values. |
| `fields.list` | `sender.api.fields.list` | `read` | List subscriber fields, built-in and custom. |
| `fields.update` | `sender.api.fields.update` | `write` | Rename a custom field or show/hide it as a filter in the subscribers list. |
| `groups.create` | `sender.api.groups.create` | `write` | Create a subscriber group. |
| `groups.delete` | `sender.api.groups.delete` | `destructive` | Delete a group, and optionally soft-delete its subscribers. |
| `groups.get` | `sender.api.groups.get` | `read` | Get a group with its subscriber counts. |
| `groups.list` | `sender.api.groups.list` | `read` | List subscriber groups with their subscriber counts. |
| `groups.subscribers` | `sender.api.groups.subscribers` | `read` | List the subscribers in a group. |
| `groups.update` | `sender.api.groups.update` | `write` | Rename a group. |
| `messages.send` | `sender.api.messages.send` | `destructive` | Send one transactional email without a template: sender, recipient, subject and body. |
| `segments.delete` | `sender.api.segments.delete` | `destructive` | Delete a segment (its subscribers stay). |
| `segments.get` | `sender.api.segments.get` | `read` | Get a segment with its conditions. |
| `segments.list` | `sender.api.segments.list` | `read` | List segments with their conditions and subscriber counts. |
| `segments.subscribers` | `sender.api.segments.subscribers` | `read` | List the subscribers that match a segment. |
| `subscribers.addToGroup` | `sender.api.subscribers.addToGroup` | `write` | Add existing subscribers (by email) to a group. Can start automations unless trigger_automation is false. |
| `subscribers.create` | `sender.api.subscribers.create` | `write` | Add a subscriber (or update the one with that email), optionally into groups. Can start automations unless trigger_automation is false. |
| `subscribers.delete` | `sender.api.subscribers.delete` | `destructive` | Delete subscribers by email address (soft delete, processed in the background). |
| `subscribers.events` | `sender.api.subscribers.events` | `read` | List a subscriber's email activity: campaigns received, opened, clicked, bounced or unsubscribed from. |
| `subscribers.get` | `sender.api.subscribers.get` | `read` | Get one subscriber by id, email address or phone number, with group memberships and field values. |
| `subscribers.list` | `sender.api.subscribers.list` | `read` | List subscribers, newest first, a page at a time. |
| `subscribers.removeFromGroup` | `sender.api.subscribers.removeFromGroup` | `write` | Remove subscribers (by email) from a group. |
| `subscribers.removePhone` | `sender.api.subscribers.removePhone` | `write` | Remove the phone number from a subscriber. |
| `subscribers.update` | `sender.api.subscribers.update` | `write` | Update a subscriber's name, groups, field values, phone or email/SMS/transactional status. |
| `transactional.bounces` | `sender.api.transactional.bounces` | `read` | List bounces of a transactional campaign's emails. |
| `transactional.clicks` | `sender.api.transactional.clicks` | `read` | List link clicks in a transactional campaign's emails. |
| `transactional.complaints` | `sender.api.transactional.complaints` | `read` | List spam complaints about a transactional campaign's emails. |
| `transactional.create` | `sender.api.transactional.create` | `write` | Create a transactional campaign (a template sent later with transactional.send). |
| `transactional.delete` | `sender.api.transactional.delete` | `destructive` | Delete transactional campaigns by id ("all" deletes every one). |
| `transactional.get` | `sender.api.transactional.get` | `read` | Get a transactional campaign with its send, open and click counts. |
| `transactional.list` | `sender.api.transactional.list` | `read` | List transactional campaigns (templates for one-to-one emails). |
| `transactional.opens` | `sender.api.transactional.opens` | `read` | List opens of a transactional campaign's emails. |
| `transactional.report` | `sender.api.transactional.report` | `read` | Sent, opens, clicks, bounces, unsubscribes and complaints of a transactional campaign per day, week, month or year. |
| `transactional.send` | `sender.api.transactional.send` | `destructive` | Send one email from a transactional campaign to one recipient, filling its {{variables}}. |
| `transactional.sent` | `sender.api.transactional.sent` | `read` | List emails sent from a transactional campaign. |
| `transactional.update` | `sender.api.transactional.update` | `write` | Update a transactional campaign's title, subject, sender or editor. |
| `webhooks.create` | `sender.api.webhooks.create` | `write` | Create a webhook: Sender POSTs the topic's events to the URL, signed with the account's signing secret. Add ?topic=<topic> to the URL so the plugin can tell subscriber topics apart. |
| `webhooks.delete` | `sender.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `sender.api.webhooks.get` | `read` | Get a webhook. |
| `webhooks.list` | `sender.api.webhooks.list` | `read` | List the account's webhooks with delivery counts. |
| `webhooks.update` | `sender.api.webhooks.update` | `write` | Change a webhook's URL, topic or group, or pause/resume it. |
| `workflows.get` | `sender.api.workflows.get` | `read` | Get a workflow with its report. |
| `workflows.list` | `sender.api.workflows.list` | `read` | List automation workflows with their send and open counts. |
| `workflows.performance` | `sender.api.workflows.performance` | `read` | Get a workflow's e-commerce results: revenue, orders and ROI. |
| `workflows.start` | `sender.api.workflows.start` | `destructive` | Start an active workflow for one subscriber; its emails go to that address. |
| `workflows.statistics` | `sender.api.workflows.statistics` | `read` | Get a workflow's sent, open, click, unsubscribe and bounce totals and rates. |
| `workflows.steps` | `sender.api.workflows.steps` | `read` | Get a workflow's steps (trigger, delays, emails, conditions) as a tree, a batch at a time. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 8 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sender

## License

Apache-2.0
