# Buildium for Corsair

Manage properties, tenants, leases, bills, ledger entries, maintenance and signed events with the Buildium Open API.

## Connect

An administrator on a Premium account enables Open API and creates an API key. Store its client secret in api_key and its client ID in client_id. Allow Administration → Account Information → View to check the connection.

Install `@corsair-dev/buildium` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { buildium } from '@corsair-dev/buildium';

const app = createCorsair({ plugins: [buildium({
  key: process.env.BUILDIUM_API_KEY,
  clientId: process.env.BUILDIUM_CLIENT_ID,
})] });
const result = await app.buildium.api.account.get({});
```

Use rentalProperties.list to find property IDs. Pass offset and limit for pages. Paged calls return items and total from X-Total-Count. In cautious mode, money movements, full replacements and messages require approval. Check the ledger before retrying an interrupted payment. The seven startUpload calls return temporary storage instructions and download requests return short-lived links. Set up webhooks in Buildium and store the generated secret as webhook_signature. Deduplicate by event name, time and record IDs.

[API reference](https://developer.buildium.com/)
