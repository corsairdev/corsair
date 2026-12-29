# @corsair-dev/cashfree

Cashfree plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/cashfree
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `beneficiaryV2.payoutCreateBeneficiary` | `cashfree.api.beneficiaryV2.payoutCreateBeneficiary` | `write` | Create Beneficiary V2 |
| `beneficiaryV2.payoutDeleteBeneficiary` | `cashfree.api.beneficiaryV2.payoutDeleteBeneficiary` | `destructive` | Remove Beneficiary V2 |
| `beneficiaryV2.payoutFetchBeneficiary` | `cashfree.api.beneficiaryV2.payoutFetchBeneficiary` | `read` | Get Beneficiary V2 |
| `customers.pgcreateCustomer` | `cashfree.api.customers.pgcreateCustomer` | `write` | Create Customer at Cashfree |
| `disputes.pgacceptDisputeById` | `cashfree.api.disputes.pgacceptDisputeById` | `destructive` | Accept Dispute by Dispute ID |
| `disputes.pgcontestArbitrationById` | `cashfree.api.disputes.pgcontestArbitrationById` | `destructive` | Contest Arbitration by Dispute ID |
| `disputes.pgfetchDisputeById` | `cashfree.api.disputes.pgfetchDisputeById` | `read` | Get Disputes by Dispute ID |
| `disputes.pgfetchOrderDisputes` | `cashfree.api.disputes.pgfetchOrderDisputes` | `read` | Get Disputes by Order ID |
| `disputes.pgfetchPaymentDisputes` | `cashfree.api.disputes.pgfetchPaymentDisputes` | `read` | Get Disputes by Payment ID |
| `downtime.fetchActiveEcosystemDowntimes` | `cashfree.api.downtime.fetchActiveEcosystemDowntimes` | `read` | Fetch All Downtimes |
| `easySplit.pgescreateAdjustment` | `cashfree.api.easySplit.pgescreateAdjustment` | `destructive` | Create Adjustment |
| `easySplit.pgescreateOnDemandTransfer` | `cashfree.api.easySplit.pgescreateOnDemandTransfer` | `destructive` | Create On Demand Transfer |
| `easySplit.pgescreateVendors` | `cashfree.api.easySplit.pgescreateVendors` | `destructive` | Create vendor |
| `easySplit.pgesfetchVendors` | `cashfree.api.easySplit.pgesfetchVendors` | `read` | Get Vendor All Details |
| `easySplit.pgesgetVendorBalance` | `cashfree.api.easySplit.pgesgetVendorBalance` | `read` | Get On Demand Balance |
| `easySplit.pgesgetVendorBalanceTransferCharges` | `cashfree.api.easySplit.pgesgetVendorBalanceTransferCharges` | `read` | Get Vendor Balance Transfer Charges |
| `easySplit.pgesgetVendorsDocs` | `cashfree.api.easySplit.pgesgetVendorsDocs` | `read` | Get Vendor All Documents Status |
| `easySplit.pgesorderRecon` | `cashfree.api.easySplit.pgesorderRecon` | `read` | Get Split and Settlement Details by OrderID v2.0 |
| `easySplit.pgesupdateVendors` | `cashfree.api.easySplit.pgesupdateVendors` | `destructive` | Update vendor Details |
| `easySplit.pgorderSplitAfterPayment` | `cashfree.api.easySplit.pgorderSplitAfterPayment` | `destructive` | Split After Payment |
| `easySplit.pgorderStaticSplit` | `cashfree.api.easySplit.pgorderStaticSplit` | `destructive` | Create Static Split Configuration |
| `easySplit.pgsplitOrderRecon` | `cashfree.api.easySplit.pgsplitOrderRecon` | `read` | Get Split and Settlement Details by OrderID |
| `eligibility.pgeligibilityFetchCardlessEmi` | `cashfree.api.eligibility.pgeligibilityFetchCardlessEmi` | `read` | Get Eligible Cardless EMI Payment Methods for a customer on an order |
| `eligibility.pgeligibilityFetchOffers` | `cashfree.api.eligibility.pgeligibilityFetchOffers` | `read` | Get Eligible Offers for an Order |
| `eligibility.pgeligibilityFetchPaylater` | `cashfree.api.eligibility.pgeligibilityFetchPaylater` | `read` | Get Eligible Paylater for a customer on an order |
| `eligibility.pgeligibilityFetchPaymentMethods` | `cashfree.api.eligibility.pgeligibilityFetchPaymentMethods` | `read` | Get eligible Payment Methods |
| `intellisense.fetchDowntimeById` | `cashfree.api.intellisense.fetchDowntimeById` | `read` | Fetch Downtime by ID |
| `offers.pgcreateOffer` | `cashfree.api.offers.pgcreateOffer` | `write` | Create Offer |
| `offers.pgfetchOffer` | `cashfree.api.offers.pgfetchOffer` | `read` | Get Offer by ID |
| `orders.pgcreateOrder` | `cashfree.api.orders.pgcreateOrder` | `destructive` | Create Order |
| `orders.pgfetchOrder` | `cashfree.api.orders.pgfetchOrder` | `read` | Get Order |
| `orders.pgfetchOrderExtendedData` | `cashfree.api.orders.pgfetchOrderExtendedData` | `read` | Get Order Extended |
| `orders.pgterminateOrder` | `cashfree.api.orders.pgterminateOrder` | `destructive` | Terminate Order |
| `orders.pgupdateOrderExtendedData` | `cashfree.api.orders.pgupdateOrderExtendedData` | `write` | Update Order Extended |
| `paymentLinks.pgcancelLink` | `cashfree.api.paymentLinks.pgcancelLink` | `destructive` | Cancel Payment Link |
| `paymentLinks.pgcreateLink` | `cashfree.api.paymentLinks.pgcreateLink` | `destructive` | Create Payment Link |
| `paymentLinks.pgfetchLink` | `cashfree.api.paymentLinks.pgfetchLink` | `read` | Fetch Payment Link Details |
| `paymentLinks.pglinkFetchOrders` | `cashfree.api.paymentLinks.pglinkFetchOrders` | `read` | Get Orders for a Payment Link |
| `payments.pgauthorizeOrder` | `cashfree.api.payments.pgauthorizeOrder` | `destructive` | Preauthorisation |
| `payments.pgorderAuthenticatePayment` | `cashfree.api.payments.pgorderAuthenticatePayment` | `destructive` | Submit or Resend OTP |
| `payments.pgorderFetchPayment` | `cashfree.api.payments.pgorderFetchPayment` | `read` | Get Payment by ID |
| `payments.pgorderFetchPayments` | `cashfree.api.payments.pgorderFetchPayments` | `read` | Get Payments for an Order |
| `payments.pgpayOrder` | `cashfree.api.payments.pgpayOrder` | `destructive` | Order Pay |
| `payments.pgpayOrderAuthorizeOnly` | `cashfree.api.payments.pgpayOrderAuthorizeOnly` | `destructive` | Order Pay Authorise Only |
| `pgReconciliation.pgfetchRecon` | `cashfree.api.pgReconciliation.pgfetchRecon` | `read` | PG Reconciliation |
| `reconciliation.pgesreconVendor` | `cashfree.api.reconciliation.pgesreconVendor` | `read` | Vendor Reconciliation API |
| `refunds.pgorderCreateRefund` | `cashfree.api.refunds.pgorderCreateRefund` | `destructive` | Create Refund |
| `refunds.pgorderFetchRefund` | `cashfree.api.refunds.pgorderFetchRefund` | `read` | Get Refund |
| `refunds.pgorderFetchRefunds` | `cashfree.api.refunds.pgorderFetchRefunds` | `read` | Get All Refunds for an Order |
| `refunds.pgorderUpdateRefund` | `cashfree.api.refunds.pgorderUpdateRefund` | `destructive` | Update Refund |
| `settlementReconciliation.pgfetchSettlements` | `cashfree.api.settlementReconciliation.pgfetchSettlements` | `read` | Get All Settlements |
| `settlementReconciliation.pgsettlementFetchRecon` | `cashfree.api.settlementReconciliation.pgsettlementFetchRecon` | `read` | Settlement Reconciliation |
| `settlements.markForSettlement` | `cashfree.api.settlements.markForSettlement` | `destructive` | Mark Order For Settlement |
| `settlements.pgorderFetchSettlement` | `cashfree.api.settlements.pgorderFetchSettlement` | `read` | Get Settlements by Order ID |
| `simulation.pgfetchEasySplitSandboxStatus` | `cashfree.api.simulation.pgfetchEasySplitSandboxStatus` | `read` | Fetch Easy Split Status |
| `simulation.pgfetchSettlementSimulation` | `cashfree.api.simulation.pgfetchSettlementSimulation` | `read` | Fetch Settlement Simulation |
| `simulation.pgfetchSimulation` | `cashfree.api.simulation.pgfetchSimulation` | `read` | Fetch Simulation |
| `simulation.pgsimulatePayment` | `cashfree.api.simulation.pgsimulatePayment` | `destructive` | Simulate Payment |
| `simulation.pgsimulateSettlement` | `cashfree.api.simulation.pgsimulateSettlement` | `destructive` | Simulate Settlement Payment |
| `simulation.pgsimulateVendorSettlement` | `cashfree.api.simulation.pgsimulateVendorSettlement` | `destructive` | Simulate Vendor Settlement |
| `softPos.sposCreateTerminal` | `cashfree.api.softPos.sposCreateTerminal` | `destructive` | Create Terminal |
| `softPos.sposCreateTerminalTransaction` | `cashfree.api.softPos.sposCreateTerminalTransaction` | `destructive` | Create Terminal Transaction |
| `softPos.sposDemapSoundboxVpa` | `cashfree.api.softPos.sposDemapSoundboxVpa` | `destructive` | Demap Soundbox Vpa |
| `softPos.sposFetchTerminal` | `cashfree.api.softPos.sposFetchTerminal` | `read` | Get Terminal Status using Phone Number |
| `softPos.sposFetchTerminalQrcodes` | `cashfree.api.softPos.sposFetchTerminalQrcodes` | `read` | Fetch Terminal QR Codes |
| `softPos.sposFetchTerminalSoundboxVpa` | `cashfree.api.softPos.sposFetchTerminalSoundboxVpa` | `read` | Fetch Terminal Soundbox vpa |
| `softPos.sposFetchTerminalTransaction` | `cashfree.api.softPos.sposFetchTerminalTransaction` | `read` | Get Terminal Transaction |
| `softPos.sposFetchTerminalTransactions` | `cashfree.api.softPos.sposFetchTerminalTransactions` | `read` | Get list of terminal transactions |
| `softPos.sposOnboardSoundboxVpa` | `cashfree.api.softPos.sposOnboardSoundboxVpa` | `destructive` | Onboard Soundbox Vpa |
| `softPos.sposUpdateSoundboxVpa` | `cashfree.api.softPos.sposUpdateSoundboxVpa` | `destructive` | Update Soundbox Vpa |
| `softPos.sposUpdateTerminal` | `cashfree.api.softPos.sposUpdateTerminal` | `destructive` | Update Terminal |
| `softPos.sposUpdateTerminalStatus` | `cashfree.api.softPos.sposUpdateTerminalStatus` | `destructive` | Update Terminal Status |
| `subscription.generateTransactionReturnSummary` | `cashfree.api.subscription.generateTransactionReturnSummary` | `destructive` | Generate Transaction Return Summary |
| `subscription.subsCreateControlledExecution` | `cashfree.api.subscription.subsCreateControlledExecution` | `destructive` | Create Controlled Execution |
| `subscription.subsCreateControlledNotification` | `cashfree.api.subscription.subsCreateControlledNotification` | `destructive` | Create Controlled Notification |
| `subscription.subsCreatePayment` | `cashfree.api.subscription.subsCreatePayment` | `destructive` | Raise a Charge or Create an Auth |
| `subscription.subsCreatePlan` | `cashfree.api.subscription.subsCreatePlan` | `write` | Create a Plan |
| `subscription.subsCreateRefund` | `cashfree.api.subscription.subsCreateRefund` | `destructive` | Create a Refund |
| `subscription.subsCreateSubscription` | `cashfree.api.subscription.subsCreateSubscription` | `destructive` | Create Subscription |
| `subscription.subscriptionEligibility` | `cashfree.api.subscription.subscriptionEligibility` | `read` | Get All the Payment Method Details Available for Subscription Payments |
| `subscription.subsFetchControlledExecution` | `cashfree.api.subscription.subsFetchControlledExecution` | `read` | Fetch Controlled Execution |
| `subscription.subsFetchControlledExecutions` | `cashfree.api.subscription.subsFetchControlledExecutions` | `read` | Fetch All Controlled Executions |
| `subscription.subsFetchControlledNotification` | `cashfree.api.subscription.subsFetchControlledNotification` | `read` | Fetch Controlled Notification |
| `subscription.subsFetchControlledNotifications` | `cashfree.api.subscription.subsFetchControlledNotifications` | `read` | Fetch All Controlled Notifications |
| `subscription.subsFetchPlan` | `cashfree.api.subscription.subsFetchPlan` | `read` | Fetch Plan |
| `subscription.subsFetchSubscription` | `cashfree.api.subscription.subsFetchSubscription` | `read` | Fetch Subscription |
| `subscription.subsFetchSubscriptionPayment` | `cashfree.api.subscription.subsFetchSubscriptionPayment` | `read` | Fetch Details of a Single Payment |
| `subscription.subsFetchSubscriptionPayments` | `cashfree.api.subscription.subsFetchSubscriptionPayments` | `read` | Fetch Details of All Payments of a Subscription |
| `subscription.subsFetchSubscriptionRefund` | `cashfree.api.subscription.subsFetchSubscriptionRefund` | `read` | Fetch Details of a Refund |
| `subscription.subsManageSubscription` | `cashfree.api.subscription.subsManageSubscription` | `destructive` | Manage Subscription |
| `subscription.subsManageSubscriptionPayment` | `cashfree.api.subscription.subsManageSubscriptionPayment` | `destructive` | Manage a Single Payment |
| `tokenVault.pgcustomerDeleteInstrument` | `cashfree.api.tokenVault.pgcustomerDeleteInstrument` | `destructive` | Delete Saved Card Instrument |
| `tokenVault.pgcustomerFetchInstrument` | `cashfree.api.tokenVault.pgcustomerFetchInstrument` | `read` | Fetch Specific Saved Card Instrument |
| `tokenVault.pgcustomerFetchInstruments` | `cashfree.api.tokenVault.pgcustomerFetchInstruments` | `read` | Fetch All Saved Card Instrument |
| `transfersV2.payoutFetchBatchTransfer` | `cashfree.api.transfersV2.payoutFetchBatchTransfer` | `read` | Get Batch Transfer Status V2 |
| `transfersV2.payoutFetchTransfer` | `cashfree.api.transfersV2.payoutFetchTransfer` | `read` | Get Transfer Status V2 |
| `transfersV2.payoutInitiateBatchTransfer` | `cashfree.api.transfersV2.payoutInitiateBatchTransfer` | `destructive` | Batch Transfer V2 |
| `transfersV2.payoutInitiateTransfer` | `cashfree.api.transfersV2.payoutInitiateTransfer` | `destructive` | Standard Transfer V2 |
| `utilities.pgcreatePar` | `cashfree.api.utilities.pgcreatePar` | `destructive` | Get PAR |
| `utilities.pggetCardBin` | `cashfree.api.utilities.pggetCardBin` | `read` | Get Card BIN Details |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cashfree

## License

Apache-2.0
