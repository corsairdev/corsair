# @corsair-dev/memberpress

Manage MemberPress members, memberships, subscriptions, transactions, access rules and coupons on your WordPress site.

## Install

```bash
pnpm add @corsair-dev/memberpress
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `coupons.create` | `memberpress.api.coupons.create` | `destructive` | Create a discount code that works right away unless you set a start. |
| `coupons.get` | `memberpress.api.coupons.get` | `read` | Get one coupon. |
| `coupons.list` | `memberpress.api.coupons.list` | `read` | List coupons. Set code to find one by its exact code. |
| `coupons.remove` | `memberpress.api.coupons.remove` | `destructive` | Delete a coupon. |
| `coupons.update` | `memberpress.api.coupons.update` | `destructive` | Change a coupon. valid_memberships replaces the whole list. |
| `events.get` | `memberpress.api.events.get` | `read` | Get one event with the record behind it. |
| `events.list` | `memberpress.api.events.list` | `read` | List what happened: sign-ins, signups, payments and more, with the record behind each. search matches the event name. |
| `groups.create` | `memberpress.api.groups.create` | `write` | Create an empty group. Its pricing page is public at once but shows nothing until a membership has this group. Use groups.update to let members switch between its memberships. |
| `groups.get` | `memberpress.api.groups.get` | `read` | Get one group. |
| `groups.list` | `memberpress.api.groups.list` | `read` | List membership groups. |
| `groups.remove` | `memberpress.api.groups.remove` | `destructive` | Delete a group and its pricing page for good. Its memberships stay. |
| `groups.update` | `memberpress.api.groups.update` | `destructive` | Change how a group works: its pricing page, or whether members can switch between its memberships. |
| `groups.updateText` | `memberpress.api.groups.updateText` | `write` | Edit the name, text or button styles of a group. |
| `members.create` | `memberpress.api.members.create` | `write` | Add a member who can sign in but has no membership yet. MemberPress emails them nothing, but it tells a connected mailing list about them, and that list can start emailing. An email that is already used is refused. The site's automations may message the member. |
| `members.createAndNotify` | `memberpress.api.members.createAndNotify` | `destructive` | Add a member and email them a password link, set their password, or put them on a membership at once with transaction. If MemberPress refuses the transaction, the member is still created and the reply doesn't say so. A refused one is not stored, so look for it with transactions.list and the new member ID. A connected mailing list hears about them too. The site's automations may message the member. |
| `members.get` | `memberpress.api.members.get` | `read` | Get one member with their active memberships, address, custom fields and recent payments. |
| `members.list` | `memberpress.api.members.list` | `read` | List members with their active memberships, address and recent payments. Search by email or username. |
| `members.remove` | `memberpress.api.members.remove` | `destructive` | Delete a member and their WordPress user for good. They lose all access. WordPress also removes what they wrote: posts and pages go to the trash, and other content is deleted. It does not cancel payments at the provider. |
| `members.update` | `memberpress.api.members.update` | `write` | Edit a member's name, address or custom fields. |
| `members.updateEmail` | `memberpress.api.members.updateEmail` | `destructive` | Change the email a member signs in with. WordPress emails the old address about it. A username can't be changed. |
| `memberships.create` | `memberpress.api.memberships.create` | `destructive` | Create a membership and publish it, so people can buy it at once. |
| `memberships.get` | `memberpress.api.memberships.get` | `read` | Get one membership with its price and terms. |
| `memberships.list` | `memberpress.api.memberships.list` | `read` | List memberships, the products people buy. Set group for one group. |
| `memberships.remove` | `memberpress.api.memberships.remove` | `destructive` | Delete a membership for good, without the trash. Nobody can buy it any more. It does not cancel payments at the provider. |
| `memberships.update` | `memberpress.api.memberships.update` | `destructive` | Change the price or terms of a membership. New buyers get them. |
| `memberships.updateText` | `memberpress.api.memberships.updateText` | `write` | Edit the name, button and pricing text of a membership. Price and terms stay. |
| `reminders.create` | `memberpress.api.reminders.create` | `destructive` | Create a reminder that emails members before or after something happens, such as 3 days before a subscription expires. It uses the default email text, which you edit in WordPress. |
| `reminders.get` | `memberpress.api.reminders.get` | `read` | Get one reminder. |
| `reminders.list` | `memberpress.api.reminders.list` | `read` | List reminder emails and what sets each one off. |
| `reminders.remove` | `memberpress.api.reminders.remove` | `destructive` | Delete a reminder. Those emails stop. |
| `reminders.update` | `memberpress.api.reminders.update` | `destructive` | Change when a reminder goes out. |
| `rules.create` | `memberpress.api.rules.create` | `destructive` | Protect content so only the memberships, members or roles you name can see it. It works right away. |
| `rules.get` | `memberpress.api.rules.get` | `read` | Get one access rule. |
| `rules.list` | `memberpress.api.rules.list` | `read` | List access rules, which decide who can see protected content. |
| `rules.remove` | `memberpress.api.rules.remove` | `destructive` | Delete an access rule. The content it protected opens to everyone unless another rule covers it. |
| `rules.update` | `memberpress.api.rules.update` | `destructive` | Change an access rule. Sending any authorized_ list with something in it replaces all four, so include everyone who should keep access. Empty lists change nothing, so use rules.remove to drop a rule. |
| `subscriptions.cancel` | `memberpress.api.subscriptions.cancel` | `destructive` | Cancel an active subscription at the payment provider. Access lasts until the paid time runs out. MemberPress reports success even when the provider can't cancel, so check that status in the reply is cancelled. The site's automations may message the member. |
| `subscriptions.create` | `memberpress.api.subscriptions.create` | `destructive` | Record a recurring subscription for a member. It charges nobody and gives no access by itself, so add a transaction too. The site's automations may message the member. |
| `subscriptions.expire` | `memberpress.api.subscriptions.expire` | `destructive` | End the access a subscription gave, now. It does not stop later payments, so cancel it as well. The site's automations may message the member. |
| `subscriptions.get` | `memberpress.api.subscriptions.get` | `read` | Get one subscription with its member and membership. |
| `subscriptions.list` | `memberpress.api.subscriptions.list` | `read` | List recurring subscriptions. Filter by member, membership, coupon or status. |
| `subscriptions.remove` | `memberpress.api.subscriptions.remove` | `destructive` | Delete a subscription and every transaction under it, for good. The member loses the access they gave, and the payment history goes too. It does not stop payments at the provider, so cancel it first. |
| `subscriptions.update` | `memberpress.api.subscriptions.update` | `destructive` | Correct what MemberPress stores about a subscription. Use subscriptions.cancel to stop the payments at the provider. The site's automations may message the member. |
| `transactions.create` | `memberpress.api.transactions.create` | `destructive` | Record a payment or give a member access to a membership. It charges nobody. Access starts when status is complete and ends at expires_at. Without expires_at it never ends. It can email a welcome or a receipt. The site's automations may message the member. |
| `transactions.get` | `memberpress.api.transactions.get` | `read` | Get one transaction with its member and membership. |
| `transactions.list` | `memberpress.api.transactions.list` | `read` | List payments and granted access. Filter by member, membership, subscription, coupon or status. |
| `transactions.refund` | `memberpress.api.transactions.refund` | `destructive` | Refund a completed payment through its gateway. The member loses the access it gave. A manual or free payment has no gateway and is refused. The site's automations may message the member. |
| `transactions.refundAndCancel` | `memberpress.api.transactions.refundAndCancel` | `destructive` | Refund a completed payment and cancel the subscription behind it. The cancellation happens first, so it stands even if the refund then fails. Read the subscription afterwards: MemberPress reports success even when the provider can't cancel. The site's automations may message the member. |
| `transactions.remove` | `memberpress.api.transactions.remove` | `destructive` | Delete a transaction. The access it gave ends, and no money goes back. |
| `transactions.update` | `memberpress.api.transactions.update` | `destructive` | Change a transaction. A new status or expires_at gives or ends access. Setting status to refunded sends no money back, so use transactions.refund for that. The site's automations may message the member. |
| `webhooks.create` | `memberpress.api.webhooks.create` | `destructive` | Send an event, or all of them, to an address of yours. Payloads hold member details. Keep the ID, because MemberPress has no call that lists webhooks. |
| `webhooks.remove` | `memberpress.api.webhooks.remove` | `destructive` | Stop sending events to an address, by the ID webhooks.create returned. |

## Auth

Turn on the Developer Tools add-on in WordPress, then open MemberPress → Developer and copy the API key. The add-on comes with the higher MemberPress plans.

## Webhooks

Handles 44 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/memberpress

## License

Apache-2.0
