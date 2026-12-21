# @corsair-dev/manychat

Find and update subscribers, manage tags and custom fields, inspect automations and send flows or messages.

## Install

```bash
pnpm add @corsair-dev/manychat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `page.createBotField` | `manychat.api.page.createBotField` | `write` | Create a bot field. Limit of 10 requests per second. |
| `page.createCustomField` | `manychat.api.page.createCustomField` | `write` | Create a custom subscriber field. Limit of 10 requests per second. |
| `page.createTag` | `manychat.api.page.createTag` | `write` | Create a subscriber tag. Limit of 10 requests per second. |
| `page.getBotFields` | `manychat.api.page.getBotFields` | `read` | List bot fields and their current values. Limit of 100 requests per second. |
| `page.getCustomFields` | `manychat.api.page.getCustomFields` | `read` | List custom subscriber fields. Limit of 100 requests per second. |
| `page.getFlows` | `manychat.api.page.getFlows` | `read` | List flows and their folders. Limit of 10 requests per second. |
| `page.getGrowthTools` | `manychat.api.page.getGrowthTools` | `read` | List growth tools for the page. Limit of 100 requests per second. |
| `page.getInfo` | `manychat.api.page.getInfo` | `read` | Read the connected page and its plan. Limit of 100 requests per second. |
| `page.getOtnTopics` | `manychat.api.page.getOtnTopics` | `read` | List one-time notification topics. Limit of 100 requests per second. |
| `page.getTags` | `manychat.api.page.getTags` | `read` | List page tags. Limit of 100 requests per second. |
| `page.removeTag` | `manychat.api.page.removeTag` | `destructive` | Permanently delete a tag from the page and all subscribers. Limit of 10 requests per second. |
| `page.removeTagByName` | `manychat.api.page.removeTagByName` | `destructive` | Permanently delete a tag by name from the page and all subscribers. Limit of 10 requests per second. |
| `page.setBotField` | `manychat.api.page.setBotField` | `write` | Set a bot field by ID. Limit of 10 requests per second. |
| `page.setBotFieldByName` | `manychat.api.page.setBotFieldByName` | `write` | Set a bot field by name. Limit of 10 requests per second. |
| `page.setBotFields` | `manychat.api.page.setBotFields` | `write` | Update up to 20 bot fields by ID or name. Limit of 10 requests per second. |
| `sending.sendContent` | `manychat.api.sending.sendContent` | `destructive` | Send message content to a subscriber. |
| `sending.sendFlow` | `manychat.api.sending.sendFlow` | `destructive` | Start a flow for a subscriber. |
| `subscriber.addTag` | `manychat.api.subscriber.addTag` | `write` | Assign a tag by ID. |
| `subscriber.addTagByName` | `manychat.api.subscriber.addTagByName` | `write` | Assign a tag by name. |
| `subscriber.createSubscriber` | `manychat.api.subscriber.createSubscriber` | `write` | Create a subscriber with channel consent details. |
| `subscriber.findByCustomField` | `manychat.api.subscriber.findByCustomField` | `read` | Find subscribers by a custom field value. Limit of 10 requests per second. |
| `subscriber.findByName` | `manychat.api.subscriber.findByName` | `read` | Find subscribers by name. Limit of 10 requests per second. |
| `subscriber.findBySystemField` | `manychat.api.subscriber.findBySystemField` | `read` | Find a subscriber using either an email address or a phone number. Limit of 50 requests per second. |
| `subscriber.getInfo` | `manychat.api.subscriber.getInfo` | `read` | Get a subscriber by ID. Limit of 10 requests per second. |
| `subscriber.removeTag` | `manychat.api.subscriber.removeTag` | `destructive` | Remove a tag from a subscriber by ID. |
| `subscriber.removeTagByName` | `manychat.api.subscriber.removeTagByName` | `destructive` | Remove a tag from a subscriber by name. |
| `subscriber.setCustomField` | `manychat.api.subscriber.setCustomField` | `write` | Set one custom field by ID. Limit of 10 requests per second. |
| `subscriber.setCustomFieldByName` | `manychat.api.subscriber.setCustomFieldByName` | `write` | Set one custom field by name. Limit of 10 requests per second. |
| `subscriber.setCustomFields` | `manychat.api.subscriber.setCustomFields` | `write` | Update up to 20 custom fields for a subscriber by ID or name. Limit of 10 requests per second. |
| `subscriber.updateSubscriber` | `manychat.api.subscriber.updateSubscriber` | `write` | Update a subscriber profile. Limit of 10 requests per second. |

## Auth

Store the Manychat API token for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/manychat

## License

Apache-2.0
