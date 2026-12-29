# @corsair-dev/bounceban

Verify email addresses and manage BounceBan bulk tasks, results and credits.

## Install

```bash
pnpm add @corsair-dev/bounceban
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `bounceban.api.account.get` | `read` | Get the verification credit balance and request limits |
| `bulk.create` | `bounceban.api.bulk.create` | `destructive` | Submit a verification task using one credit per address |
| `bulk.delete` | `bounceban.api.bulk.delete` | `destructive` | Permanently delete a task and its results |
| `bulk.getResults` | `bounceban.api.bulk.getResults` | `read` | Get results for up to 100 addresses from a finished task |
| `bulk.getStatus` | `bounceban.api.bulk.getStatus` | `read` | Read task progress, verification totals and refunds |
| `bulk.listResults` | `bounceban.api.bulk.listResults` | `read` | Read a page of verified rows and pass the cursor back until null |
| `bulk.stop` | `bounceban.api.bulk.stop` | `destructive` | Stop a running verification and refund unverified addresses |
| `bulk.upload` | `bounceban.api.bulk.upload` | `destructive` | Upload CSV data for verification using one credit per address |
| `email.check` | `bounceban.api.email.check` | `read` | Check domain type or syntax using one separate Check Plan credit |
| `email.getResult` | `bounceban.api.email.getResult` | `read` | Poll at most ten times per ID in five minutes without resubmitting |
| `email.verify` | `bounceban.api.email.verify` | `read` | Spend one credit to verify an address once and poll if queued |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bounceban

## License

Apache-2.0
