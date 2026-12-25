# Arize Phoenix for Corsair

Work with your own Phoenix server: read the traces, spans and chats of your AI apps, annotate them, keep prompts with versions and tags, build datasets, record experiments, and set up evaluators.

## Connect

In Phoenix, open Settings > API Keys and make a user key. A system key works too, but not for deleting projects and managing people, which need the key of an administrator. The server address is the one you open Phoenix at, such as https://phoenix.example.org. Corsair has to reach it over HTTPS from the internet, and sign-in has to be turned on there (PHOENIX_ENABLE_AUTH). Phoenix Cloud at app.phoenix.arize.com has closed, so its addresses are refused.

Install `@corsair-dev/arizephoenix` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { arizephoenix } from '@corsair-dev/arizephoenix';

const corsair = createCorsair({
  plugins: [
    arizephoenix({
      baseUrl: process.env.ARIZEPHOENIX_BASE_URL,
      key: process.env.ARIZEPHOENIX_API_KEY,
    }),
  ],
});

const result = await corsair.arizephoenix.api.traces.list({"project": "support-bot", "limit": 20});
```

## Good to know

Made for your own server with Phoenix 23.3 or later. Phoenix Cloud has closed. Traces hold what people said to your app and what it answered, so treat replies as private. Phoenix gives ids such as UHJvamVjdDoy, which are only valid on your server. A tag like production can decide which version of a prompt your app uses, so setting one changes what the app does. Phoenix also ties each evaluator to its prompt with a tag of its own, which the tag operations leave alone unless change_evaluator is true. An evaluator on a project makes model calls for new traces, which cost money.

[Arize Phoenix API reference](https://arize.com/docs/phoenix/sdk-api-reference/rest-api/overview)
