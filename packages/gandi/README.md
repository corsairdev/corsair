# Gandi for Corsair

Manage domains at Gandi: register, renew and transfer names, DNS records at LiveDNS, certificates, mailboxes, forwards, redirects and web hosting.

## Connect

Open the Gandi admin at admin.gandi.net, go to Account settings, create a personal access token for your organization, choose what it may do and copy it. A token expires, so note its end date.

Install `@corsair-dev/gandi` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { gandi } from '@corsair-dev/gandi';

const corsair = createCorsair({
  plugins: [
    gandi({
      key: process.env.GANDI_API_KEY,
      environment: process.env.GANDI_ENVIRONMENT,
    }),
  ],
});

const result = await corsair.gandi.api.dnsRecords.list({"fqdn": "example.com"});
```

## Good to know

An order through the API accepts Gandi's agreement for that product, and orders are not free: registering, renewing, restoring or transferring a name, certificates, mailbox slots and hosting are charged to the prepaid account. Where Gandi offers it, dry_run checks an order without placing it. DNS changes reach the live site and email, so save a copy with dnsSnapshots.create first. Most changes run in the background: the answer has a message and, for a new record, a location that ends with its ID. A token belongs to one organization and sees only what you allowed it. To try things without cost, make a token at admin.sandbox.gandi.net and set the environment to sandbox.

[Gandi API reference](https://api.gandi.net/docs/)
