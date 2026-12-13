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

Sign up for Tomorrow.io with Alerts access. In Development → Webhooks, enable Alerts at a public HTTPS receiver such as `?tenantId=harbor&account=coastal` and copy the generated secret. [Provider setup](https://docs.tomorrow.io/reference/api-webhooks).

Store one subscription per Corsair account. On the intended account, use `keys.set_webhook_id('coastal')` and `keys.set_webhook_secret(secret)`. The public `account` query value identifies the webhook. Corsair selects the account by its database row ID, which you should save in the server’s receiver configuration during setup.

For named accounts, enable `multiTenancy: true` and `multiAccount: true`. Load the expected tenant, webhook ID and `savedAccountId` from trusted server configuration. Reject duplicate signature headers before SDK normalization. Pass the original UTF-8 body to `processWebhook` and require the selected account so a stale binding cannot fall back to another account.

```ts
if (query.tenantId !== 'harbor' || query.account !== 'coastal') {
  throw new Error('Unexpected Tomorrow.io receiver')
}
const accounts = await client.withTenant('harbor').tomorrowio.accounts.list()
const row = accounts.find(account => account.id === savedAccountId)
if (!row) throw new Error('Unknown Tomorrow.io account')
const result = await processWebhook(
  client,
  headers,
  rawBody,
  { tenantId: 'harbor', account: query.account },
  { accountId: row.id, accountRequired: true },
)
```

Tomorrow.io signs only the timestamp. A valid delivery can be replayed with changed content. The plugin accepts Unix seconds or milliseconds and limits clock skew to under five minutes as a local precaution. Only a constant `alert.received` signal is emitted. Recheck alert details independently before acting. Use `webhookHooks.alerts.received.after` for [alert notifications](https://docs.tomorrow.io/reference/overview-alerts). Never log the SDK’s raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tomorrowio

## License

Apache-2.0
