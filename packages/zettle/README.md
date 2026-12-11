# @corsair-dev/zettle

Manage products and inventory and read receipts, balance, and settlement data for PayPal Point of Sale.

## Install

```bash
pnpm add @corsair-dev/zettle
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `zettle.api.account.get` | `read` | Get the user and organization identifiers associated with the current authorization. |
| `finance.getBalance` | `zettle.api.finance.getBalance` | `read` | Returns the balance in a merchant's preliminary or liquid account at a specific time. |
| `finance.getPayoutInfo` | `zettle.api.finance.getPayoutInfo` | `read` | Returns payout related information from a merchant's liquid account. A payout is a deposit made to a merchant's bank account or a PayPal Wallet for PayPal users. If the merchant's configuration has a minimum account balance, then the payout will deposit the account balance minus the minimum account balance. |
| `finance.listTransactions` | `zettle.api.finance.listTransactions` | `read` | Returns all transactions or transactions of certain types from a merchant's preliminary or liquid account during a specific period. |
| `inventory.getLocationBalance` | `zettle.api.inventory.getLocationBalance` | `read` | Read inventory balance and tracked variants at a specific location. |
| `inventory.getProductBalance` | `zettle.api.inventory.getProductBalance` | `read` | Read one product’s variant balances at the selected inventory location. |
| `inventory.getSelectedBalances` | `zettle.api.inventory.getSelectedBalances` | `read` | Read balances for specific products at a location. This call does not change stock. |
| `inventory.getStoreBalance` | `zettle.api.inventory.getStoreBalance` | `read` | Get stock levels for the default store location. |
| `inventory.listLocations` | `zettle.api.inventory.listLocations` | `read` | List stock locations for the authenticated organization. |
| `inventory.startTracking` | `zettle.api.inventory.startTracking` | `write` | Enable inventory tracking for a product and get the current store balance. |
| `inventory.stopTracking` | `zettle.api.inventory.stopTracking` | `destructive` | Disable inventory tracking for the specified product. |
| `inventory.updateBalance` | `zettle.api.inventory.updateBalance` | `destructive` | Move stock between named locations and return inventory balances. |
| `products.create` | `zettle.api.products.create` | `write` | Create a catalog product and variants using client-generated identifiers. |
| `products.listCategories` | `zettle.api.products.listCategories` | `read` | List all categories available to the authenticated merchant. |
| `products.update` | `zettle.api.products.update` | `write` | Merge the supplied fields into a product. Null removes supported optional fields. |
| `purchases.get` | `zettle.api.purchases.get` | `read` | Read the receipt and associated line items for one purchase identified by UUID. |
| `purchases.list` | `zettle.api.purchases.list` | `read` | List the merchant’s purchases within a date window. Use lastPurchaseHash for the next page. |
| `subscriptions.delete` | `zettle.api.subscriptions.delete` | `destructive` | Delete the specified subscription and stop delivery to that destination. |
| `subscriptions.list` | `zettle.api.subscriptions.list` | `read` | List active webhook subscriptions for this account. Signing keys are masked. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zettle

## License

Apache-2.0
