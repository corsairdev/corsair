# Fathom Analytics for Corsair

Website analytics with Fathom Analytics: read the traffic and event reports of your websites, and manage sites, milestones and event currencies.

## Connect

In Fathom, open Settings, then API, and create an API token. Give it only the permissions you need: read is enough for all reports.

Install `@corsair-dev/fathomanalytics` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { fathomanalytics } from '@corsair-dev/fathomanalytics';

const corsair = createCorsair({
  plugins: [
    fathomanalytics({
      key: process.env.FATHOMANALYTICS_API_KEY,
    }),
  ],
});

const result = await corsair.fathomanalytics.api.reports.traffic({"site_id": "CDBUGS", "aggregates": ["visits", "pageviews"], "field_grouping": ["pathname"], "date_from": "2026-11-01 00:00:00", "sort_by": "pageviews:desc", "limit": 20});
```

## Good to know

This plugin is independent and not affiliated with Fathom Analytics, and it is not for the Fathom app for meeting notes. Each call counts towards the monthly pageviews of your Fathom plan, and going over the plan can lock the account. Fathom allows 600 requests an hour and 5 at the same time on the included API plan. Times in reports are in the timezone of the site. A report with field_grouping has 500 rows without a limit and at most 1000, with no further pages.

[Fathom Analytics API reference](https://usefathom.com/api/v1)
