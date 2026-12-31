# Karakeep for Corsair

Work with bookmarks on your own Karakeep server or on Karakeep Cloud: save links, notes, images and PDFs, search them, read the saved pages, and manage tags, lists, highlights, feeds and backups.

## Connect

In Karakeep, open User Settings > API Keys and make a key. The server address is the one you open Karakeep at, such as https://karakeep.example.org, or https://cloud.karakeep.app for Karakeep Cloud. Corsair has to reach your own server over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/karakeep` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { karakeep } from '@corsair-dev/karakeep';

const corsair = createCorsair({
  plugins: [
    karakeep({
      baseUrl: process.env.KARAKEEP_BASE_URL,
      key: process.env.KARAKEEP_API_KEY,
    }),
  ],
});

const result = await corsair.karakeep.api.bookmarks.search({"q": "#recipes pasta", "limit": 10});
```

## Good to know

Made for Karakeep 0.33 and later. A key can be limited to some areas, and works only there; user.checkKey works with every key. After a link is saved, Karakeep loads the page, tags it, and summarizes it if the server is set to; until then crawlStatus and taggingStatus say pending. Tags and summaries need an AI provider on your own server, and search needs Meilisearch there. The AI provider can charge for each bookmark it tags. A public list that is a smart one shows every bookmark that fits its search, so a new bookmark or a new tag can show up there. Rules you made in Karakeep act on what is saved and changed here too. Webhooks are not covered, because Karakeep does not sign them.

[Karakeep API reference](https://docs.karakeep.app/api/karakeep-api)
