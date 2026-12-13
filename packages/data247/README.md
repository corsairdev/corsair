# @corsair-dev/data247

Read Data247 balances and check email deliverability, phone service, carrier details and US postal addresses.

## Install

```bash
pnpm add @corsair-dev/data247
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `data247.api.account.balance` | `read` | Get the current account balance. |
| `verification.carrier` | `data247.api.verification.carrier` | `read` | Look up the US or Canadian carrier at the Carrier247 USA rate. |
| `verification.email` | `data247.api.verification.email` | `read` | Check email deliverability at the Verify247 email rate. |
| `verification.phone` | `data247.api.verification.phone` | `read` | Check phone service and confidence at the Verify247 phone rate. |
| `verification.postal` | `data247.api.verification.postal` | `read` | Validate one US postal address at the Verify247 postal rate. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/data247

## License

Apache-2.0
