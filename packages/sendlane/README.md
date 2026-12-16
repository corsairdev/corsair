# @corsair-dev/sendlane

Sendlane plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sendlane
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.list` | `sendlane.api.campaigns.list` | `read` | List campaign ids and names |
| `fields.list` | `sendlane.api.fields.list` | `read` | List custom field ids and names |
| `lists.create` | `sendlane.api.lists.create` | `write` | Create a list |
| `lists.delete` | `sendlane.api.lists.delete` | `destructive` | Delete a list |
| `lists.list` | `sendlane.api.lists.list` | `read` | List list ids and names |
| `tags.create` | `sendlane.api.tags.create` | `write` | Create a tag |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendlane

## License

Apache-2.0
