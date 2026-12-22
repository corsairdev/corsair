# Vultr for Corsair

Manage Vultr compute, Kubernetes, databases, storage, identity, networks, load balancers, firewalls and DNS.

Enable API access under Account → API and copy your personal access token. Allow the IP address that will send requests. Connect reads account details. Use per_page and cursor where supported. The CDN pull and push zone list endpoints do not document pagination parameters. Check the region and plan before provisioning. Reinstalling an instance can erase its disk. Use sshkey_id for bare metal access. Save generated instance and reinstall passwords, service user API keys, database credentials and S3 keys when created. Reads omit them. Pass an empty password to databases.updateUser to generate a new one and save it from that response. Use databases.updateUser to reset a database password and the Vultr console for S3 credentials.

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
