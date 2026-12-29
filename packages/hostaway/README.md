# Hostaway for Corsair

Manage listings, bookings and availability, send guest messages and download Hostaway financial reports.

## Connect

In Hostaway API Keys, create a key for this integration and copy the account ID and secret. Use the secret for api_key. The plugin exchanges these credentials for a general access token, waits for activation and reuses it until expiry.

Install `@corsair-dev/hostaway` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { hostaway } from '@corsair-dev/hostaway';

const app = createCorsair({ plugins: [hostaway({
  permissions: { mode: 'cautious' },
  key: process.env.HOSTAWAY_API_KEY,
  accountId: process.env.HOSTAWAY_ACCOUNT_ID,
})] });
const result = await app.hostaway.api.listings.list({"limit":1});
```

Listing and reservation reads can return `doorSecurityCode`, `doorCode`, `doorCodeInstruction`, `wifiUsername` and `wifiPassword`. Calendar days and conversations can include the same details on linked records when you request `includeResources: 1`. Treat these results as sensitive. Guest portal links, API credentials and card details stay hidden.

Use agreements.update or agreements.duplicate for listing agreements. Start with listings.list and pass listingId to calendar.get. Before editing a listing, fetch it with includeResources=1 to avoid copying empty image, amenity or bed arrays back to Hostaway. Check availability and pricing before reservations.create. Use cautious permissions to require approval before sending messages, changing inventory or booking stays. A reservation update with price components can delete omitted components. For reservations, use afterId with the last reservation ID. Hostaway has deprecated offset for that list. Elsewhere use limit and offset when available. Reports return CSV files. Unified webhooks can be configured through the API but have no published signature. Their saved login and password are not returned.

[API reference](https://api.hostaway.com/documentation)

The cautious permission mode needs a configured Corsair database to create approval requests. Without a database, SDK calls requiring approval throw `PermissionRequiredError` before reaching Hostaway. For intentional removal of all photos, amenities or bed types, use listings.clearCollection. Ordinary updates reject empty collections.
