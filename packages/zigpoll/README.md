# Zigpoll

Use a Zigpoll dashboard API key with a Premium or higher account. Store it with
`set_api_key` for a tenant, or pass it as `zigpoll({ key })` for the default connection.

```ts
import { createCorsair } from 'corsair';
import { zigpoll } from '@corsair-dev/zigpoll';

const app = createCorsair({ plugins: [zigpoll({ key: process.env.ZIGPOLL_API_KEY })] });
const page = await app.zigpoll.api.responses.list({
  pollId: '6789abcdef012345',
  limit: 50,
  order: 'oldest',
});
```

Pass the last record's `_id` back as `startCursor` to get the next page. For
responses, participants, emails and insights, pass one account, survey or question ID.

Set up a signed webhook in Integrations → Webhooks. Keep the account-level Signing
Secret in `set_webhook_signing_secret` and the public account ID in
`set_webhook_account_id`. For one self-hosted default tenant, you can pass
`zigpoll({ accountId, signingSecret })`. Pass the original request body and
headers to Corsair's `processWebhook`; its verifier checks the signed account
ID and the millisecond timestamp. Deduplicate retries using the delivery ID.
Hub webhook handling needs a Zigpoll verifier.

Use an Owner, Admin or Billing Admin API key to manage subscriptions. Save the
Signing Secret from the dashboard when creating the first webhook. The plugin
omits the secret returned by the management API.

- [REST reference](https://apidocs.zigpoll.com/reference)
- [Webhook signing and delivery retries](https://docs.zigpoll.com/integrations/webhooks)
