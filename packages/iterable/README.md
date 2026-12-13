# @corsair-dev/iterable

Inspect Iterable campaigns, recurring sends, journeys, audience lists and message configuration.

## Install

```bash
pnpm add @corsair-dev/iterable
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.children` | `iterable.api.campaigns.children` | `read` | List sends belonging to a recurring campaign. |
| `campaigns.get` | `iterable.api.campaigns.get` | `read` | Inspect one campaign and its template and list IDs. |
| `campaigns.list` | `iterable.api.campaigns.list` | `read` | List one page of campaign metadata, optionally filtered by state. |
| `channels.list` | `iterable.api.channels.list` | `read` | List message channels and their delivery media. |
| `journeys.list` | `iterable.api.journeys.list` | `read` | List active and draft journeys or select archived journeys. |
| `lists.list` | `iterable.api.lists.list` | `read` | List audience and suppression lists without member data. |
| `messageTypes.list` | `iterable.api.messageTypes.list` | `read` | Inspect subscription policies and send limits by channel. |
| `templates.byClientId` | `iterable.api.templates.byClientId` | `read` | Find template IDs and locales by client template ID. |
| `templates.list` | `iterable.api.templates.list` | `read` | List template metadata by type and message medium. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/iterable

## License

Apache-2.0
