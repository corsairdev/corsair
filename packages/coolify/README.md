# Coolify for Corsair

Manage Coolify projects, apps, services, databases, deployments, teams and servers.

Create a team token under Keys & Tokens → API tokens. Built for Coolify 4.6.0 or later. Paste your dashboard URL into the server field. The client uses its HTTPS origin, with HTTP allowed only on loopback. Connect lists projects. Give the token only the read, write, deploy or delete permissions you need. Deployment and server changes can interrupt service.

Install with `pnpm add corsair @corsair-dev/coolify zod`.

```ts
import { createCorsair } from 'corsair/core';
import { coolify } from '@corsair-dev/coolify';

const client = createCorsair({
  plugins: [coolify({ key: process.env.COOLIFY_API_KEY, baseUrl: process.env.COOLIFY_BASE_URL })],
});
const result = await client.coolify.api.projects.list({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://github.com/coollabsio/coolify/blob/v4.x/openapi.json)
