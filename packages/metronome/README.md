# @corsair-dev/metronome

Metronome plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/metronome
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.archiveAlertV1` | `metronome.api.alerts.archiveAlertV1` | `destructive` | Archive a threshold notification |
| `alerts.createAlertV1` | `metronome.api.alerts.createAlertV1` | `destructive` | Create a threshold notification |
| `alerts.getCustomerAlertV1` | `metronome.api.alerts.getCustomerAlertV1` | `read` | Get a threshold notification |
| `alerts.listCustomerAlertsV1` | `metronome.api.alerts.listCustomerAlertsV1` | `read` | Get all threshold notifications |
| `alerts.resetCustomerAlertsV1` | `metronome.api.alerts.resetCustomerAlertsV1` | `destructive` | Reset a threshold notification |
| `approvalRequests.approveApprovalRequestV1` | `metronome.api.approvalRequests.approveApprovalRequestV1` | `destructive` | Approve a pending approval request |
| `approvalRequests.denyApprovalRequestV1` | `metronome.api.approvalRequests.denyApprovalRequestV1` | `destructive` | Deny a pending approval request |
| `approvalRequests.getApprovalRequestV1` | `metronome.api.approvalRequests.getApprovalRequestV1` | `read` | Get an approval request |
| `approvalRequests.listApprovalRequestsV1` | `metronome.api.approvalRequests.listApprovalRequestsV1` | `read` | List approval requests |
| `approvalRequests.submitApprovalRequestsV1` | `metronome.api.approvalRequests.submitApprovalRequestsV1` | `destructive` | Submit a write operation for human approval |
| `billableMetrics.archiveBillableMetricV1` | `metronome.api.billableMetrics.archiveBillableMetricV1` | `destructive` | Archive a billable metric |
| `billableMetrics.createBillableMetricV1V1` | `metronome.api.billableMetrics.createBillableMetricV1V1` | `write` | Create a billable metric |
| `billableMetrics.getBillableMetricV1` | `metronome.api.billableMetrics.getBillableMetricV1` | `read` | Get a billable metric |
| `billableMetrics.listAllBillableMetricsV1` | `metronome.api.billableMetrics.listAllBillableMetricsV1` | `read` | List all billable metrics |
| `billableMetrics.listBillableMetricsV1` | `metronome.api.billableMetrics.listBillableMetricsV1` | `read` | Get billable metrics for a customer |
| `billableMetrics.updateBillableMetricV1` | `metronome.api.billableMetrics.updateBillableMetricV1` | `destructive` | Update a billable metric |
| `contracts.activateDraftContractV1` | `metronome.api.contracts.activateDraftContractV1` | `destructive` | Activate a draft contract |
| `contracts.amendContractV1` | `metronome.api.contracts.amendContractV1` | `destructive` | Amend a contract |
| `contracts.archiveContractV1` | `metronome.api.contracts.archiveContractV1` | `destructive` | Archive a contract |
| `contracts.createContractV1` | `metronome.api.contracts.createContractV1` | `destructive` | Create a contract |
| `contracts.createCustomerWithContractV1` | `metronome.api.contracts.createCustomerWithContractV1` | `destructive` | Create a customer and provision a contract. |
| `contracts.createHistoricalContractUsageInvoicesV1` | `metronome.api.contracts.createHistoricalContractUsageInvoicesV1` | `destructive` | Create historical invoices |
| `contracts.createPackageV1` | `metronome.api.contracts.createPackageV1` | `write` | Create a package |
| `contracts.editContractV2` | `metronome.api.contracts.editContractV2` | `destructive` | Edit a contract |
| `contracts.getContractEditHistoryV2` | `metronome.api.contracts.getContractEditHistoryV2` | `read` | Get contract edit history |
| `contracts.getContractRateScheduleV1` | `metronome.api.contracts.getContractRateScheduleV1` | `read` | Get the rate schedule for a contract |
| `contracts.getContractV1` | `metronome.api.contracts.getContractV1` | `read` | Get a contract (v1) |
| `contracts.getContractV2` | `metronome.api.contracts.getContractV2` | `read` | Get a contract (v2) |
| `contracts.getSubscriptionQuantityHistoryV1` | `metronome.api.contracts.getSubscriptionQuantityHistoryV1` | `read` | Get subscription quantity history |
| `contracts.getSubscriptionSeatsHistoryV1` | `metronome.api.contracts.getSubscriptionSeatsHistoryV1` | `read` | Get subscription seats history |
| `contracts.getSubscriptionStatusV1` | `metronome.api.contracts.getSubscriptionStatusV1` | `read` | Get payment-gated subscription status |
| `contracts.listContractsOnPackageV1` | `metronome.api.contracts.listContractsOnPackageV1` | `read` | List contracts associated with a package |
| `contracts.listContractsV1` | `metronome.api.contracts.listContractsV1` | `read` | List customer contracts (v1) |
| `contracts.listContractsV2` | `metronome.api.contracts.listContractsV2` | `read` | List customer contracts (v2) |
| `contracts.scheduleProServicesInvoiceV1` | `metronome.api.contracts.scheduleProServicesInvoiceV1` | `destructive` | Schedule ProService invoice |
| `contracts.setUsageFilterV1` | `metronome.api.contracts.setUsageFilterV1` | `destructive` | Set a contract usage filter |
| `contracts.updateContractEndDateV1` | `metronome.api.contracts.updateContractEndDateV1` | `destructive` | Update the contract end date |
| `contracts.updateInvoiceIssueDateV1` | `metronome.api.contracts.updateInvoiceIssueDateV1` | `destructive` | Update invoice issue date |
| `creditsAndCommits.addManualBalanceLedgerEntryV1` | `metronome.api.creditsAndCommits.addManualBalanceLedgerEntryV1` | `destructive` | Add a manual balance entry |
| `creditsAndCommits.archiveCommitV2` | `metronome.api.creditsAndCommits.archiveCommitV2` | `destructive` | Archive a commit |
| `creditsAndCommits.archiveCreditV2` | `metronome.api.creditsAndCommits.archiveCreditV2` | `destructive` | Archive a credit |
| `creditsAndCommits.createCustomerCommitV1` | `metronome.api.creditsAndCommits.createCustomerCommitV1` | `destructive` | Create a commit |
| `creditsAndCommits.createCustomerCreditV1` | `metronome.api.creditsAndCommits.createCustomerCreditV1` | `destructive` | Create a credit |
| `creditsAndCommits.disableCommitTrueupV1` | `metronome.api.creditsAndCommits.disableCommitTrueupV1` | `destructive` | Disable trueup for commit |
| `creditsAndCommits.editCommitV2` | `metronome.api.creditsAndCommits.editCommitV2` | `destructive` | Edit a commit |
| `creditsAndCommits.editCreditV2` | `metronome.api.creditsAndCommits.editCreditV2` | `destructive` | Edit a credit |
| `creditsAndCommits.getNetBalanceV1` | `metronome.api.creditsAndCommits.getNetBalanceV1` | `read` | Get the net balance of a customer |
| `creditsAndCommits.listCustomerBalancesV1` | `metronome.api.creditsAndCommits.listCustomerBalancesV1` | `read` | List balances |
| `creditsAndCommits.listCustomerCommitsV1` | `metronome.api.creditsAndCommits.listCustomerCommitsV1` | `read` | List commits |
| `creditsAndCommits.listCustomerCreditsV1` | `metronome.api.creditsAndCommits.listCustomerCreditsV1` | `read` | List credits |
| `creditsAndCommits.listHistoricalBalancesV1` | `metronome.api.creditsAndCommits.listHistoricalBalancesV1` | `read` | List historical balances |
| `creditsAndCommits.listSeatBalancesV1` | `metronome.api.creditsAndCommits.listSeatBalancesV1` | `read` | List seat balances |
| `creditsAndCommits.moveToHistoryV2` | `metronome.api.creditsAndCommits.moveToHistoryV2` | `destructive` | Move commits and credits to historical |
| `creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1` | `metronome.api.creditsAndCommits.releaseExternalPaymentGateThresholdCommitV1` | `destructive` | Release external payment gate threshold commit |
| `creditsAndCommits.updateCommitEndDateV1` | `metronome.api.creditsAndCommits.updateCommitEndDateV1` | `destructive` | Update the commit end date |
| `creditsAndCommits.updateCreditEndDateV1` | `metronome.api.creditsAndCommits.updateCreditEndDateV1` | `destructive` | Update the credit end date |
| `customers.archiveCustomerBillingProviderConfigurationsV1` | `metronome.api.customers.archiveCustomerBillingProviderConfigurationsV1` | `destructive` | Archive billing provider configurations for a customer |
| `customers.archiveCustomerRevenueSystemConfigurationsV1` | `metronome.api.customers.archiveCustomerRevenueSystemConfigurationsV1` | `destructive` | Archive revenue system configurations for a customer |
| `customers.archiveCustomerV1` | `metronome.api.customers.archiveCustomerV1` | `destructive` | Archive a customer |
| `customers.createCustomerV1` | `metronome.api.customers.createCustomerV1` | `write` | Create a customer |
| `customers.getCustomerBillingProviderConfigurationsV1` | `metronome.api.customers.getCustomerBillingProviderConfigurationsV1` | `read` | Fetch billing provider configurations for a customer |
| `customers.getCustomerRevenueSystemConfigurationsV1` | `metronome.api.customers.getCustomerRevenueSystemConfigurationsV1` | `read` | Fetch revenue system configurations for a customer |
| `customers.getCustomerV1` | `metronome.api.customers.getCustomerV1` | `read` | Get a customer |
| `customers.listCustomersV1` | `metronome.api.customers.listCustomersV1` | `read` | List customers |
| `customers.setCustomerBillableStatusV1` | `metronome.api.customers.setCustomerBillableStatusV1` | `destructive` | Set customer billable status |
| `customers.setCustomerBillingProviderConfigurationsV1` | `metronome.api.customers.setCustomerBillingProviderConfigurationsV1` | `destructive` | Set billing provider configurations for a customer |
| `customers.setCustomerNameV1` | `metronome.api.customers.setCustomerNameV1` | `write` | Update a customer name |
| `customers.setCustomerRevenueSystemConfigurationsV1` | `metronome.api.customers.setCustomerRevenueSystemConfigurationsV1` | `destructive` | Set revenue system configurations for a customer |
| `customers.setIngestAliasesV1` | `metronome.api.customers.setIngestAliasesV1` | `destructive` | Create or update customer ingest aliases |
| `customers.updateCustomerConfigV1` | `metronome.api.customers.updateCustomerConfigV1` | `destructive` | Update a customer configuration |
| `customFields.addCustomFieldKeyV1` | `metronome.api.customFields.addCustomFieldKeyV1` | `write` | Create a custom field key |
| `customFields.deleteCustomFieldsV1` | `metronome.api.customFields.deleteCustomFieldsV1` | `destructive` | Delete custom fields |
| `customFields.disableCustomFieldKeyV1` | `metronome.api.customFields.disableCustomFieldKeyV1` | `destructive` | Delete a custom field key |
| `customFields.listCustomFieldKeysV1` | `metronome.api.customFields.listCustomFieldKeysV1` | `read` | List custom field keys |
| `customFields.setCustomFieldsV1` | `metronome.api.customFields.setCustomFieldsV1` | `write` | Set custom field values |
| `invoices.chargeSeatsV1` | `metronome.api.invoices.chargeSeatsV1` | `destructive` | Invoice seats |
| `invoices.getInvoiceV1` | `metronome.api.invoices.getInvoiceV1` | `read` | Get an invoice |
| `invoices.listBreakdownInvoicesV1` | `metronome.api.invoices.listBreakdownInvoicesV1` | `read` | List invoice breakdowns |
| `invoices.listInvoicesV1` | `metronome.api.invoices.listInvoicesV1` | `read` | List invoices |
| `invoices.listSpendBreakdownInvoicesV1` | `metronome.api.invoices.listSpendBreakdownInvoicesV1` | `read` | List spend invoice breakdowns |
| `invoices.previewCustomerEventsV1` | `metronome.api.invoices.previewCustomerEventsV1` | `read` | Preview events |
| `invoices.regenerateInvoiceV1` | `metronome.api.invoices.regenerateInvoiceV1` | `destructive` | Regenerate an invoice |
| `invoices.voidInvoiceV1` | `metronome.api.invoices.voidInvoiceV1` | `destructive` | Void an invoice |
| `namedSchedules.getContractNamedScheduleV1` | `metronome.api.namedSchedules.getContractNamedScheduleV1` | `read` | Get a contract's named schedule |
| `namedSchedules.getCustomerNamedScheduleV1` | `metronome.api.namedSchedules.getCustomerNamedScheduleV1` | `read` | Get a customer's named schedule |
| `namedSchedules.getRateCardNamedScheduleV1` | `metronome.api.namedSchedules.getRateCardNamedScheduleV1` | `read` | Get a rate card's named schedule |
| `namedSchedules.listContractsNamedSchedulesV1` | `metronome.api.namedSchedules.listContractsNamedSchedulesV1` | `read` | List contract named schedules |
| `namedSchedules.updateContractNamedScheduleV1` | `metronome.api.namedSchedules.updateContractNamedScheduleV1` | `destructive` | Update a contract's named schedule |
| `namedSchedules.updateCustomerNamedScheduleV1` | `metronome.api.namedSchedules.updateCustomerNamedScheduleV1` | `destructive` | Update a customer's named schedule |
| `namedSchedules.updateRateCardNamedScheduleV1` | `metronome.api.namedSchedules.updateRateCardNamedScheduleV1` | `destructive` | Update a rate card's named schedule |
| `notifications.archiveNotificationConfigV2` | `metronome.api.notifications.archiveNotificationConfigV2` | `destructive` | Archive an offset lifecycle event notification configuration |
| `notifications.createNotificationConfigV2` | `metronome.api.notifications.createNotificationConfigV2` | `destructive` | Create an offset lifecycle event notification configuration |
| `notifications.editNotificationConfigV2` | `metronome.api.notifications.editNotificationConfigV2` | `destructive` | Edit an offset or system notification |
| `notifications.getNotificationConfigV2` | `metronome.api.notifications.getNotificationConfigV2` | `read` | Get an offset lifecycle event notification configuration |
| `notifications.listOffsetNotificationConfigsV2` | `metronome.api.notifications.listOffsetNotificationConfigsV2` | `read` | List offset lifecycle event notification configurations |
| `notifications.listSystemNotificationConfigsV2` | `metronome.api.notifications.listSystemNotificationConfigsV2` | `read` | List system notification types |
| `packages.archivePackageV1` | `metronome.api.packages.archivePackageV1` | `destructive` | Archive a package |
| `packages.getPackageV1` | `metronome.api.packages.getPackageV1` | `read` | Get a package |
| `packages.listPackagesV1` | `metronome.api.packages.listPackagesV1` | `read` | List all packages |
| `products.archiveProductListItemV1` | `metronome.api.products.archiveProductListItemV1` | `destructive` | Archive a product |
| `products.createProductV1` | `metronome.api.products.createProductV1` | `write` | Create a product |
| `products.getProductV1` | `metronome.api.products.getProductV1` | `read` | Get a product |
| `products.listProductsV1` | `metronome.api.products.listProductsV1` | `read` | List products |
| `products.updateProductV1` | `metronome.api.products.updateProductV1` | `destructive` | Update a product |
| `rateCards.addRatesV1` | `metronome.api.rateCards.addRatesV1` | `destructive` | Add rates |
| `rateCards.addRateV1` | `metronome.api.rateCards.addRateV1` | `destructive` | Add a rate |
| `rateCards.archiveRateCardV1` | `metronome.api.rateCards.archiveRateCardV1` | `destructive` | Archive a rate card |
| `rateCards.createRateCardV1` | `metronome.api.rateCards.createRateCardV1` | `write` | Create a rate card |
| `rateCards.getRateCardV1` | `metronome.api.rateCards.getRateCardV1` | `read` | Get a rate card |
| `rateCards.getRateScheduleV1` | `metronome.api.rateCards.getRateScheduleV1` | `read` | Get a rate schedule |
| `rateCards.getRatesV1` | `metronome.api.rateCards.getRatesV1` | `read` | Get rates |
| `rateCards.listRateCardsV1` | `metronome.api.rateCards.listRateCardsV1` | `read` | List rate cards |
| `rateCards.moveRateCardProductsV1` | `metronome.api.rateCards.moveRateCardProductsV1` | `destructive` | Update the rate card products order |
| `rateCards.setRateCardProductsOrderV1` | `metronome.api.rateCards.setRateCardProductsOrderV1` | `write` | Set the rate card products order |
| `rateCards.updateRateCardV1` | `metronome.api.rateCards.updateRateCardV1` | `destructive` | Update a rate card |
| `security.getAuditLogsV1` | `metronome.api.security.getAuditLogsV1` | `read` | Get audit logs |
| `security.getServicesV1` | `metronome.api.security.getServicesV1` | `read` | Get services |
| `settings.archiveCreditTypeV1` | `metronome.api.settings.archiveCreditTypeV1` | `destructive` | Archive a pricing unit |
| `settings.createCreditTypeV1` | `metronome.api.settings.createCreditTypeV1` | `write` | Create a pricing unit |
| `settings.listConfiguredBillingProvidersV1` | `metronome.api.settings.listConfiguredBillingProvidersV1` | `read` | List account-level billing providers |
| `settings.listCreditTypesV1` | `metronome.api.settings.listCreditTypesV1` | `read` | List pricing units |
| `usage.getPagedUsageV1` | `metronome.api.usage.getPagedUsageV1` | `read` | Get usage data with paginated groupings |
| `usage.getUsageBatchV1` | `metronome.api.usage.getUsageBatchV1` | `read` | Get batched usage data |
| `usage.ingestV1` | `metronome.api.usage.ingestV1` | `destructive` | Ingest events |
| `usage.searchEventsV1` | `metronome.api.usage.searchEventsV1` | `read` | Search events |
| `webhooks.getWebhookDeliveryV1` | `metronome.api.webhooks.getWebhookDeliveryV1` | `read` | Get Triggered Notification and Delivery Attempts |
| `webhooks.listWebhookDeliveriesV1` | `metronome.api.webhooks.listWebhookDeliveriesV1` | `read` | List triggered notifications by webhook |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/metronome

## License

Apache-2.0
