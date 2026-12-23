# DNSimple for Corsair

Manage DNS zones and records, register and transfer domains, issue certificates and maintain account contacts.

## Install

```sh
pnpm add corsair @corsair-dev/dnsimple
```

## Connect

Use a production [account or user access token](https://support.dnsimple.com/articles/api-access-token/) with the permissions needed for the selected operations. Check identity.current first. If data.account is null, call accounts.list. Pass the selected account ID as account. Most paginated endpoints take page and per_page, with up to 100 results per page.

For a third-party integration, [register a confidential OAuth app](https://support.dnsimple.com/articles/oauth-applications/). DNSimple requires the original state again during [token exchange](https://developer.dnsimple.com/v2/oauth/). Use the exported exchangeDNSimpleCode helper in your own callback with the stored state and S256 verifier, then store access_token on the oauth_2 account. The generic Corsair callback does not forward state to the token endpoint. No refresh grant is documented. Reconnect if the token is revoked.

domains.create adds an existing domain for management. registrar.register, transfer, renew and restore can incur charges. Check availability, prices and premium fees first. Confirm the recorded outcome before repeating any request that times out. DNS changes affect live traffic. For apex DNS records use an empty name. Domain research requires the domain_research_read permission and subscription.

Webhook management returns the destination origin only. DNSimple documents no delivery signature. Certificate download returns the public PEM material. Stored private keys are excluded.

## Identify the connected account

```ts
import { createCorsair } from 'corsair/core';
import { dnsimple } from '@corsair-dev/dnsimple';

const client = createCorsair({
  plugins: [dnsimple({ key: process.env.DNSIMPLE_API_KEY })],
});
const { data } = await client.dnsimple.api.identity.current({});
console.log(data.account?.id);
```

See the [DNSimple API reference](https://developer.dnsimple.com/v2/) and [Corsair operation examples](https://docs.corsair.dev/plugins/dnsimple/api).
