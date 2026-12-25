# Neon CRM for Corsair

Find supporters, manage donations and pledges, register attendees and update membership records in Neon CRM.

## Connect

Find your Organization ID under Organization Profile. In User Management enable API Access for a dedicated integration user and copy its API key. Check the account with properties.currentSystemUser. Production and sandbox use api.neoncrm.com. Set trial to true for a trial instance.

Install `@corsair-dev/neoncrm` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { neoncrm } from '@corsair-dev/neoncrm';

const app = createCorsair({ plugins: [neoncrm({
  key: process.env.NEONCRM_API_KEY,
  orgId: process.env.NEONCRM_ORG_ID,
})] });
const result = await app.neoncrm.api.properties.currentSystemUser({});
```

Use accounts.list and accounts.search to find account IDs. Pages start at currentPage 0. Set pageSize to control the number of records. Event calls cover legacy events only. A refund can move funds. Check the payment before repeating an interrupted request. Configure webhook destinations with the API, but the webhook payloads have no published signature. Read responses omit callback credentials, custom authentication parameters and stored payment tokens.

[API reference](https://developer.neoncrm.com/api-v2/)
