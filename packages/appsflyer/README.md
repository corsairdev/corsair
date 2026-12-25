# AppsFlyer for Corsair

Measure mobile app marketing with AppsFlyer: install, event, revenue and fraud reports, OneLink links, audiences, partner integrations and server events.

## Connect

In AppsFlyer, an admin opens the account menu at the top right, then Security center > AppsFlyer API tokens, and copies the API token V2.0. Tokens made before March 10, 2026 no longer work, so make a new one if yours is older.

Install `@corsair-dev/appsflyer` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { appsflyer } from '@corsair-dev/appsflyer';

const corsair = createCorsair({
  plugins: [
    appsflyer({
      key: process.env.APPSFLYER_API_KEY,
      onelinkKey: process.env.APPSFLYER_ONELINK_KEY,
      devKey: process.env.APPSFLYER_DEV_KEY,
      s2sKey: process.env.APPSFLYER_S2S_KEY,
    }),
  ],
});

const result = await corsair.appsflyer.api.reports.partnersDaily({"app_id": "com.example.app", "from": "2026-12-01", "to": "2026-12-07"});
```

## Good to know

The API token covers reports, apps, audiences, users and settings. Three other keys are optional: the OneLink API key for links, the dev key for events.getInstallData and for events of TV, console and computer apps, and the S2S key for events.sendInApp. Raw data reports are CSV files of up to 200,000 rows, or a million on request, and hold personal device data. AppsFlyer limits how many reports an app can pull each day. Write moments as 2026-12-01 21:45.

[AppsFlyer API reference](https://dev.appsflyer.com/hc/reference/overview)
