# @corsair-dev/memberful

Look up Memberful members, subscriptions and orders, manage access and renewals, and create coupons.

## Install

```bash
pnpm add @corsair-dev/memberful
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `memberful.api.activities.list` | `read` | List what happened in the account: purchases, renewals, failed payments, refunds, free signups and cancellations. One type per call. Pass pageInfo.endCursor as after for the next page. |
| `coupons.create` | `memberful.api.coupons.create` | `destructive` | Create a discount code that works right away. |
| `coupons.createMany` | `memberful.api.coupons.createMany` | `destructive` | Create many codes that share an existing coupon's discount and limits. Copy discountId from the Edit coupon page in the dashboard: the API doesn't return it, and the id of a coupon is not it. Codes that failed come back in errors, and the rest work right away. |
| `coupons.list` | `memberful.api.coupons.list` | `read` | List coupons with their discount, limits and the plans they cover. Pass pageInfo.endCursor as after for the next page. |
| `coupons.remove` | `memberful.api.coupons.remove` | `destructive` | Delete a coupon by its code. |
| `downloads.get` | `memberful.api.downloads.get` | `read` | Get one download. Returns null when none has this ID. |
| `downloads.list` | `memberful.api.downloads.list` | `read` | List downloads that members can buy or get with a plan. |
| `members.create` | `memberful.api.members.create` | `write` | Add a member with Memberful's welcome and password emails off and no free access. Use members.invite for those, or subscriptions.create to give them a plan. The account's automations may message the member. |
| `members.get` | `memberful.api.members.get` | `read` | Get one member with their subscriptions. Returns null when no member has this ID. |
| `members.getByEmail` | `memberful.api.members.getByEmail` | `read` | Find a member by their exact email, with their subscriptions. Returns null when nobody has it. |
| `members.invite` | `memberful.api.members.invite` | `destructive` | Add a member and email them a welcome or password link, set their password, or open everything to them for free. The account's automations may message the member. |
| `members.list` | `memberful.api.members.list` | `read` | List members with contact details, spend and metadata. Filter by state for those with or without an active subscription. Pass pageInfo.endCursor as after for the next page. |
| `members.remove` | `memberful.api.members.remove` | `destructive` | Delete a member for good. |
| `members.update` | `memberful.api.members.update` | `write` | Edit a member's name, phone, address, metadata or tracking values. Only the fields you send change. |
| `members.updateAccess` | `memberful.api.members.updateAccess` | `destructive` | Change how a member signs in (email, username, password) or whether everything is open to them for free. |
| `orders.get` | `memberful.api.orders.get` | `read` | Get one order by its UUID. Returns null when none has it. |
| `orders.list` | `memberful.api.orders.list` | `read` | List orders with what was bought, the total, tax, coupon and status. Filter by when they were made. Pass pageInfo.endCursor as after for the next page. |
| `passes.get` | `memberful.api.passes.get` | `read` | Get one pass. Returns null when none has this ID. |
| `passes.list` | `memberful.api.passes.list` | `read` | List passes, which the dashboard calls plans. A pass decides what a member can open. |
| `plans.get` | `memberful.api.plans.get` | `read` | Get one price. Returns null when none has this ID. |
| `plans.list` | `memberful.api.plans.list` | `read` | List prices, each with the pass (the dashboard plan) it belongs to. |
| `subscriptions.addCoupon` | `memberful.api.subscriptions.addCoupon` | `destructive` | Put a coupon on a subscription. It replaces any coupon already there and restarts its redemption count. |
| `subscriptions.changeExpiration` | `memberful.api.subscriptions.changeExpiration` | `destructive` | Move a subscription's expiry or next renewal. It can end access early or delay a payment. The account's automations may message the member. |
| `subscriptions.create` | `memberful.api.subscriptions.create` | `destructive` | Give a member a plan. It opens access at once, and chargeMember charges them the plan price. The account's automations may message the member. |
| `subscriptions.get` | `memberful.api.subscriptions.get` | `read` | Get one subscription. expiresAt is null for lifetime plans. Returns null when none has this ID. |
| `subscriptions.list` | `memberful.api.subscriptions.list` | `read` | List subscriptions with their member, plan, renewal and expiry. Pass pageInfo.endCursor as after for the next page. |
| `subscriptions.listMembers` | `memberful.api.subscriptions.listMembers` | `read` | List who shares a group subscription, and whether each is the owner, the payer or a member. Pass pageInfo.endCursor as after for the next page. |
| `subscriptions.remove` | `memberful.api.subscriptions.remove` | `destructive` | Delete a subscription for good and end its access. It doesn't refund anything. The account's automations may message the member. |
| `subscriptions.setAutoRenew` | `memberful.api.subscriptions.setAutoRenew` | `destructive` | Turn automatic renewal on or off. On means Memberful charges the member at the next renewal. Off lets the plan run out. The account's automations may message the member. |

## Auth

Open Settings → Custom applications in Memberful, add an application and copy its API key. The account address is the one ending in .memberful.com, even if you use your own domain.

## Webhooks

Handles 22 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/memberful

## License

Apache-2.0
