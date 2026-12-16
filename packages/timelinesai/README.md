# @corsair-dev/timelinesai

TimelinesAI plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/timelinesai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.list` | `timelinesai.api.accounts.list` | `read` | List connected WhatsApp account status |
| `chats.list` | `timelinesai.api.chats.list` | `read` | List chats by id and name |
| `chats.messages` | `timelinesai.api.chats.messages` | `read` | List message ids and timestamps for a chat |
| `chats.send` | `timelinesai.api.chats.send` | `destructive` | Send a text message into an existing chat |
| `files.delete` | `timelinesai.api.files.delete` | `destructive` | Delete an uploaded file |
| `files.get` | `timelinesai.api.files.get` | `read` | Read one uploaded file |
| `files.list` | `timelinesai.api.files.list` | `read` | List uploaded files |
| `messages.send` | `timelinesai.api.messages.send` | `destructive` | Send a text message to a phone number |
| `webhooks.create` | `timelinesai.api.webhooks.create` | `write` | Create a webhook subscription |
| `webhooks.delete` | `timelinesai.api.webhooks.delete` | `destructive` | Delete a webhook subscription |
| `webhooks.get` | `timelinesai.api.webhooks.get` | `read` | Read one webhook subscription |
| `webhooks.list` | `timelinesai.api.webhooks.list` | `read` | List webhook subscriptions |
| `webhooks.update` | `timelinesai.api.webhooks.update` | `write` | Enable or pause a webhook subscription |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/timelinesai

## License

Apache-2.0
