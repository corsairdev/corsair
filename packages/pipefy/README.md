# Pipefy for Corsair

Run Pipefy processes: create, move and update cards, manage pipes, phases and database records, send emails from cards, and export reports.

## Connect

In Pipefy, a Super Admin opens Members and Permissions > Service Accounts and clicks Create Service Account. Open the new account and copy its Client ID and Client Secret. Then add the service account to the pipes and databases it should work on, as it sees only those.

Install `@corsair-dev/pipefy` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { pipefy } from '@corsair-dev/pipefy';

const corsair = createCorsair({
  plugins: [
    pipefy({
      key: process.env.PIPEFY_API_KEY,
      clientId: process.env.PIPEFY_CLIENT_ID,
    }),
  ],
});

const result = await corsair.pipefy.api.cards.list({"pipe_id": "301234567", "first": 20});
```

## Good to know

Start with organizations.list for ids, then pipes.search and pipes.get for phases, labels and field ids. Most calls take the numeric id; the ones named Uuid take the uuid that the same replies give. Operations that take `after` return `nodes` with `pageInfo`: pass its endCursor back as after while hasNextPage is true, with at most 50 items a page. cards.search counts pages instead: give pagination.page and pagination.perPage, and pass next_page as the next page until it is empty. When it answers with wait true, ask for the same page again first. The other lists come whole, in `items` or under their own name. Field values are set by field id, such as "customer_name". Creating, changing or moving a card runs the automations and webhooks of its pipe, and those may message people. A reply names the parts this account may not see in `unreadable`. Pipefy does not sign its webhooks, so this plugin does not receive them.

[Pipefy API reference](https://developers.pipefy.com/reference)
