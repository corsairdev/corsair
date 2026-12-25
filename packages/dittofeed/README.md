# Dittofeed for Corsair

Run customer messaging on your own Dittofeed server: users and events, segments, journeys, templates and broadcasts.

## Connect

In Dittofeed, open Settings, then Admin API Keys, and create a key. Copy it right away, as it is shown once. The id of the workspace is on the same page. Enter the address of your server, such as https://dittofeed.example.org. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/dittofeed` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { dittofeed } from '@corsair-dev/dittofeed';

const corsair = createCorsair({
  plugins: [
    dittofeed({
      baseUrl: process.env.DITTOFEED_BASE_URL,
      workspaceId: process.env.DITTOFEED_WORKSPACE_ID,
      key: process.env.DITTOFEED_API_KEY,
    }),
  ],
});

const result = await corsair.dittofeed.api.users.list({"segmentFilter": ["61e6e482-5c32-4e16-a850-dbef5b5a541d"], "limit": 20});
```

## Good to know

Works with your own Dittofeed server, tested with version 0.23. A key belongs to one workspace. The events operations send with a write key of the workspace, which the plugin finds by itself. Saving a name that exists would change that record in Dittofeed, so the create operations refuse it. Manual segments need a server that runs with USE_GLOBAL_COMPUTED_PROPERTIES=true, or Dittofeed 0.23 cannot finish changes to them. Segments and journeys follow new events within a minute or so. Keep keys for webhooks in the settings of Dittofeed and not in templates. Dittofeed has no webhooks about its own events, so this plugin has no triggers.

[Dittofeed API reference](https://docs.dittofeed.com/api-reference)
