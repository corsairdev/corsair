# Hetzner Cloud for Corsair

Manage servers, volumes, networks, firewalls, load balancers, IP addresses and DNS zones in a Hetzner Cloud project.

Create a token under Security → API tokens in your Hetzner Cloud project. Connect lists servers in the project. Start with read access for inventory. Set page and per_page to advance through results. Use the returned action ID to follow a change. Server creation, rescue mode and disk changes can incur charges or interrupt service. Only server creation returns a generated root password. Save it immediately.

Install with `pnpm add corsair @corsair-dev/hetzner zod`.

```ts
import { createCorsair } from 'corsair/core';
import { hetzner } from '@corsair-dev/hetzner';

const client = createCorsair({
  plugins: [hetzner({ key: process.env.HETZNER_API_KEY })],
});
const result = await client.hetzner.api.servers.list({"page": 1, "per_page": 1});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://docs.hetzner.cloud/cloud.spec.json)
