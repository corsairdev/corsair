# @corsair-dev/myemailverifier

Check MyEmailVerifier credits and validate an email using the Fast API.

## Install

```bash
pnpm add @corsair-dev/myemailverifier
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.credits` | `myemailverifier.api.account.credits` | `read` | Check the remaining verification credit balance. |
| `emails.verify` | `myemailverifier.api.emails.verify` | `read` | Check a single address with the Fast API using account credits. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/myemailverifier

## License

Apache-2.0
