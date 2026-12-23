# @corsair-dev/recharge

Manage Recharge subscriptions, charges, orders, discounts, customers, checkouts and product plans.

## Install

```bash
pnpm add @corsair-dev/recharge
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `recharge.api.accounts.get` | `read` | Retrieve an account |
| `accounts.list` | `recharge.api.accounts.list` | `read` | List accounts |
| `addresses.create` | `recharge.api.addresses.create` | `write` | Create an address |
| `addresses.delete` | `recharge.api.addresses.delete` | `destructive` | Delete an address |
| `addresses.get` | `recharge.api.addresses.get` | `read` | Retrieve an address |
| `addresses.list` | `recharge.api.addresses.list` | `read` | List addresses |
| `addresses.merge` | `recharge.api.addresses.merge` | `destructive` | Merge addresses |
| `addresses.skipFutureCharge` | `recharge.api.addresses.skipFutureCharge` | `destructive` | Skip future charge |
| `addresses.update` | `recharge.api.addresses.update` | `destructive` | Update an address |
| `addresses.validate` | `recharge.api.addresses.validate` | `read` | Validate an address |
| `batches.create` | `recharge.api.batches.create` | `destructive` | Create a batch |
| `batches.delete` | `recharge.api.batches.delete` | `destructive` | Delete a batch |
| `batches.get` | `recharge.api.batches.get` | `read` | Retrieve a batch |
| `batches.list` | `recharge.api.batches.list` | `read` | List batches |
| `batches.process` | `recharge.api.batches.process` | `destructive` | Process a batch |
| `batches.terminate` | `recharge.api.batches.terminate` | `destructive` | Terminate a batch |
| `batchTasks.create` | `recharge.api.batchTasks.create` | `destructive` | Create a batch task |
| `batchTasks.get` | `recharge.api.batchTasks.get` | `read` | Retrieve a batch task |
| `batchTasks.list` | `recharge.api.batchTasks.list` | `read` | List batch tasks |
| `bundleProducts.get` | `recharge.api.bundleProducts.get` | `read` | Retrieve a bundle product |
| `bundleProducts.list` | `recharge.api.bundleProducts.list` | `read` | List bundle products |
| `bundles.updateSubscription` | `recharge.api.bundles.updateSubscription` | `destructive` | Update a bundle subscription and its contents |
| `bundleSelections.create` | `recharge.api.bundleSelections.create` | `destructive` | Create a bundle selection |
| `bundleSelections.delete` | `recharge.api.bundleSelections.delete` | `destructive` | Delete a bundle selection |
| `bundleSelections.get` | `recharge.api.bundleSelections.get` | `read` | Retrieve a bundle selection |
| `bundleSelections.list` | `recharge.api.bundleSelections.list` | `read` | List bundle selections |
| `bundleSelections.update` | `recharge.api.bundleSelections.update` | `destructive` | Update a bundle selection |
| `chargeActivities.list` | `recharge.api.chargeActivities.list` | `read` | List charge activities |
| `charges.addFreeGift` | `recharge.api.charges.addFreeGift` | `destructive` | Add a free gift |
| `charges.applyDiscount` | `recharge.api.charges.applyDiscount` | `destructive` | Apply a discount |
| `charges.capture` | `recharge.api.charges.capture` | `destructive` | Capture a charge |
| `charges.get` | `recharge.api.charges.get` | `read` | Retrieve a charge |
| `charges.list` | `recharge.api.charges.list` | `read` | List charges |
| `charges.process` | `recharge.api.charges.process` | `destructive` | Process a charge |
| `charges.refund` | `recharge.api.charges.refund` | `destructive` | Refund a charge |
| `charges.removeDiscount` | `recharge.api.charges.removeDiscount` | `destructive` | Remove a discount |
| `charges.removeFreeGift` | `recharge.api.charges.removeFreeGift` | `destructive` | Remove a free gift |
| `charges.skip` | `recharge.api.charges.skip` | `destructive` | Skip a charge |
| `charges.unskip` | `recharge.api.charges.unskip` | `destructive` | Unskip a charge |
| `checkouts.create` | `recharge.api.checkouts.create` | `write` | Create a checkout |
| `checkouts.get` | `recharge.api.checkouts.get` | `read` | Retrieve a checkout |
| `checkouts.getShippingAddress` | `recharge.api.checkouts.getShippingAddress` | `read` | Retrieve shipping rates |
| `checkouts.import` | `recharge.api.checkouts.import` | `destructive` | Import a checkout |
| `checkouts.process` | `recharge.api.checkouts.process` | `destructive` | Process a checkout |
| `checkouts.update` | `recharge.api.checkouts.update` | `write` | Update a checkout |
| `collectionProducts.add` | `recharge.api.collectionProducts.add` | `write` | Add collection products |
| `collectionProducts.list` | `recharge.api.collectionProducts.list` | `read` | List collections products |
| `collectionProducts.remove` | `recharge.api.collectionProducts.remove` | `destructive` | Delete collection products |
| `collections.create` | `recharge.api.collections.create` | `write` | Create a collection |
| `collections.delete` | `recharge.api.collections.delete` | `destructive` | Delete a collection |
| `collections.get` | `recharge.api.collections.get` | `read` | Retrieve a collection |
| `collections.list` | `recharge.api.collections.list` | `read` | List collections |
| `collections.modifySort` | `recharge.api.collections.modifySort` | `write` | Reorder collection products |
| `collections.update` | `recharge.api.collections.update` | `write` | Update a collection |
| `creditAccounts.create` | `recharge.api.creditAccounts.create` | `destructive` | Create a credit account |
| `creditAccounts.creditAdjustmentCreate` | `recharge.api.creditAccounts.creditAdjustmentCreate` | `destructive` | Create a credit adjustment |
| `creditAccounts.creditAdjustmentUpdate` | `recharge.api.creditAccounts.creditAdjustmentUpdate` | `destructive` | Update a credit adjustment |
| `creditAccounts.get` | `recharge.api.creditAccounts.get` | `read` | Retrieve a credit account |
| `creditAccounts.getAdjustment` | `recharge.api.creditAccounts.getAdjustment` | `read` | Retrieve a credit adjustment for a credit account |
| `creditAccounts.list` | `recharge.api.creditAccounts.list` | `read` | List credit accounts |
| `creditAccounts.listAdjustments` | `recharge.api.creditAccounts.listAdjustments` | `read` | List Credit Adjustments for a Credit Account |
| `creditAccounts.summary` | `recharge.api.creditAccounts.summary` | `read` | Retrieve a credit account summary |
| `creditAccounts.update` | `recharge.api.creditAccounts.update` | `destructive` | Update a credit account |
| `creditAdjustments.get` | `recharge.api.creditAdjustments.get` | `read` | Retrieve a credit adjustment |
| `creditAdjustments.list` | `recharge.api.creditAdjustments.list` | `read` | List credit adjustments |
| `customerEntitlements.create` | `recharge.api.customerEntitlements.create` | `destructive` | Create a customer entitlement |
| `customerEntitlements.delete` | `recharge.api.customerEntitlements.delete` | `destructive` | Delete a customer entitlement |
| `customerEntitlements.list` | `recharge.api.customerEntitlements.list` | `read` | List customer entitlements |
| `customerEntitlements.update` | `recharge.api.customerEntitlements.update` | `destructive` | Update a customer entitlement |
| `customers.create` | `recharge.api.customers.create` | `write` | Create a customer |
| `customers.creditSummary` | `recharge.api.customers.creditSummary` | `read` | Retrieve a customer's credit summary |
| `customers.delete` | `recharge.api.customers.delete` | `destructive` | Delete a customer |
| `customers.deliverySchedule` | `recharge.api.customers.deliverySchedule` | `read` | Retrieve a customer delivery schedule |
| `customers.get` | `recharge.api.customers.get` | `read` | Retrieve a customer |
| `customers.list` | `recharge.api.customers.list` | `read` | List customers |
| `customers.notificationPreferencesGet` | `recharge.api.customers.notificationPreferencesGet` | `read` | Retrieve a customer's notification preferences |
| `customers.notificationPreferencesUpdate` | `recharge.api.customers.notificationPreferencesUpdate` | `destructive` | Update a customer's notification preferences |
| `customers.update` | `recharge.api.customers.update` | `destructive` | Update a customer |
| `discounts.create` | `recharge.api.discounts.create` | `write` | Create a discount |
| `discounts.delete` | `recharge.api.discounts.delete` | `destructive` | Delete a discount |
| `discounts.get` | `recharge.api.discounts.get` | `read` | Retrieve a discount |
| `discounts.list` | `recharge.api.discounts.list` | `read` | List discounts |
| `discounts.update` | `recharge.api.discounts.update` | `destructive` | Update a discount |
| `events.list` | `recharge.api.events.list` | `read` | List events |
| `giftPurchases.delete` | `recharge.api.giftPurchases.delete` | `destructive` | Cancel a gift purchase |
| `giftPurchases.get` | `recharge.api.giftPurchases.get` | `read` | Retrieve a gift purchase |
| `giftPurchases.list` | `recharge.api.giftPurchases.list` | `read` | List gift purchases |
| `lineItems.bulkDelete` | `recharge.api.lineItems.bulkDelete` | `destructive` | Remove line items from a checkout |
| `lineItems.bulkUpdate` | `recharge.api.lineItems.bulkUpdate` | `destructive` | Update line items of a checkout |
| `lineItems.create` | `recharge.api.lineItems.create` | `write` | Add line items to a checkout |
| `lineItems.delete` | `recharge.api.lineItems.delete` | `destructive` | Remove a line item from a checkout |
| `lineItems.get` | `recharge.api.lineItems.get` | `read` | Retrieve a line item of a checkout |
| `lineItems.list` | `recharge.api.lineItems.list` | `read` | List line items of a checkout |
| `lineItems.update` | `recharge.api.lineItems.update` | `write` | Update a line item of a checkout |
| `metafields.create` | `recharge.api.metafields.create` | `write` | Create a metafield |
| `metafields.delete` | `recharge.api.metafields.delete` | `destructive` | Delete a metafield |
| `metafields.get` | `recharge.api.metafields.get` | `read` | Retrieve a metafield |
| `metafields.list` | `recharge.api.metafields.list` | `read` | List metafields |
| `metafields.update` | `recharge.api.metafields.update` | `write` | Update a metafield |
| `notifications.send` | `recharge.api.notifications.send` | `destructive` | Send email notification |
| `onetimes.create` | `recharge.api.onetimes.create` | `destructive` | Create a onetime |
| `onetimes.delete` | `recharge.api.onetimes.delete` | `destructive` | Delete a onetime |
| `onetimes.get` | `recharge.api.onetimes.get` | `read` | Retrieve a onetime |
| `onetimes.list` | `recharge.api.onetimes.list` | `read` | List onetimes |
| `onetimes.update` | `recharge.api.onetimes.update` | `destructive` | Update a onetime |
| `orders.clone` | `recharge.api.orders.clone` | `destructive` | Clone an order |
| `orders.delay` | `recharge.api.orders.delay` | `destructive` | Delay an order |
| `orders.delete` | `recharge.api.orders.delete` | `destructive` | Delete an order |
| `orders.get` | `recharge.api.orders.get` | `read` | Retrieve an order |
| `orders.list` | `recharge.api.orders.list` | `read` | List orders |
| `orders.update` | `recharge.api.orders.update` | `destructive` | Update an order |
| `paymentMethods.create` | `recharge.api.paymentMethods.create` | `destructive` | Create a payment method |
| `paymentMethods.delete` | `recharge.api.paymentMethods.delete` | `destructive` | Delete a payment method |
| `paymentMethods.get` | `recharge.api.paymentMethods.get` | `read` | Retrieve a payment method |
| `paymentMethods.list` | `recharge.api.paymentMethods.list` | `read` | List payment methods |
| `paymentMethods.update` | `recharge.api.paymentMethods.update` | `destructive` | Update a payment method |
| `plans.bulkCreate` | `recharge.api.plans.bulkCreate` | `destructive` | Bulk create plans |
| `plans.bulkDelete` | `recharge.api.plans.bulkDelete` | `destructive` | Bulk delete plans |
| `plans.bulkUpdate` | `recharge.api.plans.bulkUpdate` | `destructive` | Bulk update plans |
| `plans.chargeFrequencies` | `recharge.api.plans.chargeFrequencies` | `read` | List plan charge frequencies |
| `plans.create` | `recharge.api.plans.create` | `destructive` | Create a plan |
| `plans.delete` | `recharge.api.plans.delete` | `destructive` | Delete a plan |
| `plans.get` | `recharge.api.plans.get` | `read` | Retrieve a plan |
| `plans.list` | `recharge.api.plans.list` | `read` | List plans |
| `plans.update` | `recharge.api.plans.update` | `destructive` | Update a plan |
| `products.create` | `recharge.api.products.create` | `write` | Create a product |
| `products.delete` | `recharge.api.products.delete` | `destructive` | Delete a product |
| `products.get` | `recharge.api.products.get` | `read` | Retrieve a product |
| `products.list` | `recharge.api.products.list` | `read` | List products |
| `products.update` | `recharge.api.products.update` | `write` | Update a product |
| `retentionStrategies.create` | `recharge.api.retentionStrategies.create` | `write` | Create a retention strategy |
| `retentionStrategies.delete` | `recharge.api.retentionStrategies.delete` | `destructive` | Delete a retention strategy |
| `retentionStrategies.get` | `recharge.api.retentionStrategies.get` | `read` | Retrieve a retention strategy |
| `retentionStrategies.list` | `recharge.api.retentionStrategies.list` | `read` | List retention strategies |
| `retentionStrategies.update` | `recharge.api.retentionStrategies.update` | `write` | Update a retention strategy |
| `rewardCredits.create` | `recharge.api.rewardCredits.create` | `destructive` | Create a reward credit |
| `rewardCredits.get` | `recharge.api.rewardCredits.get` | `read` | Retrieve a reward credit |
| `rewardCredits.list` | `recharge.api.rewardCredits.list` | `read` | List reward credits |
| `store.get` | `recharge.api.store.get` | `read` | Retrieve a store |
| `subscriptions.activate` | `recharge.api.subscriptions.activate` | `destructive` | Activate a subscription |
| `subscriptions.bulkChangeAddress` | `recharge.api.subscriptions.bulkChangeAddress` | `destructive` | Bulk change subscription addresses |
| `subscriptions.cancel` | `recharge.api.subscriptions.cancel` | `destructive` | Cancel a subscription |
| `subscriptions.changeAddress` | `recharge.api.subscriptions.changeAddress` | `destructive` | Change a subscription address |
| `subscriptions.changeNextCharge` | `recharge.api.subscriptions.changeNextCharge` | `destructive` | Change a subscription next charge date |
| `subscriptions.create` | `recharge.api.subscriptions.create` | `destructive` | Create a subscription |
| `subscriptions.delete` | `recharge.api.subscriptions.delete` | `destructive` | Delete a subscription |
| `subscriptions.get` | `recharge.api.subscriptions.get` | `read` | Retrieve a subscription |
| `subscriptions.list` | `recharge.api.subscriptions.list` | `read` | List subscriptions |
| `subscriptions.skipFutureCharge` | `recharge.api.subscriptions.skipFutureCharge` | `destructive` | Skip a future charge for a subscription |
| `subscriptions.skipGift` | `recharge.api.subscriptions.skipGift` | `destructive` | Gift a skipped subscription |
| `subscriptions.skipPreview` | `recharge.api.subscriptions.skipPreview` | `read` | Preview skipping the next charge of a subscription |
| `subscriptions.update` | `recharge.api.subscriptions.update` | `destructive` | Update a subscription |
| `tokenInformation.get` | `recharge.api.tokenInformation.get` | `read` | Retrieve token information |
| `webhooks.create` | `recharge.api.webhooks.create` | `destructive` | Create a webhook |
| `webhooks.delete` | `recharge.api.webhooks.delete` | `destructive` | Delete a webhook |
| `webhooks.get` | `recharge.api.webhooks.get` | `read` | Retrieve a webhook |
| `webhooks.list` | `recharge.api.webhooks.list` | `read` | List webhooks |
| `webhooks.test` | `recharge.api.webhooks.test` | `destructive` | Test webhooks |
| `webhooks.update` | `recharge.api.webhooks.update` | `destructive` | Update a webhook |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/recharge

## License

Apache-2.0
