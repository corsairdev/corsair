# SigNoz for Corsair

Query logs, metrics and traces, manage dashboards, and inspect alerts and infrastructure in SigNoz.

Open Settings > Service Accounts. Create an account, assign the required role, then choose Add Key on the Keys tab. Paste the URL of your SigNoz site and the new key. Use the root URL of your SigNoz Cloud workspace or your self-hosted API server. Keep any installation prefix. Start with dashboards.list. Use limit and offset for dashboards and the v5 query cursor for raw logs and traces. Rule and pipeline changes can affect alert delivery or discard telemetry. Save existing settings before replacing them.

Use 0.157 or later for log pipelines. Earlier releases lack some operations. Get channel names with channels.list before configuring an alert.

Install with `pnpm add corsair @corsair-dev/signoz zod`.

```ts
import { createCorsair } from 'corsair/core';
import { signoz } from '@corsair-dev/signoz';

const client = createCorsair({
  plugins: [signoz({ key: process.env.SIGNOZ_API_KEY, baseUrl: process.env.SIGNOZ_BASE_URL })],
});
const result = await client.signoz.api.dashboards.list({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://raw.githubusercontent.com/SigNoz/signoz/main/docs/api/openapi.yml)
