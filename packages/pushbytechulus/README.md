# @corsair-dev/pushbytechulus

Push by Techulus plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/pushbytechulus
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `notifications.send` | `pushbytechulus.api.notifications.send` | `destructive` | Send a notification and wait for delivery |
| `notifications.sendAsync` | `pushbytechulus.api.notifications.sendAsync` | `destructive` | Send a notification without waiting |
| `notifications.sendToGroup` | `pushbytechulus.api.notifications.sendToGroup` | `destructive` | Send a notification to a device group |
| `notifications.webhook` | `pushbytechulus.api.notifications.webhook` | `destructive` | Send a notification with the key in the path |
| `teams.invite` | `pushbytechulus.api.teams.invite` | `destructive` | Invite a user to a team |
| `teams.remove` | `pushbytechulus.api.teams.remove` | `destructive` | Remove a team invite or member |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pushbytechulus

## License

Apache-2.0
