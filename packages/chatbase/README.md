# Chatbase for Corsair

Run Chatbase AI support agents: chat with them, teach them, read conversations and leads, and handle Help Desk tickets.

## Connect

In Chatbase, open **Workspace settings > API keys** and choose **Create API Key**. The API needs a paid plan.

Install `@corsair-dev/chatbase` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { chatbase } from '@corsair-dev/chatbase';

const app = createCorsair({
  plugins: [chatbase({ key: process.env.CHATBASE_API_KEY })],
});
const { data } = await app.chatbase.api.agents.list({ limit: 20 });
```

In Chatbase, open **Workspace settings > API keys**, choose **Create API Key** and copy it. The API needs a paid plan. A key can be limited to some permissions, and then the other operations are refused.

Almost every operation takes an `agentId`. `agents.list` shows yours.

`agents.chat` talks to an agent. Pass `conversationId` from the reply to go on. Each answer uses message credits, and the agent can run its actions, so it is destructive.

Texts, links and files you add teach the live agent within seconds. That is why adding one is destructive, as changes to the agent, its look, actions and procedures are. So are replies to customers, WhatsApp templates, mission events, deletes, and changes to a ticket's status or a contact's identity. Notes and other contact and ticket details are plain writes.

`conversations.list` and `conversations.get` only know conversations made through the API. Use `conversations.search` and `conversations.export` for the website, WhatsApp, Slack and the rest.

Events come from webhooks you add in Chatbase: under **Destinations** in a Collect Leads or Collect Data action, in **Settings > Webhooks** for custom forms, and in **Phone > Connections** for call summaries. Paste the Corsair webhook address there and store the webhook's secret as `webhook_signature`. With several webhooks, store all their secrets there, separated by spaces.

In your own code, no call needs approval by default. With `permissions: { mode: 'cautious' }` on the plugin, a destructive call throws `PermissionRequiredError` until someone approves it. The mode `strict` does that for every write and refuses destructive calls. To make a call wait for the answer instead, set `mode: 'synchronous'` in the `permissions` of `createCorsair`. Approvals are kept in its `database`. Without one, a call that needs approval is refused.

[API reference](https://www.chatbase.com/docs/api-reference/v2/overview)
