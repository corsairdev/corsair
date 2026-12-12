# @corsair-dev/thrivecart

Manage ThriveCart offers, transactions, subscriptions, affiliates and Learn students.

## Install

```bash
pnpm add @corsair-dev/thrivecart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.ping` | `thrivecart.api.accounts.ping` | `read` | Get information about the account that your API key or access token grants access to. No parameters are required for this endpoint. It's also useful to check the validity of your token. |
| `affiliates.approve` | `thrivecart.api.affiliates.approve` | `destructive` | Approve an affiliate for a pending application to a product or products. Note, if the application isn't already pending, no changes will be made. |
| `affiliates.create` | `thrivecart.api.affiliates.create` | `destructive` | Create a new affiliate in your account. You can optionally specify an affiliate_id key to set their preferred affiliate ID. Affiliate IDs are unique across the system, so this may be modified by the system to ensure uniqueness. If you do not specify any affiliate_id , we will generate one based on the user's name or email address. If the user already exists in the system and has an affiliate ID set already, your parameter will be ignored and their affiliate ID will not be modified. |
| `affiliates.delete` | `thrivecart.api.affiliates.delete` | `destructive` | Remove the identified affiliate from the connected account. |
| `affiliates.favorite` | `thrivecart.api.affiliates.favorite` | `write` | Mark an affiliate as a 'favorite' or VIP affiliate. |
| `affiliates.get` | `thrivecart.api.affiliates.get` | `read` | Return the information about a specific affiliate by their affiliate ID, their numeric user ID, or their email address. |
| `affiliates.register` | `thrivecart.api.affiliates.register` | `destructive` | Register an existing affiliate for a specific product or list of products. |
| `affiliates.reject` | `thrivecart.api.affiliates.reject` | `destructive` | Reject a pending affiliate application for each specified product. May notify the affiliate. |
| `affiliates.search` | `thrivecart.api.affiliates.search` | `read` | Search for affiliates by the product ID they're approved for, or by their name, email, or affiliate ID. |
| `affiliates.setCommissions` | `thrivecart.api.affiliates.setCommissions` | `destructive` | Specify a block of custom commissions for a specific affiliate and product they are promoting. This enables you to override the affiliate much like affiliate rules, and change how much, when, and how they get paid. See our example SDK for further examples and insight. |
| `affiliates.unfavorite` | `thrivecart.api.affiliates.unfavorite` | `write` | Remove the 'favorite' marker from an affiliate. |
| `bumps.get` | `thrivecart.api.bumps.get` | `read` | Get bump for the connected ThriveCart account. |
| `bumps.getPricing` | `thrivecart.api.bumps.getPricing` | `read` | Get bump price details for the connected ThriveCart account. |
| `bumps.list` | `thrivecart.api.bumps.list` | `read` | List bump offers for the connected ThriveCart account. |
| `customers.get` | `thrivecart.api.customers.get` | `read` | Read the full history of an individual customer and all of their purchases and subscriptions. |
| `customers.updateEmail` | `thrivecart.api.customers.updateEmail` | `destructive` | Update a customer's email address in your ThriveCart account. This affects all their orders and customer hub access associated with the customer. When the new email matches an existing customer in your account, explicit merge confirmation is required to prevent accidental data consolidation. |
| `downsells.get` | `thrivecart.api.downsells.get` | `read` | Get downsell for the connected ThriveCart account. |
| `downsells.getPricing` | `thrivecart.api.downsells.getPricing` | `read` | Get downsell price details for the connected ThriveCart account. |
| `downsells.list` | `thrivecart.api.downsells.list` | `read` | List downsells for the connected ThriveCart account. |
| `eventSubscriptions.create` | `thrivecart.api.eventSubscriptions.create` | `destructive` | Subscribe an endpoint to receive custom webhook notifications. Accepts JSON containing event , target_url and trigger_fields . Target URL You must have registered the beginning of your target URL with your app. For example, to receive events at https://mysite.com/webhook , you must register at least https://mysite.com within your app's URL settings or you will receive an error. Important : Unsubscribing is done by URL. As such, as highly recommend creating a unique URL for each subscription you create! Potential event values * (receives all events) order_payment_product (notified when a product is purchased) order_payment_bump (notified when a bump offer is purchased) order_payment_upsell (notified when an upsell is purchased) order_payment_downsell (notified when a downsell is purchased) order_payment_declined_product (notified when a purchase is declined) cart_abandoned (notified when a cart is abandoned) order_refund (notified when a refund is issused) order_rebill (notified on successful recurring payment) order_rebill_failed (notified when a recurring payment fails) order_rebill_cancelled (notified on subscription cancellation) order_rebill_completed (notified once all payments in a split pay have been completed) subscription_paused (notified when a subscription is paused) subscription_resumed (notified when a subscription is resumed) affiliate_created (notified when a new affiliate is created) affiliate_approved (notified when an affiliate is approved for a product) affiliate_rejected (notified when an affiliate is rejected from a product) affiliate_commission_earned (notified when an affiliate earns commission) affiliate_commission_payout (notified when an affiliate is paid some commission) affiliate_commission_refund (notified when an affiliate has commission clawed back) See the detailed documentation on our developer site to see examples and learn how to filter using trigger fields. |
| `eventSubscriptions.delete` | `thrivecart.api.eventSubscriptions.delete` | `destructive` | Unsubscribe an endpoint and no longer receive notifications to it. Important : As noted when creating an event subscription, we highly recommend using random and unique URLs for each subscription so that they are easily removable. |
| `products.get` | `thrivecart.api.products.get` | `read` | Get product for the connected ThriveCart account. |
| `products.getPricing` | `thrivecart.api.products.getPricing` | `read` | Get product price details for the connected ThriveCart account. |
| `products.list` | `thrivecart.api.products.list` | `read` | List products for the connected ThriveCart account. |
| `students.create` | `thrivecart.api.students.create` | `destructive` | Create a new student in your Learn account. Specify the student's email address (which they will use to sign in), and the numeric course ID to add them to. You will receive a key auto_signin_url which will either take them to set up their password for the first time (if they aren't a student of yours already), or to sign in to your course automatically. Students should be taken here immediately after creating their access. You may specify an array of tags to apply to them. You may also specify an order ID, purchase type and purchase ID to assign this relationship to a purchase of theirs. The system will then automatically cancel their membership if the corresponding subscription is cancelled (depending on your course settings). |
| `subscriptions.cancel` | `thrivecart.api.subscriptions.cancel` | `destructive` | Cancel a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer. |
| `subscriptions.pause` | `thrivecart.api.subscriptions.pause` | `destructive` | Pause a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer. Note that you can provide an optional timestamp to automatically resume the subscription on that date, or leave this blank to pause indefinitely. An auto-resume timestamp must be at least 24 hours from now. |
| `subscriptions.resume` | `thrivecart.api.subscriptions.resume` | `destructive` | Resume a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer. |
| `transactions.refund` | `thrivecart.api.transactions.refund` | `destructive` | Refund a specific transaction using the order ID and purchase reference pulled from either a Transaction search or the full history of a customer. The item reference is available in the order and identifies the line item to refund. |
| `transactions.search` | `thrivecart.api.transactions.search` | `read` | Search through transaction events and return the info about activity within your account. Events such as charges, rebills, refunds and cancellations will be included under the transaction_type key. |
| `upsells.get` | `thrivecart.api.upsells.get` | `read` | Get upsell for the connected ThriveCart account. |
| `upsells.getPricing` | `thrivecart.api.upsells.getPricing` | `read` | Get upsell price details for the connected ThriveCart account. |
| `upsells.list` | `thrivecart.api.upsells.list` | `read` | List upsells for the connected ThriveCart account. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/thrivecart

## License

Apache-2.0
