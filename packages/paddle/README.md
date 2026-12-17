# @corsair-dev/paddle

Paddle plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/paddle
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `paddle.api.account.get` | `read` | Get account |
| `account.patch` | `paddle.api.account.patch` | `destructive` | Update account |
| `addresses.create` | `paddle.api.addresses.create` | `write` | Create an address for a customer |
| `addresses.get` | `paddle.api.addresses.get` | `read` | Get an address for a customer |
| `addresses.list` | `paddle.api.addresses.list` | `read` | List addresses for a customer |
| `addresses.update` | `paddle.api.addresses.update` | `write` | Update an address for a customer |
| `adjustments.create` | `paddle.api.adjustments.create` | `destructive` | Create an adjustment |
| `adjustments.list` | `paddle.api.adjustments.list` | `read` | List adjustments |
| `apiRoot.get` | `paddle.api.apiRoot.get` | `read` | Get API root |
| `businesses.createBusiness` | `paddle.api.businesses.createBusiness` | `write` | Create a business for a customer |
| `businesses.getBusiness` | `paddle.api.businesses.getBusiness` | `read` | Get a business for a customer |
| `businesses.list` | `paddle.api.businesses.list` | `read` | List businesses for a customer |
| `businesses.updateBusiness` | `paddle.api.businesses.updateBusiness` | `write` | Update a business for a customer |
| `checkoutDomains.delete` | `paddle.api.checkoutDomains.delete` | `destructive` | Delete a checkout domain |
| `checkoutDomains.get` | `paddle.api.checkoutDomains.get` | `read` | Get a checkout domain |
| `checkoutDomains.list` | `paddle.api.checkoutDomains.list` | `read` | List checkout domains |
| `checkoutDomains.verifyCheckoutDomainPaymentMethod` | `paddle.api.checkoutDomains.verifyCheckoutDomainPaymentMethod` | `destructive` | Verify a payment method for a checkout domain |
| `countries.list` | `paddle.api.countries.list` | `read` | List Paddle countries |
| `currencies.list` | `paddle.api.currencies.list` | `read` | List Paddle currencies |
| `customers.create` | `paddle.api.customers.create` | `write` | Create a customer |
| `customers.get` | `paddle.api.customers.get` | `read` | Get a customer |
| `customers.list` | `paddle.api.customers.list` | `read` | List customers |
| `customers.listCreditBalances` | `paddle.api.customers.listCreditBalances` | `read` | List credit balances for a customer |
| `customers.update` | `paddle.api.customers.update` | `write` | Update a customer |
| `discountGroups.create` | `paddle.api.discountGroups.create` | `write` | Create a discount group |
| `discountGroups.get` | `paddle.api.discountGroups.get` | `read` | Get a discount group |
| `discountGroups.list` | `paddle.api.discountGroups.list` | `read` | List discount groups |
| `discountGroups.update` | `paddle.api.discountGroups.update` | `destructive` | Update a discount group |
| `discounts.create` | `paddle.api.discounts.create` | `write` | Create a discount |
| `discounts.get` | `paddle.api.discounts.get` | `read` | Get a discount |
| `discounts.list` | `paddle.api.discounts.list` | `read` | List discounts |
| `discounts.update` | `paddle.api.discounts.update` | `destructive` | Update a discount |
| `events.list` | `paddle.api.events.list` | `read` | List events |
| `eventTypes.list` | `paddle.api.eventTypes.list` | `read` | List events types |
| `ipAddresses.get` | `paddle.api.ipAddresses.get` | `read` | Get Paddle IP addresses |
| `metrics.getMetricsActiveSubscribers` | `paddle.api.metrics.getMetricsActiveSubscribers` | `read` | Get active subscribers metrics |
| `metrics.getMetricsChargebacks` | `paddle.api.metrics.getMetricsChargebacks` | `read` | Get chargeback metrics |
| `metrics.getMetricsCheckoutConversion` | `paddle.api.metrics.getMetricsCheckoutConversion` | `read` | Get checkout conversion metrics |
| `metrics.getMetricsMonthlyRecurringRevenue` | `paddle.api.metrics.getMetricsMonthlyRecurringRevenue` | `read` | Get MRR (monthly recurring revenue) metrics |
| `metrics.getMetricsMonthlyRecurringRevenueChange` | `paddle.api.metrics.getMetricsMonthlyRecurringRevenueChange` | `read` | Get MRR change (monthly recurring revenue change) metrics |
| `metrics.getMetricsRefunds` | `paddle.api.metrics.getMetricsRefunds` | `read` | Get refund metrics |
| `metrics.getMetricsRevenue` | `paddle.api.metrics.getMetricsRevenue` | `read` | Get net revenue metrics |
| `metrics.listExploreMetricEntities` | `paddle.api.metrics.listExploreMetricEntities` | `read` | List Explore metric entities |
| `metrics.runExploreMetricsQuery` | `paddle.api.metrics.runExploreMetricsQuery` | `read` | Run an Explore metrics query |
| `notificationLogs.list` | `paddle.api.notificationLogs.list` | `read` | List logs for a notification |
| `notifications.get` | `paddle.api.notifications.get` | `read` | Get a notification |
| `notifications.list` | `paddle.api.notifications.list` | `read` | List notifications |
| `notifications.replay` | `paddle.api.notifications.replay` | `destructive` | Replay a notification |
| `notificationSettings.create` | `paddle.api.notificationSettings.create` | `destructive` | Create a notification setting |
| `notificationSettings.delete` | `paddle.api.notificationSettings.delete` | `destructive` | Delete a notification setting |
| `notificationSettings.get` | `paddle.api.notificationSettings.get` | `read` | Get a notification setting |
| `notificationSettings.list` | `paddle.api.notificationSettings.list` | `read` | List notification settings |
| `notificationSettings.update` | `paddle.api.notificationSettings.update` | `destructive` | Update a notification setting |
| `paymentMethods.deleteCustomer` | `paddle.api.paymentMethods.deleteCustomer` | `destructive` | Delete a payment method for a customer |
| `paymentMethods.getCustomer` | `paddle.api.paymentMethods.getCustomer` | `read` | Get a payment method for a customer |
| `paymentMethods.listCustomer` | `paddle.api.paymentMethods.listCustomer` | `read` | List payment methods for a customer |
| `prices.create` | `paddle.api.prices.create` | `write` | Create a price |
| `prices.get` | `paddle.api.prices.get` | `read` | Get a price |
| `prices.list` | `paddle.api.prices.list` | `read` | List prices |
| `prices.update` | `paddle.api.prices.update` | `destructive` | Update a price |
| `pricingPreview.previewPrices` | `paddle.api.pricingPreview.previewPrices` | `read` | Preview prices |
| `products.create` | `paddle.api.products.create` | `write` | Create a product |
| `products.get` | `paddle.api.products.get` | `read` | Get a product |
| `products.list` | `paddle.api.products.list` | `read` | List products |
| `products.update` | `paddle.api.products.update` | `destructive` | Update a product |
| `reports.create` | `paddle.api.reports.create` | `destructive` | Create a report |
| `reports.get` | `paddle.api.reports.get` | `read` | Get a report |
| `reports.list` | `paddle.api.reports.list` | `read` | List reports |
| `settings.getBalanceCurrency` | `paddle.api.settings.getBalanceCurrency` | `read` | Get balance currency settings |
| `settings.getCheckoutFeatures` | `paddle.api.settings.getCheckoutFeatures` | `read` | Get checkout feature settings |
| `settings.getCheckoutPaymentMethod` | `paddle.api.settings.getCheckoutPaymentMethod` | `read` | Get checkout payment method settings |
| `settings.getCheckoutRecovery` | `paddle.api.settings.getCheckoutRecovery` | `read` | Get checkout recovery settings |
| `settings.getCheckoutStylesOverlay` | `paddle.api.settings.getCheckoutStylesOverlay` | `read` | Get overlay checkout style settings |
| `settings.getCheckoutUrl` | `paddle.api.settings.getCheckoutUrl` | `read` | Get checkout URL settings |
| `settings.getCurrencyConversions` | `paddle.api.settings.getCurrencyConversions` | `read` | Get currency conversion settings |
| `settings.getStatementDescriptor` | `paddle.api.settings.getStatementDescriptor` | `read` | Get statement descriptor settings |
| `settings.getTax` | `paddle.api.settings.getTax` | `read` | Get tax settings |
| `settings.updateBalanceCurrency` | `paddle.api.settings.updateBalanceCurrency` | `destructive` | Update balance currency settings |
| `settings.updateCheckoutFeatures` | `paddle.api.settings.updateCheckoutFeatures` | `destructive` | Update checkout feature settings |
| `settings.updateCheckoutPaymentMethod` | `paddle.api.settings.updateCheckoutPaymentMethod` | `destructive` | Update checkout payment method settings |
| `settings.updateCheckoutRecovery` | `paddle.api.settings.updateCheckoutRecovery` | `destructive` | Update checkout recovery settings |
| `settings.updateCheckoutStylesOverlay` | `paddle.api.settings.updateCheckoutStylesOverlay` | `destructive` | Update overlay checkout style settings |
| `settings.updateCheckoutUrl` | `paddle.api.settings.updateCheckoutUrl` | `destructive` | Update checkout URL settings |
| `settings.updateCurrencyConversions` | `paddle.api.settings.updateCurrencyConversions` | `destructive` | Update currency conversion settings |
| `settings.updateStatementDescriptor` | `paddle.api.settings.updateStatementDescriptor` | `destructive` | Update statement descriptor settings |
| `settings.updateTax` | `paddle.api.settings.updateTax` | `destructive` | Update tax settings |
| `simulationRunEvents.getSimulationEvent` | `paddle.api.simulationRunEvents.getSimulationEvent` | `read` | Get an event for a simulation run |
| `simulationRunEvents.listSimulationsEvents` | `paddle.api.simulationRunEvents.listSimulationsEvents` | `read` | List events for a simulation run |
| `simulationRunEvents.replay` | `paddle.api.simulationRunEvents.replay` | `destructive` | Replay an event for a simulation run |
| `simulationRuns.create` | `paddle.api.simulationRuns.create` | `destructive` | Create a run for a simulation |
| `simulationRuns.get` | `paddle.api.simulationRuns.get` | `read` | Get a run for a simulation |
| `simulationRuns.list` | `paddle.api.simulationRuns.list` | `read` | List runs for a simulation |
| `simulations.create` | `paddle.api.simulations.create` | `write` | Create a simulation |
| `simulations.get` | `paddle.api.simulations.get` | `read` | Get a simulation |
| `simulations.list` | `paddle.api.simulations.list` | `read` | List simulations |
| `simulations.update` | `paddle.api.simulations.update` | `write` | Update a simulation |
| `simulationTypes.list` | `paddle.api.simulationTypes.list` | `read` | List simulation types |
| `subscriptionHistory.list` | `paddle.api.subscriptionHistory.list` | `read` | List history for a subscription |
| `subscriptions.activate` | `paddle.api.subscriptions.activate` | `destructive` | Activate a trialing subscription |
| `subscriptions.cancel` | `paddle.api.subscriptions.cancel` | `destructive` | Cancel a subscription |
| `subscriptions.createSubscriptionCharge` | `paddle.api.subscriptions.createSubscriptionCharge` | `destructive` | Create a one-time charge for a subscription |
| `subscriptions.get` | `paddle.api.subscriptions.get` | `read` | Get a subscription |
| `subscriptions.getSubscriptionUpdatePaymentMethodTransaction` | `paddle.api.subscriptions.getSubscriptionUpdatePaymentMethodTransaction` | `destructive` | Get a transaction to update payment method |
| `subscriptions.list` | `paddle.api.subscriptions.list` | `read` | List subscriptions |
| `subscriptions.pause` | `paddle.api.subscriptions.pause` | `destructive` | Pause a subscription |
| `subscriptions.previewSubscriptionCharge` | `paddle.api.subscriptions.previewSubscriptionCharge` | `read` | Preview a one-time charge for a subscription |
| `subscriptions.previewSubscriptionUpdate` | `paddle.api.subscriptions.previewSubscriptionUpdate` | `read` | Preview an update to a subscription |
| `subscriptions.resume` | `paddle.api.subscriptions.resume` | `destructive` | Resume a paused subscription |
| `subscriptions.update` | `paddle.api.subscriptions.update` | `destructive` | Update a subscription |
| `transactions.create` | `paddle.api.transactions.create` | `destructive` | Create a transaction |
| `transactions.get` | `paddle.api.transactions.get` | `read` | Get a transaction |
| `transactions.list` | `paddle.api.transactions.list` | `read` | List transactions |
| `transactions.previewTransactionCreate` | `paddle.api.transactions.previewTransactionCreate` | `read` | Preview a transaction |
| `transactions.revise` | `paddle.api.transactions.revise` | `destructive` | Revise customer information on a billed or completed transaction |
| `transactions.update` | `paddle.api.transactions.update` | `destructive` | Update a transaction |
| `verifications.get` | `paddle.api.verifications.get` | `read` | Get a verification |
| `verifications.list` | `paddle.api.verifications.list` | `read` | List verifications |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/paddle

## License

Apache-2.0
