# @corsair-dev/okendo

Moderate Okendo reviews, answer customers, manage loyalty rewards and read survey and quiz responses.

## Install

```bash
pnpm add @corsair-dev/okendo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `customers.get` | `okendo.api.customers.get` | `read` | Retrieve a customer |
| `customers.listActivities` | `okendo.api.customers.listActivities` | `read` | List customer activities |
| `customers.listProfiles` | `okendo.api.customers.listProfiles` | `read` | List customer profiles |
| `customers.lookup` | `okendo.api.customers.lookup` | `read` | Look up a customer |
| `groups.create` | `okendo.api.groups.create` | `write` | Create a group |
| `groups.list` | `okendo.api.groups.list` | `read` | List groups |
| `loyalty.activateCustomer` | `okendo.api.loyalty.activateCustomer` | `destructive` | Activate a loyalty customer |
| `loyalty.adjustPoints` | `okendo.api.loyalty.adjustPoints` | `destructive` | Adjust a loyalty customers points |
| `loyalty.getCustomer` | `okendo.api.loyalty.getCustomer` | `read` | Retrieve a loyalty customer |
| `loyalty.listActiveCoupons` | `okendo.api.loyalty.listActiveCoupons` | `read` | List active coupons |
| `loyalty.listEarningRules` | `okendo.api.loyalty.listEarningRules` | `read` | List earning rules |
| `loyalty.listRedemptionRules` | `okendo.api.loyalty.listRedemptionRules` | `read` | List redemption rules |
| `loyalty.redeemReward` | `okendo.api.loyalty.redeemReward` | `destructive` | Redeem a reward |
| `loyalty.setMinimumVipTier` | `okendo.api.loyalty.setMinimumVipTier` | `destructive` | Set a loyalty customers minimum vip tier |
| `loyalty.trackProgress` | `okendo.api.loyalty.trackProgress` | `destructive` | Track achievement progress |
| `loyalty.triggerEarningRule` | `okendo.api.loyalty.triggerEarningRule` | `destructive` | Trigger a custom earning rule |
| `productBlocklist.append` | `okendo.api.productBlocklist.append` | `write` | Append to a product blocklist |
| `productBlocklist.delete` | `okendo.api.productBlocklist.delete` | `destructive` | Delete a product blocklist |
| `productBlocklist.get` | `okendo.api.productBlocklist.get` | `read` | Retrieve a product blocklist |
| `productBlocklist.set` | `okendo.api.productBlocklist.set` | `destructive` | Set a product blocklist |
| `questions.get` | `okendo.api.questions.get` | `read` | Retrieve a question |
| `questions.list` | `okendo.api.questions.list` | `read` | List questions |
| `quizzes.list` | `okendo.api.quizzes.list` | `read` | List quizzes |
| `quizzes.listResponses` | `okendo.api.quizzes.listResponses` | `read` | List quiz responses |
| `reviews.get` | `okendo.api.reviews.get` | `read` | Retrieve a review |
| `reviews.list` | `okendo.api.reviews.list` | `read` | List reviews |
| `reviews.reply` | `okendo.api.reviews.reply` | `destructive` | Reply to a review |
| `reviews.update` | `okendo.api.reviews.update` | `write` | Update a review |
| `subscriberBlocklist.append` | `okendo.api.subscriberBlocklist.append` | `write` | Append to a subscriber blocklist |
| `subscriberBlocklist.delete` | `okendo.api.subscriberBlocklist.delete` | `destructive` | Delete a subscriber blocklist |
| `subscriberBlocklist.get` | `okendo.api.subscriberBlocklist.get` | `read` | Retrieve a subscriber blocklist |
| `subscriberBlocklist.set` | `okendo.api.subscriberBlocklist.set` | `destructive` | Set a subscriber blocklist |
| `surveys.list` | `okendo.api.surveys.list` | `read` | List surveys |
| `surveys.listResponses` | `okendo.api.surveys.listResponses` | `read` | List survey responses |
| `tags.add` | `okendo.api.tags.add` | `write` | Add tags |
| `tags.list` | `okendo.api.tags.list` | `read` | List tags |
| `tags.remove` | `okendo.api.tags.remove` | `destructive` | Remove tags |
| `translations.update` | `okendo.api.translations.update` | `write` | Update translation settings |
| `webhookSubscriptions.delete` | `okendo.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook subscription |
| `webhookSubscriptions.get` | `okendo.api.webhookSubscriptions.get` | `read` | Retrieve a webhook subscription |
| `webhookSubscriptions.list` | `okendo.api.webhookSubscriptions.list` | `read` | List webhook subscriptions |
| `webhookSubscriptions.update` | `okendo.api.webhookSubscriptions.update` | `destructive` | Update a webhook subscription |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/okendo

## License

Apache-2.0
