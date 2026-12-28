# @corsair-dev/kiwify

Read products, sales, affiliates, balances, payouts, installment plans and event participants in Kiwify, refund sales, request payouts, and manage affiliates and webhooks.

## Install

```bash
pnpm add @corsair-dev/kiwify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `kiwify.api.account.get` | `read` | Get the account with its companies. The id of a company is the legal_entity_id that balances and payouts use. |
| `affiliates.get` | `kiwify.api.affiliates.get` | `read` | Get one affiliate with commission and status. |
| `affiliates.list` | `kiwify.api.affiliates.list` | `read` | List affiliates, or find them by status, product or name. |
| `affiliates.update` | `kiwify.api.affiliates.update` | `destructive` | Set the commission and status of an affiliate. blocked and refused stop them from selling the product. Kiwify can email the affiliate about it. Sales already made keep their commission. |
| `balances.get` | `kiwify.api.balances.get` | `read` | Get the balance of one company of the account. |
| `balances.list` | `kiwify.api.balances.list` | `read` | Get the balance of the account: what can be paid out and what is still pending. |
| `installmentPlans.get` | `kiwify.api.installmentPlans.get` | `read` | Get one installment plan with the payments made and still to come. |
| `installmentPlans.list` | `kiwify.api.installmentPlans.list` | `read` | List installment plans (Parcelado Kiwify), by status, product, buyer or date. |
| `participants.list` | `kiwify.api.participants.list` | `read` | List the people with a ticket for an event, with check-ins and tickets left. |
| `payouts.create` | `kiwify.api.payouts.create` | `destructive` | Ask Kiwify to pay out money from the balance to your bank account. This is a request, not a payment: it can wait as pending_review while Kiwify looks at it by hand, and money leaves Monday to Saturday, 8:00 to 20:00. Each payout costs R$ 3.67, also one that fails. One from international sales costs US$ 1.00 and takes up to 4 working days. Balances under a CPF and a CNPJ are paid out separately, and this call does not say which one it takes, so read balances.list first. If a call fails, repeat it with the same idempotency_key: Kiwify then gives back the first payout. A new key makes a second one. |
| `payouts.get` | `kiwify.api.payouts.get` | `read` | Get one payout with its status. |
| `payouts.list` | `kiwify.api.payouts.list` | `read` | List payouts to your bank account. |
| `products.get` | `kiwify.api.products.get` | `read` | Get one product with its checkout links, offers, order bumps, plans, event dates and co-producers. |
| `products.list` | `kiwify.api.products.list` | `read` | List your products. |
| `sales.get` | `kiwify.api.sales.get` | `read` | Get one sale with buyer, payment, tracking and commissions. |
| `sales.getStats` | `kiwify.api.sales.getStats` | `read` | Get totals for a period: sales, net amount, approval, refund and chargeback rates. |
| `sales.list` | `kiwify.api.sales.list` | `read` | List sales between two dates, at most 90 days apart, by status, payment method, product or affiliate. view_full_sale_details adds payment, tracking and commissions. |
| `sales.refund` | `kiwify.api.sales.refund` | `destructive` | Refund a whole sale. No part of it, and no way back. The buyer loses access and gets an email, commissions of affiliates and co-producers are taken back, and a subscription it paid for ends with it, before its paid period is over. A sale paid by boleto needs pixKey: that refund costs R$ 3.67, takes up to 2 working days, and goes only to an account under the CPF of the purchase. Card and Pix cost nothing and can take up to a day to go through. The latest is 300 days after the sale for a card, 90 for boleto and Pix, and without enough balance it fails. sales.get shows the status. |
| `webhooks.create` | `kiwify.api.webhooks.create` | `destructive` | Send events, with details of buyers and orders, to an address. |
| `webhooks.delete` | `kiwify.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `kiwify.api.webhooks.get` | `read` | Get one webhook. Of its address only the server is shown, and the signing token is left out. |
| `webhooks.list` | `kiwify.api.webhooks.list` | `read` | List webhooks. Of each address only the server is shown, and the signing token is left out. |
| `webhooks.update` | `kiwify.api.webhooks.update` | `destructive` | Change a webhook. Give every value: Kiwify does not say what happens to those you leave out. A new token counts at once, and there is no time in which both work. |

## Auth

In Kiwify, open Apps, then API, and choose Criar API Key. On the right, select what the key may do: stats is needed to connect, webhooks to receive events, sales_refund to refund and financial for balances and payouts. Then copy the client ID, the client secret and the account ID.

## Webhooks

Handles 12 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kiwify

## License

Apache-2.0
