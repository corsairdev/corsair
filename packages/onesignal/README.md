# @corsair-dev/onesignal

OneSignal plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/onesignal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.start` | `onesignal.api.activities.start` | `destructive` | Start an iOS Live Activity |
| `aliases.delete` | `onesignal.api.aliases.delete` | `destructive` | Delete one alias from a user |
| `apps.get` | `onesignal.api.apps.get` | `read` | Read an app name and player count |
| `devices.delete` | `onesignal.api.devices.delete` | `destructive` | Delete a device record |
| `devices.get` | `onesignal.api.devices.get` | `read` | Read one device without its push token |
| `devices.list` | `onesignal.api.devices.list` | `read` | List devices without their push tokens |
| `devices.update` | `onesignal.api.devices.update` | `write` | Update language, tags, or subscription state |
| `identity.get` | `onesignal.api.identity.get` | `read` | Read the aliases stored for a user |
| `messages.eligible` | `onesignal.api.messages.eligible` | `read` | Count in-app messages a subscription can show |
| `notifications.create` | `onesignal.api.notifications.create` | `destructive` | Send a push, email, or SMS notification |
| `notifications.list` | `onesignal.api.notifications.list` | `read` | List notification ids and delivery counts |
| `segments.list` | `onesignal.api.segments.list` | `read` | List segment ids and names |
| `subscriptions.update` | `onesignal.api.subscriptions.update` | `write` | Enable or disable a subscription |
| `templates.create` | `onesignal.api.templates.create` | `write` | Create a reusable message template |
| `users.create` | `onesignal.api.users.create` | `write` | Create a user and optional subscriptions |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onesignal

## License

Apache-2.0
