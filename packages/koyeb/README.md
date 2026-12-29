# Koyeb for Corsair

Manage Koyeb apps, services, deployments, domains, projects, instances and persistent volumes.

Create an API token in the Koyeb control panel under account settings. Connect lists apps available to the token. Use limit and offset to request another page. Deployments and service changes are destructive. Configure a restrictive permissions mode to require approval. Environment and config file values appear as [Koyeb value hidden]. Keep hidden markers only when updating the same definition. For a new service or pool supply the actual values or secret names. For routes with multiple API keys, supply the full desired key list. Run setImage and setEnv sequentially because they each replace the whole definition. Use services.setImage or services.setEnv for a targeted redeploy. Use secrets.list to find references.

Install with `pnpm add corsair @corsair-dev/koyeb zod`.

```ts
import { createCorsair } from 'corsair/core';
import { koyeb } from '@corsair-dev/koyeb';

const client = createCorsair({
  plugins: [koyeb({ key: process.env.KOYEB_API_KEY })],
});
const result = await client.koyeb.api.apps.list({"limit": "1", "offset": "1"});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://www.koyeb.com/docs/reference/api)
