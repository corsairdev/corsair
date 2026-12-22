# @corsair-dev/mimecast

Manage Mimecast held mail, senders, URL protection, remediation, directory groups, users and policies. Search archived messages and read message parts.

## Install

```bash
pnpm add @corsair-dev/mimecast
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mimecast.api.account.get` | `read` | Get account in Mimecast |
| `account.getDashboardNotifications` | `mimecast.api.account.getDashboardNotifications` | `read` | Get dashboard notifications in Mimecast |
| `account.getEmergencyContact` | `mimecast.api.account.getEmergencyContact` | `read` | Get emergency contact in Mimecast |
| `account.updateEmergencyContact` | `mimecast.api.account.updateEmergencyContact` | `destructive` | Patch emergency contact in Mimecast |
| `archive.getArchivedMessageSearchLogs` | `mimecast.api.archive.getArchivedMessageSearchLogs` | `read` | Get archive search logs in Mimecast |
| `archive.getFile` | `mimecast.api.archive.getFile` | `read` | Get file in Mimecast |
| `archive.getMessageDetail` | `mimecast.api.archive.getMessageDetail` | `read` | Get message detail in Mimecast |
| `archive.getMessageList` | `mimecast.api.archive.getMessageList` | `read` | Get message list in Mimecast |
| `archive.getMessagePart` | `mimecast.api.archive.getMessagePart` | `read` | Get message part in Mimecast |
| `archive.getSearchLogs` | `mimecast.api.archive.getSearchLogs` | `read` | Get search logs in Mimecast |
| `archive.getViewLogs` | `mimecast.api.archive.getViewLogs` | `read` | Get view logs in Mimecast |
| `archive.search` | `mimecast.api.archive.search` | `read` | Search in Mimecast |
| `attribute.findAttributeTypes` | `mimecast.api.attribute.findAttributeTypes` | `read` | Find attribute types in Mimecast |
| `audit.getCategories` | `mimecast.api.audit.getCategories` | `read` | Get categories in Mimecast |
| `audit.getEvents` | `mimecast.api.audit.getEvents` | `read` | Get audit events in Mimecast |
| `authz.createPrincipals` | `mimecast.api.authz.createPrincipals` | `destructive` | Fetch roles for principals |
| `authz.createRoles` | `mimecast.api.authz.createRoles` | `destructive` | Create role |
| `authz.createRolesCopy` | `mimecast.api.authz.createRolesCopy` | `destructive` | Copy role |
| `authz.createRolesPrincipals` | `mimecast.api.authz.createRolesPrincipals` | `destructive` | Add principals to role |
| `authz.deleteRoles` | `mimecast.api.authz.deleteRoles` | `destructive` | Delete role |
| `authz.deleteRolesPrincipals` | `mimecast.api.authz.deleteRolesPrincipals` | `destructive` | Remove principals from role |
| `authz.getPrincipals` | `mimecast.api.authz.getPrincipals` | `read` | List administrators |
| `authz.getPrincipalsExport` | `mimecast.api.authz.getPrincipalsExport` | `read` | Export administrators |
| `authz.getRole` | `mimecast.api.authz.getRole` | `read` | Get role details |
| `authz.getRolesExport` | `mimecast.api.authz.getRolesExport` | `read` | Export roles |
| `authz.getRolesPrincipalsExport` | `mimecast.api.authz.getRolesPrincipalsExport` | `read` | Export principals in role |
| `authz.getRolesTemplate` | `mimecast.api.authz.getRolesTemplate` | `read` | Get role template |
| `authz.listRoles` | `mimecast.api.authz.listRoles` | `read` | List roles |
| `authz.listRolesPrincipals` | `mimecast.api.authz.listRolesPrincipals` | `read` | List principals in role |
| `authz.updateRoles` | `mimecast.api.authz.updateRoles` | `destructive` | Update role |
| `awarenessTraining.getCampaignUserData` | `mimecast.api.awarenessTraining.getCampaignUserData` | `read` | Phishing campaign get user data in Mimecast |
| `awarenessTraining.getCompanyWatchlistDetails` | `mimecast.api.awarenessTraining.getCompanyWatchlistDetails` | `read` | Company get watchlist details in Mimecast |
| `awarenessTraining.getCompanyWatchlistSummary` | `mimecast.api.awarenessTraining.getCompanyWatchlistSummary` | `read` | Company get watchlist summary in Mimecast |
| `byoThreatIntelligence.createBatch` | `mimecast.api.byoThreatIntelligence.createBatch` | `destructive` | Create batch in Mimecast |
| `byoThreatIntelligence.deleteBatch` | `mimecast.api.byoThreatIntelligence.deleteBatch` | `destructive` | Delete batch in Mimecast |
| `byoThreatIntelligence.getBatches` | `mimecast.api.byoThreatIntelligence.getBatches` | `read` | Get batches in Mimecast |
| `byoThreatIntelligence.getQuota` | `mimecast.api.byoThreatIntelligence.getQuota` | `read` | Get quota in Mimecast |
| `campaign.get` | `mimecast.api.campaign.get` | `read` | Get campaign in Mimecast |
| `company.getPerformanceDetails` | `mimecast.api.company.getPerformanceDetails` | `read` | Get performance details in Mimecast |
| `company.getPerformanceSummary` | `mimecast.api.company.getPerformanceSummary` | `read` | Get performance summary in Mimecast |
| `company.getSafeScoreDetails` | `mimecast.api.company.getSafeScoreDetails` | `read` | Get safe score details in Mimecast |
| `company.getSafeScoreSummary` | `mimecast.api.company.getSafeScoreSummary` | `read` | Get safe score summary in Mimecast |
| `connector.createConnectors` | `mimecast.api.connector.createConnectors` | `destructive` | Post connectors in Mimecast |
| `connector.deleteConnectors` | `mimecast.api.connector.deleteConnectors` | `destructive` | Delete connectors by id in Mimecast |
| `connector.getConnector` | `mimecast.api.connector.getConnector` | `read` | Get connectors by id in Mimecast |
| `connector.listConnectors` | `mimecast.api.connector.listConnectors` | `read` | Get connectors in Mimecast |
| `connector.updateConnectors` | `mimecast.api.connector.updateConnectors` | `destructive` | Patch connectors by id in Mimecast |
| `dataretention.addMessagesToSmartTag` | `mimecast.api.dataretention.addMessagesToSmartTag` | `write` | Add messages to a smart tag |
| `dataretention.getSmartTags` | `mimecast.api.dataretention.getSmartTags` | `read` | Get all smart tags for account |
| `dataretention.searchMessagesInSmartTag` | `mimecast.api.dataretention.searchMessagesInSmartTag` | `read` | Search for messages in a smart tag |
| `dataretention.updateMessageVisibility` | `mimecast.api.dataretention.updateMessageVisibility` | `destructive` | Set message visibility |
| `dataretention.updateRetentionAdjustment` | `mimecast.api.dataretention.updateRetentionAdjustment` | `destructive` | Update retention adjustment for messages |
| `directory.addGroupMembers` | `mimecast.api.directory.addGroupMembers` | `destructive` | Add members to a group |
| `directory.createGroups` | `mimecast.api.directory.createGroups` | `destructive` | Create a new group |
| `directory.deleteGroupMembers` | `mimecast.api.directory.deleteGroupMembers` | `destructive` | Remove members from a group |
| `directory.deleteGroups` | `mimecast.api.directory.deleteGroups` | `destructive` | Delete a group |
| `directory.findGroups` | `mimecast.api.directory.findGroups` | `read` | Find groups in Mimecast |
| `directory.getAttributeTypes` | `mimecast.api.directory.getAttributeTypes` | `read` | Get attribute types in Mimecast |
| `directory.getGroup` | `mimecast.api.directory.getGroup` | `read` | Get group details |
| `directory.getGroupsChildren` | `mimecast.api.directory.getGroupsChildren` | `read` | Get group structure |
| `directory.listGroupMembers` | `mimecast.api.directory.listGroupMembers` | `read` | Get group members |
| `directory.listGroups` | `mimecast.api.directory.listGroups` | `read` | Search groups |
| `directory.updateGroups` | `mimecast.api.directory.updateGroups` | `destructive` | Update a group |
| `dlp.getLogs` | `mimecast.api.dlp.getLogs` | `read` | Get logs in Mimecast |
| `dmarcCompliance.getDmarcPolicyChanges` | `mimecast.api.dmarcCompliance.getDmarcPolicyChanges` | `read` | Get DMARC policy changes from data platform |
| `dmarcCompliance.getDnsSuggestions` | `mimecast.api.dmarcCompliance.getDnsSuggestions` | `read` | Get DNS configuration suggestions for all domains |
| `dmarcCompliance.getDomainsForEnforcement` | `mimecast.api.dmarcCompliance.getDomainsForEnforcement` | `read` | Get domains eligible for DMARC policy enforcement |
| `dmarcCompliance.getStatistics` | `mimecast.api.dmarcCompliance.getStatistics` | `read` | Get DMARC compliance statistics |
| `dmarcDelegatedDomains.createDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.createDmarcDefinition` | `destructive` | Create a DMARC definition |
| `dmarcDelegatedDomains.createDomain` | `mimecast.api.dmarcDelegatedDomains.createDomain` | `destructive` | Create a delegated domain entry |
| `dmarcDelegatedDomains.deleteDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.deleteDmarcDefinition` | `destructive` | Delete DMARC definition |
| `dmarcDelegatedDomains.deleteDomain` | `mimecast.api.dmarcDelegatedDomains.deleteDomain` | `destructive` | Delete delegated domains |
| `dmarcDelegatedDomains.deleteSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.deleteSpfDefinition` | `destructive` | Delete SPF definition |
| `dmarcDelegatedDomains.getDmarcDefinition` | `mimecast.api.dmarcDelegatedDomains.getDmarcDefinition` | `read` | Get DMARC definition |
| `dmarcDelegatedDomains.getDomains` | `mimecast.api.dmarcDelegatedDomains.getDomains` | `read` | Get delegated domains |
| `dmarcDelegatedDomains.getSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.getSpfDefinition` | `read` | Get SPF definition |
| `dmarcDelegatedDomains.getSpfDefinitionDetails` | `mimecast.api.dmarcDelegatedDomains.getSpfDefinitionDetails` | `read` | Get SPF definition details |
| `dmarcDelegatedDomains.getStatistics` | `mimecast.api.dmarcDelegatedDomains.getStatistics` | `read` | Get delegated domains statistics |
| `dmarcDelegatedDomains.updateSpfDefinition` | `mimecast.api.dmarcDelegatedDomains.updateSpfDefinition` | `destructive` | Update the SPF definition |
| `dmarcDetectedDomains.listAutoDetectedDomains` | `mimecast.api.dmarcDetectedDomains.listAutoDetectedDomains` | `read` | Get detected domains |
| `dmarcDetectedDomains.updateAutoDetectedDomains` | `mimecast.api.dmarcDetectedDomains.updateAutoDetectedDomains` | `write` | Batch update detected domains status |
| `dmarcDns.getBimiCheck` | `mimecast.api.dmarcDns.getBimiCheck` | `read` | Get BIMI record check |
| `dmarcDns.getDkimCheck` | `mimecast.api.dmarcDns.getDkimCheck` | `read` | Get DKIM record check |
| `dmarcDns.getDmarcCheck` | `mimecast.api.dmarcDns.getDmarcCheck` | `read` | Get DMARC record check |
| `dmarcDns.getSpfCheck` | `mimecast.api.dmarcDns.getSpfCheck` | `read` | Get SPF record check |
| `dmarcDomainGroups.addToDomainGroups` | `mimecast.api.dmarcDomainGroups.addToDomainGroups` | `write` | Add domains to domain group |
| `dmarcDomainGroups.createDomainGroups` | `mimecast.api.dmarcDomainGroups.createDomainGroups` | `write` | Create a domain group |
| `dmarcDomainGroups.deleteDomainGroups` | `mimecast.api.dmarcDomainGroups.deleteDomainGroups` | `destructive` | Delete domain groups |
| `dmarcDomainGroups.getDomainGroup` | `mimecast.api.dmarcDomainGroups.getDomainGroup` | `read` | Get a domain group |
| `dmarcDomainGroups.listDomainGroups` | `mimecast.api.dmarcDomainGroups.listDomainGroups` | `read` | Get domain groups |
| `dmarcDomainGroups.removeFromDomainGroups` | `mimecast.api.dmarcDomainGroups.removeFromDomainGroups` | `destructive` | Remove domains from domain group |
| `dmarcDomainGroups.updateDomainGroups` | `mimecast.api.dmarcDomainGroups.updateDomainGroups` | `destructive` | Update a domain group |
| `dmarcDomains.createDomains` | `mimecast.api.dmarcDomains.createDomains` | `destructive` | Create a managed domain entry |
| `dmarcDomains.deleteDomain` | `mimecast.api.dmarcDomains.deleteDomain` | `destructive` | Delete domains |
| `dmarcDomains.getDomain` | `mimecast.api.dmarcDomains.getDomain` | `read` | Get a managed domain |
| `dmarcDomains.getDomains` | `mimecast.api.dmarcDomains.getDomains` | `read` | Get managed domains |
| `dmarcDomains.getDomainStatistics` | `mimecast.api.dmarcDomains.getDomainStatistics` | `read` | Get managed domain statistics |
| `dmarcDomains.getDomainsVendorConfig` | `mimecast.api.dmarcDomains.getDomainsVendorConfig` | `read` | Get domain vendor configurations |
| `dmarcEvents.getEvents` | `mimecast.api.dmarcEvents.getEvents` | `read` | Get events |
| `dmarcIssues.deleteIssues` | `mimecast.api.dmarcIssues.deleteIssues` | `destructive` | Delete issues |
| `dmarcIssues.getIssues` | `mimecast.api.dmarcIssues.getIssues` | `read` | Get issues |
| `dmarcNotifications.createNotifications` | `mimecast.api.dmarcNotifications.createNotifications` | `destructive` | Create notification |
| `dmarcNotifications.deleteNotifications` | `mimecast.api.dmarcNotifications.deleteNotifications` | `destructive` | Delete a notification |
| `dmarcNotifications.getNotifications` | `mimecast.api.dmarcNotifications.getNotifications` | `read` | Get a notification |
| `dmarcNotifications.listNotifications` | `mimecast.api.dmarcNotifications.listNotifications` | `read` | List notifications |
| `dmarcNotifications.updateNotifications` | `mimecast.api.dmarcNotifications.updateNotifications` | `destructive` | Update a notification |
| `dmarcPresets.createDmarcPolicyPreset` | `mimecast.api.dmarcPresets.createDmarcPolicyPreset` | `write` | Create a new DMARC policy preset |
| `dmarcPresets.delete` | `mimecast.api.dmarcPresets.delete` | `destructive` | Delete a DMARC policy preset by ID |
| `dmarcPresets.getDmarcPolicyPreset` | `mimecast.api.dmarcPresets.getDmarcPolicyPreset` | `read` | Get DMARC policy presets |
| `dmarcPresets.updateDmarcPolicyPreset` | `mimecast.api.dmarcPresets.updateDmarcPolicyPreset` | `destructive` | Update a DMARC policy preset by ID |
| `dmarcReportMetadata.getReportMetadata` | `mimecast.api.dmarcReportMetadata.getReportMetadata` | `read` | Get report metadata |
| `dmarcReports.downloadForensicReport` | `mimecast.api.dmarcReports.downloadForensicReport` | `read` | Download Forensic Report |
| `dmarcReports.getResult` | `mimecast.api.dmarcReports.getResult` | `read` | Get paginated report results |
| `dmarcReports.queryReports` | `mimecast.api.dmarcReports.queryReports` | `read` | Query report data |
| `dmarcSources.createVendors` | `mimecast.api.dmarcSources.createVendors` | `write` | Associate a vendor with a customer |
| `dmarcSources.deleteVendor` | `mimecast.api.dmarcSources.deleteVendor` | `destructive` | Delete vendor association |
| `dmarcSources.getComplianceActions` | `mimecast.api.dmarcSources.getComplianceActions` | `read` | Get compliance actions |
| `dmarcSources.getComplianceStatistics` | `mimecast.api.dmarcSources.getComplianceStatistics` | `read` | Get source compliance statistics |
| `dmarcSources.getSources` | `mimecast.api.dmarcSources.getSources` | `read` | Get sources |
| `dmarcSources.getVendor` | `mimecast.api.dmarcSources.getVendor` | `read` | Get a single vendor |
| `dmarcSources.getVendors` | `mimecast.api.dmarcSources.getVendors` | `read` | Get vendors |
| `dmarcTasks.createTask` | `mimecast.api.dmarcTasks.createTask` | `write` | Create a new task |
| `dmarcTasks.deleteTasks` | `mimecast.api.dmarcTasks.deleteTasks` | `destructive` | Delete or archive tasks |
| `dmarcTasks.getAllTasks` | `mimecast.api.dmarcTasks.getAllTasks` | `read` | Get all tasks (paginated) |
| `dmarcTasks.getTask` | `mimecast.api.dmarcTasks.getTask` | `read` | Get a task by ID |
| `dmarcTasks.getTaskSummary` | `mimecast.api.dmarcTasks.getTaskSummary` | `read` | Get task summary by status |
| `dmarcTasks.updateTask` | `mimecast.api.dmarcTasks.updateTask` | `write` | Partially update a task |
| `dmarcUsers.createUser` | `mimecast.api.dmarcUsers.createUser` | `destructive` | Add a new user |
| `dmarcUsers.deleteUser` | `mimecast.api.dmarcUsers.deleteUser` | `destructive` | Delete a user |
| `dmarcUsers.getAllUserDetails` | `mimecast.api.dmarcUsers.getAllUserDetails` | `read` | Get all user details (paginated) |
| `dmarcUsers.getCurrentUser` | `mimecast.api.dmarcUsers.getCurrentUser` | `read` | Get current user |
| `dmarcUsers.getUserDetails` | `mimecast.api.dmarcUsers.getUserDetails` | `read` | Get user details |
| `dmarcUsers.updateUser` | `mimecast.api.dmarcUsers.updateUser` | `destructive` | Update a user |
| `domain.createPendingDomains` | `mimecast.api.domain.createPendingDomains` | `destructive` | Post pending domains in Mimecast |
| `domain.deletePendingDomains` | `mimecast.api.domain.deletePendingDomains` | `destructive` | Delete pending domains by id in Mimecast |
| `domain.getExternalDomains` | `mimecast.api.domain.getExternalDomains` | `read` | Get external domains by id in Mimecast |
| `domain.getInternalDomains` | `mimecast.api.domain.getInternalDomains` | `read` | Get internal domains by id in Mimecast |
| `domain.getInternalDomainsM365Lookup` | `mimecast.api.domain.getInternalDomainsM365Lookup` | `read` | Get internal domains m365lookup in Mimecast |
| `domain.getPendingDomains` | `mimecast.api.domain.getPendingDomains` | `read` | Get pending domains by id in Mimecast |
| `domain.getProvisionStatus` | `mimecast.api.domain.getProvisionStatus` | `read` | Get provision status in Mimecast |
| `domain.listExternalDomains` | `mimecast.api.domain.listExternalDomains` | `read` | Get external domains in Mimecast |
| `domain.listInternalDomains` | `mimecast.api.domain.listInternalDomains` | `read` | Get internal domains in Mimecast |
| `domain.listPendingDomains` | `mimecast.api.domain.listPendingDomains` | `read` | Get pending domains in Mimecast |
| `domain.updateInternalDomains` | `mimecast.api.domain.updateInternalDomains` | `destructive` | Patch internal domains by id in Mimecast |
| `domain.verify` | `mimecast.api.domain.verify` | `destructive` | Verify domain in Mimecast |
| `domain.verifyInternal` | `mimecast.api.domain.verifyInternal` | `destructive` | Post internal domains verify in Mimecast |
| `domain.verifyPending` | `mimecast.api.domain.verifyPending` | `destructive` | Post pending domains verify in Mimecast |
| `email.createManagedSendersInternalAddressesBulkDelete` | `mimecast.api.email.createManagedSendersInternalAddressesBulkDelete` | `destructive` | Post managed senders internal addresses bulk delete in Mimecast |
| `email.createManagedSendersRecipientsBulkDelete` | `mimecast.api.email.createManagedSendersRecipientsBulkDelete` | `destructive` | Post managed senders recipients bulk delete in Mimecast |
| `email.createManagedSendersSendersBulkDelete` | `mimecast.api.email.createManagedSendersSendersBulkDelete` | `destructive` | Post managed senders senders bulk delete in Mimecast |
| `email.createPolicy` | `mimecast.api.email.createPolicy` | `destructive` | Add a policy |
| `email.deleteOutboundIpAddresses` | `mimecast.api.email.deleteOutboundIpAddresses` | `destructive` | Delete outbound ip addresses in Mimecast |
| `email.deletePolicy` | `mimecast.api.email.deletePolicy` | `destructive` | Delete a policy |
| `email.getDefaultPolicy` | `mimecast.api.email.getDefaultPolicy` | `read` | Get default policy |
| `email.getGatewayDetails` | `mimecast.api.email.getGatewayDetails` | `read` | Get gateway details in Mimecast |
| `email.getOutboundIpAddresses` | `mimecast.api.email.getOutboundIpAddresses` | `read` | Get outbound ip addresses in Mimecast |
| `email.getPolicy` | `mimecast.api.email.getPolicy` | `read` | Find policy by ID |
| `email.getQueues` | `mimecast.api.email.getQueues` | `read` | Get email queues in Mimecast |
| `email.send` | `mimecast.api.email.send` | `destructive` | Send email in Mimecast |
| `email.updateDefaultPolicy` | `mimecast.api.email.updateDefaultPolicy` | `destructive` | Update default policy |
| `email.updateGatewayDetails` | `mimecast.api.email.updateGatewayDetails` | `destructive` | Patch gateway details in Mimecast |
| `email.updateOutboundIpAddresses` | `mimecast.api.email.updateOutboundIpAddresses` | `destructive` | Put outbound ip addresses in Mimecast |
| `email.updatePolicy` | `mimecast.api.email.updatePolicy` | `destructive` | Update a policy |
| `email.updateProtectionMode` | `mimecast.api.email.updateProtectionMode` | `destructive` | Patch protection mode in Mimecast |
| `file.upload` | `mimecast.api.file.upload` | `write` | Upload email attachment bytes |
| `gateway.downloadFile` | `mimecast.api.gateway.downloadFile` | `read` | Message get file in Mimecast |
| `gateway.findHeldMessages` | `mimecast.api.gateway.findHeldMessages` | `read` | Find held messages in Mimecast |
| `gateway.findProcessingMessages` | `mimecast.api.gateway.findProcessingMessages` | `read` | Find processing messages in Mimecast |
| `gateway.getHeldReleaseLogs` | `mimecast.api.gateway.getHeldReleaseLogs` | `read` | Get held release logs in Mimecast |
| `gateway.getHoldSummaryList` | `mimecast.api.gateway.getHoldSummaryList` | `read` | Get hold summary list in Mimecast |
| `gateway.getRejections` | `mimecast.api.gateway.getRejections` | `read` | Get rejections in Mimecast |
| `gateway.getStatistics` | `mimecast.api.gateway.getStatistics` | `read` | Get inbound and outbound mail statistics |
| `gateway.reject` | `mimecast.api.gateway.reject` | `destructive` | Hold reject in Mimecast |
| `gateway.release` | `mimecast.api.gateway.release` | `destructive` | Hold release in Mimecast |
| `humanRisk.getDepartments` | `mimecast.api.humanRisk.getDepartments` | `read` | List departments with aggregated risk data |
| `humanRisk.getIndividualsRiskProfiles` | `mimecast.api.humanRisk.getIndividualsRiskProfiles` | `read` | Get individual risk profiles with scores |
| `humanRisk.getLocations` | `mimecast.api.humanRisk.getLocations` | `read` | List locations with aggregated risk data |
| `humanRisk.getOrganizationAttacks` | `mimecast.api.humanRisk.getOrganizationAttacks` | `read` | Get organizational attack data |
| `humanRisk.getOrganizationBehaviors` | `mimecast.api.humanRisk.getOrganizationBehaviors` | `read` | Get organizational behavior data |
| `humanRisk.getOrganizationData` | `mimecast.api.humanRisk.getOrganizationData` | `read` | Get organization risk trends |
| `humanRisk.searchIndividuals` | `mimecast.api.humanRisk.searchIndividuals` | `read` | Search individuals with risk data |
| `identity.get` | `mimecast.api.identity.get` | `read` | Get whoami in Mimecast |
| `journaling.createServices` | `mimecast.api.journaling.createServices` | `destructive` | Post services in Mimecast |
| `journaling.deleteServices` | `mimecast.api.journaling.deleteServices` | `destructive` | Delete services by id in Mimecast |
| `journaling.getService` | `mimecast.api.journaling.getService` | `read` | Get services by id in Mimecast |
| `journaling.listServices` | `mimecast.api.journaling.listServices` | `read` | Get services in Mimecast |
| `journaling.updateServices` | `mimecast.api.journaling.updateServices` | `destructive` | Patch services by id in Mimecast |
| `managedsender.permitOrBlockSender` | `mimecast.api.managedsender.permitOrBlockSender` | `destructive` | Permit or block sender in Mimecast |
| `messageFinder.getMessageInfo` | `mimecast.api.messageFinder.getMessageInfo` | `read` | Get message info in Mimecast |
| `messageFinder.search` | `mimecast.api.messageFinder.search` | `read` | Search in Mimecast |
| `policy.createAddressAlterationDefinition` | `mimecast.api.policy.createAddressAlterationDefinition` | `destructive` | Address alteration create definition in Mimecast |
| `policy.createAddressAlterationPolicy` | `mimecast.api.policy.createAddressAlterationPolicy` | `destructive` | Address alteration create policy in Mimecast |
| `policy.createAddressAlterationSet` | `mimecast.api.policy.createAddressAlterationSet` | `destructive` | Address alteration create address alteration set in Mimecast |
| `policy.createUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.createUrlAllowlistPolicyWithTargets` | `destructive` | Webwhiteurl create policy with targets in Mimecast |
| `policy.deleteAddressAlterationDefinition` | `mimecast.api.policy.deleteAddressAlterationDefinition` | `destructive` | Address alteration delete definition in Mimecast |
| `policy.deleteAddressAlterationPolicy` | `mimecast.api.policy.deleteAddressAlterationPolicy` | `destructive` | Address alteration delete policy in Mimecast |
| `policy.deleteUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.deleteUrlAllowlistPolicyWithTargets` | `destructive` | Webwhiteurl delete policy with targets in Mimecast |
| `policy.getAddressAlterationDefinition` | `mimecast.api.policy.getAddressAlterationDefinition` | `read` | Address alteration get definition in Mimecast |
| `policy.getAddressAlterationPolicy` | `mimecast.api.policy.getAddressAlterationPolicy` | `read` | Address alteration get policy in Mimecast |
| `policy.getAddressAlterationSet` | `mimecast.api.policy.getAddressAlterationSet` | `read` | Address alteration get address alteration set in Mimecast |
| `policy.getUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.getUrlAllowlistPolicyWithTargets` | `read` | Webwhiteurl get policy with targets in Mimecast |
| `policy.updateAddressAlterationPolicy` | `mimecast.api.policy.updateAddressAlterationPolicy` | `destructive` | Address alteration update policy in Mimecast |
| `policy.updateUrlAllowlistPolicyWithTargets` | `mimecast.api.policy.updateUrlAllowlistPolicyWithTargets` | `destructive` | Webwhiteurl update policy with targets in Mimecast |
| `policyManagement.createAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.createAntiSpoofingBypassPolicies` | `destructive` | Post anti spoofing bypass policies in Mimecast |
| `policyManagement.createAntiSpoofingPolicies` | `mimecast.api.policyManagement.createAntiSpoofingPolicies` | `destructive` | Post anti spoofing policies in Mimecast |
| `policyManagement.createBlockedSendersPolicies` | `mimecast.api.policyManagement.createBlockedSendersPolicies` | `destructive` | Post blocked senders policies in Mimecast |
| `policyManagement.createDeliveryRouteDefinitions` | `mimecast.api.policyManagement.createDeliveryRouteDefinitions` | `destructive` | Post delivery route definitions in Mimecast |
| `policyManagement.createDeliveryRoutePolicies` | `mimecast.api.policyManagement.createDeliveryRoutePolicies` | `destructive` | Post delivery route policies in Mimecast |
| `policyManagement.createDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.createDnsAuthenticationOutboundDefinitions` | `destructive` | Post dns authentication outbound definitions in Mimecast |
| `policyManagement.createDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.createDnsAuthenticationOutboundPolicies` | `destructive` | Post dns authentication outbound policies in Mimecast |
| `policyManagement.createGreylistingPolicies` | `mimecast.api.policyManagement.createGreylistingPolicies` | `destructive` | Post greylisting policies in Mimecast |
| `policyManagement.deleteAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.deleteAntiSpoofingBypassPolicies` | `destructive` | Delete anti spoofing bypass policies by id in Mimecast |
| `policyManagement.deleteAntiSpoofingPolicies` | `mimecast.api.policyManagement.deleteAntiSpoofingPolicies` | `destructive` | Delete anti spoofing policies by id in Mimecast |
| `policyManagement.deleteBlockedSendersPolicies` | `mimecast.api.policyManagement.deleteBlockedSendersPolicies` | `destructive` | Delete blocked senders policies by id in Mimecast |
| `policyManagement.deleteDeliveryRouteDefinitions` | `mimecast.api.policyManagement.deleteDeliveryRouteDefinitions` | `destructive` | Delete delivery route definitions by id in Mimecast |
| `policyManagement.deleteDeliveryRoutePolicies` | `mimecast.api.policyManagement.deleteDeliveryRoutePolicies` | `destructive` | Delete delivery route policies by id in Mimecast |
| `policyManagement.deleteDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.deleteDnsAuthenticationOutboundDefinitions` | `destructive` | Delete dns authentication outbound definitions by id in Mimecast |
| `policyManagement.deleteDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.deleteDnsAuthenticationOutboundPolicies` | `destructive` | Delete dns authentication outbound policies by id in Mimecast |
| `policyManagement.deleteGreylistingPolicies` | `mimecast.api.policyManagement.deleteGreylistingPolicies` | `destructive` | Delete greylisting policies by id in Mimecast |
| `policyManagement.getAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.getAntiSpoofingBypassPolicies` | `read` | Get anti spoofing bypass policies by id in Mimecast |
| `policyManagement.getAntiSpoofingPolicies` | `mimecast.api.policyManagement.getAntiSpoofingPolicies` | `read` | Get anti spoofing policies by id in Mimecast |
| `policyManagement.getBlockedSendersPolicies` | `mimecast.api.policyManagement.getBlockedSendersPolicies` | `read` | Get blocked senders policies by id in Mimecast |
| `policyManagement.getDeliveryRouteDefinitions` | `mimecast.api.policyManagement.getDeliveryRouteDefinitions` | `read` | Get delivery route definitions by id in Mimecast |
| `policyManagement.getDeliveryRoutePolicies` | `mimecast.api.policyManagement.getDeliveryRoutePolicies` | `read` | Get delivery route policies by id in Mimecast |
| `policyManagement.getDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.getDnsAuthenticationOutboundDefinitions` | `read` | Get dns authentication outbound definitions by id in Mimecast |
| `policyManagement.getDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.getDnsAuthenticationOutboundPolicies` | `read` | Get dns authentication outbound policies by id in Mimecast |
| `policyManagement.getGreylistingPolicies` | `mimecast.api.policyManagement.getGreylistingPolicies` | `read` | Get greylisting policies by id in Mimecast |
| `policyManagement.listAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.listAntiSpoofingBypassPolicies` | `read` | Get anti spoofing bypass policies in Mimecast |
| `policyManagement.listAntiSpoofingPolicies` | `mimecast.api.policyManagement.listAntiSpoofingPolicies` | `read` | Get anti spoofing policies in Mimecast |
| `policyManagement.listBlockedSendersPolicies` | `mimecast.api.policyManagement.listBlockedSendersPolicies` | `read` | Get blocked senders policies in Mimecast |
| `policyManagement.listDeliveryRouteDefinitions` | `mimecast.api.policyManagement.listDeliveryRouteDefinitions` | `read` | Get delivery route definitions in Mimecast |
| `policyManagement.listDeliveryRoutePolicies` | `mimecast.api.policyManagement.listDeliveryRoutePolicies` | `read` | Get delivery route policies in Mimecast |
| `policyManagement.listDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.listDnsAuthenticationOutboundDefinitions` | `read` | Get dns authentication outbound definitions in Mimecast |
| `policyManagement.listDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.listDnsAuthenticationOutboundPolicies` | `read` | Get dns authentication outbound policies in Mimecast |
| `policyManagement.listGreylistingPolicies` | `mimecast.api.policyManagement.listGreylistingPolicies` | `read` | Get greylisting policies in Mimecast |
| `policyManagement.updateAntiSpoofingBypassPolicies` | `mimecast.api.policyManagement.updateAntiSpoofingBypassPolicies` | `destructive` | Patch anti spoofing bypass policies by id in Mimecast |
| `policyManagement.updateAntiSpoofingPolicies` | `mimecast.api.policyManagement.updateAntiSpoofingPolicies` | `destructive` | Patch anti spoofing policies by id in Mimecast |
| `policyManagement.updateBlockedSendersPolicies` | `mimecast.api.policyManagement.updateBlockedSendersPolicies` | `destructive` | Patch blocked senders policies by id in Mimecast |
| `policyManagement.updateDeliveryRouteDefinitions` | `mimecast.api.policyManagement.updateDeliveryRouteDefinitions` | `destructive` | Patch delivery route definitions by id in Mimecast |
| `policyManagement.updateDeliveryRoutePolicies` | `mimecast.api.policyManagement.updateDeliveryRoutePolicies` | `destructive` | Patch delivery route policies by id in Mimecast |
| `policyManagement.updateDnsAuthenticationOutboundDefinitions` | `mimecast.api.policyManagement.updateDnsAuthenticationOutboundDefinitions` | `destructive` | Patch dns authentication outbound definitions by id in Mimecast |
| `policyManagement.updateDnsAuthenticationOutboundPolicies` | `mimecast.api.policyManagement.updateDnsAuthenticationOutboundPolicies` | `destructive` | Patch dns authentication outbound policies by id in Mimecast |
| `policyManagement.updateGreylistingPolicies` | `mimecast.api.policyManagement.updateGreylistingPolicies` | `destructive` | Patch greylisting policies by id in Mimecast |
| `policyManagement.verifyDeliveryRoute` | `mimecast.api.policyManagement.verifyDeliveryRoute` | `read` | Post delivery route verify in Mimecast |
| `policyManagement.verifyOutboundDnsAuthentication` | `mimecast.api.policyManagement.verifyOutboundDnsAuthentication` | `read` | Post dns authentication outbound definitions verify in Mimecast |
| `queue.get` | `mimecast.api.queue.get` | `read` | Get queue in Mimecast |
| `remediation.findIncidents` | `mimecast.api.remediation.findIncidents` | `read` | Find incidents in Mimecast |
| `remediation.getIncident` | `mimecast.api.remediation.getIncident` | `read` | Get incident in Mimecast |
| `role.listRoles` | `mimecast.api.role.listRoles` | `read` | Get roles in Mimecast |
| `security.bulkRemediation` | `mimecast.api.security.bulkRemediation` | `destructive` | Remediate bulk security threat events |
| `security.getBulkRemediationStatusByBatchId` | `mimecast.api.security.getBulkRemediationStatusByBatchId` | `read` | Get the bulk remediation status by batch ID |
| `security.getRemediationStatus` | `mimecast.api.security.getRemediationStatus` | `read` | Get remediation status by event ID |
| `security.remediateEvent` | `mimecast.api.security.remediateEvent` | `destructive` | Remediate a security event by event ID |
| `siem.getBatchEventsCg` | `mimecast.api.siem.getBatchEventsCg` | `read` | Retrieve CG Events |
| `siem.getBatchEventsCi` | `mimecast.api.siem.getBatchEventsCi` | `read` | Retrieve CI Events |
| `siem.getEventsCg` | `mimecast.api.siem.getEventsCg` | `read` | Retrieve CG Events |
| `siem.getEventsCi` | `mimecast.api.siem.getEventsCi` | `read` | Retrieve CI Events |
| `threatReporting.createSubscriptions` | `mimecast.api.threatReporting.createSubscriptions` | `destructive` | Create Subscriptions. |
| `threatReporting.deleteSubscriptions` | `mimecast.api.threatReporting.deleteSubscriptions` | `destructive` | Delete Subscription. |
| `threatReporting.listReportedEmails` | `mimecast.api.threatReporting.listReportedEmails` | `read` | List Reported Emails. |
| `threatReporting.listSubscriptions` | `mimecast.api.threatReporting.listSubscriptions` | `read` | List Subscriptions. |
| `threatReporting.listThreatReports` | `mimecast.api.threatReporting.listThreatReports` | `read` | List Threat Reports. |
| `threatReporting.renewSubscriptions` | `mimecast.api.threatReporting.renewSubscriptions` | `destructive` | Renew Subscription. |
| `threatReporting.retrieveReportedEmail` | `mimecast.api.threatReporting.retrieveReportedEmail` | `read` | Retrieve reported email. |
| `threatReporting.retrieveThreatAnalysis` | `mimecast.api.threatReporting.retrieveThreatAnalysis` | `read` | Retrieve Threat Analysis by Id. |
| `threats.getAttachmentScanStats` | `mimecast.api.threats.getAttachmentScanStats` | `read` | Get Attachment Scan stats. |
| `threats.getDetails` | `mimecast.api.threats.getDetails` | `read` | Developer API to fetch threat details |
| `threats.getGatewayDetectionStats` | `mimecast.api.threats.getGatewayDetectionStats` | `read` | Get Gateway Detection stats by type. |
| `threats.getImpersonationStats` | `mimecast.api.threats.getImpersonationStats` | `read` | Get Impersonation stats. |
| `threats.getPhishingStats` | `mimecast.api.threats.getPhishingStats` | `read` | Get phishing stats. |
| `threats.getStatsByRecipient` | `mimecast.api.threats.getStatsByRecipient` | `read` | List Threat statistics by recipient. |
| `threats.getStatsBySender` | `mimecast.api.threats.getStatsBySender` | `read` | List Threat statistics by sender. |
| `threats.getSuspiciousStats` | `mimecast.api.threats.getSuspiciousStats` | `read` | Get suspicious stats. |
| `threats.getUnwantedStats` | `mimecast.api.threats.getUnwantedStats` | `read` | Get unwanted stats. |
| `threats.getUrlClickStats` | `mimecast.api.threats.getUrlClickStats` | `read` | Get URL Click stats. |
| `threats.listEvents` | `mimecast.api.threats.listEvents` | `read` | List Threat events. |
| `ttp.createManagedUrl` | `mimecast.api.ttp.createManagedUrl` | `destructive` | Url create managed url in Mimecast |
| `ttp.createRemediation` | `mimecast.api.ttp.createRemediation` | `destructive` | Remediation v2create in Mimecast |
| `ttp.decodeUrl` | `mimecast.api.ttp.decodeUrl` | `read` | Url decode url in Mimecast |
| `ttp.deleteManagedUrl` | `mimecast.api.ttp.deleteManagedUrl` | `destructive` | Url delete managed url in Mimecast |
| `ttp.getAttachmentLogs` | `mimecast.api.ttp.getAttachmentLogs` | `read` | Attachment get logs in Mimecast |
| `ttp.getFeed` | `mimecast.api.ttp.getFeed` | `read` | Threat intel get feed in Mimecast |
| `ttp.getImpersonationLogs` | `mimecast.api.ttp.getImpersonationLogs` | `read` | Impersonation get logs in Mimecast |
| `ttp.getUrlLogs` | `mimecast.api.ttp.getUrlLogs` | `read` | Url get logs in Mimecast |
| `ttp.listManagedUrls` | `mimecast.api.ttp.listManagedUrls` | `read` | Url get all managed urls in Mimecast |
| `ttp.searchHash` | `mimecast.api.ttp.searchHash` | `read` | Remediation search hash in Mimecast |
| `user.addDelegateUser` | `mimecast.api.user.addDelegateUser` | `destructive` | Add delegate user in Mimecast |
| `user.addToPurgeList` | `mimecast.api.user.addToPurgeList` | `destructive` | Add to purge list in Mimecast |
| `user.createUsers` | `mimecast.api.user.createUsers` | `destructive` | Post users in Mimecast |
| `user.findDelegateUsers` | `mimecast.api.user.findDelegateUsers` | `read` | Find delegate users in Mimecast |
| `user.getAliases` | `mimecast.api.user.getAliases` | `read` | Get aliases in Mimecast |
| `user.getAttributes` | `mimecast.api.user.getAttributes` | `read` | Get attributes in Mimecast |
| `user.getImportStatus` | `mimecast.api.user.getImportStatus` | `read` | Get import status in Mimecast |
| `user.getInternalUsers` | `mimecast.api.user.getInternalUsers` | `read` | Get internal users in Mimecast |
| `user.getMostUsedContacts` | `mimecast.api.user.getMostUsedContacts` | `read` | Get most used contacts in Mimecast |
| `user.getTrainingDetails` | `mimecast.api.user.getTrainingDetails` | `read` | Get training details in Mimecast |
| `user.getUsers` | `mimecast.api.user.getUsers` | `read` | Get users in Mimecast |
| `user.importUsers` | `mimecast.api.user.importUsers` | `destructive` | Import users in Mimecast |
| `user.removeAlias` | `mimecast.api.user.removeAlias` | `destructive` | Remove alias in Mimecast |
| `user.removeDelegateUser` | `mimecast.api.user.removeDelegateUser` | `destructive` | Remove delegate user in Mimecast |
| `user.removeFromPurgeList` | `mimecast.api.user.removeFromPurgeList` | `destructive` | Remove from purge list in Mimecast |
| `user.update` | `mimecast.api.user.update` | `destructive` | Update user in Mimecast |
| `user.updateAlias` | `mimecast.api.user.updateAlias` | `destructive` | Update alias in Mimecast |
| `user.updateAttributes` | `mimecast.api.user.updateAttributes` | `destructive` | Update attributes in Mimecast |

## Auth

Client secret from your Mimecast API 2.0 application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mimecast

## License

Apache-2.0
