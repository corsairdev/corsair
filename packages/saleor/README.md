# Saleor for Corsair

Run a Saleor store: products, prices and stock, orders, fulfillments and refunds, customers, checkouts, promotions, vouchers, gift cards, pages, taxes and translations.

## Connect

In the Saleor Dashboard, open Extensions, then Installed, then Add extension, and choose to add it manually (Apps, then Create app, in older versions). Give it a name and choose the permissions it may use, such as Manage orders. Save it and copy the token, which is shown only once. The server address is the one of your Saleor API, such as https://example.saleor.cloud.

Install `@corsair-dev/saleor` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { saleor } from '@corsair-dev/saleor';

const corsair = createCorsair({
  plugins: [
    saleor({
      baseUrl: process.env.SALEOR_BASE_URL,
      key: process.env.SALEOR_API_KEY,
    }),
  ],
});

const result = await corsair.saleor.api.orders.list({"first": 10});
```

## Good to know

Made for Saleor 3.21 to 3.24. The token acts as an app, within the permissions chosen for it. An error names the permission that is missing, and an operation that a newer Saleor added says so in its description. Ids are long texts such as T3JkZXI6MTIz: take them from a list or a search. Lists that take `first` return `nodes` with `pageInfo`: pass its endCursor back as `after` while hasNextPage is true, with at most 100 items a page and 20 when `first` is left out. Prices, stock and visibility are set per channel or warehouse, so a new product shows up in the store only after products.updateChannels and variants.updateChannels. Descriptions are JSON text of the EditorJS format. A reply names the parts this app may not see in `unreadable`. Saleor and the other apps of the shop can send email and run automations after any change. Secrets that are saved in Saleor, and all of a webhook address but its server, are shown as [set]. To receive events, create a webhook with a secretKey and save the same value as webhook_signature. Deliveries of a webhook without a secretKey are refused. Saleor signs no time and no delivery number, so a repeated delivery looks like a new one: act on an event only once. Saleor sends an app only the events its permissions cover.

[Saleor API reference](https://docs.saleor.io/api-reference)
