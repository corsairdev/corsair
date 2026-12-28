# Directus for Corsair

Work with the data and content in your Directus: find, count and change items, prepare versions, bring back saved states, manage files, collections, fields and users, and start automations.

## Connect

In Directus, open User Directory, open the user Corsair should act as, press the button in the field Token, copy the token and save the user. The server address is the one you open Directus at, such as https://cms.example.org. The token can do what its user can: give it a role of its own with only the rights it needs. App access lets Corsair see how collections are built, and without it items are only saved with the Live operations, not as drafts. Only an administrator can change collections. To make somebody an administrator, or to give one a new password, the request has to say so with administrator: true. To see other users it needs the right to read them, which an administrator has. Corsair has to reach the server over HTTPS, and Corsair Cloud reaches it from the internet. Directus Cloud works too.

Install `@corsair-dev/directus` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { directus } from '@corsair-dev/directus';

const corsair = createCorsair({
  plugins: [
    directus({
      baseUrl: process.env.DIRECTUS_BASE_URL,
      key: process.env.DIRECTUS_API_KEY,
    }),
  ],
});

const result = await corsair.directus.api.items.list({"collection": "articles", "where": {"status": {"_eq": "published"}}, "fields": ["id", "title"]});
```

## Good to know

Made for Directus 11.2 and later. 12.7 or later is safest: older ones have known holes, and before 11.17 totals and searches could tell hidden values, which is refused here. Call collections.get first: it shows the fields, the links and whether visitors may read the collection. In a collection with a status field, items.create and items.update only save drafts, and where Directus knows no value of it for drafts they are refused. A token without app access may not see how a collection is built, so items.create and items.update are refused for it, and items.createLive and items.updateLive do the work. Where visitors may read the collection, its rules for visitors have to leave drafts out as well, and the token has to see those rules: an administrator does, and another user needs full read access to directus_access, directus_policies and directus_permissions. Without it, items.create and items.update are refused there. The rules are looked at just before the save, so somebody who publishes the same item in that moment is not noticed. Rules for visitors that only hold for certain IP addresses are not noticed either. A tag or another link of a draft is a record of its own, which visitors see where they may read that table. items.createLive and items.updateLive change what is on the site. A site that reads Directus with a token of its own can show drafts in every collection, which Directus cannot tell, so it has to leave them out itself, for example with a filter for published. Directus gives the same answer for a record that does not exist and for one the token may not see. Hidden values such as passwords come back as stars, and stars are not saved. In versions and saved states, fields that are gone or that the token may not see are stars as well. Automations you set up in Directus run on changes made here too, and can send emails; flows.list shows what sets them off. A role with full rights is only given with administrator: true, and an administrator only gets a new password or email with it. Directus's own MCP server keeps deletes off until an administrator allows them. Here each one is marked as destructive, and permissions: { mode: 'cautious' } makes it ask for approval. Directus sends no signed webhooks, so there are no triggers. Its plan or licence can limit users, collections and rules.

[Directus API reference](https://directus.io/docs/api)
