# Cisco Meraki for Corsair

List organizations, networks, devices and clients. Manage wireless, switching and appliance settings in Meraki Dashboard.

In Dashboard, enable API access under Organization > Settings. Generate a personal API key on My profile for your own scripts. For a third-party application use OAuth and register the callback URL at integrate.cisco.com. Use the global meraki.com cloud. Start with organizations.list and pass its id to organizations.listNetworks. For paginated results, pass next as startingAfter. Review network changes before approval. Configuration changes can disconnect devices.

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
