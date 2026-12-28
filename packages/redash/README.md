# Redash for Corsair

Work with your Redash: find and run queries, read their results, run SQL on your data sources, build charts and dashboards, set schedules and alerts, and manage users, groups and access.

## Connect

You need the address you open Redash at, such as https://redash.example.org, and your API key. In Redash, open your profile from the menu at the bottom left and copy the API Key. The key can do what you can: with the key of an administrator Corsair can also manage users, groups and data sources. Only a database user that can only read, set in the data source, keeps queries from changing data. A user of its own for Corsair in a group with view only access cannot write queries, but can run saved ones. The API key of a single query or of a shared dashboard does not work. Corsair has to reach the server over HTTPS, and Corsair Cloud reaches it from the internet.

Install `@corsair-dev/redash` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { redash } from '@corsair-dev/redash';

const corsair = createCorsair({
  plugins: [
    redash({
      baseUrl: process.env.REDASH_BASE_URL,
      key: process.env.REDASH_API_KEY,
    }),
  ],
});

const result = await corsair.redash.api.queries.getResult({"queryId": 12, "limit": 50});
```

## Good to know

Made for Redash 10 and later on your own server. 26.9 or later is safest: older ones have known holes, such as public links that give away the keys of queries, and view only users who can run a text of their own. Redash does not check what a text does: queries.run and sql.run do everything the database user behind the data source may do, so both are marked destructive. queries.run takes the text of the query as well and sends it along, so whoever approves the call sees what will run, and a text that somebody saves at the same moment does not run. In three cases Redash takes the saved text instead, and the answer says when it was another one: for a user who may only view the data source, for a parameter of type text-pattern, and for a dropdown whose choices cannot be read. Several values joined by other signs than commas and plain quotes are refused, because the call would not show those signs. queries.setSchedule compares the text too, but only when it is called: each later run does what is saved by then. Whether a call asks first is up to the permissions set for Corsair, such as mode cautious. queries.getResult reads the last result without a run. A run that takes long comes back with status running and a jobId; look with jobs.get and do not start it again. A statement that gives no rows, such as an INSERT, is reported as done here, while Redash itself calls it an error. New queries and dashboards are drafts until published is set. The keys of queries, users and shared dashboards, invitation links and the secrets of data sources and destinations never come back. Redash does not sign the calls of its alerts, so there are no triggers.

[Redash API reference](https://redash.io/help/user-guide/integrations-and-api/api)
