# Scaleway for Corsair

Work with Scaleway Instances, images, volumes, security groups, placement groups, IPs and snapshots.

Copy the secret key when you create an API key for an IAM application. Give the application access to the intended project. Connect lists servers in fr-par-1. Pass the zone for each operation and use page and per_page on paginated lists. Check action status before repeating a change. Creating resources and changing server state can affect billing.

Install with `pnpm add corsair @corsair-dev/scaleway zod`.

```ts
import { createCorsair } from 'corsair/core';
import { scaleway } from '@corsair-dev/scaleway';

const client = createCorsair({
  plugins: [scaleway({ key: process.env.SCALEWAY_API_KEY })],
});
const result = await client.scaleway.api.servers.list({"zone": "fr-par-1", "per_page": 1, "page": 1});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://www.scaleway.com/en/developers/api/instance/v1/)
