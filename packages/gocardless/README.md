# @corsair-dev/gocardless

GoCardless plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/gocardless
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `balance.list` | `gocardless.api.balance.list` | `read` | List balance |
| `bankAccountHolderVerification.create` | `gocardless.api.bankAccountHolderVerification.create` | `destructive` | Create bank account holder verification |
| `bankAccountHolderVerification.find` | `gocardless.api.bankAccountHolderVerification.find` | `read` | Find bank account holder verification |
| `bankAuthorisation.find` | `gocardless.api.bankAuthorisation.find` | `read` | Find bank authorisation |
| `bankDetailsLookup.create` | `gocardless.api.bankDetailsLookup.create` | `destructive` | Create bank details lookup |
| `billingRequest.cancel` | `gocardless.api.billingRequest.cancel` | `destructive` | Cancel billing request |
| `billingRequest.chooseCurrency` | `gocardless.api.billingRequest.chooseCurrency` | `destructive` | Choose currency billing request |
| `billingRequest.collectBankAccount` | `gocardless.api.billingRequest.collectBankAccount` | `destructive` | Collect bank account billing request |
| `billingRequest.collectCustomerDetails` | `gocardless.api.billingRequest.collectCustomerDetails` | `write` | Collect customer details billing request |
| `billingRequest.confirmPayerDetails` | `gocardless.api.billingRequest.confirmPayerDetails` | `destructive` | Confirm payer details billing request |
| `billingRequest.create` | `gocardless.api.billingRequest.create` | `destructive` | Create billing request |
| `billingRequest.fallback` | `gocardless.api.billingRequest.fallback` | `destructive` | Fallback billing request |
| `billingRequest.find` | `gocardless.api.billingRequest.find` | `read` | Find billing request |
| `billingRequest.fulfil` | `gocardless.api.billingRequest.fulfil` | `destructive` | Fulfil billing request |
| `billingRequest.list` | `gocardless.api.billingRequest.list` | `read` | List billing request |
| `billingRequest.notify` | `gocardless.api.billingRequest.notify` | `destructive` | Notify billing request |
| `billingRequest.selectInstitution` | `gocardless.api.billingRequest.selectInstitution` | `destructive` | Select institution billing request |
| `billingRequestFlow.initialise` | `gocardless.api.billingRequestFlow.initialise` | `destructive` | Initialise billing request flow |
| `billingRequestTemplate.create` | `gocardless.api.billingRequestTemplate.create` | `write` | Create billing request template |
| `billingRequestTemplate.find` | `gocardless.api.billingRequestTemplate.find` | `read` | Find billing request template |
| `billingRequestTemplate.list` | `gocardless.api.billingRequestTemplate.list` | `read` | List billing request template |
| `billingRequestTemplate.update` | `gocardless.api.billingRequestTemplate.update` | `write` | Update billing request template |
| `billingRequestWithAction.createWithActions` | `gocardless.api.billingRequestWithAction.createWithActions` | `destructive` | Create with actions billing request with action |
| `block.block_by_ref` | `gocardless.api.block.block_by_ref` | `destructive` | Block_by_ref block |
| `block.create` | `gocardless.api.block.create` | `destructive` | Create block |
| `block.disable` | `gocardless.api.block.disable` | `destructive` | Disable block |
| `block.enable` | `gocardless.api.block.enable` | `destructive` | Enable block |
| `block.find` | `gocardless.api.block.find` | `read` | Find block |
| `block.list` | `gocardless.api.block.list` | `read` | List block |
| `creditor.create` | `gocardless.api.creditor.create` | `destructive` | Create creditor |
| `creditor.find` | `gocardless.api.creditor.find` | `read` | Find creditor |
| `creditor.list` | `gocardless.api.creditor.list` | `read` | List creditor |
| `creditor.update` | `gocardless.api.creditor.update` | `destructive` | Update creditor |
| `creditorBankAccount.create` | `gocardless.api.creditorBankAccount.create` | `destructive` | Create creditor bank account |
| `creditorBankAccount.disable` | `gocardless.api.creditorBankAccount.disable` | `destructive` | Disable creditor bank account |
| `creditorBankAccount.find` | `gocardless.api.creditorBankAccount.find` | `read` | Find creditor bank account |
| `creditorBankAccount.list` | `gocardless.api.creditorBankAccount.list` | `read` | List creditor bank account |
| `currencyExchangeRate.list` | `gocardless.api.currencyExchangeRate.list` | `read` | List currency exchange rate |
| `customer.create` | `gocardless.api.customer.create` | `write` | Create customer |
| `customer.find` | `gocardless.api.customer.find` | `read` | Find customer |
| `customer.list` | `gocardless.api.customer.list` | `read` | List customer |
| `customer.remove` | `gocardless.api.customer.remove` | `destructive` | Remove customer |
| `customer.submitDateOfBirth` | `gocardless.api.customer.submitDateOfBirth` | `destructive` | Submit date of birth customer |
| `customer.update` | `gocardless.api.customer.update` | `write` | Update customer |
| `customerBankAccount.create` | `gocardless.api.customerBankAccount.create` | `destructive` | Create customer bank account |
| `customerBankAccount.disable` | `gocardless.api.customerBankAccount.disable` | `destructive` | Disable customer bank account |
| `customerBankAccount.find` | `gocardless.api.customerBankAccount.find` | `read` | Find customer bank account |
| `customerBankAccount.list` | `gocardless.api.customerBankAccount.list` | `read` | List customer bank account |
| `customerBankAccount.update` | `gocardless.api.customerBankAccount.update` | `destructive` | Update customer bank account |
| `customerNotification.handle` | `gocardless.api.customerNotification.handle` | `destructive` | Handle customer notification |
| `event.find` | `gocardless.api.event.find` | `read` | Find event |
| `event.list` | `gocardless.api.event.list` | `read` | List event |
| `fundsAvailability.check` | `gocardless.api.fundsAvailability.check` | `read` | Check funds availability |
| `instalmentSchedule.cancel` | `gocardless.api.instalmentSchedule.cancel` | `destructive` | Cancel instalment schedule |
| `instalmentSchedule.createWithDates` | `gocardless.api.instalmentSchedule.createWithDates` | `destructive` | Create with dates instalment schedule |
| `instalmentSchedule.createWithSchedule` | `gocardless.api.instalmentSchedule.createWithSchedule` | `destructive` | Create with schedule instalment schedule |
| `instalmentSchedule.find` | `gocardless.api.instalmentSchedule.find` | `read` | Find instalment schedule |
| `instalmentSchedule.list` | `gocardless.api.instalmentSchedule.list` | `read` | List instalment schedule |
| `instalmentSchedule.update` | `gocardless.api.instalmentSchedule.update` | `destructive` | Update instalment schedule |
| `institution.list` | `gocardless.api.institution.list` | `read` | List institution |
| `institution.list_for_billing_request` | `gocardless.api.institution.list_for_billing_request` | `read` | List_for_billing_request institution |
| `mandate.cancel` | `gocardless.api.mandate.cancel` | `destructive` | Cancel mandate |
| `mandate.create` | `gocardless.api.mandate.create` | `destructive` | Create mandate |
| `mandate.find` | `gocardless.api.mandate.find` | `read` | Find mandate |
| `mandate.list` | `gocardless.api.mandate.list` | `read` | List mandate |
| `mandate.reinstate` | `gocardless.api.mandate.reinstate` | `destructive` | Reinstate mandate |
| `mandate.update` | `gocardless.api.mandate.update` | `destructive` | Update mandate |
| `mandateImport.cancel` | `gocardless.api.mandateImport.cancel` | `destructive` | Cancel mandate import |
| `mandateImport.create` | `gocardless.api.mandateImport.create` | `destructive` | Create mandate import |
| `mandateImport.find` | `gocardless.api.mandateImport.find` | `read` | Find mandate import |
| `mandateImport.submit` | `gocardless.api.mandateImport.submit` | `destructive` | Submit mandate import |
| `mandateImportEntry.create` | `gocardless.api.mandateImportEntry.create` | `destructive` | Create mandate import entry |
| `mandateImportEntry.list` | `gocardless.api.mandateImportEntry.list` | `read` | List mandate import entry |
| `negativeBalanceLimit.list` | `gocardless.api.negativeBalanceLimit.list` | `read` | List negative balance limit |
| `outboundPayment.approve` | `gocardless.api.outboundPayment.approve` | `destructive` | Approve outbound payment |
| `outboundPayment.cancel` | `gocardless.api.outboundPayment.cancel` | `destructive` | Cancel outbound payment |
| `outboundPayment.create` | `gocardless.api.outboundPayment.create` | `destructive` | Create outbound payment |
| `outboundPayment.find` | `gocardless.api.outboundPayment.find` | `read` | Find outbound payment |
| `outboundPayment.list` | `gocardless.api.outboundPayment.list` | `read` | List outbound payment |
| `outboundPayment.stats` | `gocardless.api.outboundPayment.stats` | `read` | Stats outbound payment |
| `outboundPayment.update` | `gocardless.api.outboundPayment.update` | `destructive` | Update outbound payment |
| `outboundPayment.withdraw` | `gocardless.api.outboundPayment.withdraw` | `destructive` | Withdraw outbound payment |
| `outboundPaymentImport.find` | `gocardless.api.outboundPaymentImport.find` | `read` | Find outbound payment import |
| `outboundPaymentImport.list` | `gocardless.api.outboundPaymentImport.list` | `read` | List outbound payment import |
| `outboundPaymentImportEntry.list` | `gocardless.api.outboundPaymentImportEntry.list` | `read` | List outbound payment import entry |
| `payerAuthorisation.confirm` | `gocardless.api.payerAuthorisation.confirm` | `destructive` | Confirm payer authorisation |
| `payerAuthorisation.create` | `gocardless.api.payerAuthorisation.create` | `destructive` | Create payer authorisation |
| `payerAuthorisation.find` | `gocardless.api.payerAuthorisation.find` | `read` | Find payer authorisation |
| `payerAuthorisation.submit` | `gocardless.api.payerAuthorisation.submit` | `destructive` | Submit payer authorisation |
| `payerAuthorisation.update` | `gocardless.api.payerAuthorisation.update` | `destructive` | Update payer authorisation |
| `payment.cancel` | `gocardless.api.payment.cancel` | `destructive` | Cancel payment |
| `payment.create` | `gocardless.api.payment.create` | `destructive` | Create payment |
| `payment.find` | `gocardless.api.payment.find` | `read` | Find payment |
| `payment.list` | `gocardless.api.payment.list` | `read` | List payment |
| `payment.retry` | `gocardless.api.payment.retry` | `destructive` | Retry payment |
| `payment.update` | `gocardless.api.payment.update` | `destructive` | Update payment |
| `paymentAccount.find` | `gocardless.api.paymentAccount.find` | `read` | Find payment account |
| `paymentAccount.list` | `gocardless.api.paymentAccount.list` | `read` | List payment account |
| `paymentAccountTransaction.find` | `gocardless.api.paymentAccountTransaction.find` | `read` | Find payment account transaction |
| `paymentAccountTransaction.list` | `gocardless.api.paymentAccountTransaction.list` | `read` | List payment account transaction |
| `payout.find` | `gocardless.api.payout.find` | `read` | Find payout |
| `payout.list` | `gocardless.api.payout.list` | `read` | List payout |
| `payout.update` | `gocardless.api.payout.update` | `destructive` | Update payout |
| `payoutItem.list` | `gocardless.api.payoutItem.list` | `read` | List payout item |
| `redirectFlow.complete` | `gocardless.api.redirectFlow.complete` | `destructive` | Complete redirect flow |
| `redirectFlow.find` | `gocardless.api.redirectFlow.find` | `read` | Find redirect flow |
| `refund.create` | `gocardless.api.refund.create` | `destructive` | Create refund |
| `refund.find` | `gocardless.api.refund.find` | `read` | Find refund |
| `refund.list` | `gocardless.api.refund.list` | `read` | List refund |
| `refund.update` | `gocardless.api.refund.update` | `destructive` | Update refund |
| `schemeIdentifier.create` | `gocardless.api.schemeIdentifier.create` | `destructive` | Create scheme identifier |
| `schemeIdentifier.find` | `gocardless.api.schemeIdentifier.find` | `read` | Find scheme identifier |
| `schemeIdentifier.list` | `gocardless.api.schemeIdentifier.list` | `read` | List scheme identifier |
| `subscription.cancel` | `gocardless.api.subscription.cancel` | `destructive` | Cancel subscription |
| `subscription.create` | `gocardless.api.subscription.create` | `destructive` | Create subscription |
| `subscription.find` | `gocardless.api.subscription.find` | `read` | Find subscription |
| `subscription.list` | `gocardless.api.subscription.list` | `read` | List subscription |
| `subscription.pause` | `gocardless.api.subscription.pause` | `destructive` | Pause subscription |
| `subscription.resume` | `gocardless.api.subscription.resume` | `destructive` | Resume subscription |
| `subscription.update` | `gocardless.api.subscription.update` | `destructive` | Update subscription |
| `taxRate.find` | `gocardless.api.taxRate.find` | `read` | Find tax rate |
| `taxRate.list` | `gocardless.api.taxRate.list` | `read` | List tax rate |
| `transferredMandate.transferredMandates` | `gocardless.api.transferredMandate.transferredMandates` | `read` | Transferred mandates transferred mandate |
| `verificationDetail.create` | `gocardless.api.verificationDetail.create` | `destructive` | Create verification detail |
| `verificationDetail.list` | `gocardless.api.verificationDetail.list` | `read` | List verification detail |
| `webhook.find` | `gocardless.api.webhook.find` | `read` | Find webhook |
| `webhook.list` | `gocardless.api.webhook.list` | `read` | List webhook |
| `webhook.retry` | `gocardless.api.webhook.retry` | `destructive` | Retry webhook |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gocardless

## License

Apache-2.0
