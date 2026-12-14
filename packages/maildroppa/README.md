# @corsair-dev/maildroppa

Manage Maildroppa subscribers, fields, tags, topics, consent and segments.

## Install

```bash
pnpm add @corsair-dev/maildroppa
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fields.archive` | `maildroppa.api.fields.archive` | `destructive` | Archive a customer-created subscriber field. |
| `fields.archived` | `maildroppa.api.fields.archived` | `read` | Retrieve active and archived subscriber field schema. |
| `fields.checkDeletion` | `maildroppa.api.fields.checkDeletion` | `read` | Check whether a subscriber field can be permanently deleted. |
| `fields.create` | `maildroppa.api.fields.create` | `write` | Create a customer-created subscriber field. |
| `fields.deleteOption` | `maildroppa.api.fields.deleteOption` | `destructive` | Delete an unused field option. |
| `fields.list` | `maildroppa.api.fields.list` | `read` | Retrieve subscriber field schema. |
| `fields.restore` | `maildroppa.api.fields.restore` | `write` | Restore an archived customer-created subscriber field. |
| `fields.update` | `maildroppa.api.fields.update` | `destructive` | Update a subscriber field. This operation can remove choices through removedOptionIds. |
| `fields.usage` | `maildroppa.api.fields.usage` | `read` | Retrieve subscriber field usage report. |
| `forms.embedding` | `maildroppa.api.forms.embedding` | `read` | Retrieve an active form for embedding. |
| `forms.list` | `maildroppa.api.forms.list` | `read` | Retrieve form overviews. |
| `reports.growth` | `maildroppa.api.reports.growth` | `read` | Get subscriber growth. |
| `reports.totals` | `maildroppa.api.reports.totals` | `read` | Get subscriber totals. |
| `segments.count` | `maildroppa.api.segments.count` | `read` | Count segment subscribers. |
| `segments.create` | `maildroppa.api.segments.create` | `write` | Create a segment. |
| `segments.delete` | `maildroppa.api.segments.delete` | `destructive` | Delete a segment. |
| `segments.get` | `maildroppa.api.segments.get` | `read` | Retrieve a segment. |
| `segments.list` | `maildroppa.api.segments.list` | `read` | Retrieve all segments. |
| `segments.preview` | `maildroppa.api.segments.preview` | `read` | Preview a segment expression. |
| `segments.update` | `maildroppa.api.segments.update` | `write` | Update a segment. |
| `subscribers.add` | `maildroppa.api.subscribers.add` | `destructive` | Add a new subscriber (direct add). |
| `subscribers.addTag` | `maildroppa.api.subscribers.addTag` | `destructive` | Assign a customer tag to a subscriber. |
| `subscribers.clearField` | `maildroppa.api.subscribers.clearField` | `destructive` | Clear a subscriber field value. |
| `subscribers.clearFieldByEmail` | `maildroppa.api.subscribers.clearFieldByEmail` | `destructive` | Clear a subscriber field value by email. |
| `subscribers.count` | `maildroppa.api.subscribers.count` | `read` | Count subscribers. |
| `subscribers.delete` | `maildroppa.api.subscribers.delete` | `destructive` | Remove a single subscriber by ID. |
| `subscribers.deleteMany` | `maildroppa.api.subscribers.deleteMany` | `destructive` | Delete subscribers in bulk. |
| `subscribers.fields` | `maildroppa.api.subscribers.fields` | `read` | Retrieve subscriber field values. |
| `subscribers.fieldsByEmail` | `maildroppa.api.subscribers.fieldsByEmail` | `read` | Retrieve subscriber field values by email. |
| `subscribers.filter` | `maildroppa.api.subscribers.filter` | `read` | Retrieve subscribers matching a segment expression. |
| `subscribers.filteredCount` | `maildroppa.api.subscribers.filteredCount` | `read` | Count subscribers matching a segment expression. |
| `subscribers.get` | `maildroppa.api.subscribers.get` | `read` | Retrieve a subscriber by ID. |
| `subscribers.getData` | `maildroppa.api.subscribers.getData` | `read` | Retrieve canonical subscriber data. |
| `subscribers.list` | `maildroppa.api.subscribers.list` | `read` | Retrieve paginated subscribers. |
| `subscribers.optIn` | `maildroppa.api.subscribers.optIn` | `destructive` | Start double opt-in for a new subscriber. |
| `subscribers.removeTag` | `maildroppa.api.subscribers.removeTag` | `destructive` | Remove a customer tag from a subscriber. |
| `subscribers.replaceData` | `maildroppa.api.subscribers.replaceData` | `destructive` | Replace subscriber data. |
| `subscribers.replaceTopics` | `maildroppa.api.subscribers.replaceTopics` | `destructive` | Replace the subscriber's active topics. |
| `subscribers.setField` | `maildroppa.api.subscribers.setField` | `destructive` | Replace a subscriber field value. |
| `subscribers.setFieldByEmail` | `maildroppa.api.subscribers.setFieldByEmail` | `destructive` | Replace a subscriber field value by email. |
| `subscribers.topics` | `maildroppa.api.subscribers.topics` | `read` | Retrieve the subscriber's topics. |
| `subscribers.updateEmail` | `maildroppa.api.subscribers.updateEmail` | `destructive` | Update subscriber email. |
| `subscribers.updateFirstName` | `maildroppa.api.subscribers.updateFirstName` | `destructive` | Update subscriber first name. |
| `subscribers.updateStatus` | `maildroppa.api.subscribers.updateStatus` | `destructive` | Update subscriber status. |
| `tags.archive` | `maildroppa.api.tags.archive` | `destructive` | Archive a customer tag. |
| `tags.create` | `maildroppa.api.tags.create` | `write` | Create a customer tag. |
| `tags.delete` | `maildroppa.api.tags.delete` | `destructive` | Permanently delete an archived customer tag. |
| `tags.list` | `maildroppa.api.tags.list` | `read` | Retrieve tags. |
| `tags.rename` | `maildroppa.api.tags.rename` | `write` | Rename a customer tag. |
| `tags.restore` | `maildroppa.api.tags.restore` | `write` | Restore an archived customer tag. |
| `tags.usage` | `maildroppa.api.tags.usage` | `read` | Get tag usage. |
| `topics.archive` | `maildroppa.api.topics.archive` | `destructive` | Archive a topic. |
| `topics.create` | `maildroppa.api.topics.create` | `destructive` | Create a topic. |
| `topics.enrollExisting` | `maildroppa.api.topics.enrollExisting` | `destructive` | Enroll existing subscribers into a topic. |
| `topics.list` | `maildroppa.api.topics.list` | `read` | Retrieve the topic catalog. |
| `topics.makeDefault` | `maildroppa.api.topics.makeDefault` | `destructive` | Make a topic the tenant default. |
| `topics.reorder` | `maildroppa.api.topics.reorder` | `write` | Change the active topic catalog order. |
| `topics.restore` | `maildroppa.api.topics.restore` | `write` | Restore an archived topic. |
| `topics.update` | `maildroppa.api.topics.update` | `write` | Update label and description of a topic. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/maildroppa

## License

Apache-2.0
