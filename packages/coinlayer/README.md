# @corsair-dev/coinlayer

Read cryptocurrency prices, compare dates and convert amounts with Coinlayer.

## Install

```bash
pnpm add @corsair-dev/coinlayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `currencies.list` | `coinlayer.api.currencies.list` | `read` | List cryptocurrency details and fiat currencies. |
| `rates.change` | `coinlayer.api.rates.change` | `read` | Compare rates and percentage changes between two dates. |
| `rates.convert` | `coinlayer.api.rates.convert` | `read` | Convert a currency amount using a current or historical rate. |
| `rates.historical` | `coinlayer.api.rates.historical` | `read` | Get rates on one date. |
| `rates.live` | `coinlayer.api.rates.live` | `read` | Get recent rates and optional market statistics. |
| `rates.timeframe` | `coinlayer.api.rates.timeframe` | `read` | Read daily exchange rates for a window of up to 367 days. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/coinlayer

## License

Apache-2.0
