# RevenueCat for Corsair

Look up a customer’s active entitlements, reconcile store purchases, manage products and paywalls, or review revenue trends through the [RevenueCat REST API v2](https://www.revenuecat.com/docs/api-v2).

Install with `pnpm add corsair @corsair-dev/revenuecat`. For your own server, create a secret v2 key in **Project settings → API keys**. Give it project read access and only the additional permissions you need. Keep it on the server.

```ts
import { createCorsair } from 'corsair/core';
import { revenuecat } from '@corsair-dev/revenuecat';

const client = createCorsair({
  plugins: [revenuecat({ key: process.env.REVENUECAT_API_KEY })],
});
const api = client.revenuecat.api;
const projects = await api.projects.list({ limit: 10 });
const project_id = projects.items[0]?.id;
if (project_id) {
  const offerings = await api.offerings.list({ project_id });
  // Pass starting_after from next_page to the same operation for the next page.
}
```

Use your own App User ID for customer calls. For store purchases, search with the store identifier first. A refund, cancellation or balance change affects the customer immediately. Check the outcome after a timeout. Reuse the same `Idempotency-Key` when retrying a balance change.

## Developer sign-in

For third-party access, use `revenuecat({ authType: 'oauth_2' })`. [Register a confidential client](https://www.revenuecat.com/docs/projects/oauth-setup) through RevenueCat Support with its exact callback URI, PKCE S256 and Basic client authentication. The full scope set includes discounts, invoices, subscription changes and purchase changes, which require pre-registration. The SDK stores rotated refresh tokens. The managed adapter requires a configured Hub provider. No hosted sign-in is offered by this package alone.

The operation descriptions list required permissions. Account billing needs a developer key or OAuth. Use an appropriately scoped key for IAM and project API key management. Read operations retain public SDK keys and omit secret key values and webhook credentials. Save new keys or redemption links when issuing them.

## Signed events

On the Pro plan, configure the destination under **Integrations → Webhooks** and enable **HMAC webhook signing**. Save the signing secret as `webhook_secret` on the account, or pass `webhookSecret` in the default configuration. Creating a destination through `webhooks.create` still requires that dashboard step. Forward the original JSON bytes with the signature header. Corsair checks the timestamp within five minutes. Deduplicate retries by event ID. Use the customer ID to read the latest state.

See the [operation reference](https://docs.corsair.dev/plugins/revenuecat/overview) and [signature guide](https://www.revenuecat.com/docs/integrations/webhooks).
