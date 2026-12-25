# Mealie for Corsair

Keep the recipes, meal plan and shopping lists of your own Mealie server: find what to cook, import recipes from web pages, plan the week, turn recipes into a shopping list, and keep foods, units, tags and cookbooks tidy.

## Connect

In Mealie, open your profile, choose API Tokens (under Advanced features, which you may have to switch on in your user settings), and make a token for Corsair. The server address is the one you open Mealie at, such as https://mealie.example.org. Corsair has to reach your own server over HTTPS from the internet, with a certificate it can check.

Install `@corsair-dev/mealie` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { mealie } from '@corsair-dev/mealie';

const corsair = createCorsair({
  plugins: [
    mealie({
      baseUrl: process.env.MEALIE_BASE_URL,
      key: process.env.MEALIE_API_KEY,
    }),
  ],
});

const result = await corsair.mealie.api.mealPlans.list({"start_date": "2027-01-04", "end_date": "2027-01-10"});
```

## Good to know

Made for Mealie 3.33 and later. The token can do what its user can. Importing from an address makes the Mealie server open that address itself. Signing in, passwords, tokens, invitations, webhooks, notifications, calendar links, AI providers and server administration are left out, and so are the free extra fields other programs keep with recipes and foods.

[Mealie API reference](https://docs.mealie.io/)
