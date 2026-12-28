# Payload for Corsair

Run the content of your Payload site: find and read documents, write drafts and publish them, restore older versions, upload files, change globals such as menus and settings, and manage the people who sign in.

## Connect

In the Payload admin panel, open the user Corsair should act as, tick Enable API Key, copy the key and save. A collection of users only has that box when useAPIKey is switched on for it in the Payload config. The server address is the one you open the site at, such as https://cms.example.org. If your users are kept in another collection than users, or the API is not under /api, fill in those two as well. Corsair has to reach the site over HTTPS, and Corsair Cloud reaches it from the internet.

Install `@corsair-dev/payloadcms` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { payloadcms } from '@corsair-dev/payloadcms';

const corsair = createCorsair({
  plugins: [
    payloadcms({
      baseUrl: process.env.PAYLOADCMS_BASE_URL,
      key: process.env.PAYLOADCMS_API_KEY,
      usersCollection: process.env.PAYLOADCMS_USERS_COLLECTION,
      apiPath: process.env.PAYLOADCMS_API_PATH,
    }),
  ],
});

const result = await corsair.payloadcms.api.documents.find({"collection": "posts", "where": {"title": {"like": "summer"}}, "fields": ["title", "updatedAt"]});
```

## Good to know

Made for Payload 3.65 and later: older versions put a version on the site when it is restored as a draft. 3.97 or later is safest: older ones have known holes, and up to 3.87 a filter could even carry commands to the database, which is refused here. The key may do what its user may do, so a user of its own with only the rights it needs is safest. Payload treats a wrong or withdrawn key like a visitor who is not signed in: it still answers, with public content only. account.getMe tells whether the key works. Call site.getCollection first: in a collection that keeps drafts, changes go to a draft and documents.publish puts it on the site; in one without drafts, documents.create and documents.update show at once. Payload drops fields it does not know without an error, so notInReply lists the names you gave that the saved document does not show. API keys of users are left out of every answer. Code on your own site runs as with any other change, so a new document can send emails there. Payload sends no webhooks of its own.

[Payload API reference](https://payloadcms.com/docs/rest-api/overview)
