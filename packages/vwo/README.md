# VWO for Corsair

Run website experiments with VWO: A/B tests and their results, goals, variations, feature flags, custom widgets, page insights and visitor lists.

## Connect

Sign in to VWO, open app.wingify.com/#/developers/tokens, make a token and copy it. A token does not expire until you revoke it.

Install `@corsair-dev/vwo` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { vwo } from '@corsair-dev/vwo';

const corsair = createCorsair({
  plugins: [
    vwo({
      key: process.env.VWO_API_KEY,
    }),
  ],
});

const result = await corsair.vwo.api.campaigns.get({"account_id": "current", "campaign_id": 7});
```

## Good to know

Changes to a running campaign, a feature flag, a global widget or the settings of the VWO code reach real visitors at once. A token belongs to one workspace: account_id is current for that one, or the ID of another workspace of the same account. VWO answers one request a second for each token. IDs of goals and variations count from 1 inside each campaign. Moments are seconds since 1970. VWO also calls itself Wingify.

[VWO API reference](https://developers.wingify.com/reference/introduction-1)
