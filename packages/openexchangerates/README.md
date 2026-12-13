# @corsair-dev/openexchangerates

Read exchange rates, currency names and plan usage or convert an amount with Open Exchange Rates.

## Install

```bash
pnpm add @corsair-dev/openexchangerates
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUsage` | `openexchangerates.api.account.getUsage` | `read` | Check plan features and remaining quota without returning the App ID. |
| `currencies.list` | `openexchangerates.api.currencies.list` | `read` | List currency codes and names, optionally including inactive currencies. |
| `rates.convert` | `openexchangerates.api.rates.convert` | `read` | Calculate the converted amount and return the rate used. |
| `rates.getHistorical` | `openexchangerates.api.rates.getHistorical` | `read` | Get rates for a single UTC date. |
| `rates.getLatest` | `openexchangerates.api.rates.getLatest` | `read` | Read current rates relative to the base currency. |
| `rates.getSeries` | `openexchangerates.api.rates.getSeries` | `destructive` | Read one inclusive date range. Each requested day consumes one API request, up to 31 per call. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openexchangerates

## License

Apache-2.0
