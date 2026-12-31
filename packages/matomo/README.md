# Matomo for Corsair

Read website analytics in Matomo: visits, pages, sources, goals, events and live visitors, and manage websites, goals, segments, scheduled reports, alerts, users and the Tag Manager.

## Connect

In Matomo, open Administration (the gear), then Personal > Security, and choose Create new token under Auth tokens. Copy it, because Matomo shows it only once. The server address is the one you open Matomo at, such as https://example.matomo.cloud.

Install `@corsair-dev/matomo` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { matomo } from '@corsair-dev/matomo';

const corsair = createCorsair({
  plugins: [
    matomo({
      baseUrl: process.env.MATOMO_BASE_URL,
      key: process.env.MATOMO_API_KEY,
    }),
  ],
});

const result = await corsair.matomo.api.actions.listPageUrls({"idSite": 1, "period": "day", "date": "yesterday", "filter_limit": 10});
```

## Good to know

Made for Matomo 5 and 6, in the cloud or on your own server. The token acts as the user who made it: reading reports needs view access to a website, changes need write or admin access, and some need a super user. sites.listVisible has the ids of the websites. Reports take a period and a date: day with yesterday, month with 2026-12-01, range with 2026-12-01,2026-12-14, or day with last30 for one result per day. Where an operation takes filter_limit, it returns 100 rows when that is left out: read on with filter_offset where there is one, or give -1 for all of them. The other lists come whole, unless their text names a limit. A row with idsubdatatable has more rows below it. Matomo keeps only the largest rows of a report, 500 or 1,000 for most, and adds up the rest in a row called Others. A report is a list under items, one set of numbers such as in actions.getSummary, or an object with one entry for each date or website. Matomo saves texts with characters such as & written as &amp;, and returns them like that. Bandwidth and custom alerts need the plugin of that name. In the Tag Manager, changes go into the draft of a container, and visitors get them only after containerVersions.create and containerVersions.publish.

[Matomo API reference](https://developer.matomo.org/api-reference/reporting-api)
