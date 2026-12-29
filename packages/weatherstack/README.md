# @corsair-dev/weatherstack

Look up weather, forecasts, location suggestions and historical land and marine conditions with Weatherstack.

## Install

```bash
pnpm add @corsair-dev/weatherstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `locations.search` | `weatherstack.api.locations.search` | `read` | Find matching locations by name, postal code or coordinates. |
| `marine.forecast` | `weatherstack.api.marine.forecast` | `read` | Get marine conditions and optional tide predictions by coordinates. |
| `marine.history` | `weatherstack.api.marine.history` | `read` | Read historical marine conditions for one day or a date range. |
| `weather.current` | `weatherstack.api.weather.current` | `read` | Read current conditions for one location. |
| `weather.forecast` | `weatherstack.api.weather.forecast` | `read` | Read up to fourteen forecast days, optionally with hourly conditions. |
| `weather.historical` | `weatherstack.api.weather.historical` | `read` | Read historical weather for one date. |
| `weather.historyRange` | `weatherstack.api.weather.historyRange` | `read` | Read historical weather for an inclusive date range. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/weatherstack

## License

Apache-2.0
