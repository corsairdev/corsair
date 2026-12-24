# @corsair-dev/sumup

Read sales, reconcile payouts, manage customers and take payments with SumUp.

## Install

```bash
pnpm add @corsair-dev/sumup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checkouts.create` | `sumup.api.checkouts.create` | `destructive` | Create an unpaid checkout. The amount is in major currency units, such as 5.00 for EUR 5.00. Use a unique reference. Setting return_url sends payment updates to that address. OAuth requires payments or checkouts.write. |
| `checkouts.deactivate` | `sumup.api.checkouts.deactivate` | `destructive` | Deactivate a pending checkout. It can no longer accept payment. OAuth requires payments or checkouts.write. |
| `checkouts.get` | `sumup.api.checkouts.get` | `read` | Retrieve a checkout. OAuth requires payments or checkouts.read. |
| `checkouts.list` | `sumup.api.checkouts.list` | `read` | Find checkouts by checkout_reference. Use the reference supplied when you created the checkout. OAuth requires payments or checkouts.read. |
| `checkouts.prepare` | `sumup.api.checkouts.prepare` | `write` | Prepare an unpaid checkout without callback addresses. The amount is in major currency units, such as 5.00 for EUR 5.00. This does not take payment. Requires payments or checkouts.write. |
| `checkouts.process` | `sumup.api.checkouts.process` | `destructive` | Charge a checkout using a saved payment instrument and customer ID, wallet or supported local method. A next_step requires customer action. CHECKOUT_PROCESSED means an earlier attempt finished, so read checkouts.get for its result. Verify with checkouts.get before another attempt. OAuth requires payments or checkouts.write. |
| `checkouts.update` | `sumup.api.checkouts.update` | `destructive` | Edit a pending checkout. Price, currency, customer and expiration changes affect the payment request. OAuth requires payments or checkouts.write. |
| `customers.create` | `sumup.api.customers.create` | `write` | Create a customer with your own unique customer_id for future payments. OAuth requires payment_instruments or customers.write. |
| `customers.deactivateInstrument` | `sumup.api.customers.deactivateInstrument` | `destructive` | Deactivate a saved card using the token from customers.listInstruments. Future payments with it will fail. OAuth requires payment_instruments or customers.write. |
| `customers.get` | `sumup.api.customers.get` | `read` | Retrieve a customer using the customer_id your integration assigned at creation. OAuth requires payment_instruments or customers.read. |
| `customers.listInstruments` | `sumup.api.customers.listInstruments` | `read` | List saved payment instruments for your customer_id. Keep payment tokens private and use them only for this customer. OAuth requires payment_instruments or customers.read. |
| `customers.update` | `sumup.api.customers.update` | `destructive` | Replace customer personal details. Include the fields you want to keep. OAuth requires payment_instruments or customers.write. |
| `members.create` | `sumup.api.members.create` | `destructive` | Add a member and grant the requested roles. May send an invitation to the supplied email. OAuth requires user.subaccounts or members.write. |
| `members.get` | `sumup.api.members.get` | `read` | Retrieve a member. OAuth requires user.subaccounts or members.read. |
| `members.list` | `sumup.api.members.list` | `read` | List members. OAuth requires user.subaccounts or members.read. |
| `members.remove` | `sumup.api.members.remove` | `destructive` | Remove the member and revoke access to this merchant. OAuth requires user.subaccounts or members.write. |
| `members.update` | `sumup.api.members.update` | `destructive` | Change member access or managed user details. Supply complete role and metadata sets to preserve existing values. OAuth requires user.subaccounts or members.write. |
| `memberships.list` | `sumup.api.memberships.list` | `read` | List your merchant and organization memberships. Use a merchant resource_id as merchant_code. OAuth requires user.profile or user.profile_readonly or members.read. |
| `merchants.get` | `sumup.api.merchants.get` | `read` | Get Merchant. OAuth requires user.profile or user.profile_readonly or merchants.read. |
| `merchants.paymentMethods` | `sumup.api.merchants.paymentMethods` | `read` | Get available payment methods. |
| `payouts.list` | `sumup.api.payouts.list` | `read` | List payouts and deductions for an inclusive date range. Narrow the date range when the limit is reached. Choose csv to download the report. OAuth requires user.profile or user.profile_readonly or payouts.read. |
| `persons.get` | `sumup.api.persons.get` | `read` | Get Person. OAuth requires user.profile or user.profile_readonly or merchants.read. |
| `persons.list` | `sumup.api.persons.list` | `read` | List Persons. OAuth requires user.profile or user.profile_readonly or merchants.read. |
| `readers.get` | `sumup.api.readers.get` | `read` | Retrieve a Reader. OAuth requires readers.read or terminals.read. |
| `readers.getCheckout` | `sumup.api.readers.getCheckout` | `read` | Check the outcome of a reader payment using the checkout_id returned by readers.startCheckout. SumUp returns this amount with two decimal places for every currency, so CLP 1000 reads as 100000. OAuth requires readers.read. |
| `readers.getSettings` | `sumup.api.readers.getSettings` | `read` | Read current or last saved reader lock settings without exposing the passcode. OAuth requires readers.read. |
| `readers.list` | `sumup.api.readers.list` | `read` | List Readers. OAuth requires readers.read or terminals.read. |
| `readers.pair` | `sumup.api.readers.pair` | `destructive` | Pair a reader to this merchant with the code displayed by the device. Check readers.status for completion. OAuth requires readers.write or terminals.write. |
| `readers.rename` | `sumup.api.readers.rename` | `write` | Rename a reader without changing its pairing or replacing metadata. Requires readers.write or terminals.write. |
| `readers.startCheckout` | `sumup.api.readers.startCheckout` | `destructive` | Start a payment on an online reader in minor units, such as 500 for EUR 5.00 or 1000 for CLP 1000. Acceptance is asynchronous. Check readers.getCheckout with the returned checkout_id. Send affiliate.foreign_transaction_id, so that if the reply is lost you can find the payment with transactions.get before charging again. Without it, look for the payment in SumUp first. An idle reader does not mean the payment failed. A return_url receives checkout notifications. OAuth requires readers.write. |
| `readers.startGoCheckout` | `sumup.api.readers.startGoCheckout` | `destructive` | Take a payment on a Go terminal in minor units, such as 500 for EUR 5.00. total_amount includes any tip_amount. Keep the same client_transaction_id if retrying so the terminal does not charge twice. OAuth requires payments or readers.write. |
| `readers.status` | `sumup.api.readers.status` | `read` | Get a Reader Status. OAuth requires readers.read. |
| `readers.terminateCheckout` | `sumup.api.readers.terminateCheckout` | `destructive` | Request cancellation of whatever checkout is on the reader when this runs. SumUp takes no checkout ID, so after a delay it can be a later customer’s payment. Check readers.status first. Check readers.getCheckout for the final payment outcome. OAuth requires readers.write. |
| `readers.unpair` | `sumup.api.readers.unpair` | `destructive` | Disconnect a reader from the merchant. The device will need pairing again. OAuth requires readers.write or terminals.write. |
| `readers.update` | `sumup.api.readers.update` | `destructive` | Rename a reader or replace its entire metadata map. Include every metadata entry to keep. OAuth requires readers.write or terminals.write. |
| `readers.updateSettings` | `sumup.api.readers.updateSettings` | `destructive` | Change the menu lock or passcode on a Solo reader. Disabling it removes the lock. OAuth requires readers.write. |
| `receipts.get` | `sumup.api.receipts.get` | `read` | Look up a receipt by transaction_id and merchant code mid. OAuth requires receipts.read or transactions.history. |
| `roles.create` | `sumup.api.roles.create` | `destructive` | Create a custom role with the supplied access permissions. OAuth requires user.subaccounts or roles.write. |
| `roles.get` | `sumup.api.roles.get` | `read` | Retrieve a role. OAuth requires user.subaccounts or roles.read. |
| `roles.list` | `sumup.api.roles.list` | `read` | List roles. OAuth requires user.subaccounts or roles.read. |
| `roles.remove` | `sumup.api.roles.remove` | `destructive` | Delete a custom role. This can remove assigned permissions. OAuth requires user.subaccounts or roles.write. |
| `roles.update` | `sumup.api.roles.update` | `destructive` | Change a custom role for its members. Supply all permissions to retain. OAuth requires user.subaccounts or roles.write. |
| `sales.get` | `sumup.api.sales.get` | `read` | Get a sale. OAuth requires sales.read. |
| `sales.list` | `sumup.api.sales.list` | `read` | List point-of-sale sales. Continue with the pagination_token returned by this same list. OAuth requires sales.read. |
| `sales.search` | `sumup.api.sales.search` | `read` | Search point-of-sale sales by time, channel and status. Keep filters unchanged when passing pagination_token. OAuth requires sales.read. |
| `transactions.get` | `sumup.api.transactions.get` | `read` | Find a transaction by exactly one of id, transaction_code, foreign_transaction_id or client_transaction_id. OAuth requires transactions.history or transactions.read. |
| `transactions.history` | `sumup.api.transactions.history` | `read` | List transaction history. Reuse oldest_ref or newest_ref and the matching time from the links to continue. OAuth requires transactions.history or transactions.read. |
| `transactions.refund` | `sumup.api.transactions.refund` | `destructive` | Refund part of a payment. amount_minor is a whole number of the smallest unit, such as 500 for EUR 5.00. CLP, COP and HUF have no decimals, so 500 is CLP 500. Money goes back to the payer. Verify the refunded amount with transactions.get before retrying. OAuth requires payments or refunds.write. |
| `transactions.refundFull` | `sumup.api.transactions.refundFull` | `destructive` | Refund the entire eligible payment to its payer. Verify with transactions.get before retrying. Requires payments or refunds.write. |

## Auth

Use a [secret API key](https://me.sumup.com/settings/api-keys) for your own account. For other merchants, choose `authType: 'oauth_2'` and [register a web app](https://me.sumup.com/settings/oauth2-applications) with an exact redirect URL. Save its client ID and secret. Managed OAuth needs a configured Hub provider.

Start with `memberships.list` to find a merchant code. The default scopes cover transaction history and read-only profile access. Add `sales.read` for point-of-sale reports. SumUp must verify applications requesting `payments` or `payment_instruments`. Online checkouts use major currency units. Partial refunds and readers use whole minor units, so 500 is EUR 5.00. Confirm the outcome before retrying a payment or refund.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sumup

## License

Apache-2.0
