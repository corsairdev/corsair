# OpenObserve for Corsair

Search logs with SQL, query metrics with PromQL and look at traces in your OpenObserve, and manage its streams, alerts, dashboards, reports, pipelines, functions and members.

## Connect

Use the email and password you sign in to OpenObserve with, or a service account: IAM > Service Accounts gives an email and a token, and the token goes in as the password. A user of its own with only the rights the agent needs is best. The organization is its identifier, shown as org_identifier in the address bar, such as default. The server address is the one you open OpenObserve at, such as https://openobserve.example.org; for OpenObserve Cloud it is https://api.openobserve.ai. Corsair has to reach it over HTTPS from the internet.

Install `@corsair-dev/openobserve` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { openobserve } from '@corsair-dev/openobserve';

const corsair = createCorsair({
  plugins: [
    openobserve({
      baseUrl: process.env.OPENOBSERVE_BASE_URL,
      organization: process.env.OPENOBSERVE_ORGANIZATION,
      email: process.env.OPENOBSERVE_EMAIL,
      key: process.env.OPENOBSERVE_API_KEY,
    }),
  ],
});

const result = await corsair.openobserve.api.search.run({"sql": "SELECT service, count(*) AS errors FROM shop WHERE level = 'error' GROUP BY service ORDER BY errors DESC", "start_time": "2026-12-24T08:00:00Z", "end_time": "2026-12-24T09:00:00Z"});
```

## Good to know

Tested with OpenObserve 1.3.0, open source edition. One connection works in one organization. Start and end times are given as dates with a timezone; times in replies are microseconds since 1970 in UTC, and nanoseconds in traces. A stream holds logs, metrics or traces; when type is left out, it is logs. Secrets come back as [hidden]: what an alert destination sends along, the path of a webhook address, and values that are named like a password, token or key, in log records too. A value under another name, or one that a query renames, cannot be recognised.

[OpenObserve API reference](https://openobserve.ai/docs/api/)
