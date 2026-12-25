# DNSimple for Corsair

Manage DNS zones and records, register and transfer domains, issue certificates and maintain account contacts.

## Install

```sh
pnpm add corsair @corsair-dev/dnsimple
```

## Connect

Use a production [account or user access token](https://support.dnsimple.com/articles/api-access-token/) with the permissions needed for the selected operations. Check identity.current first. If data.account is null, call accounts.list. Pass the selected account ID as account. Most paginated endpoints take page and per_page, with up to 100 results per page.

Only production account and user tokens are supported. The shared OAuth callback cannot yet return the required state during token exchange.

Creating a domain or secondary zone can start recurring DNS charges even without registration.   domains.create adds an existing domain for management. registrar.register, transfer, renew and restore can incur charges. Check availability, prices and premium fees first. Confirm the recorded outcome before repeating any request that times out. DNS changes affect live traffic. For apex DNS records use an empty name. Domain research requires the domain_research_read permission and subscription.

Webhook addresses retain their paths and queries. Embedded passwords are masked. DNSimple documents no delivery signature. Certificate download returns the public PEM material. Stored private keys are excluded.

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
