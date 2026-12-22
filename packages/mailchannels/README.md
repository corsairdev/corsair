# @corsair-dev/mailchannels

Send and preview MailChannels email, inspect delivery metrics, manage inbound domains and search outbound traffic.

## Install

```bash
pnpm add @corsair-dev/mailchannels
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `email.activateSubAccount` | `mailchannels.api.email.activateSubAccount` | `destructive` | Activate Sub-account |
| `email.checkDomain` | `mailchannels.api.email.checkDomain` | `read` | DKIM, SPF & Domain Lockdown Check |
| `email.createDKIMKeyPair` | `mailchannels.api.email.createDKIMKeyPair` | `destructive` | Create DKIM Key Pair |
| `email.createSubAccount` | `mailchannels.api.email.createSubAccount` | `write` | Create Sub-account |
| `email.createSuppressionEntries` | `mailchannels.api.email.createSuppressionEntries` | `destructive` | Create Suppression Entries |
| `email.deleteCustomerWebhooks` | `mailchannels.api.email.deleteCustomerWebhooks` | `destructive` | Delete Customer Webhooks |
| `email.deleteCustomTrackingDomain` | `mailchannels.api.email.deleteCustomTrackingDomain` | `destructive` | Delete Custom Tracking Domain |
| `email.deleteSubAccount` | `mailchannels.api.email.deleteSubAccount` | `destructive` | Delete Sub-account |
| `email.deleteSubAccountLimit` | `mailchannels.api.email.deleteSubAccountLimit` | `destructive` | Delete Sub-account Limit |
| `email.deleteSuppressionEntry` | `mailchannels.api.email.deleteSuppressionEntry` | `destructive` | Delete Suppression Entry |
| `email.preview` | `mailchannels.api.email.preview` | `read` | Render an email without delivery |
| `email.registerCustomTrackingDomain` | `mailchannels.api.email.registerCustomTrackingDomain` | `write` | Register Custom Tracking Domain |
| `email.removeWebhookFailureThreshold` | `mailchannels.api.email.removeWebhookFailureThreshold` | `destructive` | Remove Webhook Failure Threshold |
| `email.resendEvents` | `mailchannels.api.email.resendEvents` | `destructive` | Resend Events |
| `email.retrieveCustomerWebhooks` | `mailchannels.api.email.retrieveCustomerWebhooks` | `read` | Retrieve Customer Webhooks |
| `email.retrieveCustomTrackingDomains` | `mailchannels.api.email.retrieveCustomTrackingDomains` | `read` | Retrieve Custom Tracking Domains |
| `email.retrieveDKIMKeys` | `mailchannels.api.email.retrieveDKIMKeys` | `read` | Retrieve DKIM Keys |
| `email.retrieveEngagementMetrics` | `mailchannels.api.email.retrieveEngagementMetrics` | `read` | Retrieve Engagement Metrics |
| `email.retrievePerformanceMetrics` | `mailchannels.api.email.retrievePerformanceMetrics` | `read` | Retrieve Performance Metrics |
| `email.retrieveRecipientBehaviourMetrics` | `mailchannels.api.email.retrieveRecipientBehaviourMetrics` | `read` | Retrieve Recipient Behaviour Metrics |
| `email.retrieveSenderMetrics` | `mailchannels.api.email.retrieveSenderMetrics` | `read` | Retrieve Sender Metrics |
| `email.retrieveSubAccountLimit` | `mailchannels.api.email.retrieveSubAccountLimit` | `read` | Retrieve Sub-account Limit |
| `email.retrieveSubAccounts` | `mailchannels.api.email.retrieveSubAccounts` | `read` | Retrieve Sub-accounts |
| `email.retrieveSubAccountUsageStats` | `mailchannels.api.email.retrieveSubAccountUsageStats` | `read` | Retrieve Sub-account Usage Stats |
| `email.retrieveSuppressionList` | `mailchannels.api.email.retrieveSuppressionList` | `read` | Retrieve Suppression List |
| `email.retrieveVolumeMetrics` | `mailchannels.api.email.retrieveVolumeMetrics` | `read` | Retrieve Volume Metrics |
| `email.retrieveWebhookBatches` | `mailchannels.api.email.retrieveWebhookBatches` | `read` | Retrieve Webhook Batches |
| `email.rotateDKIMKeyPair` | `mailchannels.api.email.rotateDKIMKeyPair` | `destructive` | Rotate DKIM Key Pair |
| `email.send` | `mailchannels.api.email.send` | `destructive` | Send an Email |
| `email.sendAsync` | `mailchannels.api.email.sendAsync` | `destructive` | Send an Email Asynchronously |
| `email.setSubAccountLimit` | `mailchannels.api.email.setSubAccountLimit` | `write` | Set Sub-account Limit |
| `email.suspendSubAccount` | `mailchannels.api.email.suspendSubAccount` | `destructive` | Suspend Sub-account |
| `email.updateCustomTrackingDomain` | `mailchannels.api.email.updateCustomTrackingDomain` | `write` | Update Custom Tracking Domain |
| `email.updateDKIMKeyStatus` | `mailchannels.api.email.updateDKIMKeyStatus` | `destructive` | Update DKIM Key Status |
| `email.updateWebhookSettings` | `mailchannels.api.email.updateWebhookSettings` | `destructive` | Update Webhook Settings |
| `email.usage` | `mailchannels.api.email.usage` | `read` | Retrieve Usage Stats |
| `email.validateEnrolledWebhook` | `mailchannels.api.email.validateEnrolledWebhook` | `destructive` | Validate Enrolled Webhook |
| `inbound.addDomainListEntry` | `mailchannels.api.inbound.addDomainListEntry` | `write` | Add domain list entry |
| `inbound.addItemToCustomerList` | `mailchannels.api.inbound.addItemToCustomerList` | `write` | Add item to customer list |
| `inbound.addItemToRecipientList` | `mailchannels.api.inbound.addItemToRecipientList` | `write` | Add item to recipient list |
| `inbound.bulkProvisionDomains` | `mailchannels.api.inbound.bulkProvisionDomains` | `destructive` | Bulk provision domains |
| `inbound.createDomainAlias` | `mailchannels.api.inbound.createDomainAlias` | `destructive` | Create domain alias |
| `inbound.deleteDomainListEntry` | `mailchannels.api.inbound.deleteDomainListEntry` | `destructive` | Delete domain list entry |
| `inbound.deleteItemFromCustomerList` | `mailchannels.api.inbound.deleteItemFromCustomerList` | `destructive` | Delete item from customer list |
| `inbound.deleteItemFromRecipientList` | `mailchannels.api.inbound.deleteItemFromRecipientList` | `destructive` | Delete item from recipient list |
| `inbound.fetchDownstreamAddresses` | `mailchannels.api.inbound.fetchDownstreamAddresses` | `read` | Fetch downstream addresses |
| `inbound.getCustomerListEntries` | `mailchannels.api.inbound.getCustomerListEntries` | `read` | Get customer list entries |
| `inbound.getDomainListEntries` | `mailchannels.api.inbound.getDomainListEntries` | `read` | Get domain list entries |
| `inbound.getRecipientListEntries` | `mailchannels.api.inbound.getRecipientListEntries` | `read` | Get recipient list entries |
| `inbound.listDomains` | `mailchannels.api.inbound.listDomains` | `read` | List domains |
| `inbound.listSubscriptions` | `mailchannels.api.inbound.listSubscriptions` | `read` | Get a list of your subscriptions to MailChannels Inbound |
| `inbound.provisionDomain` | `mailchannels.api.inbound.provisionDomain` | `destructive` | Provision domain |
| `inbound.removeDomain` | `mailchannels.api.inbound.removeDomain` | `destructive` | Remove domain |
| `inbound.removeDomainAlias` | `mailchannels.api.inbound.removeDomainAlias` | `destructive` | Remove domain alias |
| `inbound.setDownstreamAddress` | `mailchannels.api.inbound.setDownstreamAddress` | `destructive` | Set downstream address |
| `inbound.status` | `mailchannels.api.inbound.status` | `read` | Retrieve the condition of the service |
| `inbound.submitReport` | `mailchannels.api.inbound.submitReport` | `destructive` | Submit a false negative or false positive report |
| `inbound.updateDomainSettings` | `mailchannels.api.inbound.updateDomainSettings` | `destructive` | Update domain settings |
| `outbound.getAlertCounts` | `mailchannels.api.outbound.getAlertCounts` | `read` | Get alert counts |
| `outbound.getAlerts` | `mailchannels.api.outbound.getAlerts` | `read` | Get alerts |
| `outbound.getSenderProfile` | `mailchannels.api.outbound.getSenderProfile` | `read` | Get sender profile |
| `outbound.requestSenderDelisting` | `mailchannels.api.outbound.requestSenderDelisting` | `destructive` | Request sender delisting |
| `outbound.searchTrafficLogs` | `mailchannels.api.outbound.searchTrafficLogs` | `read` | Search traffic logs |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailchannels

## License

Apache-2.0
