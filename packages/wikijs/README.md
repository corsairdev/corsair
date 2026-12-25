# Wiki.js for Corsair

Work with your own Wiki.js 3 wiki: search and read pages, write drafts and publish them, move and restore pages, and manage folders, files, comments, edit suggestions, glossary terms and notifications.

## Connect

In Wiki.js, open your profile, go to Access Tokens and make one with the scopes you want to use. An administrator has to switch on the API under Administration > API Access first. The server address is the one you open the wiki at, such as https://wiki.example.org. Corsair has to reach it over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/wikijs` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { wikijs } from '@corsair-dev/wikijs';

const corsair = createCorsair({
  plugins: [
    wikijs({
      baseUrl: process.env.WIKIJS_BASE_URL,
      key: process.env.WIKIJS_API_KEY,
    }),
  ],
});

const result = await corsair.wikijs.api.pages.search({"siteId": "41a34e9a-7c9a-4ac1-aa75-7540575b2141", "query": "pasta", "limit": 10});
```

## Good to know

Made for Wiki.js 3.10 and later. It uses a personal access token, which acts as you, with the scopes you chose; the API keys of the administration cannot write pages. Wiki.js 2 has a different API and is not covered. Most actions need siteId: call sites.getCurrent({}) first, which gives it. Wiki.js shows readers HTML that it makes from the text of a page. When the text of a page is saved here, rendering in the reply says whether that HTML is queued, was given by you, or could not be queued; the text is saved in each case. A draft hides its text, not its title: a site can show the title and address of a draft or folder in its menus at once, and navigation.addPagesToParentMenu in sites.getCurrent says whether it does. Webhooks are not covered, because Wiki.js does not sign them.

[Wiki.js API reference](https://docs.js.wiki/dev/api)
