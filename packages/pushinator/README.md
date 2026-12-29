# @corsair-dev/pushinator

Send push notifications and manage Pushinator channels.

## Install

```bash
pnpm add @corsair-dev/pushinator
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `channels.create` | `pushinator.api.channels.create` | `write` | Create a notification channel with a name and optional description. |
| `channels.delete` | `pushinator.api.channels.delete` | `destructive` | Delete the notification channel identified by its UUID. |
| `channels.get` | `pushinator.api.channels.get` | `read` | Get a channel by its UUID. |
| `channels.list` | `pushinator.api.channels.list` | `read` | List the channels available to the API token. |
| `channels.update` | `pushinator.api.channels.update` | `write` | Change a channel name or description. |
| `notifications.send` | `pushinator.api.notifications.send` | `destructive` | Send a push notification to the channel subscribers. Paid plans support acknowledgment and may retry delivery up to five times. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pushinator

## License

Apache-2.0
