# OVHcloud for Corsair

Manage DNS zones and records, domains, VPS and dedicated servers, and Public Cloud projects in OVHcloud.

Create a regional application at https://auth.eu.ovhcloud.com/api/createApp or its CA or US equivalent. Use its application key and secret, then approve a dedicated consumer key with only the rights you need, including GET /me. Use the same region for all three values. Keep your system clock synchronized. Start with domain.getZones or cloud.getProjects. List calls often return IDs. Fetch each record before editing it and refresh the zone to publish DNS edits. Server actions can interrupt service or start billing. Check task IDs before retrying.

Install with `pnpm add corsair @corsair-dev/ovhcloud zod`.

```ts
import { createCorsair } from 'corsair/core';
import { ovhcloud } from '@corsair-dev/ovhcloud';

const client = createCorsair({
  plugins: [ovhcloud({ key: process.env.OVHCLOUD_API_KEY, applicationSecret: process.env.OVHCLOUD_APPLICATION_SECRET, consumerKey: process.env.OVHCLOUD_CONSUMER_KEY, region: process.env.OVHCLOUD_REGION })],
});
const result = await client.ovhcloud.api.account.getDetails({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://eu.api.ovh.com/v1/)
