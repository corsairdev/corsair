# GoDaddy for Corsair

Manage GoDaddy domains, DNS, forwarding, transfers, certificates, customer records, payments and commerce orders.

Create a PAT in the developer dashboard or enter a classic key and secret separated by a colon. Connect lists your domains through v1. Use a classic developer key and secret for certificates. For shoppers.getCustomerId, use either credential. Token users may need to supply their account number as shopperId. Domains v3 requires a personal access token. Grant domains.domain:read and only needed scopes such as domains.domain:create, domains.domain:update, domains.domain:delete, domains.dns:update, domains.nameserver:update, domains.forward:update, domains.contact:update and domains.transfer:execute. Management requires a domain or eligible plan. Purchases require a valid billing method or funded balance. Only production is supported, not OTE. Domain APIs cover v1, v2 and v3. Use the customer ID for v2 forwarding, transfers and notifications. Supply a new idempotencyKey for each v3 nameserver, auto-renew or lock change. Keep it unchanged on retry. Check agreements and prices before approving checkout. Commerce GraphQL calls require the store ID and are marked destructive because they can contain mutations. For approval of orders.execute, set permissions.mode to cautious and configure the approval database and review workflow. Without overrides, strict and readonly deny the operation.

Install with `pnpm add corsair @corsair-dev/godaddy zod`.

```ts
import { createCorsair } from 'corsair/core';
import { godaddy } from '@corsair-dev/godaddy';

const client = createCorsair({
  plugins: [godaddy({ key: process.env.GODADDY_API_KEY })],
});
const result = await client.godaddy.api.domainsV1.list({"limit": 1});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://developer.godaddy.com/en/docs/references/rest)
