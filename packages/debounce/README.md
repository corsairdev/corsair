# @corsair-dev/debounce

Verify email addresses, monitor credits and track bulk validation jobs with DeBounce.

## Install

```bash
pnpm add @corsair-dev/debounce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `debounce.api.account.getBalance` | `read` | Check remaining validation credits |
| `account.getUsage` | `debounce.api.account.getUsage` | `read` | Count API calls between two dates in YY-MM-DD format |
| `email.checkDisposable` | `debounce.api.email.checkDisposable` | `read` | Check for a disposable address without sending a key |
| `email.verify` | `debounce.api.email.verify` | `read` | Verify one address using validation credits |
| `lists.getStatus` | `debounce.api.lists.getStatus` | `read` | Poll a validation job without exposing the private report URL |
| `lists.upload` | `debounce.api.lists.upload` | `destructive` | Start bulk validation from an HTTPS file and spend credits for the list |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/debounce

## License

Apache-2.0
