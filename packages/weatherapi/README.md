# @corsair-dev/weatherapi

Look up local conditions, forecasts, historical weather, alerts, tides and astronomy with WeatherAPI.com.

## Install

```bash
pnpm add @corsair-dev/weatherapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.list` | `weatherapi.api.alerts.list` | `read` | List active government weather warnings. |
| `astronomy.get` | `weatherapi.api.astronomy.get` | `read` | Get solar and lunar events in local time. |
| `current.get` | `weatherapi.api.current.get` | `read` | Read current conditions and optional air quality or pollen data. |
| `forecast.get` | `weatherapi.api.forecast.get` | `read` | Read daily and hourly forecasts for up to 14 days. |
| `future.get` | `weatherapi.api.future.get` | `read` | Read a three-hourly outlook for a date 14 to 300 days ahead. |
| `history.get` | `weatherapi.api.history.get` | `read` | Get historical conditions by date. A date range requires Pro+ or higher. |
| `locations.list` | `weatherapi.api.locations.list` | `read` | Find cities and towns and their location IDs. |
| `marine.get` | `weatherapi.api.marine.get` | `read` | Read marine forecasts and optional tides at a coastal location. |
| `timezone.get` | `weatherapi.api.timezone.get` | `read` | Read the time zone and current local time. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

Sign up for WeatherAPI.com Pro+ or higher. In Dashboard → Webhooks, add the public HTTPS receiver and select the location and trigger. Use the numeric webhook ID and signing secret. The event omits locations, names, trigger text and measurements. [Provider setup](https://www.weatherapi.com/docs/webhooks/). Store one subscription per Corsair account with `keys.set_webhook_id` (string) and `keys.set_webhook_secret`. Pass the original UTF-8 body to processWebhook with an explicit tenant and account. Reject duplicate signature headers before SDK normalization. Use after hooks for weather.alert, weather.condition, weather.condition.cleared, ping. Never log the SDK’s raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/weatherapi

## License

Apache-2.0
