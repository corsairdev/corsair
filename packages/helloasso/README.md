# @corsair-dev/helloasso

Use HelloAsso, the free payment platform of French associations: campaigns (events, memberships, donations, shops), orders, tickets, payments, refunds, payouts, checkouts and the public directory.

## Install

```bash
pnpm add @corsair-dev/helloasso
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkouts.create` | `helloasso.api.checkouts.create` | `write` | Make a payment page for an amount and get its redirectUrl. Nobody is charged until the payer pays there. A payment counts only once checkouts.get shows its order. Works with the key of an association or a partner sign-in. |
| `checkouts.get` | `helloasso.api.checkouts.get` | `read` | Get a payment page, with its order once the payment is authorized. Works with the key of an association or a partner sign-in. |
| `directory.searchForms` | `helloasso.api.directory.searchForms` | `read` | Search the public campaigns of all associations by name, place, type, date or tag. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `directory.searchOrganizations` | `helloasso.api.directory.searchOrganizations` | `read` | Search all associations in the public directory by name, place, category or tag. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `files.getAnswer` | `helloasso.api.files.getAnswer` | `read` | Get the file someone uploaded as an answer on a form. The id is in the custom fields of an item. Works with the key of an association or a partner sign-in. |
| `forms.createEvent` | `helloasso.api.forms.createEvent` | `destructive` | Create an event with its prices. Only the type Event works. The web address is made from the title and cannot change. HelloAsso does not say whether the event is public at once: look at its state in forms.list. generateTickets, generateMembershipCards and remindAbandonedCart decide who gets emails. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `forms.get` | `helloasso.api.forms.get` | `read` | Get the public details of a campaign with its prices. Works with the key of an association or a partner sign-in. |
| `forms.getStats` | `helloasso.api.forms.getStats` | `read` | Get the totals of a campaign. Works with the key of an association or a partner sign-in. |
| `forms.list` | `helloasso.api.forms.list` | `read` | List the campaigns of an association, newest first. Works with the key of an association or a partner sign-in. |
| `forms.listActivityTypes` | `helloasso.api.forms.listActivityTypes` | `read` | List the activity types a type of campaign can have. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `forms.listTypes` | `helloasso.api.forms.listTypes` | `read` | List which types of campaign an association has. Works with the key of an association or a partner sign-in. |
| `forms.setState` | `helloasso.api.forms.setState` | `destructive` | Publish, hide or close a campaign: Public is found by search engines, Private works only with its link, Draft and Disabled are closed to payers. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `items.get` | `helloasso.api.items.get` | `read` | Get one sold item. Works with the key of an association or a partner sign-in. |
| `items.listByForm` | `helloasso.api.items.listByForm` | `read` | List what was sold in a campaign, with the person each item is for. Works with the key of an association or a partner sign-in. |
| `items.listByOrganization` | `helloasso.api.items.listByOrganization` | `read` | List what an association sold: tickets, memberships, donations and shop items, with the person each is for. Works with the key of an association or a partner sign-in. |
| `orders.cancelFuturePayments` | `helloasso.api.orders.cancelFuturePayments` | `destructive` | Cancel the payments of an order that are still to come. Nothing is refunded. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `orders.get` | `helloasso.api.orders.get` | `read` | Get one order with its items, payer and payments. Works with the key of an association or a partner sign-in. |
| `orders.getLinks` | `helloasso.api.orders.getLinks` | `destructive` | Get an order with the links and QR codes of its tickets, membership cards and receipts. Whoever has one can open it, or enter with it, so give them only to the payer or the person on the ticket. Works with the key of an association or a partner sign-in. |
| `orders.listByForm` | `helloasso.api.orders.listByForm` | `read` | List the orders of a campaign. Works with the key of an association or a partner sign-in. |
| `orders.listByOrganization` | `helloasso.api.orders.listByOrganization` | `read` | List the orders of an association. Works with the key of an association or a partner sign-in. |
| `organizations.get` | `helloasso.api.organizations.get` | `read` | Get the public details of an association. Works with the key of an association or a partner sign-in. |
| `organizations.listCategories` | `helloasso.api.organizations.listCategories` | `read` | List the official categories of associations. Works with the key of an association or a partner sign-in. |
| `organizations.listLegalStatuses` | `helloasso.api.organizations.listLegalStatuses` | `read` | List the legal forms an association can have. Works with the key of an association or a partner sign-in. |
| `organizations.listMine` | `helloasso.api.organizations.listMine` | `read` | List the associations this connection may manage, with the organizationSlug other operations take. Works with the key of an association or a partner sign-in. |
| `partner.deleteNotifications` | `helloasso.api.partner.deleteNotifications` | `destructive` | Stop sending notifications of all linked associations to the partner address. Only with the key of a partner. |
| `partner.deleteOrganizationNotifications` | `helloasso.api.partner.deleteOrganizationNotifications` | `destructive` | Stop sending notifications of one association to its address. Only with a partner app, through the sign-in of the association. |
| `partner.get` | `helloasso.api.partner.get` | `read` | Get the partner account of this key, with its rights. Of its notification addresses only the server is shown. Only with the key of a partner. |
| `partner.listOrganizations` | `helloasso.api.partner.listOrganizations` | `read` | List the associations linked to this partner. The totals are always -1. Only with the key of a partner. |
| `partner.setDomain` | `helloasso.api.partner.setDomain` | `destructive` | Set the domain sign-ins may return to. Sign-ins that return to another domain stop working. Only with the key of a partner. |
| `partner.setNotifications` | `helloasso.api.partner.setNotifications` | `destructive` | Send the notifications of all linked associations to an address. It replaces the one that is set for that type, also one that Corsair set: its events stop then. The reply has the signing key. Only with the key of a partner. |
| `partner.setOrganizationNotifications` | `helloasso.api.partner.setOrganizationNotifications` | `destructive` | Send the notifications of one association to an address. It replaces the one that is set for that type, also one that Corsair set: its events stop then. The reply has the signing key. Only with a partner app, through the sign-in of the association. |
| `payments.get` | `helloasso.api.payments.get` | `read` | Get one payment with its refunds, also those that failed: a refund in refundOperations with the status Refused, Error, Aborted or Canceled gave no money back. The amount of a refund leaves out tip and insurance. Works with the key of an association or a partner sign-in. |
| `payments.listByForm` | `helloasso.api.payments.listByForm` | `read` | List the payments of a campaign. A payment taken with Tap to Pay has N/A as name and email. Works with the key of an association or a partner sign-in. |
| `payments.listByOrganization` | `helloasso.api.payments.listByOrganization` | `read` | List the payments to an association. A payment taken with Tap to Pay has N/A as name and email. Works with the key of an association or a partner sign-in. |
| `payments.refund` | `helloasso.api.payments.refund` | `destructive` | Refund a payment. Without amount the whole payment is refunded. Read state in the reply: Refused, Error, Aborted or Canceled means that no money went back. A refund can also fail later. Then payments.get shows the payment as Authorized again and the failed refund in refundOperations, while its items can stay Canceled. Payments taken with Tap to Pay cannot be refunded. HelloAsso may ask for a confirmation code of the administrator, and then the refund has to be made in HelloAsso itself. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. HelloAsso closed refunds for those keys in May 2026, so without one refund in HelloAsso itself. |
| `payouts.get` | `helloasso.api.payouts.get` | `read` | List the payments in one payout to the bank account of an association. payments.get gives the payout id as idCashOut. Works with the key of an association or a partner sign-in. |
| `tags.get` | `helloasso.api.tags.get` | `read` | Get one internal tag, with how often it is used and what its campaigns collected when asked. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. |
| `tags.list` | `helloasso.api.tags.list` | `read` | List the public tags. Works with the key of an association or a partner sign-in. |

## Auth

In HelloAsso, an administrator of the association opens Mon compte > Intégrations et API. The page shows the client ID and the client secret of the association. For the test environment helloasso-sandbox.com, use the keys made there and set Environment to sandbox.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helloasso

## License

Apache-2.0
