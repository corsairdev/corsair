# Hasura for Corsair

Work with the databases behind your Hasura and with Hasura itself: find, count, add and change rows, run GraphQL and SQL, offer tables, link them, decide which role sees what, and set up event triggers and scheduled calls.

## Connect

You need the address you open Hasura at, such as https://my-app.hasura.app, and its admin secret. In Hasura Cloud, open the project, then Env vars, and copy HASURA_GRAPHQL_ADMIN_SECRET. On your own server it is the value of the same variable or of the start option --admin-secret. The admin secret can do everything in Hasura and in its databases, so Corsair can as well: role in the graphql operations shows what other people get. Corsair has to reach the server over HTTPS, and Corsair Cloud reaches it from the internet.

Install `@corsair-dev/hasura` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { hasura } from '@corsair-dev/hasura';

const corsair = createCorsair({
  plugins: [
    hasura({
      baseUrl: process.env.HASURA_BASE_URL,
      key: process.env.HASURA_API_KEY,
    }),
  ],
});

const result = await corsair.hasura.api.rows.list({"table": {"schema": "shop", "name": "article"}, "columns": ["id", "title"], "where": {"status": {"_eq": "draft"}}, "limit": 10});
```

## Good to know

Made for the Hasura GraphQL Engine 2, from 2.36 on, on your own server and in Hasura Cloud. 2.49.2 or later is safest, or 2.45.5 and later 2.45 releases: before, a role could find out rows it may not see through table computed fields. Hasura DDN, version 3, is another product and does not work here. The operations for tables, permissions and rows work with Postgres databases; for the other kinds, use graphql.query, graphql.mutate and sql.run. For reading, rows.list, rows.count and graphql.query are plain reads, while both SQL operations are marked destructive. Whether a call asks first is up to the permissions set for Corsair, such as mode cautious. Call tables.get first: it shows the columns, the links and what each role may do. A change to permissions, functions or remote services counts at once for everybody who uses the API. Rows added or changed here also set off the event triggers of Hasura. Header values and the paths of addresses are left out of every answer, because they can hold keys. Hasura does not sign the calls of event triggers, so there are no triggers in Corsair.

[Hasura API reference](https://hasura.io/docs/2.0/api-reference/overview/)
