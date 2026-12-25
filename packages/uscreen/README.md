# @corsair-dev/uscreen

Manage customers, access, subscriptions, groups and videos of a Uscreen store, and see what people watch.

## Install

```bash
pnpm add @corsair-dev/uscreen
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accesses.get` | `uscreen.api.accesses.get` | `read` | Read one access of a customer. |
| `accesses.grant` | `uscreen.api.accesses.grant` | `destructive` | Give a customer access to a product without a payment through Uscreen's checkout. The store's automations may email them unless skip_automations is true. |
| `accesses.list` | `uscreen.api.accesses.list` | `read` | List what a customer can watch: subscriptions, rentals, bought and free products. Pass nextPage as page for more, until it is missing. |
| `accesses.revoke` | `uscreen.api.accesses.revoke` | `destructive` | Take an access away from a customer at once. |
| `analytics.getWatchTime` | `uscreen.api.analytics.getWatchTime` | `read` | Add up the seconds watched, for a customer, a video or the whole store. |
| `analytics.listViews` | `uscreen.api.analytics.listViews` | `read` | List single views: who watched what, when, for how long and on which device. It covers the last six months unless you send from, and at most twelve. Pass nextPage as page for more, until it is missing. Uscreen allows 20 of these calls a minute. |
| `analytics.summarize` | `uscreen.api.analytics.summarize` | `read` | Count views and seconds watched for each customer and video in a period. It covers the last six months unless you send from. Pass nextPage as page for more, until it is missing. |
| `contents.get` | `uscreen.api.contents.get` | `read` | Read one video, collection or live event. |
| `contents.list` | `uscreen.api.contents.list` | `read` | List videos, collections and live events with their release stage and price. Pass nextPage as page for more, until it is missing. |
| `contents.publish` | `uscreen.api.contents.publish` | `destructive` | Publish a video, collection or live event, so that people see it now. For a live event, event_launch_datetime sets when it starts, and people can register. |
| `contents.schedule` | `uscreen.api.contents.schedule` | `destructive` | Publish a video or collection by itself at a later time. When it is public now, it is hidden until then, and you have to send schedule_published as true. For live events use contents.publish. |
| `contents.unpublish` | `uscreen.api.contents.unpublish` | `destructive` | Hide a video, collection or live event from everyone. |
| `customers.create` | `uscreen.api.customers.create` | `destructive` | Add a customer. Uscreen emails them an invitation unless skip_invite is true, and signs them up for news emails unless you send false for the two opted_in fields. Someone who is already a lead is updated. |
| `customers.createSignInLink` | `uscreen.api.customers.createSignInLink` | `destructive` | Make a link that signs its holder in as this customer. Give it to that customer only. |
| `customers.get` | `uscreen.api.customers.get` | `read` | Read one customer by ID or email address. |
| `customers.list` | `uscreen.api.customers.list` | `read` | List the customers of the store with their tags and whether they subscribe, 18 a page. Pass nextPage as page for more, until it is missing. |
| `customers.update` | `uscreen.api.customers.update` | `write` | Change a customer's name, custom fields or tags. Other tags stay. New tags are created, and the store's automations may email people with a tag. |
| `customers.updateAccount` | `uscreen.api.customers.updateAccount` | `destructive` | Change what a customer signs in with, their Stripe ID or which emails they get. tags replaces all their tags. unsubscribed_topic_ids only unsubscribes. |
| `emailTopics.list` | `uscreen.api.emailTopics.list` | `read` | List the email topics people can unsubscribe from, at most ten. |
| `groupMembers.add` | `uscreen.api.groupMembers.add` | `destructive` | Add someone to a group, which gives them its plan. A manager can manage the group. The store's automations may email them unless skip_automations is true. |
| `groupMembers.list` | `uscreen.api.groupMembers.list` | `read` | List the members of a group. Pass nextPage as page for more, until it is missing. |
| `groupMembers.remove` | `uscreen.api.groupMembers.remove` | `destructive` | Take someone out of a group, so they lose its plan. |
| `groups.create` | `uscreen.api.groups.create` | `destructive` | Create a group on a plan, billed to an email address. Without number_of_seats it has no limit. |
| `groups.delete` | `uscreen.api.groups.delete` | `destructive` | Delete a group. |
| `groups.list` | `uscreen.api.groups.list` | `read` | List the group subscriptions, with their seats. Groups are a paid add-on of Uscreen. Pass nextPage as page for more, until it is missing. |
| `invoices.get` | `uscreen.api.invoices.get` | `read` | Read one invoice. |
| `invoices.list` | `uscreen.api.invoices.list` | `read` | List invoices with amounts, discounts and taxes, 30 a page. Amounts are in the smallest unit of the currency, such as cents. Pass nextPage as page for more, until it is missing. total stops at 10,000. |
| `offers.get` | `uscreen.api.offers.get` | `read` | Read one offer. |
| `offers.list` | `uscreen.api.offers.list` | `read` | List the published plans, bundles and other offers. subscriptions.create and accesses.grant take their IDs. Pass nextPage as page for more, until it is missing. |
| `playlistItems.get` | `uscreen.api.playlistItems.get` | `read` | Read one item of a collection. |
| `playlistItems.list` | `uscreen.api.playlistItems.list` | `read` | List the videos and files inside a collection. |
| `subscriptions.cancel` | `uscreen.api.subscriptions.cancel` | `destructive` | Cancel the active subscription of a customer. It ends at once, not at the end of the billing period. Subscriptions bought through Apple, Google, Roku or Amazon cannot be canceled here. The result is null when they have none. |
| `subscriptions.create` | `uscreen.api.subscriptions.create` | `destructive` | Put a customer on a paid plan. Uscreen can charge them. Someone who never had a trial gets the free trial of the plan, unless you send with_manual_billing true or perform_action_at. The store's automations may email them unless skip_automations is true. |
| `subscriptions.get` | `uscreen.api.subscriptions.get` | `read` | Read the active subscription of a customer. The result is null when they have none. |
| `videos.get` | `uscreen.api.videos.get` | `read` | Read one video. |
| `videos.list` | `uscreen.api.videos.list` | `read` | List the videos of the store. Pass nextPage as page for more, until it is missing. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/uscreen

## License

Apache-2.0
