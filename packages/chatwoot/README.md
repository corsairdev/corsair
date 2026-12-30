# Chatwoot for Corsair

Find contacts, assign conversations, reply to customers and manage your Chatwoot inboxes.

## Connect

Use Chatwoot Cloud (https://app.chatwoot.com) or your own Chatwoot 4.19+ address. Copy the access token from Profile Settings. Use profile.get to find your account IDs.

Install `@corsair-dev/chatwoot` and `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { chatwoot } from '@corsair-dev/chatwoot';

const app = createCorsair({ plugins: [chatwoot({
  key: process.env.CHATWOOT_API_KEY,
  baseUrl: process.env.CHATWOOT_BASE_URL,
})] });
const result = await app.chatwoot.api.profile.get({});
```

Use page to move through contacts and conversations. Get conversation IDs from conversations.list. Call messages.send with a conversation ID and body.content to send a reply. Use messages.addPrivateNote for an internal note. Chatwoot 4.19 and 4.20 subscriptions omit article events. Label assignments replace the existing list. Account administrators can connect signed webhooks. With multiple accounts, add the URL in Settings → Integrations → Webhooks and store the signing secret as webhook_signature. Deduplicate by the delivery ID.

[API reference](https://developers.chatwoot.com/api-reference/introduction)
