# @corsair-dev/mimecast

Manage Mimecast held mail, senders, URL protection, remediation, directory groups, users and policies. Search archived messages and read message parts.

## Install

```bash
pnpm add @corsair-dev/mimecast
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mimecast.api.account.get` | `read` | Returns the summary details for an account in Mimecast. |
| `account.getDashboardNotifications` | `mimecast.api.account.getDashboardNotifications` | `read` | This feed can be used to return dashboard notifications from the Administration Console Dashboard. |
| `account.getEmergencyContact` | `mimecast.api.account.getEmergencyContact` | `read` | Returns the Emergency Contact information for the account. |
| `account.updateEmergencyContact` | `mimecast.api.account.updateEmergencyContact` | `destructive` | Updates the Emergency Contact information for the account. |
| `archive.getArchivedMessageSearchLogs` | `mimecast.api.archive.getArchivedMessageSearchLogs` | `read` | Retrieves archive search logs. |
| `archive.getFile` | `mimecast.api.archive.getFile` | `read` | Retrieves the file or attachment for given id. |
| `archive.getMessageDetail` | `mimecast.api.archive.getMessageDetail` | `read` | Retrieves archived message details. |
| `archive.getMessageList` | `mimecast.api.archive.getMessageList` | `read` | Retrieves archive message list. |
| `archive.getMessagePart` | `mimecast.api.archive.getMessagePart` | `read` | Retrieves the message part - HTML, plain or RFC822. |
| `archive.getSearchLogs` | `mimecast.api.archive.getSearchLogs` | `read` | Retrieves the search logs. |
| `archive.getViewLogs` | `mimecast.api.archive.getViewLogs` | `read` | Retrieves the email view logs. |
| `archive.search` | `mimecast.api.archive.search` | `read` | Retrieves archive search items. |
| `attribute.findAttributeTypes` | `mimecast.api.attribute.findAttributeTypes` | `read` | Find account attribute types. |
| `audit.getCategories` | `mimecast.api.audit.getCategories` | `read` | Returns the list of audit categories available. |
| `audit.getEvents` | `mimecast.api.audit.getEvents` | `read` | Returns the audit events matching the request. |
| `authz.createRoles` | `mimecast.api.authz.createRoles` | `destructive` | Creates a new custom role in the account. |
| `authz.createRolesCopy` | `mimecast.api.authz.createRolesCopy` | `destructive` | Copy an existing role to create a new custom role with a new name and description. |
| `authz.createRolesPrincipals` | `mimecast.api.authz.createRolesPrincipals` | `destructive` | Assign one or more principals to a role. |
| `authz.deleteRoles` | `mimecast.api.authz.deleteRoles` | `destructive` | Deletes a role. |
| `authz.deleteRolesPrincipals` | `mimecast.api.authz.deleteRolesPrincipals` | `destructive` | Remove one or more principals from a role. |
| `authz.getPrincipals` | `mimecast.api.authz.getPrincipals` | `read` | List principals (administrators) in the account with their role details. |
| `authz.getPrincipalsExport` | `mimecast.api.authz.getPrincipalsExport` | `read` | Export all administrators for the account as CSV. |
| `authz.getRole` | `mimecast.api.authz.getRole` | `read` | Fetch a role by its id, including security settings and access rights. |
| `authz.getRolesExport` | `mimecast.api.authz.getRolesExport` | `read` | Export all roles for the account as CSV. |
| `authz.getRolesForPrincipals` | `mimecast.api.authz.getRolesForPrincipals` | `read` | Fetch the roles for one or more principals in one request. |
| `authz.getRolesPrincipalsExport` | `mimecast.api.authz.getRolesPrincipalsExport` | `read` | Export principals assigned to a role as CSV. |
| `authz.getRolesTemplate` | `mimecast.api.authz.getRolesTemplate` | `read` | Retrieve a template for creating new roles, including available permissions for the account grouped for UI rendering. |
| `authz.listRoles` | `mimecast.api.authz.listRoles` | `read` | List roles in the account. |
| `authz.listRolesPrincipals` | `mimecast.api.authz.listRolesPrincipals` | `read` | List principals assigned to a role. |
| `authz.updateRoles` | `mimecast.api.authz.updateRoles` | `destructive` | Updates an existing custom (unlocked) role. |
| `awarenessTraining.getCampaignUserData` | `mimecast.api.awarenessTraining.getCampaignUserData` | `read` | Get an aggregated summary of Awareness Training Mime \| OS Phishing Campaigns grouped by recipient email address. |
| `awarenessTraining.getCompanyWatchlistDetails` | `mimecast.api.awarenessTraining.getCompanyWatchlistDetails` | `read` | Get Awareness Training Mime \| OS Training Module user level Watchlist details by Department and Watchlist Type. |
| `awarenessTraining.getCompanyWatchlistSummary` | `mimecast.api.awarenessTraining.getCompanyWatchlistSummary` | `read` | Get the Awareness Training Mime \| OS Training Module company-level Watchlist Summary by total user unwatched count. |
| `byoThreatIntelligence.createBatch` | `mimecast.api.byoThreatIntelligence.createBatch` | `destructive` | Import a single or batch of multiple indicators. |
| `byoThreatIntelligence.deleteBatch` | `mimecast.api.byoThreatIntelligence.deleteBatch` | `destructive` | Remove a batch of indicators. |
| `byoThreatIntelligence.getBatches` | `mimecast.api.byoThreatIntelligence.getBatches` | `read` | Retrieve information about all existing batches. |
| `byoThreatIntelligence.getQuota` | `mimecast.api.byoThreatIntelligence.getQuota` | `read` | Retrieve the number of indicators in use and the number of remaining indicators that can be added. |
| `campaign.get` | `mimecast.api.campaign.get` | `read` | Get all campaign-level information on Awareness Training Mime \| OS Phishing Campaigns created, both pending and launched. |
| `company.getPerformanceDetails` | `mimecast.api.company.getPerformanceDetails` | `read` | Get performance details for company. |
| `company.getPerformanceSummary` | `mimecast.api.company.getPerformanceSummary` | `read` | Get the Awareness Training Mime \| OS Training Module company-level Performance Summary by total user answer count. |
| `company.getSafeScoreDetails` | `mimecast.api.company.getSafeScoreDetails` | `read` | Get Awareness Training Mime \| OS SAFE Score user level details and grades, including User Risk, Human Error, Sentiment, Engagement and Knowledge. |
| `company.getSafeScoreSummary` | `mimecast.api.company.getSafeScoreSummary` | `read` | Get Awareness Training Mime \| OS Training SAFE Score company-level Summary by User Count per User Risk Grade. |
| `connector.createConnectors` | `mimecast.api.connector.createConnectors` | `destructive` | Initiate consent management request. |
| `connector.deleteConnectors` | `mimecast.api.connector.deleteConnectors` | `destructive` | Deletes an existing Connector. |
| `connector.getConnector` | `mimecast.api.connector.getConnector` | `read` | Fetches Connector information for an account by Connector ID Please note that this endpoint only work for Directory Synchronisation - Azure Standard and Azure GCC High Connectors creation. |
| `connector.listConnectors` | `mimecast.api.connector.listConnectors` | `read` | Fetches all existing Connectors information for an account. |
| `connector.updateConnectors` | `mimecast.api.connector.updateConnectors` | `destructive` | Updates Connectors with following details - Connector Name, Connector description Please note that this endpoint only work for Directory Synchronisation - Azure Standard and Azure GCC High Connectors creation. |
| `dataretention.addMessagesToSmartTag` | `mimecast.api.dataretention.addMessagesToSmartTag` | `destructive` | Tag archived messages and give everyone authorized for the tag access to them. |
| `dataretention.getSmartTags` | `mimecast.api.dataretention.getSmartTags` | `read` | Retrieves a list of Smart Tags configured in the authenticated account's Mimecast Archive. |
| `dataretention.searchMessagesInSmartTag` | `mimecast.api.dataretention.searchMessagesInSmartTag` | `read` | Searches for archived messages that have been assigned to a specified Smart Tag. |
| `dataretention.updateMessageVisibility` | `mimecast.api.dataretention.updateMessageVisibility` | `destructive` | Applies a hidden or visible status flag to one or more archived messages per request. |
| `dataretention.updateRetentionAdjustment` | `mimecast.api.dataretention.updateRetentionAdjustment` | `destructive` | Creates a retention adjustment request for an archived message per request. |
| `directory.addGroupMembers` | `mimecast.api.directory.addGroupMembers` | `destructive` | Add selected members to the specified local group. |
| `directory.createGroups` | `mimecast.api.directory.createGroups` | `destructive` | Create a new local group. |
| `directory.deleteGroupMembers` | `mimecast.api.directory.deleteGroupMembers` | `destructive` | Remove selected members from the specified local group, or remove all members of a given type when all is true. |
| `directory.deleteGroups` | `mimecast.api.directory.deleteGroups` | `destructive` | Delete an existing local group. |
| `directory.findGroups` | `mimecast.api.directory.findGroups` | `read` | Find groups that exist on a tenant. |
| `directory.getAttributeTypes` | `mimecast.api.directory.getAttributeTypes` | `read` | List attribute types configured for a tenant. |
| `directory.getGroup` | `mimecast.api.directory.getGroup` | `read` | Retrieve details of a specific group. |
| `directory.getGroupsChildren` | `mimecast.api.directory.getGroupsChildren` | `read` | Retrieve the direct child groups of a group (tree structure). |
| `directory.listGroupMembers` | `mimecast.api.directory.listGroupMembers` | `read` | Retrieve members of a specific group. |
| `directory.listGroups` | `mimecast.api.directory.listGroups` | `read` | Retrieve a list of groups based on filters. |
| `directory.updateGroups` | `mimecast.api.directory.updateGroups` | `destructive` | Partially update an existing local group using HTTP merge-patch semantics. |
| `dlp.getLogs` | `mimecast.api.dlp.getLogs` | `read` | Retrieve messages that triggered a DLP or Content Examination policy. |
| `dmarcCompliance.getDmarcPolicyChanges` | `mimecast.api.dmarcCompliance.getDmarcPolicyChanges` | `read` | Get DMARC policy changes for domains that changed to quarantine or reject policies in the last 30 days. |
| `dmarcCompliance.getDnsSuggestions` | `mimecast.api.dmarcCompliance.getDnsSuggestions` | `read` | Retrieves actionable DNS configuration suggestions based on active DNS validation error findings. |
| `dmarcCompliance.getDomainsForEnforcement` | `mimecast.api.dmarcCompliance.getDomainsForEnforcement` | `read` | Get domains eligible for DMARC policy enforcement. |
| `dmarcCompliance.getStatistics` | `mimecast.api.dmarcCompliance.getStatistics` | `read` | Get DMARC compliance statistics. |
| `dmarcDelegatedDomains.createDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.createDmarcDefinition` | `destructive` | Create a DMARC definition. |
| `dmarcDelegatedDomains.createDomain` | `mimecast.api.dmarcDelegatedDomains.createDomain` | `destructive` | Create a delegated domain entry. |
| `dmarcDelegatedDomains.deleteDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.deleteDmarcDefinition` | `destructive` | Delete DMARC definition. |
| `dmarcDelegatedDomains.deleteDomain` | `mimecast.api.dmarcDelegatedDomains.deleteDomain` | `destructive` | Delete delegated domains. |
| `dmarcDelegatedDomains.deleteSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.deleteSpfDefinition` | `destructive` | Delete SPF definition. |
| `dmarcDelegatedDomains.getDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.getDmarcDefinition` | `read` | Get DMARC definition. |
| `dmarcDelegatedDomains.getDomains` | `mimecast.api.dmarcDelegatedDomains.getDomains` | `read` | Get delegated domains. |
| `dmarcDelegatedDomains.getSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.getSpfDefinition` | `read` | Get SPF definition. |
| `dmarcDelegatedDomains.getSpfDefinitionDetails` | `mimecast.api.dmarcDelegatedDomains.getSpfDefinitionDetails` | `read` | Get details of SPF definition. |
| `dmarcDelegatedDomains.getStatistics` | `mimecast.api.dmarcDelegatedDomains.getStatistics` | `read` | Get delegated domains statistics. |
| `dmarcDelegatedDomains.updateSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.updateSpfDefinition` | `destructive` | Update the SPF definition with all terms. |
| `dmarcDetectedDomains.listAutoDetectedDomains` | `mimecast.api.dmarcDetectedDomains.listAutoDetectedDomains` | `read` | Retrieve a list of automatically detected domains. |
| `dmarcDetectedDomains.updateAutoDetectedDomains` | `mimecast.api.dmarcDetectedDomains.updateAutoDetectedDomains` | `write` | Batch update the status of multiple automatically detected domains. |
| `dmarcDns.getBimiCheck` | `mimecast.api.dmarcDns.getBimiCheck` | `read` | Get BIMI record check. |
| `dmarcDns.getDkimCheck` | `mimecast.api.dmarcDns.getDkimCheck` | `read` | Get DKIM record check. |
| `dmarcDns.getDmarcCheck` | `mimecast.api.dmarcDns.getDmarcCheck` | `read` | Get DMARC record check. |
| `dmarcDns.getSpfCheck` | `mimecast.api.dmarcDns.getSpfCheck` | `read` | Get SPF record check. |
| `dmarcDomainGroups.addToDomainGroups` | `mimecast.api.dmarcDomainGroups.addToDomainGroups` | `write` | Add domains to domain group. |
| `dmarcDomainGroups.createDomainGroups` | `mimecast.api.dmarcDomainGroups.createDomainGroups` | `write` | Create a domain group. |
| `dmarcDomainGroups.deleteDomainGroups` | `mimecast.api.dmarcDomainGroups.deleteDomainGroups` | `destructive` | Delete domain groups. |
| `dmarcDomainGroups.getDomainGroup` | `mimecast.api.dmarcDomainGroups.getDomainGroup` | `read` | Get domain group. |
| `dmarcDomainGroups.listDomainGroups` | `mimecast.api.dmarcDomainGroups.listDomainGroups` | `read` | Get domain groups. |
| `dmarcDomainGroups.removeFromDomainGroups` | `mimecast.api.dmarcDomainGroups.removeFromDomainGroups` | `destructive` | Remove domains from domain group. |
| `dmarcDomainGroups.updateDomainGroups` | `mimecast.api.dmarcDomainGroups.updateDomainGroups` | `destructive` | Update domain group. |
| `dmarcDomains.createDomains` | `mimecast.api.dmarcDomains.createDomains` | `destructive` | Create a new managed domain entry. |
| `dmarcDomains.deleteDomain` | `mimecast.api.dmarcDomains.deleteDomain` | `destructive` | Remove the selected domains from DMARC monitoring. |
| `dmarcDomains.getDomain` | `mimecast.api.dmarcDomains.getDomain` | `read` | Get a managed domain. |
| `dmarcDomains.getDomains` | `mimecast.api.dmarcDomains.getDomains` | `read` | Retrieve a list of managed domains. |
| `dmarcDomains.getDomainStatistics` | `mimecast.api.dmarcDomains.getDomainStatistics` | `read` | Get managed domain statistics. |
| `dmarcDomains.getDomainsVendorConfig` | `mimecast.api.dmarcDomains.getDomainsVendorConfig` | `read` | Retrieve DNS records information for specified domains. |
| `dmarcEvents.getEvents` | `mimecast.api.dmarcEvents.getEvents` | `read` | Retrieve DNS record change events for managed domains. |
| `dmarcIssues.deleteIssues` | `mimecast.api.dmarcIssues.deleteIssues` | `destructive` | Delete the selected DMARC issues. |
| `dmarcIssues.getIssues` | `mimecast.api.dmarcIssues.getIssues` | `read` | Retrieve DNS record issues for managed domains. |
| `dmarcNotifications.createNotifications` | `mimecast.api.dmarcNotifications.createNotifications` | `destructive` | Configure a new DMARC notification. |
| `dmarcNotifications.deleteNotifications` | `mimecast.api.dmarcNotifications.deleteNotifications` | `destructive` | Delete a notification by its identifier. |
| `dmarcNotifications.getNotifications` | `mimecast.api.dmarcNotifications.getNotifications` | `read` | Retrieve a specific notification by its identifier. |
| `dmarcNotifications.listNotifications` | `mimecast.api.dmarcNotifications.listNotifications` | `read` | Retrieve a list of notifications. |
| `dmarcNotifications.updateNotifications` | `mimecast.api.dmarcNotifications.updateNotifications` | `destructive` | Update a notification. |
| `dmarcPresets.createDmarcPolicyPreset` | `mimecast.api.dmarcPresets.createDmarcPolicyPreset` | `write` | Create a new DMARC policy preset. |
| `dmarcPresets.delete` | `mimecast.api.dmarcPresets.delete` | `destructive` | Delete a DMARC policy preset by ID. |
| `dmarcPresets.getDmarcPolicyPreset` | `mimecast.api.dmarcPresets.getDmarcPolicyPreset` | `read` | Get DMARC policy presets. |
| `dmarcPresets.updateDmarcPolicyPreset` | `mimecast.api.dmarcPresets.updateDmarcPolicyPreset` | `destructive` | Update DMARC Policy Preset. |
| `dmarcReportMetadata.getReportMetadata` | `mimecast.api.dmarcReportMetadata.getReportMetadata` | `read` | Retrieve report metadata. |
| `dmarcReports.downloadForensicReport` | `mimecast.api.dmarcReports.downloadForensicReport` | `read` | Download Forensic Report. |
| `dmarcReports.getResult` | `mimecast.api.dmarcReports.getResult` | `read` | Get paginated report results. |
| `dmarcReports.queryReports` | `mimecast.api.dmarcReports.queryReports` | `read` | Query DMARC reports for the selected time range and domain groups. |
| `dmarcSources.createVendors` | `mimecast.api.dmarcSources.createVendors` | `write` | Associate a vendor with a customer. |
| `dmarcSources.deleteVendor` | `mimecast.api.dmarcSources.deleteVendor` | `destructive` | Delete vendor association. |
| `dmarcSources.getComplianceActions` | `mimecast.api.dmarcSources.getComplianceActions` | `read` | Get list of sources with authentication percentage below 95% that require compliance attention. |
| `dmarcSources.getComplianceStatistics` | `mimecast.api.dmarcSources.getComplianceStatistics` | `read` | Retrieve source compliance statistics. |
| `dmarcSources.getSources` | `mimecast.api.dmarcSources.getSources` | `read` | Retrieve a list of sources. |
| `dmarcSources.getVendor` | `mimecast.api.dmarcSources.getVendor` | `read` | Retrieve a single vendor by its unique ID. |
| `dmarcSources.getVendors` | `mimecast.api.dmarcSources.getVendors` | `read` | Retrieve a list of vendors. |
| `dmarcTasks.createTask` | `mimecast.api.dmarcTasks.createTask` | `write` | Create a new task. |
| `dmarcTasks.deleteTasks` | `mimecast.api.dmarcTasks.deleteTasks` | `destructive` | Delete or archive tasks. |
| `dmarcTasks.getAllTasks` | `mimecast.api.dmarcTasks.getAllTasks` | `read` | Get all tasks (paginated). |
| `dmarcTasks.getTask` | `mimecast.api.dmarcTasks.getTask` | `read` | Get a task by ID. |
| `dmarcTasks.getTaskSummary` | `mimecast.api.dmarcTasks.getTaskSummary` | `read` | Get task summary by status. |
| `dmarcTasks.updateTask` | `mimecast.api.dmarcTasks.updateTask` | `write` | Partially update a task. |
| `dmarcUsers.createUser` | `mimecast.api.dmarcUsers.createUser` | `destructive` | Add a new user to DMARC Analyzer. |
| `dmarcUsers.deleteUser` | `mimecast.api.dmarcUsers.deleteUser` | `destructive` | Remove the user’s access to DMARC Analyzer. |
| `dmarcUsers.getAllUserDetails` | `mimecast.api.dmarcUsers.getAllUserDetails` | `read` | Retrieve a paginated list of users with their details. |
| `dmarcUsers.getCurrentUser` | `mimecast.api.dmarcUsers.getCurrentUser` | `read` | Get the current authenticated user information from context. |
| `dmarcUsers.getUserDetails` | `mimecast.api.dmarcUsers.getUserDetails` | `read` | Retrieve details for a specific user. |
| `dmarcUsers.updateUser` | `mimecast.api.dmarcUsers.updateUser` | `destructive` | Update an existing user in DMARC Analyzer. |
| `domain.createPendingDomains` | `mimecast.api.domain.createPendingDomains` | `destructive` | Creates one or more “pending” domains that must be verified. |
| `domain.deletePendingDomains` | `mimecast.api.domain.deletePendingDomains` | `destructive` | Deletes an unverified domain. |
| `domain.getExternalDomains` | `mimecast.api.domain.getExternalDomains` | `read` | Gets a single external domain. |
| `domain.getInternalDomains` | `mimecast.api.domain.getInternalDomains` | `read` | Gets a single internal domain. |
| `domain.getInternalDomainsM365Lookup` | `mimecast.api.domain.getInternalDomainsM365Lookup` | `read` | Returns domains from the Microsoft 365 tenant linked to the specified M365 directory integration instance. |
| `domain.getPendingDomains` | `mimecast.api.domain.getPendingDomains` | `read` | Gets a single pending domain. |
| `domain.getProvisionStatus` | `mimecast.api.domain.getProvisionStatus` | `read` | Retrieve provisioning status for a pending domain. |
| `domain.listExternalDomains` | `mimecast.api.domain.listExternalDomains` | `read` | Gets a list all external domains. |
| `domain.listInternalDomains` | `mimecast.api.domain.listInternalDomains` | `read` | Gets a list all internal domains. |
| `domain.listPendingDomains` | `mimecast.api.domain.listPendingDomains` | `read` | Gets all pending domains. |
| `domain.updateInternalDomains` | `mimecast.api.domain.updateInternalDomains` | `destructive` | Updates an internal domain. |
| `domain.verify` | `mimecast.api.domain.verify` | `destructive` | Verify a pending domain. |
| `domain.verifyInternal` | `mimecast.api.domain.verifyInternal` | `destructive` | The Api endpoint checks all the internal domains to ensure the customer has updated their MX records correctly. |
| `domain.verifyPending` | `mimecast.api.domain.verifyPending` | `destructive` | Verifies a pending domain via TXT record and moves it from pending to registered. |
| `email.createPolicy` | `mimecast.api.email.createPolicy` | `destructive` | Create a new email security policy. |
| `email.deleteManagedSendersForInternalAddresses` | `mimecast.api.email.deleteManagedSendersForInternalAddresses` | `destructive` | Delete all Managed Senders entries that contain internal recipients as senders on the account. |
| `email.deleteManagedSendersForRecipients` | `mimecast.api.email.deleteManagedSendersForRecipients` | `destructive` | Delete Managed Senders entries for a specific internal recipient. |
| `email.deleteManagedSendersForSenders` | `mimecast.api.email.deleteManagedSendersForSenders` | `destructive` | Delete Managed Senders entries based on sender email addresses or sender domains in addition to optional filtering criteria (Type, Action and Trusted). |
| `email.deleteOutboundIpAddresses` | `mimecast.api.email.deleteOutboundIpAddresses` | `destructive` | Deletes all outbound IP Addresses for customer’s mail platform. |
| `email.deletePolicy` | `mimecast.api.email.deletePolicy` | `destructive` | Delete an email security policy. |
| `email.getDefaultPolicy` | `mimecast.api.email.getDefaultPolicy` | `read` | Get default email security policy associated to a customer account. |
| `email.getGatewayDetails` | `mimecast.api.email.getGatewayDetails` | `read` | Returns outbound config information such as hostnames, mail platform(s). |
| `email.getOutboundIpAddresses` | `mimecast.api.email.getOutboundIpAddresses` | `read` | Gets list of all outbound IP Addresses for customer’s mail platform. |
| `email.getPolicy` | `mimecast.api.email.getPolicy` | `read` | Get an email security policy. |
| `email.getQueues` | `mimecast.api.email.getQueues` | `read` | Get the count of the inbound and outbound email queues at specified times. |
| `email.send` | `mimecast.api.email.send` | `destructive` | Send an email to the specified recipients using Mimecast. |
| `email.updateDefaultPolicy` | `mimecast.api.email.updateDefaultPolicy` | `destructive` | Update default email security policy associated to a customer account. |
| `email.updateGatewayDetails` | `mimecast.api.email.updateGatewayDetails` | `destructive` | Updates outbound config information such as Outbound enabled flag mail platform(s), updates umbrella accounts when mail platform is M365, GSuite or Google workspace. |
| `email.updateOutboundIpAddresses` | `mimecast.api.email.updateOutboundIpAddresses` | `destructive` | Replaces all outbound IP Addresses for customer’s mail platform. |
| `email.updatePolicy` | `mimecast.api.email.updatePolicy` | `destructive` | Update an email security policy. |
| `email.updateProtectionMode` | `mimecast.api.email.updateProtectionMode` | `destructive` | Updates the account protection mode (gateway or gatewayless). |
| `file.upload` | `mimecast.api.file.upload` | `write` | Upload a file to attach and send in email. |
| `gateway.downloadFile` | `mimecast.api.gateway.downloadFile` | `read` | Retrieve the file or attachment for given id. |
| `gateway.findHeldMessages` | `mimecast.api.gateway.findHeldMessages` | `read` | Find messages currently held for review, including the hold reason, hold group, policy information, sender and recipients. |
| `gateway.findProcessingMessages` | `mimecast.api.gateway.findProcessingMessages` | `read` | Find messages that Mimecast is still processing. |
| `gateway.getHeldReleaseLogs` | `mimecast.api.gateway.getHeldReleaseLogs` | `read` | Find messages that were either released to the recipient, with details about the user that processed the release. |
| `gateway.getHoldSummaryList` | `mimecast.api.gateway.getHoldSummaryList` | `read` | Get counts of currently held messages for each hold reason. |
| `gateway.getRejections` | `mimecast.api.gateway.getRejections` | `read` | Find rejected messages and the reasons for their rejection. |
| `gateway.getStatistics` | `mimecast.api.gateway.getStatistics` | `read` | The email statistics for an account.This can used to check that mail delivery is working. |
| `gateway.reject` | `mimecast.api.gateway.reject` | `destructive` | Reject held messages by ID and optionally notify senders. |
| `gateway.release` | `mimecast.api.gateway.release` | `destructive` | Release the selected held messages for delivery. Check the failure IDs before retrying. |
| `humanRisk.getDepartments` | `mimecast.api.humanRisk.getDepartments` | `read` | Returns risk scores, behavior metrics, attack metrics, and workforce statistics aggregated by department. |
| `humanRisk.getIndividualsRiskProfiles` | `mimecast.api.humanRisk.getIndividualsRiskProfiles` | `read` | Retrieves current and historical risk scores for specific individuals by ID. |
| `humanRisk.getLocations` | `mimecast.api.humanRisk.getLocations` | `read` | Returns risk scores, behavior metrics, attack metrics, and workforce statistics aggregated by location (office, city, region, or other geographic designation). |
| `humanRisk.getOrganizationAttacks` | `mimecast.api.humanRisk.getOrganizationAttacks` | `read` | Returns attack-level metrics including scores, trends, and event breakdowns by attack type ( actualPhishing , malware , identity ). |
| `humanRisk.getOrganizationBehaviors` | `mimecast.api.humanRisk.getOrganizationBehaviors` | `read` | Returns behavior-level analysis with scores, event breakdowns, and trends for user actions that contribute to human risk. |
| `humanRisk.getOrganizationData` | `mimecast.api.humanRisk.getOrganizationData` | `read` | Returns organization-wide risk trend data including monthly scores and optional risk response totals. |
| `humanRisk.searchIndividuals` | `mimecast.api.humanRisk.searchIndividuals` | `read` | Returns a paginated list of individuals filtered and sorted via a POST request body. |
| `identity.get` | `mimecast.api.identity.get` | `read` | Returns details of a partner, including information such as Partner type, Mimecast account code in CI, CG and X1 platform. |
| `journaling.createServices` | `mimecast.api.journaling.createServices` | `destructive` | Create a journaling service for the account. |
| `journaling.deleteServices` | `mimecast.api.journaling.deleteServices` | `destructive` | Deletes journaling connector specified with the journaling id in the endpoint. |
| `journaling.getService` | `mimecast.api.journaling.getService` | `read` | Returns journaling connector, their configuration and current status specified with the journaling id in the endpoint. |
| `journaling.listServices` | `mimecast.api.journaling.listServices` | `read` | Returns all journaling connectors, their configuration and current status within the customer’s account. |
| `journaling.updateServices` | `mimecast.api.journaling.updateServices` | `destructive` | The endpoint updates journaling connector specified in the journaling id. |
| `managedsender.permitOrBlockSender` | `mimecast.api.managedsender.permitOrBlockSender` | `destructive` | Permit or block a managed sender. |
| `messageFinder.getMessageInfo` | `mimecast.api.messageFinder.getMessageInfo` | `read` | Retrieve detailed information about a specific message. |
| `messageFinder.search` | `mimecast.api.messageFinder.search` | `read` | Find messages by delivery status, route or other message filters. |
| `policy.createAddressAlterationDefinition` | `mimecast.api.policy.createAddressAlterationDefinition` | `destructive` | Create new Address Alteration definitions within an Address Alteration Set or at the root level for policy-less processing. |
| `policy.createAddressAlterationPolicy` | `mimecast.api.policy.createAddressAlterationPolicy` | `destructive` | Create new Address Alteration policy to apply an alteration definition based on sender and recipient values. |
| `policy.createAddressAlterationSet` | `mimecast.api.policy.createAddressAlterationSet` | `destructive` | Create new Address Alteration Set, to hold a number of alteration definitions. |
| `policy.createUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.createUrlAllowlistPolicyWithTargets` | `destructive` | Create a Web Security Block or Allow List policy for domains or URLs. |
| `policy.deleteAddressAlterationDefinition` | `mimecast.api.policy.deleteAddressAlterationDefinition` | `destructive` | Remove an existing Address Alteration definitions within an Address Alteration Set. |
| `policy.deleteAddressAlterationPolicy` | `mimecast.api.policy.deleteAddressAlterationPolicy` | `destructive` | Remove an existing Address Alteration policy. |
| `policy.deleteUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.deleteUrlAllowlistPolicyWithTargets` | `destructive` | Delete an existing Web Security Block or Allow List policy for domains or URLs. |
| `policy.getAddressAlterationDefinition` | `mimecast.api.policy.getAddressAlterationDefinition` | `read` | Find an existing Address Alteration Definition. |
| `policy.getAddressAlterationPolicy` | `mimecast.api.policy.getAddressAlterationPolicy` | `read` | Find an existing Address Alteration policy. |
| `policy.getAddressAlterationSet` | `mimecast.api.policy.getAddressAlterationSet` | `read` | Find an existing Address Alteration Set. |
| `policy.getUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.getUrlAllowlistPolicyWithTargets` | `read` | Get information about an existing Web Security Block or Allow List policy for domains or URLs. |
| `policy.updateAddressAlterationPolicy` | `mimecast.api.policy.updateAddressAlterationPolicy` | `destructive` | Update an existing Address Alteration policy. |
| `policy.updateUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.updateUrlAllowlistPolicyWithTargets` | `destructive` | Update an existing Web Security Block or Allow List policy for domains or URLs. |
| `policyManagement.createAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.createAntiSpoofingBypassPolicies` | `destructive` | Creates a anti-spoofing bypass policy for an account. |
| `policyManagement.createAntiSpoofingPolicies` | `mimecast.api.policyManagement.createAntiSpoofingPolicies` | `destructive` | Creates a anti-spoofing policy for an account. |
| `policyManagement.createBlockedSendersPolicies` | `mimecast.api.policyManagement.createBlockedSendersPolicies` | `destructive` | Creates a blocked senders policy for an account. |
| `policyManagement.createDeliveryRouteDefinitions` | `mimecast.api.policyManagement.createDeliveryRouteDefinitions` | `destructive` | The Api endpoint can be used to create a delivery route definition. |
| `policyManagement.createDeliveryRoutePolicies` | `mimecast.api.policyManagement.createDeliveryRoutePolicies` | `destructive` | The Api endpoint can be used to create a Delivery Route policy. |
| `policyManagement.createDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.createDnsAuthenticationOutboundDefinitions` | `destructive` | The Api endpoint can be used to create a DNS Authentication - Outbound definition, DKIM keys and the DNS entry. |
| `policyManagement.createDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.createDnsAuthenticationOutboundPolicies` | `destructive` | The Api endpoint can be used to create DNS Authentication - Outbound policy. |
| `policyManagement.createGreylistingPolicies` | `mimecast.api.policyManagement.createGreylistingPolicies` | `destructive` | Creates a greylisting policy. |
| `policyManagement.deleteAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.deleteAntiSpoofingBypassPolicies` | `destructive` | Deletes a anti-spoofing bypass policy. |
| `policyManagement.deleteAntiSpoofingPolicies` | `mimecast.api.policyManagement.deleteAntiSpoofingPolicies` | `destructive` | Deletes a anti-spoofing policy. |
| `policyManagement.deleteBlockedSendersPolicies` | `mimecast.api.policyManagement.deleteBlockedSendersPolicies` | `destructive` | Deletes a blocked senders policy. |
| `policyManagement.deleteDeliveryRouteDefinitions` | `mimecast.api.policyManagement.deleteDeliveryRouteDefinitions` | `destructive` | The Api endpoint can be used to delete a delivery route definition with definition id specified in the uri. |
| `policyManagement.deleteDeliveryRoutePolicies` | `mimecast.api.policyManagement.deleteDeliveryRoutePolicies` | `destructive` | The Api endpoint can be used to delete the delivery route with policy id specified in the uri. |
| `policyManagement.deleteDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.deleteDnsAuthenticationOutboundDefinitions` | `destructive` | The Api endpoint can be used to delete a DNS Authentication - Outbound definition with definition id specified in the endpoint. |
| `policyManagement.deleteDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.deleteDnsAuthenticationOutboundPolicies` | `destructive` | The Api endpoint can be used to delete DNS Authentication - Outbound policies with policy id specified in the endpoint. |
| `policyManagement.deleteGreylistingPolicies` | `mimecast.api.policyManagement.deleteGreylistingPolicies` | `destructive` | Deletes a greylisting policy. |
| `policyManagement.getAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.getAntiSpoofingBypassPolicies` | `read` | Gets a anti-spoofing bypass policy for an account. |
| `policyManagement.getAntiSpoofingPolicies` | `mimecast.api.policyManagement.getAntiSpoofingPolicies` | `read` | Gets an anti-spoofing policy for an account. |
| `policyManagement.getBlockedSendersPolicies` | `mimecast.api.policyManagement.getBlockedSendersPolicies` | `read` | Gets an blocked senders policy for an account. |
| `policyManagement.getDeliveryRouteDefinitions` | `mimecast.api.policyManagement.getDeliveryRouteDefinitions` | `read` | The Api endpoint can be used to get a delivery route definition with definition id specified in the uri. |
| `policyManagement.getDeliveryRoutePolicies` | `mimecast.api.policyManagement.getDeliveryRoutePolicies` | `read` | The Api endpoint can be used to get a delivery route policy with policy id specified in the uri. |
| `policyManagement.getDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.getDnsAuthenticationOutboundDefinitions` | `read` | The Api endpoint can be used to get DNS Authentication - Outbound definition with definition id specified in the endpoint. |
| `policyManagement.getDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.getDnsAuthenticationOutboundPolicies` | `read` | The Api endpoint can be used to get DNS Authentication - Outbound policies with policy id specified in the endpoint. |
| `policyManagement.getGreylistingPolicies` | `mimecast.api.policyManagement.getGreylistingPolicies` | `read` | Get greylisting policy by an id. |
| `policyManagement.listAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.listAntiSpoofingBypassPolicies` | `read` | Gets all anti-spoofing bypass policies for an account. |
| `policyManagement.listAntiSpoofingPolicies` | `mimecast.api.policyManagement.listAntiSpoofingPolicies` | `read` | Gets all anti-spoofing policies for an account. |
| `policyManagement.listBlockedSendersPolicies` | `mimecast.api.policyManagement.listBlockedSendersPolicies` | `read` | Gets all blocked senders policies for an account. |
| `policyManagement.listDeliveryRouteDefinitions` | `mimecast.api.policyManagement.listDeliveryRouteDefinitions` | `read` | The Api endpoint can be used to get all existing delivery route definitions. |
| `policyManagement.listDeliveryRoutePolicies` | `mimecast.api.policyManagement.listDeliveryRoutePolicies` | `read` | The Api endpoint can be used to get all existing delivery route policies. |
| `policyManagement.listDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.listDnsAuthenticationOutboundDefinitions` | `read` | The Api endpoint can be used to get all DNS Authentication - Outbound definitions. |
| `policyManagement.listDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.listDnsAuthenticationOutboundPolicies` | `read` | The Api endpoint can be used to get all DNS Authentication - Outbound policies within the customer’s account. |
| `policyManagement.listGreylistingPolicies` | `mimecast.api.policyManagement.listGreylistingPolicies` | `read` | Gets all greylisting policies for an account. |
| `policyManagement.updateAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.updateAntiSpoofingBypassPolicies` | `destructive` | Updates a anti-spoofing policy for an account. |
| `policyManagement.updateAntiSpoofingPolicies` | `mimecast.api.policyManagement.updateAntiSpoofingPolicies` | `destructive` | Updates a anti-spoofing policy for an account. |
| `policyManagement.updateBlockedSendersPolicies` | `mimecast.api.policyManagement.updateBlockedSendersPolicies` | `destructive` | Updates a blocked senders policy for an account. |
| `policyManagement.updateDeliveryRouteDefinitions` | `mimecast.api.policyManagement.updateDeliveryRouteDefinitions` | `destructive` | The Api endpoint can be used to update a delivery route definition with definition id specified in the uri. |
| `policyManagement.updateDeliveryRoutePolicies` | `mimecast.api.policyManagement.updateDeliveryRoutePolicies` | `destructive` | The Api endpoint can be used to update the delivery route with policy id specified in the uri. |
| `policyManagement.updateDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.updateDnsAuthenticationOutboundDefinitions` | `destructive` | The Api endpoint can be used to update a DNS Authentication - Outbound definition with definition id specified in the endpoint. |
| `policyManagement.updateDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.updateDnsAuthenticationOutboundPolicies` | `destructive` | The Api endpoint can be used to update DNS Authentication - Outbound policies with policy id specified in the endpoint. |
| `policyManagement.updateGreylistingPolicies` | `mimecast.api.policyManagement.updateGreylistingPolicies` | `destructive` | Updates a greylisting policy. |
| `policyManagement.verifyDeliveryRoute` | `mimecast.api.policyManagement.verifyDeliveryRoute` | `read` | The Api endpoint can be used to verify that the delivery route policy is valid and that Mimecast can sucessfully communicate with the provided IP address or Hostname. |
| `policyManagement.verifyOutboundDnsAuthentication` | `mimecast.api.policyManagement.verifyOutboundDnsAuthentication` | `destructive` | Verify the outbound DKIM definition and, on success, enable it for signing outgoing mail. |
| `queue.get` | `mimecast.api.queue.get` | `read` | Get all module-level information on Awareness Training Mime \| OS Training Modules created, both pending and launched. |
| `remediation.findIncidents` | `mimecast.api.remediation.findIncidents` | `read` | Search for existing remediation incidents. |
| `remediation.getIncident` | `mimecast.api.remediation.getIncident` | `read` | Get information about an existing incident. |
| `role.listRoles` | `mimecast.api.role.listRoles` | `read` | Retrieves a list of roles for the account. |
| `security.bulkRemediation` | `mimecast.api.security.bulkRemediation` | `destructive` | Is to perform bulk remediation action on security threat events. |
| `security.getBulkRemediationStatusByBatchId` | `mimecast.api.security.getBulkRemediationStatusByBatchId` | `read` | Get the bulk remediation status based on the security events by batch ID For additional information, see the Threat Remediation - Cloud Integrated Tutorial. |
| `security.getRemediationStatus` | `mimecast.api.security.getRemediationStatus` | `read` | Get remediation status based on the security event ID. |
| `security.remediateEvent` | `mimecast.api.security.remediateEvent` | `destructive` | Is to perform a remediate/release action on a security event based on event processing id. |
| `siem.getBatchEventsCg` | `mimecast.api.siem.getBatchEventsCg` | `read` | Get MTA logs in a batched fashion. |
| `siem.getBatchEventsCi` | `mimecast.api.siem.getBatchEventsCi` | `read` | Get Cloud Integrated email event logs in a batched fashion. |
| `siem.getEventsCg` | `mimecast.api.siem.getEventsCg` | `read` | Retrieve Cloud Gateway security events for SIEM ingestion. |
| `siem.getEventsCi` | `mimecast.api.siem.getEventsCi` | `read` | Get Cloud Integrated email event logs. |
| `threatReporting.createSubscriptions` | `mimecast.api.threatReporting.createSubscriptions` | `destructive` | Create a notification subscriptions for a resource of type "threat-analysis". |
| `threatReporting.deleteSubscriptions` | `mimecast.api.threatReporting.deleteSubscriptions` | `destructive` | Delete notification subscriptions based on the subscription id. |
| `threatReporting.listReportedEmails` | `mimecast.api.threatReporting.listReportedEmails` | `read` | Retrieves a list of reported emails within a specified time range, sorted in descending order by the last reported date (lastReportedDate). |
| `threatReporting.listSubscriptions` | `mimecast.api.threatReporting.listSubscriptions` | `read` | Retrieves a list of notification subscriptions for this account. |
| `threatReporting.listThreatReports` | `mimecast.api.threatReporting.listThreatReports` | `read` | Retrieves a list of threat reports for an email classified by MEIR within a specified time range, sorted in descending order by the reported date (reportedDate). |
| `threatReporting.renewSubscriptions` | `mimecast.api.threatReporting.renewSubscriptions` | `destructive` | Renew notification subscriptions based on the subscription id. |
| `threatReporting.retrieveReportedEmail` | `mimecast.api.threatReporting.retrieveReportedEmail` | `read` | Retrieves reported email with latest analysis and list of reporters based on reported message aggregate id. |
| `threatReporting.retrieveThreatAnalysis` | `mimecast.api.threatReporting.retrieveThreatAnalysis` | `read` | Retrieves a specific threat analysis based on its id (threat-analysis-id). |
| `threats.getAttachmentScanStats` | `mimecast.api.threats.getAttachmentScanStats` | `read` | Retrieve number of malicious sandboxing detections. |
| `threats.getDetails` | `mimecast.api.threats.getDetails` | `read` | Developer API to fetch threat details. |
| `threats.getGatewayDetectionStats` | `mimecast.api.threats.getGatewayDetectionStats` | `read` | Retrieve number of malware and spam detections at the gateway. |
| `threats.getImpersonationStats` | `mimecast.api.threats.getImpersonationStats` | `read` | Retrieve number of impersonation detections triggered by at least one impersonation detect policy. |
| `threats.getPhishingStats` | `mimecast.api.threats.getPhishingStats` | `read` | Retrieve number of phishing detections, which are threats intended to deceive victims into disclosing sensitive information like credentials or payment details. |
| `threats.getStatsByRecipient` | `mimecast.api.threats.getStatsByRecipient` | `read` | Retrieve the number of detections by threat category for each recipient email address. |
| `threats.getStatsBySender` | `mimecast.api.threats.getStatsBySender` | `read` | Retrieve the number of detections by threat category for each sender email address. |
| `threats.getSuspiciousStats` | `mimecast.api.threats.getSuspiciousStats` | `read` | Retrieve number of suspicious detections, which are potentially malicious messages, files or URLs. |
| `threats.getUnwantedStats` | `mimecast.api.threats.getUnwantedStats` | `read` | Retrieve number of unwanted detections, which are managed by custom URL blocklists. |
| `threats.getUrlClickStats` | `mimecast.api.threats.getUrlClickStats` | `read` | Retrieve number of malicious url click detections. |
| `threats.listEvents` | `mimecast.api.threats.listEvents` | `read` | Retrieve rejected, blocked and held events with detail on threat type, category, sender, origin of the threat, subject line and number of recipients targeted. |
| `ttp.createManagedUrl` | `mimecast.api.ttp.createManagedUrl` | `destructive` | Add new managed URL entries for URL Protection. |
| `ttp.createRemediation` | `mimecast.api.ttp.createRemediation` | `destructive` | Create a remediation incident, by file hash or a url of by one or more messageId. |
| `ttp.decodeUrl` | `mimecast.api.ttp.decodeUrl` | `read` | Recover the original destination of a rewritten URL. |
| `ttp.deleteManagedUrl` | `mimecast.api.ttp.deleteManagedUrl` | `destructive` | Allows for the removal of an existing Managed URL entry. |
| `ttp.getAttachmentLogs` | `mimecast.api.ttp.getAttachmentLogs` | `read` | Search Attachment Protect logs for matching events. |
| `ttp.getFeed` | `mimecast.api.ttp.getFeed` | `read` | This feed can be used to return identified malware threats at a customer or regional grid level. |
| `ttp.getImpersonationLogs` | `mimecast.api.ttp.getImpersonationLogs` | `read` | Get messages containing information flagged by an Impersonation Protection configuration. |
| `ttp.getUrlLogs` | `mimecast.api.ttp.getUrlLogs` | `read` | Look up URL Protection events for the selected time range. |
| `ttp.listManagedUrls` | `mimecast.api.ttp.listManagedUrls` | `read` | Return all entries currently in an accounts Managed URL list. |
| `ttp.searchHash` | `mimecast.api.ttp.searchHash` | `read` | Identify if an account has seen a specific file hash within messages over the last year. |
| `user.addDelegateUser` | `mimecast.api.user.addDelegateUser` | `destructive` | Provides the ability to create a new delegate permission for a user based on their primary address. |
| `user.addToPurgeList` | `mimecast.api.user.addToPurgeList` | `destructive` | Add internal or external users to the Purge List. |
| `user.createUsers` | `mimecast.api.user.createUsers` | `destructive` | Allows the creation of a new user within the account. |
| `user.findDelegateUsers` | `mimecast.api.user.findDelegateUsers` | `read` | Provides the ability to return delegate permissions for a user based on their primary address. |
| `user.getAliases` | `mimecast.api.user.getAliases` | `read` | The get aliases endpoint can be used to retrieve aliases associated with a primary email address. |
| `user.getAttributes` | `mimecast.api.user.getAttributes` | `read` | Retrieve attributes that are registered on the tenant, for a given user. |
| `user.getImportStatus` | `mimecast.api.user.getImportStatus` | `read` | Check the status of up to ten user import requests. |
| `user.getInternalUsers` | `mimecast.api.user.getInternalUsers` | `read` | Retrieve all internal users for a given domain. |
| `user.getMostUsedContacts` | `mimecast.api.user.getMostUsedContacts` | `read` | Returns the most used contacts synced from Azure Active Directory. |
| `user.getTrainingDetails` | `mimecast.api.user.getTrainingDetails` | `read` | Get user enrollment and completion information on Awareness Training Mime \| OS Training Modules. |
| `user.getUsers` | `mimecast.api.user.getUsers` | `read` | List internal users in the account. |
| `user.importUsers` | `mimecast.api.user.importUsers` | `destructive` | Import users from CSV or Excel. Setting clearGroup removes existing members before importing. |
| `user.removeAlias` | `mimecast.api.user.removeAlias` | `destructive` | The remove alias endpoint can be used to remove a alias that has been associated with a primary email address. |
| `user.removeDelegateUser` | `mimecast.api.user.removeDelegateUser` | `destructive` | Provides the ability to remove delegate permissions for a user based on their primary address. |
| `user.removeFromPurgeList` | `mimecast.api.user.removeFromPurgeList` | `destructive` | Remove internal or external users from the Purge List in case you added them by accident. |
| `user.update` | `mimecast.api.user.update` | `destructive` | The update user endpoint can be used to update users within an Internal Directory. |
| `user.updateAlias` | `mimecast.api.user.updateAlias` | `destructive` | Modify secondary email addresses for users. |
| `user.updateAttributes` | `mimecast.api.user.updateAttributes` | `destructive` | Update a non-directory synced user's attributes. |

## Auth

Client secret from your Mimecast API 2.0 application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mimecast

## License

Apache-2.0
