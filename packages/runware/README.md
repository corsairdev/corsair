# Runware for Corsair

Make pictures, videos, sound, text and 3D models with hundreds of AI models, and run your own GPU apps on Runware Serverless.

## Connect

In the Runware console, open API Keys and create a key. Copy it right away. To manage GPU apps too, tick the Serverless permission of the key.

Install `@corsair-dev/runware` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { runware } from '@corsair-dev/runware';

const corsair = createCorsair({
  plugins: [
    runware({
      key: process.env.RUNWARE_API_KEY,
    }),
  ],
});

const result = await corsair.runware.api.models.search({"search": "flux", "limit": 10});
```

## Good to know

Start with models.search, then ask models.getSchema what the model takes. The operations that make something with a model answer at once with a taskUUID, and tasks.getResult has the result, its address and its cost in US dollars. Ask again every few seconds while the status is processing. Results stay online for 7 days, for the ttl you set, or for 60 seconds on an account with Zero Data Retention, so save what you want to keep. Work for an app of your own starts with appTasks.start, which answers with an id, and appTasks.get has its result. When no answer comes, look the task up by its id before you send it again, or it can be paid twice. The groups for apps, environments, secrets, connectors and volumes belong to Runware Serverless. They need a key with the Serverless permission. GPU apps are paid from a credit of their own, apart from the balance for models. Runware checks what goes in and comes out only when options has safety: safety.checkContent adds a small charge, and safety.blockContent refuses flagged text, input images and input videos free of charge. Input audio, documents and YouTube links are not checked. model auto lets Runware choose the model, and routing.maxPrice in options sets the most it may cost. Operations that take an environment use production when none is named. A connector is shared, so changing it replaces the workers of every app that uses it, in all environments. Upload the code of an app with the command line of Runware, and make secrets in the console. Runware does not sign its webhooks, so this plugin has no triggers.

[Runware API reference](https://runware.ai/docs)
