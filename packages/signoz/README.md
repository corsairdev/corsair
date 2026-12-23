# SigNoz for Corsair

Query logs, metrics and traces, manage dashboards, and inspect alerts and infrastructure in SigNoz.

Open Settings > Service Accounts in SigNoz. Create a dedicated account, assign a role and use Add Key on its Keys tab. Viewer access is sufficient to list dashboards. Use the root URL of your SigNoz Cloud workspace or your self-hosted API server (target release v0.157.2). Keep any installation prefix. Start with dashboards.list. Use limit and offset for dashboards and the v5 query cursor for raw logs and traces. Rule and pipeline changes can affect alert delivery or discard telemetry. Save existing settings before replacing them.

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
