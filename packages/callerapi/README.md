# @corsair-dev/callerapi

CallerAPI plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/callerapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `callerapi.api.account.get` | `read` | Read the account email and status |
| `phones.lookup` | `callerapi.api.phones.lookup` | `read` | Look up reputation for one phone number |
| `reports.dispatch` | `callerapi.api.reports.dispatch` | `destructive` | Dispatch todays spam report webhooks |
| `reports.list` | `callerapi.api.reports.list` | `read` | List complaint report webhook subscriptions |
| `reports.subscribe` | `callerapi.api.reports.subscribe` | `write` | Subscribe an HTTPS URL to daily spam reports |
| `reports.test` | `callerapi.api.reports.test` | `destructive` | Send a sample complaint list to an HTTPS URL |
| `reports.unsubscribe` | `callerapi.api.reports.unsubscribe` | `destructive` | Remove a daily spam report webhook subscription |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/callerapi

## License

Apache-2.0
