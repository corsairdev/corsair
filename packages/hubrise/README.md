# @corsair-dev/hubrise

Manage restaurant orders, catalogs, deliveries, customers and inventory.

## Install

```bash
pnpm add @corsair-dev/hubrise
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.current` | `hubrise.api.accounts.current` | `read` | Read the account attached to the connection. |
| `accounts.get` | `hubrise.api.accounts.get` | `read` | Read an account by ID. |
| `callbackEvents.acknowledge` | `hubrise.api.callbackEvents.acknowledge` | `destructive` | Acknowledge and delete a callback event. |
| `callbackEvents.get` | `hubrise.api.callbackEvents.get` | `read` | Read a callback event and its recorded state. |
| `callbackEvents.list` | `hubrise.api.callbackEvents.list` | `read` | List unacknowledged callback events. |
| `callbacks.delete` | `hubrise.api.callbacks.delete` | `destructive` | Unregister the callback and its subscribed events. |
| `callbacks.get` | `hubrise.api.callbacks.get` | `read` | Read the callback endpoint and events for this connection. |
| `callbacks.upsert` | `hubrise.api.callbacks.upsert` | `destructive` | Replace the callback and the event subscriptions for this connection. |
| `catalogCategories.get` | `hubrise.api.catalogCategories.get` | `read` | Read one catalog category. |
| `catalogCategories.list` | `hubrise.api.catalogCategories.list` | `read` | List catalog categorys. |
| `catalogCharges.get` | `hubrise.api.catalogCharges.get` | `read` | Read one catalog charge. |
| `catalogCharges.list` | `hubrise.api.catalogCharges.list` | `read` | List catalog charges. |
| `catalogDeals.get` | `hubrise.api.catalogDeals.get` | `read` | Read one catalog deal. |
| `catalogDeals.list` | `hubrise.api.catalogDeals.list` | `read` | List catalog deals. |
| `catalogDiscounts.get` | `hubrise.api.catalogDiscounts.get` | `read` | Read one catalog discount. |
| `catalogDiscounts.list` | `hubrise.api.catalogDiscounts.list` | `read` | List catalog discounts. |
| `catalogImages.get` | `hubrise.api.catalogImages.get` | `read` | Read one catalog image. |
| `catalogImages.list` | `hubrise.api.catalogImages.list` | `read` | List catalog images. |
| `catalogOptionLists.get` | `hubrise.api.catalogOptionLists.get` | `read` | Read one catalog option list. |
| `catalogOptionLists.list` | `hubrise.api.catalogOptionLists.list` | `read` | List catalog option lists. |
| `catalogOptions.get` | `hubrise.api.catalogOptions.get` | `read` | Read one entry for the parent catalog resource. |
| `catalogOptions.list` | `hubrise.api.catalogOptions.list` | `read` | List entries for the parent catalog resource. |
| `catalogProducts.get` | `hubrise.api.catalogProducts.get` | `read` | Read one catalog product. |
| `catalogProducts.list` | `hubrise.api.catalogProducts.list` | `read` | List catalog products. |
| `catalogs.get` | `hubrise.api.catalogs.get` | `read` | Read the full catalog. |
| `catalogs.listForAccount` | `hubrise.api.catalogs.listForAccount` | `read` | List catalogs available to an account. |
| `catalogs.listForLocation` | `hubrise.api.catalogs.listForLocation` | `read` | List catalogs available to a location. |
| `catalogSkus.get` | `hubrise.api.catalogSkus.get` | `read` | Read one entry for the parent catalog resource. |
| `catalogSkus.list` | `hubrise.api.catalogSkus.list` | `read` | List entries for the parent catalog resource. |
| `customerLists.createForLocation` | `hubrise.api.customerLists.createForLocation` | `write` | Create a customer list at a location. |
| `customerLists.delete` | `hubrise.api.customerLists.delete` | `destructive` | Delete a customer list and the customers and loyalty cards it contains. |
| `customerLists.get` | `hubrise.api.customerLists.get` | `read` | Read a customer list. |
| `customerLists.listForAccount` | `hubrise.api.customerLists.listForAccount` | `read` | List customer lists visible to an account. |
| `customerLists.listForLocation` | `hubrise.api.customerLists.listForLocation` | `read` | List customer lists visible to a location. |
| `customerLists.update` | `hubrise.api.customerLists.update` | `write` | Rename a customer list. |
| `customers.anonymise` | `hubrise.api.customers.anonymise` | `destructive` | Anonymise a customer and their identifying details. |
| `customers.create` | `hubrise.api.customers.create` | `write` | Create a customer in a customer list. |
| `customers.get` | `hubrise.api.customers.get` | `read` | Read a customer by ID. |
| `customers.list` | `hubrise.api.customers.list` | `read` | List customers by private ref, email or phone. |
| `customers.update` | `hubrise.api.customers.update` | `destructive` | Update a customer. |
| `deliveries.create` | `hubrise.api.deliveries.create` | `destructive` | Attach a delivery to an order. |
| `deliveries.get` | `hubrise.api.deliveries.get` | `read` | Read a delivery attached to an order. |
| `deliveries.update` | `hubrise.api.deliveries.update` | `destructive` | Update a delivery and its carrier status. |
| `deliveryQuotes.accept` | `hubrise.api.deliveryQuotes.accept` | `destructive` | Accept a delivery quote for an order. |
| `deliveryQuotes.get` | `hubrise.api.deliveryQuotes.get` | `read` | Read a delivery quote. |
| `deliveryQuotes.list` | `hubrise.api.deliveryQuotes.list` | `read` | Read the delivery quotes for an order. |
| `inventory.list` | `hubrise.api.inventory.list` | `read` | Read stock at the connected location. |
| `inventory.listForCatalog` | `hubrise.api.inventory.listForCatalog` | `read` | Read stock for a catalog at a location. |
| `inventory.patch` | `hubrise.api.inventory.patch` | `write` | Update only the specified stock entries. |
| `inventory.patchForCatalog` | `hubrise.api.inventory.patchForCatalog` | `write` | Update only the specified stock entries. |
| `inventory.replace` | `hubrise.api.inventory.replace` | `destructive` | Replace this inventory and reset entries omitted from the request. |
| `inventory.replaceForCatalog` | `hubrise.api.inventory.replaceForCatalog` | `destructive` | Replace this inventory and reset entries omitted from the request. |
| `locations.current` | `hubrise.api.locations.current` | `read` | Read the location attached to the connection. |
| `locations.get` | `hubrise.api.locations.get` | `read` | Read a location by ID. |
| `locations.list` | `hubrise.api.locations.list` | `read` | List locations visible to the account connection. |
| `locations.update` | `hubrise.api.locations.update` | `destructive` | Change location hours, preparation time, or order acceptance. |
| `loyaltyCards.create` | `hubrise.api.loyaltyCards.create` | `write` | Issue a loyalty card to a customer. |
| `loyaltyCards.get` | `hubrise.api.loyaltyCards.get` | `read` | Read a customer loyalty card. |
| `loyaltyCards.list` | `hubrise.api.loyaltyCards.list` | `read` | List loyalty cards in a customer list. |
| `loyaltyCards.update` | `hubrise.api.loyaltyCards.update` | `write` | Edit a loyalty card name or reference. |
| `loyaltyOperations.create` | `hubrise.api.loyaltyOperations.create` | `destructive` | Record a positive or negative loyalty points adjustment. |
| `loyaltyOperations.get` | `hubrise.api.loyaltyOperations.get` | `read` | Read a loyalty balance operation. |
| `loyaltyOperations.list` | `hubrise.api.loyaltyOperations.list` | `read` | List a loyalty card’s balance operations. |
| `orders.create` | `hubrise.api.orders.create` | `destructive` | Create an order at the connected location. |
| `orders.get` | `hubrise.api.orders.get` | `read` | Read an order at a location. |
| `orders.getCurrent` | `hubrise.api.orders.getCurrent` | `read` | Read an order at the connected location. |
| `orders.list` | `hubrise.api.orders.list` | `read` | List orders for the connected location. |
| `orders.listForAccount` | `hubrise.api.orders.listForAccount` | `read` | List orders across the connected account. |
| `orders.listForLocation` | `hubrise.api.orders.listForLocation` | `read` | List orders at a location. |
| `orders.update` | `hubrise.api.orders.update` | `destructive` | Update an order and its items, charges, discounts, or payments. |
| `users.getMe` | `hubrise.api.users.getMe` | `read` | Read the OAuth user profile. Requires profile scope. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 18 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hubrise

## License

Apache-2.0
