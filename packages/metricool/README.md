# Metricool for Corsair

Plan social posts and read analytics, ads, inbox and competitor data from Metricool.

## Connect

In Metricool, open Account Settings > API and copy the access token (Advanced and Custom plans). Your user ID is the number after userId= in the address bar of any Metricool page. You can also paste that whole address.

Install `@corsair-dev/metricool` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { metricool } from '@corsair-dev/metricool';

const corsair = createCorsair({
  plugins: [
    metricool({
      key: process.env.METRICOOL_API_KEY,
      userId: process.env.METRICOOL_USER_ID,
    }),
  ],
});

const result = await corsair.metricool.api.analytics.getTimeline({"blogId": 123456, "network": "instagram", "metric": "followers", "subject": "account", "from": "2026-11-01T00:00:00+01:00", "to": "2026-11-30T23:59:59+01:00"});
```

## Good to know

Start with brands.list: every other call needs the id of a brand as blogId. Dates with a time carry their own time zone, such as {"dateTime": "2027-01-15T10:00:00", "timezone": "Europe/Madrid"}. posts.createDraft saves without publishing; posts.schedule publishes at the given time when autoPublish is true. Media are public links; media.normalizeUrl copies one to Metricool first. Lists of posts for Facebook, LinkedIn, X, Threads, TikTok and Bluesky come back as CSV or JSON text. The API plan covers 500 calls a month for each brand, and account.getApiUsage shows how many are left. Creating a new token ends the old one. Metricool has no webhooks.

[Metricool API reference](https://app.metricool.com/resources/apidocs/index.html)
