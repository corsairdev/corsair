# Manus for Corsair

Give tasks to the Manus AI agent, follow its work, answer its questions, and manage its files, projects and websites.

## Connect

In Manus, open Settings > Developers and click Create API Key. Copy the key right away, as Manus shows it once.

Install `@corsair-dev/manus` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { manus } from '@corsair-dev/manus';

const corsair = createCorsair({
  plugins: [
    manus({
      key: process.env.MANUS_API_KEY,
    }),
  ],
});

const result = await corsair.manus.api.tasks.listMessages({"task_id": "aB3dE5fG7hJ9kL1mN3pQ5r", "order": "desc", "limit": 20});
```

## Good to know

tasks.create starts the agent and answers at once with a task_id. Read tasks.get until its status is stopped, then read the result with tasks.listMessages. When the status is waiting, the newest status_update says why: answer a question with tasks.sendMessage, and approve an action with tasks.confirmAction. If has_running_background_jobs is true, a stopped task can still add results. Tasks spend Manus credits, which usage.getCredits shows. Uploaded files are removed after 48 hours. Manus allows 10 new tasks and 10 messages a minute for each user, over all keys. To receive events on your own server, call webhooks.getPublicKey, save the key as webhookPublicKey, and set webhookUrl to the exact address you give webhooks.create, because Manus signs that address too. Manus tests a new address first and wants status 200. That request is no event, so let your route answer 200 to a request the plugin does not know while you create the webhook. Events carry IDs and the reason a task stopped: read the rest with tasks.get and tasks.listMessages. The event_id of a stopped task is the same each time that task stops, so do not use it alone to skip repeats. Team accounts can also sign in with their own Manus Open App: add the callback URL to the app and give it the scopes you need. Tokens of a standard Open App cannot call agents, devices, usage, webhooks or skills.upload.

[Manus API reference](https://open.manus.ai/docs/v2/introduction)
