# @corsair-dev/creem

Manage Creem products, checkouts, subscriptions, refunds, usage and credits.

## Install

```bash
pnpm add @corsair-dev/creem
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `affiliates.createInvite` | `creem.api.affiliates.createInvite` | `destructive` | Create an affiliate invitation. Pass the request fields in body. |
| `affiliates.get` | `creem.api.affiliates.get` | `read` | Retrieve an affiliate. |
| `affiliates.list` | `creem.api.affiliates.list` | `read` | List all affiliates. |
| `affiliates.listCommissions` | `creem.api.affiliates.listCommissions` | `read` | List affiliate commissions. |
| `affiliates.listInvites` | `creem.api.affiliates.listInvites` | `read` | List affiliate invitations. |
| `catalog.getCatalogRevision` | `creem.api.catalog.getCatalogRevision` | `read` | Get the revision of the store's catalog. |
| `catalog.promote` | `creem.api.catalog.promote` | `destructive` | Promote the test catalog to live (meters, products, product groups and discounts). Pass the request fields in body. |
| `catalog.validate` | `creem.api.catalog.validate` | `read` | Validate a batch of catalog writes together, without writing anything. Pass the request fields in body. |
| `checkouts.create` | `creem.api.checkouts.create` | `write` | Creates a new checkout session. Pass the request fields in body. |
| `checkouts.get` | `creem.api.checkouts.get` | `read` | Retrieve a checkout session. |
| `credits.closeAccount` | `creem.api.credits.closeAccount` | `destructive` | Close an account. |
| `credits.createAccount` | `creem.api.credits.createAccount` | `destructive` | Create a customer credits account. Pass the request fields in body. |
| `credits.creditAccount` | `creem.api.credits.creditAccount` | `destructive` | Credit an account. Pass the request fields in body. |
| `credits.debitAccount` | `creem.api.credits.debitAccount` | `destructive` | Debit an account. Pass the request fields in body. |
| `credits.freezeAccount` | `creem.api.credits.freezeAccount` | `destructive` | Freeze an account. |
| `credits.getAccount` | `creem.api.credits.getAccount` | `read` | Retrieve a customer credits account. |
| `credits.getAccountBalance` | `creem.api.credits.getAccountBalance` | `read` | Get account balance. |
| `credits.getTransaction` | `creem.api.credits.getTransaction` | `read` | Retrieve a transaction. |
| `credits.listAccountEntries` | `creem.api.credits.listAccountEntries` | `read` | List account entries. |
| `credits.listAccounts` | `creem.api.credits.listAccounts` | `read` | List customer credits accounts. |
| `credits.listTransactionsByReference` | `creem.api.credits.listTransactionsByReference` | `read` | List transactions by reference. |
| `credits.postTransaction` | `creem.api.credits.postTransaction` | `destructive` | Post a transaction. Pass the request fields in body. |
| `credits.reverseAccountTransaction` | `creem.api.credits.reverseAccountTransaction` | `destructive` | Reverse a transaction. Pass the request fields in body. |
| `credits.reverseTransaction` | `creem.api.credits.reverseTransaction` | `destructive` | Reverse a transaction. |
| `credits.unfreezeAccount` | `creem.api.credits.unfreezeAccount` | `destructive` | Unfreeze an account. |
| `customers.create` | `creem.api.customers.create` | `write` | Create a customer. Pass the request fields in body. |
| `customers.createBillingLink` | `creem.api.customers.createBillingLink` | `destructive` | Generate Customer Links. Pass the request fields in body. |
| `customers.get` | `creem.api.customers.get` | `read` | Retrieve a customer. |
| `customers.list` | `creem.api.customers.list` | `read` | List all customers. |
| `customers.listLicenses` | `creem.api.customers.listLicenses` | `read` | List customer licenses. |
| `customers.listOrders` | `creem.api.customers.listOrders` | `read` | List customer orders. |
| `customers.listSubscriptions` | `creem.api.customers.listSubscriptions` | `read` | List customer subscriptions. |
| `customers.update` | `creem.api.customers.update` | `write` | Update a customer. Pass the request fields in body. |
| `discounts.create` | `creem.api.discounts.create` | `write` | Creates a discount, or updates the one with the same external_id. Pass the request fields in body. |
| `discounts.delete` | `creem.api.discounts.delete` | `destructive` | Delete a discount. |
| `discounts.get` | `creem.api.discounts.get` | `read` | Retrieve discount. |
| `discounts.search` | `creem.api.discounts.search` | `read` | Search discounts. |
| `discounts.update` | `creem.api.discounts.update` | `destructive` | Update a discount. Pass the request fields in body. |
| `licenses.activate` | `creem.api.licenses.activate` | `destructive` | Activates a license key. Pass the request fields in body. |
| `licenses.deactivate` | `creem.api.licenses.deactivate` | `destructive` | Deactivate a license key instance. Pass the request fields in body. |
| `licenses.listInstances` | `creem.api.licenses.listInstances` | `read` | List license instances. |
| `licenses.validate` | `creem.api.licenses.validate` | `read` | Validates a license key or instance. Pass the request fields in body. |
| `meters.archive` | `creem.api.meters.archive` | `destructive` | Archive a meter. |
| `meters.create` | `creem.api.meters.create` | `write` | Create a meter. Pass the request fields in body. |
| `meters.get` | `creem.api.meters.get` | `read` | Retrieve a meter. |
| `meters.getMeterConsumedUnits` | `creem.api.meters.getMeterConsumedUnits` | `read` | Get consumed units for a customer. |
| `meters.list` | `creem.api.meters.list` | `read` | List meters. |
| `meters.preview` | `creem.api.meters.preview` | `read` | Preview an unsaved meter definition. Pass the request fields in body. |
| `meters.previewExisting` | `creem.api.meters.previewExisting` | `read` | Preview an existing meter. |
| `meters.unarchive` | `creem.api.meters.unarchive` | `destructive` | Unarchive a meter. |
| `meters.update` | `creem.api.meters.update` | `destructive` | Update a meter. Pass the request fields in body. |
| `moderation.screenPrompt` | `creem.api.moderation.screenPrompt` | `read` | Screen a prompt. Pass the request fields in body. |
| `productGroups.addProduct` | `creem.api.productGroups.addProduct` | `destructive` | Add a product to a product group. Pass the request fields in body. |
| `productGroups.create` | `creem.api.productGroups.create` | `write` | Create a product group. Pass the request fields in body. |
| `productGroups.delete` | `creem.api.productGroups.delete` | `destructive` | Delete a product group. |
| `productGroups.get` | `creem.api.productGroups.get` | `read` | Retrieve a product group. |
| `productGroups.list` | `creem.api.productGroups.list` | `read` | List product groups. |
| `productGroups.removeProduct` | `creem.api.productGroups.removeProduct` | `destructive` | Remove a product from a product group. |
| `productGroups.update` | `creem.api.productGroups.update` | `write` | Update a product group. Pass the request fields in body. |
| `products.archive` | `creem.api.products.archive` | `destructive` | Archive a product. |
| `products.create` | `creem.api.products.create` | `destructive` | Create a product or update one by external_id. To remove a feature on an existing product, include its id or external_id and set deleted to true. |
| `products.get` | `creem.api.products.get` | `read` | Get a product by ID. |
| `products.listPrices` | `creem.api.products.listPrices` | `read` | List the price versions of a product. |
| `products.search` | `creem.api.products.search` | `read` | List all products. |
| `products.update` | `creem.api.products.update` | `destructive` | Update a product. Pass the request fields in body. |
| `refunds.create` | `creem.api.refunds.create` | `destructive` | Refund a payment. Pass the request fields in body. |
| `splits.create` | `creem.api.splits.create` | `destructive` | Create a split. Pass the request fields in body. |
| `splits.delete` | `creem.api.splits.delete` | `destructive` | Delete a split. |
| `splits.get` | `creem.api.splits.get` | `read` | Retrieve a split. |
| `splits.list` | `creem.api.splits.list` | `read` | List all splits. |
| `stats.getMetricsSummary` | `creem.api.stats.getMetricsSummary` | `read` | Get store metrics summary. |
| `subscriptions.cancel` | `creem.api.subscriptions.cancel` | `destructive` | Cancel a subscription. Pass the request fields in body. |
| `subscriptions.endTrial` | `creem.api.subscriptions.endTrial` | `destructive` | End a trial now. Pass the request fields in body. |
| `subscriptions.get` | `creem.api.subscriptions.get` | `read` | Retrieve a subscription. |
| `subscriptions.pause` | `creem.api.subscriptions.pause` | `destructive` | Pause a subscription. |
| `subscriptions.resume` | `creem.api.subscriptions.resume` | `destructive` | Resume a subscription. |
| `subscriptions.search` | `creem.api.subscriptions.search` | `read` | List all subscriptions. |
| `subscriptions.update` | `creem.api.subscriptions.update` | `destructive` | Update a subscription. Pass the request fields in body. |
| `subscriptions.upgrade` | `creem.api.subscriptions.upgrade` | `destructive` | Upgrade a subscription to a different product. Pass the request fields in body. |
| `transactions.get` | `creem.api.transactions.get` | `read` | Get a transaction by ID. |
| `transactions.search` | `creem.api.transactions.search` | `read` | List all transactions. |
| `usage.ingest` | `creem.api.usage.ingest` | `destructive` | Ingest usage events. Pass the request fields in body. |
| `usage.list` | `creem.api.usage.list` | `read` | List usage events. |
| `usage.preview` | `creem.api.usage.preview` | `read` | Preview usage events. Pass the request fields in body. |
| `webhooks.acknowledge` | `creem.api.webhooks.acknowledge` | `destructive` | Acknowledge a CLI webhook event. Pass the request fields in body. |
| `webhooks.create` | `creem.api.webhooks.create` | `destructive` | Create a webhook endpoint. Set replaceSigningSecret to overwrite the stored account signature with the new secret. Pass the request fields in body. |
| `webhooks.delete` | `creem.api.webhooks.delete` | `destructive` | Delete a webhook endpoint. |
| `webhooks.get` | `creem.api.webhooks.get` | `read` | Retrieve a webhook endpoint. |
| `webhooks.list` | `creem.api.webhooks.list` | `read` | List webhook endpoints. |
| `webhooks.listPendingEvents` | `creem.api.webhooks.listPendingEvents` | `read` | List pending events for a CLI webhook endpoint. |
| `webhooks.update` | `creem.api.webhooks.update` | `destructive` | Update a webhook endpoint. Pass the request fields in body. |

## Auth

Store a Creem API key on each account before calling the API. The key option applies only to the default tenant without an explicit account.

## Webhooks

Handles 19 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/creem

## License

Apache-2.0
