# CloudTalk

Create an API Access Key ID and Access Key Secret in CloudTalk's dashboard.
Store them with `set_api_key` and `set_api_secret` for each tenant. Passing
`cloudtalk({ key, secret })` sets the default connection.

```ts
import { createCorsair } from 'corsair';
import { cloudtalk } from '@corsair-dev/cloudtalk';

const app = createCorsair({
  plugins: [cloudtalk({
    key: process.env.CLOUDTALK_API_KEY,
    secret: process.env.CLOUDTALK_API_SECRET,
  })],
});

const contacts = await app.cloudtalk.api.contacts.list({});
```

The API supports contact and call operations, messaging, dialer and AI voice
agents, call routing, and webhook subscriptions. Several operations depend on
your plan. For permitted outbound calls and messages, select an authorized line
and recipient. For nested call-flow branches, pass CloudTalk's documented step
objects and use the validation operation before publishing a draft.

Store the CloudTalk company ID as `webhook_company_id` and the endpoint signing
secret as `webhook_signing_secret`. A default self-hosted tenant can pass
`cloudtalk({ companyId, signingSecret })`. Subscribe to the required events
on that endpoint, then pass the original body and Svix headers into Corsair's
`processWebhook`. Use `event_id` to deduplicate deliveries. Hub delivery
requires verifier support.

- [API reference](https://developers.cloudtalk.io/)
- [Authentication](https://developers.cloudtalk.io/guides/authentication)
- [Webhook signatures](https://developers.cloudtalk.io/guides/webhooks/verify-signatures)

Use `sounds.download` to retrieve protected sound audio without disclosing its signed URL.
