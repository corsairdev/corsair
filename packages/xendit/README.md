# @corsair-dev/xendit

Xendit plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/xendit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `balances.getBalance` | `xendit.api.balances.getBalance` | `read` | Get balance |
| `billPayments.createBillPayment` | `xendit.api.billPayments.createBillPayment` | `destructive` | Create Payment |
| `billPayments.createBillPaymentInquiry` | `xendit.api.billPayments.createBillPaymentInquiry` | `destructive` | Create Inquiry |
| `billPayments.getBillPaymentDetail` | `xendit.api.billPayments.getBillPaymentDetail` | `read` | Get Payment Detail |
| `billPayments.getBillPaymentProductById` | `xendit.api.billPayments.getBillPaymentProductById` | `read` | Get Product by ID |
| `billPayments.getBillPaymentProductList` | `xendit.api.billPayments.getBillPaymentProductList` | `read` | Get Product List |
| `customers.createCustomer` | `xendit.api.customers.createCustomer` | `write` | Create customer request |
| `customers.getCustomerById` | `xendit.api.customers.getCustomerById` | `read` | Get customer by id |
| `customers.getCustomers` | `xendit.api.customers.getCustomers` | `read` | Get customers list |
| `customers.updateCustomer` | `xendit.api.customers.updateCustomer` | `write` | Update Customer |
| `disputes.acceptDispute` | `xendit.api.disputes.acceptDispute` | `destructive` | Accept a dispute |
| `disputes.challengeDispute` | `xendit.api.disputes.challengeDispute` | `destructive` | Finalize and submit evidence |
| `disputes.deleteDisputeEvidence` | `xendit.api.disputes.deleteDisputeEvidence` | `destructive` | Delete a submitted evidence |
| `disputes.getDispute` | `xendit.api.disputes.getDispute` | `read` | Get dispute details |
| `disputes.listDisputes` | `xendit.api.disputes.listDisputes` | `read` | List all disputes |
| `disputes.simulateDispute` | `xendit.api.disputes.simulateDispute` | `destructive` | Simulate a dispute (Sandbox Only) |
| `disputes.updateDisputeEvidence` | `xendit.api.disputes.updateDisputeEvidence` | `write` | Update text evidence |
| `files.deleteFileById` | `xendit.api.files.deleteFileById` | `destructive` | Delete file by ID |
| `files.getFileById` | `xendit.api.files.getFileById` | `read` | Get file by ID |
| `foreignExchange.conversionsCreate` | `xendit.api.foreignExchange.conversionsCreate` | `destructive` | Create Conversion |
| `foreignExchange.conversionsRead` | `xendit.api.foreignExchange.conversionsRead` | `read` | Get Conversion by ID |
| `foreignExchange.quotesCreate` | `xendit.api.foreignExchange.quotesCreate` | `destructive` | Create Quote |
| `foreignExchange.quotesRead` | `xendit.api.foreignExchange.quotesRead` | `read` | Get Quote by ID |
| `payment.cancelPayment` | `xendit.api.payment.cancelPayment` | `destructive` | Cancel a payment |
| `payment.capturePayment` | `xendit.api.payment.capturePayment` | `destructive` | Capture a payment |
| `payment.getPayment` | `xendit.api.payment.getPayment` | `read` | Get the status of a payment |
| `paymentRequest.cancelPaymentRequest` | `xendit.api.paymentRequest.cancelPaymentRequest` | `destructive` | Cancel a payment request |
| `paymentRequest.createPaymentRequest` | `xendit.api.paymentRequest.createPaymentRequest` | `destructive` | Create a payment request |
| `paymentRequest.getPaymentRequest` | `xendit.api.paymentRequest.getPaymentRequest` | `read` | Get the status of a payment request |
| `paymentRequest.paymentOptions` | `xendit.api.paymentRequest.paymentOptions` | `read` | Check available installment plans |
| `paymentRequest.simulatePayment` | `xendit.api.paymentRequest.simulatePayment` | `destructive` | Simulate payment [test mode] |
| `paymentRequest.updatePaymentRequest` | `xendit.api.paymentRequest.updatePaymentRequest` | `destructive` | Update a payment request |
| `paymentToken.cancelPaymentToken` | `xendit.api.paymentToken.cancelPaymentToken` | `destructive` | Cancel and deactivate a payment token |
| `paymentToken.createPaymentToken` | `xendit.api.paymentToken.createPaymentToken` | `destructive` | Create a new payment token |
| `paymentToken.getPaymentToken` | `xendit.api.paymentToken.getPaymentToken` | `read` | Get the status of a payment token |
| `paymentToken.listPaymentTokens` | `xendit.api.paymentToken.listPaymentTokens` | `read` | List payment tokens of a customer |
| `payout.payoutsCancel` | `xendit.api.payout.payoutsCancel` | `destructive` | Cancel Payout |
| `payout.payoutsCreate` | `xendit.api.payout.payoutsCreate` | `destructive` | Create Payout |
| `payout.payoutsRead` | `xendit.api.payout.payoutsRead` | `read` | Get Payout by ID |
| `refund.createRefund` | `xendit.api.refund.createRefund` | `destructive` | Create a refund |
| `refund.getRefund` | `xendit.api.refund.getRefund` | `read` | Get a refund |
| `refund.getRefunds` | `xendit.api.refund.getRefunds` | `read` | List refunds for a payment |
| `session.cancelSessionById` | `xendit.api.session.cancelSessionById` | `destructive` | Cancel a session |
| `session.createSession` | `xendit.api.session.createSession` | `destructive` | Create a session |
| `session.getSessionById` | `xendit.api.session.getSessionById` | `read` | Get the status of a session |
| `subscriptions.cancelRecurringCycle` | `xendit.api.subscriptions.cancelRecurringCycle` | `destructive` | Cancel Subscription Cycle |
| `subscriptions.createRecurringPlan` | `xendit.api.subscriptions.createRecurringPlan` | `destructive` | Create Subscription Plan |
| `subscriptions.deactivateRecurringPlan` | `xendit.api.subscriptions.deactivateRecurringPlan` | `destructive` | Deactivate Subscription Plan |
| `subscriptions.forceAttemptRecurringCycle` | `xendit.api.subscriptions.forceAttemptRecurringCycle` | `destructive` | Force Attempt Subscription Cycle |
| `subscriptions.getRecurringCycle` | `xendit.api.subscriptions.getRecurringCycle` | `read` | Get Subscription Cycle |
| `subscriptions.getRecurringPlan` | `xendit.api.subscriptions.getRecurringPlan` | `read` | Get Subscription Plan |
| `subscriptions.listRecurringCycles` | `xendit.api.subscriptions.listRecurringCycles` | `read` | Get List of Subscription Cycles |
| `subscriptions.simulateRecurringCycle` | `xendit.api.subscriptions.simulateRecurringCycle` | `destructive` | Simulate cycle payment |
| `subscriptions.updateRecurringCycle` | `xendit.api.subscriptions.updateRecurringCycle` | `destructive` | Update Subscription Cycle |
| `subscriptions.updateRecurringPlan` | `xendit.api.subscriptions.updateRecurringPlan` | `destructive` | Update Subscription Plan |
| `transactions.getTransaction` | `xendit.api.transactions.getTransaction` | `read` | Get transaction |
| `transactions.listTransactions` | `xendit.api.transactions.listTransactions` | `read` | List transactions |
| `transfers.createTransfer` | `xendit.api.transfers.createTransfer` | `destructive` | Create transfer |
| `transfers.getTransfer` | `xendit.api.transfers.getTransfer` | `read` | Get transfer |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/xendit

## License

Apache-2.0
