# Immich for Corsair

Search, organise, share and upload photos and videos on your own Immich server.

## Connect

In Immich, open your account settings, then API Keys, and create a key. Choose "all" or only the permissions you want to give, and copy the key, as it is shown once. Enter the address you open Immich at, such as https://photos.example.org. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/immich` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { immich } from '@corsair-dev/immich';

const corsair = createCorsair({
  plugins: [
    immich({
      baseUrl: process.env.IMMICH_BASE_URL,
      key: process.env.IMMICH_API_KEY,
    }),
  ],
});

const result = await corsair.immich.api.search.smart({"query": "dog on a beach", "size": 10});
```

## Good to know

Made for Immich 4. Immich 3.4 works too, but older versions do not. An operation that needs version 4 says so. search.smart finds photos by what they show, and search.metadata by date, place, person or album. A key acts as the user who made it, and server, library and user management needs the key of an administrator. The locked folder can't be read or changed with an API key. Immich has no webhooks, so this plugin has no triggers.

[Immich API reference](https://api.immich.app/)
