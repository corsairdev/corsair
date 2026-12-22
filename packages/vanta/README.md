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
| `contracts.delete` | `vanta.api.contracts.delete` | `destructive` | Delete contract |
| `contracts.get` | `vanta.api.contracts.get` | `read` | Get contract |
| `contracts.list` | `vanta.api.contracts.list` | `read` | List contracts |
| `contracts.upload` | `vanta.api.contracts.upload` | `write` | Upload contract |
| `controls.addDocumentToControl` | `vanta.api.controls.addDocumentToControl` | `write` | Add control to document mapping |
| `controls.addFromLibrary` | `vanta.api.controls.addFromLibrary` | `write` | Add control from Vanta library |
| `controls.addTestToControl` | `vanta.api.controls.addTestToControl` | `write` | Add control to test mapping |
| `controls.createCustomControl` | `vanta.api.controls.createCustomControl` | `write` | Create custom control |
| `controls.delete` | `vanta.api.controls.delete` | `destructive` | Deactivates a control |
| `controls.deleteDocument` | `vanta.api.controls.deleteDocument` | `destructive` | Remove control from document mapping |
| `controls.deleteTest` | `vanta.api.controls.deleteTest` | `destructive` | Remove control from test mapping |
| `controls.get` | `vanta.api.controls.get` | `read` | Get control by an ID |
| `controls.list` | `vanta.api.controls.list` | `read` | List controls |
| `controls.listDeactivatedControls` | `vanta.api.controls.listDeactivatedControls` | `read` | List deactivated controls |
| `controls.listDocuments` | `vanta.api.controls.listDocuments` | `read` | List a control's documents |
| `controls.listTests` | `vanta.api.controls.listTests` | `read` | List a control's tests |
| `controls.setOwner` | `vanta.api.controls.setOwner` | `write` | Set owner of a control |
| `controls.updateMetadata` | `vanta.api.controls.updateMetadata` | `write` | Update a control's metadata |
| `customAssets.list` | `vanta.api.customAssets.list` | `read` | List custom assets |
| `customerTrust.addTagCategoryProductContext` | `vanta.api.customerTrust.addTagCategoryProductContext` | `write` | Enable tag category for product context |
| `customerTrust.approveQuestionnaire` | `vanta.api.customerTrust.approveQuestionnaire` | `destructive` | Approve questionnaire |
| `customerTrust.completeQuestionnaire` | `vanta.api.customerTrust.completeQuestionnaire` | `destructive` | Complete questionnaire |
| `customerTrust.createAccount` | `vanta.api.customerTrust.createAccount` | `destructive` | Create customer trust account |
| `customerTrust.createDeletionRequest` | `vanta.api.customerTrust.createDeletionRequest` | `destructive` | Create data deletion request |
| `customerTrust.createFileQuestionnaire` | `vanta.api.customerTrust.createFileQuestionnaire` | `write` | Create file questionnaire |
| `customerTrust.createQuestionnaireExport` | `vanta.api.customerTrust.createQuestionnaireExport` | `destructive` | Create questionnaire export |
| `customerTrust.createWebsiteQuestionnaire` | `vanta.api.customerTrust.createWebsiteQuestionnaire` | `destructive` | Create website questionnaire |
| `customerTrust.deleteAccount` | `vanta.api.customerTrust.deleteAccount` | `destructive` | Delete customer trust account |
| `customerTrust.deleteQuestionnaire` | `vanta.api.customerTrust.deleteQuestionnaire` | `destructive` | Delete questionnaire |
| `customerTrust.getAccount` | `vanta.api.customerTrust.getAccount` | `read` | Get customer trust account |
| `customerTrust.getQuestionnaire` | `vanta.api.customerTrust.getQuestionnaire` | `read` | Get questionnaire by ID |
| `customerTrust.getQuestionnaireExport` | `vanta.api.customerTrust.getQuestionnaireExport` | `read` | Get questionnaire export status |
| `customerTrust.getQuestionnaireResponse` | `vanta.api.customerTrust.getQuestionnaireResponse` | `read` | Get questionnaire response |
| `customerTrust.getTagsForCategory` | `vanta.api.customerTrust.getTagsForCategory` | `read` | Get tags for category |
| `customerTrust.listAccounts` | `vanta.api.customerTrust.listAccounts` | `read` | List customer trust accounts |
| `customerTrust.listAssignableUsers` | `vanta.api.customerTrust.listAssignableUsers` | `read` | List assignable users |
| `customerTrust.listQuestionnaireResponses` | `vanta.api.customerTrust.listQuestionnaireResponses` | `read` | List questionnaire responses |
| `customerTrust.listQuestionnaires` | `vanta.api.customerTrust.listQuestionnaires` | `read` | List questionnaires |
| `customerTrust.listTagCategories` | `vanta.api.customerTrust.listTagCategories` | `read` | List tag categories |
| `customerTrust.removeTagCategoryProductContext` | `vanta.api.customerTrust.removeTagCategoryProductContext` | `destructive` | Disable tag category for product context |
| `customerTrust.updateAccount` | `vanta.api.customerTrust.updateAccount` | `destructive` | Update customer trust account |
| `customerTrust.updateQuestionnaire` | `vanta.api.customerTrust.updateQuestionnaire` | `write` | Update questionnaire |
| `customerTrust.updateQuestionnaireResponseContent` | `vanta.api.customerTrust.updateQuestionnaireResponseContent` | `write` | Update questionnaire response content |
| `customerTrust.updateQuestionnaireResponseOwner` | `vanta.api.customerTrust.updateQuestionnaireResponseOwner` | `write` | Update questionnaire response owner |
| `discoveredVendors.addToManaged` | `vanta.api.discoveredVendors.addToManaged` | `write` | Adds a discovered vendor to managed vendor by ID |
| `discoveredVendors.list` | `vanta.api.discoveredVendors.list` | `read` | List discovered vendors |
| `discoveredVendors.listAccounts` | `vanta.api.discoveredVendors.listAccounts` | `read` | List of discovered vendor accounts |
| `documents.create` | `vanta.api.documents.create` | `write` | Create a custom document |
| `documents.createLink` | `vanta.api.documents.createLink` | `write` | Create document link |
| `documents.delete` | `vanta.api.documents.delete` | `destructive` | Delete document by ID |
| `documents.deleteFile` | `vanta.api.documents.deleteFile` | `destructive` | Delete file for a document |
| `documents.deleteLink` | `vanta.api.documents.deleteLink` | `destructive` | Remove document link |
| `documents.evaluateDocument` | `vanta.api.documents.evaluateDocument` | `destructive` | Evaluate document evidence |
| `documents.get` | `vanta.api.documents.get` | `read` | Get document by ID |
| `documents.getDraftEvaluation` | `vanta.api.documents.getDraftEvaluation` | `read` | Get document evaluation |
| `documents.getUploadedFileMedia` | `vanta.api.documents.getUploadedFileMedia` | `read` | Download file for document |
| `documents.list` | `vanta.api.documents.list` | `read` | List documents |
| `documents.listControls` | `vanta.api.documents.listControls` | `read` | List document's controls |
| `documents.listFiles` | `vanta.api.documents.listFiles` | `read` | List document's uploads |
| `documents.listLinks` | `vanta.api.documents.listLinks` | `read` | List document's links |
| `documents.setOwner` | `vanta.api.documents.setOwner` | `write` | Set document owner |
| `documents.submitCollection` | `vanta.api.documents.submitCollection` | `destructive` | Submit document collection |
| `documents.uploadFile` | `vanta.api.documents.uploadFile` | `write` | Upload file for document |
| `eventLogs.list` | `vanta.api.eventLogs.list` | `read` | List event logs |
| `fourthParties.list` | `vanta.api.fourthParties.list` | `read` | List fourth parties |
| `fourthParties.listVendors` | `vanta.api.fourthParties.listVendors` | `read` | List fourth party vendors |
| `frameworks.createControlsExport` | `vanta.api.frameworks.createControlsExport` | `destructive` | Create framework controls export |
| `frameworks.deleteCustomFramework` | `vanta.api.frameworks.deleteCustomFramework` | `destructive` | Delete a custom framework |
| `frameworks.get` | `vanta.api.frameworks.get` | `read` | Get framework by ID |
| `frameworks.getControlsExport` | `vanta.api.frameworks.getControlsExport` | `read` | Get framework controls export status |
| `frameworks.list` | `vanta.api.frameworks.list` | `read` | List available frameworks |
| `frameworks.listControls` | `vanta.api.frameworks.listControls` | `read` | List a framework's controls |
| `frameworks.reactivateFramework` | `vanta.api.frameworks.reactivateFramework` | `destructive` | Reactivate a snoozed framework |
| `frameworks.setVariant` | `vanta.api.frameworks.setVariant` | `destructive` | Set framework control sets |
| `frameworks.snoozeFramework` | `vanta.api.frameworks.snoozeFramework` | `write` | Snooze a framework |
| `groups.addPeopleToGroup` | `vanta.api.groups.addPeopleToGroup` | `destructive` | Add people to group |
| `groups.addPersonToGroup` | `vanta.api.groups.addPersonToGroup` | `destructive` | Add person to a group |
| `groups.create` | `vanta.api.groups.create` | `destructive` | Create group |
| `groups.delete` | `vanta.api.groups.delete` | `destructive` | Delete group |
| `groups.get` | `vanta.api.groups.get` | `read` | Get group by ID |
| `groups.getMembers` | `vanta.api.groups.getMembers` | `read` | List people in a group |
| `groups.getTaskRequirementSet` | `vanta.api.groups.getTaskRequirementSet` | `read` | Get group task requirement set |
| `groups.importIdpGroups` | `vanta.api.groups.importIdpGroups` | `destructive` | Import IdP groups |
| `groups.list` | `vanta.api.groups.list` | `read` | List groups |
| `groups.listImportableIdpGroups` | `vanta.api.groups.listImportableIdpGroups` | `read` | List importable IdP groups |
| `groups.removePeopleFromGroup` | `vanta.api.groups.removePeopleFromGroup` | `destructive` | Remove people from group |
| `groups.removePersonFromGroup` | `vanta.api.groups.removePersonFromGroup` | `destructive` | Remove person from a group |
| `groups.update` | `vanta.api.groups.update` | `destructive` | Update group |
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
| `knowledgeBase.createAnswerLibraryEntry` | `vanta.api.knowledgeBase.createAnswerLibraryEntry` | `write` | Create Answer Library entry |
| `knowledgeBase.createDocumentResource` | `vanta.api.knowledgeBase.createDocumentResource` | `write` | Create document resource |
| `knowledgeBase.createWebpageResource` | `vanta.api.knowledgeBase.createWebpageResource` | `destructive` | Create webpage resource |
| `knowledgeBase.deleteAnswerLibraryEntry` | `vanta.api.knowledgeBase.deleteAnswerLibraryEntry` | `destructive` | Delete Answer Library entry |
| `knowledgeBase.deleteResource` | `vanta.api.knowledgeBase.deleteResource` | `destructive` | Delete Knowledge Base resource |
| `knowledgeBase.getAnswerLibraryEntry` | `vanta.api.knowledgeBase.getAnswerLibraryEntry` | `read` | Get Answer Library entry |
| `knowledgeBase.getResource` | `vanta.api.knowledgeBase.getResource` | `read` | Get Knowledge Base resource |
| `knowledgeBase.listAnswerLibraryEntries` | `vanta.api.knowledgeBase.listAnswerLibraryEntries` | `read` | List Answer Library entries |
| `knowledgeBase.listResources` | `vanta.api.knowledgeBase.listResources` | `read` | List Knowledge Base resources |
| `knowledgeBase.replaceDocumentResourceFile` | `vanta.api.knowledgeBase.replaceDocumentResourceFile` | `destructive` | Replace document resource file |
| `knowledgeBase.updateAnswerLibraryEntry` | `vanta.api.knowledgeBase.updateAnswerLibraryEntry` | `write` | Update Answer Library entry |
| `knowledgeBase.updateDocumentResource` | `vanta.api.knowledgeBase.updateDocumentResource` | `write` | Update document resource |
| `knowledgeBase.updateWebpageResource` | `vanta.api.knowledgeBase.updateWebpageResource` | `destructive` | Update webpage resource |
| `knowledgeBase.verifyAnswerLibraryEntry` | `vanta.api.knowledgeBase.verifyAnswerLibraryEntry` | `write` | Verify Answer Library entry |
| `knowledgeBase.verifyResource` | `vanta.api.knowledgeBase.verifyResource` | `write` | Verify Knowledge Base resource |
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
| `personnelNotificationSettings.updateSettings` | `vanta.api.personnelNotificationSettings.updateSettings` | `write` | Update personnel notification settings |
| `policies.get` | `vanta.api.policies.get` | `read` | Get policy by ID |
| `policies.list` | `vanta.api.policies.list` | `read` | List policies |
| `programScopes.get` | `vanta.api.programScopes.get` | `read` | Get program scope by ID |
| `programScopes.list` | `vanta.api.programScopes.list` | `read` | List program scopes |
| `riskRegisters.get` | `vanta.api.riskRegisters.get` | `read` | Get risk register by ID |
| `riskRegisters.list` | `vanta.api.riskRegisters.list` | `read` | List risk registers |
| `riskScenarios.addAccountMappings` | `vanta.api.riskScenarios.addAccountMappings` | `write` | Bulk add account mappings |
| `riskScenarios.addCustomAssetMappings` | `vanta.api.riskScenarios.addCustomAssetMappings` | `write` | Bulk add custom asset mappings |
| `riskScenarios.addEnterpriseRiskMappings` | `vanta.api.riskScenarios.addEnterpriseRiskMappings` | `write` | Bulk add enterprise risk mappings |
| `riskScenarios.addIntegrationMappings` | `vanta.api.riskScenarios.addIntegrationMappings` | `write` | Bulk add integration mappings |
| `riskScenarios.addIssueMappings` | `vanta.api.riskScenarios.addIssueMappings` | `write` | Bulk add issue mappings |
| `riskScenarios.addVendorFindingMappings` | `vanta.api.riskScenarios.addVendorFindingMappings` | `write` | Bulk add vendor finding mappings |
| `riskScenarios.archive` | `vanta.api.riskScenarios.archive` | `write` | Archive risk scenario |
| `riskScenarios.cancelRiskScenarioApprovalRequest` | `vanta.api.riskScenarios.cancelRiskScenarioApprovalRequest` | `destructive` | Cancel risk scenario approval request |
| `riskScenarios.create` | `vanta.api.riskScenarios.create` | `write` | Create risk scenario |
| `riskScenarios.createControl` | `vanta.api.riskScenarios.createControl` | `write` | Add a control to a risk scenario |
| `riskScenarios.deleteControl` | `vanta.api.riskScenarios.deleteControl` | `destructive` | Remove a control from a risk scenario |
| `riskScenarios.get` | `vanta.api.riskScenarios.get` | `read` | Get risk scenario by ID |
| `riskScenarios.list` | `vanta.api.riskScenarios.list` | `read` | List risk scenarios |
| `riskScenarios.listAccountMappings` | `vanta.api.riskScenarios.listAccountMappings` | `read` | List accounts mapped to a risk scenario |
| `riskScenarios.listControls` | `vanta.api.riskScenarios.listControls` | `read` | List risk scenario controls |
| `riskScenarios.listCustomAssetMappings` | `vanta.api.riskScenarios.listCustomAssetMappings` | `read` | List custom assets mapped to a risk scenario |
| `riskScenarios.listEnterpriseRiskMappings` | `vanta.api.riskScenarios.listEnterpriseRiskMappings` | `read` | List the enterprise risks mapped to a risk scenario |
| `riskScenarios.listIntegrationMappings` | `vanta.api.riskScenarios.listIntegrationMappings` | `read` | List integrations mapped to a risk scenario |
| `riskScenarios.listIssueMappings` | `vanta.api.riskScenarios.listIssueMappings` | `read` | List issues mapped to a risk scenario |
| `riskScenarios.listVendorFindingMappings` | `vanta.api.riskScenarios.listVendorFindingMappings` | `read` | List vendor findings mapped to a risk scenario |
| `riskScenarios.removeAccountMappings` | `vanta.api.riskScenarios.removeAccountMappings` | `destructive` | Bulk remove account mappings |
| `riskScenarios.removeCustomAssetMappings` | `vanta.api.riskScenarios.removeCustomAssetMappings` | `destructive` | Bulk remove custom asset mappings |
| `riskScenarios.removeEnterpriseRiskMappings` | `vanta.api.riskScenarios.removeEnterpriseRiskMappings` | `destructive` | Bulk remove enterprise risk mappings |
| `riskScenarios.removeIntegrationMappings` | `vanta.api.riskScenarios.removeIntegrationMappings` | `destructive` | Bulk remove integration mappings |
| `riskScenarios.removeIssueMappings` | `vanta.api.riskScenarios.removeIssueMappings` | `destructive` | Bulk remove issue mappings |
| `riskScenarios.removeVendorFindingMappings` | `vanta.api.riskScenarios.removeVendorFindingMappings` | `destructive` | Bulk remove vendor finding mappings |
| `riskScenarios.submitRiskForApproval` | `vanta.api.riskScenarios.submitRiskForApproval` | `destructive` | Submit risk scenario for approval |
| `riskScenarios.update` | `vanta.api.riskScenarios.update` | `write` | Update risk scenario |
| `riskScenarios.updateControl` | `vanta.api.riskScenarios.updateControl` | `write` | Change a risk scenario control's controlType |
| `riskSettings.list` | `vanta.api.riskSettings.list` | `read` | Get risk settings |
| `riskTasks.completeRiskTask` | `vanta.api.riskTasks.completeRiskTask` | `write` | Complete a risk task |
| `riskTasks.get` | `vanta.api.riskTasks.get` | `read` | Get risk task by ID |
| `riskTasks.list` | `vanta.api.riskTasks.list` | `read` | List risk tasks |
| `riskTasks.reopenRiskTask` | `vanta.api.riskTasks.reopenRiskTask` | `write` | Reopen a risk task |
| `riskTasks.update` | `vanta.api.riskTasks.update` | `write` | Update a risk task |
| `slaSettings.list` | `vanta.api.slaSettings.list` | `read` | List SLA settings |
| `taskRequirementSets.create` | `vanta.api.taskRequirementSets.create` | `write` | Create task requirement set |
| `taskRequirementSets.createCustomRequirement` | `vanta.api.taskRequirementSets.createCustomRequirement` | `write` | Create custom requirement |
| `taskRequirementSets.get` | `vanta.api.taskRequirementSets.get` | `read` | Get task requirement set by ID |
| `taskRequirementSets.list` | `vanta.api.taskRequirementSets.list` | `read` | List task requirement sets |
| `taskRequirementSets.listCustomRequirements` | `vanta.api.taskRequirementSets.listCustomRequirements` | `read` | List custom requirements |
| `taskRequirementSets.updateCustomRequirement` | `vanta.api.taskRequirementSets.updateCustomRequirement` | `write` | Update custom requirement |
| `taskRequirementSets.updateDetails` | `vanta.api.taskRequirementSets.updateDetails` | `write` | Update task requirement set details |
| `taskRequirementSets.updateRequirements` | `vanta.api.taskRequirementSets.updateRequirements` | `destructive` | Update task requirement set requirements |
| `tests.deactivateTestEntity` | `vanta.api.tests.deactivateTestEntity` | `destructive` | Deactivate test entity |
| `tests.get` | `vanta.api.tests.get` | `read` | Get test by ID |
| `tests.getEntities` | `vanta.api.tests.getEntities` | `read` | Get test entities by test ID |
| `tests.list` | `vanta.api.tests.list` | `read` | List tests |
| `tests.reactivateTestEntity` | `vanta.api.tests.reactivateTestEntity` | `destructive` | Reactivate test entity |
| `trustCenters.addControlCategory` | `vanta.api.trustCenters.addControlCategory` | `destructive` | Add Trust Center control category |
| `trustCenters.addControlTo` | `vanta.api.trustCenters.addControlTo` | `destructive` | Add Trust Center control |
| `trustCenters.addFaqCategory` | `vanta.api.trustCenters.addFaqCategory` | `destructive` | Add Trust Center FAQ category |
| `trustCenters.addResourceCategory` | `vanta.api.trustCenters.addResourceCategory` | `destructive` | Add Trust Center resource category |
| `trustCenters.addViewer` | `vanta.api.trustCenters.addViewer` | `destructive` | Add Trust Center viewer |
| `trustCenters.approveAccessRequest` | `vanta.api.trustCenters.approveAccessRequest` | `destructive` | Approve Trust Center access request |
| `trustCenters.bulkAddTagsToControls` | `vanta.api.trustCenters.bulkAddTagsToControls` | `destructive` | Bulk add tags to Trust Center controls |
| `trustCenters.bulkRemoveTagsFromControls` | `vanta.api.trustCenters.bulkRemoveTagsFromControls` | `destructive` | Bulk remove tags from Trust Center controls |
| `trustCenters.createComplianceFramework` | `vanta.api.trustCenters.createComplianceFramework` | `destructive` | Create Trust Center compliance framework |
| `trustCenters.createFaq` | `vanta.api.trustCenters.createFaq` | `destructive` | Create Trust Center FAQ |
| `trustCenters.createResource` | `vanta.api.trustCenters.createResource` | `destructive` | Create Trust Center document |
| `trustCenters.createSubprocessor` | `vanta.api.trustCenters.createSubprocessor` | `destructive` | Create Trust Center subprocessor |
| `trustCenters.createSubscriber` | `vanta.api.trustCenters.createSubscriber` | `destructive` | Create Trust Center subscriber |
| `trustCenters.createSubscriberGroup` | `vanta.api.trustCenters.createSubscriberGroup` | `destructive` | Create Trust Center subscriber group |
| `trustCenters.createUpdate` | `vanta.api.trustCenters.createUpdate` | `destructive` | Create Trust Center update |
| `trustCenters.deleteComplianceFramework` | `vanta.api.trustCenters.deleteComplianceFramework` | `destructive` | Delete Trust Center compliance framework |
| `trustCenters.deleteControl` | `vanta.api.trustCenters.deleteControl` | `destructive` | Delete Trust Center control |
| `trustCenters.deleteControlCategory` | `vanta.api.trustCenters.deleteControlCategory` | `destructive` | Delete Trust Center control category |
| `trustCenters.deleteFaq` | `vanta.api.trustCenters.deleteFaq` | `destructive` | Delete Trust Center FAQ |
| `trustCenters.deleteFaqCategory` | `vanta.api.trustCenters.deleteFaqCategory` | `destructive` | Delete Trust Center FAQ category |
| `trustCenters.deleteResource` | `vanta.api.trustCenters.deleteResource` | `destructive` | Delete Trust Center document |
| `trustCenters.deleteResourceCategory` | `vanta.api.trustCenters.deleteResourceCategory` | `destructive` | Delete Trust Center resource category |
| `trustCenters.deleteSubprocessor` | `vanta.api.trustCenters.deleteSubprocessor` | `destructive` | Delete Trust Center subprocessor |
| `trustCenters.deleteSubscriber` | `vanta.api.trustCenters.deleteSubscriber` | `destructive` | Delete Trust Center subscriber |
| `trustCenters.deleteSubscriberGroup` | `vanta.api.trustCenters.deleteSubscriberGroup` | `destructive` | Delete Trust Center subscriber group |
| `trustCenters.deleteUpdate` | `vanta.api.trustCenters.deleteUpdate` | `destructive` | Delete Trust Center update |
| `trustCenters.denyAccessRequest` | `vanta.api.trustCenters.denyAccessRequest` | `destructive` | Deny Trust Center access request |
| `trustCenters.get` | `vanta.api.trustCenters.get` | `read` | Get Trust Center |
| `trustCenters.getAccessRequest` | `vanta.api.trustCenters.getAccessRequest` | `read` | Get Trust Center access request |
| `trustCenters.getChatbotConversationMessages` | `vanta.api.trustCenters.getChatbotConversationMessages` | `read` | Get Trust Center chatbot conversation messages |
| `trustCenters.getControl` | `vanta.api.trustCenters.getControl` | `read` | Get Trust Center control |
| `trustCenters.getControlCategories` | `vanta.api.trustCenters.getControlCategories` | `read` | List Trust Center control categories |
| `trustCenters.getControlCategory` | `vanta.api.trustCenters.getControlCategory` | `read` | Get Trust Center control category |
| `trustCenters.getFaq` | `vanta.api.trustCenters.getFaq` | `read` | Get Trust Center FAQ |
| `trustCenters.getResource` | `vanta.api.trustCenters.getResource` | `read` | Get Trust Center document |
| `trustCenters.getResourceMedia` | `vanta.api.trustCenters.getResourceMedia` | `read` | Get uploaded media for Trust Center document |
| `trustCenters.getSubprocessor` | `vanta.api.trustCenters.getSubprocessor` | `read` | Get Trust Center subprocessor |
| `trustCenters.getSubscriber` | `vanta.api.trustCenters.getSubscriber` | `read` | Get Trust Center subscriber |
| `trustCenters.getSubscriberGroup` | `vanta.api.trustCenters.getSubscriberGroup` | `read` | Get Trust Center subscriber group |
| `trustCenters.getUpdate` | `vanta.api.trustCenters.getUpdate` | `read` | Get Trust Center update |
| `trustCenters.getViewer` | `vanta.api.trustCenters.getViewer` | `read` | Get Trust Center viewer |
| `trustCenters.listAccessRequests` | `vanta.api.trustCenters.listAccessRequests` | `read` | List Trust Center access requests |
| `trustCenters.listActivityEvents` | `vanta.api.trustCenters.listActivityEvents` | `read` | List Trust Center viewer activity events |
| `trustCenters.listChatbotConversations` | `vanta.api.trustCenters.listChatbotConversations` | `read` | List Trust Center chatbot conversations |
| `trustCenters.listComplianceFrameworks` | `vanta.api.trustCenters.listComplianceFrameworks` | `read` | List Trust Center compliance frameworks |
| `trustCenters.listControls` | `vanta.api.trustCenters.listControls` | `read` | List Trust Center controls |
| `trustCenters.listDataCollected` | `vanta.api.trustCenters.listDataCollected` | `read` | List Trust Center data collected |
| `trustCenters.listFaqCategories` | `vanta.api.trustCenters.listFaqCategories` | `read` | List Trust Center FAQ categories |
| `trustCenters.listFaqs` | `vanta.api.trustCenters.listFaqs` | `read` | List Trust Center FAQs |
| `trustCenters.listHistoricalAccessRequests` | `vanta.api.trustCenters.listHistoricalAccessRequests` | `read` | List historical Trust Center access requests |
| `trustCenters.listResourceCategories` | `vanta.api.trustCenters.listResourceCategories` | `read` | List Trust Center resource categories |
| `trustCenters.listResources` | `vanta.api.trustCenters.listResources` | `read` | List Trust Center resources |
| `trustCenters.listSubprocessors` | `vanta.api.trustCenters.listSubprocessors` | `read` | List Trust Center subprocessors |
| `trustCenters.listSubscriberGroups` | `vanta.api.trustCenters.listSubscriberGroups` | `read` | List Trust Center subscriber groups |
| `trustCenters.listSubscribers` | `vanta.api.trustCenters.listSubscribers` | `read` | List Trust Center subscribers |
| `trustCenters.listUpdates` | `vanta.api.trustCenters.listUpdates` | `read` | List Trust Center updates |
| `trustCenters.listVideos` | `vanta.api.trustCenters.listVideos` | `read` | List Trust Center videos |
| `trustCenters.listViewers` | `vanta.api.trustCenters.listViewers` | `read` | List Trust Center viewers |
| `trustCenters.removeViewer` | `vanta.api.trustCenters.removeViewer` | `destructive` | Remove Trust Center viewer |
| `trustCenters.sendNotificationsToAllSubscribers` | `vanta.api.trustCenters.sendNotificationsToAllSubscribers` | `destructive` | Send Trust Center update notifications to all subscribers |
| `trustCenters.sendUpdateNotifications` | `vanta.api.trustCenters.sendUpdateNotifications` | `destructive` | Send Trust Center update notifications to specific subscribers |
| `trustCenters.sendViewerInviteReminder` | `vanta.api.trustCenters.sendViewerInviteReminder` | `destructive` | Send Trust Center viewer invite reminder |
| `trustCenters.update` | `vanta.api.trustCenters.update` | `destructive` | Update Trust Center |
| `trustCenters.updateComplianceFramework` | `vanta.api.trustCenters.updateComplianceFramework` | `destructive` | Update Trust Center compliance framework |
| `trustCenters.updateControlCategory` | `vanta.api.trustCenters.updateControlCategory` | `destructive` | Update Trust Center control category |
| `trustCenters.updateControlsInCategory` | `vanta.api.trustCenters.updateControlsInCategory` | `destructive` | Bulk edit controls in a category |
| `trustCenters.updateFaq` | `vanta.api.trustCenters.updateFaq` | `destructive` | Update Trust Center FAQ |
| `trustCenters.updateFaqCategory` | `vanta.api.trustCenters.updateFaqCategory` | `destructive` | Update Trust Center FAQ category |
| `trustCenters.updateResource` | `vanta.api.trustCenters.updateResource` | `destructive` | Update Trust Center document |
| `trustCenters.updateResourceCategory` | `vanta.api.trustCenters.updateResourceCategory` | `destructive` | Update Trust Center resource category |
| `trustCenters.updateSubprocessor` | `vanta.api.trustCenters.updateSubprocessor` | `destructive` | Update Trust Center subprocessor |
| `trustCenters.updateSubscriberGroup` | `vanta.api.trustCenters.updateSubscriberGroup` | `destructive` | Edit Trust Center subscriber group |
| `trustCenters.updateUpdate` | `vanta.api.trustCenters.updateUpdate` | `destructive` | Update Trust Center update |
| `trustCenters.updateViewer` | `vanta.api.trustCenters.updateViewer` | `destructive` | Update Trust Center viewer |
| `trustCenters.uploadComplianceFrameworkBadge` | `vanta.api.trustCenters.uploadComplianceFrameworkBadge` | `destructive` | Upload Trust Center compliance framework badge |
| `trustCenters.uploadFavicon` | `vanta.api.trustCenters.uploadFavicon` | `destructive` | Upload Trust Center favicon |
| `trustCenters.upsertControlCategoriesOrder` | `vanta.api.trustCenters.upsertControlCategoriesOrder` | `destructive` | Reorder Trust Center control categories |
| `trustCenters.upsertControlsInCategoryOrder` | `vanta.api.trustCenters.upsertControlsInCategoryOrder` | `destructive` | Reorder controls in a Trust Center control category |
| `trustCenters.upsertDataCollected` | `vanta.api.trustCenters.upsertDataCollected` | `destructive` | Set Trust Center data collected |
| `trustCenters.upsertGroupsForSubscriber` | `vanta.api.trustCenters.upsertGroupsForSubscriber` | `destructive` | Set groups for a Trust Center subscriber |
| `trustCenters.upsertResourceCategoriesOrder` | `vanta.api.trustCenters.upsertResourceCategoriesOrder` | `destructive` | Reorder Trust Center resource categories |
| `trustCenters.upsertVideos` | `vanta.api.trustCenters.upsertVideos` | `destructive` | Set Trust Center videos |
| `users.deactivateUsers` | `vanta.api.users.deactivateUsers` | `destructive` | Deactivate users |
| `users.get` | `vanta.api.users.get` | `read` | Get user by ID |
| `users.list` | `vanta.api.users.list` | `read` | List active users |
| `vendorAlerts.get` | `vanta.api.vendorAlerts.get` | `read` | Get vendor alert |
| `vendorAlerts.list` | `vanta.api.vendorAlerts.list` | `read` | List vendor alerts |
| `vendorAlerts.update` | `vanta.api.vendorAlerts.update` | `write` | Update vendor alerts |
| `vendorAlertSettings.list` | `vanta.api.vendorAlertSettings.list` | `read` | Get vendor alert settings |
| `vendorAlertSettings.update` | `vanta.api.vendorAlertSettings.update` | `write` | Update vendor alert settings |
| `vendorAssessmentTypes.get` | `vanta.api.vendorAssessmentTypes.get` | `read` | Get assessment type by ID |
| `vendorAssessmentTypes.getRules` | `vanta.api.vendorAssessmentTypes.getRules` | `read` | Get assessment type rules |
| `vendorAssessmentTypes.list` | `vanta.api.vendorAssessmentTypes.list` | `read` | List assessment types |
| `vendorCategories.create` | `vanta.api.vendorCategories.create` | `write` | Create vendor category |
| `vendorCategories.delete` | `vanta.api.vendorCategories.delete` | `destructive` | Delete vendor category |
| `vendorCategories.get` | `vanta.api.vendorCategories.get` | `read` | Get vendor category by ID |
| `vendorCategories.list` | `vanta.api.vendorCategories.list` | `read` | List vendor categories |
| `vendorCategories.update` | `vanta.api.vendorCategories.update` | `write` | Update vendor category |
| `vendorCustomFields.list` | `vanta.api.vendorCustomFields.list` | `read` | List vendor custom field definitions |
| `vendorDocumentTypes.list` | `vanta.api.vendorDocumentTypes.list` | `read` | List vendor document types |
| `vendorQuestionnaires.list` | `vanta.api.vendorQuestionnaires.list` | `read` | List vendor questionnaires |
| `vendorRiskAttributes.list` | `vanta.api.vendorRiskAttributes.list` | `read` | List vendor risk attributes |
| `vendors.create` | `vanta.api.vendors.create` | `write` | Create a vendor |
| `vendors.createFinding` | `vanta.api.vendors.createFinding` | `write` | Add a vendor finding |
| `vendors.delete` | `vanta.api.vendors.delete` | `destructive` | Delete vendor by ID |
| `vendors.deleteFinding` | `vanta.api.vendors.deleteFinding` | `destructive` | Delete finding by ID |
| `vendors.deleteSecurityReviewDocument` | `vanta.api.vendors.deleteSecurityReviewDocument` | `destructive` | Delete a security review document by ID |
| `vendors.get` | `vanta.api.vendors.get` | `read` | Get vendor by ID |
| `vendors.getAssessment` | `vanta.api.vendors.getAssessment` | `read` | Get assessment by ID |
| `vendors.getExternalFinding` | `vanta.api.vendors.getExternalFinding` | `read` | Get vendor external finding |
| `vendors.getSecurityReview` | `vanta.api.vendors.getSecurityReview` | `read` | Get security review by ID |
| `vendors.getSecurityReviewDocuments` | `vanta.api.vendors.getSecurityReviewDocuments` | `read` | List security review documents |
| `vendors.inviteToAssessment` | `vanta.api.vendors.inviteToAssessment` | `destructive` | Invite vendor contacts to assessment |
| `vendors.list` | `vanta.api.vendors.list` | `read` | List vendors |
| `vendors.listAssessmentQuestions` | `vanta.api.vendors.listAssessmentQuestions` | `read` | List assessment questions with answers |
| `vendors.listAssessments` | `vanta.api.vendors.listAssessments` | `read` | List assessments by vendor ID |
| `vendors.listDocuments` | `vanta.api.vendors.listDocuments` | `read` | List vendor documents |
| `vendors.listExternalFindings` | `vanta.api.vendors.listExternalFindings` | `read` | List vendor external findings |
| `vendors.listFindings` | `vanta.api.vendors.listFindings` | `read` | List vendor findings |
| `vendors.listFourthParties` | `vanta.api.vendors.listFourthParties` | `read` | List vendor fourth parties |
| `vendors.listSecurityReviews` | `vanta.api.vendors.listSecurityReviews` | `read` | List security reviews by vendor ID |
| `vendors.removeEngagement` | `vanta.api.vendors.removeEngagement` | `destructive` | Remove vendor engagement |
| `vendors.setEngagement` | `vanta.api.vendors.setEngagement` | `destructive` | Set vendor engagement |
| `vendors.setStatus` | `vanta.api.vendors.setStatus` | `write` | Set vendor status |
| `vendors.startAssessment` | `vanta.api.vendors.startAssessment` | `destructive` | Start assessment |
| `vendors.update` | `vanta.api.vendors.update` | `write` | Update vendor by ID |
| `vendors.updateFinding` | `vanta.api.vendors.updateFinding` | `write` | Update vendor finding |
| `vendors.uploadDocumentForAssessment` | `vanta.api.vendors.uploadDocumentForAssessment` | `destructive` | Add document to assessment |
| `vendors.uploadDocumentForSecurityReview` | `vanta.api.vendors.uploadDocumentForSecurityReview` | `write` | Add document to security review |
| `vendors.uploadDocumentToVendor` | `vanta.api.vendors.uploadDocumentToVendor` | `write` | Add document to a vendor |
| `vendorSecurityIncidentAlerts.get` | `vanta.api.vendorSecurityIncidentAlerts.get` | `read` | Get vendor security incident alert by ID |
| `vendorSecurityIncidentAlerts.list` | `vanta.api.vendorSecurityIncidentAlerts.list` | `read` | List vendor security incident alerts |
| `vendorSecurityIncidentAlerts.update` | `vanta.api.vendorSecurityIncidentAlerts.update` | `write` | Update vendor security incident alerts |
| `vulnerabilities.deactivateVulnerabilities` | `vanta.api.vulnerabilities.deactivateVulnerabilities` | `destructive` | Deactivate vulnerability monitoring for a vulnerability |
| `vulnerabilities.get` | `vanta.api.vulnerabilities.get` | `read` | Get vulnerability by ID |
| `vulnerabilities.list` | `vanta.api.vulnerabilities.list` | `read` | Get vulnerabilities |
| `vulnerabilities.reactivateVulnerabilities` | `vanta.api.vulnerabilities.reactivateVulnerabilities` | `destructive` | Reactivate vulnerability monitoring |
| `vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `vanta.api.vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `write` | Acknowledge SLA miss |
| `vulnerabilityRemediations.list` | `vanta.api.vulnerabilityRemediations.list` | `read` | List vulnerability remediations |
| `vulnerableAssets.get` | `vanta.api.vulnerableAssets.get` | `read` | Get vulnerable asset by ID |
| `vulnerableAssets.list` | `vanta.api.vulnerableAssets.list` | `read` | List assets associated with vulnerabilities |

## Auth

Client secret from a Manage Vanta application.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vanta

## License

Apache-2.0
