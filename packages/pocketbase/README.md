# PocketBase for Corsair

Read and change the records, files, accounts and collections of your own PocketBase server.

## Connect

In the PocketBase dashboard, open the _superusers collection, click a superuser, open the menu at the top and choose Impersonate. Set how long the token should work and copy it. Make a separate superuser for this, so that you can end the token by changing its password. Enter the address of your server, such as https://pocketbase.example.org. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/pocketbase` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { pocketbase } from '@corsair-dev/pocketbase';

const corsair = createCorsair({
  plugins: [
    pocketbase({
      baseUrl: process.env.POCKETBASE_BASE_URL,
      key: process.env.POCKETBASE_API_KEY,
    }),
  ],
});

const result = await corsair.pocketbase.api.records.list({"collection": "clients", "filter": "name = 'Acme'", "sort": "-id"});
```

## Good to know

Made for PocketBase 0.40, and works from 0.23. An operation that needs a newer version says so. The token of a superuser can read and change everything on the server, and it can not be renewed: make a new one before it runs out. PocketBase treats a token that has ended as a visitor and then gives only what everyone may see, so the plugin checks the token with each read of records. It reads the collection before it creates or changes a record, because PocketBase ignores field names it does not know. PocketBase has no webhooks, so this plugin has no triggers.

[PocketBase API reference](https://pocketbase.io/docs/api-records/)
