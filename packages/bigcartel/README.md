# @corsair-dev/bigcartel

Find orders, update products and discounts, and manage shipments and shop pages on Big Cartel.

## Install

```bash
pnpm add @corsair-dev/bigcartel
```

## Connect your shop

[Create an OAuth app](https://app.bigcartel.com/oauth_clients/new) and register your redirect URL. Configure your app ID and secret, then authorize the shop. The OAuth response supplies the account ID stored as `shop_id`. Use the shop ID even if the email or domain changes. Set `userAgent` to your application name, version and contact, for example `Store Tools/1.0 (https://example.org/help)`. Big Cartel does not document refresh tokens. Reauthorize a disconnected shop.

Start with `account.get` to check plan limits. Use `orders.list` with `filter: { shipping_status: 'unshipped' }` and follow the limit and offset in `links.next`. Pass the line item IDs from `orders.get` to `shipments.create`. Set `notify_customer` deliberately. Check marketing consent separately before adding buyers to mailing lists.

Read the existing list before reordering products, artists or categories. Pass all IDs with `replaceAll: true`. Replacing app script variables also removes every omitted variable. These values are public in the shop. Keep credentials out of them.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.current` | `bigcartel.api.account.current` | `read` | Find the current shop ID from the connected account. |
| `account.get` | `bigcartel.api.account.get` | `read` | Read the shop profile, plan and inventory settings. |
| `artists.create` | `bigcartel.api.artists.create` | `write` | Create an artist by name. |
| `artists.delete` | `bigcartel.api.artists.delete` | `destructive` | Delete an artist from the shop. |
| `artists.get` | `bigcartel.api.artists.get` | `read` | Get one artist by ID. |
| `artists.list` | `bigcartel.api.artists.list` | `read` | List all artists for the shop. |
| `artists.reorder` | `bigcartel.api.artists.reorder` | `destructive` | Replace the complete ordering of artists. Include every ID in the intended order. |
| `artists.update` | `bigcartel.api.artists.update` | `write` | Rename an artist. |
| `carts.getAbandoned` | `bigcartel.api.carts.getAbandoned` | `read` | Read one abandoned cart and its line items. |
| `carts.listAbandoned` | `bigcartel.api.carts.listAbandoned` | `read` | Find abandoned carts within the last seven days. |
| `categories.create` | `bigcartel.api.categories.create` | `write` | Create a category by name. |
| `categories.delete` | `bigcartel.api.categories.delete` | `destructive` | Delete a category from the shop. |
| `categories.get` | `bigcartel.api.categories.get` | `read` | Get one category by ID. |
| `categories.list` | `bigcartel.api.categories.list` | `read` | List all categories for the shop. |
| `categories.reorder` | `bigcartel.api.categories.reorder` | `destructive` | Replace the complete ordering of categories. Include every ID in the intended order. |
| `categories.update` | `bigcartel.api.categories.update` | `write` | Rename a category. |
| `countries.list` | `bigcartel.api.countries.list` | `read` | List country codes alphabetically for shipping addresses. |
| `discounts.create` | `bigcartel.api.discounts.create` | `destructive` | Create a promotion that may automatically change checkout prices. |
| `discounts.delete` | `bigcartel.api.discounts.delete` | `destructive` | Delete a discount from the shop. |
| `discounts.get` | `bigcartel.api.discounts.get` | `read` | Get one discount by ID. |
| `discounts.list` | `bigcartel.api.discounts.list` | `read` | List shop discounts by active or expired status. |
| `discounts.update` | `bigcartel.api.discounts.update` | `destructive` | Change a promotion and its product or category eligibility. |
| `orders.get` | `bigcartel.api.orders.get` | `read` | Get one order by ID. |
| `orders.list` | `bigcartel.api.orders.list` | `read` | Search orders by buyer or order ID, shipment status and time range. |
| `orders.update` | `bigcartel.api.orders.update` | `destructive` | Change buyer or delivery details, buyer-visible notes or shipping status. Unshipped line items may prevent marking the order shipped. |
| `pages.create` | `bigcartel.api.pages.create` | `write` | Create a draft custom page. The seller publishes the shop from the designer. |
| `pages.get` | `bigcartel.api.pages.get` | `read` | Get one page by ID. |
| `pages.list` | `bigcartel.api.pages.list` | `read` | List theme and custom pages. Get a page to see content and publication state. |
| `pages.update` | `bigcartel.api.pages.update` | `destructive` | Update a custom page. Renaming it changes the storefront path. Omit content to retain it. |
| `products.editText` | `bigcartel.api.products.editText` | `write` | Edit the product name or description without changing access, sale status or availability. |
| `products.get` | `bigcartel.api.products.get` | `read` | Get one product by ID. |
| `products.list` | `bigcartel.api.products.list` | `read` | Search products by name, availability, category, artist or inventory quantity. |
| `products.reorder` | `bigcartel.api.products.reorder` | `destructive` | Replace the complete ordering of products. Include every ID in the intended order. |
| `products.update` | `bigcartel.api.products.update` | `destructive` | Update storefront visibility, sale status, access password, URL or product details. |
| `scripts.getConfig` | `bigcartel.api.scripts.getConfig` | `read` | Read public app script variables, including their usage in the storefront. |
| `scripts.replaceConfig` | `bigcartel.api.scripts.replaceConfig` | `destructive` | Replace all live script variables for this shop. Omitted variables are deleted. Read getConfig first. |
| `shipments.create` | `bigcartel.api.shipments.create` | `destructive` | Create a shipment with line quantities. Choose whether to email the customer. |
| `shipments.delete` | `bigcartel.api.shipments.delete` | `destructive` | Remove a shipment from an order. |
| `shipments.get` | `bigcartel.api.shipments.get` | `read` | Read one shipment with tracking details and line items. |
| `shipments.list` | `bigcartel.api.shipments.list` | `read` | List shipments and their items for one order. |
| `shipments.update` | `bigcartel.api.shipments.update` | `destructive` | Replace shipment items and update tracking details. Include all items to retain and choose whether to notify the customer. |

## Auth

Use your own Big Cartel OAuth application and register its redirect URL.

## Webhooks

Set one HTTPS URL in your app settings for all shops. The plugin checks the raw body against `X-Webhook-Signature` with your client secret and routes by shop ID. Account notifications are enabled by default. Request cart, product, order and shipment events during review. Some require paid plans. Disconnect on `account.deauthorized` and discard the token. See the [Big Cartel guide](https://developers.bigcartel.com/api/v1#webhooks).

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bigcartel

## License

Apache-2.0
