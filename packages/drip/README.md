# Drip for Corsair

Manage Drip subscribers, draft broadcasts, run workflows and report ecommerce activity.

## Install

```sh
pnpm add corsair @corsair-dev/drip
```

## Connect

Public integrations must use OAuth. [Register your application](https://www.getdrip.com/user/applications), set a matching callback URL, then activate it. Drip grants the public scope and issues a non-expiring token. Sign in again after revocation. For private use only, choose api_key with your [personal API token](https://www.getdrip.com/user/edit).

Start with accounts.list and pass the chosen account_id to account operations. Paginated responses include meta.page and meta.total_pages. Use metrics.listClickers with next_cursor for the next page. Read the audience before replacing it. A filter of [[]] selects everyone. Scheduling can send immediately. Subscriber changes, tags and shopper events can trigger email or automation.

Prefer shopper operations for new cart, order and product integrations. Batch imports take up to 1,000 records and may finish asynchronously. A refund record tracks a refund that already happened. It does not return money to a customer.

Upload one PNG, JPEG or GIF up to 10 MiB with images.upload and poll images.get until ready or failed. Import a public HTTPS image with images.importUrl. Callback management returns the destination origin only, since the path and query can contain credentials. Drip documents no signature for event delivery.

## Find an account

After authorizing the account, use the same Corsair database and encryption key that store its grant.

```ts
import { createCorsair } from 'corsair/core';
import { drip } from '@corsair-dev/drip';

const client = createCorsair({
  database,
  kek,
  plugins: [drip({ authType: 'oauth_2' })],
});
const { accounts } = await client.drip.api.accounts.list({});
const account = accounts[0];
if (account?.id) {
  const page = await client.drip.api.subscribers.list({ account_id: String(account.id), page: 1 });
  console.log(page.subscribers.length);
}
```

See the [Drip API reference](https://developer.drip.com/) and [Corsair operation examples](https://docs.corsair.dev/plugins/drip).
