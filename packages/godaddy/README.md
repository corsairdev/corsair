# GoDaddy for Corsair

Check domain availability, manage nameservers, DNS records and renewal settings, and track domain operations with GoDaddy Domains v3.

Generate a personal access token with domain read access in the GoDaddy developer dashboard. Connect lists your domains. Use the pagination token in the response to continue. Each customer must provide a token for their own account. DNS, lock and renewal changes can interrupt service or affect billing. The plugin never registers, transfers or renews domains on your behalf. Supply a new idempotencyKey for each nameserver, auto-renew or transfer-lock change. Keep the same key if you need to retry that request.

Install with `pnpm add corsair @corsair-dev/godaddy zod`.

```ts
import { createCorsair } from 'corsair/core';
import { godaddy } from '@corsair-dev/godaddy';

const client = createCorsair({
  plugins: [godaddy({ key: process.env.GODADDY_API_KEY })],
});
const result = await client.godaddy.api.domains.list({"pageSize": 1});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://developer.godaddy.com/openapi/domains-v3.json)
