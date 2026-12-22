# Hostinger for Corsair

Manage Hostinger hosting, VPS, domains, DNS, billing, managed apps, stores and signed ecommerce events.

Generate an API token in hPanel under Account → API. Connect lists virtual machines. Use the numeric virtual machine ID for power, snapshot and firewall operations. Review any requested purchase or renewal before approval. DNS changes can disrupt website and email access. For ecommerce notifications, store the whsec_ signing secret as webhook_signature. The receiver verifies Standard Webhooks signatures with a five-minute tolerance and returns event type and ID. Deduplicate by ID.

Install with `pnpm add corsair @corsair-dev/hostinger zod`.

```ts
import { createCorsair } from 'corsair/core';
import { hostinger } from '@corsair-dev/hostinger';

const client = createCorsair({
  plugins: [hostinger({ key: process.env.HOSTINGER_API_KEY })],
});
const result = await client.hostinger.api.vps.list({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://github.com/hostinger/api/blob/main/openapi.json)

Site uploads accept Corsair files up to 32 MiB, staged product images up to 15 MB. Image downloads and CSV exports use the shared file format rather than exposing temporary storage credentials.
