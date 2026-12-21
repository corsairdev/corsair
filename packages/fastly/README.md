# Fastly for Corsair

Manage Fastly services, versions, domains, backends, cache rules, health checks, ACLs and purges.

Create a scoped API token in Account → API tokens. Connect lists your services. Use page and per_page on supported lists. Clone an active version before editing it, validate the draft, then activate it. Purges and activation affect live traffic immediately. A purge by tag limits the impact to matching objects.

Install with `pnpm add corsair @corsair-dev/fastly zod`.

```ts
import { createCorsair } from 'corsair/core';
import { fastly } from '@corsair-dev/fastly';

const client = createCorsair({
  plugins: [fastly({ key: process.env.FASTLY_API_KEY })],
});
const result = await client.fastly.api.service.listServices({"page": 1, "per_page": 1});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://github.com/fastly/fastly-js)
