# @corsair-dev/paystack

Paystack plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/paystack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addressVerification.listStatesAvs` | `paystack.api.addressVerification.listStatesAvs` | `read` | List States (AVS). Account numbers, emails, and authorization codes are not returned or stored. |
| `applePay.listDomains` | `paystack.api.applePay.listDomains` | `read` | List Domains. Account numbers, emails, and authorization codes are not returned or stored. |
| `applePay.unregisterApplePayDomain` | `paystack.api.applePay.unregisterApplePayDomain` | `destructive` | Unregister Domain. Account numbers, emails, and authorization codes are not returned or stored. |
| `balance.fetch` | `paystack.api.balance.fetch` | `read` | Fetch Balance. Account numbers, emails, and authorization codes are not returned or stored. |
| `balance.fetchLedger` | `paystack.api.balance.fetchLedger` | `read` | Balance Ledger. Account numbers, emails, and authorization codes are not returned or stored. |
| `banks.list` | `paystack.api.banks.list` | `read` | List Banks. Account numbers, emails, and authorization codes are not returned or stored. |
| `banks.validateAccount` | `paystack.api.banks.validateAccount` | `write` | Validate Bank Account. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.fetchBulkChargeBatch` | `paystack.api.bulkCharges.fetchBulkChargeBatch` | `read` | Fetch Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.initiateBulkCharge` | `paystack.api.bulkCharges.initiateBulkCharge` | `destructive` | Initiate Bulk Charge. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.listBulkChargeBatches` | `paystack.api.bulkCharges.listBulkChargeBatches` | `read` | List Bulk Charge Batches. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.listChargesInBatch` | `paystack.api.bulkCharges.listChargesInBatch` | `read` | List Charges in a Batch. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.pauseBulkCharge` | `paystack.api.bulkCharges.pauseBulkCharge` | `write` | Pause Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored. |
| `bulkCharges.resumeBulkChargeBatch` | `paystack.api.bulkCharges.resumeBulkChargeBatch` | `write` | Resume Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored. |
| `charges.checkPending` | `paystack.api.charges.checkPending` | `read` | Check pending charge. Account numbers, emails, and authorization codes are not returned or stored. |
| `charges.create` | `paystack.api.charges.create` | `destructive` | Create Charge. Account numbers, emails, and authorization codes are not returned or stored. |
| `charges.submitPhone` | `paystack.api.charges.submitPhone` | `destructive` | Submit Phone. Account numbers, emails, and authorization codes are not returned or stored. |
| `countries.list` | `paystack.api.countries.list` | `read` | List Countries. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.create` | `paystack.api.customers.create` | `write` | Create Customer. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.deactivateAuthorization` | `paystack.api.customers.deactivateAuthorization` | `destructive` | Deactivate Authorization. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.fetch` | `paystack.api.customers.fetch` | `read` | Fetch Customer. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.fetchMandateAuthorizations` | `paystack.api.customers.fetchMandateAuthorizations` | `read` | Fetch Mandate Authorizations. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.initializeAuthorization` | `paystack.api.customers.initializeAuthorization` | `destructive` | Initialize Authorization. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.list` | `paystack.api.customers.list` | `read` | List Customers. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.setRiskAction` | `paystack.api.customers.setRiskAction` | `write` | Set Risk Action. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.update` | `paystack.api.customers.update` | `write` | Update Customer. Account numbers, emails, and authorization codes are not returned or stored. |
| `customers.validate` | `paystack.api.customers.validate` | `write` | Validate Customer. Account numbers, emails, and authorization codes are not returned or stored. |
| `decisions.resolveCardBin` | `paystack.api.decisions.resolveCardBin` | `read` | Resolve Card BIN. Account numbers, emails, and authorization codes are not returned or stored. |
| `directDebit.listMandateAuthorizations` | `paystack.api.directDebit.listMandateAuthorizations` | `read` | List Mandate Authorizations. Account numbers, emails, and authorization codes are not returned or stored. |
| `directDebit.triggerDirectDebitActivationCharge` | `paystack.api.directDebit.triggerDirectDebitActivationCharge` | `destructive` | Trigger Activation Charge. Account numbers, emails, and authorization codes are not returned or stored. |
| `disputes.list` | `paystack.api.disputes.list` | `read` | List Disputes. Account numbers, emails, and authorization codes are not returned or stored. |
| `integration.fetchPaymentSessionTimeout` | `paystack.api.integration.fetchPaymentSessionTimeout` | `read` | Fetch Payment Session Timeout. Account numbers, emails, and authorization codes are not returned or stored. |
| `integration.updatePaymentSessionTimeout` | `paystack.api.integration.updatePaymentSessionTimeout` | `write` | Update Payment Session Timeout. Account numbers, emails, and authorization codes are not returned or stored. |
| `orders.fetchProduct` | `paystack.api.orders.fetchProduct` | `read` | Fetch Products Order. Account numbers, emails, and authorization codes are not returned or stored. |
| `orders.list` | `paystack.api.orders.list` | `read` | List Orders. Account numbers, emails, and authorization codes are not returned or stored. |
| `orders.validate` | `paystack.api.orders.validate` | `read` | Validate pay for me order. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.addProducts` | `paystack.api.pages.addProducts` | `write` | Add Products. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.checkSlugAvailability` | `paystack.api.pages.checkSlugAvailability` | `read` | Check Slug Availability. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.createPayment` | `paystack.api.pages.createPayment` | `write` | Create Page. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.fetchPayment` | `paystack.api.pages.fetchPayment` | `read` | Fetch Page. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.listPayment` | `paystack.api.pages.listPayment` | `read` | List Pages. Account numbers, emails, and authorization codes are not returned or stored. |
| `pages.updatePayment` | `paystack.api.pages.updatePayment` | `write` | Update Page. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.archivePaymentRequest` | `paystack.api.paymentRequests.archivePaymentRequest` | `destructive` | Archive Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.createPaymentRequest` | `paystack.api.paymentRequests.createPaymentRequest` | `write` | Create Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.fetchPaymentRequest` | `paystack.api.paymentRequests.fetchPaymentRequest` | `read` | Fetch Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.finalizePaymentRequest` | `paystack.api.paymentRequests.finalizePaymentRequest` | `write` | Finalize Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.getPaymentRequestTotals` | `paystack.api.paymentRequests.getPaymentRequestTotals` | `read` | Payment Request Total. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.listPaymentRequests` | `paystack.api.paymentRequests.listPaymentRequests` | `read` | List Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.sendPaymentRequestNotification` | `paystack.api.paymentRequests.sendPaymentRequestNotification` | `destructive` | Send Notification. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.updatePaymentRequest` | `paystack.api.paymentRequests.updatePaymentRequest` | `write` | Update Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `paymentRequests.verifyPaymentRequest` | `paystack.api.paymentRequests.verifyPaymentRequest` | `read` | Verify Payment Request. Account numbers, emails, and authorization codes are not returned or stored. |
| `plans.create` | `paystack.api.plans.create` | `write` | Create Plan. Account numbers, emails, and authorization codes are not returned or stored. |
| `plans.fetch` | `paystack.api.plans.fetch` | `read` | Fetch Plan. Account numbers, emails, and authorization codes are not returned or stored. |
| `plans.list` | `paystack.api.plans.list` | `read` | List Plans. Account numbers, emails, and authorization codes are not returned or stored. |
| `plans.update` | `paystack.api.plans.update` | `write` | Update Plan. Account numbers, emails, and authorization codes are not returned or stored. |
| `products.delete` | `paystack.api.products.delete` | `destructive` | Delete Product. Account numbers, emails, and authorization codes are not returned or stored. |
| `products.fetch` | `paystack.api.products.fetch` | `read` | Fetch Product. Account numbers, emails, and authorization codes are not returned or stored. |
| `products.list` | `paystack.api.products.list` | `read` | List Products. Account numbers, emails, and authorization codes are not returned or stored. |
| `products.update` | `paystack.api.products.update` | `write` | Update product. Account numbers, emails, and authorization codes are not returned or stored. |
| `refunds.create` | `paystack.api.refunds.create` | `destructive` | Create Refund. Account numbers, emails, and authorization codes are not returned or stored. |
| `refunds.fetch` | `paystack.api.refunds.fetch` | `read` | Fetch Refund. Account numbers, emails, and authorization codes are not returned or stored. |
| `refunds.list` | `paystack.api.refunds.list` | `read` | List Refunds. Account numbers, emails, and authorization codes are not returned or stored. |
| `settlements.list` | `paystack.api.settlements.list` | `read` | Fetch Settlements. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.addSubaccount` | `paystack.api.splits.addSubaccount` | `write` | Add Subaccount to Split. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.create` | `paystack.api.splits.create` | `write` | Create Split. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.fetch` | `paystack.api.splits.fetch` | `read` | Fetch Split. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.list` | `paystack.api.splits.list` | `read` | List Splits. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.removeSubaccountFrom` | `paystack.api.splits.removeSubaccountFrom` | `write` | Remove Subaccount from split. Account numbers, emails, and authorization codes are not returned or stored. |
| `splits.update` | `paystack.api.splits.update` | `write` | Update Split. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.addProducts` | `paystack.api.storefronts.addProducts` | `write` | Add Products to Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.create` | `paystack.api.storefronts.create` | `write` | Create Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.delete` | `paystack.api.storefronts.delete` | `destructive` | Delete Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.duplicate` | `paystack.api.storefronts.duplicate` | `write` | Duplicate Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.fetch` | `paystack.api.storefronts.fetch` | `read` | Fetch Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.fetchOrders` | `paystack.api.storefronts.fetchOrders` | `read` | Fetch Storefront Orders. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.list` | `paystack.api.storefronts.list` | `read` | List Storefronts. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.listProducts` | `paystack.api.storefronts.listProducts` | `read` | List Products in Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.publish` | `paystack.api.storefronts.publish` | `write` | Publish Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.update` | `paystack.api.storefronts.update` | `write` | Update Storefront. Account numbers, emails, and authorization codes are not returned or stored. |
| `storefronts.verifySlug` | `paystack.api.storefronts.verifySlug` | `read` | Verify Storefront Slug. Account numbers, emails, and authorization codes are not returned or stored. |
| `subaccounts.create` | `paystack.api.subaccounts.create` | `write` | Create Subaccount. Account numbers, emails, and authorization codes are not returned or stored. |
| `subaccounts.fetch` | `paystack.api.subaccounts.fetch` | `read` | Fetch Subaccount. Account numbers, emails, and authorization codes are not returned or stored. |
| `subaccounts.list` | `paystack.api.subaccounts.list` | `read` | List Subaccounts. Account numbers, emails, and authorization codes are not returned or stored. |
| `subaccounts.update` | `paystack.api.subaccounts.update` | `write` | Update Subaccount. Account numbers, emails, and authorization codes are not returned or stored. |
| `subscriptions.disable` | `paystack.api.subscriptions.disable` | `destructive` | Disable Subscription. Account numbers, emails, and authorization codes are not returned or stored. |
| `subscriptions.fetch` | `paystack.api.subscriptions.fetch` | `read` | Fetch Subscription. Account numbers, emails, and authorization codes are not returned or stored. |
| `subscriptions.generateUpdateLink` | `paystack.api.subscriptions.generateUpdateLink` | `read` | Generate Update Subscription Link. Account numbers, emails, and authorization codes are not returned or stored. |
| `subscriptions.list` | `paystack.api.subscriptions.list` | `read` | List Subscriptions. Account numbers, emails, and authorization codes are not returned or stored. |
| `subscriptions.sendUpdateLink` | `paystack.api.subscriptions.sendUpdateLink` | `destructive` | Send Update Subscription Link. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.export` | `paystack.api.transactions.export` | `read` | Export Transactions. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.fetch` | `paystack.api.transactions.fetch` | `read` | Fetch Transaction. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.fetchTimeline` | `paystack.api.transactions.fetchTimeline` | `read` | Fetch Transaction Timeline. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.getTotals` | `paystack.api.transactions.getTotals` | `read` | Transaction Totals. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.initialize` | `paystack.api.transactions.initialize` | `destructive` | Initialize Transaction. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.list` | `paystack.api.transactions.list` | `read` | List Transactions. Account numbers, emails, and authorization codes are not returned or stored. |
| `transactions.verify` | `paystack.api.transactions.verify` | `read` | Verify Transaction. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.createBulkTransferRecipient` | `paystack.api.transferRecipients.createBulkTransferRecipient` | `destructive` | Bulk Create Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.createTransferRecipient` | `paystack.api.transferRecipients.createTransferRecipient` | `destructive` | Create Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.deleteTransferRecipient` | `paystack.api.transferRecipients.deleteTransferRecipient` | `destructive` | Delete Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.fetchTransferRecipient` | `paystack.api.transferRecipients.fetchTransferRecipient` | `read` | Fetch Transfer recipient. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.listTransferRecipients` | `paystack.api.transferRecipients.listTransferRecipients` | `read` | List Transfer Recipients. Account numbers, emails, and authorization codes are not returned or stored. |
| `transferRecipients.updateTransferRecipient` | `paystack.api.transferRecipients.updateTransferRecipient` | `destructive` | Update Transfer recipient. Account numbers, emails, and authorization codes are not returned or stored. |
| `transfers.disableOtp` | `paystack.api.transfers.disableOtp` | `destructive` | Disable OTP for Transfers. Account numbers, emails, and authorization codes are not returned or stored. |
| `transfers.enableOtpRequirement` | `paystack.api.transfers.enableOtpRequirement` | `destructive` | Enable OTP requirement for Transfers. Account numbers, emails, and authorization codes are not returned or stored. |
| `transfers.list` | `paystack.api.transfers.list` | `read` | List Transfers. Account numbers, emails, and authorization codes are not returned or stored. |
| `transfers.resendOtp` | `paystack.api.transfers.resendOtp` | `destructive` | Resend OTP for Transfer. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.addSplitCodeVirtualTerminal` | `paystack.api.virtualTerminals.addSplitCodeVirtualTerminal` | `write` | Add Split Code to Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.assignDestinationVirtualTerminal` | `paystack.api.virtualTerminals.assignDestinationVirtualTerminal` | `write` | Assign Destination to Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.createVirtualTerminal` | `paystack.api.virtualTerminals.createVirtualTerminal` | `write` | Create Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.deactivateVirtualTerminal` | `paystack.api.virtualTerminals.deactivateVirtualTerminal` | `destructive` | Deactivate Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.fetchVirtualTerminal` | `paystack.api.virtualTerminals.fetchVirtualTerminal` | `read` | Fetch Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.listVirtualTerminals` | `paystack.api.virtualTerminals.listVirtualTerminals` | `read` | List Virtual Terminals. Account numbers, emails, and authorization codes are not returned or stored. |
| `virtualTerminals.unassignDestinationFromVirtualTerminal` | `paystack.api.virtualTerminals.unassignDestinationFromVirtualTerminal` | `write` | Unassign Destination from Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/paystack

## License

Apache-2.0
