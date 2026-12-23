# @corsair-dev/orb

Orb plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/orb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alert.createCustomerAlert` | `orb.api.alert.createCustomerAlert` | `destructive` | Create customer alert |
| `alert.createCustomerAlertExternalCustomerId` | `orb.api.alert.createCustomerAlertExternalCustomerId` | `destructive` | Create customer alert by external ID |
| `alert.createPlanAlert` | `orb.api.alert.createPlanAlert` | `destructive` | Create plan alert |
| `alert.createSubscriptionAlert` | `orb.api.alert.createSubscriptionAlert` | `destructive` | Create subscription alert |
| `alert.deleteAlert` | `orb.api.alert.deleteAlert` | `destructive` | Delete alert |
| `alert.disableAlert` | `orb.api.alert.disableAlert` | `destructive` | Disable alert by ID |
| `alert.enableAlert` | `orb.api.alert.enableAlert` | `destructive` | Enable alert by ID |
| `alert.fetchAlert` | `orb.api.alert.fetchAlert` | `read` | Fetch alert |
| `alert.listAlerts` | `orb.api.alert.listAlerts` | `read` | List alerts |
| `alert.updateAlert` | `orb.api.alert.updateAlert` | `destructive` | Update alert |
| `availability.ping` | `orb.api.availability.ping` | `read` | Check availability |
| `billingEntity.archiveBillingEntity` | `orb.api.billingEntity.archiveBillingEntity` | `destructive` | Archive billing entity |
| `billingEntity.archiveBillingEntityExternalId` | `orb.api.billingEntity.archiveBillingEntityExternalId` | `destructive` | Archive billing entity by external ID |
| `billingEntity.createBillingEntity` | `orb.api.billingEntity.createBillingEntity` | `destructive` | Create billing entity |
| `billingEntity.fetchBillingEntity` | `orb.api.billingEntity.fetchBillingEntity` | `read` | Fetch billing entity |
| `billingEntity.fetchBillingEntityExternalId` | `orb.api.billingEntity.fetchBillingEntityExternalId` | `read` | Fetch billing entity by external ID |
| `billingEntity.listBillingEntities` | `orb.api.billingEntity.listBillingEntities` | `read` | List billing entities |
| `billingEntity.unarchiveBillingEntity` | `orb.api.billingEntity.unarchiveBillingEntity` | `destructive` | Unarchive billing entity |
| `billingEntity.unarchiveBillingEntityExternalId` | `orb.api.billingEntity.unarchiveBillingEntityExternalId` | `destructive` | Unarchive billing entity by external ID |
| `billingEntity.updateBillingEntity` | `orb.api.billingEntity.updateBillingEntity` | `destructive` | Update billing entity |
| `billingEntity.updateBillingEntityExternalId` | `orb.api.billingEntity.updateBillingEntityExternalId` | `destructive` | Update billing entity by external ID |
| `coupon.archiveCoupon` | `orb.api.coupon.archiveCoupon` | `destructive` | Archive coupon |
| `coupon.createCoupon` | `orb.api.coupon.createCoupon` | `write` | Create coupon |
| `coupon.fetchCoupon` | `orb.api.coupon.fetchCoupon` | `read` | Fetch coupon |
| `coupon.listCoupons` | `orb.api.coupon.listCoupons` | `read` | List coupons |
| `coupon.listCouponSubscriptions` | `orb.api.coupon.listCouponSubscriptions` | `read` | List coupon subscriptions |
| `credit.createLedgerEntry` | `orb.api.credit.createLedgerEntry` | `destructive` | Create ledger entry |
| `credit.createLedgerEntryExternalId` | `orb.api.credit.createLedgerEntryExternalId` | `destructive` | Create ledger entry by external ID |
| `credit.createTopUp` | `orb.api.credit.createTopUp` | `destructive` | Create top-up |
| `credit.createTopUpExternalId` | `orb.api.credit.createTopUpExternalId` | `destructive` | Create top-up by external ID |
| `credit.deleteCreditBlock` | `orb.api.credit.deleteCreditBlock` | `destructive` | Delete credit block |
| `credit.deleteTopUp` | `orb.api.credit.deleteTopUp` | `destructive` | Deactivate top-up |
| `credit.deleteTopUpExternalId` | `orb.api.credit.deleteTopUpExternalId` | `destructive` | Deactivate top-up by external ID |
| `credit.fetchCreditBlock` | `orb.api.credit.fetchCreditBlock` | `read` | Fetch credit block |
| `credit.fetchCustomerCreditBalanceSummary` | `orb.api.credit.fetchCustomerCreditBalanceSummary` | `read` | Fetch customer credit balance summary |
| `credit.fetchCustomerCreditBalanceSummaryExternalId` | `orb.api.credit.fetchCustomerCreditBalanceSummaryExternalId` | `read` | Fetch customer credit balance summary by external customer id |
| `credit.fetchCustomerCredits` | `orb.api.credit.fetchCustomerCredits` | `read` | Fetch customer credit balance |
| `credit.fetchCustomerCreditsExternalId` | `orb.api.credit.fetchCustomerCreditsExternalId` | `read` | Fetch customer credit balance by external customer id |
| `credit.fetchCustomerCreditsLedger` | `orb.api.credit.fetchCustomerCreditsLedger` | `read` | Fetch customer credits ledger |
| `credit.fetchCustomerCreditsLedgerExternalId` | `orb.api.credit.fetchCustomerCreditsLedgerExternalId` | `read` | Fetch customer credits ledger by external ID |
| `credit.listCreditBlockInvoices` | `orb.api.credit.listCreditBlockInvoices` | `read` | List invoices for credit block |
| `credit.listTopUps` | `orb.api.credit.listTopUps` | `read` | List top-ups |
| `credit.listTopUpsExternalId` | `orb.api.credit.listTopUpsExternalId` | `read` | List top-ups by external ID |
| `credit.updateCreditBlock` | `orb.api.credit.updateCreditBlock` | `destructive` | Update credit block |
| `creditNote.createCreditNote` | `orb.api.creditNote.createCreditNote` | `destructive` | Create credit note |
| `creditNote.fetchCreditNote` | `orb.api.creditNote.fetchCreditNote` | `read` | Fetch credit note |
| `creditNote.listCreditNotes` | `orb.api.creditNote.listCreditNotes` | `read` | List credit notes |
| `customer.createCustomer` | `orb.api.customer.createCustomer` | `write` | Create customer |
| `customer.createCustomerBalanceTransaction` | `orb.api.customer.createCustomerBalanceTransaction` | `destructive` | Create customer balance transaction |
| `customer.createCustomerPaymentGatewayConnection` | `orb.api.customer.createCustomerPaymentGatewayConnection` | `destructive` | Create customer payment gateway connection |
| `customer.createCustomerPaymentGatewayConnectionExternalId` | `orb.api.customer.createCustomerPaymentGatewayConnectionExternalId` | `destructive` | Create customer payment gateway connection by external ID |
| `customer.createCustomerPortalSession` | `orb.api.customer.createCustomerPortalSession` | `destructive` | Create portal session |
| `customer.createCustomerPortalSessionByExternalId` | `orb.api.customer.createCustomerPortalSessionByExternalId` | `destructive` | Create portal session by external ID |
| `customer.deleteCustomer` | `orb.api.customer.deleteCustomer` | `destructive` | Delete customer |
| `customer.deleteCustomerPaymentGatewayConnection` | `orb.api.customer.deleteCustomerPaymentGatewayConnection` | `destructive` | Delete customer payment gateway connection |
| `customer.deleteCustomerPaymentGatewayConnectionExternalId` | `orb.api.customer.deleteCustomerPaymentGatewayConnectionExternalId` | `destructive` | Delete customer payment gateway connection by external ID |
| `customer.fetchCustomer` | `orb.api.customer.fetchCustomer` | `read` | Fetch customer |
| `customer.fetchCustomerCosts` | `orb.api.customer.fetchCustomerCosts` | `read` | Fetch customer costs |
| `customer.fetchCustomerCostsExternalId` | `orb.api.customer.fetchCustomerCostsExternalId` | `read` | Fetch customer costs by external ID |
| `customer.fetchCustomerExternalId` | `orb.api.customer.fetchCustomerExternalId` | `read` | Fetch customer by external ID |
| `customer.listBalanceTransactions` | `orb.api.customer.listBalanceTransactions` | `read` | List balance transactions |
| `customer.listCustomerPaymentGatewayConnections` | `orb.api.customer.listCustomerPaymentGatewayConnections` | `read` | List customer payment gateway connections |
| `customer.listCustomerPaymentGatewayConnectionsExternalId` | `orb.api.customer.listCustomerPaymentGatewayConnectionsExternalId` | `read` | List customer payment gateway connections by external ID |
| `customer.listCustomers` | `orb.api.customer.listCustomers` | `read` | List customers |
| `customer.syncCustomerPaymentMethodsFromGateway` | `orb.api.customer.syncCustomerPaymentMethodsFromGateway` | `destructive` | Update payment methods from payment provider |
| `customer.syncCustomerPaymentMethodsFromGatewayByExternalId` | `orb.api.customer.syncCustomerPaymentMethodsFromGatewayByExternalId` | `destructive` | Update payment methods from payment provider |
| `customer.updateCustomer` | `orb.api.customer.updateCustomer` | `destructive` | Update customer |
| `customer.updateCustomerExternalId` | `orb.api.customer.updateCustomerExternalId` | `destructive` | Update customer by external ID |
| `customer.updateCustomerPaymentGatewayConnection` | `orb.api.customer.updateCustomerPaymentGatewayConnection` | `destructive` | Update customer payment gateway connection |
| `customer.updateCustomerPaymentGatewayConnectionExternalId` | `orb.api.customer.updateCustomerPaymentGatewayConnectionExternalId` | `destructive` | Update customer payment gateway connection by external ID |
| `dimensionalPriceGroup.createDimensionalPriceGroup` | `orb.api.dimensionalPriceGroup.createDimensionalPriceGroup` | `write` | Create dimensional price group |
| `dimensionalPriceGroup.createDimensionalPriceGroupPrices` | `orb.api.dimensionalPriceGroup.createDimensionalPriceGroupPrices` | `destructive` | Create dimensional price group prices |
| `dimensionalPriceGroup.fetchDimensionalPriceGroup` | `orb.api.dimensionalPriceGroup.fetchDimensionalPriceGroup` | `read` | Fetch dimensional price group |
| `dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId` | `orb.api.dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId` | `read` | Fetch dimensional price group by external ID |
| `dimensionalPriceGroup.listDimensionalPriceGroupPrices` | `orb.api.dimensionalPriceGroup.listDimensionalPriceGroupPrices` | `read` | List dimensional price group prices |
| `dimensionalPriceGroup.listDimensionalPriceGroups` | `orb.api.dimensionalPriceGroup.listDimensionalPriceGroups` | `read` | List dimensional price groups |
| `dimensionalPriceGroup.updateDimensionalPriceGroup` | `orb.api.dimensionalPriceGroup.updateDimensionalPriceGroup` | `destructive` | Update dimensional price group |
| `dimensionalPriceGroup.updateDimensionalPriceGroupExternal` | `orb.api.dimensionalPriceGroup.updateDimensionalPriceGroupExternal` | `destructive` | Update dimensional price group by external ID |
| `event.amendEvent` | `orb.api.event.amendEvent` | `destructive` | Amend event |
| `event.closeBackfill` | `orb.api.event.closeBackfill` | `destructive` | Close backfill |
| `event.createBackfill` | `orb.api.event.createBackfill` | `destructive` | Create backfill |
| `event.deprecateEvent` | `orb.api.event.deprecateEvent` | `destructive` | Deprecate event |
| `event.fetchBackfill` | `orb.api.event.fetchBackfill` | `read` | Fetch backfill |
| `event.getEventVolume` | `orb.api.event.getEventVolume` | `read` | Get event volume |
| `event.ingest` | `orb.api.event.ingest` | `destructive` | Ingest events |
| `event.listBackfills` | `orb.api.event.listBackfills` | `read` | List backfills |
| `event.revertBackfill` | `orb.api.event.revertBackfill` | `destructive` | Revert backfill |
| `event.searchEvents` | `orb.api.event.searchEvents` | `read` | Search events |
| `invoice.createInvoice` | `orb.api.invoice.createInvoice` | `destructive` | Create a one-off invoice |
| `invoice.createInvoiceLineItem` | `orb.api.invoice.createInvoiceLineItem` | `destructive` | Create invoice line item |
| `invoice.deleteInvoiceLineItem` | `orb.api.invoice.deleteInvoiceLineItem` | `destructive` | Delete invoice line item |
| `invoice.fetchInvoice` | `orb.api.invoice.fetchInvoice` | `read` | Fetch invoice |
| `invoice.fetchUpcomingInvoice` | `orb.api.invoice.fetchUpcomingInvoice` | `read` | Fetch upcoming invoice |
| `invoice.issueInvoice` | `orb.api.invoice.issueInvoice` | `destructive` | Issue invoice |
| `invoice.issueInvoiceSummary` | `orb.api.invoice.issueInvoiceSummary` | `destructive` | Issue invoice summary |
| `invoice.listInvoices` | `orb.api.invoice.listInvoices` | `read` | List invoices |
| `invoice.listInvoicesSummary` | `orb.api.invoice.listInvoicesSummary` | `read` | List invoices summary |
| `invoice.markInvoiceAsPaid` | `orb.api.invoice.markInvoiceAsPaid` | `destructive` | Mark invoice as paid |
| `invoice.payInvoice` | `orb.api.invoice.payInvoice` | `destructive` | Pay invoice |
| `invoice.regenerateInvoicePdf` | `orb.api.invoice.regenerateInvoicePdf` | `destructive` | Regenerate invoice PDF |
| `invoice.regenerateReceiptPdf` | `orb.api.invoice.regenerateReceiptPdf` | `destructive` | Regenerate receipt PDF |
| `invoice.updateInvoice` | `orb.api.invoice.updateInvoice` | `destructive` | Update invoice |
| `invoice.voidInvoice` | `orb.api.invoice.voidInvoice` | `destructive` | Void invoice |
| `item.archiveItem` | `orb.api.item.archiveItem` | `destructive` | Archive item |
| `item.createItem` | `orb.api.item.createItem` | `write` | Create item |
| `item.fetchItem` | `orb.api.item.fetchItem` | `read` | Fetch item |
| `item.listItems` | `orb.api.item.listItems` | `read` | List items |
| `item.updateItem` | `orb.api.item.updateItem` | `write` | Update item |
| `license.bulkSetLicenseState` | `orb.api.license.bulkSetLicenseState` | `destructive` | Set license states in bulk |
| `license.createLicense` | `orb.api.license.createLicense` | `destructive` | Create a new license for a user |
| `license.deactivateLicense` | `orb.api.license.deactivateLicense` | `destructive` | Deactivate license |
| `license.fetchLicense` | `orb.api.license.fetchLicense` | `read` | Fetch license |
| `license.fetchLicenseExternalId` | `orb.api.license.fetchLicenseExternalId` | `read` | Fetch license by external license id |
| `license.getLicenseUsageByExternalId` | `orb.api.license.getLicenseUsageByExternalId` | `read` | Get usage for a license by external license ID |
| `license.getLicenseUsageById` | `orb.api.license.getLicenseUsageById` | `read` | Get usage for a specific license |
| `license.getLicenseUsageByType` | `orb.api.license.getLicenseUsageByType` | `read` | Get usage for all licenses of a type on a subscription |
| `license.listLicenses` | `orb.api.license.listLicenses` | `read` | List licenses |
| `licenseType.createLicenseType` | `orb.api.licenseType.createLicenseType` | `write` | Create license type |
| `licenseType.fetchLicenseType` | `orb.api.licenseType.fetchLicenseType` | `read` | Fetch license type |
| `licenseType.listLicenseTypes` | `orb.api.licenseType.listLicenseTypes` | `read` | List license types |
| `metric.archiveMetric` | `orb.api.metric.archiveMetric` | `destructive` | Archive metric |
| `metric.createMetric` | `orb.api.metric.createMetric` | `write` | Create metric |
| `metric.fetchMetric` | `orb.api.metric.fetchMetric` | `read` | Get metric |
| `metric.listMetrics` | `orb.api.metric.listMetrics` | `read` | List metrics |
| `metric.publishMetric` | `orb.api.metric.publishMetric` | `destructive` | Publish metric |
| `metric.unarchiveMetric` | `orb.api.metric.unarchiveMetric` | `destructive` | Unarchive metric |
| `metric.updateMetric` | `orb.api.metric.updateMetric` | `destructive` | Update metric |
| `migration.cancelMigrationById` | `orb.api.migration.cancelMigrationById` | `destructive` | Cancel migration by ID |
| `migration.createMigration` | `orb.api.migration.createMigration` | `destructive` | Create migration |
| `migration.fetchMigrationById` | `orb.api.migration.fetchMigrationById` | `read` | Fetch migration by ID |
| `migration.listAllMigrations` | `orb.api.migration.listAllMigrations` | `read` | List all migrations |
| `migration.listMigrationSubscriptions` | `orb.api.migration.listMigrationSubscriptions` | `read` | List migration subscriptions |
| `paymentGatewayConnection.fetchPaymentGatewayConnection` | `orb.api.paymentGatewayConnection.fetchPaymentGatewayConnection` | `read` | Fetch payment gateway connection |
| `paymentGatewayConnection.listPaymentGatewayConnections` | `orb.api.paymentGatewayConnection.listPaymentGatewayConnections` | `read` | List payment gateway connections |
| `plan.cancelMigration` | `orb.api.plan.cancelMigration` | `destructive` | Cancel migration |
| `plan.createPlan` | `orb.api.plan.createPlan` | `write` | Create plan |
| `plan.createPlanVersion` | `orb.api.plan.createPlanVersion` | `destructive` | Create plan version |
| `plan.createPlanVersionExternalId` | `orb.api.plan.createPlanVersionExternalId` | `destructive` | Create plan version by external ID |
| `plan.discardPlanVersionDraft` | `orb.api.plan.discardPlanVersionDraft` | `destructive` | Discard plan version draft |
| `plan.discardPlanVersionDraftExternalId` | `orb.api.plan.discardPlanVersionDraftExternalId` | `destructive` | Discard plan version draft by external ID |
| `plan.fetchMigration` | `orb.api.plan.fetchMigration` | `read` | Fetch migration |
| `plan.fetchPlan` | `orb.api.plan.fetchPlan` | `read` | Fetch plan |
| `plan.fetchPlanExternalId` | `orb.api.plan.fetchPlanExternalId` | `read` | Fetch plan by external ID |
| `plan.fetchPlanVersion` | `orb.api.plan.fetchPlanVersion` | `read` | Fetch plan version |
| `plan.fetchPlanVersionDraft` | `orb.api.plan.fetchPlanVersionDraft` | `read` | Fetch plan version draft |
| `plan.fetchPlanVersionDraftExternalId` | `orb.api.plan.fetchPlanVersionDraftExternalId` | `read` | Fetch plan version draft by external ID |
| `plan.fetchPlanVersionExternalId` | `orb.api.plan.fetchPlanVersionExternalId` | `read` | Fetch plan version by external ID |
| `plan.listMigrations` | `orb.api.plan.listMigrations` | `read` | List migrations |
| `plan.listPlans` | `orb.api.plan.listPlans` | `read` | List plans |
| `plan.publishPlanVersionDraft` | `orb.api.plan.publishPlanVersionDraft` | `destructive` | Publish plan version draft |
| `plan.publishPlanVersionDraftExternalId` | `orb.api.plan.publishPlanVersionDraftExternalId` | `destructive` | Publish plan version draft by external ID |
| `plan.savePlanVersionDraft` | `orb.api.plan.savePlanVersionDraft` | `write` | Save plan version draft |
| `plan.savePlanVersionDraftExternalId` | `orb.api.plan.savePlanVersionDraftExternalId` | `write` | Save plan version draft by external ID |
| `plan.setDefaultVersion` | `orb.api.plan.setDefaultVersion` | `destructive` | Set plan version as default |
| `plan.setDefaultVersionExternalId` | `orb.api.plan.setDefaultVersionExternalId` | `destructive` | Set plan version as default by external ID |
| `plan.updatePlan` | `orb.api.plan.updatePlan` | `destructive` | Update plan by id |
| `plan.updatePlanExternal` | `orb.api.plan.updatePlanExternal` | `destructive` | Update plan by external ID |
| `price.createPrice` | `orb.api.price.createPrice` | `write` | Create price |
| `price.evaluateMultiplePrices` | `orb.api.price.evaluateMultiplePrices` | `destructive` | Evaluate multiple prices |
| `price.evaluatePreviewEvents` | `orb.api.price.evaluatePreviewEvents` | `destructive` | Evaluate preview events |
| `price.evaluatePrice` | `orb.api.price.evaluatePrice` | `destructive` | Evaluate price |
| `price.fetchPrice` | `orb.api.price.fetchPrice` | `read` | Fetch price |
| `price.fetchPriceExternalId` | `orb.api.price.fetchPriceExternalId` | `read` | Fetch price by external price id |
| `price.listPrices` | `orb.api.price.listPrices` | `read` | List prices |
| `price.updatePrice` | `orb.api.price.updatePrice` | `destructive` | Update price |
| `price.updatePriceByExternalId` | `orb.api.price.updatePriceByExternalId` | `destructive` | Update price by external price id |
| `priceInterval.addEditPriceIntervals` | `orb.api.priceInterval.addEditPriceIntervals` | `destructive` | Add or edit price intervals |
| `subscription.cancelSubscription` | `orb.api.subscription.cancelSubscription` | `destructive` | Cancel subscription |
| `subscription.createSubscription` | `orb.api.subscription.createSubscription` | `destructive` | Create subscription |
| `subscription.fetchSubscription` | `orb.api.subscription.fetchSubscription` | `read` | Fetch subscription |
| `subscription.fetchSubscriptionCosts` | `orb.api.subscription.fetchSubscriptionCosts` | `read` | Fetch subscription costs |
| `subscription.fetchSubscriptionSchedule` | `orb.api.subscription.fetchSubscriptionSchedule` | `read` | Fetch subscription schedule |
| `subscription.fetchSubscriptionUsage` | `orb.api.subscription.fetchSubscriptionUsage` | `read` | Fetch subscription usage |
| `subscription.listSubscriptions` | `orb.api.subscription.listSubscriptions` | `read` | List subscriptions |
| `subscription.listSubscriptionsSummary` | `orb.api.subscription.listSubscriptionsSummary` | `read` | List subscription summaries |
| `subscription.redeemCoupon` | `orb.api.subscription.redeemCoupon` | `destructive` | Redeem Coupon |
| `subscription.schedulePlanChange` | `orb.api.subscription.schedulePlanChange` | `destructive` | Schedule plan change |
| `subscription.triggerPhase` | `orb.api.subscription.triggerPhase` | `destructive` | Trigger phase |
| `subscription.unscheduleCancellation` | `orb.api.subscription.unscheduleCancellation` | `destructive` | Unschedule subscription cancellation |
| `subscription.unscheduleFixedFeeQuantity` | `orb.api.subscription.unscheduleFixedFeeQuantity` | `destructive` | Unschedule fixed fee quantity updates |
| `subscription.unschedulePlanChange` | `orb.api.subscription.unschedulePlanChange` | `destructive` | Unschedule plan change |
| `subscription.updateFixedFeeQuantity` | `orb.api.subscription.updateFixedFeeQuantity` | `destructive` | Update price quantity |
| `subscription.updateSubscription` | `orb.api.subscription.updateSubscription` | `destructive` | Update subscription |
| `subscription.updateTrial` | `orb.api.subscription.updateTrial` | `destructive` | Update trial for subscription |
| `subscriptionChange.applySubscriptionChange` | `orb.api.subscriptionChange.applySubscriptionChange` | `destructive` | Apply subscription change |
| `subscriptionChange.cancelSubscriptionChange` | `orb.api.subscriptionChange.cancelSubscriptionChange` | `destructive` | Cancel subscription change |
| `subscriptionChange.fetchSubscriptionChange` | `orb.api.subscriptionChange.fetchSubscriptionChange` | `read` | Fetch subscription change |
| `subscriptionChange.listSubscriptionChanges` | `orb.api.subscriptionChange.listSubscriptionChanges` | `read` | List subscription changes |
| `webhookEndpoint.createWebhookEndpoint` | `orb.api.webhookEndpoint.createWebhookEndpoint` | `destructive` | Create a webhook endpoint and return its signing secret once |
| `webhookEndpoint.deleteWebhookEndpoint` | `orb.api.webhookEndpoint.deleteWebhookEndpoint` | `destructive` | Delete webhook endpoint |
| `webhookEndpoint.disableWebhookEndpoint` | `orb.api.webhookEndpoint.disableWebhookEndpoint` | `destructive` | Disable webhook endpoint |
| `webhookEndpoint.enableWebhookEndpoint` | `orb.api.webhookEndpoint.enableWebhookEndpoint` | `destructive` | Enable webhook endpoint |
| `webhookEndpoint.fetchWebhookEndpoint` | `orb.api.webhookEndpoint.fetchWebhookEndpoint` | `read` | Fetch webhook endpoint |
| `webhookEndpoint.listWebhookEndpoints` | `orb.api.webhookEndpoint.listWebhookEndpoints` | `read` | List webhook endpoints |
| `webhookEndpoint.updateWebhookEndpoint` | `orb.api.webhookEndpoint.updateWebhookEndpoint` | `destructive` | Update webhook endpoint |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/orb

## License

Apache-2.0
