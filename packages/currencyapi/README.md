# @corsair-dev/currencyapi

Retrieve market and central bank exchange rates, convert currencies, and check available currencies and quota.

## Install

```bash
pnpm add @corsair-dev/currencyapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `countries.list` | `currencyapi.api.countries.list` | `read` | Returns the list of countries known to currencyapi, including their associated currency information. |
| `currencies.list` | `currencyapi.api.currencies.list` | `read` | List supported currencies. |
| `official.compare` | `currencyapi.api.official.compare` | `read` | Compare one currency pair across central banks. |
| `official.get` | `currencyapi.api.official.get` | `read` | Official central bank exchange rates. |
| `official.listSources` | `currencyapi.api.official.listSources` | `read` | List central bank sources. |
| `official.range` | `currencyapi.api.official.range` | `read` | Official central bank exchange rates for a date range. |
| `rates.average` | `currencyapi.api.rates.average` | `read` | Average, low and high rates per month, quarter or year. |
| `rates.convert` | `currencyapi.api.rates.convert` | `read` | Convert a value between currencies. |
| `rates.fluctuation` | `currencyapi.api.rates.fluctuation` | `read` | How rates changed between two dates. |
| `rates.getPair` | `currencyapi.api.rates.getPair` | `read` | Exchange rate of one currency pair. |
| `rates.historical` | `currencyapi.api.rates.historical` | `read` | Historical exchange rates. |
| `rates.latest` | `currencyapi.api.rates.latest` | `read` | Latest exchange rates. |
| `rates.matrix` | `currencyapi.api.rates.matrix` | `read` | Cross rates between several currencies. |
| `rates.ohlc` | `currencyapi.api.rates.ohlc` | `read` | Hourly or daily OHLC candles. |
| `rates.range` | `currencyapi.api.rates.range` | `read` | Historical exchange rates for a time range. |
| `status.get` | `currencyapi.api.status.get` | `read` | Account quota status. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/currencyapi

## License

Apache-2.0
