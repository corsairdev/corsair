# @corsair-dev/zuora

Zuora plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/zuora
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountingCodes.deleteAccountingCode` | `zuora.api.accountingCodes.deleteAccountingCode` | `destructive` | Delete an accounting code |
| `accountingCodes.getAccountingCode` | `zuora.api.accountingCodes.getAccountingCode` | `read` | Retrieve an accounting code |
| `accountingCodes.getAllAccountingCodes` | `zuora.api.accountingCodes.getAllAccountingCodes` | `read` | List all accounting codes |
| `accountingCodes.postAccountingCode` | `zuora.api.accountingCodes.postAccountingCode` | `destructive` | Create an accounting code |
| `accountingCodes.putAccountingCode` | `zuora.api.accountingCodes.putAccountingCode` | `destructive` | Update an accounting code |
| `accountingCodes.putActivateAccountingCode` | `zuora.api.accountingCodes.putActivateAccountingCode` | `destructive` | Activate an accounting code |
| `accountingCodes.putDeactivateAccountingCode` | `zuora.api.accountingCodes.putDeactivateAccountingCode` | `destructive` | Deactivate an accounting code |
| `accountingPeriods.deleteAccountingPeriod` | `zuora.api.accountingPeriods.deleteAccountingPeriod` | `destructive` | Delete an accounting period |
| `accountingPeriods.getAccountingPeriod` | `zuora.api.accountingPeriods.getAccountingPeriod` | `read` | Retrieve an accounting period |
| `accountingPeriods.getAllAccountingPeriods` | `zuora.api.accountingPeriods.getAllAccountingPeriods` | `read` | List all accounting periods |
| `accountingPeriods.postAccountingPeriod` | `zuora.api.accountingPeriods.postAccountingPeriod` | `destructive` | Create an accounting period |
| `accountingPeriods.putCloseAccountingPeriod` | `zuora.api.accountingPeriods.putCloseAccountingPeriod` | `destructive` | Close an accounting period |
| `accountingPeriods.putPendingCloseAccountingPeriod` | `zuora.api.accountingPeriods.putPendingCloseAccountingPeriod` | `destructive` | Set an accounting period to pending close |
| `accountingPeriods.putReopenAccountingPeriod` | `zuora.api.accountingPeriods.putReopenAccountingPeriod` | `destructive` | Reopen an accounting period |
| `accountingPeriods.putRunTrialBalance` | `zuora.api.accountingPeriods.putRunTrialBalance` | `destructive` | Run trial balance |
| `accountingPeriods.putUpdateAccountingPeriod` | `zuora.api.accountingPeriods.putUpdateAccountingPeriod` | `destructive` | Update an accounting period |
| `accounts.deleteAccount` | `zuora.api.accounts.deleteAccount` | `destructive` | Delete an account |
| `accounts.getAccount` | `zuora.api.accounts.getAccount` | `read` | Retrieve an account |
| `accounts.getAccountPaymentMethodCascading` | `zuora.api.accounts.getAccountPaymentMethodCascading` | `read` | Retrieve configuration of cascading payment methods for an account |
| `accounts.getAccountPaymentMethods` | `zuora.api.accounts.getAccountPaymentMethods` | `read` | List payment methods of an account |
| `accounts.getAccountSummary` | `zuora.api.accounts.getAccountSummary` | `read` | Retrieve an account summary |
| `accounts.getAcountDefaultPaymentMethod` | `zuora.api.accounts.getAcountDefaultPaymentMethod` | `read` | Retrieve the default payment method of an account |
| `accounts.postAccount` | `zuora.api.accounts.postAccount` | `destructive` | Create an account |
| `accounts.putAccount` | `zuora.api.accounts.putAccount` | `destructive` | Update an account |
| `accounts.putAccountPaymentMethodCascading` | `zuora.api.accounts.putAccountPaymentMethodCascading` | `destructive` | Configure cascading payment methods for an account |
| `actions.actionPostcreate` | `zuora.api.actions.actionPostcreate` | `destructive` | Create |
| `actions.actionPostdelete` | `zuora.api.actions.actionPostdelete` | `destructive` | Delete |
| `actions.actionPostquery` | `zuora.api.actions.actionPostquery` | `destructive` | Query |
| `actions.actionPostqueryMore` | `zuora.api.actions.actionPostqueryMore` | `destructive` | QueryMore |
| `actions.actionPostupdate` | `zuora.api.actions.actionPostupdate` | `destructive` | Update |
| `aggregateQueries.deleteBatchQueryJob` | `zuora.api.aggregateQueries.deleteBatchQueryJob` | `destructive` | Cancel a running aggregate query job |
| `aggregateQueries.getBatchQueryJob` | `zuora.api.aggregateQueries.getBatchQueryJob` | `read` | Retrieve an aggregate query job |
| `aggregateQueries.getLastBatchQueryJob` | `zuora.api.aggregateQueries.getLastBatchQueryJob` | `read` | Retrieve the last completed aggregate query job |
| `aggregateQueries.postBatchQueryJob` | `zuora.api.aggregateQueries.postBatchQueryJob` | `destructive` | Submit an aggregate query job |
| `apiHealth.getSystemHealthApiFailureRecords` | `zuora.api.apiHealth.getSystemHealthApiFailureRecords` | `read` | List API failure records |
| `apiHealth.getSystemHealthApiPerformanceRecords` | `zuora.api.apiHealth.getSystemHealthApiPerformanceRecords` | `read` | List API usage detail records |
| `apiHealth.getSystemHealthApiVolumeSummary` | `zuora.api.apiHealth.getSystemHealthApiVolumeSummary` | `read` | List API volume summary records |
| `attachments.deleteAttachments` | `zuora.api.attachments.deleteAttachments` | `destructive` | Delete an attachment |
| `attachments.getAttachments` | `zuora.api.attachments.getAttachments` | `read` | Retrieve an attachment |
| `attachments.getAttachmentsList` | `zuora.api.attachments.getAttachmentsList` | `read` | List attachments by object type and key |
| `attachments.putAttachments` | `zuora.api.attachments.putAttachments` | `destructive` | Update an attachment |
| `auditTrail.createAuditTrailExportJob` | `zuora.api.auditTrail.createAuditTrailExportJob` | `destructive` | Create a job to export audit trail data for a meter |
| `auditTrail.getAuditTrailEntriesForMeter` | `zuora.api.auditTrail.getAuditTrailEntriesForMeter` | `read` | Retrieve the audit trail entries for a meter |
| `auditTrail.getAuditTrailExportJobs` | `zuora.api.auditTrail.getAuditTrailExportJobs` | `read` | Retrieve the list of export jobs for a meter |
| `auditTrail.getPresignedUrlforMeterExport` | `zuora.api.auditTrail.getPresignedUrlforMeterExport` | `read` | Retrieve the presigned URL for an export job |
| `auditTrail.listPrefetchAuditRecords` | `zuora.api.auditTrail.listPrefetchAuditRecords` | `read` | List prefetch audit records |
| `billingDocuments.getBillingDocumentFilesDeletionJob` | `zuora.api.billingDocuments.getBillingDocumentFilesDeletionJob` | `read` | Retrieve a job of hard deleting billing document files |
| `billingDocuments.getBillingDocuments` | `zuora.api.billingDocuments.getBillingDocuments` | `read` | List billing documents for an account |
| `billingDocuments.postBillingDocumentFilesDeletionJob` | `zuora.api.billingDocuments.postBillingDocumentFilesDeletionJob` | `destructive` | Create a job to hard delete billing document files |
| `billingDocuments.postGenerateBillingDocuments` | `zuora.api.billingDocuments.postGenerateBillingDocuments` | `destructive` | Generate billing documents by account ID |
| `billingPreviewRun.getBillingPreviewRun` | `zuora.api.billingPreviewRun.getBillingPreviewRun` | `read` | Retrieve a billing preview run |
| `billingPreviewRun.postBillingPreviewRun` | `zuora.api.billingPreviewRun.postBillingPreviewRun` | `destructive` | Create a billing preview run |
| `billRun.deleteDeleteBillRun` | `zuora.api.billRun.deleteDeleteBillRun` | `destructive` | Delete a bill run |
| `billRun.getBillRun` | `zuora.api.billRun.getBillRun` | `read` | Retrieve a bill run |
| `billRun.postCreateBillRun` | `zuora.api.billRun.postCreateBillRun` | `destructive` | Create a bill run |
| `billRun.postEmailBillingDocumentsfromBillRun` | `zuora.api.billRun.postEmailBillingDocumentsfromBillRun` | `destructive` | Email billing documents generated from a bill run |
| `billRun.putCancelBillRun` | `zuora.api.billRun.putCancelBillRun` | `destructive` | Cancel a bill run |
| `billRun.putPostBillRun` | `zuora.api.billRun.putPostBillRun` | `destructive` | Post a bill run |
| `billRunHealth.getSystemHealthBillingDocVolumeSummary` | `zuora.api.billRunHealth.getSystemHealthBillingDocVolumeSummary` | `read` | List billing document volume summary records |
| `bulkData.cancelBulkJob` | `zuora.api.bulkData.cancelBulkJob` | `destructive` | Cancel a bulk job |
| `bulkData.createBulkJob` | `zuora.api.bulkData.createBulkJob` | `destructive` | Create a bulk job |
| `bulkData.deleteAbortJob` | `zuora.api.bulkData.deleteAbortJob` | `destructive` | Abort a bulk job |
| `bulkData.getBulkJobSummaries` | `zuora.api.bulkData.getBulkJobSummaries` | `read` | List job summaries for bulk jobs |
| `bulkData.getBulkJobSummary` | `zuora.api.bulkData.getBulkJobSummary` | `read` | Retrieve the summary of a bulk job |
| `bulkData.getMappingsForJob` | `zuora.api.bulkData.getMappingsForJob` | `read` | List mappings for a bulk job |
| `bulkData.submitBulkJob` | `zuora.api.bulkData.submitBulkJob` | `destructive` | Submit a bulk job |
| `catalog.getCatalog` | `zuora.api.catalog.getCatalog` | `read` | List all products |
| `catalog.getProduct` | `zuora.api.catalog.getProduct` | `read` | Retrieve a product |
| `catalogGroups.deleteCatalogGroup` | `zuora.api.catalogGroups.deleteCatalogGroup` | `destructive` | Delete a catalog group |
| `catalogGroups.getListAllCatalogGroups` | `zuora.api.catalogGroups.getListAllCatalogGroups` | `read` | List all catalog groups |
| `catalogGroups.getRetrieveCatalogGroup` | `zuora.api.catalogGroups.getRetrieveCatalogGroup` | `read` | Retrieve a catalog group |
| `catalogGroups.postCreateCatalogGroup` | `zuora.api.catalogGroups.postCreateCatalogGroup` | `destructive` | Create a catalog group |
| `catalogGroups.putUpdateCatalogGroup` | `zuora.api.catalogGroups.putUpdateCatalogGroup` | `destructive` | Update a catalog group |
| `commerce.addProductFeature` | `zuora.api.commerce.addProductFeature` | `destructive` | Add a feature to a product |
| `commerce.authorizeEntitlementConsumption` | `zuora.api.commerce.authorizeEntitlementConsumption` | `destructive` | Authorize entitlement consumption |
| `commerce.batchQueryAttributeMetadataForProductRatePlans` | `zuora.api.commerce.batchQueryAttributeMetadataForProductRatePlans` | `destructive` | Batch query attribute metadata for product rate plans |
| `commerce.batchQueryProductRatePlanChargesWithDynamicPricing` | `zuora.api.commerce.batchQueryProductRatePlanChargesWithDynamicPricing` | `destructive` | Batch query product rate plan charges with Dynamic Pricing |
| `commerce.bulkGrantEntitlements` | `zuora.api.commerce.bulkGrantEntitlements` | `destructive` | Create entitlement grants in bulk |
| `commerce.bulkRevokeEntitlements` | `zuora.api.commerce.bulkRevokeEntitlements` | `destructive` | Revoke entitlement grants |
| `commerce.createBillableMetric` | `zuora.api.commerce.createBillableMetric` | `destructive` | Create a billable metric |
| `commerce.createEntitlementDefinition` | `zuora.api.commerce.createEntitlementDefinition` | `destructive` | Create an entitlement definition |
| `commerce.createEntitlementGrants` | `zuora.api.commerce.createEntitlementGrants` | `destructive` | Create entitlement grants |
| `commerce.createFeature` | `zuora.api.commerce.createFeature` | `destructive` | Create a feature |
| `commerce.createPlan` | `zuora.api.commerce.createPlan` | `destructive` | Create a product rate plan |
| `commerce.createProduct` | `zuora.api.commerce.createProduct` | `destructive` | Create a product with plans and charges |
| `commerce.createProductRatePlanChargeWithDynamicPricing` | `zuora.api.commerce.createProductRatePlanChargeWithDynamicPricing` | `destructive` | Create a product rate plan charge with Dynamic Pricing |
| `commerce.deleteBillableMetric` | `zuora.api.commerce.deleteBillableMetric` | `destructive` | Delete a billable metric |
| `commerce.deleteFeature` | `zuora.api.commerce.deleteFeature` | `destructive` | Delete a feature |
| `commerce.getBillableMetric` | `zuora.api.commerce.getBillableMetric` | `read` | Retrieve a billable metric |
| `commerce.getBillableMetrics` | `zuora.api.commerce.getBillableMetrics` | `read` | List billable metrics |
| `commerce.getEntitlementAuditEvents` | `zuora.api.commerce.getEntitlementAuditEvents` | `read` | List entitlement audit events |
| `commerce.getEntitlementDefinition` | `zuora.api.commerce.getEntitlementDefinition` | `read` | Retrieve an entitlement definition |
| `commerce.getEntitlementGrant` | `zuora.api.commerce.getEntitlementGrant` | `read` | Retrieve an entitlement grant |
| `commerce.getEntitlementGrants` | `zuora.api.commerce.getEntitlementGrants` | `read` | List entitlement grants |
| `commerce.getFeature` | `zuora.api.commerce.getFeature` | `read` | Retrieve a feature |
| `commerce.getFeatures` | `zuora.api.commerce.getFeatures` | `read` | List features |
| `commerce.getProductByKey` | `zuora.api.commerce.getProductByKey` | `destructive` | Retrieve a product by key |
| `commerce.queryCommercePlansList` | `zuora.api.commerce.queryCommercePlansList` | `destructive` | Query product rate plans |
| `commerce.queryCommerceProductRatePlans` | `zuora.api.commerce.queryCommerceProductRatePlans` | `destructive` | Query product rate plan details |
| `commerce.queryLegacyProducts` | `zuora.api.commerce.queryLegacyProducts` | `destructive` | Query legacy products from the Product Catalog |
| `commerce.queryProductRatePlanChargeWithDynamicPricing` | `zuora.api.commerce.queryProductRatePlanChargeWithDynamicPricing` | `destructive` | Query a product rate plan charge with Dynamic Pricing |
| `commerce.queryPurchaseOptionsbyPrpid` | `zuora.api.commerce.queryPurchaseOptionsbyPrpid` | `destructive` | Query purchase options by PRP ID |
| `commerce.searchFeatures` | `zuora.api.commerce.searchFeatures` | `destructive` | Search features |
| `commerce.updateBillableMetric` | `zuora.api.commerce.updateBillableMetric` | `destructive` | Update a billable metric |
| `commerce.updateEntitlementDefinition` | `zuora.api.commerce.updateEntitlementDefinition` | `destructive` | Update an entitlement definition |
| `commerce.updateEntitlementGrant` | `zuora.api.commerce.updateEntitlementGrant` | `destructive` | Update an entitlement grant |
| `commerce.updateEntitlementGrantState` | `zuora.api.commerce.updateEntitlementGrantState` | `destructive` | Update entitlement grant state |
| `commerce.updateFeature` | `zuora.api.commerce.updateFeature` | `destructive` | Update a feature |
| `commerce.updateProduct` | `zuora.api.commerce.updateProduct` | `destructive` | Update a product |
| `commerce.updateProductRatePlan` | `zuora.api.commerce.updateProductRatePlan` | `destructive` | Update a product rate plan |
| `commerce.updateProductRatePlanChargeWithDynamicPricing` | `zuora.api.commerce.updateProductRatePlanChargeWithDynamicPricing` | `destructive` | Update a product rate plan charge with Dynamic Pricing |
| `commerce.updateTier` | `zuora.api.commerce.updateTier` | `destructive` | Update a product rate plan charge tier |
| `commerce.validateEntitlementAccess` | `zuora.api.commerce.validateEntitlementAccess` | `destructive` | Check entitlement access |
| `commerce.validateEntitlementFeatures` | `zuora.api.commerce.validateEntitlementFeatures` | `destructive` | Check multiple entitlements |
| `commerce.validateEntitlementsByTag` | `zuora.api.commerce.validateEntitlementsByTag` | `destructive` | Check entitlements by tag |
| `commitments.expirePrepayment` | `zuora.api.commitments.expirePrepayment` | `destructive` | Expire a commitment-linked prepayment |
| `commitments.getCommitmentBalancePreview` | `zuora.api.commitments.getCommitmentBalancePreview` | `read` | Preview the balance for a commitment |
| `commitments.getCommitmentByKey` | `zuora.api.commitments.getCommitmentByKey` | `read` | Retrieve a commitment |
| `commitments.getCommitmentPeriods` | `zuora.api.commitments.getCommitmentPeriods` | `read` | List periods for a commitment |
| `commitments.getCommitments` | `zuora.api.commitments.getCommitments` | `read` | List commitments for an account |
| `commitments.listCommitmentHistoricalChanges` | `zuora.api.commitments.listCommitmentHistoricalChanges` | `read` | List the change history for a commitment |
| `commitments.listCommitmentSchedules` | `zuora.api.commitments.listCommitmentSchedules` | `read` | List schedules for a commitment |
| `configurablePaymentRetry.getAccountCycleHistory` | `zuora.api.configurablePaymentRetry.getAccountCycleHistory` | `read` | List the retry cycle history for an account |
| `configurablePaymentRetry.getActiveAccountCycle` | `zuora.api.configurablePaymentRetry.getActiveAccountCycle` | `read` | List the active retry cycles for an account |
| `configurablePaymentRetry.getActiveDebitMemoCycle` | `zuora.api.configurablePaymentRetry.getActiveDebitMemoCycle` | `read` | List the active retry cycles for a debit memo |
| `configurablePaymentRetry.getActiveInvoiceCycle` | `zuora.api.configurablePaymentRetry.getActiveInvoiceCycle` | `read` | List the active retry cycles for an invoice |
| `configurablePaymentRetry.getAmountRecovered` | `zuora.api.configurablePaymentRetry.getAmountRecovered` | `read` | List the amount recovered metrics |
| `configurablePaymentRetry.getBaselineMetrics` | `zuora.api.configurablePaymentRetry.getBaselineMetrics` | `read` | List the baseline metrics |
| `configurablePaymentRetry.getCustomerGroupMetrics` | `zuora.api.configurablePaymentRetry.getCustomerGroupMetrics` | `read` | List the customer group metrics |
| `configurablePaymentRetry.getDebitMemoCycleHistory` | `zuora.api.configurablePaymentRetry.getDebitMemoCycleHistory` | `read` | List the retry cycle history for a debit memo. |
| `configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup` | `zuora.api.configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup` | `read` | List the document success rate metrics by customer group |
| `configurablePaymentRetry.getInvoiceCycleHistory` | `zuora.api.configurablePaymentRetry.getInvoiceCycleHistory` | `read` | List the retry cycle history for an invoice |
| `configurablePaymentRetry.postExecutePayments` | `zuora.api.configurablePaymentRetry.postExecutePayments` | `destructive` | Execute payments |
| `configurablePaymentRetry.postSubmitPaymentToCycle` | `zuora.api.configurablePaymentRetry.postSubmitPaymentToCycle` | `destructive` | Submit a payment to retry cycle |
| `configurablePaymentRetry.putExecuteAccountPayments` | `zuora.api.configurablePaymentRetry.putExecuteAccountPayments` | `destructive` | Execute the account payments |
| `configurablePaymentRetry.putExecuteDebitMemoPayment` | `zuora.api.configurablePaymentRetry.putExecuteDebitMemoPayment` | `destructive` | Execute the debit memo payment |
| `configurablePaymentRetry.putExecuteInvoicePayment` | `zuora.api.configurablePaymentRetry.putExecuteInvoicePayment` | `destructive` | Execute the invoice payment |
| `configurablePaymentRetry.putRemoveAccountFromCycle` | `zuora.api.configurablePaymentRetry.putRemoveAccountFromCycle` | `destructive` | Remove an account from retry cycle |
| `configurablePaymentRetry.putRemoveDebitMemoFromCycle` | `zuora.api.configurablePaymentRetry.putRemoveDebitMemoFromCycle` | `destructive` | Remove a debit memo from retry cycle |
| `configurablePaymentRetry.putRemoveInoviceFromCycle` | `zuora.api.configurablePaymentRetry.putRemoveInoviceFromCycle` | `destructive` | Remove an invoice from retry cycle |
| `contacts.deleteContact` | `zuora.api.contacts.deleteContact` | `destructive` | Delete a contact |
| `contacts.getContact` | `zuora.api.contacts.getContact` | `read` | Retrieve a contact |
| `contacts.postCreateContact` | `zuora.api.contacts.postCreateContact` | `destructive` | Create a contact |
| `contacts.putContact` | `zuora.api.contacts.putContact` | `destructive` | Update a contact |
| `contacts.putScrubContact` | `zuora.api.contacts.putScrubContact` | `destructive` | Scrub a contact |
| `contacts.transferContent` | `zuora.api.contacts.transferContent` | `destructive` | Transfer a contact |
| `contactSnapshots.getContactSnapshot` | `zuora.api.contactSnapshots.getContactSnapshot` | `read` | Retrieve a contact snapshot |
| `creditMemos.applyCreditMemoAsync` | `zuora.api.creditMemos.applyCreditMemoAsync` | `destructive` | Apply a credit memo aysnchronously |
| `creditMemos.deleteCreditMemo` | `zuora.api.creditMemos.deleteCreditMemo` | `destructive` | Delete a credit memo |
| `creditMemos.getApplyCreditMemoAsyncJob` | `zuora.api.creditMemos.getApplyCreditMemoAsyncJob` | `read` | Retrieve an async unapply credit memo job by ID |
| `creditMemos.getCreditMemo` | `zuora.api.creditMemos.getCreditMemo` | `read` | Retrieve a credit memo |
| `creditMemos.getCreditMemoFiles` | `zuora.api.creditMemos.getCreditMemoFiles` | `read` | List all files of a credit memo |
| `creditMemos.getCreditMemoItem` | `zuora.api.creditMemos.getCreditMemoItem` | `read` | Retrieve a credit memo item |
| `creditMemos.getCreditMemoItems` | `zuora.api.creditMemos.getCreditMemoItems` | `read` | List credit memo items |
| `creditMemos.getCreditMemoPart` | `zuora.api.creditMemos.getCreditMemoPart` | `read` | Retrieve a credit memo part |
| `creditMemos.getCreditMemoParts` | `zuora.api.creditMemos.getCreditMemoParts` | `read` | List all parts of a credit memo |
| `creditMemos.getCreditMemoPdfStatus` | `zuora.api.creditMemos.getCreditMemoPdfStatus` | `read` | Retrieve the PDF file generation status of credit memos |
| `creditMemos.getCreditMemos` | `zuora.api.creditMemos.getCreditMemos` | `read` | List credit memos |
| `creditMemos.getTaxationItemsOfCreditMemoItem` | `zuora.api.creditMemos.getTaxationItemsOfCreditMemoItem` | `read` | List all taxation items of a credit memo item |
| `creditMemos.getUnapplyCreditMemoAsyncJob` | `zuora.api.creditMemos.getUnapplyCreditMemoAsyncJob` | `read` | Retrieve an async unapply credit memo job by ID |
| `creditMemos.postCmTaxationItems` | `zuora.api.creditMemos.postCmTaxationItems` | `destructive` | Create taxation items for a credit memo |
| `creditMemos.postCreateCreditMemos` | `zuora.api.creditMemos.postCreateCreditMemos` | `destructive` | Create credit memos |
| `creditMemos.postCreditMemoFromInvoice` | `zuora.api.creditMemos.postCreditMemoFromInvoice` | `destructive` | Create a credit memo from an invoice |
| `creditMemos.postCreditMemoFromPrpc` | `zuora.api.creditMemos.postCreditMemoFromPrpc` | `destructive` | Create a credit memo from a charge |
| `creditMemos.postCreditMemoPdf` | `zuora.api.creditMemos.postCreditMemoPdf` | `destructive` | Generate a credit memo PDF file |
| `creditMemos.postEmailCreditMemo` | `zuora.api.creditMemos.postEmailCreditMemo` | `destructive` | Email a credit memo |
| `creditMemos.postRefundCreditMemo` | `zuora.api.creditMemos.postRefundCreditMemo` | `destructive` | Refund a credit memo |
| `creditMemos.putApplyCreditMemo` | `zuora.api.creditMemos.putApplyCreditMemo` | `destructive` | Apply a credit memo |
| `creditMemos.putCancelCreditMemo` | `zuora.api.creditMemos.putCancelCreditMemo` | `destructive` | Cancel a credit memo |
| `creditMemos.putPostCreditMemo` | `zuora.api.creditMemos.putPostCreditMemo` | `destructive` | Post a credit memo |
| `creditMemos.putReverseCreditMemo` | `zuora.api.creditMemos.putReverseCreditMemo` | `destructive` | Reverse a credit memo |
| `creditMemos.putUnapplyCreditMemo` | `zuora.api.creditMemos.putUnapplyCreditMemo` | `destructive` | Unapply a credit memo |
| `creditMemos.putUnpostCreditMemo` | `zuora.api.creditMemos.putUnpostCreditMemo` | `destructive` | Unpost a credit memo |
| `creditMemos.putUpdateCreditMemo` | `zuora.api.creditMemos.putUpdateCreditMemo` | `destructive` | Update a credit memo |
| `creditMemos.putUpdateCreditMemos` | `zuora.api.creditMemos.putUpdateCreditMemos` | `destructive` | Update credit memos |
| `creditMemos.putWriteOffCreditMemo` | `zuora.api.creditMemos.putWriteOffCreditMemo` | `destructive` | Write off a credit memo |
| `creditMemos.unapplyCreditMemoAsync` | `zuora.api.creditMemos.unapplyCreditMemoAsync` | `destructive` | Unapply a credit memo asynchronously |
| `customEventTriggers.deleteEventTrigger` | `zuora.api.customEventTriggers.deleteEventTrigger` | `destructive` | Delete an event trigger |
| `customEventTriggers.getEventTrigger` | `zuora.api.customEventTriggers.getEventTrigger` | `read` | Retrieve an event trigger |
| `customEventTriggers.getEventTriggers` | `zuora.api.customEventTriggers.getEventTriggers` | `read` | List event triggers |
| `customEventTriggers.postEventTrigger` | `zuora.api.customEventTriggers.postEventTrigger` | `destructive` | Create an event trigger |
| `customEventTriggers.putEventTrigger` | `zuora.api.customEventTriggers.putEventTrigger` | `destructive` | Update an event trigger |
| `customExchangeRates.getCustomExchangeRates` | `zuora.api.customExchangeRates.getCustomExchangeRates` | `read` | List custom exchange rates by currency |
| `customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace` | `zuora.api.customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace` | `read` | List custom object definitions |
| `customObjectDefinitions.getCustomObjectDefinitionByType` | `zuora.api.customObjectDefinitions.getCustomObjectDefinitionByType` | `read` | Retrieve a custom object definition |
| `customObjectDefinitions.postCustomObjectDefinitions` | `zuora.api.customObjectDefinitions.postCustomObjectDefinitions` | `destructive` | Create custom object definitions |
| `customObjectDefinitions.updateObjectDefinition` | `zuora.api.customObjectDefinitions.updateObjectDefinition` | `destructive` | Update an object definition |
| `customObjectJobs.getAllCustomObjectBulkJobs` | `zuora.api.customObjectJobs.getAllCustomObjectBulkJobs` | `read` | List all custom object bulk jobs |
| `customObjectJobs.getCustomObjectBulkJob` | `zuora.api.customObjectJobs.getCustomObjectBulkJob` | `read` | Retrieve a custom object bulk job |
| `customObjectJobs.patchCustomObjectBulkJob` | `zuora.api.customObjectJobs.patchCustomObjectBulkJob` | `destructive` | Cancel a custom object bulk job |
| `customObjectJobs.postCustomObjectBulkJob` | `zuora.api.customObjectJobs.postCustomObjectBulkJob` | `destructive` | Submit a custom object bulk job |
| `customObjectRecords.getAllRecordsForCustomObjectType` | `zuora.api.customObjectRecords.getAllRecordsForCustomObjectType` | `read` | List records for a custom object |
| `customObjectRecords.getCustomObjectRecordById` | `zuora.api.customObjectRecords.getCustomObjectRecordById` | `read` | Retrieve a custom object record |
| `customObjectRecords.postCustomObjectRecords` | `zuora.api.customObjectRecords.postCustomObjectRecords` | `destructive` | Create custom object records |
| `customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete` | `zuora.api.customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete` | `destructive` | Update or delete custom object records |
| `customObjectRecords.putCustomObjectRecord` | `zuora.api.customObjectRecords.putCustomObjectRecord` | `destructive` | Update a custom object record |
| `customPaymentMethodTypes.getOpenPaymentMethodTypePublish` | `zuora.api.customPaymentMethodTypes.getOpenPaymentMethodTypePublish` | `read` | Retrieve a published custom payment method type |
| `customPaymentMethodTypes.getOpenPaymentMethodTypeRevision` | `zuora.api.customPaymentMethodTypes.getOpenPaymentMethodTypeRevision` | `read` | Retrieve a specific draft revision of a custom payment method type |
| `customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType` | `zuora.api.customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType` | `destructive` | Create a draft custom payment method type |
| `customPaymentMethodTypes.putPublishOpenPaymentMethodType` | `zuora.api.customPaymentMethodTypes.putPublishOpenPaymentMethodType` | `destructive` | Publish a custom payment method type |
| `customPaymentMethodTypes.putUpdateOpenPaymentMethodType` | `zuora.api.customPaymentMethodTypes.putUpdateOpenPaymentMethodType` | `destructive` | Update a custom payment method type |
| `customScheduledEvents.deleteScheduledEventById` | `zuora.api.customScheduledEvents.deleteScheduledEventById` | `destructive` | Delete a scheduled event by ID |
| `customScheduledEvents.getScheduledEventById` | `zuora.api.customScheduledEvents.getScheduledEventById` | `read` | Retrieve a scheduled event by ID |
| `customScheduledEvents.getScheduledEvents` | `zuora.api.customScheduledEvents.getScheduledEvents` | `read` | List all scheduled events |
| `customScheduledEvents.postScheduledEvent` | `zuora.api.customScheduledEvents.postScheduledEvent` | `destructive` | Create a scheduled event |
| `customScheduledEvents.updateScheduledEventById` | `zuora.api.customScheduledEvents.updateScheduledEventById` | `destructive` | Update a scheduled event by ID |
| `dataBackfill.getAutoBackfillJobById` | `zuora.api.dataBackfill.getAutoBackfillJobById` | `read` | Retrieve an auto backfill job |
| `dataBackfill.getBookingDateBackfillJobById` | `zuora.api.dataBackfill.getBookingDateBackfillJobById` | `read` | Retrieve a booking date backfill job |
| `dataBackfill.getDataBackfillJobById` | `zuora.api.dataBackfill.getDataBackfillJobById` | `read` | Retrieve a data backfill job |
| `dataBackfill.getListAutoBackfillJob` | `zuora.api.dataBackfill.getListAutoBackfillJob` | `read` | List all auto backfill jobs |
| `dataBackfill.getListBookingDateBackfillJobs` | `zuora.api.dataBackfill.getListBookingDateBackfillJobs` | `read` | List all booking date backfill jobs |
| `dataBackfill.getListDataBackfillJobs` | `zuora.api.dataBackfill.getListDataBackfillJobs` | `read` | List all data backfill jobs |
| `dataBackfill.postCreateAutoBackfillJob` | `zuora.api.dataBackfill.postCreateAutoBackfillJob` | `destructive` | Create an auto backfill job |
| `dataBackfill.postCreateBookingDateBackfillJob` | `zuora.api.dataBackfill.postCreateBookingDateBackfillJob` | `destructive` | Create a booking date backfill job |
| `dataBackfill.putStopAutoBackfillJobById` | `zuora.api.dataBackfill.putStopAutoBackfillJobById` | `destructive` | Stop an auto backfill job |
| `dataBackfill.putStopBookingDateBackfillJobById` | `zuora.api.dataBackfill.putStopBookingDateBackfillJobById` | `destructive` | Stop a booking date backfill job |
| `dataBackfill.putStopDataBackfillJobById` | `zuora.api.dataBackfill.putStopDataBackfillJobById` | `destructive` | Stop a data backfill job |
| `dataIngestion.ingestUsageEvents` | `zuora.api.dataIngestion.ingestUsageEvents` | `destructive` | Ingest usage events for a meter |
| `dataLabeling.getDataLabelingJob` | `zuora.api.dataLabeling.getDataLabelingJob` | `read` | Retrieve a data labeling job |
| `dataLabeling.postDataLabelingJob` | `zuora.api.dataLabeling.postDataLabelingJob` | `destructive` | Submit a data labeling job |
| `dataQueries.deleteDataQueryJob` | `zuora.api.dataQueries.deleteDataQueryJob` | `destructive` | Cancel a data query job |
| `dataQueries.getDataQueryJob` | `zuora.api.dataQueries.getDataQueryJob` | `read` | Retrieve a data query job |
| `dataQueries.getDataQueryJobs` | `zuora.api.dataQueries.getDataQueryJobs` | `read` | List data query jobs |
| `dataQueries.postDataQueryJob` | `zuora.api.dataQueries.postDataQueryJob` | `destructive` | Submit a data query |
| `debitMemos.deleteDebitMemo` | `zuora.api.debitMemos.deleteDebitMemo` | `destructive` | Delete a debit memo |
| `debitMemos.getDebitMemo` | `zuora.api.debitMemos.getDebitMemo` | `read` | Retrieve a debit memo |
| `debitMemos.getDebitMemoApplicationParts` | `zuora.api.debitMemos.getDebitMemoApplicationParts` | `read` | List all application parts of a debit memo |
| `debitMemos.getDebitMemoFiles` | `zuora.api.debitMemos.getDebitMemoFiles` | `read` | List all files of a debit memo |
| `debitMemos.getDebitMemoItem` | `zuora.api.debitMemos.getDebitMemoItem` | `read` | Retrieve a debit memo item |
| `debitMemos.getDebitMemoItems` | `zuora.api.debitMemos.getDebitMemoItems` | `read` | List debit memo items |
| `debitMemos.getDebitMemoPdfStatus` | `zuora.api.debitMemos.getDebitMemoPdfStatus` | `read` | Retrieve the PDF file generation status of debit memos |
| `debitMemos.getDebitMemos` | `zuora.api.debitMemos.getDebitMemos` | `read` | List debit memos |
| `debitMemos.getTaxationItemsOfDebitMemoItem` | `zuora.api.debitMemos.getTaxationItemsOfDebitMemoItem` | `read` | List all taxation items of a debit memo item |
| `debitMemos.postCreateDebitMemos` | `zuora.api.debitMemos.postCreateDebitMemos` | `destructive` | Create debit memos |
| `debitMemos.postDebitMemoCollect` | `zuora.api.debitMemos.postDebitMemoCollect` | `destructive` | Collect a posted debit memo |
| `debitMemos.postDebitMemoFromInvoice` | `zuora.api.debitMemos.postDebitMemoFromInvoice` | `destructive` | Create a debit memo from an invoice |
| `debitMemos.postDebitMemoFromPrpc` | `zuora.api.debitMemos.postDebitMemoFromPrpc` | `destructive` | Create a debit memo from a charge |
| `debitMemos.postDebitMemoPdf` | `zuora.api.debitMemos.postDebitMemoPdf` | `destructive` | Generate a debit memo PDF file |
| `debitMemos.postDmTaxationItems` | `zuora.api.debitMemos.postDmTaxationItems` | `destructive` | Create taxation items for a debit memo |
| `debitMemos.postEmailDebitMemo` | `zuora.api.debitMemos.postEmailDebitMemo` | `destructive` | Email a debit memo |
| `debitMemos.putCancelDebitMemo` | `zuora.api.debitMemos.putCancelDebitMemo` | `destructive` | Cancel a debit memo |
| `debitMemos.putDebitMemo` | `zuora.api.debitMemos.putDebitMemo` | `destructive` | Update a debit memo |
| `debitMemos.putPostDebitMemo` | `zuora.api.debitMemos.putPostDebitMemo` | `destructive` | Post a debit memo |
| `debitMemos.putUnpostDebitMemo` | `zuora.api.debitMemos.putUnpostDebitMemo` | `destructive` | Unpost a debit memo |
| `debitMemos.putUpdateDebitMemos` | `zuora.api.debitMemos.putUpdateDebitMemos` | `destructive` | Update debit memos |
| `debitMemos.putUpdateDebitMemosDueDates` | `zuora.api.debitMemos.putUpdateDebitMemosDueDates` | `destructive` | Update due dates for debit memos |
| `debitMemos.putWriteOffDebitMemo` | `zuora.api.debitMemos.putWriteOffDebitMemo` | `destructive` | Write off a debit memo |
| `deliveryAdjustments.createAdjustment` | `zuora.api.deliveryAdjustments.createAdjustment` | `destructive` | Create a delivery adjustment |
| `deliveryAdjustments.getAdjustment` | `zuora.api.deliveryAdjustments.getAdjustment` | `read` | Retrieve a delivery adjustment |
| `deliveryAdjustments.getSubscriptionAdjustments` | `zuora.api.deliveryAdjustments.getSubscriptionAdjustments` | `read` | List all delivery adjustments of a subscription |
| `deliveryAdjustments.previewAdjustment` | `zuora.api.deliveryAdjustments.previewAdjustment` | `read` | Preview a delivery adjustment |
| `deliveryAdjustments.putCancelAdjustment` | `zuora.api.deliveryAdjustments.putCancelAdjustment` | `destructive` | Cancel a delivery adjustment |
| `eInvoicing.cancelEinvoiceByInvoiceKey` | `zuora.api.eInvoicing.cancelEinvoiceByInvoiceKey` | `destructive` | Cancel the e-invoice file for an invoice |
| `eInvoicing.createEinvoiceLifecycleStatusUpdate` | `zuora.api.eInvoicing.createEinvoiceLifecycleStatusUpdate` | `destructive` | Create an e-invoice lifecycle status update |
| `eInvoicing.deleteEinvoiceFileTemplate` | `zuora.api.eInvoicing.deleteEinvoiceFileTemplate` | `destructive` | Delete an e-invoice file template |
| `eInvoicing.deleteEinvoicingBusinessRegion` | `zuora.api.eInvoicing.deleteEinvoicingBusinessRegion` | `destructive` | Delete an e-invoicing business region |
| `eInvoicing.deleteEinvoicingServiceProvider` | `zuora.api.eInvoicing.deleteEinvoicingServiceProvider` | `destructive` | Delete an e-invoicing service provider |
| `eInvoicing.getEinvoiceCreditMemoMandate` | `zuora.api.eInvoicing.getEinvoiceCreditMemoMandate` | `read` | Retrieve a mandate for downloading a credit memo |
| `eInvoicing.getEinvoiceDebitMemoMandate` | `zuora.api.eInvoicing.getEinvoiceDebitMemoMandate` | `read` | Retrieve a mandate for downloading a debit memo |
| `eInvoicing.getEinvoiceFileTemplate` | `zuora.api.eInvoicing.getEinvoiceFileTemplate` | `read` | Retrieve an e-invoice file template |
| `eInvoicing.getEinvoiceFileTemplates` | `zuora.api.eInvoicing.getEinvoiceFileTemplates` | `read` | List e-invoice file templates |
| `eInvoicing.getEinvoiceLifecycleStatusUpdate` | `zuora.api.eInvoicing.getEinvoiceLifecycleStatusUpdate` | `read` | Retrieve an e-invoice business lifecycle status update by key |
| `eInvoicing.getEinvoiceLifecycleStatusUpdates` | `zuora.api.eInvoicing.getEinvoiceLifecycleStatusUpdates` | `read` | List e-invoice business lifecycle status updates |
| `eInvoicing.getEinvoiceMandateOnInvoice` | `zuora.api.eInvoicing.getEinvoiceMandateOnInvoice` | `read` | Retrieve a mandate for downloading a file |
| `eInvoicing.getEinvoiceMandates` | `zuora.api.eInvoicing.getEinvoiceMandates` | `read` | List mandates for downloading files |
| `eInvoicing.getEinvoicingBusinessRegion` | `zuora.api.eInvoicing.getEinvoicingBusinessRegion` | `read` | Retrieve an e-invoicing business region |
| `eInvoicing.getEinvoicingBusinessRegions` | `zuora.api.eInvoicing.getEinvoicingBusinessRegions` | `read` | List e-invoicing business regions |
| `eInvoicing.getEinvoicingServiceProvider` | `zuora.api.eInvoicing.getEinvoicingServiceProvider` | `read` | Retrieve an e-invoicing service provider |
| `eInvoicing.getEinvoicingServiceProviders` | `zuora.api.eInvoicing.getEinvoicingServiceProviders` | `read` | List e-invoicing service providers |
| `eInvoicing.postCreateEinvoiceFileTemplate` | `zuora.api.eInvoicing.postCreateEinvoiceFileTemplate` | `destructive` | Create an e-invoice file template |
| `eInvoicing.postCreateEinvoicingBusinessRegion` | `zuora.api.eInvoicing.postCreateEinvoicingBusinessRegion` | `destructive` | Create an e-invoicing business region |
| `eInvoicing.postEinvoicingServiceProvider` | `zuora.api.eInvoicing.postEinvoicingServiceProvider` | `destructive` | Create an e-invoicing service provider |
| `eInvoicing.putEinvoiceFileTemplate` | `zuora.api.eInvoicing.putEinvoiceFileTemplate` | `destructive` | Update an e-invoice file template |
| `eInvoicing.putGenerateEinvoiceFileForCreditMemo` | `zuora.api.eInvoicing.putGenerateEinvoiceFileForCreditMemo` | `destructive` | Generate an e-invoice file for a credit memo |
| `eInvoicing.putGenerateEinvoiceFileForDebitMemo` | `zuora.api.eInvoicing.putGenerateEinvoiceFileForDebitMemo` | `destructive` | Generate an e-invoice file for a debit memo |
| `eInvoicing.putGenerationEinvoiceGenerationForInvoices` | `zuora.api.eInvoicing.putGenerationEinvoiceGenerationForInvoices` | `destructive` | Generate an e-invoice file for an invoice |
| `eInvoicing.putUpdateEinvoicingBusinessRegion` | `zuora.api.eInvoicing.putUpdateEinvoicingBusinessRegion` | `destructive` | Update an e-invoicing business region |
| `eInvoicing.putUpdateEinvoicingServiceProvider` | `zuora.api.eInvoicing.putUpdateEinvoicingServiceProvider` | `destructive` | Update an e-invoicing service provider |
| `eInvoicing.reconcileEcompliance` | `zuora.api.eInvoicing.reconcileEcompliance` | `destructive` | Reconcile an e-compliance request |
| `eInvoicing.regenerateEcomplianceRequest` | `zuora.api.eInvoicing.regenerateEcomplianceRequest` | `destructive` | Regenerate an e-compliance request |
| `eInvoicing.triggerEcomplianceRequest` | `zuora.api.eInvoicing.triggerEcomplianceRequest` | `destructive` | Trigger an e-compliance request |
| `eInvoicing.updateCreditMemoInvokeSyncStatus` | `zuora.api.eInvoicing.updateCreditMemoInvokeSyncStatus` | `destructive` | Sync the e-Invoice status of a credit memo |
| `eInvoicing.updateDebitMemoInvokeSyncStatus` | `zuora.api.eInvoicing.updateDebitMemoInvokeSyncStatus` | `destructive` | Sync the e-Invoice status of a debit memo |
| `eInvoicing.updateInvoiceInvokeSyncStatus` | `zuora.api.eInvoicing.updateInvoiceInvokeSyncStatus` | `destructive` | Sync the e-Invoice status of an invoice |
| `electronicPaymentsHealth.getSystemHealthPaymentRecords` | `zuora.api.electronicPaymentsHealth.getSystemHealthPaymentRecords` | `read` | List payment system health records |
| `electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary` | `zuora.api.electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary` | `read` | List payment volume summary records |
| `eReporting.createEreportingBusinessRegion` | `zuora.api.eReporting.createEreportingBusinessRegion` | `destructive` | Create an e-reporting business region |
| `eReporting.createEreportingTemplate` | `zuora.api.eReporting.createEreportingTemplate` | `destructive` | Create an e-reporting template |
| `eReporting.deleteEreportingBusinessRegion` | `zuora.api.eReporting.deleteEreportingBusinessRegion` | `destructive` | Delete an e-reporting business region |
| `eReporting.deleteEreportingTemplate` | `zuora.api.eReporting.deleteEreportingTemplate` | `destructive` | Delete an e-reporting template |
| `eReporting.getEreportingBusinessRegion` | `zuora.api.eReporting.getEreportingBusinessRegion` | `read` | Retrieve an e-reporting business region |
| `eReporting.getEreportingRequest` | `zuora.api.eReporting.getEreportingRequest` | `read` | Retrieve an e-reporting request by key |
| `eReporting.getEreportingRequests` | `zuora.api.eReporting.getEreportingRequests` | `read` | List e-reporting requests |
| `eReporting.getEreportingTemplate` | `zuora.api.eReporting.getEreportingTemplate` | `read` | Retrieve an e-reporting template |
| `eReporting.getEreportingTemplates` | `zuora.api.eReporting.getEreportingTemplates` | `read` | List all e-reporting templates |
| `eReporting.listEreportingBusinessRegions` | `zuora.api.eReporting.listEreportingBusinessRegions` | `read` | List e-reporting business regions |
| `eReporting.updateEreportingBusinessRegion` | `zuora.api.eReporting.updateEreportingBusinessRegion` | `destructive` | Update an e-reporting business region |
| `eReporting.updateEreportingTemplate` | `zuora.api.eReporting.updateEreportingTemplate` | `destructive` | Update an e-reporting template |
| `eventStore.getLatestQueryJobOfSpecificEventStore` | `zuora.api.eventStore.getLatestQueryJobOfSpecificEventStore` | `read` | Retrieve the latest query job of a specific event store |
| `eventStore.getQueryResultsForEventStore` | `zuora.api.eventStore.getQueryResultsForEventStore` | `read` | Retrieve the results for an event store query |
| `eventStore.submitEventStoreQuery` | `zuora.api.eventStore.submitEventStoreQuery` | `destructive` | Submit an event store query |
| `eventStore.truncateEventStore` | `zuora.api.eventStore.truncateEventStore` | `destructive` | Truncate all data from an event store |
| `files.getFileStatus` | `zuora.api.files.getFileStatus` | `read` | Retrieve file status |
| `files.putFiles` | `zuora.api.files.putFiles` | `destructive` | Restore a file |
| `fulfillments.createFulfillment` | `zuora.api.fulfillments.createFulfillment` | `destructive` | Create fulfillments |
| `fulfillments.createFulfillmentItem` | `zuora.api.fulfillments.createFulfillmentItem` | `destructive` | Create fulfillment items |
| `fulfillments.deleteFulfillment` | `zuora.api.fulfillments.deleteFulfillment` | `destructive` | Delete a fulfillment |
| `fulfillments.deleteFulfillmentItem` | `zuora.api.fulfillments.deleteFulfillmentItem` | `destructive` | Delete a fulfillment item |
| `fulfillments.getFulfillment` | `zuora.api.fulfillments.getFulfillment` | `read` | Retrieve a fulfillment |
| `fulfillments.getFulfillmentItem` | `zuora.api.fulfillments.getFulfillmentItem` | `read` | Retrieve a fulfillment item |
| `fulfillments.putFulfillment` | `zuora.api.fulfillments.putFulfillment` | `destructive` | Update a fulfillment |
| `fulfillments.putFulfillmentItem` | `zuora.api.fulfillments.putFulfillmentItem` | `destructive` | Update a fulfillment item |
| `imports.objectGetimport` | `zuora.api.imports.objectGetimport` | `read` | CRUD: Retrieve an import |
| `invoices.cancelInvoice` | `zuora.api.invoices.cancelInvoice` | `destructive` | Cancel an invoice |
| `invoices.deleteDeleteInvoice` | `zuora.api.invoices.deleteDeleteInvoice` | `destructive` | Delete an invoice |
| `invoices.getGetInvoice` | `zuora.api.invoices.getGetInvoice` | `read` | Retrieve an invoice |
| `invoices.getInvoiceApplicationParts` | `zuora.api.invoices.getInvoiceApplicationParts` | `read` | List all application parts of an invoice |
| `invoices.getInvoiceFiles` | `zuora.api.invoices.getInvoiceFiles` | `read` | List all files of an invoice |
| `invoices.getInvoiceItems` | `zuora.api.invoices.getInvoiceItems` | `read` | List all items of an invoice |
| `invoices.getInvoicePdfStatus` | `zuora.api.invoices.getInvoicePdfStatus` | `read` | Retrieve the PDF file generation status of invoices |
| `invoices.getTaxationItemsOfInvoiceItem` | `zuora.api.invoices.getTaxationItemsOfInvoiceItem` | `read` | List all taxation items of an invoice item |
| `invoices.postEmailInvoice` | `zuora.api.invoices.postEmailInvoice` | `destructive` | Email an invoice |
| `invoices.postInvTaxationItems` | `zuora.api.invoices.postInvTaxationItems` | `destructive` | Create taxation items for an invoice |
| `invoices.postPostInvoices` | `zuora.api.invoices.postPostInvoices` | `destructive` | Post invoices |
| `invoices.postStandaloneInvoice` | `zuora.api.invoices.postStandaloneInvoice` | `destructive` | Create a standalone invoice |
| `invoices.postStandaloneInvoices` | `zuora.api.invoices.postStandaloneInvoices` | `destructive` | Create standalone invoices |
| `invoices.putBatchUpdateInvoices` | `zuora.api.invoices.putBatchUpdateInvoices` | `destructive` | Update invoices |
| `invoices.putReverseInvoice` | `zuora.api.invoices.putReverseInvoice` | `destructive` | Reverse an invoice |
| `invoices.putUpdateInvoice` | `zuora.api.invoices.putUpdateInvoice` | `destructive` | Update an invoice |
| `invoices.putWriteOffInvoice` | `zuora.api.invoices.putWriteOffInvoice` | `destructive` | Write off an invoice |
| `invoices.retrieveInvoiceWriteOffAsyncJob` | `zuora.api.invoices.retrieveInvoiceWriteOffAsyncJob` | `read` | Retrieve an invoice write-off async job |
| `invoices.splitInvoice` | `zuora.api.invoices.splitInvoice` | `destructive` | Split an invoice |
| `invoices.unpostInvoice` | `zuora.api.invoices.unpostInvoice` | `destructive` | Unpost an invoice |
| `invoices.writeOffInvoiceAsync` | `zuora.api.invoices.writeOffInvoiceAsync` | `destructive` | Write off an invoice asynchronously |
| `invoiceSchedules.attachChargesToInvoiceSchedule` | `zuora.api.invoiceSchedules.attachChargesToInvoiceSchedule` | `destructive` | Attach charges to an invoice schedule |
| `invoiceSchedules.deleteInvoiceSchedule` | `zuora.api.invoiceSchedules.deleteInvoiceSchedule` | `destructive` | Delete an invoice schedule |
| `invoiceSchedules.detachChargesFromInvoiceSchedule` | `zuora.api.invoiceSchedules.detachChargesFromInvoiceSchedule` | `destructive` | Detach charges from an invoice schedule |
| `invoiceSchedules.getInvoiceSchedule` | `zuora.api.invoiceSchedules.getInvoiceSchedule` | `read` | Retrieve an invoice schedule |
| `invoiceSchedules.postCreateInvoiceSchedule` | `zuora.api.invoiceSchedules.postCreateInvoiceSchedule` | `destructive` | Create an invoice schedule |
| `invoiceSchedules.postExecuteInvoiceSchedule` | `zuora.api.invoiceSchedules.postExecuteInvoiceSchedule` | `destructive` | Execute an invoice schedule |
| `invoiceSchedules.putPauseInvoiceSchedule` | `zuora.api.invoiceSchedules.putPauseInvoiceSchedule` | `destructive` | Pause an invoice schedule |
| `invoiceSchedules.putResumeInvoiceSchedule` | `zuora.api.invoiceSchedules.putResumeInvoiceSchedule` | `destructive` | Resume an invoice schedule |
| `invoiceSchedules.putUpdateInvoiceSchedule` | `zuora.api.invoiceSchedules.putUpdateInvoiceSchedule` | `destructive` | Update an invoice schedule |
| `journalRuns.deleteJournalRun` | `zuora.api.journalRuns.deleteJournalRun` | `destructive` | Delete a journal run |
| `journalRuns.getJournalRun` | `zuora.api.journalRuns.getJournalRun` | `read` | Retrieve a journal run |
| `journalRuns.postJournalRun` | `zuora.api.journalRuns.postJournalRun` | `destructive` | Create a journal run |
| `journalRuns.putJournalRun` | `zuora.api.journalRuns.putJournalRun` | `destructive` | Cancel a journal run |
| `massUpdater.getMassUpdater` | `zuora.api.massUpdater.getMassUpdater` | `read` | List all results of a mass action |
| `massUpdater.putMassUpdater` | `zuora.api.massUpdater.putMassUpdater` | `destructive` | Stop a mass action |
| `metadata.listMetadataObjects` | `zuora.api.metadata.listMetadataObjects` | `read` | List available metadata objects |
| `meters.getRunStatusOfSpecificMeterVersion` | `zuora.api.meters.getRunStatusOfSpecificMeterVersion` | `read` | Retrieve the run status of a specific meter version |
| `meters.retrieveMeterSummaryData` | `zuora.api.meters.retrieveMeterSummaryData` | `destructive` | Retrieve summary data for a meter |
| `meters.runSpecificVersionOfMeter` | `zuora.api.meters.runSpecificVersionOfMeter` | `destructive` | Run a specific version of a meter |
| `meters.stopMeterVersion` | `zuora.api.meters.stopMeterVersion` | `destructive` | Stop a specific version of a meter |
| `meters.testSpecificVersionOfMeter` | `zuora.api.meters.testSpecificVersionOfMeter` | `destructive` | Test a specific version of a meter |
| `notifications.createCalloutTemplate` | `zuora.api.notifications.createCalloutTemplate` | `destructive` | Create a callout template |
| `notifications.createReusableBlock` | `zuora.api.notifications.createReusableBlock` | `destructive` | Create a reusable block |
| `notifications.deleteCalloutTemplate` | `zuora.api.notifications.deleteCalloutTemplate` | `destructive` | Delete a callout template |
| `notifications.deleteDeleteEmailTemplate` | `zuora.api.notifications.deleteDeleteEmailTemplate` | `destructive` | Delete an email template |
| `notifications.deleteDeleteNotificationDefinition` | `zuora.api.notifications.deleteDeleteNotificationDefinition` | `destructive` | Delete a notification definition |
| `notifications.deleteDeleteNotificationHistoryForAccount` | `zuora.api.notifications.deleteDeleteNotificationHistoryForAccount` | `destructive` | Delete notification histories for an account |
| `notifications.deleteReusableBlock` | `zuora.api.notifications.deleteReusableBlock` | `destructive` | Delete a reusable block |
| `notifications.getCalloutHistory` | `zuora.api.notifications.getCalloutHistory` | `read` | List callout notification histories |
| `notifications.getCalloutTemplates` | `zuora.api.notifications.getCalloutTemplates` | `read` | List callout templates |
| `notifications.getCalloutTemplte` | `zuora.api.notifications.getCalloutTemplte` | `read` | Retrieve a callout template |
| `notifications.getEmailHistory` | `zuora.api.notifications.getEmailHistory` | `read` | List email notification histories |
| `notifications.getGetEmailTemplate` | `zuora.api.notifications.getGetEmailTemplate` | `read` | Retrieve an email template |
| `notifications.getGetNotificationDefinition` | `zuora.api.notifications.getGetNotificationDefinition` | `read` | Retrieve a notification definition |
| `notifications.getGetNotificationHistoryDeletionTask` | `zuora.api.notifications.getGetNotificationHistoryDeletionTask` | `read` | Retrieve a notification history deletion task |
| `notifications.getQueryEmailTemplates` | `zuora.api.notifications.getQueryEmailTemplates` | `read` | List email templates |
| `notifications.getQueryNotificationDefinitions` | `zuora.api.notifications.getQueryNotificationDefinitions` | `read` | List notification definitions |
| `notifications.getReusableBlock` | `zuora.api.notifications.getReusableBlock` | `read` | Retrieve a reusable block |
| `notifications.getReusableBlocks` | `zuora.api.notifications.getReusableBlocks` | `read` | List reusable blocks |
| `notifications.postCreateEmailTemplate` | `zuora.api.notifications.postCreateEmailTemplate` | `destructive` | Create an email template |
| `notifications.postCreateNotificationDefinition` | `zuora.api.notifications.postCreateNotificationDefinition` | `destructive` | Create a notification definition |
| `notifications.postResendCalloutNotifications` | `zuora.api.notifications.postResendCalloutNotifications` | `destructive` | Resend callout notifications |
| `notifications.postResendEmailNotifications` | `zuora.api.notifications.postResendEmailNotifications` | `destructive` | Resend email notifications |
| `notifications.putUpdateEmailTemplate` | `zuora.api.notifications.putUpdateEmailTemplate` | `destructive` | Update an email template |
| `notifications.putUpdateNotificationDefinition` | `zuora.api.notifications.putUpdateNotificationDefinition` | `destructive` | Update a notification definition |
| `notifications.updateCalloutTemplate` | `zuora.api.notifications.updateCalloutTemplate` | `destructive` | Update a callout template |
| `notifications.updateReusableBlock` | `zuora.api.notifications.updateReusableBlock` | `destructive` | Update a reusable block |
| `objectQueries.getSummaryStatement` | `zuora.api.objectQueries.getSummaryStatement` | `read` | Retrieve a summary statement |
| `objectQueries.getSummaryStatementRun` | `zuora.api.objectQueries.getSummaryStatementRun` | `read` | Retrieve a summary statement run |
| `objectQueries.getSummaryStatementRuns` | `zuora.api.objectQueries.getSummaryStatementRuns` | `read` | List summary statement runs |
| `objectQueries.getSummaryStatements` | `zuora.api.objectQueries.getSummaryStatements` | `read` | List summary statements |
| `objectQueries.queryAccountByKey` | `zuora.api.objectQueries.queryAccountByKey` | `read` | Retrieve an account |
| `objectQueries.queryAccounts` | `zuora.api.objectQueries.queryAccounts` | `read` | List accounts |
| `objectQueries.queryAmendmentByKey` | `zuora.api.objectQueries.queryAmendmentByKey` | `read` | Retrieve an amendment |
| `objectQueries.queryAmendments` | `zuora.api.objectQueries.queryAmendments` | `read` | List amendments |
| `objectQueries.queryBillingRunByKey` | `zuora.api.objectQueries.queryBillingRunByKey` | `read` | Retrieve a bill run |
| `objectQueries.queryBillingRuns` | `zuora.api.objectQueries.queryBillingRuns` | `read` | List bill runs |
| `objectQueries.queryContactByKey` | `zuora.api.objectQueries.queryContactByKey` | `read` | Retrieve a contact |
| `objectQueries.queryContacts` | `zuora.api.objectQueries.queryContacts` | `read` | List contacts |
| `objectQueries.queryContactSnapshotByKey` | `zuora.api.objectQueries.queryContactSnapshotByKey` | `read` | Retrieve a contact snapshot |
| `objectQueries.queryContactSnapshots` | `zuora.api.objectQueries.queryContactSnapshots` | `read` | List contact snapshots |
| `objectQueries.queryCreditMemoApplicationByKey` | `zuora.api.objectQueries.queryCreditMemoApplicationByKey` | `read` | Retrieve a credit memo application |
| `objectQueries.queryCreditMemoApplications` | `zuora.api.objectQueries.queryCreditMemoApplications` | `read` | List credit memo applications |
| `objectQueries.queryCreditMemoByKey` | `zuora.api.objectQueries.queryCreditMemoByKey` | `read` | Retrieve a credit memo |
| `objectQueries.queryCreditMemoItemByKey` | `zuora.api.objectQueries.queryCreditMemoItemByKey` | `read` | Retrieve a credit memo item |
| `objectQueries.queryCreditMemoItems` | `zuora.api.objectQueries.queryCreditMemoItems` | `read` | List credit memo items |
| `objectQueries.queryCreditMemos` | `zuora.api.objectQueries.queryCreditMemos` | `read` | List credit memos |
| `objectQueries.queryCustomObjectBykey` | `zuora.api.objectQueries.queryCustomObjectBykey` | `read` | Retrieve a custom object record |
| `objectQueries.queryCustomObjects` | `zuora.api.objectQueries.queryCustomObjects` | `read` | List custom object records |
| `objectQueries.queryDailyConsumptionSummaries` | `zuora.api.objectQueries.queryDailyConsumptionSummaries` | `read` | List daily consumption summaries |
| `objectQueries.queryDailyConsumptionSummaryByKey` | `zuora.api.objectQueries.queryDailyConsumptionSummaryByKey` | `read` | Retrieve a daily consumption summary |
| `objectQueries.queryDebitMemoByKey` | `zuora.api.objectQueries.queryDebitMemoByKey` | `read` | Retrieve a debit memo |
| `objectQueries.queryDebitMemoItemByKey` | `zuora.api.objectQueries.queryDebitMemoItemByKey` | `read` | Retrieve a debit memo item |
| `objectQueries.queryDebitMemoItems` | `zuora.api.objectQueries.queryDebitMemoItems` | `read` | List debit memo items |
| `objectQueries.queryDebitMemos` | `zuora.api.objectQueries.queryDebitMemos` | `read` | List debit memos |
| `objectQueries.queryDeliveryAdjustmentByKey` | `zuora.api.objectQueries.queryDeliveryAdjustmentByKey` | `read` | Retrieve a delivery adjustment |
| `objectQueries.queryDeliveryAdjustments` | `zuora.api.objectQueries.queryDeliveryAdjustments` | `read` | List delivery adjustments |
| `objectQueries.queryFulfillmentByKey` | `zuora.api.objectQueries.queryFulfillmentByKey` | `read` | Retrieve a fulfillment |
| `objectQueries.queryFulfillments` | `zuora.api.objectQueries.queryFulfillments` | `read` | List fulfillments |
| `objectQueries.queryInvoiceByKey` | `zuora.api.objectQueries.queryInvoiceByKey` | `read` | Retrieve an invoice |
| `objectQueries.queryInvoiceItemByKey` | `zuora.api.objectQueries.queryInvoiceItemByKey` | `read` | Retrieve an invoice item |
| `objectQueries.queryInvoiceItems` | `zuora.api.objectQueries.queryInvoiceItems` | `read` | List invoice items |
| `objectQueries.queryInvoices` | `zuora.api.objectQueries.queryInvoices` | `read` | List invoices |
| `objectQueries.queryInvoiceScheduleByKey` | `zuora.api.objectQueries.queryInvoiceScheduleByKey` | `read` | Retrieve an invoice schedule |
| `objectQueries.queryInvoiceSchedules` | `zuora.api.objectQueries.queryInvoiceSchedules` | `read` | List invoice schedules |
| `objectQueries.queryOrderActionByKey` | `zuora.api.objectQueries.queryOrderActionByKey` | `read` | Retrieve an order action |
| `objectQueries.queryOrderActions` | `zuora.api.objectQueries.queryOrderActions` | `read` | List order actions |
| `objectQueries.queryOrderLineItemByKey` | `zuora.api.objectQueries.queryOrderLineItemByKey` | `read` | Retrieve an order line item |
| `objectQueries.queryOrderLineItems` | `zuora.api.objectQueries.queryOrderLineItems` | `read` | List order line items |
| `objectQueries.queryOrders` | `zuora.api.objectQueries.queryOrders` | `read` | List orders |
| `objectQueries.queryOrdersByKey` | `zuora.api.objectQueries.queryOrdersByKey` | `read` | Retrieve an order |
| `objectQueries.queryPaymentApplicationByKey` | `zuora.api.objectQueries.queryPaymentApplicationByKey` | `read` | Retrieve a payment application |
| `objectQueries.queryPaymentApplications` | `zuora.api.objectQueries.queryPaymentApplications` | `read` | List payment applications |
| `objectQueries.queryPaymentByKey` | `zuora.api.objectQueries.queryPaymentByKey` | `read` | Retrieve a payment |
| `objectQueries.queryPaymentMethodByKey` | `zuora.api.objectQueries.queryPaymentMethodByKey` | `read` | Retrieve a payment method |
| `objectQueries.queryPaymentMethods` | `zuora.api.objectQueries.queryPaymentMethods` | `read` | List payment methods |
| `objectQueries.queryPaymentMethodSnapshotByKey` | `zuora.api.objectQueries.queryPaymentMethodSnapshotByKey` | `read` | Retrieve a payment method snapshot |
| `objectQueries.queryPaymentMethodSnapshots` | `zuora.api.objectQueries.queryPaymentMethodSnapshots` | `read` | List payment method snapshots |
| `objectQueries.queryPaymentRunByKey` | `zuora.api.objectQueries.queryPaymentRunByKey` | `read` | Retrieve a payment run |
| `objectQueries.queryPaymentRuns` | `zuora.api.objectQueries.queryPaymentRuns` | `read` | List payment runs |
| `objectQueries.queryPayments` | `zuora.api.objectQueries.queryPayments` | `read` | List payments |
| `objectQueries.queryPaymentScheduleByKey` | `zuora.api.objectQueries.queryPaymentScheduleByKey` | `read` | Retrieve a payment schedule |
| `objectQueries.queryPaymentScheduleItemByKey` | `zuora.api.objectQueries.queryPaymentScheduleItemByKey` | `read` | Retrieve a payment schedule item |
| `objectQueries.queryPaymentScheduleItems` | `zuora.api.objectQueries.queryPaymentScheduleItems` | `read` | List payment schedule items |
| `objectQueries.queryPaymentSchedules` | `zuora.api.objectQueries.queryPaymentSchedules` | `read` | List payment schedules |
| `objectQueries.queryPrepaidBalanceByKey` | `zuora.api.objectQueries.queryPrepaidBalanceByKey` | `read` | Retrieve a prepaid balance |
| `objectQueries.queryPrepaidBalanceFundByKey` | `zuora.api.objectQueries.queryPrepaidBalanceFundByKey` | `read` | Retrieve a prepaid balance fund |
| `objectQueries.queryPrepaidBalanceFunds` | `zuora.api.objectQueries.queryPrepaidBalanceFunds` | `read` | List prepaid balance funds |
| `objectQueries.queryPrepaidBalances` | `zuora.api.objectQueries.queryPrepaidBalances` | `read` | List prepaid balances |
| `objectQueries.queryPrepaidBalanceTransactionByKey` | `zuora.api.objectQueries.queryPrepaidBalanceTransactionByKey` | `read` | Retrieve a prepaid balance transaction |
| `objectQueries.queryPrepaidBalanceTransactions` | `zuora.api.objectQueries.queryPrepaidBalanceTransactions` | `read` | List prepaid balance transactions |
| `objectQueries.queryProcessedUsageByKey` | `zuora.api.objectQueries.queryProcessedUsageByKey` | `read` | Retrieve a processed usage record |
| `objectQueries.queryProcessedUsages` | `zuora.api.objectQueries.queryProcessedUsages` | `read` | List processed usage records |
| `objectQueries.queryProductByKey` | `zuora.api.objectQueries.queryProductByKey` | `read` | Retrieve a product |
| `objectQueries.queryProductRatePlanByKey` | `zuora.api.objectQueries.queryProductRatePlanByKey` | `read` | Retrieve a product rate plan |
| `objectQueries.queryProductRatePlanChargeByKey` | `zuora.api.objectQueries.queryProductRatePlanChargeByKey` | `read` | Retrieve a product rate plan charge |
| `objectQueries.queryProductRatePlanCharges` | `zuora.api.objectQueries.queryProductRatePlanCharges` | `read` | List product rate plan charges |
| `objectQueries.queryProductRatePlanChargeTierByKey` | `zuora.api.objectQueries.queryProductRatePlanChargeTierByKey` | `read` | Retrieve a product rate plan charge tier |
| `objectQueries.queryProductRatePlanChargeTiers` | `zuora.api.objectQueries.queryProductRatePlanChargeTiers` | `read` | List product rate plan charge tiers |
| `objectQueries.queryProductRatePlans` | `zuora.api.objectQueries.queryProductRatePlans` | `read` | List product rate plans |
| `objectQueries.queryProducts` | `zuora.api.objectQueries.queryProducts` | `read` | List products |
| `objectQueries.queryRampByKey` | `zuora.api.objectQueries.queryRampByKey` | `read` | Retrieve a ramp |
| `objectQueries.queryRamps` | `zuora.api.objectQueries.queryRamps` | `read` | List ramps |
| `objectQueries.queryRatePlanByKey` | `zuora.api.objectQueries.queryRatePlanByKey` | `read` | Retrieve a rate plan |
| `objectQueries.queryRatePlanChargeByKey` | `zuora.api.objectQueries.queryRatePlanChargeByKey` | `read` | Retrieve a rate plan charge |
| `objectQueries.queryRatePlanCharges` | `zuora.api.objectQueries.queryRatePlanCharges` | `read` | List rate plan charges |
| `objectQueries.queryRatePlanChargeTierByKey` | `zuora.api.objectQueries.queryRatePlanChargeTierByKey` | `read` | Retrieve a rate plan charge tier |
| `objectQueries.queryRatePlanChargeTiers` | `zuora.api.objectQueries.queryRatePlanChargeTiers` | `read` | List rate plan charge tiers |
| `objectQueries.queryRatePlans` | `zuora.api.objectQueries.queryRatePlans` | `read` | List rate plans |
| `objectQueries.queryRatingDetailByKey` | `zuora.api.objectQueries.queryRatingDetailByKey` | `read` | Retrieve a rating detail |
| `objectQueries.queryRatingDetails` | `zuora.api.objectQueries.queryRatingDetails` | `read` | List rating details |
| `objectQueries.queryRatingResultByKey` | `zuora.api.objectQueries.queryRatingResultByKey` | `read` | Retrieve a rating result |
| `objectQueries.queryRatingResults` | `zuora.api.objectQueries.queryRatingResults` | `read` | List rating results |
| `objectQueries.queryRefundApplicationByKey` | `zuora.api.objectQueries.queryRefundApplicationByKey` | `read` | Retrieve a refund application |
| `objectQueries.queryRefundApplicationItemByKey` | `zuora.api.objectQueries.queryRefundApplicationItemByKey` | `read` | Retrieve a refund application item |
| `objectQueries.queryRefundApplicationItems` | `zuora.api.objectQueries.queryRefundApplicationItems` | `read` | List refund application items |
| `objectQueries.queryRefundApplications` | `zuora.api.objectQueries.queryRefundApplications` | `read` | List refund applications |
| `objectQueries.queryRefundByKey` | `zuora.api.objectQueries.queryRefundByKey` | `read` | Retrieve a refund |
| `objectQueries.queryRefunds` | `zuora.api.objectQueries.queryRefunds` | `read` | List refunds |
| `objectQueries.querySubscriptionByKey` | `zuora.api.objectQueries.querySubscriptionByKey` | `read` | Retrieve a subscription |
| `objectQueries.querySubscriptions` | `zuora.api.objectQueries.querySubscriptions` | `read` | List subscriptions |
| `objectQueries.queryTaxationItemByKey` | `zuora.api.objectQueries.queryTaxationItemByKey` | `read` | Retrieve a taxation item |
| `objectQueries.queryTaxationItems` | `zuora.api.objectQueries.queryTaxationItems` | `read` | List taxation items |
| `objectQueries.queryUsageByKey` | `zuora.api.objectQueries.queryUsageByKey` | `read` | Retrieve a usage record |
| `objectQueries.queryUsages` | `zuora.api.objectQueries.queryUsages` | `read` | List usage records |
| `objectQueries.queryValidityPeriodSummaryByKey` | `zuora.api.objectQueries.queryValidityPeriodSummaryByKey` | `read` | Retrieve a validity period summary |
| `objectQueries.queryValidityPeriodSummarys` | `zuora.api.objectQueries.queryValidityPeriodSummarys` | `read` | List validity period summaries |
| `omnichannelSubscriptions.deleteOmnichannelSubscription` | `zuora.api.omnichannelSubscriptions.deleteOmnichannelSubscription` | `destructive` | Delete an omnichannel subscription |
| `omnichannelSubscriptions.getOmnichannelSubscription` | `zuora.api.omnichannelSubscriptions.getOmnichannelSubscription` | `read` | Retrieve an omnichannel subscription |
| `omnichannelSubscriptions.postOmnichannelSubscription` | `zuora.api.omnichannelSubscriptions.postOmnichannelSubscription` | `destructive` | Create an omnichannel subscription |
| `operations.createBulkPdftoZipgeneration` | `zuora.api.operations.createBulkPdftoZipgeneration` | `destructive` | Export bulk PDF files |
| `operations.getBulkPdftoZipgeneration` | `zuora.api.operations.getBulkPdftoZipgeneration` | `read` | Retrieve information of a bulk PDF file generation job |
| `operations.getOperationJob` | `zuora.api.operations.getOperationJob` | `read` | Retrieve an operation job |
| `operations.postBillingPreview` | `zuora.api.operations.postBillingPreview` | `read` | Generate a billing preview |
| `operations.postTransactionInvoicePayment` | `zuora.api.operations.postTransactionInvoicePayment` | `destructive` | Invoice and collect |
| `orderActions.putOrderActions` | `zuora.api.orderActions.putOrderActions` | `destructive` | Update an order action |
| `orderLineItems.getOrderLineItem` | `zuora.api.orderLineItems.getOrderLineItem` | `read` | Retrieve an order line item |
| `orderLineItems.postOrderLineItems` | `zuora.api.orderLineItems.postOrderLineItems` | `destructive` | Update order line items |
| `orderLineItems.putOrderLineItem` | `zuora.api.orderLineItems.putOrderLineItem` | `destructive` | Update an order line item |
| `orders.deleteOrder` | `zuora.api.orders.deleteOrder` | `destructive` | Delete an order |
| `orders.deleteOrderAsynchronously` | `zuora.api.orders.deleteOrderAsynchronously` | `destructive` | Delete an order asynchronously |
| `orders.getAllOrders` | `zuora.api.orders.getAllOrders` | `read` | List orders |
| `orders.getJobStatusAndResponse` | `zuora.api.orders.getJobStatusAndResponse` | `read` | Retrieve the status and response of a job |
| `orders.getOrder` | `zuora.api.orders.getOrder` | `read` | Retrieve an order |
| `orders.getOrderDeltaMetricsByOrderNumber` | `zuora.api.orders.getOrderDeltaMetricsByOrderNumber` | `read` | Retrieve the order delta metrics of an order |
| `orders.getOrdersByInvoiceOwner` | `zuora.api.orders.getOrdersByInvoiceOwner` | `read` | List orders of an invoice owner |
| `orders.getOrdersBySubscriptionNumber` | `zuora.api.orders.getOrdersBySubscriptionNumber` | `read` | List orders by subscription number |
| `orders.getOrdersBySubscriptionOwner` | `zuora.api.orders.getOrdersBySubscriptionOwner` | `read` | List orders of a subscription owner |
| `orders.getPendingOrdersBySubscriptionNumber` | `zuora.api.orders.getPendingOrdersBySubscriptionNumber` | `read` | List pending orders by subscription number |
| `orders.postCreateOrderAsynchronously` | `zuora.api.orders.postCreateOrderAsynchronously` | `destructive` | Create an order asynchronously |
| `orders.postOrder` | `zuora.api.orders.postOrder` | `destructive` | Create an order |
| `orders.postPreviewOrder` | `zuora.api.orders.postPreviewOrder` | `read` | Preview an order |
| `orders.postPreviewOrderAsynchronously` | `zuora.api.orders.postPreviewOrderAsynchronously` | `destructive` | Preview an order asynchronously |
| `orders.putOrder` | `zuora.api.orders.putOrder` | `destructive` | Update an order |
| `orders.putOrderActivate` | `zuora.api.orders.putOrderActivate` | `destructive` | Activate an order |
| `orders.putOrderCancel` | `zuora.api.orders.putOrderCancel` | `destructive` | Cancel an order |
| `orders.putOrderTriggerDates` | `zuora.api.orders.putOrderTriggerDates` | `destructive` | Update order action trigger dates |
| `orders.putUpdateOrderCustomFields` | `zuora.api.orders.putUpdateOrderCustomFields` | `destructive` | Update order custom fields |
| `orders.putUpdateSubscriptionCustomFields` | `zuora.api.orders.putUpdateSubscriptionCustomFields` | `destructive` | Update subscription custom fields |
| `orders.rescanCommitmentAccountAssociations` | `zuora.api.orders.rescanCommitmentAccountAssociations` | `destructive` | Rescan a commitment's account associations |
| `paymentAuthorization.postCancelAuthorization` | `zuora.api.paymentAuthorization.postCancelAuthorization` | `destructive` | Cancel authorization |
| `paymentAuthorization.postCreateAuthorization` | `zuora.api.paymentAuthorization.postCreateAuthorization` | `destructive` | Create authorization |
| `paymentGatewayReconciliation.postReconcileRefund` | `zuora.api.paymentGatewayReconciliation.postReconcileRefund` | `destructive` | Reconcile a refund |
| `paymentGatewayReconciliation.postRejectPayment` | `zuora.api.paymentGatewayReconciliation.postRejectPayment` | `destructive` | Reject a payment |
| `paymentGatewayReconciliation.postReversePayment` | `zuora.api.paymentGatewayReconciliation.postReversePayment` | `destructive` | Reverse a payment |
| `paymentGatewayReconciliation.postSettlePayment` | `zuora.api.paymentGatewayReconciliation.postSettlePayment` | `destructive` | Settle a payment |
| `paymentGateways.getPaymentgateways` | `zuora.api.paymentGateways.getPaymentgateways` | `read` | List all payment gateways |
| `paymentGateways.triggerPreDebitNotification` | `zuora.api.paymentGateways.triggerPreDebitNotification` | `destructive` | Trigger a pre-debit notification |
| `paymentMethods.addGatewayProfileData` | `zuora.api.paymentMethods.addGatewayProfileData` | `destructive` | Add gateway profile data to a stored credential profile |
| `paymentMethods.deletePaymentMethods` | `zuora.api.paymentMethods.deletePaymentMethods` | `destructive` | Delete a payment method |
| `paymentMethods.deleteUnregisterWalletDomain` | `zuora.api.paymentMethods.deleteUnregisterWalletDomain` | `destructive` | Unregister a wallet domain |
| `paymentMethods.getBankAccountBalance` | `zuora.api.paymentMethods.getBankAccountBalance` | `read` | Retrieve the balance of a bank account |
| `paymentMethods.getPaymentMethod` | `zuora.api.paymentMethods.getPaymentMethod` | `read` | Retrieve a payment method |
| `paymentMethods.getWalletDomains` | `zuora.api.paymentMethods.getWalletDomains` | `read` | List registered domains |
| `paymentMethods.postPaymentMethods` | `zuora.api.paymentMethods.postPaymentMethods` | `destructive` | Create a payment method |
| `paymentMethods.postPaymentMethodsDecryption` | `zuora.api.paymentMethods.postPaymentMethodsDecryption` | `destructive` | Create an Apple Pay payment method |
| `paymentMethods.putPaymentMethod` | `zuora.api.paymentMethods.putPaymentMethod` | `destructive` | Update a payment method |
| `paymentMethods.putScrubPaymentMethods` | `zuora.api.paymentMethods.putScrubPaymentMethods` | `destructive` | Scrub a payment method |
| `paymentMethods.putVerifyPaymentMethods` | `zuora.api.paymentMethods.putVerifyPaymentMethods` | `destructive` | Verify a payment method |
| `paymentMethods.registerWalletDomain` | `zuora.api.paymentMethods.registerWalletDomain` | `destructive` | Register a wallet domain |
| `paymentMethodSnapshots.objectGetpaymentMethodSnapshot` | `zuora.api.paymentMethodSnapshots.objectGetpaymentMethodSnapshot` | `read` | CRUD: Retrieve a payment method snapshot |
| `paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog` | `zuora.api.paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog` | `read` | CRUD: Retrieve a payment method transaction log |
| `paymentMethodUpdater.getPaymentMethodUpdaterInstances` | `zuora.api.paymentMethodUpdater.getPaymentMethodUpdaterInstances` | `read` | List Payment Method Updater instances |
| `paymentMethodUpdater.postPaymentMethodUpdaterBatch` | `zuora.api.paymentMethodUpdater.postPaymentMethodUpdaterBatch` | `destructive` | Create a Payment Method Updater batch asynchronously |
| `paymentProfiles.upsertPaymentProfiles` | `zuora.api.paymentProfiles.upsertPaymentProfiles` | `destructive` | Create or update payment profiles in bulk |
| `paymentRuns.deletePaymentRun` | `zuora.api.paymentRuns.deletePaymentRun` | `destructive` | Delete a payment run |
| `paymentRuns.getPaymentRun` | `zuora.api.paymentRuns.getPaymentRun` | `read` | Retrieve a payment run |
| `paymentRuns.getPaymentRunData` | `zuora.api.paymentRuns.getPaymentRunData` | `read` | Retrieve payment run data |
| `paymentRuns.getPaymentRuns` | `zuora.api.paymentRuns.getPaymentRuns` | `read` | List payment runs |
| `paymentRuns.getPaymentRunSummary` | `zuora.api.paymentRuns.getPaymentRunSummary` | `read` | Retrieve a payment run summary |
| `paymentRuns.postPaymentRun` | `zuora.api.paymentRuns.postPaymentRun` | `destructive` | Create a payment run |
| `paymentRuns.putPaymentRun` | `zuora.api.paymentRuns.putPaymentRun` | `destructive` | Update a payment run |
| `payments.deletePayment` | `zuora.api.payments.deletePayment` | `destructive` | Delete a payment |
| `payments.getPayment` | `zuora.api.payments.getPayment` | `read` | Retrieve a payment |
| `payments.getPaymentItemPart` | `zuora.api.payments.getPaymentItemPart` | `read` | Retrieve a payment part item |
| `payments.getPaymentItemParts` | `zuora.api.payments.getPaymentItemParts` | `read` | List all payment part items |
| `payments.getPaymentPart` | `zuora.api.payments.getPaymentPart` | `read` | Retrieve a payment part |
| `payments.getPaymentParts` | `zuora.api.payments.getPaymentParts` | `read` | List all parts of a payment |
| `payments.getRetrieveAllPayments` | `zuora.api.payments.getRetrieveAllPayments` | `read` | List payments |
| `payments.postCreatePayment` | `zuora.api.payments.postCreatePayment` | `destructive` | Create a payment |
| `payments.postRefundPayment` | `zuora.api.payments.postRefundPayment` | `destructive` | Refund a payment |
| `payments.postRefundPaymentwithAutoUnapply` | `zuora.api.payments.postRefundPaymentwithAutoUnapply` | `destructive` | Refund a payment with auto-unapplying |
| `payments.putApplyPayment` | `zuora.api.payments.putApplyPayment` | `destructive` | Apply a payment |
| `payments.putCancelPayment` | `zuora.api.payments.putCancelPayment` | `destructive` | Cancel a payment |
| `payments.putTransferPayment` | `zuora.api.payments.putTransferPayment` | `destructive` | Transfer a payment |
| `payments.putUnapplyPayment` | `zuora.api.payments.putUnapplyPayment` | `destructive` | Unapply a payment |
| `payments.putUpdatePayment` | `zuora.api.payments.putUpdatePayment` | `destructive` | Update a payment |
| `paymentSchedules.deletePaymentSchedule` | `zuora.api.paymentSchedules.deletePaymentSchedule` | `destructive` | Delete a payment schedule |
| `paymentSchedules.deletePaymentScheduleItem` | `zuora.api.paymentSchedules.deletePaymentScheduleItem` | `destructive` | Delete a payment schedule item |
| `paymentSchedules.getPaymentSchedule` | `zuora.api.paymentSchedules.getPaymentSchedule` | `read` | Retrieve a payment schedule |
| `paymentSchedules.getPaymentScheduleItem` | `zuora.api.paymentSchedules.getPaymentScheduleItem` | `read` | Retrieve a payment schedule item |
| `paymentSchedules.getPaymentSchedules` | `zuora.api.paymentSchedules.getPaymentSchedules` | `read` | List payment schedules by customer account |
| `paymentSchedules.getPaymentScheduleStatistic` | `zuora.api.paymentSchedules.getPaymentScheduleStatistic` | `read` | Retrieve payment schedule statistic of a date |
| `paymentSchedules.postAddItemsToCustomPaymentSchedule` | `zuora.api.paymentSchedules.postAddItemsToCustomPaymentSchedule` | `destructive` | Add payment schedule items to a custom payment schedule |
| `paymentSchedules.postPaymentSchedule` | `zuora.api.paymentSchedules.postPaymentSchedule` | `destructive` | Create a payment schedule |
| `paymentSchedules.postPaymentSchedules` | `zuora.api.paymentSchedules.postPaymentSchedules` | `destructive` | Create multiple payment schedules at once |
| `paymentSchedules.postRetryPaymentScheduleItem` | `zuora.api.paymentSchedules.postRetryPaymentScheduleItem` | `destructive` | Retry failed payment schedule items |
| `paymentSchedules.putCancelPaymentSchedule` | `zuora.api.paymentSchedules.putCancelPaymentSchedule` | `destructive` | Cancel a payment schedule |
| `paymentSchedules.putCancelPaymentScheduleItem` | `zuora.api.paymentSchedules.putCancelPaymentScheduleItem` | `destructive` | Cancel a payment schedule item |
| `paymentSchedules.putPaymentSchedule` | `zuora.api.paymentSchedules.putPaymentSchedule` | `destructive` | Update a payment schedule |
| `paymentSchedules.putPaymentScheduleItem` | `zuora.api.paymentSchedules.putPaymentScheduleItem` | `destructive` | Update a payment schedule item |
| `paymentSchedules.putPaymentScheduleUpdatePreview` | `zuora.api.paymentSchedules.putPaymentScheduleUpdatePreview` | `read` | Preview the result of payment schedule updates |
| `paymentSchedules.putSkipPaymentScheduleItem` | `zuora.api.paymentSchedules.putSkipPaymentScheduleItem` | `destructive` | Skip a payment schedule item |
| `paymentTransactionLogs.objectGetpaymentTransactionLog` | `zuora.api.paymentTransactionLogs.objectGetpaymentTransactionLog` | `read` | CRUD: Retrieve a payment transaction log |
| `prepaidWithDrawdown.expirePrepaidFunds` | `zuora.api.prepaidWithDrawdown.expirePrepaidFunds` | `destructive` | Deplete funds |
| `prepaidWithDrawdown.postReverseRollover` | `zuora.api.prepaidWithDrawdown.postReverseRollover` | `destructive` | Reverse fund rollover |
| `prepaidWithDrawdown.postRollover` | `zuora.api.prepaidWithDrawdown.postRollover` | `destructive` | Trigger fund rollover |
| `productChargeDefinitions.deleteProductChargeDefnition` | `zuora.api.productChargeDefinitions.deleteProductChargeDefnition` | `destructive` | Delete a product charge definition |
| `productChargeDefinitions.getRetrieveProductChargeDefinition` | `zuora.api.productChargeDefinitions.getRetrieveProductChargeDefinition` | `read` | Retrieve a product charge definition |
| `productChargeDefinitions.getRetrieveProductChargeDefinitions` | `zuora.api.productChargeDefinitions.getRetrieveProductChargeDefinitions` | `read` | List product charge definitions |
| `productChargeDefinitions.postCreateProductChargeDefinition` | `zuora.api.productChargeDefinitions.postCreateProductChargeDefinition` | `destructive` | Create a product charge definition |
| `productChargeDefinitions.postCreateProductChargeDefinitionBulk` | `zuora.api.productChargeDefinitions.postCreateProductChargeDefinitionBulk` | `destructive` | Create product charge definitions |
| `productChargeDefinitions.putUpdateProductChargeDefinition` | `zuora.api.productChargeDefinitions.putUpdateProductChargeDefinition` | `destructive` | Update a product charge definition |
| `productChargeDefinitions.putUpdateProductChargeDefinitionBulk` | `zuora.api.productChargeDefinitions.putUpdateProductChargeDefinitionBulk` | `destructive` | Update product charge definitions |
| `productRatePlanCharges.getRetrieveProductRatePlanCharge` | `zuora.api.productRatePlanCharges.getRetrieveProductRatePlanCharge` | `read` | Retrieve a product rate plan charge |
| `productRatePlanCharges.objectDeleteproductRatePlanCharge` | `zuora.api.productRatePlanCharges.objectDeleteproductRatePlanCharge` | `destructive` | CRUD: Delete a product rate plan charge |
| `productRatePlanCharges.objectGetproductRatePlanCharge` | `zuora.api.productRatePlanCharges.objectGetproductRatePlanCharge` | `read` | CRUD: Retrieve a product rate plan charge |
| `productRatePlanCharges.objectPostproductRatePlanCharge` | `zuora.api.productRatePlanCharges.objectPostproductRatePlanCharge` | `write` | CRUD: Create a product rate plan charge |
| `productRatePlanCharges.objectPutproductRatePlanCharge` | `zuora.api.productRatePlanCharges.objectPutproductRatePlanCharge` | `destructive` | CRUD: Update a product rate plan charge |
| `productRatePlanChargeTiers.objectGetproductRatePlanChargeTier` | `zuora.api.productRatePlanChargeTiers.objectGetproductRatePlanChargeTier` | `read` | CRUD: Retrieve a product rate plan charge tier |
| `productRatePlanChargeTiers.objectPutproductRatePlanChargeTier` | `zuora.api.productRatePlanChargeTiers.objectPutproductRatePlanChargeTier` | `destructive` | CRUD: Update a product rate plan charge tier |
| `productRatePlanDefinitions.deleteProductRatePlanDefnition` | `zuora.api.productRatePlanDefinitions.deleteProductRatePlanDefnition` | `destructive` | Delete a product rate plan definition |
| `productRatePlanDefinitions.getRetrieveProductRatePlanDefinition` | `zuora.api.productRatePlanDefinitions.getRetrieveProductRatePlanDefinition` | `read` | Retrieve a product rate plan definition |
| `productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions` | `zuora.api.productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions` | `read` | List product rate plan definitions |
| `productRatePlanDefinitions.postCreateProductRatePlanDefinition` | `zuora.api.productRatePlanDefinitions.postCreateProductRatePlanDefinition` | `destructive` | Create a product rate plan definition |
| `productRatePlans.getProductRatePlan` | `zuora.api.productRatePlans.getProductRatePlan` | `read` | Retrieve a product rate plan by ID |
| `productRatePlans.getProductRatePlans` | `zuora.api.productRatePlans.getProductRatePlans` | `read` | List all product rate plans of a product |
| `productRatePlans.getProductRatePlansByExternalId` | `zuora.api.productRatePlans.getProductRatePlansByExternalId` | `read` | List product rate plans by external ID |
| `productRatePlans.objectDeleteproductRatePlan` | `zuora.api.productRatePlans.objectDeleteproductRatePlan` | `destructive` | CRUD: Delete a product rate plan |
| `productRatePlans.objectGetproductRatePlan` | `zuora.api.productRatePlans.objectGetproductRatePlan` | `read` | CRUD: Retrieve a product rate plan |
| `productRatePlans.objectPostproductRatePlan` | `zuora.api.productRatePlans.objectPostproductRatePlan` | `write` | CRUD: Create a product rate plan |
| `productRatePlans.objectPutproductRatePlan` | `zuora.api.productRatePlans.objectPutproductRatePlan` | `destructive` | CRUD: Update a product rate plan |
| `products.objectDeleteproduct` | `zuora.api.products.objectDeleteproduct` | `destructive` | CRUD: Delete a product |
| `products.objectGetproduct` | `zuora.api.products.objectGetproduct` | `read` | CRUD: Retrieve a product |
| `products.objectPostproduct` | `zuora.api.products.objectPostproduct` | `write` | CRUD: Create a product |
| `products.objectPutproduct` | `zuora.api.products.objectPutproduct` | `destructive` | CRUD: Update a product |
| `ramps.getRampByRampNumber` | `zuora.api.ramps.getRampByRampNumber` | `read` | Retrieve a ramp |
| `ramps.getRampMetricsByOrderNumber` | `zuora.api.ramps.getRampMetricsByOrderNumber` | `read` | List ramp metrics by order number |
| `ramps.getRampMetricsByRampNumber` | `zuora.api.ramps.getRampMetricsByRampNumber` | `read` | List all ramp metrics of a ramp |
| `ramps.getRampMetricsBySubscriptionKey` | `zuora.api.ramps.getRampMetricsBySubscriptionKey` | `read` | List ramp metrics by subscription key |
| `ramps.getRampsBySubscriptionKey` | `zuora.api.ramps.getRampsBySubscriptionKey` | `read` | Retrieve a ramp by subscription key |
| `ratePlans.getRatePlan` | `zuora.api.ratePlans.getRatePlan` | `read` | Retrieve a rate plan |
| `refunds.deleteRefund` | `zuora.api.refunds.deleteRefund` | `destructive` | Delete a refund |
| `refunds.getRefund` | `zuora.api.refunds.getRefund` | `read` | Retrieve a refund |
| `refunds.getRefundItemPart` | `zuora.api.refunds.getRefundItemPart` | `read` | Retrieve a refund part item |
| `refunds.getRefundItemParts` | `zuora.api.refunds.getRefundItemParts` | `read` | List all refund part items |
| `refunds.getRefundPart` | `zuora.api.refunds.getRefundPart` | `read` | Retrieve a refund part |
| `refunds.getRefundParts` | `zuora.api.refunds.getRefundParts` | `read` | List all parts of a refund |
| `refunds.getRefunds` | `zuora.api.refunds.getRefunds` | `read` | List refunds |
| `refunds.putCancelRefund` | `zuora.api.refunds.putCancelRefund` | `destructive` | Cancel a refund |
| `refunds.putUpdateRefund` | `zuora.api.refunds.putUpdateRefund` | `destructive` | Update a refund |
| `regenerate.postCreateRevRecEvents` | `zuora.api.regenerate.postCreateRevRecEvents` | `destructive` | Regenerate revenue recognition events transactions for Delivery Schedule |
| `regenerate.postGenerateRevRecEventsForDailyConsumption` | `zuora.api.regenerate.postGenerateRevRecEventsForDailyConsumption` | `destructive` | Regenerate revenue recognition events transactions for Daily Consumption |
| `regenerate.postRegenerateBillingTransaction` | `zuora.api.regenerate.postRegenerateBillingTransaction` | `destructive` | Regenerate billing transactions |
| `regenerate.postRegenerateBookingTransaction` | `zuora.api.regenerate.postRegenerateBookingTransaction` | `destructive` | Regenerate booking transactions |
| `sequenceSets.deleteSequenceSet` | `zuora.api.sequenceSets.deleteSequenceSet` | `destructive` | Delete a sequence set |
| `sequenceSets.getSequenceSet` | `zuora.api.sequenceSets.getSequenceSet` | `read` | Retrieve a sequence set |
| `sequenceSets.getSequenceSets` | `zuora.api.sequenceSets.getSequenceSets` | `read` | List sequence sets |
| `sequenceSets.postSequenceSets` | `zuora.api.sequenceSets.postSequenceSets` | `destructive` | Create sequence sets |
| `sequenceSets.putSequenceSet` | `zuora.api.sequenceSets.putSequenceSet` | `destructive` | Update a sequence set |
| `signUp.postSignUp` | `zuora.api.signUp.postSignUp` | `destructive` | Sign up |
| `subscriptions.getMetricsBySubscriptionNumbers` | `zuora.api.subscriptions.getMetricsBySubscriptionNumbers` | `read` | List subscription metrics by subscription numbers |
| `subscriptions.getSubscriptionsByAccount` | `zuora.api.subscriptions.getSubscriptionsByAccount` | `read` | List subscriptions by account key |
| `subscriptions.getSubscriptionsByKey` | `zuora.api.subscriptions.getSubscriptionsByKey` | `read` | Retrieve a subscription by key |
| `subscriptions.getSubscriptionsByKeyAndVersion` | `zuora.api.subscriptions.getSubscriptionsByKeyAndVersion` | `read` | Retrieve a subscription by key and version |
| `subscriptions.postPreviewSubscription` | `zuora.api.subscriptions.postPreviewSubscription` | `read` | Preview a subscription |
| `subscriptions.postSubscription` | `zuora.api.subscriptions.postSubscription` | `destructive` | Create a subscription |
| `subscriptions.previewExistingSubscription` | `zuora.api.subscriptions.previewExistingSubscription` | `read` | Preview a subscription by subscription key |
| `subscriptions.putCancelSubscription` | `zuora.api.subscriptions.putCancelSubscription` | `destructive` | Cancel a subscription |
| `subscriptions.putDeleteSubscription` | `zuora.api.subscriptions.putDeleteSubscription` | `destructive` | Delete a subscription by number |
| `subscriptions.putRenewSubscription` | `zuora.api.subscriptions.putRenewSubscription` | `destructive` | Renew a subscription |
| `subscriptions.putResumeSubscription` | `zuora.api.subscriptions.putResumeSubscription` | `destructive` | Resume a subscription |
| `subscriptions.putSubscription` | `zuora.api.subscriptions.putSubscription` | `destructive` | Update a subscription |
| `subscriptions.putSuspendSubscription` | `zuora.api.subscriptions.putSuspendSubscription` | `destructive` | Suspend a subscription |
| `subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion` | `zuora.api.subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion` | `destructive` | Update subscription custom fields of a subscription version |
| `summaryJournalEntries.deleteSummaryJournalEntry` | `zuora.api.summaryJournalEntries.deleteSummaryJournalEntry` | `destructive` | Delete a summary journal entry |
| `summaryJournalEntries.getAllSummaryJournalEntries` | `zuora.api.summaryJournalEntries.getAllSummaryJournalEntries` | `read` | List all summary journal entries in a journal run |
| `summaryJournalEntries.getSummaryJournalEntry` | `zuora.api.summaryJournalEntries.getSummaryJournalEntry` | `read` | Retrieve a summary journal entry |
| `summaryJournalEntries.postSummaryJournalEntry` | `zuora.api.summaryJournalEntries.postSummaryJournalEntry` | `destructive` | Create a summary journal entry |
| `summaryJournalEntries.putBasicSummaryJournalEntry` | `zuora.api.summaryJournalEntries.putBasicSummaryJournalEntry` | `destructive` | Update a summary journal entry |
| `summaryJournalEntries.putSummaryJournalEntry` | `zuora.api.summaryJournalEntries.putSummaryJournalEntry` | `destructive` | Cancel a summary journal entry |
| `summaryStatements.createSummaryStatementRun` | `zuora.api.summaryStatements.createSummaryStatementRun` | `destructive` | Create a summary statement run |
| `summaryStatements.deleteSummaryStatement` | `zuora.api.summaryStatements.deleteSummaryStatement` | `destructive` | Delete a summary statement |
| `summaryStatements.deleteSummaryStatementRun` | `zuora.api.summaryStatements.deleteSummaryStatementRun` | `destructive` | Delete a summary statement run |
| `taxationItems.deleteTaxationItem` | `zuora.api.taxationItems.deleteTaxationItem` | `destructive` | Delete a taxation item |
| `taxationItems.getTaxationItem` | `zuora.api.taxationItems.getTaxationItem` | `read` | Retrieve a taxation item |
| `taxationItems.objectPosttaxationItem` | `zuora.api.taxationItems.objectPosttaxationItem` | `destructive` | CRUD: Create a taxation item |
| `taxationItems.putTaxationItem` | `zuora.api.taxationItems.putTaxationItem` | `destructive` | Update a taxation item |
| `taxHealth.getSystemHealthTaxRecords` | `zuora.api.taxHealth.getSystemHealthTaxRecords` | `read` | List tax system health records |
| `usage.getUsageRateDetailByInvoiceItem` | `zuora.api.usage.getUsageRateDetailByInvoiceItem` | `read` | Retrieve usage rate detail for an invoice item |
| `usage.objectDeleteusage` | `zuora.api.usage.objectDeleteusage` | `destructive` | CRUD: Delete a usage record |
| `usage.objectGetusage` | `zuora.api.usage.objectGetusage` | `read` | CRUD: Retrieve a usage record |
| `usage.objectPostusage` | `zuora.api.usage.objectPostusage` | `destructive` | CRUD: Create a usage record |
| `usage.objectPutusage` | `zuora.api.usage.objectPutusage` | `destructive` | CRUD: Update a usage record |
| `workflows.deleteWorkflow` | `zuora.api.workflows.deleteWorkflow` | `destructive` | Delete a workflow |
| `workflows.deleteWorkflowVersion` | `zuora.api.workflows.deleteWorkflowVersion` | `destructive` | Delete a workflow version |
| `workflows.getWorkflow` | `zuora.api.workflows.getWorkflow` | `read` | Retrieve a workflow |
| `workflows.getWorkflowRun` | `zuora.api.workflows.getWorkflowRun` | `read` | Retrieve a workflow run |
| `workflows.getWorkflows` | `zuora.api.workflows.getWorkflows` | `read` | List workflows |
| `workflows.getWorkflowsTask` | `zuora.api.workflows.getWorkflowsTask` | `read` | Retrieve a workflow task |
| `workflows.getWorkflowsTasks` | `zuora.api.workflows.getWorkflowsTasks` | `read` | List workflow tasks |
| `workflows.getWorkflowsUsages` | `zuora.api.workflows.getWorkflowsUsages` | `read` | Retrieve workflow task usage |
| `workflows.getWorkflowVersions` | `zuora.api.workflows.getWorkflowVersions` | `read` | List all versions of a workflow definition |
| `workflows.patchUpdateWorkflow` | `zuora.api.workflows.patchUpdateWorkflow` | `destructive` | Update a workflow |
| `workflows.postRunWorkflow` | `zuora.api.workflows.postRunWorkflow` | `destructive` | Run a workflow |
| `workflows.postWorkflowImport` | `zuora.api.workflows.postWorkflowImport` | `destructive` | Import a workflow |
| `workflows.postWorkflowsTaskRerun` | `zuora.api.workflows.postWorkflowsTaskRerun` | `destructive` | Rerun a workflow task |
| `workflows.postWorkflowVersionsImport` | `zuora.api.workflows.postWorkflowVersionsImport` | `destructive` | Import a workflow version |
| `workflows.putStopWorkflowRun` | `zuora.api.workflows.putStopWorkflowRun` | `destructive` | Stop a workflow run |
| `workflows.putWorkflowsTasksUpdate` | `zuora.api.workflows.putWorkflowsTasksUpdate` | `destructive` | Update workflow tasks |
| `zuoraRevenueIntegration.putRevProAccountingCodes` | `zuora.api.zuoraRevenueIntegration.putRevProAccountingCodes` | `destructive` | Update a Zuora Revenue accounting code |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zuora

## License

Apache-2.0
