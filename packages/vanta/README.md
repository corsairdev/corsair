# @corsair-dev/vanta

Manage Vanta controls, risks, evidence, trust center requests, people, vendors and security issues.

## Install

```bash
pnpm add @corsair-dev/vanta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businessUnits.get` | `vanta.api.businessUnits.get` | `read` | Get business unit by ID |
| `businessUnits.list` | `vanta.api.businessUnits.list` | `read` | List business units |
| `contracts.deleteContract` | `vanta.api.contracts.deleteContract` | `destructive` | Delete contract |
| `contracts.get` | `vanta.api.contracts.get` | `read` | Get contract |
| `contracts.list` | `vanta.api.contracts.list` | `read` | List contracts |
| `contracts.uploadContract` | `vanta.api.contracts.uploadContract` | `destructive` | Upload contract |
| `controls.addControlFromLibrary` | `vanta.api.controls.addControlFromLibrary` | `destructive` | Add control from Vanta library |
| `controls.addDocumentToControl` | `vanta.api.controls.addDocumentToControl` | `destructive` | Add control to document mapping |
| `controls.addTestToControl` | `vanta.api.controls.addTestToControl` | `destructive` | Add control to test mapping |
| `controls.createCustomControl` | `vanta.api.controls.createCustomControl` | `destructive` | Create custom control |
| `controls.deleteControl` | `vanta.api.controls.deleteControl` | `destructive` | Deactivates a control |
| `controls.deleteDocumentForcontrol` | `vanta.api.controls.deleteDocumentForcontrol` | `destructive` | Remove control from document mapping |
| `controls.deleteTestForControl` | `vanta.api.controls.deleteTestForControl` | `destructive` | Remove control from test mapping |
| `controls.get` | `vanta.api.controls.get` | `read` | Get control by an ID |
| `controls.list` | `vanta.api.controls.list` | `read` | List controls |
| `controls.listDeactivatedControls` | `vanta.api.controls.listDeactivatedControls` | `read` | List deactivated controls |
| `controls.listDocumentsForControl` | `vanta.api.controls.listDocumentsForControl` | `read` | List a control's documents |
| `controls.listTestsForControl` | `vanta.api.controls.listTestsForControl` | `read` | List a control's tests |
| `controls.setOwnerForControl` | `vanta.api.controls.setOwnerForControl` | `destructive` | Set owner of a control |
| `controls.updateControlMetadata` | `vanta.api.controls.updateControlMetadata` | `destructive` | Update a control's metadata |
| `customAssets.list` | `vanta.api.customAssets.list` | `read` | List custom assets |
| `customerTrust.addTagCategoryProductContext` | `vanta.api.customerTrust.addTagCategoryProductContext` | `destructive` | Enable tag category for product context |
| `customerTrust.approveQuestionnaire` | `vanta.api.customerTrust.approveQuestionnaire` | `destructive` | Approve questionnaire |
| `customerTrust.completeQuestionnaire` | `vanta.api.customerTrust.completeQuestionnaire` | `destructive` | Complete questionnaire |
| `customerTrust.createCustomerTrustAccount` | `vanta.api.customerTrust.createCustomerTrustAccount` | `destructive` | Create customer trust account |
| `customerTrust.createDeletionRequest` | `vanta.api.customerTrust.createDeletionRequest` | `destructive` | Create data deletion request |
| `customerTrust.createFileQuestionnaire` | `vanta.api.customerTrust.createFileQuestionnaire` | `destructive` | Create file questionnaire |
| `customerTrust.createQuestionnaireExport` | `vanta.api.customerTrust.createQuestionnaireExport` | `destructive` | Create questionnaire export |
| `customerTrust.createWebsiteQuestionnaire` | `vanta.api.customerTrust.createWebsiteQuestionnaire` | `destructive` | Create website questionnaire |
| `customerTrust.deleteCustomerTrustAccount` | `vanta.api.customerTrust.deleteCustomerTrustAccount` | `destructive` | Delete customer trust account |
| `customerTrust.deleteQuestionnaire` | `vanta.api.customerTrust.deleteQuestionnaire` | `destructive` | Delete questionnaire |
| `customerTrust.getCustomerTrustAccount` | `vanta.api.customerTrust.getCustomerTrustAccount` | `read` | Get customer trust account |
| `customerTrust.getQuestionnaire` | `vanta.api.customerTrust.getQuestionnaire` | `read` | Get questionnaire by ID |
| `customerTrust.getQuestionnaireExport` | `vanta.api.customerTrust.getQuestionnaireExport` | `read` | Get questionnaire export status |
| `customerTrust.getQuestionnaireResponse` | `vanta.api.customerTrust.getQuestionnaireResponse` | `read` | Get questionnaire response |
| `customerTrust.getTagsForCategory` | `vanta.api.customerTrust.getTagsForCategory` | `read` | Get tags for category |
| `customerTrust.listAssignableUsers` | `vanta.api.customerTrust.listAssignableUsers` | `read` | List assignable users |
| `customerTrust.listCustomerTrustAccounts` | `vanta.api.customerTrust.listCustomerTrustAccounts` | `read` | List customer trust accounts |
| `customerTrust.listQuestionnaireResponses` | `vanta.api.customerTrust.listQuestionnaireResponses` | `read` | List questionnaire responses |
| `customerTrust.listQuestionnaires` | `vanta.api.customerTrust.listQuestionnaires` | `read` | List questionnaires |
| `customerTrust.listTagCategories` | `vanta.api.customerTrust.listTagCategories` | `read` | List tag categories |
| `customerTrust.removeTagCategoryProductContext` | `vanta.api.customerTrust.removeTagCategoryProductContext` | `destructive` | Disable tag category for product context |
| `customerTrust.updateCustomerTrustAccount` | `vanta.api.customerTrust.updateCustomerTrustAccount` | `destructive` | Update customer trust account |
| `customerTrust.updateQuestionnaire` | `vanta.api.customerTrust.updateQuestionnaire` | `destructive` | Update questionnaire |
| `customerTrust.updateQuestionnaireResponseContent` | `vanta.api.customerTrust.updateQuestionnaireResponseContent` | `destructive` | Update questionnaire response content |
| `customerTrust.updateQuestionnaireResponseOwner` | `vanta.api.customerTrust.updateQuestionnaireResponseOwner` | `destructive` | Update questionnaire response owner |
| `discoveredVendors.addDiscoveredVendorToManaged` | `vanta.api.discoveredVendors.addDiscoveredVendorToManaged` | `destructive` | Adds a discovered vendor to managed vendor by ID |
| `discoveredVendors.list` | `vanta.api.discoveredVendors.list` | `read` | List discovered vendors |
| `discoveredVendors.listDiscoveredVendorAccounts` | `vanta.api.discoveredVendors.listDiscoveredVendorAccounts` | `read` | List of discovered vendor accounts |
| `documents.createDocument` | `vanta.api.documents.createDocument` | `destructive` | Create a custom document |
| `documents.createLinkForDocument` | `vanta.api.documents.createLinkForDocument` | `destructive` | Create document link |
| `documents.deleteDocument` | `vanta.api.documents.deleteDocument` | `destructive` | Delete document by ID |
| `documents.deleteFileForDocument` | `vanta.api.documents.deleteFileForDocument` | `destructive` | Delete file for a document |
| `documents.deleteLinkForDocument` | `vanta.api.documents.deleteLinkForDocument` | `destructive` | Remove document link |
| `documents.evaluateDocument` | `vanta.api.documents.evaluateDocument` | `destructive` | Evaluate document evidence |
| `documents.get` | `vanta.api.documents.get` | `read` | Get document by ID |
| `documents.getDocumentDraftEvaluation` | `vanta.api.documents.getDocumentDraftEvaluation` | `read` | Get document evaluation |
| `documents.getUploadedfileMedia` | `vanta.api.documents.getUploadedfileMedia` | `read` | Download file for document |
| `documents.list` | `vanta.api.documents.list` | `read` | List documents |
| `documents.listControlsForDocument` | `vanta.api.documents.listControlsForDocument` | `read` | List document's controls |
| `documents.listFilesForDocument` | `vanta.api.documents.listFilesForDocument` | `read` | List document's uploads |
| `documents.listLinksForDocument` | `vanta.api.documents.listLinksForDocument` | `read` | List document's links |
| `documents.setOwnerForDocument` | `vanta.api.documents.setOwnerForDocument` | `destructive` | Set document owner |
| `documents.submitDocumentCollection` | `vanta.api.documents.submitDocumentCollection` | `destructive` | Submit document collection |
| `documents.uploadFileForDocument` | `vanta.api.documents.uploadFileForDocument` | `destructive` | Upload file for document |
| `eventLogs.listEventLogs` | `vanta.api.eventLogs.listEventLogs` | `read` | List event logs |
| `fourthParties.list` | `vanta.api.fourthParties.list` | `read` | List fourth parties |
| `fourthParties.listFourthPartyVendors` | `vanta.api.fourthParties.listFourthPartyVendors` | `read` | List fourth party vendors |
| `frameworks.createFrameworkControlsExport` | `vanta.api.frameworks.createFrameworkControlsExport` | `destructive` | Create framework controls export |
| `frameworks.deleteCustomFramework` | `vanta.api.frameworks.deleteCustomFramework` | `destructive` | Delete a custom framework |
| `frameworks.get` | `vanta.api.frameworks.get` | `read` | Get framework by ID |
| `frameworks.getFrameworkControlsExport` | `vanta.api.frameworks.getFrameworkControlsExport` | `read` | Get framework controls export status |
| `frameworks.list` | `vanta.api.frameworks.list` | `read` | List available frameworks |
| `frameworks.listControlsForFramework` | `vanta.api.frameworks.listControlsForFramework` | `read` | List a framework's controls |
| `frameworks.reactivateFramework` | `vanta.api.frameworks.reactivateFramework` | `destructive` | Reactivate a snoozed framework |
| `frameworks.setFrameworkVariant` | `vanta.api.frameworks.setFrameworkVariant` | `destructive` | Set framework control sets |
| `frameworks.snoozeFramework` | `vanta.api.frameworks.snoozeFramework` | `destructive` | Snooze a framework |
| `groups.addPeopleToGroup` | `vanta.api.groups.addPeopleToGroup` | `destructive` | Add people to group |
| `groups.addPersonToGroup` | `vanta.api.groups.addPersonToGroup` | `destructive` | Add person to a group |
| `groups.createGroup` | `vanta.api.groups.createGroup` | `destructive` | Create group |
| `groups.deleteGroup` | `vanta.api.groups.deleteGroup` | `destructive` | Delete group |
| `groups.get` | `vanta.api.groups.get` | `read` | Get group by ID |
| `groups.getGroupMembers` | `vanta.api.groups.getGroupMembers` | `read` | List people in a group |
| `groups.getGroupTaskRequirementSet` | `vanta.api.groups.getGroupTaskRequirementSet` | `read` | Get group task requirement set |
| `groups.importIdpGroups` | `vanta.api.groups.importIdpGroups` | `destructive` | Import IdP groups |
| `groups.list` | `vanta.api.groups.list` | `read` | List groups |
| `groups.listImportableIdpGroups` | `vanta.api.groups.listImportableIdpGroups` | `read` | List importable IdP groups |
| `groups.removePeopleFromGroup` | `vanta.api.groups.removePeopleFromGroup` | `destructive` | Remove people from group |
| `groups.removePersonFromGroup` | `vanta.api.groups.removePersonFromGroup` | `destructive` | Remove person from a group |
| `groups.updateGroup` | `vanta.api.groups.updateGroup` | `destructive` | Update group |
| `integrations.get` | `vanta.api.integrations.get` | `read` | Get a connected integration |
| `integrations.getResource` | `vanta.api.integrations.getResource` | `read` | Get resource by ID |
| `integrations.getResourceKindDetails` | `vanta.api.integrations.getResourceKindDetails` | `read` | Get details for resource kind |
| `integrations.list` | `vanta.api.integrations.list` | `read` | List connected integrations |
| `integrations.listResourceKindSummaries` | `vanta.api.integrations.listResourceKindSummaries` | `read` | List integration resource kinds |
| `integrations.listResources` | `vanta.api.integrations.listResources` | `read` | List resources |
| `integrations.updateResource` | `vanta.api.integrations.updateResource` | `destructive` | Update resource metadata |
| `integrations.updateResources` | `vanta.api.integrations.updateResources` | `destructive` | Update resource metadata |
| `issues.get` | `vanta.api.issues.get` | `read` | Get issue by ID |
| `issues.list` | `vanta.api.issues.list` | `read` | List issues |
| `knowledgeBase.createAnswerLibraryEntry` | `vanta.api.knowledgeBase.createAnswerLibraryEntry` | `destructive` | Create Answer Library entry |
| `knowledgeBase.createDocumentResource` | `vanta.api.knowledgeBase.createDocumentResource` | `destructive` | Create document resource |
| `knowledgeBase.createWebpageResource` | `vanta.api.knowledgeBase.createWebpageResource` | `destructive` | Create webpage resource |
| `knowledgeBase.deleteAnswerLibraryEntryRoute` | `vanta.api.knowledgeBase.deleteAnswerLibraryEntryRoute` | `destructive` | Delete Answer Library entry |
| `knowledgeBase.deleteKnowledgeBaseResource` | `vanta.api.knowledgeBase.deleteKnowledgeBaseResource` | `destructive` | Delete Knowledge Base resource |
| `knowledgeBase.getAnswerLibraryEntry` | `vanta.api.knowledgeBase.getAnswerLibraryEntry` | `read` | Get Answer Library entry |
| `knowledgeBase.getKnowledgeBaseResource` | `vanta.api.knowledgeBase.getKnowledgeBaseResource` | `read` | Get Knowledge Base resource |
| `knowledgeBase.listAnswerLibraryEntries` | `vanta.api.knowledgeBase.listAnswerLibraryEntries` | `read` | List Answer Library entries |
| `knowledgeBase.listKnowledgeBaseResources` | `vanta.api.knowledgeBase.listKnowledgeBaseResources` | `read` | List Knowledge Base resources |
| `knowledgeBase.replaceDocumentResourceFile` | `vanta.api.knowledgeBase.replaceDocumentResourceFile` | `destructive` | Replace document resource file |
| `knowledgeBase.updateAnswerLibraryEntryRoute` | `vanta.api.knowledgeBase.updateAnswerLibraryEntryRoute` | `destructive` | Update Answer Library entry |
| `knowledgeBase.updateDocumentResource` | `vanta.api.knowledgeBase.updateDocumentResource` | `destructive` | Update document resource |
| `knowledgeBase.updateWebpageResource` | `vanta.api.knowledgeBase.updateWebpageResource` | `destructive` | Update webpage resource |
| `knowledgeBase.verifyAnswerLibraryEntryRoute` | `vanta.api.knowledgeBase.verifyAnswerLibraryEntryRoute` | `destructive` | Verify Answer Library entry |
| `knowledgeBase.verifyKnowledgeBaseResource` | `vanta.api.knowledgeBase.verifyKnowledgeBaseResource` | `destructive` | Verify Knowledge Base resource |
| `monitoredComputers.get` | `vanta.api.monitoredComputers.get` | `read` | Get monitored computer by ID |
| `monitoredComputers.list` | `vanta.api.monitoredComputers.list` | `read` | List monitored computers |
| `organization.get` | `vanta.api.organization.get` | `read` | Get connected organization |
| `organization.getCompanyProfile` | `vanta.api.organization.getCompanyProfile` | `read` | Get company profile |
| `organization.updateCompanyProfile` | `vanta.api.organization.updateCompanyProfile` | `destructive` | Update company profile |
| `people.clearLeaveForPerson` | `vanta.api.people.clearLeaveForPerson` | `destructive` | Remove leave information |
| `people.get` | `vanta.api.people.get` | `read` | Get person by ID |
| `people.importReportingManagers` | `vanta.api.people.importReportingManagers` | `destructive` | Import reporting managers |
| `people.list` | `vanta.api.people.list` | `read` | List people |
| `people.markAsNotPeople` | `vanta.api.people.markAsNotPeople` | `destructive` | Mark as not people |
| `people.markAsPeople` | `vanta.api.people.markAsPeople` | `destructive` | Mark as people |
| `people.offboardPeople` | `vanta.api.people.offboardPeople` | `destructive` | Offboard people |
| `people.setLeaveForPerson` | `vanta.api.people.setLeaveForPerson` | `destructive` | Set leave information |
| `people.updatePerson` | `vanta.api.people.updatePerson` | `destructive` | Update person metadata |
| `personnelNotificationSettings.getSettings` | `vanta.api.personnelNotificationSettings.getSettings` | `read` | Get personnel notification settings |
| `personnelNotificationSettings.updateSettings` | `vanta.api.personnelNotificationSettings.updateSettings` | `destructive` | Update personnel notification settings |
| `policies.get` | `vanta.api.policies.get` | `read` | Get policy by ID |
| `policies.list` | `vanta.api.policies.list` | `read` | List policies |
| `programScopes.get` | `vanta.api.programScopes.get` | `read` | Get program scope by ID |
| `programScopes.list` | `vanta.api.programScopes.list` | `read` | List program scopes |
| `riskRegisters.get` | `vanta.api.riskRegisters.get` | `read` | Get risk register by ID |
| `riskRegisters.list` | `vanta.api.riskRegisters.list` | `read` | List risk registers |
| `riskScenarios.addAccountMappings` | `vanta.api.riskScenarios.addAccountMappings` | `destructive` | Bulk add account mappings |
| `riskScenarios.addCustomAssetMappings` | `vanta.api.riskScenarios.addCustomAssetMappings` | `destructive` | Bulk add custom asset mappings |
| `riskScenarios.addEnterpriseRiskMappings` | `vanta.api.riskScenarios.addEnterpriseRiskMappings` | `destructive` | Bulk add enterprise risk mappings |
| `riskScenarios.addIntegrationMappings` | `vanta.api.riskScenarios.addIntegrationMappings` | `destructive` | Bulk add integration mappings |
| `riskScenarios.addIssueMappings` | `vanta.api.riskScenarios.addIssueMappings` | `destructive` | Bulk add issue mappings |
| `riskScenarios.addVendorFindingMappings` | `vanta.api.riskScenarios.addVendorFindingMappings` | `destructive` | Bulk add vendor finding mappings |
| `riskScenarios.archiveRiskScenario` | `vanta.api.riskScenarios.archiveRiskScenario` | `destructive` | Archive risk scenario |
| `riskScenarios.cancelRiskScenarioApprovalRequest` | `vanta.api.riskScenarios.cancelRiskScenarioApprovalRequest` | `destructive` | Cancel risk scenario approval request |
| `riskScenarios.createRiskScenario` | `vanta.api.riskScenarios.createRiskScenario` | `destructive` | Create risk scenario |
| `riskScenarios.createRiskScenarioControl` | `vanta.api.riskScenarios.createRiskScenarioControl` | `destructive` | Add a control to a risk scenario |
| `riskScenarios.deleteRiskScenarioControl` | `vanta.api.riskScenarios.deleteRiskScenarioControl` | `destructive` | Remove a control from a risk scenario |
| `riskScenarios.get` | `vanta.api.riskScenarios.get` | `read` | Get risk scenario by ID |
| `riskScenarios.list` | `vanta.api.riskScenarios.list` | `read` | List risk scenarios |
| `riskScenarios.listAccountMappings` | `vanta.api.riskScenarios.listAccountMappings` | `read` | List accounts mapped to a risk scenario |
| `riskScenarios.listCustomAssetMappings` | `vanta.api.riskScenarios.listCustomAssetMappings` | `read` | List custom assets mapped to a risk scenario |
| `riskScenarios.listEnterpriseRiskMappings` | `vanta.api.riskScenarios.listEnterpriseRiskMappings` | `read` | List the enterprise risks mapped to a risk scenario |
| `riskScenarios.listIntegrationMappings` | `vanta.api.riskScenarios.listIntegrationMappings` | `read` | List integrations mapped to a risk scenario |
| `riskScenarios.listIssueMappings` | `vanta.api.riskScenarios.listIssueMappings` | `read` | List issues mapped to a risk scenario |
| `riskScenarios.listRiskScenarioControls` | `vanta.api.riskScenarios.listRiskScenarioControls` | `read` | List risk scenario controls |
| `riskScenarios.listVendorFindingMappings` | `vanta.api.riskScenarios.listVendorFindingMappings` | `read` | List vendor findings mapped to a risk scenario |
| `riskScenarios.removeAccountMappings` | `vanta.api.riskScenarios.removeAccountMappings` | `destructive` | Bulk remove account mappings |
| `riskScenarios.removeCustomAssetMappings` | `vanta.api.riskScenarios.removeCustomAssetMappings` | `destructive` | Bulk remove custom asset mappings |
| `riskScenarios.removeEnterpriseRiskMappings` | `vanta.api.riskScenarios.removeEnterpriseRiskMappings` | `destructive` | Bulk remove enterprise risk mappings |
| `riskScenarios.removeIntegrationMappings` | `vanta.api.riskScenarios.removeIntegrationMappings` | `destructive` | Bulk remove integration mappings |
| `riskScenarios.removeIssueMappings` | `vanta.api.riskScenarios.removeIssueMappings` | `destructive` | Bulk remove issue mappings |
| `riskScenarios.removeVendorFindingMappings` | `vanta.api.riskScenarios.removeVendorFindingMappings` | `destructive` | Bulk remove vendor finding mappings |
| `riskScenarios.submitRiskForApproval` | `vanta.api.riskScenarios.submitRiskForApproval` | `destructive` | Submit risk scenario for approval |
| `riskScenarios.updateRiskScenario` | `vanta.api.riskScenarios.updateRiskScenario` | `write` | Update risk scenario |
| `riskScenarios.updateRiskScenarioControl` | `vanta.api.riskScenarios.updateRiskScenarioControl` | `destructive` | Change a risk scenario control's controlType |
| `riskSettings.getRiskSettings` | `vanta.api.riskSettings.getRiskSettings` | `read` | Get risk settings |
| `riskTasks.completeRiskTask` | `vanta.api.riskTasks.completeRiskTask` | `destructive` | Complete a risk task |
| `riskTasks.get` | `vanta.api.riskTasks.get` | `read` | Get risk task by ID |
| `riskTasks.list` | `vanta.api.riskTasks.list` | `read` | List risk tasks |
| `riskTasks.reopenRiskTask` | `vanta.api.riskTasks.reopenRiskTask` | `destructive` | Reopen a risk task |
| `riskTasks.updateRiskTask` | `vanta.api.riskTasks.updateRiskTask` | `write` | Update a risk task |
| `slaSettings.list` | `vanta.api.slaSettings.list` | `read` | List SLA settings |
| `taskRequirementSets.createCustomRequirement` | `vanta.api.taskRequirementSets.createCustomRequirement` | `destructive` | Create custom requirement |
| `taskRequirementSets.createTaskRequirementSet` | `vanta.api.taskRequirementSets.createTaskRequirementSet` | `destructive` | Create task requirement set |
| `taskRequirementSets.get` | `vanta.api.taskRequirementSets.get` | `read` | Get task requirement set by ID |
| `taskRequirementSets.list` | `vanta.api.taskRequirementSets.list` | `read` | List task requirement sets |
| `taskRequirementSets.listCustomRequirements` | `vanta.api.taskRequirementSets.listCustomRequirements` | `read` | List custom requirements |
| `taskRequirementSets.updateCustomRequirement` | `vanta.api.taskRequirementSets.updateCustomRequirement` | `destructive` | Update custom requirement |
| `taskRequirementSets.updateTaskRequirementSetDetails` | `vanta.api.taskRequirementSets.updateTaskRequirementSetDetails` | `destructive` | Update task requirement set details |
| `taskRequirementSets.updateTaskRequirementSetRequirements` | `vanta.api.taskRequirementSets.updateTaskRequirementSetRequirements` | `destructive` | Update task requirement set requirements |
| `tests.deactivateTestEntity` | `vanta.api.tests.deactivateTestEntity` | `destructive` | Deactivate test entity |
| `tests.get` | `vanta.api.tests.get` | `read` | Get test by ID |
| `tests.getTestEntities` | `vanta.api.tests.getTestEntities` | `read` | Get test entities by test ID |
| `tests.list` | `vanta.api.tests.list` | `read` | List tests |
| `tests.reactivateTestEntity` | `vanta.api.tests.reactivateTestEntity` | `destructive` | Reactivate test entity |
| `trustCenters.addControlToTrustCenter` | `vanta.api.trustCenters.addControlToTrustCenter` | `destructive` | Add Trust Center control |
| `trustCenters.addTrustCenterControlCategory` | `vanta.api.trustCenters.addTrustCenterControlCategory` | `destructive` | Add Trust Center control category |
| `trustCenters.addTrustCenterFaqCategory` | `vanta.api.trustCenters.addTrustCenterFaqCategory` | `destructive` | Add Trust Center FAQ category |
| `trustCenters.addTrustCenterResourceCategory` | `vanta.api.trustCenters.addTrustCenterResourceCategory` | `destructive` | Add Trust Center resource category |
| `trustCenters.addTrustCenterViewer` | `vanta.api.trustCenters.addTrustCenterViewer` | `destructive` | Add Trust Center viewer |
| `trustCenters.approveTrustCenterAccessRequest` | `vanta.api.trustCenters.approveTrustCenterAccessRequest` | `destructive` | Approve Trust Center access request |
| `trustCenters.bulkAddTagsToControls` | `vanta.api.trustCenters.bulkAddTagsToControls` | `destructive` | Bulk add tags to Trust Center controls |
| `trustCenters.bulkRemoveTagsFromControls` | `vanta.api.trustCenters.bulkRemoveTagsFromControls` | `destructive` | Bulk remove tags from Trust Center controls |
| `trustCenters.createComplianceFramework` | `vanta.api.trustCenters.createComplianceFramework` | `destructive` | Create Trust Center compliance framework |
| `trustCenters.createTrustCenterFaq` | `vanta.api.trustCenters.createTrustCenterFaq` | `destructive` | Create Trust Center FAQ |
| `trustCenters.createTrustCenterResource` | `vanta.api.trustCenters.createTrustCenterResource` | `destructive` | Create Trust Center document |
| `trustCenters.createTrustCenterSubprocessor` | `vanta.api.trustCenters.createTrustCenterSubprocessor` | `destructive` | Create Trust Center subprocessor |
| `trustCenters.createTrustCenterSubscriber` | `vanta.api.trustCenters.createTrustCenterSubscriber` | `destructive` | Create Trust Center subscriber |
| `trustCenters.createTrustCenterSubscriberGroup` | `vanta.api.trustCenters.createTrustCenterSubscriberGroup` | `destructive` | Create Trust Center subscriber group |
| `trustCenters.createTrustCenterUpdate` | `vanta.api.trustCenters.createTrustCenterUpdate` | `destructive` | Create Trust Center update |
| `trustCenters.deleteComplianceFramework` | `vanta.api.trustCenters.deleteComplianceFramework` | `destructive` | Delete Trust Center compliance framework |
| `trustCenters.deleteTrustCenterControl` | `vanta.api.trustCenters.deleteTrustCenterControl` | `destructive` | Delete Trust Center control |
| `trustCenters.deleteTrustCenterControlCategory` | `vanta.api.trustCenters.deleteTrustCenterControlCategory` | `destructive` | Delete Trust Center control category |
| `trustCenters.deleteTrustCenterFaq` | `vanta.api.trustCenters.deleteTrustCenterFaq` | `destructive` | Delete Trust Center FAQ |
| `trustCenters.deleteTrustCenterFaqCategory` | `vanta.api.trustCenters.deleteTrustCenterFaqCategory` | `destructive` | Delete Trust Center FAQ category |
| `trustCenters.deleteTrustCenterResource` | `vanta.api.trustCenters.deleteTrustCenterResource` | `destructive` | Delete Trust Center document |
| `trustCenters.deleteTrustCenterResourceCategory` | `vanta.api.trustCenters.deleteTrustCenterResourceCategory` | `destructive` | Delete Trust Center resource category |
| `trustCenters.deleteTrustCenterSubprocessor` | `vanta.api.trustCenters.deleteTrustCenterSubprocessor` | `destructive` | Delete Trust Center subprocessor |
| `trustCenters.deleteTrustCenterSubscriber` | `vanta.api.trustCenters.deleteTrustCenterSubscriber` | `destructive` | Delete Trust Center subscriber |
| `trustCenters.deleteTrustCenterSubscriberGroup` | `vanta.api.trustCenters.deleteTrustCenterSubscriberGroup` | `destructive` | Delete Trust Center subscriber group |
| `trustCenters.deleteTrustCenterUpdate` | `vanta.api.trustCenters.deleteTrustCenterUpdate` | `destructive` | Delete Trust Center update |
| `trustCenters.denyTrustCenterAccessRequest` | `vanta.api.trustCenters.denyTrustCenterAccessRequest` | `destructive` | Deny Trust Center access request |
| `trustCenters.get` | `vanta.api.trustCenters.get` | `read` | Get Trust Center |
| `trustCenters.getChatbotConversationMessages` | `vanta.api.trustCenters.getChatbotConversationMessages` | `read` | Get Trust Center chatbot conversation messages |
| `trustCenters.getTrustCenterAccessRequest` | `vanta.api.trustCenters.getTrustCenterAccessRequest` | `read` | Get Trust Center access request |
| `trustCenters.getTrustCenterControl` | `vanta.api.trustCenters.getTrustCenterControl` | `read` | Get Trust Center control |
| `trustCenters.getTrustCenterControlCategories` | `vanta.api.trustCenters.getTrustCenterControlCategories` | `read` | List Trust Center control categories |
| `trustCenters.getTrustCenterControlCategory` | `vanta.api.trustCenters.getTrustCenterControlCategory` | `read` | Get Trust Center control category |
| `trustCenters.getTrustCenterFaq` | `vanta.api.trustCenters.getTrustCenterFaq` | `read` | Get Trust Center FAQ |
| `trustCenters.getTrustCenterResource` | `vanta.api.trustCenters.getTrustCenterResource` | `read` | Get Trust Center document |
| `trustCenters.getTrustCenterResourceMedia` | `vanta.api.trustCenters.getTrustCenterResourceMedia` | `read` | Get uploaded media for Trust Center document |
| `trustCenters.getTrustCenterSubprocessor` | `vanta.api.trustCenters.getTrustCenterSubprocessor` | `read` | Get Trust Center subprocessor |
| `trustCenters.getTrustCenterSubscriber` | `vanta.api.trustCenters.getTrustCenterSubscriber` | `read` | Get Trust Center subscriber |
| `trustCenters.getTrustCenterSubscriberGroup` | `vanta.api.trustCenters.getTrustCenterSubscriberGroup` | `read` | Get Trust Center subscriber group |
| `trustCenters.getTrustCenterUpdate` | `vanta.api.trustCenters.getTrustCenterUpdate` | `read` | Get Trust Center update |
| `trustCenters.getTrustCenterViewer` | `vanta.api.trustCenters.getTrustCenterViewer` | `read` | Get Trust Center viewer |
| `trustCenters.listChatbotConversations` | `vanta.api.trustCenters.listChatbotConversations` | `read` | List Trust Center chatbot conversations |
| `trustCenters.listComplianceFrameworks` | `vanta.api.trustCenters.listComplianceFrameworks` | `read` | List Trust Center compliance frameworks |
| `trustCenters.listTrustCenterAccessRequests` | `vanta.api.trustCenters.listTrustCenterAccessRequests` | `read` | List Trust Center access requests |
| `trustCenters.listTrustCenterActivityEvents` | `vanta.api.trustCenters.listTrustCenterActivityEvents` | `read` | List Trust Center viewer activity events |
| `trustCenters.listTrustCenterControls` | `vanta.api.trustCenters.listTrustCenterControls` | `read` | List Trust Center controls |
| `trustCenters.listTrustCenterDataCollected` | `vanta.api.trustCenters.listTrustCenterDataCollected` | `read` | List Trust Center data collected |
| `trustCenters.listTrustCenterFaqCategories` | `vanta.api.trustCenters.listTrustCenterFaqCategories` | `read` | List Trust Center FAQ categories |
| `trustCenters.listTrustCenterFaqs` | `vanta.api.trustCenters.listTrustCenterFaqs` | `read` | List Trust Center FAQs |
| `trustCenters.listTrustCenterHistoricalAccessRequests` | `vanta.api.trustCenters.listTrustCenterHistoricalAccessRequests` | `read` | List historical Trust Center access requests |
| `trustCenters.listTrustCenterResourceCategories` | `vanta.api.trustCenters.listTrustCenterResourceCategories` | `read` | List Trust Center resource categories |
| `trustCenters.listTrustCenterResources` | `vanta.api.trustCenters.listTrustCenterResources` | `read` | List Trust Center resources |
| `trustCenters.listTrustCenterSubprocessors` | `vanta.api.trustCenters.listTrustCenterSubprocessors` | `read` | List Trust Center subprocessors |
| `trustCenters.listTrustCenterSubscriberGroups` | `vanta.api.trustCenters.listTrustCenterSubscriberGroups` | `read` | List Trust Center subscriber groups |
| `trustCenters.listTrustCenterSubscribers` | `vanta.api.trustCenters.listTrustCenterSubscribers` | `read` | List Trust Center subscribers |
| `trustCenters.listTrustCenterUpdates` | `vanta.api.trustCenters.listTrustCenterUpdates` | `read` | List Trust Center updates |
| `trustCenters.listTrustCenterVideos` | `vanta.api.trustCenters.listTrustCenterVideos` | `read` | List Trust Center videos |
| `trustCenters.listTrustCenterViewers` | `vanta.api.trustCenters.listTrustCenterViewers` | `read` | List Trust Center viewers |
| `trustCenters.removeTrustCenterViewer` | `vanta.api.trustCenters.removeTrustCenterViewer` | `destructive` | Remove Trust Center viewer |
| `trustCenters.sendNotificationsToAllSubscribers` | `vanta.api.trustCenters.sendNotificationsToAllSubscribers` | `destructive` | Send Trust Center update notifications to all subscribers |
| `trustCenters.sendTrustCenterUpdateNotifications` | `vanta.api.trustCenters.sendTrustCenterUpdateNotifications` | `destructive` | Send Trust Center update notifications to specific subscribers |
| `trustCenters.sendTrustCenterViewerInviteReminder` | `vanta.api.trustCenters.sendTrustCenterViewerInviteReminder` | `destructive` | Send Trust Center viewer invite reminder |
| `trustCenters.updateComplianceFramework` | `vanta.api.trustCenters.updateComplianceFramework` | `destructive` | Update Trust Center compliance framework |
| `trustCenters.updateTrustCenter` | `vanta.api.trustCenters.updateTrustCenter` | `destructive` | Update Trust Center |
| `trustCenters.updateTrustCenterControlCategory` | `vanta.api.trustCenters.updateTrustCenterControlCategory` | `destructive` | Update Trust Center control category |
| `trustCenters.updateTrustCenterControlsInCategory` | `vanta.api.trustCenters.updateTrustCenterControlsInCategory` | `destructive` | Bulk edit controls in a category |
| `trustCenters.updateTrustCenterFaq` | `vanta.api.trustCenters.updateTrustCenterFaq` | `destructive` | Update Trust Center FAQ |
| `trustCenters.updateTrustCenterFaqCategory` | `vanta.api.trustCenters.updateTrustCenterFaqCategory` | `destructive` | Update Trust Center FAQ category |
| `trustCenters.updateTrustCenterResource` | `vanta.api.trustCenters.updateTrustCenterResource` | `destructive` | Update Trust Center document |
| `trustCenters.updateTrustCenterResourceCategory` | `vanta.api.trustCenters.updateTrustCenterResourceCategory` | `destructive` | Update Trust Center resource category |
| `trustCenters.updateTrustCenterSubprocessor` | `vanta.api.trustCenters.updateTrustCenterSubprocessor` | `destructive` | Update Trust Center subprocessor |
| `trustCenters.updateTrustCenterSubscriberGroup` | `vanta.api.trustCenters.updateTrustCenterSubscriberGroup` | `destructive` | Edit Trust Center subscriber group |
| `trustCenters.updateTrustCenterUpdate` | `vanta.api.trustCenters.updateTrustCenterUpdate` | `destructive` | Update Trust Center update |
| `trustCenters.updateTrustCenterViewer` | `vanta.api.trustCenters.updateTrustCenterViewer` | `destructive` | Update Trust Center viewer |
| `trustCenters.uploadComplianceFrameworkBadge` | `vanta.api.trustCenters.uploadComplianceFrameworkBadge` | `destructive` | Upload Trust Center compliance framework badge |
| `trustCenters.uploadTrustCenterFavicon` | `vanta.api.trustCenters.uploadTrustCenterFavicon` | `destructive` | Upload Trust Center favicon |
| `trustCenters.upsertGroupsForTrustCenterSubscriber` | `vanta.api.trustCenters.upsertGroupsForTrustCenterSubscriber` | `destructive` | Set groups for a Trust Center subscriber |
| `trustCenters.upsertTrustCenterControlCategoriesOrder` | `vanta.api.trustCenters.upsertTrustCenterControlCategoriesOrder` | `destructive` | Reorder Trust Center control categories |
| `trustCenters.upsertTrustCenterControlsInCategoryOrder` | `vanta.api.trustCenters.upsertTrustCenterControlsInCategoryOrder` | `destructive` | Reorder controls in a Trust Center control category |
| `trustCenters.upsertTrustCenterDataCollected` | `vanta.api.trustCenters.upsertTrustCenterDataCollected` | `destructive` | Set Trust Center data collected |
| `trustCenters.upsertTrustCenterResourceCategoriesOrder` | `vanta.api.trustCenters.upsertTrustCenterResourceCategoriesOrder` | `destructive` | Reorder Trust Center resource categories |
| `trustCenters.upsertTrustCenterVideos` | `vanta.api.trustCenters.upsertTrustCenterVideos` | `destructive` | Set Trust Center videos |
| `users.deactivateUsers` | `vanta.api.users.deactivateUsers` | `destructive` | Deactivate users |
| `users.get` | `vanta.api.users.get` | `read` | Get user by ID |
| `users.list` | `vanta.api.users.list` | `read` | List active users |
| `vendorAlerts.get` | `vanta.api.vendorAlerts.get` | `read` | Get vendor alert |
| `vendorAlerts.list` | `vanta.api.vendorAlerts.list` | `read` | List vendor alerts |
| `vendorAlerts.updateVendorAlerts` | `vanta.api.vendorAlerts.updateVendorAlerts` | `destructive` | Update vendor alerts |
| `vendorAlertSettings.getVendorAlertSettings` | `vanta.api.vendorAlertSettings.getVendorAlertSettings` | `read` | Get vendor alert settings |
| `vendorAlertSettings.updateVendorAlertSettings` | `vanta.api.vendorAlertSettings.updateVendorAlertSettings` | `destructive` | Update vendor alert settings |
| `vendorAssessmentTypes.get` | `vanta.api.vendorAssessmentTypes.get` | `read` | Get assessment type by ID |
| `vendorAssessmentTypes.getVendorAssessmentTypeRules` | `vanta.api.vendorAssessmentTypes.getVendorAssessmentTypeRules` | `read` | Get assessment type rules |
| `vendorAssessmentTypes.list` | `vanta.api.vendorAssessmentTypes.list` | `read` | List assessment types |
| `vendorCategories.createVendorCategory` | `vanta.api.vendorCategories.createVendorCategory` | `destructive` | Create vendor category |
| `vendorCategories.deleteVendorCategory` | `vanta.api.vendorCategories.deleteVendorCategory` | `destructive` | Delete vendor category |
| `vendorCategories.get` | `vanta.api.vendorCategories.get` | `read` | Get vendor category by ID |
| `vendorCategories.list` | `vanta.api.vendorCategories.list` | `read` | List vendor categories |
| `vendorCategories.updateVendorCategory` | `vanta.api.vendorCategories.updateVendorCategory` | `destructive` | Update vendor category |
| `vendorCustomFields.list` | `vanta.api.vendorCustomFields.list` | `read` | List vendor custom field definitions |
| `vendorDocumentTypes.list` | `vanta.api.vendorDocumentTypes.list` | `read` | List vendor document types |
| `vendorQuestionnaires.list` | `vanta.api.vendorQuestionnaires.list` | `read` | List vendor questionnaires |
| `vendorRiskAttributes.list` | `vanta.api.vendorRiskAttributes.list` | `read` | List vendor risk attributes |
| `vendors.createVendor` | `vanta.api.vendors.createVendor` | `destructive` | Create a vendor |
| `vendors.createVendorFinding` | `vanta.api.vendors.createVendorFinding` | `destructive` | Add a vendor finding |
| `vendors.deleteById` | `vanta.api.vendors.deleteById` | `destructive` | Delete vendor by ID |
| `vendors.deleteFindingById` | `vanta.api.vendors.deleteFindingById` | `destructive` | Delete finding by ID |
| `vendors.deleteSecurityReviewDocumentById` | `vanta.api.vendors.deleteSecurityReviewDocumentById` | `destructive` | Delete a security review document by ID |
| `vendors.get` | `vanta.api.vendors.get` | `read` | Get vendor by ID |
| `vendors.getAssessmentById` | `vanta.api.vendors.getAssessmentById` | `read` | Get assessment by ID |
| `vendors.getAssessmentsByVendorId` | `vanta.api.vendors.getAssessmentsByVendorId` | `read` | List assessments by vendor ID |
| `vendors.getSecurityReviewDocuments` | `vanta.api.vendors.getSecurityReviewDocuments` | `read` | List security review documents |
| `vendors.getSecurityReviewsById` | `vanta.api.vendors.getSecurityReviewsById` | `read` | Get security review by ID |
| `vendors.getSecurityReviewsByVendorId` | `vanta.api.vendors.getSecurityReviewsByVendorId` | `read` | List security reviews by vendor ID |
| `vendors.getVendorExternalFinding` | `vanta.api.vendors.getVendorExternalFinding` | `read` | Get vendor external finding |
| `vendors.inviteToAssessment` | `vanta.api.vendors.inviteToAssessment` | `destructive` | Invite vendor contacts to assessment |
| `vendors.list` | `vanta.api.vendors.list` | `read` | List vendors |
| `vendors.listAssessmentQuestions` | `vanta.api.vendors.listAssessmentQuestions` | `read` | List assessment questions with answers |
| `vendors.listVendorDocuments` | `vanta.api.vendors.listVendorDocuments` | `read` | List vendor documents |
| `vendors.listVendorExternalFindings` | `vanta.api.vendors.listVendorExternalFindings` | `read` | List vendor external findings |
| `vendors.listVendorFindings` | `vanta.api.vendors.listVendorFindings` | `read` | List vendor findings |
| `vendors.listVendorFourthParties` | `vanta.api.vendors.listVendorFourthParties` | `read` | List vendor fourth parties |
| `vendors.removeEngagement` | `vanta.api.vendors.removeEngagement` | `destructive` | Remove vendor engagement |
| `vendors.setEngagement` | `vanta.api.vendors.setEngagement` | `destructive` | Set vendor engagement |
| `vendors.setStatusForVendor` | `vanta.api.vendors.setStatusForVendor` | `destructive` | Set vendor status |
| `vendors.startAssessmentForVendor` | `vanta.api.vendors.startAssessmentForVendor` | `destructive` | Start assessment |
| `vendors.updateVendor` | `vanta.api.vendors.updateVendor` | `write` | Update vendor by ID |
| `vendors.updateVendorFinding` | `vanta.api.vendors.updateVendorFinding` | `destructive` | Update vendor finding |
| `vendors.uploadDocumentForAssessment` | `vanta.api.vendors.uploadDocumentForAssessment` | `destructive` | Add document to assessment |
| `vendors.uploadDocumentForSecurityReview` | `vanta.api.vendors.uploadDocumentForSecurityReview` | `destructive` | Add document to security review |
| `vendors.uploadDocumentToVendor` | `vanta.api.vendors.uploadDocumentToVendor` | `destructive` | Add document to a vendor |
| `vendorSecurityIncidentAlerts.get` | `vanta.api.vendorSecurityIncidentAlerts.get` | `read` | Get vendor security incident alert by ID |
| `vendorSecurityIncidentAlerts.list` | `vanta.api.vendorSecurityIncidentAlerts.list` | `read` | List vendor security incident alerts |
| `vendorSecurityIncidentAlerts.updateVendorSecurityIncidentAlerts` | `vanta.api.vendorSecurityIncidentAlerts.updateVendorSecurityIncidentAlerts` | `destructive` | Update vendor security incident alerts |
| `vulnerabilities.deactivateVulnerabilities` | `vanta.api.vulnerabilities.deactivateVulnerabilities` | `destructive` | Deactivate vulnerability monitoring for a vulnerability |
| `vulnerabilities.getVulnerability` | `vanta.api.vulnerabilities.getVulnerability` | `read` | Get vulnerability by ID |
| `vulnerabilities.listVulnerabilities` | `vanta.api.vulnerabilities.listVulnerabilities` | `read` | Get vulnerabilities |
| `vulnerabilities.reactivateVulnerabilities` | `vanta.api.vulnerabilities.reactivateVulnerabilities` | `destructive` | Reactivate vulnerability monitoring |
| `vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `vanta.api.vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `destructive` | Acknowledge SLA miss |
| `vulnerabilityRemediations.listVulnerabilityRemediations` | `vanta.api.vulnerabilityRemediations.listVulnerabilityRemediations` | `read` | List vulnerability remediations |
| `vulnerableAssets.getVulnerableAsset` | `vanta.api.vulnerableAssets.getVulnerableAsset` | `read` | Get vulnerable asset by ID |
| `vulnerableAssets.listVulnerableAssets` | `vanta.api.vulnerableAssets.listVulnerableAssets` | `read` | List assets associated with vulnerabilities |

## Auth

Client secret from a Manage Vanta application.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vanta

## License

Apache-2.0
