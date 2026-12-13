# @corsair-dev/bulkemailchecker

Verify a single email address with Bulk Email Checker and inspect the result, typo suggestion, MX details and remaining quota.

## Install

```bash
pnpm add @corsair-dev/bulkemailchecker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `emails.verify` | `bulkemailchecker.api.emails.verify` | `write` | Check one email for up to one credit. Failed checks can add the address to the account blacklist. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bulkemailchecker

## License

Apache-2.0
