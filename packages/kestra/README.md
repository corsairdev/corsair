# Kestra for Corsair

Start and follow flows in your Kestra, read their logs, outputs and metrics, decide approvals, and manage flows, triggers, backfills, namespace files and key-value pairs.

## Connect

In the open source edition, use the email and password you sign in to Kestra with. In the Enterprise Edition and in Kestra Cloud, leave the user name empty and use an API token: make one for a service account under Administration > IAM > Service Accounts, with only the rights the agent needs. The tenant is main in the open source edition, and else the id that stands after /ui/ in the address bar. The server address is the one you open Kestra at, such as https://kestra.example.org. It has to be reachable over HTTPS from the internet.

Install `@corsair-dev/kestra` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { kestra } from '@corsair-dev/kestra';

const corsair = createCorsair({
  plugins: [
    kestra({
      baseUrl: process.env.KESTRA_BASE_URL,
      tenant: process.env.KESTRA_TENANT,
      username: process.env.KESTRA_USERNAME,
      key: process.env.KESTRA_API_KEY,
    }),
  ],
});

const result = await corsair.kestra.api.executions.search({"namespace": "shop.orders", "states": ["FAILED"], "started_after": "2026-12-24T08:00:00Z"});
```

## Good to know

Tested with Kestra 2.1.2, open source edition. One connection works in one tenant. Most lists give 25 rows at a time unless size says more, and total counts them all. flows.searchSource gives 10 flows, and logs.listForExecution gives 200 lines without a total: ask for the next page until one comes back short. Values in inputs, outputs, variables and logs whose name says password, token, key, cookie or the like are shown as [hidden], as are logins in addresses, webhook addresses and inputs of type SECRET. A name that is just key counts in inputs and variables only; elsewhere it is mostly the name of a file or record and is shown. In the source of a flow they are shown as __hidden_1_1__, and flows.update puts the real value back when it stands on the same line of the same task or trigger and no address there has changed. A secret without such a name or form, as in the middle of a script, cannot be told from other text.

[Kestra API reference](https://kestra.io/docs/api-reference/open-source)
