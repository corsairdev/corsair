# JustCall

Use a Team or higher account. In JustCall, open **APIs and Webhooks** and copy
the API key and secret. Store them separately with `set_api_key` and `set_api_secret`
for the connected tenant.

```ts
import { createCorsair } from 'corsair';
import { justcall } from '@corsair-dev/justcall';

const app = createCorsair({
  plugins: [justcall({
    key: process.env.JUSTCALL_API_KEY,
    secret: process.env.JUSTCALL_API_SECRET,
  })],
});
const calls = await app.justcall.api.calls.list({ page: 1, per_page: 20 });
```

Calls, messaging, and Sales Dialer actions use the v2.1 REST API. Sales Dialer
requires Pro or higher. Outbound calls, sends, and campaign changes require
approval. The webhook subscription operations manage URLs. Use REST to retrieve
event data because the JustCall v1 webhook signature signs metadata and does not
authenticate the event's data object.

- [API reference](https://developer.justcall.io/reference)
- [Authentication and plan requirements](https://developer.justcall.io/reference/authentication)
- [Webhook signature fields](https://developer.justcall.io/docs/dynamic-webhook-signatures)
