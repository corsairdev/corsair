# Namecheap for Corsair

Check domain availability, read registration and transfer status, renew domains, and update DNS hosts, nameservers and registrar locks.

Enable API Access under Profile → Tools and copy the key. Allowlist the public IPv4 address of the machine making requests. Use your Namecheap username for API access. Connect checks your balance. Namecheap sends credentials as query parameters. Disable URL logging on any proxy. Use Page and PageSize on domain lists. Setting DNS hosts replaces every record, so read the zone and include all records you intend to keep.

Install with `pnpm add corsair @corsair-dev/namecheap zod`.

```ts
import { createCorsair } from 'corsair/core';
import { namecheap } from '@corsair-dev/namecheap';

const client = createCorsair({
  plugins: [namecheap({ key: process.env.NAMECHEAP_API_KEY, apiUser: process.env.NAMECHEAP_API_USER, clientIp: process.env.NAMECHEAP_CLIENT_IP })],
});
const result = await client.namecheap.api.users.getBalances({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://github.com/namecheap/go-namecheap-sdk/blob/master/docs/namecheap-api-v2.md)
