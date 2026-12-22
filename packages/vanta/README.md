# @corsair-dev/vanta

Manage Vanta controls, risks, evidence, trust center requests, people, vendors and security issues.

## Install

```bash
pnpm add @corsair-dev/vanta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businessUnits.get` | `vanta.api.businessUnits.get` | `read` | Get a business unit by ID. |
| `businessUnits.list` | `vanta.api.businessUnits.list` | `read` | Lists the business units for your organization. |
| `contracts.delete` | `vanta.api.contracts.delete` | `destructive` | Delete a contract by ID. |
| `contracts.get` | `vanta.api.contracts.get` | `read` | Get a contract by ID. |
| `contracts.list` | `vanta.api.contracts.list` | `read` | List contracts, paginated. |
| `contracts.upload` | `vanta.api.contracts.upload` | `write` | Upload a contract. |
| `controls.addDocumentToControl` | `vanta.api.controls.addDocumentToControl` | `write` | Add a document to a control. |
| `controls.addFromLibrary` | `vanta.api.controls.addFromLibrary` | `write` | Add a control from the Vanta library to your organization's controls. |
| `controls.addTestToControl` | `vanta.api.controls.addTestToControl` | `write` | Add a control to test mapping. |
| `controls.createCustomControl` | `vanta.api.controls.createCustomControl` | `write` | Create a custom control. |
| `controls.delete` | `vanta.api.controls.delete` | `destructive` | Deactivates a custom or Vanta control. |
| `controls.deleteDocument` | `vanta.api.controls.deleteDocument` | `destructive` | Remove a document by ID from a control. |
| `controls.deleteTest` | `vanta.api.controls.deleteTest` | `destructive` | Remove a control from test mapping. |
| `controls.get` | `vanta.api.controls.get` | `read` | Get a control by an ID. |
| `controls.list` | `vanta.api.controls.list` | `read` | List controls. |
| `controls.listDeactivatedControls` | `vanta.api.controls.listDeactivatedControls` | `read` | List deactivated Vanta controls (previously known as the controls library). |
| `controls.listDocuments` | `vanta.api.controls.listDocuments` | `read` | List a control's documents. |
| `controls.listTests` | `vanta.api.controls.listTests` | `read` | List a control's tests. |
| `controls.setOwner` | `vanta.api.controls.setOwner` | `write` | Assign a control to a user or remove an owner from a control. |
| `controls.updateMetadata` | `vanta.api.controls.updateMetadata` | `write` | Update a control's metadata. |
| `customAssets.list` | `vanta.api.customAssets.list` | `read` | List custom inventory assets, excluding deleted assets, newest first. |
| `customerTrust.addTagCategoryProductContext` | `vanta.api.customerTrust.addTagCategoryProductContext` | `write` | Enables a tag category for a product context (e.g. |
| `customerTrust.approveQuestionnaire` | `vanta.api.customerTrust.approveQuestionnaire` | `destructive` | Mark a questionnaire as APPROVED and optionally provide a statusChangeMessage. |
| `customerTrust.completeQuestionnaire` | `vanta.api.customerTrust.completeQuestionnaire` | `destructive` | Complete a questionnaire and optionally sync approved answers to the answer library. |
| `customerTrust.createAccount` | `vanta.api.customerTrust.createAccount` | `destructive` | Create a new customer trust account. |
| `customerTrust.createDeletionRequest` | `vanta.api.customerTrust.createDeletionRequest` | `destructive` | Submit a Right to Be Forgotten (RTBF) data deletion request for the specified email address. |
| `customerTrust.createFileQuestionnaire` | `vanta.api.customerTrust.createFileQuestionnaire` | `write` | Create a new file-based questionnaire from an uploaded file (.xlsx, .docx, .pdf). |
| `customerTrust.createQuestionnaireExport` | `vanta.api.customerTrust.createQuestionnaireExport` | `write` | Creates an asynchronous export job for a questionnaire. |
| `customerTrust.createWebsiteQuestionnaire` | `vanta.api.customerTrust.createWebsiteQuestionnaire` | `destructive` | Create a new website-based questionnaire from a portal URL. |
| `customerTrust.deleteAccount` | `vanta.api.customerTrust.deleteAccount` | `destructive` | Delete a customer trust account by ID. |
| `customerTrust.deleteQuestionnaire` | `vanta.api.customerTrust.deleteQuestionnaire` | `destructive` | Delete a questionnaire by ID. |
| `customerTrust.getAccount` | `vanta.api.customerTrust.getAccount` | `read` | Get a specific customer trust account by ID. |
| `customerTrust.getQuestionnaire` | `vanta.api.customerTrust.getQuestionnaire` | `read` | Retrieve a questionnaire by ID. |
| `customerTrust.getQuestionnaireExport` | `vanta.api.customerTrust.getQuestionnaireExport` | `read` | Retrieves the current status and result of a questionnaire export using the id received from either the createQuestionnaireExport endpoint or the v1.questionnaire.export-completed webhook payload. |
| `customerTrust.getQuestionnaireResponse` | `vanta.api.customerTrust.getQuestionnaireResponse` | `read` | Retrieve a single questionnaire response. |
| `customerTrust.getTagsForCategory` | `vanta.api.customerTrust.getTagsForCategory` | `read` | Retrieve a tag category and its associated tags by category ID. |
| `customerTrust.listAccounts` | `vanta.api.customerTrust.listAccounts` | `read` | List customer trust accounts with pagination. |
| `customerTrust.listAssignableUsers` | `vanta.api.customerTrust.listAssignableUsers` | `read` | List users who can be assigned as owner or approver on a questionnaire. |
| `customerTrust.listQuestionnaireResponses` | `vanta.api.customerTrust.listQuestionnaireResponses` | `read` | List the responses on a questionnaire. |
| `customerTrust.listQuestionnaires` | `vanta.api.customerTrust.listQuestionnaires` | `read` | List questionnaires with filtering and pagination. |
| `customerTrust.listTagCategories` | `vanta.api.customerTrust.listTagCategories` | `read` | List user-defined tag categories. |
| `customerTrust.removeTagCategoryProductContext` | `vanta.api.customerTrust.removeTagCategoryProductContext` | `destructive` | Disables a tag category for a product context. |
| `customerTrust.updateAccount` | `vanta.api.customerTrust.updateAccount` | `destructive` | Update a customer trust account by ID. |
| `customerTrust.updateQuestionnaire` | `vanta.api.customerTrust.updateQuestionnaire` | `write` | Update an existing questionnaire. |
| `customerTrust.updateQuestionnaireResponseContent` | `vanta.api.customerTrust.updateQuestionnaireResponseContent` | `write` | Update the answer content of a questionnaire response. |
| `customerTrust.updateQuestionnaireResponseOwner` | `vanta.api.customerTrust.updateQuestionnaireResponseOwner` | `write` | Reassign or clear the owner of a questionnaire response. |
| `discoveredVendors.addToManaged` | `vanta.api.discoveredVendors.addToManaged` | `write` | Add a discovered vendor to managed vendor. |
| `discoveredVendors.list` | `vanta.api.discoveredVendors.list` | `read` | List discovered vendors. |
| `discoveredVendors.listAccounts` | `vanta.api.discoveredVendors.listAccounts` | `read` | List of discovered vendor accounts. |
| `documents.create` | `vanta.api.documents.create` | `write` | Create a custom document. |
| `documents.createLink` | `vanta.api.documents.createLink` | `write` | Create a link for a document. |
| `documents.delete` | `vanta.api.documents.delete` | `destructive` | Delete a document by ID. |
| `documents.deleteFile` | `vanta.api.documents.deleteFile` | `destructive` | Delete a file for a document. |
| `documents.deleteLink` | `vanta.api.documents.deleteLink` | `destructive` | Remove a link from a document. |
| `documents.evaluateDocument` | `vanta.api.documents.evaluateDocument` | `destructive` | Request Vanta AI evaluation of all files and URLs in the document's current draft. |
| `documents.get` | `vanta.api.documents.get` | `read` | Get a document by ID. |
| `documents.getDraftEvaluation` | `vanta.api.documents.getDraftEvaluation` | `read` | Retrieve the saved evaluation summary for the document's current draft. |
| `documents.getUploadedFileMedia` | `vanta.api.documents.getUploadedFileMedia` | `read` | Download a file from a document. |
| `documents.list` | `vanta.api.documents.list` | `read` | List documents. |
| `documents.listControls` | `vanta.api.documents.listControls` | `read` | List a document's associated controls. |
| `documents.listFiles` | `vanta.api.documents.listFiles` | `read` | List the uploaded files for a document. |
| `documents.listLinks` | `vanta.api.documents.listLinks` | `read` | List the uploaded links for a document. |
| `documents.setOwner` | `vanta.api.documents.setOwner` | `write` | Assign or unassign a user to the document. |
| `documents.submitCollection` | `vanta.api.documents.submitCollection` | `destructive` | Submit document collection. |
| `documents.uploadFile` | `vanta.api.documents.uploadFile` | `write` | Upload a file for a document. |
| `eventLogs.list` | `vanta.api.eventLogs.list` | `read` | List event logs. |
| `fourthParties.list` | `vanta.api.fourthParties.list` | `read` | Lists fourth parties ordered by dependent vendor count, highest first. |
| `fourthParties.listVendors` | `vanta.api.fourthParties.listVendors` | `read` | Lists the vendors that depend on a fourth party, ordered by vendor name, optionally filtered by inherent and residual risk with AND semantics. |
| `frameworks.createControlsExport` | `vanta.api.frameworks.createControlsExport` | `write` | Starts a controls CSV export for a framework enabled in your organization. |
| `frameworks.deleteCustomFramework` | `vanta.api.frameworks.deleteCustomFramework` | `destructive` | Deletes a custom framework and its requirements and control mappings. |
| `frameworks.get` | `vanta.api.frameworks.get` | `read` | Get a framework by ID. |
| `frameworks.getControlsExport` | `vanta.api.frameworks.getControlsExport` | `read` | Checks an existing controls export without starting another job. |
| `frameworks.list` | `vanta.api.frameworks.list` | `read` | Lists frameworks in your program, or every available framework. |
| `frameworks.listControls` | `vanta.api.frameworks.listControls` | `read` | List a framework's controls. |
| `frameworks.reactivateFramework` | `vanta.api.frameworks.reactivateFramework` | `destructive` | Reactivates a snoozed framework in your organization now, instead of waiting for its snooze end date. |
| `frameworks.setVariant` | `vanta.api.frameworks.setVariant` | `destructive` | Replaces all selected control sets for an enabled, customer-selectable framework. |
| `frameworks.snoozeFramework` | `vanta.api.frameworks.snoozeFramework` | `destructive` | Suspend framework tests and notifications and mark its policies inactive. |
| `groups.addPeopleToGroup` | `vanta.api.groups.addPeopleToGroup` | `destructive` | Add people to a group. |
| `groups.addPersonToGroup` | `vanta.api.groups.addPersonToGroup` | `destructive` | Add a single person, by ID, to a group. |
| `groups.create` | `vanta.api.groups.create` | `destructive` | Creates a group. |
| `groups.delete` | `vanta.api.groups.delete` | `destructive` | Deletes a group by ID. |
| `groups.get` | `vanta.api.groups.get` | `read` | Get a group by ID. |
| `groups.getMembers` | `vanta.api.groups.getMembers` | `read` | List people in a group. |
| `groups.getTaskRequirementSet` | `vanta.api.groups.getTaskRequirementSet` | `read` | Gets the task requirement set applied to a group. |
| `groups.importIdpGroups` | `vanta.api.groups.importIdpGroups` | `destructive` | Imports groups from an identity provider. |
| `groups.list` | `vanta.api.groups.list` | `read` | Lists all groups by ID. |
| `groups.listImportableIdpGroups` | `vanta.api.groups.listImportableIdpGroups` | `read` | Lists IdP groups that are available to import. |
| `groups.removePeopleFromGroup` | `vanta.api.groups.removePeopleFromGroup` | `destructive` | Remove people from a group. |
| `groups.removePersonFromGroup` | `vanta.api.groups.removePersonFromGroup` | `destructive` | Remove a single person, by ID, from a group. |
| `groups.update` | `vanta.api.groups.update` | `destructive` | Partially updates a group. |
| `integrations.get` | `vanta.api.integrations.get` | `read` | Gets details for a specific integration by connection ID. |
| `integrations.getResource` | `vanta.api.integrations.getResource` | `read` | Gets resource by its ID. |
| `integrations.getResourceKindDetails` | `vanta.api.integrations.getResourceKindDetails` | `read` | Gets details for a specific resource type (kind) such as S3Bucket or CloudwatchLogGroup. |
| `integrations.list` | `vanta.api.integrations.list` | `read` | Lists all integrations connected to a Vanta instance. |
| `integrations.listResourceKindSummaries` | `vanta.api.integrations.listResourceKindSummaries` | `read` | Lists a connected integration's resource types (kinds) such as S3Bucket or CloudwatchLogGroup. |
| `integrations.listResources` | `vanta.api.integrations.listResources` | `read` | Lists resources for a specific integration and resource type (kind) such as S3Bucket or CloudwatchLogGroup. |
| `integrations.updateResource` | `vanta.api.integrations.updateResource` | `destructive` | Updates metadata for a specific resource such as an S3Bucket or CloudwatchLogGroup. |
| `integrations.updateResources` | `vanta.api.integrations.updateResources` | `destructive` | Updates metadata for multiple resources. |
| `issues.get` | `vanta.api.issues.get` | `read` | Get the details of an issue by its ID. |
| `issues.list` | `vanta.api.issues.list` | `read` | List issues on a domain (paginated). |
| `knowledgeBase.createAnswerLibraryEntry` | `vanta.api.knowledgeBase.createAnswerLibraryEntry` | `write` | Create an Answer Library entry. |
| `knowledgeBase.createDocumentResource` | `vanta.api.knowledgeBase.createDocumentResource` | `destructive` | Add a document to the knowledge base. Visibility and download settings can publish it to the Trust Center. |
| `knowledgeBase.createWebpageResource` | `vanta.api.knowledgeBase.createWebpageResource` | `destructive` | Create a webpage (URL-type) resource in the Trust Knowledge Base. |
| `knowledgeBase.deleteAnswerLibraryEntry` | `vanta.api.knowledgeBase.deleteAnswerLibraryEntry` | `destructive` | Delete an Answer Library entry. |
| `knowledgeBase.deleteResource` | `vanta.api.knowledgeBase.deleteResource` | `destructive` | Hard-delete a Knowledge Base resource (FILE or URL) by id. |
| `knowledgeBase.getAnswerLibraryEntry` | `vanta.api.knowledgeBase.getAnswerLibraryEntry` | `read` | Get an Answer Library entry. |
| `knowledgeBase.getResource` | `vanta.api.knowledgeBase.getResource` | `read` | Fetch a single Knowledge Base resource (FILE or URL) by id. |
| `knowledgeBase.listAnswerLibraryEntries` | `vanta.api.knowledgeBase.listAnswerLibraryEntries` | `read` | List Answer Library entries. |
| `knowledgeBase.listResources` | `vanta.api.knowledgeBase.listResources` | `read` | List Knowledge Base resources (documents and webpages) in a single paginated response. |
| `knowledgeBase.replaceDocumentResourceFile` | `vanta.api.knowledgeBase.replaceDocumentResourceFile` | `destructive` | Replace the underlying file on a document (FILE-type) resource with a new multipart upload. |
| `knowledgeBase.updateAnswerLibraryEntry` | `vanta.api.knowledgeBase.updateAnswerLibraryEntry` | `write` | Update an Answer Library entry. |
| `knowledgeBase.updateDocumentResource` | `vanta.api.knowledgeBase.updateDocumentResource` | `destructive` | Edit a document and potentially expose its contents to Trust Center visitors. |
| `knowledgeBase.updateWebpageResource` | `vanta.api.knowledgeBase.updateWebpageResource` | `destructive` | Apply a partial update to a webpage (URL-type) resource. |
| `knowledgeBase.verifyAnswerLibraryEntry` | `vanta.api.knowledgeBase.verifyAnswerLibraryEntry` | `write` | Mark an Answer Library entry as verified. |
| `knowledgeBase.verifyResource` | `vanta.api.knowledgeBase.verifyResource` | `write` | Mark a Knowledge Base resource (FILE or URL) as verified. |
| `monitoredComputers.get` | `vanta.api.monitoredComputers.get` | `read` | Returns a monitored computer by ID. |
| `monitoredComputers.list` | `vanta.api.monitoredComputers.list` | `read` | Returns a list of computers monitored by an MDM (with an integration built by Vanta) or by Vanta Device Monitor. |
| `organization.get` | `vanta.api.organization.get` | `read` | Returns the organization selected by the authenticated token. |
| `organization.getCompanyProfile` | `vanta.api.organization.getCompanyProfile` | `read` | Get company profile. |
| `organization.updateCompanyProfile` | `vanta.api.organization.updateCompanyProfile` | `destructive` | Updates the token's organization's company profile and returns it. |
| `people.clearLeaveForPerson` | `vanta.api.people.clearLeaveForPerson` | `write` | Remove leave information on a person. |
| `people.get` | `vanta.api.people.get` | `read` | Returns a person by ID. |
| `people.importReportingManagers` | `vanta.api.people.importReportingManagers` | `destructive` | Set or clear reporting managers from a multipart CSV file with employeeEmail and managerEmail columns. |
| `people.list` | `vanta.api.people.list` | `read` | Returns a list of all people. |
| `people.markAsNotPeople` | `vanta.api.people.markAsNotPeople` | `destructive` | Mark as not people. |
| `people.markAsPeople` | `vanta.api.people.markAsPeople` | `destructive` | Mark a set of accounts on the People Page as "people." As a result, these accounts will be treated as people in Vanta, and you will be able to assign them tasks and use them in tests related to your company's personnel. |
| `people.offboardPeople` | `vanta.api.people.offboardPeople` | `destructive` | Offboard a list of people. |
| `people.setLeaveForPerson` | `vanta.api.people.setLeaveForPerson` | `write` | Set leave information on a person. |
| `people.updatePerson` | `vanta.api.people.updatePerson` | `destructive` | Update a person's basic information. |
| `personnelNotificationSettings.getSettings` | `vanta.api.personnelNotificationSettings.getSettings` | `read` | Returns the organization's personnel reminder and employee-digest settings. |
| `personnelNotificationSettings.updateSettings` | `vanta.api.personnelNotificationSettings.updateSettings` | `write` | Partially updates the organization's personnel reminder and employee-digest settings. |
| `policies.get` | `vanta.api.policies.get` | `read` | Gets a policy by ID. |
| `policies.list` | `vanta.api.policies.list` | `read` | Lists all policies. |
| `programScopes.get` | `vanta.api.programScopes.get` | `read` | Get a program scope by ID. |
| `programScopes.list` | `vanta.api.programScopes.list` | `read` | Lists the program scopes for your organization. |
| `riskRegisters.get` | `vanta.api.riskRegisters.get` | `read` | Get a risk register by ID. |
| `riskRegisters.list` | `vanta.api.riskRegisters.list` | `read` | List the risk registers in this domain. |
| `riskScenarios.addAccountMappings` | `vanta.api.riskScenarios.addAccountMappings` | `write` | Link connected integration accounts using separate serviceId, accountId, and optional subunitId fields. |
| `riskScenarios.addCustomAssetMappings` | `vanta.api.riskScenarios.addCustomAssetMappings` | `write` | Link custom assets to a risk scenario. |
| `riskScenarios.addEnterpriseRiskMappings` | `vanta.api.riskScenarios.addEnterpriseRiskMappings` | `write` | Link enterprise risks to a risk scenario. |
| `riskScenarios.addIntegrationMappings` | `vanta.api.riskScenarios.addIntegrationMappings` | `write` | Link whole integrations using service IDs such as aws. |
| `riskScenarios.addIssueMappings` | `vanta.api.riskScenarios.addIssueMappings` | `write` | Link issues to a risk scenario. |
| `riskScenarios.addVendorFindingMappings` | `vanta.api.riskScenarios.addVendorFindingMappings` | `write` | Link vendor findings, deriving each finding's vendor and security review. |
| `riskScenarios.archive` | `vanta.api.riskScenarios.archive` | `write` | Archive a risk scenario. |
| `riskScenarios.cancelRiskScenarioApprovalRequest` | `vanta.api.riskScenarios.cancelRiskScenarioApprovalRequest` | `destructive` | Cancel approval request for a risk scenario. |
| `riskScenarios.create` | `vanta.api.riskScenarios.create` | `write` | Create a new risk scenario. |
| `riskScenarios.createControl` | `vanta.api.riskScenarios.createControl` | `write` | Associate a control with a risk scenario. |
| `riskScenarios.deleteControl` | `vanta.api.riskScenarios.deleteControl` | `destructive` | Remove a control from a risk scenario. |
| `riskScenarios.get` | `vanta.api.riskScenarios.get` | `read` | Get a risk scenario by ID (can be the Risk ID or the object ID). |
| `riskScenarios.list` | `vanta.api.riskScenarios.list` | `read` | List risk scenarios. |
| `riskScenarios.listAccountMappings` | `vanta.api.riskScenarios.listAccountMappings` | `read` | List explicitly linked integration accounts. |
| `riskScenarios.listControls` | `vanta.api.riskScenarios.listControls` | `read` | List the controls associated with a risk scenario. |
| `riskScenarios.listCustomAssetMappings` | `vanta.api.riskScenarios.listCustomAssetMappings` | `read` | List the IDs of existing custom assets explicitly mapped to a risk scenario. |
| `riskScenarios.listEnterpriseRiskMappings` | `vanta.api.riskScenarios.listEnterpriseRiskMappings` | `read` | List every enterprise risk a risk scenario is linked to that the caller can view, identified by each enterprise risk's Risk ID, in link order. |
| `riskScenarios.listIntegrationMappings` | `vanta.api.riskScenarios.listIntegrationMappings` | `read` | List integrations linked as a whole to a risk scenario. |
| `riskScenarios.listIssueMappings` | `vanta.api.riskScenarios.listIssueMappings` | `read` | List the IDs of the issues mapped to a risk scenario. |
| `riskScenarios.listVendorFindingMappings` | `vanta.api.riskScenarios.listVendorFindingMappings` | `read` | List the vendor finding IDs mapped to a risk scenario, including findings attached directly to vendors and findings attached to security reviews. |
| `riskScenarios.removeAccountMappings` | `vanta.api.riskScenarios.removeAccountMappings` | `destructive` | Unlink integration accounts, preserving other mappings. |
| `riskScenarios.removeCustomAssetMappings` | `vanta.api.riskScenarios.removeCustomAssetMappings` | `destructive` | Unlink custom assets, preserving other mappings. |
| `riskScenarios.removeEnterpriseRiskMappings` | `vanta.api.riskScenarios.removeEnterpriseRiskMappings` | `destructive` | Unlink enterprise risks from a risk scenario, preserving other mappings. |
| `riskScenarios.removeIntegrationMappings` | `vanta.api.riskScenarios.removeIntegrationMappings` | `destructive` | Unlink whole integrations and any individual account selections within them, preserving mappings for other integrations. |
| `riskScenarios.removeIssueMappings` | `vanta.api.riskScenarios.removeIssueMappings` | `destructive` | Unlink issues from a risk scenario, preserving other mappings. |
| `riskScenarios.removeVendorFindingMappings` | `vanta.api.riskScenarios.removeVendorFindingMappings` | `destructive` | Unlink vendor findings, preserving other mappings. |
| `riskScenarios.submitRiskForApproval` | `vanta.api.riskScenarios.submitRiskForApproval` | `destructive` | Submit a risk scenario for approval. |
| `riskScenarios.update` | `vanta.api.riskScenarios.update` | `write` | Update a risk scenario. |
| `riskScenarios.updateControl` | `vanta.api.riskScenarios.updateControl` | `write` | Change the controlType on an existing risk-scenario / control association. |
| `riskSettings.list` | `vanta.api.riskSettings.list` | `read` | Get this domain's risk settings: the stages risks are scored at, the categories risk scenarios can belong to, and the custom fields configured for risk scenarios. |
| `riskTasks.completeRiskTask` | `vanta.api.riskTasks.completeRiskTask` | `write` | Mark a risk task complete. |
| `riskTasks.get` | `vanta.api.riskTasks.get` | `read` | Get one task from a risk scenario's treatment plan. |
| `riskTasks.list` | `vanta.api.riskTasks.list` | `read` | List the tasks in your risk scenarios' treatment plans, oldest first. |
| `riskTasks.reopenRiskTask` | `vanta.api.riskTasks.reopenRiskTask` | `write` | Mark a completed risk task as not complete. |
| `riskTasks.update` | `vanta.api.riskTasks.update` | `write` | Change a risk task's due date. |
| `slaSettings.list` | `vanta.api.slaSettings.list` | `read` | List the SLA settings configured for this domain. |
| `taskRequirementSets.create` | `vanta.api.taskRequirementSets.create` | `destructive` | Replace the group’s assigned requirements and delete the previous set if it was private. |
| `taskRequirementSets.createCustomRequirement` | `vanta.api.taskRequirementSets.createCustomRequirement` | `write` | Creates a custom onboarding or offboarding requirement. |
| `taskRequirementSets.get` | `vanta.api.taskRequirementSets.get` | `read` | Get task requirement set by ID. |
| `taskRequirementSets.list` | `vanta.api.taskRequirementSets.list` | `read` | Lists the organization's task requirement sets. |
| `taskRequirementSets.listCustomRequirements` | `vanta.api.taskRequirementSets.listCustomRequirements` | `read` | Lists the organization's custom onboarding and offboarding requirements. |
| `taskRequirementSets.updateCustomRequirement` | `vanta.api.taskRequirementSets.updateCustomRequirement` | `write` | Partially updates a custom onboarding or offboarding requirement. |
| `taskRequirementSets.updateDetails` | `vanta.api.taskRequirementSets.updateDetails` | `write` | Partially updates a task requirement set's details. |
| `taskRequirementSets.updateRequirements` | `vanta.api.taskRequirementSets.updateRequirements` | `destructive` | Partially updates the onboarding and offboarding requirements a task requirement set applies to its personnel. |
| `tests.deactivateTestEntity` | `vanta.api.tests.deactivateTestEntity` | `destructive` | Deactivates a single test item (test entity). |
| `tests.get` | `vanta.api.tests.get` | `read` | Gets a test by ID. |
| `tests.getEntities` | `vanta.api.tests.getEntities` | `read` | Gets a list of tested items (entities) for a test by test ID. |
| `tests.list` | `vanta.api.tests.list` | `read` | Lists all tests based on applied filters. |
| `tests.reactivateTestEntity` | `vanta.api.tests.reactivateTestEntity` | `destructive` | Reactivates a single tested item (test entity). |
| `trustCenters.addControlCategory` | `vanta.api.trustCenters.addControlCategory` | `destructive` | Adds a control category to a Trust Center. |
| `trustCenters.addControlTo` | `vanta.api.trustCenters.addControlTo` | `destructive` | Adds a control to a Trust Center. |
| `trustCenters.addFaqCategory` | `vanta.api.trustCenters.addFaqCategory` | `destructive` | Adds an FAQ category to a Trust Center. |
| `trustCenters.addResourceCategory` | `vanta.api.trustCenters.addResourceCategory` | `destructive` | Adds a resource category to a Trust Center. |
| `trustCenters.addViewer` | `vanta.api.trustCenters.addViewer` | `destructive` | Adds a viewer and grants them access to a Trust Center. |
| `trustCenters.approveAccessRequest` | `vanta.api.trustCenters.approveAccessRequest` | `destructive` | Approves an access request on a Trust Center. |
| `trustCenters.bulkAddTagsToControls` | `vanta.api.trustCenters.bulkAddTagsToControls` | `write` | Adds tags to multiple controls on a Trust Center. |
| `trustCenters.bulkRemoveTagsFromControls` | `vanta.api.trustCenters.bulkRemoveTagsFromControls` | `destructive` | Removes tags from multiple controls on a Trust Center. |
| `trustCenters.createComplianceFramework` | `vanta.api.trustCenters.createComplianceFramework` | `destructive` | Adds a compliance framework to a Trust Center. |
| `trustCenters.createFaq` | `vanta.api.trustCenters.createFaq` | `destructive` | Adds an FAQ to a Trust Center. |
| `trustCenters.createResource` | `vanta.api.trustCenters.createResource` | `destructive` | Adds a document to a Trust Center. |
| `trustCenters.createSubprocessor` | `vanta.api.trustCenters.createSubprocessor` | `destructive` | Adds a subprocessor to a Trust Center. |
| `trustCenters.createSubscriber` | `vanta.api.trustCenters.createSubscriber` | `destructive` | Adds a subscriber to a Trust Center. |
| `trustCenters.createSubscriberGroup` | `vanta.api.trustCenters.createSubscriberGroup` | `destructive` | Adds a subscriber group to a Trust Center. |
| `trustCenters.createUpdate` | `vanta.api.trustCenters.createUpdate` | `destructive` | Adds an update to a Trust Center. |
| `trustCenters.deleteComplianceFramework` | `vanta.api.trustCenters.deleteComplianceFramework` | `destructive` | Removes a compliance framework from a Trust Center. |
| `trustCenters.deleteControl` | `vanta.api.trustCenters.deleteControl` | `destructive` | Removes a specific control from a Trust Center. |
| `trustCenters.deleteControlCategory` | `vanta.api.trustCenters.deleteControlCategory` | `destructive` | Removes a control category from a Trust Center along with all of the controls in the category. |
| `trustCenters.deleteFaq` | `vanta.api.trustCenters.deleteFaq` | `destructive` | Remove a specific FAQ from the Trust Center by ID. |
| `trustCenters.deleteFaqCategory` | `vanta.api.trustCenters.deleteFaqCategory` | `destructive` | Removes an FAQ category from a Trust Center. |
| `trustCenters.deleteResource` | `vanta.api.trustCenters.deleteResource` | `destructive` | Removes a specific document from a Trust Center. |
| `trustCenters.deleteResourceCategory` | `vanta.api.trustCenters.deleteResourceCategory` | `destructive` | Removes a resource category from a Trust Center. |
| `trustCenters.deleteSubprocessor` | `vanta.api.trustCenters.deleteSubprocessor` | `destructive` | Removes a subprocessor from a Trust Center. |
| `trustCenters.deleteSubscriber` | `vanta.api.trustCenters.deleteSubscriber` | `destructive` | Removes a subscriber from a Trust Center. |
| `trustCenters.deleteSubscriberGroup` | `vanta.api.trustCenters.deleteSubscriberGroup` | `destructive` | Removes a subscriber group from a Trust Center. |
| `trustCenters.deleteUpdate` | `vanta.api.trustCenters.deleteUpdate` | `destructive` | Removes an update from a Trust Center. |
| `trustCenters.denyAccessRequest` | `vanta.api.trustCenters.denyAccessRequest` | `destructive` | Denies an access request on a Trust Center. |
| `trustCenters.get` | `vanta.api.trustCenters.get` | `read` | Gets a Trust Center by slug ID. |
| `trustCenters.getAccessRequest` | `vanta.api.trustCenters.getAccessRequest` | `read` | Gets a specific access request for a Trust Center. |
| `trustCenters.getChatbotConversationMessages` | `vanta.api.trustCenters.getChatbotConversationMessages` | `read` | Gets the messages for a specific chatbot conversation on a Trust Center. |
| `trustCenters.getControl` | `vanta.api.trustCenters.getControl` | `read` | Gets a specific control on a Trust Center. |
| `trustCenters.getControlCategories` | `vanta.api.trustCenters.getControlCategories` | `read` | Gets a list of control categories on a Trust Center. |
| `trustCenters.getControlCategory` | `vanta.api.trustCenters.getControlCategory` | `read` | Gets a specific control category on a Trust Center. |
| `trustCenters.getFaq` | `vanta.api.trustCenters.getFaq` | `read` | Gets a specific FAQ on the Trust Center by ID. |
| `trustCenters.getResource` | `vanta.api.trustCenters.getResource` | `read` | Gets a specific document on a Trust Center. |
| `trustCenters.getResourceMedia` | `vanta.api.trustCenters.getResourceMedia` | `read` | Gets the actual given uploaded document for a Trust Center. |
| `trustCenters.getSubprocessor` | `vanta.api.trustCenters.getSubprocessor` | `read` | Gets a specific subprocessor on a Trust Center. |
| `trustCenters.getSubscriber` | `vanta.api.trustCenters.getSubscriber` | `read` | Gets a specific subscriber on a Trust Center. |
| `trustCenters.getSubscriberGroup` | `vanta.api.trustCenters.getSubscriberGroup` | `read` | Get a subscriber group by ID. |
| `trustCenters.getUpdate` | `vanta.api.trustCenters.getUpdate` | `read` | Gets a specific update on a Trust Center. |
| `trustCenters.getViewer` | `vanta.api.trustCenters.getViewer` | `read` | Gets a specific viewer for a Trust Center. |
| `trustCenters.listAccessRequests` | `vanta.api.trustCenters.listAccessRequests` | `read` | Gets a list of access requests for a Trust Center. |
| `trustCenters.listActivityEvents` | `vanta.api.trustCenters.listActivityEvents` | `read` | Gets a list of viewer activity events on a Trust Center. |
| `trustCenters.listChatbotConversations` | `vanta.api.trustCenters.listChatbotConversations` | `read` | Gets a paginated list of chatbot conversations on a Trust Center. |
| `trustCenters.listComplianceFrameworks` | `vanta.api.trustCenters.listComplianceFrameworks` | `read` | Gets the list of compliance frameworks on a Trust Center. |
| `trustCenters.listControls` | `vanta.api.trustCenters.listControls` | `read` | Gets a list of controls on a Trust Center. |
| `trustCenters.listDataCollected` | `vanta.api.trustCenters.listDataCollected` | `read` | Gets the list of data-collected disclosures on a Trust Center. |
| `trustCenters.listFaqCategories` | `vanta.api.trustCenters.listFaqCategories` | `read` | Gets a list of FAQ categories on a Trust Center. |
| `trustCenters.listFaqs` | `vanta.api.trustCenters.listFaqs` | `read` | Gets a list of FAQs on a Trust Center. |
| `trustCenters.listHistoricalAccessRequests` | `vanta.api.trustCenters.listHistoricalAccessRequests` | `read` | Gets a list of historical (approved or denied) access requests for a Trust Center. |
| `trustCenters.listResourceCategories` | `vanta.api.trustCenters.listResourceCategories` | `read` | Gets a list of resource categories on a Trust Center. |
| `trustCenters.listResources` | `vanta.api.trustCenters.listResources` | `read` | Gets a list of resources on a Trust Center. |
| `trustCenters.listSubprocessors` | `vanta.api.trustCenters.listSubprocessors` | `read` | Gets the list of subprocessors on a Trust Center, in category display order with uncategorized subprocessors last. |
| `trustCenters.listSubscriberGroups` | `vanta.api.trustCenters.listSubscriberGroups` | `read` | Gets a list of subscriber groups on a Trust Center. |
| `trustCenters.listSubscribers` | `vanta.api.trustCenters.listSubscribers` | `read` | Gets a list of subscribers on a Trust Center. |
| `trustCenters.listUpdates` | `vanta.api.trustCenters.listUpdates` | `read` | Gets a list of updates on a Trust Center. |
| `trustCenters.listVideos` | `vanta.api.trustCenters.listVideos` | `read` | Lists the videos displayed on a Trust Center, in display order. |
| `trustCenters.listViewers` | `vanta.api.trustCenters.listViewers` | `read` | Gets a list of viewers that have been granted access to a Trust Center. |
| `trustCenters.removeViewer` | `vanta.api.trustCenters.removeViewer` | `destructive` | Revokes a viewer's access to a Trust Center. |
| `trustCenters.sendNotificationsToAllSubscribers` | `vanta.api.trustCenters.sendNotificationsToAllSubscribers` | `destructive` | Sends notifications for a specific Trust Center update to all subscribers. |
| `trustCenters.sendUpdateNotifications` | `vanta.api.trustCenters.sendUpdateNotifications` | `destructive` | Sends notifications for a specific Trust Center update to specific subscribers. |
| `trustCenters.sendViewerInviteReminder` | `vanta.api.trustCenters.sendViewerInviteReminder` | `destructive` | Resends the invite email for a Trust Center viewer. |
| `trustCenters.update` | `vanta.api.trustCenters.update` | `destructive` | Updates a Trust Center by slug ID. |
| `trustCenters.updateComplianceFramework` | `vanta.api.trustCenters.updateComplianceFramework` | `destructive` | Updates a compliance framework on a Trust Center. |
| `trustCenters.updateControlCategory` | `vanta.api.trustCenters.updateControlCategory` | `destructive` | Updates a control category on a Trust Center. |
| `trustCenters.updateControlsInCategory` | `vanta.api.trustCenters.updateControlsInCategory` | `destructive` | Bulk add or remove controls from a control category on a Trust Center. |
| `trustCenters.updateFaq` | `vanta.api.trustCenters.updateFaq` | `destructive` | Update a specific FAQ on the Trust Center by ID. |
| `trustCenters.updateFaqCategory` | `vanta.api.trustCenters.updateFaqCategory` | `destructive` | Updates an FAQ category on a Trust Center. |
| `trustCenters.updateResource` | `vanta.api.trustCenters.updateResource` | `destructive` | Updates a specific document on a Trust Center. |
| `trustCenters.updateResourceCategory` | `vanta.api.trustCenters.updateResourceCategory` | `destructive` | Updates a resource category on a Trust Center. |
| `trustCenters.updateSubprocessor` | `vanta.api.trustCenters.updateSubprocessor` | `destructive` | Updates a subprocessor on a Trust Center. |
| `trustCenters.updateSubscriberGroup` | `vanta.api.trustCenters.updateSubscriberGroup` | `destructive` | Edits a Trust Center subscriber group. |
| `trustCenters.updateUpdate` | `vanta.api.trustCenters.updateUpdate` | `destructive` | Updates an update on a Trust Center. |
| `trustCenters.updateViewer` | `vanta.api.trustCenters.updateViewer` | `destructive` | Updates a viewer's access on a Trust Center. |
| `trustCenters.uploadComplianceFrameworkBadge` | `vanta.api.trustCenters.uploadComplianceFrameworkBadge` | `destructive` | Uploads a badge image for a compliance framework on a Trust Center. |
| `trustCenters.uploadFavicon` | `vanta.api.trustCenters.uploadFavicon` | `destructive` | Uploads a favicon for a Trust Center. |
| `trustCenters.upsertControlCategoriesOrder` | `vanta.api.trustCenters.upsertControlCategoriesOrder` | `destructive` | Reorders control categories on a Trust Center. |
| `trustCenters.upsertControlsInCategoryOrder` | `vanta.api.trustCenters.upsertControlsInCategoryOrder` | `destructive` | Reorders controls within a control category on a Trust Center. |
| `trustCenters.upsertDataCollected` | `vanta.api.trustCenters.upsertDataCollected` | `destructive` | Replaces all data-collected disclosures on a Trust Center with the provided list. |
| `trustCenters.upsertGroupsForSubscriber` | `vanta.api.trustCenters.upsertGroupsForSubscriber` | `destructive` | Sets groups on a subscriber. |
| `trustCenters.upsertResourceCategoriesOrder` | `vanta.api.trustCenters.upsertResourceCategoriesOrder` | `destructive` | Reorders resource categories on a Trust Center. |
| `trustCenters.upsertVideos` | `vanta.api.trustCenters.upsertVideos` | `destructive` | Configures the videos displayed on a Trust Center. |
| `users.deactivateUsers` | `vanta.api.users.deactivateUsers` | `destructive` | Deactivate a list of users that were added to Vanta manually. |
| `users.get` | `vanta.api.users.get` | `read` | Returns a user by ID. |
| `users.list` | `vanta.api.users.list` | `read` | Returns a list of all active users. |
| `vendorAlerts.get` | `vanta.api.vendorAlerts.get` | `read` | Retrieves a specific vendor alert by ID, such as a CVE, leaked credentials, or an exposed asset. |
| `vendorAlerts.list` | `vanta.api.vendorAlerts.list` | `read` | Retrieves vendor alerts in your organization, such as CVEs, leaked credentials, and exposed assets. |
| `vendorAlerts.update` | `vanta.api.vendorAlerts.update` | `write` | Applies one status to 1-100 vendor alerts. |
| `vendorAlertSettings.list` | `vanta.api.vendorAlertSettings.list` | `read` | Retrieves the alert settings in effect for your organization, one set for each alert category, including security incidents. |
| `vendorAlertSettings.update` | `vanta.api.vendorAlertSettings.update` | `write` | Changes alert settings for your organization. |
| `vendorAssessmentTypes.get` | `vanta.api.vendorAssessmentTypes.get` | `read` | Gets an assessment type by ID. |
| `vendorAssessmentTypes.getRules` | `vanta.api.vendorAssessmentTypes.getRules` | `read` | Gets an assessment type's rules for each vendor risk level: the evidence and questionnaires requested from vendors at that level, and how often they are reassessed. |
| `vendorAssessmentTypes.list` | `vanta.api.vendorAssessmentTypes.list` | `read` | Lists the domain's assessment types. |
| `vendorCategories.create` | `vanta.api.vendorCategories.create` | `write` | Creates a custom vendor category, up to 100 per organization. |
| `vendorCategories.delete` | `vanta.api.vendorCategories.delete` | `destructive` | Deletes a custom vendor category and moves its vendors to the replacement category. |
| `vendorCategories.get` | `vanta.api.vendorCategories.get` | `read` | Gets a system or custom vendor category by ID. |
| `vendorCategories.list` | `vanta.api.vendorCategories.list` | `read` | Lists Vanta's system vendor categories followed by your custom categories. |
| `vendorCategories.update` | `vanta.api.vendorCategories.update` | `write` | Updates a custom vendor category. |
| `vendorCustomFields.list` | `vanta.api.vendorCustomFields.list` | `read` | Lists the organization's configured vendor custom fields, including fields without values on any vendor. |
| `vendorDocumentTypes.list` | `vanta.api.vendorDocumentTypes.list` | `read` | Lists Vanta-provided and custom document types accepted by the vendor document upload APIs. |
| `vendorQuestionnaires.list` | `vanta.api.vendorQuestionnaires.list` | `read` | Lists the organization's in-app vendor questionnaire templates. |
| `vendorRiskAttributes.list` | `vanta.api.vendorRiskAttributes.list` | `read` | Returns a list of vendor risk attributes. |
| `vendors.create` | `vanta.api.vendors.create` | `write` | Create a vendor using Vanta’s default auditor visibility. Check this setting before entering sensitive data. |
| `vendors.createFinding` | `vanta.api.vendors.createFinding` | `write` | Add vendor finding. |
| `vendors.delete` | `vanta.api.vendors.delete` | `destructive` | Deletes a vendor. |
| `vendors.deleteFinding` | `vanta.api.vendors.deleteFinding` | `destructive` | Deletes a finding. |
| `vendors.deleteSecurityReviewDocument` | `vanta.api.vendors.deleteSecurityReviewDocument` | `destructive` | Delete a security review document. |
| `vendors.get` | `vanta.api.vendors.get` | `read` | Get vendor by ID. |
| `vendors.getAssessment` | `vanta.api.vendors.getAssessment` | `read` | Returns a single assessment for a vendor. |
| `vendors.getExternalFinding` | `vanta.api.vendors.getExternalFinding` | `read` | Retrieves an external monitoring finding for a vendor in your organization. |
| `vendors.getSecurityReview` | `vanta.api.vendors.getSecurityReview` | `read` | Returns a security review. |
| `vendors.getSecurityReviewDocuments` | `vanta.api.vendors.getSecurityReviewDocuments` | `read` | Lists a security review's documents. |
| `vendors.inviteToAssessment` | `vanta.api.vendors.inviteToAssessment` | `destructive` | Sends invitations for the assessment. |
| `vendors.list` | `vanta.api.vendors.list` | `read` | List of vendors. |
| `vendors.listAssessmentQuestions` | `vanta.api.vendors.listAssessmentQuestions` | `read` | Lists the questions in an assessment's questionnaire with their Vanta AI, vendor, and user answers. |
| `vendors.listAssessments` | `vanta.api.vendors.listAssessments` | `read` | Returns a vendor's assessments across all assessment types. |
| `vendors.listDocuments` | `vanta.api.vendors.listDocuments` | `read` | Returns a vendor's list of documents. |
| `vendors.listExternalFindings` | `vanta.api.vendors.listExternalFindings` | `read` | Lists the security findings continuous monitoring has found on a vendor’s external-facing assets, such as exposed assets and vulnerabilities. |
| `vendors.listFindings` | `vanta.api.vendors.listFindings` | `read` | Lists a vendor's findings. |
| `vendors.listFourthParties` | `vanta.api.vendors.listFourthParties` | `read` | Lists a vendor's fourth parties with full portfolio dependent counts. |
| `vendors.listSecurityReviews` | `vanta.api.vendors.listSecurityReviews` | `read` | Returns a vendor's security reviews. |
| `vendors.removeEngagement` | `vanta.api.vendors.removeEngagement` | `destructive` | Removes the engagement relationship without deleting either vendor. |
| `vendors.setAuditorVisibility` | `vanta.api.vendors.setAuditorVisibility` | `destructive` | Show or hide this vendor and its details from auditors. |
| `vendors.setEngagement` | `vanta.api.vendors.setEngagement` | `write` | Sets an existing vendor as an engagement of the specified parent vendor. |
| `vendors.setStatus` | `vanta.api.vendors.setStatus` | `write` | Sets the status of a vendor, which can be MANAGED, ARCHIVED, or IN_PROCUREMENT. |
| `vendors.startAssessment` | `vanta.api.vendors.startAssessment` | `destructive` | Starts an assessment for the specified vendor and assessment type. |
| `vendors.update` | `vanta.api.vendors.update` | `write` | Edit the vendor’s details without changing auditor visibility. |
| `vendors.updateFinding` | `vanta.api.vendors.updateFinding` | `write` | Update vendor finding. |
| `vendors.uploadDocumentForAssessment` | `vanta.api.vendors.uploadDocumentForAssessment` | `destructive` | Add a document to a vendor assessment of any type. |
| `vendors.uploadDocumentForSecurityReview` | `vanta.api.vendors.uploadDocumentForSecurityReview` | `write` | Add document to a security review. |
| `vendors.uploadDocumentToVendor` | `vanta.api.vendors.uploadDocumentToVendor` | `write` | Add document to a vendor. |
| `vendorSecurityIncidentAlerts.get` | `vanta.api.vendorSecurityIncidentAlerts.get` | `read` | Retrieves a specific security incident alert that affects one of your vendors, by ID. |
| `vendorSecurityIncidentAlerts.list` | `vanta.api.vendorSecurityIncidentAlerts.list` | `read` | Returns a paginated list of security incident alerts that affect your vendors. |
| `vendorSecurityIncidentAlerts.update` | `vanta.api.vendorSecurityIncidentAlerts.update` | `write` | Resolves or reopens 1–100 security incident alerts in a single request. |
| `vulnerabilities.deactivateVulnerabilities` | `vanta.api.vulnerabilities.deactivateVulnerabilities` | `destructive` | Deactivate monitoring for select vulnerabilities. |
| `vulnerabilities.get` | `vanta.api.vulnerabilities.get` | `read` | Gets a vulnerability by an ID. |
| `vulnerabilities.list` | `vanta.api.vulnerabilities.list` | `read` | List all vulnerabilities based on selected filters. |
| `vulnerabilities.reactivateVulnerabilities` | `vanta.api.vulnerabilities.reactivateVulnerabilities` | `destructive` | Reactivate vulnerabilities and resume Vanta monitoring. |
| `vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `vanta.api.vulnerabilityRemediations.acknowledgeSlaMissVulnerabilityRemediations` | `write` | Acknowledge an SLA miss for a vulnerability remediation. |
| `vulnerabilityRemediations.list` | `vanta.api.vulnerabilityRemediations.list` | `read` | List all vulnerability remediations based on selected filters. |
| `vulnerableAssets.get` | `vanta.api.vulnerableAssets.get` | `read` | Gets a vulnerable asset by ID. |
| `vulnerableAssets.list` | `vanta.api.vulnerableAssets.list` | `read` | List assets that Vanta monitors that are associated with vulnerabilities. |

## Auth

Client secret from a Manage Vanta application.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vanta

## License

Apache-2.0
