# Adapty for Corsair

Run in-app subscriptions with Adapty: customer profiles, access levels, purchases, paywalls, virtual currency, revenue analytics and emails to subscribers.

## Connect

In Adapty, open App settings > General, find the API keys card and copy a key from Secret keys. It starts with secret_live_. Each app has its own keys.

Install `@corsair-dev/adapty` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { adapty } from '@corsair-dev/adapty';

const corsair = createCorsair({
  plugins: [
    adapty({
      key: process.env.ADAPTY_API_KEY,
      mailKey: process.env.ADAPTY_MAIL_KEY,
      publicKey: process.env.ADAPTY_PUBLIC_KEY,
      region: process.env.ADAPTY_REGION,
    }),
  ],
});

const result = await corsair.adapty.api.profiles.get({"customer_user_id": "user-123"});
```

## Good to know

One connection covers one app. The secret key is enough for profiles, purchases, paywalls and analytics. Two other keys are optional: the Adapty Mail secret key for the mail operations, and the public SDK key for the web operations. If you log in to Adapty at app.adapty.io/eu-login, set the region to eu. Adapty documents no EU address for analytics and Adapty Mail, so those operations do not work there. Name a user by customer_user_id, your own ID, or by profile_id, the ID Adapty gave. Purchases are recorded, never charged. refundSaver.update decides what Adapty asks the stores to do with refund requests. Access levels, transactions and virtual currency change what a real user can use.

[Adapty API reference](https://adapty.io/docs/api-adapty)
