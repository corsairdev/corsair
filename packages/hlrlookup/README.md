# @corsair-dev/hlrlookup

Read HLR Lookup credits and check number formatting, portability and live network status.

## Install

```bash
pnpm add @corsair-dev/hlrlookup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `hlrlookup.api.account.balance` | `read` | Check remaining credits. |
| `numbers.hlr` | `hlrlookup.api.numbers.hlr` | `read` | Check live network status for one number. The account rate applies. |
| `numbers.hlrBatch` | `hlrlookup.api.numbers.hlrBatch` | `destructive` | Check live network status for up to 80 numbers. Charges apply per number and require approval in the default cautious mode. |
| `numbers.mnp` | `hlrlookup.api.numbers.mnp` | `read` | Check mobile number portability for one number. The account rate applies. |
| `numbers.mnpBatch` | `hlrlookup.api.numbers.mnpBatch` | `destructive` | Check mobile number portability for up to 80 numbers. Charges apply per number and require approval in the default cautious mode. |
| `numbers.validate` | `hlrlookup.api.numbers.validate` | `read` | Validate format and issuing network for one number. The account rate applies. |
| `numbers.validateBatch` | `hlrlookup.api.numbers.validateBatch` | `destructive` | Validate format and issuing network for up to 80 numbers. Charges apply per number and require approval in the default cautious mode. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hlrlookup

## License

Apache-2.0
