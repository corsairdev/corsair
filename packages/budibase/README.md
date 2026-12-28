# Budibase for Corsair

Work with the apps in your Budibase: find, add and change rows, run saved queries, build tables and views, publish workspaces, and manage users.

## Connect

Use the API key of a Budibase user: open the menu with your picture in Budibase and choose View API key. The key has the rights of that user, so a user of its own with only the rights the agent needs is best. The server address is the one you open Budibase at, such as https://budibase.example.org. It has to be reachable over HTTPS from the internet.

Install `@corsair-dev/budibase` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { budibase } from '@corsair-dev/budibase';

const corsair = createCorsair({
  plugins: [
    budibase({
      baseUrl: process.env.BUDIBASE_BASE_URL,
      key: process.env.BUDIBASE_API_KEY,
    }),
  ],
});

const result = await corsair.budibase.api.rows.search({"workspace_id": "app_44da2db79516495483bab8e48f0ff536", "table_id": "ta_17125e42c0474b45b9ef5cf2b4d7df05", "filters": [{"column": "city", "operator": "equal", "value": "Lyon"}]});
```

## Good to know

Tested with Budibase 4.6.0, self-hosted without a licence. It needs version 3.20 or newer. The server takes 10 requests a second. A workspace id that starts with app_dev_ is the one people build in, the same id without dev_ is the live one with the live data. Tables and views are changed in development and go live with workspaces.publish. Tables of connected databases can be read and their rows changed, but the tables themselves are not changed here. In rows and query results, the values of columns called password, token or the like come back as [hidden], everything else as it is.

[Budibase API reference](https://docs.budibase.com/reference)
