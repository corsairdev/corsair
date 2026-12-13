# @corsair-dev/tomorrowio

Read real-time weather, forecasts and recent history or request a custom weather timeline from Tomorrow.io.

## Install

```bash
pnpm add @corsair-dev/tomorrowio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `timelines.retrieve` | `tomorrowio.api.timelines.retrieve` | `read` | Select weather fields, intervals and a time window for one location. |
| `weather.get` | `tomorrowio.api.weather.get` | `read` | Read current weather at one location. |
| `weather.getForecast` | `tomorrowio.api.weather.getForecast` | `read` | Get hourly or daily forecasts. Omit timesteps to request available resolutions. |
| `weather.getRecentHistory` | `tomorrowio.api.weather.getRecentHistory` | `read` | Read recent hourly or daily historical conditions. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tomorrowio

## License

Apache-2.0
