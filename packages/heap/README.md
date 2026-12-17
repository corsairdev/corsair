# @corsair-dev/heap

Track Heap events, update user and account properties, and submit or inspect privacy deletion requests.

## Install

```bash
pnpm add @corsair-dev/heap
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.setProperties` | `heap.api.accounts.setProperties` | `write` | Set account properties |
| `accounts.setPropertiesBulk` | `heap.api.accounts.setPropertiesBulk` | `write` | Set properties for multiple accounts |
| `events.track` | `heap.api.events.track` | `destructive` | Track an event |
| `events.trackBulk` | `heap.api.events.trackBulk` | `destructive` | Track a batch of events |
| `privacy.deleteUsers` | `heap.api.privacy.deleteUsers` | `destructive` | Delete users across all environments |
| `privacy.status` | `heap.api.privacy.status` | `read` | Check a deletion request |
| `users.setProperties` | `heap.api.users.setProperties` | `write` | Set user properties |
| `users.setPropertiesBulk` | `heap.api.users.setPropertiesBulk` | `write` | Set properties for multiple users |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heap

## License

Apache-2.0
