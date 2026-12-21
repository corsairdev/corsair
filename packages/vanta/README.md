# @corsair-dev/vanta

Read controls, audits, documents, tests, people, vendors and risk records in your Vanta organization.

## Install

```bash
pnpm add @corsair-dev/vanta
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businessUnits.get` | `vanta.api.businessUnits.get` | `read` | Get business unit by ID |
| `businessUnits.list` | `vanta.api.businessUnits.list` | `read` | List business units |
| `contracts.get` | `vanta.api.contracts.get` | `read` | Get contract |
| `contracts.list` | `vanta.api.contracts.list` | `read` | List contracts |
| `controls.get` | `vanta.api.controls.get` | `read` | Get control by an ID |
| `controls.list` | `vanta.api.controls.list` | `read` | List controls |
| `controls.listDeactivatedControls` | `vanta.api.controls.listDeactivatedControls` | `read` | List deactivated controls |
| `controls.listDocumentsForControl` | `vanta.api.controls.listDocumentsForControl` | `read` | List a control's documents |
| `controls.listTestsForControl` | `vanta.api.controls.listTestsForControl` | `read` | List a control's tests |
| `customAssets.list` | `vanta.api.customAssets.list` | `read` | List custom assets |
| `customerTrust.getCustomerTrustAccount` | `vanta.api.customerTrust.getCustomerTrustAccount` | `read` | Get customer trust account |
| `customerTrust.getQuestionnaire` | `vanta.api.customerTrust.getQuestionnaire` | `read` | Get questionnaire by ID |
| `customerTrust.getQuestionnaireResponse` | `vanta.api.customerTrust.getQuestionnaireResponse` | `read` | Get questionnaire response |
| `customerTrust.getTagsForCategory` | `vanta.api.customerTrust.getTagsForCategory` | `read` | Get tags for category |
| `customerTrust.listAssignableUsers` | `vanta.api.customerTrust.listAssignableUsers` | `read` | List assignable users |
| `customerTrust.listCustomerTrustAccounts` | `vanta.api.customerTrust.listCustomerTrustAccounts` | `read` | List customer trust accounts |
| `customerTrust.listQuestionnaireResponses` | `vanta.api.customerTrust.listQuestionnaireResponses` | `read` | List questionnaire responses |
| `customerTrust.listQuestionnaires` | `vanta.api.customerTrust.listQuestionnaires` | `read` | List questionnaires |
| `customerTrust.listTagCategories` | `vanta.api.customerTrust.listTagCategories` | `read` | List tag categories |
| `discoveredVendors.list` | `vanta.api.discoveredVendors.list` | `read` | List discovered vendors |
| `discoveredVendors.listDiscoveredVendorAccounts` | `vanta.api.discoveredVendors.listDiscoveredVendorAccounts` | `read` | List of discovered vendor accounts |
| `documents.get` | `vanta.api.documents.get` | `read` | Get document by ID |
| `documents.getDocumentDraftEvaluation` | `vanta.api.documents.getDocumentDraftEvaluation` | `read` | Get document evaluation |
| `documents.list` | `vanta.api.documents.list` | `read` | List documents |
| `documents.listControlsForDocument` | `vanta.api.documents.listControlsForDocument` | `read` | List document's controls |
| `documents.listFilesForDocument` | `vanta.api.documents.listFilesForDocument` | `read` | List document's uploads |
| `documents.listLinksForDocument` | `vanta.api.documents.listLinksForDocument` | `read` | List document's links |
| `fourthParties.list` | `vanta.api.fourthParties.list` | `read` | List fourth parties |
| `fourthParties.listFourthPartyVendors` | `vanta.api.fourthParties.listFourthPartyVendors` | `read` | List fourth party vendors |
| `frameworks.get` | `vanta.api.frameworks.get` | `read` | Get framework by ID |
| `frameworks.list` | `vanta.api.frameworks.list` | `read` | List available frameworks |
| `frameworks.listControlsForFramework` | `vanta.api.frameworks.listControlsForFramework` | `read` | List a framework's controls |
| `groups.get` | `vanta.api.groups.get` | `read` | Get group by ID |
| `groups.getGroupMembers` | `vanta.api.groups.getGroupMembers` | `read` | List people in a group |
| `groups.getGroupTaskRequirementSet` | `vanta.api.groups.getGroupTaskRequirementSet` | `read` | Get group task requirement set |
| `groups.list` | `vanta.api.groups.list` | `read` | List groups |
| `groups.listImportableIdpGroups` | `vanta.api.groups.listImportableIdpGroups` | `read` | List importable IdP groups |
| `integrations.get` | `vanta.api.integrations.get` | `read` | Get a connected integration |
| `integrations.getResourceKindDetails` | `vanta.api.integrations.getResourceKindDetails` | `read` | Get details for resource kind |
| `integrations.list` | `vanta.api.integrations.list` | `read` | List connected integrations |
| `integrations.listResourceKindSummaries` | `vanta.api.integrations.listResourceKindSummaries` | `read` | List integration resource kinds |
| `issues.get` | `vanta.api.issues.get` | `read` | Get issue by ID |
| `issues.list` | `vanta.api.issues.list` | `read` | List issues |
| `knowledgeBase.getAnswerLibraryEntry` | `vanta.api.knowledgeBase.getAnswerLibraryEntry` | `read` | Get Answer Library entry |
| `knowledgeBase.listAnswerLibraryEntries` | `vanta.api.knowledgeBase.listAnswerLibraryEntries` | `read` | List Answer Library entries |
| `monitoredComputers.get` | `vanta.api.monitoredComputers.get` | `read` | Get monitored computer by ID |
| `monitoredComputers.list` | `vanta.api.monitoredComputers.list` | `read` | List monitored computers |
| `organization.get` | `vanta.api.organization.get` | `read` | Get connected organization |
| `organization.getCompanyProfile` | `vanta.api.organization.getCompanyProfile` | `read` | Get company profile |
| `people.get` | `vanta.api.people.get` | `read` | Get person by ID |
| `people.list` | `vanta.api.people.list` | `read` | List people |
| `personnelNotificationSettings.getSettings` | `vanta.api.personnelNotificationSettings.getSettings` | `read` | Get personnel notification settings |
| `policies.get` | `vanta.api.policies.get` | `read` | Get policy by ID |
| `policies.list` | `vanta.api.policies.list` | `read` | List policies |
| `programScopes.get` | `vanta.api.programScopes.get` | `read` | Get program scope by ID |
| `programScopes.list` | `vanta.api.programScopes.list` | `read` | List program scopes |
| `riskRegisters.get` | `vanta.api.riskRegisters.get` | `read` | Get risk register by ID |
| `riskRegisters.list` | `vanta.api.riskRegisters.list` | `read` | List risk registers |
| `riskScenarios.get` | `vanta.api.riskScenarios.get` | `read` | Get risk scenario by ID |
| `riskScenarios.list` | `vanta.api.riskScenarios.list` | `read` | List risk scenarios |
| `riskScenarios.listAccountMappings` | `vanta.api.riskScenarios.listAccountMappings` | `read` | List accounts mapped to a risk scenario |
| `riskScenarios.listCustomAssetMappings` | `vanta.api.riskScenarios.listCustomAssetMappings` | `read` | List custom assets mapped to a risk scenario |
| `riskScenarios.listEnterpriseRiskMappings` | `vanta.api.riskScenarios.listEnterpriseRiskMappings` | `read` | List the enterprise risks mapped to a risk scenario |
| `riskScenarios.listIntegrationMappings` | `vanta.api.riskScenarios.listIntegrationMappings` | `read` | List integrations mapped to a risk scenario |
| `riskScenarios.listIssueMappings` | `vanta.api.riskScenarios.listIssueMappings` | `read` | List issues mapped to a risk scenario |
| `riskScenarios.listRiskScenarioControls` | `vanta.api.riskScenarios.listRiskScenarioControls` | `read` | List risk scenario controls |
| `riskSettings.getRiskSettings` | `vanta.api.riskSettings.getRiskSettings` | `read` | Get risk settings |
| `riskTasks.get` | `vanta.api.riskTasks.get` | `read` | Get risk task by ID |
| `riskTasks.list` | `vanta.api.riskTasks.list` | `read` | List risk tasks |
| `slaSettings.list` | `vanta.api.slaSettings.list` | `read` | List SLA settings |
| `taskRequirementSets.get` | `vanta.api.taskRequirementSets.get` | `read` | Get task requirement set by ID |
| `taskRequirementSets.list` | `vanta.api.taskRequirementSets.list` | `read` | List task requirement sets |
| `taskRequirementSets.listCustomRequirements` | `vanta.api.taskRequirementSets.listCustomRequirements` | `read` | List custom requirements |
| `tests.get` | `vanta.api.tests.get` | `read` | Get test by ID |
| `tests.getTestEntities` | `vanta.api.tests.getTestEntities` | `read` | Get test entities by test ID |
| `tests.list` | `vanta.api.tests.list` | `read` | List tests |
| `trustCenters.get` | `vanta.api.trustCenters.get` | `read` | Get Trust Center |
| `trustCenters.getTrustCenterAccessRequest` | `vanta.api.trustCenters.getTrustCenterAccessRequest` | `read` | Get Trust Center access request |
| `trustCenters.getTrustCenterControl` | `vanta.api.trustCenters.getTrustCenterControl` | `read` | Get Trust Center control |
| `trustCenters.getTrustCenterControlCategories` | `vanta.api.trustCenters.getTrustCenterControlCategories` | `read` | List Trust Center control categories |
| `trustCenters.getTrustCenterControlCategory` | `vanta.api.trustCenters.getTrustCenterControlCategory` | `read` | Get Trust Center control category |
| `trustCenters.getTrustCenterFaq` | `vanta.api.trustCenters.getTrustCenterFaq` | `read` | Get Trust Center FAQ |
| `trustCenters.getTrustCenterSubprocessor` | `vanta.api.trustCenters.getTrustCenterSubprocessor` | `read` | Get Trust Center subprocessor |
| `trustCenters.getTrustCenterSubscriber` | `vanta.api.trustCenters.getTrustCenterSubscriber` | `read` | Get Trust Center subscriber |
| `trustCenters.getTrustCenterSubscriberGroup` | `vanta.api.trustCenters.getTrustCenterSubscriberGroup` | `read` | Get Trust Center subscriber group |
| `trustCenters.getTrustCenterUpdate` | `vanta.api.trustCenters.getTrustCenterUpdate` | `read` | Get Trust Center update |
| `trustCenters.getTrustCenterViewer` | `vanta.api.trustCenters.getTrustCenterViewer` | `read` | Get Trust Center viewer |
| `trustCenters.listComplianceFrameworks` | `vanta.api.trustCenters.listComplianceFrameworks` | `read` | List Trust Center compliance frameworks |
| `trustCenters.listTrustCenterAccessRequests` | `vanta.api.trustCenters.listTrustCenterAccessRequests` | `read` | List Trust Center access requests |
| `trustCenters.listTrustCenterActivityEvents` | `vanta.api.trustCenters.listTrustCenterActivityEvents` | `read` | List Trust Center viewer activity events |
| `trustCenters.listTrustCenterControls` | `vanta.api.trustCenters.listTrustCenterControls` | `read` | List Trust Center controls |
| `trustCenters.listTrustCenterDataCollected` | `vanta.api.trustCenters.listTrustCenterDataCollected` | `read` | List Trust Center data collected |
| `trustCenters.listTrustCenterFaqCategories` | `vanta.api.trustCenters.listTrustCenterFaqCategories` | `read` | List Trust Center FAQ categories |
| `trustCenters.listTrustCenterFaqs` | `vanta.api.trustCenters.listTrustCenterFaqs` | `read` | List Trust Center FAQs |
| `trustCenters.listTrustCenterHistoricalAccessRequests` | `vanta.api.trustCenters.listTrustCenterHistoricalAccessRequests` | `read` | List historical Trust Center access requests |
| `trustCenters.listTrustCenterResourceCategories` | `vanta.api.trustCenters.listTrustCenterResourceCategories` | `read` | List Trust Center resource categories |
| `trustCenters.listTrustCenterSubprocessors` | `vanta.api.trustCenters.listTrustCenterSubprocessors` | `read` | List Trust Center subprocessors |
| `trustCenters.listTrustCenterSubscriberGroups` | `vanta.api.trustCenters.listTrustCenterSubscriberGroups` | `read` | List Trust Center subscriber groups |
| `trustCenters.listTrustCenterSubscribers` | `vanta.api.trustCenters.listTrustCenterSubscribers` | `read` | List Trust Center subscribers |
| `trustCenters.listTrustCenterUpdates` | `vanta.api.trustCenters.listTrustCenterUpdates` | `read` | List Trust Center updates |
| `trustCenters.listTrustCenterVideos` | `vanta.api.trustCenters.listTrustCenterVideos` | `read` | List Trust Center videos |
| `trustCenters.listTrustCenterViewers` | `vanta.api.trustCenters.listTrustCenterViewers` | `read` | List Trust Center viewers |
| `users.get` | `vanta.api.users.get` | `read` | Get user by ID |
| `users.list` | `vanta.api.users.list` | `read` | List active users |
| `vendorAlerts.get` | `vanta.api.vendorAlerts.get` | `read` | Get vendor alert |
| `vendorAlerts.list` | `vanta.api.vendorAlerts.list` | `read` | List vendor alerts |
| `vendorAlertSettings.getVendorAlertSettings` | `vanta.api.vendorAlertSettings.getVendorAlertSettings` | `read` | Get vendor alert settings |
| `vendorAssessmentTypes.get` | `vanta.api.vendorAssessmentTypes.get` | `read` | Get assessment type by ID |
| `vendorAssessmentTypes.getVendorAssessmentTypeRules` | `vanta.api.vendorAssessmentTypes.getVendorAssessmentTypeRules` | `read` | Get assessment type rules |
| `vendorAssessmentTypes.list` | `vanta.api.vendorAssessmentTypes.list` | `read` | List assessment types |
| `vendorCategories.get` | `vanta.api.vendorCategories.get` | `read` | Get vendor category by ID |
| `vendorCategories.list` | `vanta.api.vendorCategories.list` | `read` | List vendor categories |
| `vendorCustomFields.list` | `vanta.api.vendorCustomFields.list` | `read` | List vendor custom field definitions |
| `vendorDocumentTypes.list` | `vanta.api.vendorDocumentTypes.list` | `read` | List vendor document types |
| `vendorQuestionnaires.list` | `vanta.api.vendorQuestionnaires.list` | `read` | List vendor questionnaires |
| `vendorRiskAttributes.list` | `vanta.api.vendorRiskAttributes.list` | `read` | List vendor risk attributes |
| `vendors.get` | `vanta.api.vendors.get` | `read` | Get vendor by ID |
| `vendors.getAssessmentById` | `vanta.api.vendors.getAssessmentById` | `read` | Get assessment by ID |
| `vendors.getAssessmentsByVendorId` | `vanta.api.vendors.getAssessmentsByVendorId` | `read` | List assessments by vendor ID |
| `vendors.getSecurityReviewDocuments` | `vanta.api.vendors.getSecurityReviewDocuments` | `read` | List security review documents |
| `vendors.getSecurityReviewsById` | `vanta.api.vendors.getSecurityReviewsById` | `read` | Get security review by ID |
| `vendors.getSecurityReviewsByVendorId` | `vanta.api.vendors.getSecurityReviewsByVendorId` | `read` | List security reviews by vendor ID |
| `vendors.list` | `vanta.api.vendors.list` | `read` | List vendors |
| `vendors.listAssessmentQuestions` | `vanta.api.vendors.listAssessmentQuestions` | `read` | List assessment questions with answers |
| `vendors.listVendorDocuments` | `vanta.api.vendors.listVendorDocuments` | `read` | List vendor documents |
| `vendors.listVendorFourthParties` | `vanta.api.vendors.listVendorFourthParties` | `read` | List vendor fourth parties |
| `vendorSecurityIncidentAlerts.get` | `vanta.api.vendorSecurityIncidentAlerts.get` | `read` | Get vendor security incident alert by ID |
| `vendorSecurityIncidentAlerts.list` | `vanta.api.vendorSecurityIncidentAlerts.list` | `read` | List vendor security incident alerts |

## Auth

Client secret from a Manage Vanta application.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vanta

## License

Apache-2.0
