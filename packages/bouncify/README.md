# @corsair-dev/bouncify

Verify individual addresses and manage Bouncify bulk email jobs from upload through CSV download.

## Install

```bash
pnpm add @corsair-dev/bouncify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `bouncify.api.account.getBalance` | `read` | Read remaining verification credits |
| `email.verify` | `bouncify.api.email.verify` | `read` | Verify one address for a credit with a timeout in milliseconds |
| `lists.delete` | `bouncify.api.lists.delete` | `destructive` | Permanently delete a list and its results |
| `lists.download` | `bouncify.api.lists.download` | `read` | Download verified rows as CSV with optional result filters |
| `lists.getStatus` | `bouncify.api.lists.getStatus` | `read` | Check progress and delivery counts for a job |
| `lists.start` | `bouncify.api.lists.start` | `destructive` | Start irreversible bulk verification and spend credits |
| `lists.upload` | `bouncify.api.lists.upload` | `destructive` | Upload email rows and optionally spend credits immediately on automatic verification |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bouncify

## License

Apache-2.0
