# Cisco Meraki for Corsair

List organizations, networks, devices and clients. Manage wireless, switching and appliance settings in Meraki Dashboard.

In Dashboard, enable API access under Organization > Settings. Open My profile, generate an API key and copy it here. Use the global meraki.com cloud. Start with organizations.list and pass its id to organizations.listNetworks. For paginated results, pass next as startingAfter. Review network changes before approval. Configuration changes can disconnect devices.

OAuth works on meraki.com with a registered application at https://integrate.cisco.com. Use your own client. Corsair has not registered a hosted app.

Install with `pnpm add corsair @corsair-dev/meraki zod`.

```ts
import { createCorsair } from 'corsair/core';
import { meraki } from '@corsair-dev/meraki';

const client = createCorsair({
  plugins: [meraki({ key: process.env.MERAKI_API_KEY })],
});
const result = await client.meraki.api.organizations.list({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://developer.cisco.com/meraki/api-v1/)
