# @corsair-dev/landbot

Browse Landbot channels, customers and conversation history and receive authenticated message events.

## Install

```bash
pnpm add @corsair-dev/landbot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `channels.get` | `landbot.api.channels.get` | `read` | Get a channel without returning its token. |
| `channels.list` | `landbot.api.channels.list` | `read` | List channels by type or active state. |
| `channels.listTemplates` | `landbot.api.channels.listTemplates` | `read` | List WhatsApp templates for a channel. |
| `customers.get` | `landbot.api.customers.get` | `read` | Get a customer and conversation status. |
| `customers.list` | `landbot.api.customers.list` | `read` | Search customers by channel, agent and conversation state. |
| `customers.listMessages` | `landbot.api.customers.listMessages` | `read` | Read a conversation transcript. |
| `widgets.get` | `landbot.api.widgets.get` | `read` | Get one opt-in widget. |
| `widgets.list` | `landbot.api.widgets.list` | `read` | List channel opt-in widgets. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/landbot

## License

Apache-2.0
