# @corsair-dev/squarespace

Manage a Squarespace store through 45 site-key operations and receive signed webhooks.

## Install

```bash
pnpm add @corsair-dev/squarespace
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `squarespace.api.addresses.create` | `write` | Create address book entry. Squarespace POST /v1/contacts/{contactId}/address-book. |
| `addresses.delete` | `squarespace.api.addresses.delete` | `destructive` | Delete address book entry. Squarespace DELETE /v1/contacts/{contactId}/address-book/{addressBookEntryId}. |
| `addresses.get` | `squarespace.api.addresses.get` | `read` | Get address book entry. Squarespace GET /v1/contacts/{contactId}/address-book/{addressBookEntryId}. |
| `addresses.list` | `squarespace.api.addresses.list` | `read` | Get address book. Squarespace GET /v1/contacts/{contactId}/address-book. |
| `addresses.update` | `squarespace.api.addresses.update` | `write` | Replace address book entry. Squarespace PUT /v1/contacts/{contactId}/address-book/{addressBookEntryId}. |
| `analytics.listTransactionSummaries` | `squarespace.api.analytics.listTransactionSummaries` | `read` | Retrieve transaction summaries grouped by contact. Squarespace POST /v1/analytics/transaction-summaries. |
| `contacts.create` | `squarespace.api.contacts.create` | `write` | Create contact. Squarespace POST /v1/contacts. |
| `contacts.delete` | `squarespace.api.contacts.delete` | `destructive` | Delete contact. Squarespace DELETE /v1/contacts/{contactId}. |
| `contacts.get` | `squarespace.api.contacts.get` | `read` | Get contact. Squarespace GET /v1/contacts/{contactId}. |
| `contacts.list` | `squarespace.api.contacts.list` | `read` | List contacts. Squarespace GET /v1/contacts. |
| `contacts.query` | `squarespace.api.contacts.query` | `read` | Query contacts. Squarespace POST /v1/contacts/query. |
| `contacts.update` | `squarespace.api.contacts.update` | `write` | Update contact. Squarespace PATCH /v1/contacts/{contactId}. |
| `discounts.create` | `squarespace.api.discounts.create` | `write` | Create discount. Squarespace POST /v1/commerce/discounts. |
| `discounts.delete` | `squarespace.api.discounts.delete` | `destructive` | Delete discount. Squarespace DELETE /v1/commerce/discounts/{discountId}. |
| `discounts.get` | `squarespace.api.discounts.get` | `read` | Get discount. Squarespace GET /v1/commerce/discounts/{discountId}. |
| `discounts.list` | `squarespace.api.discounts.list` | `read` | List discounts. Squarespace GET /v1/commerce/discounts. |
| `discounts.update` | `squarespace.api.discounts.update` | `write` | Update discount. Squarespace PUT /v1/commerce/discounts/{discountId}. |
| `fulfillmentOptions.list` | `squarespace.api.fulfillmentOptions.list` | `read` | Get fulfillment options. Squarespace GET /v1/fulfillments/fulfillment-options. |
| `inventory.adjust` | `squarespace.api.inventory.adjust` | `write` | Adjust stock quantities. Squarespace POST /1.0/commerce/inventory/adjustments. |
| `inventory.get` | `squarespace.api.inventory.get` | `read` | Get inventory. Squarespace GET /1.0/commerce/inventory/{variantIdCsvs}. |
| `inventory.list` | `squarespace.api.inventory.list` | `read` | List inventory. Squarespace GET /1.0/commerce/inventory. |
| `orders.create` | `squarespace.api.orders.create` | `destructive` | Create order. Squarespace POST /1.0/commerce/orders. |
| `orders.fulfill` | `squarespace.api.orders.fulfill` | `destructive` | Fulfill order. Squarespace POST /1.0/commerce/orders/{id}/fulfillments. |
| `orders.get` | `squarespace.api.orders.get` | `read` | Get order. Squarespace GET /1.0/commerce/orders/{id}. |
| `orders.list` | `squarespace.api.orders.list` | `read` | List orders. Squarespace GET /1.0/commerce/orders. |
| `productImages.delete` | `squarespace.api.productImages.delete` | `destructive` | Delete one product image. Squarespace DELETE /v2/commerce/products/{productId}/images/{imageId}. |
| `productImages.getStatus` | `squarespace.api.productImages.getStatus` | `read` | Get image processing status. Squarespace GET /v2/commerce/products/{productId}/images/{imageId}/status. |
| `productImages.reorder` | `squarespace.api.productImages.reorder` | `write` | Update product image order. Squarespace POST /v2/commerce/products/{productId}/images/{imageId}/order. |
| `productImages.update` | `squarespace.api.productImages.update` | `write` | Update product image. Squarespace POST /v2/commerce/products/{productId}/images/{imageId}. |
| `productImages.upload` | `squarespace.api.productImages.upload` | `write` | Upload product image. Squarespace POST /v2/commerce/products/{productId}/images. |
| `products.create` | `squarespace.api.products.create` | `write` | Create product. Squarespace POST /v2/commerce/products. |
| `products.delete` | `squarespace.api.products.delete` | `destructive` | Delete specified product. Squarespace DELETE /v2/commerce/products/{productId}. |
| `products.get` | `squarespace.api.products.get` | `read` | Get products. Squarespace GET /v2/commerce/products/{productIdCsvs}. |
| `products.list` | `squarespace.api.products.list` | `read` | List products. Squarespace GET /v2/commerce/products. |
| `products.update` | `squarespace.api.products.update` | `write` | Update product. Squarespace POST /v2/commerce/products/{productId}. |
| `profiles.get` | `squarespace.api.profiles.get` | `read` | Get profiles. Squarespace GET /1.0/profiles/{profileIdCsvs}. |
| `profiles.list` | `squarespace.api.profiles.list` | `read` | List profiles. Squarespace GET /1.0/profiles. |
| `storePages.list` | `squarespace.api.storePages.list` | `read` | List store pages. Squarespace GET /1.0/commerce/store_pages. |
| `transactions.get` | `squarespace.api.transactions.get` | `read` | Get transactions. Squarespace GET /1.0/commerce/transactions/{documentIds}. |
| `transactions.list` | `squarespace.api.transactions.list` | `read` | List transactions. Squarespace GET /1.0/commerce/transactions. |
| `variants.associateImage` | `squarespace.api.variants.associateImage` | `write` | Associate variant image. Squarespace POST /v2/commerce/products/{productId}/variants/{variantId}/image. |
| `variants.create` | `squarespace.api.variants.create` | `write` | Create product variant. Squarespace POST /v2/commerce/products/{productId}/variants. |
| `variants.delete` | `squarespace.api.variants.delete` | `destructive` | Delete one product variant. Squarespace DELETE /v2/commerce/products/{productId}/variants/{variantId}. |
| `variants.update` | `squarespace.api.variants.update` | `write` | Update product variant. Squarespace POST /v2/commerce/products/{productId}/variants/{variantId}. |
| `websites.get` | `squarespace.api.websites.get` | `read` | Retrieves basic details about the website that owns the provided API key or OAuth token. Squarespace GET /1.0/authorization/website. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/squarespace

## License

Apache-2.0
