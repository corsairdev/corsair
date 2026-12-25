# @corsair-dev/helloasso

Use HelloAsso, the free payment platform of French associations: campaigns (events, memberships, donations, shops), orders, tickets, payments, refunds, payouts, checkouts and the public directory.

## Install

```bash
pnpm add @corsair-dev/helloasso
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkouts.create` | `helloasso.api.checkouts.create` | `write` | Make a payment page for an amount and get its redirectUrl. Nobody is charged until the payer pays there. A payment counts only once checkouts.get shows its order. |
| `checkouts.get` | `helloasso.api.checkouts.get` | `read` | Get a payment page, with its order once the payment is authorized. |
| `directory.searchForms` | `helloasso.api.directory.searchForms` | `read` | Search the public campaigns of all associations by name, place, type, date or tag. The key needs the directory right from HelloAsso. |
| `directory.searchOrganizations` | `helloasso.api.directory.searchOrganizations` | `read` | Search all associations in the public directory by name, place, category or tag. The key needs the directory right from HelloAsso. |
| `files.getAnswer` | `helloasso.api.files.getAnswer` | `read` | Get the file someone uploaded as an answer on a form. The id is in the custom fields of an item. |
| `forms.createEvent` | `helloasso.api.forms.createEvent` | `destructive` | Create an event with its prices. Only the type Event works. The web address is made from the title and cannot change. HelloAsso does not say whether the event is public at once: look at its state in forms.list. |
| `forms.get` | `helloasso.api.forms.get` | `read` | Get the public details of a campaign with its prices. |
| `forms.getStats` | `helloasso.api.forms.getStats` | `read` | Get the totals of a campaign. |
| `forms.list` | `helloasso.api.forms.list` | `read` | List the campaigns of an association, newest first. |
| `forms.listActivityTypes` | `helloasso.api.forms.listActivityTypes` | `read` | List the activity types a type of campaign can have. |
| `forms.listTypes` | `helloasso.api.forms.listTypes` | `read` | List which types of campaign an association has. |
| `forms.setState` | `helloasso.api.forms.setState` | `destructive` | Publish, hide or close a campaign: Public is found by search engines, Private works only with its link, Draft and Disabled are closed to payers. |
| `items.get` | `helloasso.api.items.get` | `read` | Get one sold item. |
| `items.listByForm` | `helloasso.api.items.listByForm` | `read` | List what was sold in a campaign, with the person each item is for. |
| `items.listByOrganization` | `helloasso.api.items.listByOrganization` | `read` | List what an association sold: tickets, memberships, donations and shop items, with the person each is for. |
| `orders.cancelFuturePayments` | `helloasso.api.orders.cancelFuturePayments` | `destructive` | Cancel the payments of an order that are still to come. Nothing is refunded. |
| `orders.get` | `helloasso.api.orders.get` | `read` | Get one order with its items, payer and payments. |
| `orders.getLinks` | `helloasso.api.orders.getLinks` | `destructive` | Get an order with the links and QR codes of its tickets, membership cards and receipts. Whoever has one can open it, or enter with it, so give them only to the payer or the person on the ticket. |
| `orders.listByForm` | `helloasso.api.orders.listByForm` | `read` | List the orders of a campaign. |
| `orders.listByOrganization` | `helloasso.api.orders.listByOrganization` | `read` | List the orders of an association. |
| `organizations.get` | `helloasso.api.organizations.get` | `read` | Get the public details of an association. |
| `organizations.listCategories` | `helloasso.api.organizations.listCategories` | `read` | List the official categories of associations. |
| `organizations.listLegalStatuses` | `helloasso.api.organizations.listLegalStatuses` | `read` | List the legal forms an association can have. |
| `organizations.listMine` | `helloasso.api.organizations.listMine` | `read` | List the associations this connection may manage, with the organizationSlug other operations take. |
| `partner.deleteNotifications` | `helloasso.api.partner.deleteNotifications` | `destructive` | Stop sending notifications of all linked associations to the partner address. |
| `partner.deleteOrganizationNotifications` | `helloasso.api.partner.deleteOrganizationNotifications` | `destructive` | Stop sending notifications of one association to its address. |
| `partner.get` | `helloasso.api.partner.get` | `read` | Get the partner account of this key, with its rights. Of its notification addresses only the server is shown. |
| `partner.listOrganizations` | `helloasso.api.partner.listOrganizations` | `read` | List the associations linked to this partner. The totals are always -1. |
| `partner.setDomain` | `helloasso.api.partner.setDomain` | `destructive` | Set the domain sign-ins may return to. Sign-ins that return to another domain stop working. |
| `partner.setNotifications` | `helloasso.api.partner.setNotifications` | `destructive` | Send the notifications of all linked associations to an address. It replaces the one that is set for that type. The reply has the signing key. |
| `partner.setOrganizationNotifications` | `helloasso.api.partner.setOrganizationNotifications` | `destructive` | Send the notifications of one association to an address. It replaces the one that is set for that type. The reply has the signing key. |
| `payments.get` | `helloasso.api.payments.get` | `read` | Get one payment. |
| `payments.listByForm` | `helloasso.api.payments.listByForm` | `read` | List the payments of a campaign. |
| `payments.listByOrganization` | `helloasso.api.payments.listByOrganization` | `read` | List the payments to an association. |
| `payments.refund` | `helloasso.api.payments.refund` | `destructive` | Refund a payment. Without amount the whole payment is refunded. The refund can still fail later: payments.get shows its state. HelloAsso may ask for a confirmation code of the administrator, and then the refund has to be made in HelloAsso itself. |
| `payouts.get` | `helloasso.api.payouts.get` | `read` | List the payments in one payout to the bank account of an association. payments.get gives the payout id as idCashOut. |
| `tags.get` | `helloasso.api.tags.get` | `read` | Get one internal tag, with how often it is used and what its campaigns collected when asked. |
| `tags.list` | `helloasso.api.tags.list` | `read` | List the public tags. |

## Auth

In HelloAsso, an administrator of the association opens Mon compte > Intégrations et API. The page shows the client ID and the client secret of the association. For the test environment helloasso-sandbox.com, use the keys made there and set Environment to sandbox.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/helloasso

## License

Apache-2.0
