# @corsair-dev/currencylayer

Read current and historical currency quotes, compare rates and convert amounts with Currencylayer.

## Install

```bash
pnpm add @corsair-dev/currencylayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `rates.change` | `currencylayer.api.rates.change` | `read` | Compare rates across two dates or compare yesterday with the latest quotes. |
| `rates.convert` | `currencylayer.api.rates.convert` | `read` | Convert an amount at the current rate or on a historical date. |
| `rates.historical` | `currencylayer.api.rates.historical` | `read` | Read end-of-day quotes for a past date. |
| `rates.live` | `currencylayer.api.rates.live` | `read` | Get the latest quotes for a comma-separated list of currencies. |
| `rates.timeframe` | `currencylayer.api.rates.timeframe` | `read` | Read daily quotes for up to 365 days. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/currencylayer

## License

Apache-2.0
