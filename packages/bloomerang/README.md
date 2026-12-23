# Bloomerang for Corsair

Find constituents and households, record donations, update fundraising campaigns and manage follow-up tasks.

## Connect

Recording gifts requires OAuth. API keys can only read gifts. Copy your private API key from the CRM user settings. Verify the connection with users.current. For OAuth register your application and callback with Bloomerang by email. Use the StandardEditFinancialData grant for the transaction, soft credit and refund mutations.

Install `@corsair-dev/bloomerang` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { bloomerang } from '@corsair-dev/bloomerang';

const app = createCorsair({ plugins: [bloomerang({
  key: process.env.BLOOMERANG_API_KEY,
})] });
const result = await app.bloomerang.api.users.current({});
```

Use skip and take for pages where available. Use constituents.search to find an account ID. Confirm the account before a merge. Check the transaction record before repeating a financial change. The plugin does not retrieve API keys or receive unsigned events.

[API reference](https://bloomerang.com/api/rest-api)
