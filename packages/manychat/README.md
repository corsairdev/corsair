# @corsair-dev/manychat

Find and update subscribers, manage tags and custom fields, inspect automations and send flows or messages.

## Install

```bash
pnpm add @corsair-dev/manychat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `page.createBotField` | `manychat.api.page.createBotField` | `write` | ***Limit:*** 10 queries per second. |
| `page.createCustomField` | `manychat.api.page.createCustomField` | `write` | ***Limit:*** 10 queries per second. |
| `page.createTag` | `manychat.api.page.createTag` | `write` | ***Limit:*** 10 queries per second. |
| `page.getBotFields` | `manychat.api.page.getBotFields` | `read` | ***Limit:*** 100 queries per second. |
| `page.getCustomFields` | `manychat.api.page.getCustomFields` | `read` | ***Limit:*** 100 queries per second. |
| `page.getFlows` | `manychat.api.page.getFlows` | `read` | ***Limit:*** 10 queries per second. |
| `page.getGrowthTools` | `manychat.api.page.getGrowthTools` | `read` | ***Limit:*** 100 queries per second. |
| `page.getInfo` | `manychat.api.page.getInfo` | `read` | ***Limit:*** 100 queries per second. |
| `page.getOtnTopics` | `manychat.api.page.getOtnTopics` | `read` | ***Limit:*** 100 queries per second. |
| `page.getTags` | `manychat.api.page.getTags` | `read` | ***Limit:*** 100 queries per second. |
| `page.removeTag` | `manychat.api.page.removeTag` | `destructive` | ***Limit:*** 10 queries per second.Removes specified tag from the page and the page's subscribers.This action can not be undone. |
| `page.removeTagByName` | `manychat.api.page.removeTagByName` | `destructive` | ***Limit:*** 10 queries per second.Removes specified tag from the page and the page's subscribers.This action can not be undone. |
| `page.setBotField` | `manychat.api.page.setBotField` | `write` | ***Limit:*** 10 queries per second. |
| `page.setBotFieldByName` | `manychat.api.page.setBotFieldByName` | `write` | ***Limit:*** 10 queries per second. |
| `page.setBotFields` | `manychat.api.page.setBotFields` | `write` | ***Limit:*** 10 queries per second. |
| `sending.sendContent` | `manychat.api.sending.sendContent` | `destructive` | Send content to subscriber. |
| `sending.sendFlow` | `manychat.api.sending.sendFlow` | `destructive` | Send Automation to subscriber. |
| `subscriber.addTag` | `manychat.api.subscriber.addTag` | `write` | Add tag to subscriber. |
| `subscriber.addTagByName` | `manychat.api.subscriber.addTagByName` | `write` | Add tag to subscriber. |
| `subscriber.createSubscriber` | `manychat.api.subscriber.createSubscriber` | `write` | Create a Unified subscriber. |
| `subscriber.findByCustomField` | `manychat.api.subscriber.findByCustomField` | `read` | ***Limit:*** 10 queries per second. |
| `subscriber.findByName` | `manychat.api.subscriber.findByName` | `read` | ***Limit:*** 10 queries per second.This API method search subscribers by full name.List is limited by 100 subscribers. |
| `subscriber.findBySystemField` | `manychat.api.subscriber.findBySystemField` | `read` | ***Limit:*** 50 queries per second.Set one parameter: Email OR Phone. |
| `subscriber.getInfo` | `manychat.api.subscriber.getInfo` | `read` | ***Limit:*** 10 queries per second. |
| `subscriber.removeTag` | `manychat.api.subscriber.removeTag` | `destructive` | Remove tag from subscriber. |
| `subscriber.removeTagByName` | `manychat.api.subscriber.removeTagByName` | `destructive` | Remove tag from subscriber. |
| `subscriber.setCustomField` | `manychat.api.subscriber.setCustomField` | `write` | ***Limit:*** 10 queries per second. |
| `subscriber.setCustomFieldByName` | `manychat.api.subscriber.setCustomFieldByName` | `write` | ***Limit:*** 10 queries per second. |
| `subscriber.setCustomFields` | `manychat.api.subscriber.setCustomFields` | `write` | ***Limit:*** 10 queries per second. |
| `subscriber.updateSubscriber` | `manychat.api.subscriber.updateSubscriber` | `write` | ***Limit:*** 10 queries per second. |

## Auth

Store the Manychat API token for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/manychat

## License

Apache-2.0
