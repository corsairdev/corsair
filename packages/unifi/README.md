# UniFi for Corsair

Find UniFi consoles, clients and sites, manage networks and firewall policies, and control Protect devices through Site Manager.

At https://unifi.ui.com create a Site Manager API key for your own equipment. Choose Read Only to inspect devices or Read & Write to change them. To change permissions, create a new key. Call site.listHosts for the consoleId, then network.listLocalSites for siteId. Site Manager uses nextToken. Network uses offset and limit. Cloud Connector requires a reachable console. Targets Network 11.1.65, Protect 7.4.119, Mobility 1.0.0 and InnerSpace 1.3.23. Network writes can interrupt service. Treat alarm and physical device controls as live changes. Reads omit WiFi passwords and guest codes. Supply fresh credentials when replacing a broadcast.

Cloud Connector only. Direct LAN addresses are unsupported. Use console firmware 5.0.3 or later and stay within 100 requests per minute per console.

Protect device asset uploads are limited to 25 MiB for both remote and inline files.

Install with `pnpm add corsair @corsair-dev/unifi zod`.

```ts
import { createCorsair } from 'corsair/core';
import { unifi } from '@corsair-dev/unifi';

const client = createCorsair({
  plugins: [unifi({ key: process.env.UNIFI_API_KEY })],
});
const result = await client.unifi.api.site.listHosts({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://developer.ui.com/llms.txt)
