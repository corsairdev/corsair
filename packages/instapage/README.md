# Instapage for Corsair

Work with Instapage landing pages: publish them, change their content and SEO, read visits and leads, and manage the team, domains and images behind them.

## Connect

In Instapage, open [Developers & API > API Keys](https://app.instapage.com/dashboard2/developers/api), create a key, choose the workspaces and the highest role it may use, and copy it.

Install `@corsair-dev/instapage` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { instapage } from '@corsair-dev/instapage';

const corsair = createCorsair({
  plugins: [
    instapage({
      key: process.env.INSTAPAGE_API_KEY,
    }),
  ],
});

const result = await corsair.instapage.api.pages.list({"workspaceId": 7068, "publishStatus": "published"});
```

## Good to know

A key reaches only the workspaces chosen for it, and never more than your own role there. Viewers can read but not change. A key can have an end date. After that, or when it is revoked, make a new one. An older personal token works too and reaches everything you can.

Almost every call needs a workspace ID. workspaces.list gives them, and pages.search finds a page in all of them.

Content that is saved or created is not live. pages.publish and collections.publishPage bring it live, and everyone sees it at once.

To change a page, read it with pages.getContent, change it, look at it with pages.previewContent, save it with pages.updateContent, then publish.

Dates are seconds since 1970, in UTC. Lists come in pages of 100.

Instapage allows 200 calls a minute, 5 a minute for previews and 5 for variations. Each plan has a number of calls per day, which starts again at midnight UTC.

The API has no webhooks, so this plugin has no events.

[Instapage API reference](https://devdocs.instapage.com/)
