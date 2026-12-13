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

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

Sign up for Tomorrow.io with Alerts access. In Development → Webhooks, enable Alerts at a public HTTPS receiver with a unique public query parameter such as `?tenantId=harbor&account=coastal` and copy the generated secret. Use the account value as the webhook ID. Tomorrow.io signs only the timestamp. A valid delivery can be replayed with changed content. The plugin accepts Unix seconds or milliseconds and limits clock skew to under five minutes as a local precaution. Only a constant alert.received signal is emitted. Recheck alert details independently before acting. [Provider setup](https://docs.tomorrow.io/reference/api-webhooks). Store one subscription per Corsair account with `keys.set_webhook_id` (string) and `keys.set_webhook_secret`. Pass the original UTF-8 body to processWebhook with an explicit tenant and account. Reject duplicate signature headers before SDK normalization. Use `webhookHooks.alerts.received.after` for [alert notifications](https://docs.tomorrow.io/reference/overview-alerts). Never log the SDK’s raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tomorrowio

## License

Apache-2.0
