# Vultr for Corsair

Manage Vultr instances, bare metal, block storage, snapshots, networking, load balancers, firewalls and DNS.

Enable API access under Account → API and copy your personal access token. Allow the IP address that will send requests. Connect reads account details. Use per_page and cursor on list calls. Check the region and plan before provisioning. Reinstalling an instance can erase its disk. Only provisioning returns a generated password. Reads omit passwords, user data and console links.

Install with `pnpm add corsair @corsair-dev/vultr zod`.

```ts
import { createCorsair } from 'corsair/core';
import { vultr } from '@corsair-dev/vultr';

const client = createCorsair({
  plugins: [vultr({ key: process.env.VULTR_API_KEY })],
});
const result = await client.vultr.api.account.get({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://github.com/vultr/vultr-mcp/blob/main/openapi.json)
