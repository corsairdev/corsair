# @corsair-dev/whop

Manage Whop products, memberships, payments, invoices, shipping, and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/whop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkoutConfigurations.create` | `whop.api.checkoutConfigurations.create` | `destructive` | Create a checkout configuration. API key scope checkout_configuration:create. |
| `checkoutConfigurations.delete` | `whop.api.checkoutConfigurations.delete` | `destructive` | Delete a checkout configuration. API key scope checkout_configuration:delete. |
| `checkoutConfigurations.get` | `whop.api.checkoutConfigurations.get` | `read` | Retrieve a checkout configuration. |
| `checkoutConfigurations.list` | `whop.api.checkoutConfigurations.list` | `read` | List checkout configurations. API key scope checkout_configuration:basic:read. |
| `invoices.charge` | `whop.api.invoices.charge` | `destructive` | Charge Invoice. API key scope payment:charge. |
| `invoices.create` | `whop.api.invoices.create` | `destructive` | Create Invoice. API key scope invoice:create or payment:charge. |
| `invoices.delete` | `whop.api.invoices.delete` | `destructive` | Delete Invoice. API key scope invoice:update or payment:charge or invoice:create. |
| `invoices.get` | `whop.api.invoices.get` | `read` | Retrieve Invoice. API key scope payment:basic:read. |
| `invoices.issue` | `whop.api.invoices.issue` | `destructive` | Issue Invoice. API key scope payment:charge. |
| `invoices.list` | `whop.api.invoices.list` | `read` | List Invoices. API key scope payment:basic:read. |
| `invoices.listInvoiceSends` | `whop.api.invoices.listInvoiceSends` | `read` | List Invoice Sends. API key scope payment:basic:read. |
| `invoices.markInvoiceUncollectible` | `whop.api.invoices.markInvoiceUncollectible` | `destructive` | Mark Invoice Uncollectible. API key scope payment:charge. |
| `invoices.send` | `whop.api.invoices.send` | `destructive` | Send Invoice. API key scope invoice:update or invoice:create or payment:charge. |
| `invoices.unschedule` | `whop.api.invoices.unschedule` | `destructive` | Cancel Scheduled Send. API key scope invoice:update or invoice:create or payment:charge. |
| `invoices.update` | `whop.api.invoices.update` | `destructive` | Update Invoice. API key scope invoice:update or invoice:create or payment:charge. |
| `invoices.void` | `whop.api.invoices.void` | `destructive` | Void Invoice. API key scope payment:charge. |
| `members.create` | `whop.api.members.create` | `write` | Create Member. API key scope member:manage. |
| `members.createMemberNote` | `whop.api.members.createMemberNote` | `write` | Create Member Note. API key scope member:manage. |
| `members.deleteMemberNote` | `whop.api.members.deleteMemberNote` | `destructive` | Delete Member Note. API key scope member:manage. |
| `members.get` | `whop.api.members.get` | `read` | Retrieve Member. API key scope member:basic:read. |
| `members.list` | `whop.api.members.list` | `read` | List Members. API key scope member:basic:read. |
| `members.listMemberLogs` | `whop.api.members.listMemberLogs` | `read` | List Member Logs. API key scope member:basic:read. |
| `members.listMemberNotes` | `whop.api.members.listMemberNotes` | `read` | List Member Notes. API key scope member:basic:read. |
| `members.unsubscribe` | `whop.api.members.unsubscribe` | `destructive` | Unsubscribe Member. |
| `members.update` | `whop.api.members.update` | `write` | Update Member. API key scope member:manage or user:notifications:update. |
| `memberships.applyPromoCode` | `whop.api.memberships.applyPromoCode` | `destructive` | Apply Promo Code to Membership. API key scope member:manage or membership:cancel. |
| `memberships.assignAffiliate` | `whop.api.memberships.assignAffiliate` | `destructive` | Assign Affiliate to Membership. API key scope member:manage + affiliate:update. |
| `memberships.cancel` | `whop.api.memberships.cancel` | `destructive` | Cancel Membership. API key scope membership:cancel or member:manage. |
| `memberships.changeVariant` | `whop.api.memberships.changeVariant` | `destructive` | Change Membership Variant. API key scope member:manage. |
| `memberships.extend` | `whop.api.memberships.extend` | `destructive` | Extend Membership. API key scope member:manage. |
| `memberships.get` | `whop.api.memberships.get` | `read` | Retrieve Membership. API key scope member:basic:read. |
| `memberships.invite` | `whop.api.memberships.invite` | `destructive` | Invite to a Membership. API key scope membership:create. |
| `memberships.list` | `whop.api.memberships.list` | `read` | List Memberships. API key scope member:basic:read. |
| `memberships.pause` | `whop.api.memberships.pause` | `destructive` | Pause Membership. API key scope member:manage. |
| `memberships.reactivate` | `whop.api.memberships.reactivate` | `destructive` | Reactivate Membership. API key scope member:manage. |
| `memberships.resume` | `whop.api.memberships.resume` | `destructive` | Resume Membership. API key scope member:manage. |
| `memberships.resyncAccess` | `whop.api.memberships.resyncAccess` | `destructive` | Resync Membership Access. API key scope membership:resync_access. |
| `memberships.update` | `whop.api.memberships.update` | `destructive` | Update Membership. API key scope member:manage or membership:cancel or member:payment_methods:manage. |
| `payments.attachBuyer` | `whop.api.payments.attachBuyer` | `destructive` | Attach a buyer to an in-person payment. |
| `payments.capture` | `whop.api.payments.capture` | `destructive` | Capture payment. |
| `payments.create` | `whop.api.payments.create` | `destructive` | Create Payment. API key scope payment:charge. |
| `payments.get` | `whop.api.payments.get` | `read` | Retrieve Payment. API key scope payment:basic:read. |
| `payments.list` | `whop.api.payments.list` | `read` | List Payments. API key scope payment:basic:read. |
| `payments.listPaymentFees` | `whop.api.payments.listPaymentFees` | `read` | List Payment Fees. API key scope payment:basic:read. |
| `payments.refund` | `whop.api.payments.refund` | `destructive` | Refund Payment. API key scope payment:manage. |
| `payments.retrievePaymentSummary` | `whop.api.payments.retrievePaymentSummary` | `read` | Retrieve Payment Summary. API key scope payment:basic:read. |
| `payments.retry` | `whop.api.payments.retry` | `destructive` | Retry Payment. API key scope payment:manage. |
| `payments.update` | `whop.api.payments.update` | `destructive` | Update Payment. API key scope payment:manage. |
| `payments.void` | `whop.api.payments.void` | `destructive` | Void Payment. API key scope payment:manage. |
| `plans.calculatePlanTax` | `whop.api.plans.calculatePlanTax` | `read` | Calculate Tax. API key scope plan:basic:read. |
| `plans.create` | `whop.api.plans.create` | `destructive` | Create Plan. API key scope plan:create. |
| `plans.delete` | `whop.api.plans.delete` | `destructive` | Delete Plan. API key scope plan:delete. |
| `plans.get` | `whop.api.plans.get` | `read` | Retrieve Plan. |
| `plans.list` | `whop.api.plans.list` | `read` | List Plans. |
| `plans.update` | `whop.api.plans.update` | `destructive` | Update Plan. API key scope plan:update. |
| `products.create` | `whop.api.products.create` | `write` | Create Product. API key scope access_pass:create. |
| `products.delete` | `whop.api.products.delete` | `destructive` | Delete Product. API key scope access_pass:delete. |
| `products.get` | `whop.api.products.get` | `read` | Retrieve Product. |
| `products.list` | `whop.api.products.list` | `read` | List Products. |
| `products.publish` | `whop.api.products.publish` | `write` | Publish Product. API key scope access_pass:update. |
| `products.unpublish` | `whop.api.products.unpublish` | `destructive` | Unpublish Product. API key scope access_pass:update. |
| `products.update` | `whop.api.products.update` | `write` | Update Product. API key scope access_pass:update. |
| `promoCodes.activate` | `whop.api.promoCodes.activate` | `destructive` | Activate Promo Code. API key scope promo_code:update. |
| `promoCodes.create` | `whop.api.promoCodes.create` | `destructive` | Create Promo Code. API key scope promo_code:create. |
| `promoCodes.deactivate` | `whop.api.promoCodes.deactivate` | `destructive` | Deactivate Promo Code. API key scope promo_code:update. |
| `promoCodes.delete` | `whop.api.promoCodes.delete` | `destructive` | Delete Promo Code. API key scope promo_code:delete. |
| `promoCodes.get` | `whop.api.promoCodes.get` | `read` | Retrieve Promo Code. API key scope promo_code:basic:read. |
| `promoCodes.list` | `whop.api.promoCodes.list` | `read` | List Promo Codes. API key scope promo_code:basic:read. |
| `refunds.get` | `whop.api.refunds.get` | `read` | Retrieve Refund. API key scope payment:basic:read. |
| `refunds.list` | `whop.api.refunds.list` | `read` | List Refunds. API key scope payment:basic:read. |
| `shipments.create` | `whop.api.shipments.create` | `destructive` | Create Shipment. API key scope shipment:create. |
| `shipments.get` | `whop.api.shipments.get` | `read` | Retrieve Shipment. API key scope shipment:basic:read. |
| `shipments.list` | `whop.api.shipments.list` | `read` | List Shipments. API key scope shipment:basic:read. |
| `shipments.lookup` | `whop.api.shipments.lookup` | `read` | Look Up Shipment. |
| `shipments.update` | `whop.api.shipments.update` | `destructive` | Update Shipment. API key scope shipment:create. |
| `subscriptions.create` | `whop.api.subscriptions.create` | `destructive` | Create Webhook. API key scope developer:manage_webhook. |
| `subscriptions.delete` | `whop.api.subscriptions.delete` | `destructive` | Delete Webhook. API key scope developer:manage_webhook. |
| `subscriptions.get` | `whop.api.subscriptions.get` | `read` | Retrieve Webhook. API key scope developer:manage_webhook. |
| `subscriptions.list` | `whop.api.subscriptions.list` | `read` | List Webhooks. API key scope developer:manage_webhook. |
| `subscriptions.update` | `whop.api.subscriptions.update` | `destructive` | Update Webhook. API key scope developer:manage_webhook. |

## Auth

Use `managed` for one-click sign-in when enabled in Hub, `oauth_2` for your own app, or `api_key` (the default) for an existing token. Register `https://auth.corsair.dev/oauth/callback` for Hub sign-in with your own app.

For `oauth_2`, register a Whop dashboard app and enable `oauth:token_exchange`. Use Hub for the authorization code exchange. Whop requires PKCE S256 and a JSON token request. Both OAuth modes use production. To use the sandbox, choose `api_key`.

Sign-in identifies a user. Ask the user which Whop account to use and pass its `biz_…` ID as `account_id` on operations that take one. For webhook delivery also store that ID in `whop_account_id` and the signing secret in `whop_webhook_secret`.

Use `api_key` for `memberships.invite` and `subscriptions.list`, `subscriptions.get`, `subscriptions.create`, `subscriptions.update` and `subscriptions.delete`. Whop’s OAuth discovery omits their permissions, `membership:create` and `developer:manage_webhook`.

Enable these scopes in your app.

`openid profile checkout_configuration:basic:read checkout_configuration:create checkout_configuration:delete payment:basic:read payment:charge payment:manage member:basic:read member:manage affiliate:update membership:resync_access plan:basic:read plan:create plan:delete plan:update access_pass:basic:read access_pass:create access_pass:delete access_pass:update promo_code:basic:read promo_code:create promo_code:delete promo_code:update shipment:basic:read shipment:create`

## Webhooks

Handles 29 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/whop

## License

Apache-2.0
