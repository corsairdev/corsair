# Heroku for Corsair

Manage Heroku apps, dynos, releases, add-ons and pipelines and receive signed app events.

Copy your API key from Heroku Account settings. For shared applications, register an OAuth client in Account settings and request identity and write-protected for account identity and app operations. Connect reads your account. Lists return items and nextRange. Pass nextRange unchanged as range, for example "id ..; max=20". Register app webhooks with a separate signing secret per account and store it as webhook_signature. Heroku signs the raw body with HMAC-SHA256. Deduplicate deliveries by event ID. Use release.get for release status. Build and release output includes an incomplete flag when a stream times out. Recent runtime logs are unavailable for Fir apps. Config edits restart the app. Config values are never returned. Restarting dynos interrupts running work.

Install with `pnpm add corsair @corsair-dev/heroku zod`.

```ts
import { createCorsair } from 'corsair/core';
import { heroku } from '@corsair-dev/heroku';

const client = createCorsair({
  plugins: [heroku({ key: process.env.HEROKU_API_KEY })],
});
const result = await client.heroku.api.account.get({});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://devcenter.heroku.com/articles/platform-api-reference)
