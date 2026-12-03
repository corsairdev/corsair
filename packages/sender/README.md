# @corsair-dev/sender

Sender plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sender
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.get` | `sender.api.campaigns.get` | `read` | Get a campaign by id. |
| `fields.create` | `sender.api.fields.create` | `write` | Create a custom field. |
| `fields.list` | `sender.api.fields.list` | `read` | List custom fields. |
| `groups.get` | `sender.api.groups.get` | `read` | Get a group by id. |
| `subscribers.get` | `sender.api.subscribers.get` | `read` | Get a subscriber by id. The email address is not stored. |
| `subscribers.update` | `sender.api.subscribers.update` | `write` | Update subscriber fields. The email address is not stored. |
| `subscribers.upsert` | `sender.api.subscribers.upsert` | `write` | Create or update a subscriber. The email address is not stored. |
| `workflows.list` | `sender.api.workflows.list` | `read` | List workflows. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sender

## License

Apache-2.0
