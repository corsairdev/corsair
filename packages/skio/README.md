# @corsair-dev/skio

Read Skio orders, subscriptions and products, change subscriptions and export paginated store data.

## Install

```bash
pnpm add @corsair-dev/skio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `exports.orders` | `skio.api.exports.orders` | `read` | Export orders with pagination and filtering |
| `exports.products` | `skio.api.exports.products` | `read` | Export products with pagination and filtering |
| `exports.storefrontUsers` | `skio.api.exports.storefrontUsers` | `read` | Export storefront users with pagination and filtering |
| `exports.subscriptions` | `skio.api.exports.subscriptions` | `read` | Export subscriptions with pagination and filtering |
| `mutations.addProductVariantToSellingPlanGroup` | `skio.api.mutations.addProductVariantToSellingPlanGroup` | `destructive` | Run addProductVariantToSellingPlanGroup in Skio |
| `mutations.addSubscriptionLine` | `skio.api.mutations.addSubscriptionLine` | `destructive` | Run addSubscriptionLine in Skio |
| `mutations.addSubscriptionLineBulk` | `skio.api.mutations.addSubscriptionLineBulk` | `destructive` | Run addSubscriptionLineBulk in Skio |
| `mutations.applyDiscountCode` | `skio.api.mutations.applyDiscountCode` | `destructive` | Run applyDiscountCode in Skio |
| `mutations.cancelSubscription` | `skio.api.mutations.cancelSubscription` | `destructive` | Run cancelSubscription in Skio |
| `mutations.createSubscription` | `skio.api.mutations.createSubscription` | `destructive` | Run createSubscription in Skio |
| `mutations.pauseSubscription` | `skio.api.mutations.pauseSubscription` | `destructive` | Run pauseSubscription in Skio |
| `mutations.reactivateSubscription` | `skio.api.mutations.reactivateSubscription` | `destructive` | Run reactivateSubscription in Skio |
| `mutations.removeProductVariantFromSellingPlanGroup` | `skio.api.mutations.removeProductVariantFromSellingPlanGroup` | `destructive` | Run removeProductVariantFromSellingPlanGroup in Skio |
| `mutations.setCommitmentOffer` | `skio.api.mutations.setCommitmentOffer` | `destructive` | Run setCommitmentOffer in Skio |
| `mutations.setDeliveryPriceOverride` | `skio.api.mutations.setDeliveryPriceOverride` | `destructive` | Run setDeliveryPriceOverride in Skio |
| `mutations.shipNow` | `skio.api.mutations.shipNow` | `destructive` | Run shipNow in Skio |
| `mutations.skipSubscription` | `skio.api.mutations.skipSubscription` | `destructive` | Run skipSubscription in Skio |
| `mutations.subscriptionEditInterval` | `skio.api.mutations.subscriptionEditInterval` | `destructive` | Run subscriptionEditInterval in Skio |
| `mutations.subscriptionUpdatePaymentMethod` | `skio.api.mutations.subscriptionUpdatePaymentMethod` | `destructive` | Run subscriptionUpdatePaymentMethod in Skio |
| `mutations.swapSubscriptionProductVariants` | `skio.api.mutations.swapSubscriptionProductVariants` | `destructive` | Run swapSubscriptionProductVariants in Skio |
| `mutations.unpauseSubscription` | `skio.api.mutations.unpauseSubscription` | `destructive` | Run unpauseSubscription in Skio |
| `mutations.updateDynamicBoxSubscription` | `skio.api.mutations.updateDynamicBoxSubscription` | `destructive` | Run updateDynamicBoxSubscription in Skio |
| `mutations.updateNextBillingDate` | `skio.api.mutations.updateNextBillingDate` | `destructive` | Run updateNextBillingDate in Skio |
| `mutations.updateSiteByPk` | `skio.api.mutations.updateSiteByPk` | `destructive` | Run updateSiteByPk in Skio |
| `mutations.updateSubscription` | `skio.api.mutations.updateSubscription` | `destructive` | Run updateSubscription in Skio |
| `mutations.updateSubscriptionLine` | `skio.api.mutations.updateSubscriptionLine` | `destructive` | Run updateSubscriptionLine in Skio |
| `mutations.updateSubscriptionLineBulk` | `skio.api.mutations.updateSubscriptionLineBulk` | `destructive` | Run updateSubscriptionLineBulk in Skio |
| `mutations.updateSubscriptionNote` | `skio.api.mutations.updateSubscriptionNote` | `destructive` | Run updateSubscriptionNote in Skio |
| `mutations.updateSubscriptionShippingAddress` | `skio.api.mutations.updateSubscriptionShippingAddress` | `destructive` | Run updateSubscriptionShippingAddress in Skio |
| `queries.addressByPk` | `skio.api.queries.addressByPk` | `read` | Read AddressByPk in Skio |
| `queries.addresses` | `skio.api.queries.addresses` | `read` | Read Addresses in Skio |
| `queries.discountByPk` | `skio.api.queries.discountByPk` | `read` | Read DiscountByPk in Skio |
| `queries.getCustomerCreditBalance` | `skio.api.queries.getCustomerCreditBalance` | `read` | Read getCustomerCreditBalance in Skio |
| `queries.getDailyRevenueMetrics` | `skio.api.queries.getDailyRevenueMetrics` | `read` | Read getDailyRevenueMetrics in Skio |
| `queries.orderByPk` | `skio.api.queries.orderByPk` | `read` | Read OrderByPk in Skio |
| `queries.orderLineItems` | `skio.api.queries.orderLineItems` | `read` | Read OrderLineItems in Skio |
| `queries.orders` | `skio.api.queries.orders` | `read` | Read Orders in Skio |
| `queries.policies` | `skio.api.queries.policies` | `read` | Read Policies in Skio |
| `queries.policyByPk` | `skio.api.queries.policyByPk` | `read` | Read PolicyByPk in Skio |
| `queries.pricingPolicies` | `skio.api.queries.pricingPolicies` | `read` | Read PricingPolicies in Skio |
| `queries.pricingPolicyByPk` | `skio.api.queries.pricingPolicyByPk` | `read` | Read PricingPolicyByPk in Skio |
| `queries.productByPk` | `skio.api.queries.productByPk` | `read` | Read ProductByPk in Skio |
| `queries.products` | `skio.api.queries.products` | `read` | Read Products in Skio |
| `queries.productVariantByPk` | `skio.api.queries.productVariantByPk` | `read` | Read ProductVariantByPk in Skio |
| `queries.productVariants` | `skio.api.queries.productVariants` | `read` | Read ProductVariants in Skio |
| `queries.siteByPk` | `skio.api.queries.siteByPk` | `read` | Read SiteByPk in Skio |
| `queries.storefrontUsers` | `skio.api.queries.storefrontUsers` | `read` | Read StorefrontUsers in Skio |
| `queries.subscriptionByPk` | `skio.api.queries.subscriptionByPk` | `read` | Read SubscriptionByPk in Skio |
| `queries.subscriptionLines` | `skio.api.queries.subscriptionLines` | `read` | Read SubscriptionLines in Skio |
| `queries.subscriptions` | `skio.api.queries.subscriptions` | `read` | Read Subscriptions in Skio |
| `queries.surpriseDelightSessions` | `skio.api.queries.surpriseDelightSessions` | `read` | Read SurpriseDelightSessions in Skio |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/skio

## License

Apache-2.0
