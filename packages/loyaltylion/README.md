# @corsair-dev/loyaltylion

Manage loyalty customers, points, rewards, orders and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/loyaltylion
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `loyaltylion.api.account.get` | `read` | Read the authorization method, program and permitted sites. |
| `activities.create` | `loyaltylion.api.activities.create` | `write` | Record a customer activity for an enabled loyalty rule. Requires write_customers. |
| `activities.list` | `loyaltylion.api.activities.list` | `read` | List customer activities and cursor information. Requires read_customers. |
| `activities.update` | `loyaltylion.api.activities.update` | `write` | Update a customer activity by LoyaltyLion ID. Requires write_customers. |
| `activities.updateByName` | `loyaltylion.api.activities.updateByName` | `write` | Update a customer activity by rule name and merchant ID. Requires write_customers. |
| `customers.addPoints` | `loyaltylion.api.customers.addPoints` | `destructive` | Award points to a customer. Requires write_customers. |
| `customers.list` | `loyaltylion.api.customers.list` | `read` | List customers with search filters and pagination. Requires read_customers. |
| `customers.listRewards` | `loyaltylion.api.customers.listRewards` | `read` | List the rewards currently available to a customer. Requires read_customers. |
| `customers.listTransactions` | `loyaltylion.api.customers.listTransactions` | `read` | List the loyalty transactions for a customer. Requires read_orders, read_customers. |
| `customers.redeemReward` | `loyaltylion.api.customers.redeemReward` | `destructive` | Redeem a reward for a customer. Requires write_customers. |
| `customers.refundReward` | `loyaltylion.api.customers.refundReward` | `destructive` | Refund a claimed reward. Requires write_customers. |
| `customers.removePoints` | `loyaltylion.api.customers.removePoints` | `destructive` | Remove points from a customer. Requires write_customers. |
| `customers.update` | `loyaltylion.api.customers.update` | `write` | Update a customer by merchant ID. Requires write_customers. |
| `emails.listUnsubscribes` | `loyaltylion.api.emails.listUnsubscribes` | `read` | List loyalty email unsubscribes. Requires read_unsubscribes. |
| `emails.unsubscribe` | `loyaltylion.api.emails.unsubscribe` | `destructive` | Unsubscribe a customer from loyalty emails. Requires write_unsubscribes. |
| `exports.create` | `loyaltylion.api.exports.create` | `write` | Request a scoped customer export. Requires read_customers. |
| `exports.get` | `loyaltylion.api.exports.get` | `read` | Read export status and metadata. Requires read_customers. |
| `exports.list` | `loyaltylion.api.exports.list` | `read` | List customer export jobs. Requires read_customers. |
| `orders.create` | `loyaltylion.api.orders.create` | `write` | Create or import an order for the loyalty program. Requires write_orders. |
| `orders.get` | `loyaltylion.api.orders.get` | `read` | Read an order by merchant ID. Requires read_orders. |
| `orders.list` | `loyaltylion.api.orders.list` | `read` | List orders with pagination and timestamp filters. Requires read_orders. |
| `orders.update` | `loyaltylion.api.orders.update` | `write` | Update a recorded order. Requires write_orders. |
| `reviews.create` | `loyaltylion.api.reviews.create` | `write` | Record a platform review for a customer. Requires write_reviews. |
| `reviews.delete` | `loyaltylion.api.reviews.delete` | `destructive` | Delete a review by platform and merchant ID. Requires write_reviews. |
| `reviews.update` | `loyaltylion.api.reviews.update` | `write` | Update a review by platform and merchant ID. Requires write_reviews. |
| `rewards.disable` | `loyaltylion.api.rewards.disable` | `destructive` | Disable a reward for the program. Requires write_configuration. |
| `rewards.enable` | `loyaltylion.api.rewards.enable` | `write` | Enable a reward for the program. Requires write_configuration. |
| `sites.list` | `loyaltylion.api.sites.list` | `read` | List sites covered by the API key. |
| `subscriptions.create` | `loyaltylion.api.subscriptions.create` | `write` | Subscribe to a webhook topic at a callback URL. |
| `subscriptions.delete` | `loyaltylion.api.subscriptions.delete` | `destructive` | Delete a webhook subscription. |
| `subscriptions.get` | `loyaltylion.api.subscriptions.get` | `read` | Read a registered webhook subscription. |
| `subscriptions.list` | `loyaltylion.api.subscriptions.list` | `read` | List registered webhook subscriptions. |
| `transactions.list` | `loyaltylion.api.transactions.list` | `read` | List loyalty transactions for the program. Requires read_orders, read_customers. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/loyaltylion

## License

Apache-2.0
