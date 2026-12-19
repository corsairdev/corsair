# @corsair-dev/buttondown

Manage newsletter subscribers, draft and publish emails, organise tags and track signed events.

## Install

```bash
pnpm add @corsair-dev/buttondown
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.me` | `buttondown.api.accounts.me` | `read` | Get Account. |
| `advertisingSlots.list` | `buttondown.api.advertisingSlots.list` | `read` | List Advertising Slots. |
| `advertisingSlots.update` | `buttondown.api.advertisingSlots.update` | `destructive` | Update Advertising Slot. |
| `advertisingUnits.create` | `buttondown.api.advertisingUnits.create` | `destructive` | Create Advertising Unit. |
| `advertisingUnits.list` | `buttondown.api.advertisingUnits.list` | `read` | List Advertising Units. |
| `advertisingUnits.remove` | `buttondown.api.advertisingUnits.remove` | `destructive` | Delete Advertising Unit. |
| `advertisingUnits.update` | `buttondown.api.advertisingUnits.update` | `destructive` | Update Advertising Unit. |
| `archives.list` | `buttondown.api.archives.list` | `read` | Search public emails. |
| `attachments.get` | `buttondown.api.attachments.get` | `read` | Retrieve Attachment. |
| `attachments.list` | `buttondown.api.attachments.list` | `read` | List Attachments. |
| `attachments.remove` | `buttondown.api.attachments.remove` | `destructive` | Delete Attachment. |
| `automations.analytics` | `buttondown.api.automations.analytics` | `read` | Retrieve Automation Analytics. |
| `automations.get` | `buttondown.api.automations.get` | `read` | Retrieve Automation. |
| `automations.list` | `buttondown.api.automations.list` | `read` | List Automations. |
| `books.create` | `buttondown.api.books.create` | `write` | Create Book. |
| `books.get` | `buttondown.api.books.get` | `read` | Retrieve Book. |
| `books.list` | `buttondown.api.books.list` | `read` | List Books. |
| `books.remove` | `buttondown.api.books.remove` | `destructive` | Delete Book. |
| `books.update` | `buttondown.api.books.update` | `write` | Update Book. |
| `bulkActions.get` | `buttondown.api.bulkActions.get` | `read` | Retrieve Bulk Action. |
| `comments.create` | `buttondown.api.comments.create` | `destructive` | Create Comment. |
| `comments.get` | `buttondown.api.comments.get` | `read` | Retrieve Comment. |
| `comments.list` | `buttondown.api.comments.list` | `read` | List Comments. |
| `comments.remove` | `buttondown.api.comments.remove` | `destructive` | Delete Comment. |
| `comments.update` | `buttondown.api.comments.update` | `destructive` | Update Comment. |
| `coupons.list` | `buttondown.api.coupons.list` | `read` | List Coupons. |
| `emails.analytics` | `buttondown.api.emails.analytics` | `read` | Retrieve Email Analytics. |
| `emails.create` | `buttondown.api.emails.create` | `destructive` | Create Email. |
| `emails.get` | `buttondown.api.emails.get` | `read` | Retrieve Email. |
| `emails.history` | `buttondown.api.emails.history` | `read` | Retrieve Email History. |
| `emails.historyBody` | `buttondown.api.emails.historyBody` | `read` | Retrieve Email History By Id. |
| `emails.list` | `buttondown.api.emails.list` | `read` | List Emails. |
| `emails.publish` | `buttondown.api.emails.publish` | `destructive` | Publish Email. |
| `emails.remove` | `buttondown.api.emails.remove` | `destructive` | Delete Email. |
| `emails.renders` | `buttondown.api.emails.renders` | `read` | Retrieve Email Renders. |
| `emails.update` | `buttondown.api.emails.update` | `destructive` | Update Email. |
| `events.get` | `buttondown.api.events.get` | `read` | Get Event. |
| `events.list` | `buttondown.api.events.list` | `read` | List Events. |
| `exports.get` | `buttondown.api.exports.get` | `read` | Retrieve Export. |
| `exports.list` | `buttondown.api.exports.list` | `read` | List Exports. |
| `externalFeeds.get` | `buttondown.api.externalFeeds.get` | `read` | Retrieve External Feed. |
| `externalFeeds.list` | `buttondown.api.externalFeeds.list` | `read` | List External Feed. |
| `feeds.items` | `buttondown.api.feeds.items` | `read` | Retrieve Items. |
| `forms.create` | `buttondown.api.forms.create` | `write` | Create Form. |
| `forms.get` | `buttondown.api.forms.get` | `read` | Retrieve Form. |
| `forms.list` | `buttondown.api.forms.list` | `read` | List Forms. |
| `forms.remove` | `buttondown.api.forms.remove` | `destructive` | Delete Form. |
| `forms.update` | `buttondown.api.forms.update` | `write` | Update Form. |
| `images.list` | `buttondown.api.images.list` | `read` | List Images. |
| `images.remove` | `buttondown.api.images.remove` | `destructive` | Delete Image. |
| `images.update` | `buttondown.api.images.update` | `write` | Update Image. |
| `imports.get` | `buttondown.api.imports.get` | `read` | Retrieve Import. |
| `imports.list` | `buttondown.api.imports.list` | `read` | List Imports. |
| `newsletters.get` | `buttondown.api.newsletters.get` | `read` | Retrieve Newsletter. |
| `newsletters.hostingDomain` | `buttondown.api.newsletters.hostingDomain` | `read` | Retrieve Hosting Domain. |
| `newsletters.list` | `buttondown.api.newsletters.list` | `read` | List Newsletters. |
| `newsletters.sendingDomain` | `buttondown.api.newsletters.sendingDomain` | `read` | Retrieve Sending Domain. |
| `notes.create` | `buttondown.api.notes.create` | `write` | Create Note Endpoint. |
| `notes.list` | `buttondown.api.notes.list` | `read` | List Notes. |
| `notes.remove` | `buttondown.api.notes.remove` | `destructive` | Delete Note Endpoint. |
| `prices.list` | `buttondown.api.prices.list` | `read` | List Prices. |
| `segments.create` | `buttondown.api.segments.create` | `write` | Create Segment. |
| `segments.get` | `buttondown.api.segments.get` | `read` | Retrieve Segment. |
| `segments.list` | `buttondown.api.segments.list` | `read` | List Segments. |
| `segments.remove` | `buttondown.api.segments.remove` | `destructive` | Delete Segment. |
| `segments.update` | `buttondown.api.segments.update` | `write` | Update Segment. |
| `service.ping` | `buttondown.api.service.ping` | `read` | Ping. |
| `snippets.create` | `buttondown.api.snippets.create` | `write` | Create Snippet. |
| `snippets.get` | `buttondown.api.snippets.get` | `read` | Retrieve Snippet. |
| `snippets.list` | `buttondown.api.snippets.list` | `read` | List Snippets. |
| `snippets.remove` | `buttondown.api.snippets.remove` | `destructive` | Delete Snippet. |
| `snippets.update` | `buttondown.api.snippets.update` | `write` | Update Snippet. |
| `subscribers.automations` | `buttondown.api.subscribers.automations` | `read` | Get Automations. |
| `subscribers.create` | `buttondown.api.subscribers.create` | `destructive` | Create Subscriber. |
| `subscribers.get` | `buttondown.api.subscribers.get` | `read` | Retrieve Subscriber. |
| `subscribers.list` | `buttondown.api.subscribers.list` | `read` | List Subscribers. |
| `subscribers.referrals` | `buttondown.api.subscribers.referrals` | `read` | Get Referrals. |
| `subscribers.remove` | `buttondown.api.subscribers.remove` | `destructive` | Delete Subscriber. |
| `subscribers.sendEmail` | `buttondown.api.subscribers.sendEmail` | `destructive` | Send Email To. |
| `subscribers.update` | `buttondown.api.subscribers.update` | `destructive` | Update Subscriber. |
| `subscribers.updateAutomation` | `buttondown.api.subscribers.updateAutomation` | `destructive` | Update Automation Attempt. |
| `surveyResponses.create` | `buttondown.api.surveyResponses.create` | `write` | Create Survey Response. |
| `surveyResponses.list` | `buttondown.api.surveyResponses.list` | `read` | Retrieve Survey Responses. |
| `surveyResponses.update` | `buttondown.api.surveyResponses.update` | `write` | Update Survey Response. |
| `surveys.create` | `buttondown.api.surveys.create` | `write` | Create Survey. |
| `surveys.get` | `buttondown.api.surveys.get` | `read` | Retrieve Survey. |
| `surveys.list` | `buttondown.api.surveys.list` | `read` | List Surveys. |
| `surveys.remove` | `buttondown.api.surveys.remove` | `destructive` | Delete Survey. |
| `surveys.update` | `buttondown.api.surveys.update` | `write` | Update Survey. |
| `tags.analytics` | `buttondown.api.tags.analytics` | `read` | Retrieve Tag Analytics. |
| `tags.create` | `buttondown.api.tags.create` | `write` | Create Tag. |
| `tags.get` | `buttondown.api.tags.get` | `read` | Retrieve Tag. |
| `tags.list` | `buttondown.api.tags.list` | `read` | List Tags. |
| `tags.remove` | `buttondown.api.tags.remove` | `destructive` | Delete Tag. |
| `tags.update` | `buttondown.api.tags.update` | `write` | Update Tag. |
| `users.get` | `buttondown.api.users.get` | `read` | Retrieve User. |
| `users.list` | `buttondown.api.users.list` | `read` | List Users. |
| `webhooks.attempts` | `buttondown.api.webhooks.attempts` | `read` | Retrieve Webhook Attempts. |
| `webhooks.get` | `buttondown.api.webhooks.get` | `read` | Retrieve Webhook. |
| `webhooks.list` | `buttondown.api.webhooks.list` | `read` | List Webhooks. |
| `webhooks.remove` | `buttondown.api.webhooks.remove` | `destructive` | Delete Webhook. |
| `webhooks.test` | `buttondown.api.webhooks.test` | `destructive` | Test Webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 85 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/buttondown

## License

Apache-2.0
