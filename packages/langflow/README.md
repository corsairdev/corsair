# Langflow for Corsair

Work with your own Langflow server: run flows, look into what they did, change their settings, put them on a schedule, test them against datasets, and manage files, chats, projects and people.

## Connect

In Langflow, open Settings > Langflow API Keys and make a key. The server address is the one you open Langflow at, such as https://langflow.example.org. Corsair has to reach it over HTTPS from the internet.

Install `@corsair-dev/langflow` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { langflow } from '@corsair-dev/langflow';

const corsair = createCorsair({
  plugins: [
    langflow({
      baseUrl: process.env.LANGFLOW_BASE_URL,
      key: process.env.LANGFLOW_API_KEY,
    }),
  ],
});

const result = await corsair.langflow.api.flows.list({"page": 1, "size": 50});
```

## Good to know

Made for Langflow 1.14 and later. The key acts as the person who made it. A flow runs with everything it contains: it can call models that cost money, send messages and run code on the server, so every operation that starts one is marked as such. Keys and passwords inside flows are never shown: flows.get and flows.export leave them out, and they cannot be set here. Use global variables in Langflow for them. A chat goes by its session: without a session_id, all runs of a flow share one and its memory.

[Langflow API reference](https://docs.langflow.org/api-reference-api-examples)
