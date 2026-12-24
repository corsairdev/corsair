# Drip for Corsair

Manage Drip subscribers, draft broadcasts, run workflows and report ecommerce activity.

## Install

```sh
pnpm add corsair @corsair-dev/drip
```

## Connect

Public integrations must use [OAuth](https://developer.drip.com/#oauth). Register a Drip application and configure the exact redirect URL. Request public and write. Corsair saves expiry and refresh tokens when issued. For private use, copy your [personal API token](https://www.getdrip.com/user/edit) from user settings.

Images require the Images beta. Broadcast HTML requires an unsubscribe link and postal address.

Start with accounts.list and pass the chosen account_id to account operations. Paginated responses include meta.page and meta.total_pages. Pass next_cursor from metrics.listClickers as cursor on the next request. Read the audience before replacing it. A filter of [[]] selects everyone. Scheduling can send immediately. Subscriber changes, tags and shopper events can trigger email or automation.

Prefer shopper operations for new cart, order and product integrations. Batch imports take up to 1,000 records and may finish asynchronously. A refund record tracks a refund that already happened. It does not return money to a customer.

Upload one PNG, JPEG or GIF up to 10 MiB with images.upload and poll images.get until ready or failed. Import a public HTTPS image with images.importUrl. Webhook destination URLs retain their paths and queries. Embedded passwords are masked. Drip documents no signature for event delivery.

## Find an account

```ts
import { createCorsair } from 'corsair/core';
import { drip } from '@corsair-dev/drip';

const client = createCorsair({
  plugins: [drip({ key: process.env.DRIP_API_KEY })],
});
const { accounts } = await client.drip.api.accounts.list({});
const account = accounts[0];
if (account?.id) {
  const page = await client.drip.api.subscribers.list({ account_id: String(account.id), page: 1 });
  console.log(page.subscribers.length);
}
```

See the [Drip API reference](https://developer.drip.com/) and [Corsair operation examples](https://docs.corsair.dev/plugins/drip/api).
