# Namecheap for Corsair

Register and renew domains, manage DNS, transfers, SSL certificates, domain privacy, customer profiles and saved addresses with Namecheap.

Enable API Access under Profile → Tools and copy the key. Allowlist the public IPv4 address of the machine making requests. Use your Namecheap username for API access. Connect checks your balance. Namecheap requires an allowlisted public IPv4 address and a fixed outbound IP. Production eligibility requires 20 domains, a $50 balance or $50 spent in two years. Limits are 50 calls per minute, 700 per hour and 8,000 per day. Credentials are sent in the form body. For testing use sandbox: true with separate sandbox credentials. Use Page and PageSize on domain lists. Setting DNS hosts replaces every record, so read the zone and include all records you intend to keep. Use address operations for the account address book. The SSL methods accept certificate signing requests. Keep private keys on your own server. Domain registrations require a full contact set and an available balance. A pending order, charge or order ID can accompany a false success flag. Check the order and balance before retrying any purchase. Set EmailType to MX and include MXPref on each MX record. For MXE use MXE or MX.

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
