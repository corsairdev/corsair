# @corsair-dev/drata

Read workspace controls, evidence, audits, personnel, vendors and risks from Drata.

## Install

```bash
pnpm add @corsair-dev/drata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessReview.getApplication` | `drata.api.accessReview.getApplication` | `read` | Get Access Review Application |
| `accessReview.getPeriod` | `drata.api.accessReview.getPeriod` | `read` | Get Access Review |
| `accessReview.getPeriodApplication` | `drata.api.accessReview.getPeriodApplication` | `read` | Get Application in Access Review |
| `accessReview.listApplications` | `drata.api.accessReview.listApplications` | `read` | List Access Review Applications |
| `accessReview.listApplicationUsers` | `drata.api.accessReview.listApplicationUsers` | `read` | List Access Review Application Users |
| `accessReview.listPeriodApplicationUsers` | `drata.api.accessReview.listPeriodApplicationUsers` | `read` | List Application Users in Access Review |
| `accessReview.listPeriods` | `drata.api.accessReview.listPeriods` | `read` | List Access Reviews |
| `agentReviews.getAgentReviewFollowUpQuestionnaire` | `drata.api.agentReviews.getAgentReviewFollowUpQuestionnaire` | `read` | Get Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.getAgentReviewObservationSuggestions` | `drata.api.agentReviews.getAgentReviewObservationSuggestions` | `read` | Get Agent Review Observation Suggestions 🧪 |
| `assessments.get` | `drata.api.assessments.get` | `read` | Get Assessment 🧪 |
| `assessments.getAssessmentsStats` | `drata.api.assessments.getAssessmentsStats` | `read` | Get Assessments Stats 🧪 |
| `assessments.list` | `drata.api.assessments.list` | `read` | List Assessments 🧪 |
| `assets.get` | `drata.api.assets.get` | `read` | Get Asset |
| `assets.list` | `drata.api.assets.list` | `read` | List Assets |
| `auditRequestDcfSuggestions.getDcfSuggestion` | `drata.api.auditRequestDcfSuggestions.getDcfSuggestion` | `read` | Get Audit Request DCF Suggestion 🧪 |
| `auditRequestDcfSuggestions.listDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.listDcfSuggestions` | `read` | List Audit Request DCF Suggestions 🧪 |
| `auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `drata.api.auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `read` | Get Audit Request Evidence Analysis 🧪 |
| `auditRequests.get` | `drata.api.auditRequests.get` | `read` | Get Audit Request |
| `auditRequests.list` | `drata.api.auditRequests.list` | `read` | List Audit Requests |
| `auditRequests.listAuditRequestControls` | `drata.api.auditRequests.listAuditRequestControls` | `read` | List Audit Request Controls |
| `auditRequests.listAuditRequestEvidence` | `drata.api.auditRequests.listAuditRequestEvidence` | `read` | List Audit Request Evidence |
| `audits.get` | `drata.api.audits.get` | `read` | Get Audit |
| `audits.list` | `drata.api.audits.list` | `read` | List Audits |
| `audits.listAuditPersonnel` | `drata.api.audits.listAuditPersonnel` | `read` | List Audit Personnel |
| `audits.listAuditRequestOwners` | `drata.api.audits.listAuditRequestOwners` | `read` | List Audit Request Owners |
| `companies.getCompany` | `drata.api.companies.getCompany` | `read` | Get Company |
| `complianceCheckExclusions.list` | `drata.api.complianceCheckExclusions.list` | `read` | List Compliance Check Exclusions |
| `controlNotes.get` | `drata.api.controlNotes.get` | `read` | Get Control Note |
| `controlNotes.getControlNotes` | `drata.api.controlNotes.getControlNotes` | `read` | List Control Notes |
| `controlOwners.getControlOwnersForAControl` | `drata.api.controlOwners.getControlOwnersForAControl` | `read` | List Control Owners |
| `controls.compareControlRequirements` | `drata.api.controls.compareControlRequirements` | `read` | Compare Control Requirements |
| `controls.getControlById` | `drata.api.controls.getControlById` | `read` | Get Control |
| `controls.getControls` | `drata.api.controls.getControls` | `read` | List Controls |
| `controls.getMappedRequirements` | `drata.api.controls.getMappedRequirements` | `read` | List Requirements for Control |
| `controlTickets.getControlTickets` | `drata.api.controlTickets.getControlTickets` | `read` | List Control Tickets |
| `controlWorkspaceGroups.get` | `drata.api.controlWorkspaceGroups.get` | `read` | Get Control Workspace Group 🧪 |
| `customFieldDefinitions.get` | `drata.api.customFieldDefinitions.get` | `read` | Get Custom Field Definition |
| `customFieldDefinitions.list` | `drata.api.customFieldDefinitions.list` | `read` | List Custom Field Definitions |
| `deviceDocuments.getDeviceDocuments` | `drata.api.deviceDocuments.getDeviceDocuments` | `read` | List Device Documents |
| `devices.get` | `drata.api.devices.get` | `read` | Get Device |
| `devices.getDeviceApps` | `drata.api.devices.getDeviceApps` | `read` | List Apps for Device |
| `devices.getDevices` | `drata.api.devices.getDevices` | `read` | List Devices |
| `devices.getDevicesForPersonnel` | `drata.api.devices.getDevicesForPersonnel` | `read` | List Devices for Personnel |
| `discoveredVendors.list` | `drata.api.discoveredVendors.list` | `read` | List Discovered Vendors |
| `events.get` | `drata.api.events.get` | `read` | Get Event |
| `events.list` | `drata.api.events.list` | `read` | List Events |
| `evidence.get` | `drata.api.evidence.get` | `read` | Get Evidence Item |
| `evidence.list` | `drata.api.evidence.list` | `read` | List Evidence Items |
| `evidenceLibrary.get` | `drata.api.evidenceLibrary.get` | `read` | Get Evidence Library Item |
| `evidenceLibrary.list` | `drata.api.evidenceLibrary.list` | `read` | List Evidence Library Items |
| `frameworks.getFrameworkRequirementsLegacy` | `drata.api.frameworks.getFrameworkRequirementsLegacy` | `read` | List Framework Requirements |
| `frameworks.getFrameworks` | `drata.api.frameworks.getFrameworks` | `read` | List Frameworks |
| `frameworks.listFrameworkRequirementControls` | `drata.api.frameworks.listFrameworkRequirementControls` | `read` | List Controls for a Framework Requirement |
| `frameworks.listFrameworkRequirements` | `drata.api.frameworks.listFrameworkRequirements` | `read` | List Framework Requirements |
| `groups.list` | `drata.api.groups.list` | `read` | List Groups |
| `infrastructureUserIdentities.getInfrastructureUserIdentity` | `drata.api.infrastructureUserIdentities.getInfrastructureUserIdentity` | `read` | Get Infrastructure User Identity |
| `infrastructureUserIdentities.list` | `drata.api.infrastructureUserIdentities.list` | `read` | List Infrastructure User Identities |
| `infrastructureUserIdentities.listInfrastructureUserIdentityActions` | `drata.api.infrastructureUserIdentities.listInfrastructureUserIdentityActions` | `read` | List Infrastructure User Identity Actions |
| `inherentRisk.getInherentRiskClassification` | `drata.api.inherentRisk.getInherentRiskClassification` | `read` | Get Vendor Inherent Risk Classification 🧪 |
| `inherentRisk.getInherentRiskRules` | `drata.api.inherentRisk.getInherentRiskRules` | `read` | Get Vendor Inherent Risk Rules |
| `monitoringTestTickets.get` | `drata.api.monitoringTestTickets.get` | `read` | Get Monitoring Test Ticket |
| `monitoringTestTickets.getMonitoringTestTickets` | `drata.api.monitoringTestTickets.getMonitoringTestTickets` | `read` | List Monitoring Test Tickets |
| `monitors.get` | `drata.api.monitors.get` | `read` | Get Monitoring Test |
| `monitors.list` | `drata.api.monitors.list` | `read` | List Monitoring Tests |
| `monitors.listMonitorCodebaseExclusions` | `drata.api.monitors.listMonitorCodebaseExclusions` | `read` | List Monitoring Test Codebase Exclusions |
| `monitors.listMonitorExclusions` | `drata.api.monitors.listMonitorExclusions` | `read` | List Monitoring Test Exclusions |
| `monitors.listMonitorTestFailures` | `drata.api.monitors.listMonitorTestFailures` | `read` | List Monitoring Test Failures |
| `monitors.listMonitorTestPasses` | `drata.api.monitors.listMonitorTestPasses` | `read` | List Monitoring Test Passes |
| `observations.get` | `drata.api.observations.get` | `read` | Get Observation 🧪 |
| `observations.list` | `drata.api.observations.list` | `read` | List Observations 🧪 |
| `personnel.getPerson` | `drata.api.personnel.getPerson` | `read` | Get Personnel |
| `personnel.list` | `drata.api.personnel.list` | `read` | List Personnel |
| `personnel.searchPersonnel` | `drata.api.personnel.searchPersonnel` | `read` | Search Personnel within a workspace |
| `personnel.searchPersonnelAcrossWorkspaces` | `drata.api.personnel.searchPersonnelAcrossWorkspaces` | `read` | Search Personnel across all workspaces |
| `policies.getApprovalConfiguration` | `drata.api.policies.getApprovalConfiguration` | `read` | Get Policy Approval Configuration |
| `policies.getPolicy` | `drata.api.policies.getPolicy` | `read` | Get Policy |
| `policies.getPolicyVersion` | `drata.api.policies.getPolicyVersion` | `read` | Get Policy Version |
| `policies.list` | `drata.api.policies.list` | `read` | List Policies |
| `policies.listPolicyActions` | `drata.api.policies.listPolicyActions` | `read` | List Policy Actions |
| `policies.listPolicyVersions` | `drata.api.policies.listPolicyVersions` | `read` | List Policy Versions |
| `policyLanguages.getPolicyLanguageVersion` | `drata.api.policyLanguages.getPolicyLanguageVersion` | `read` | Get Policy Language Version |
| `policyLanguages.listPolicyLanguageSettings` | `drata.api.policyLanguages.listPolicyLanguageSettings` | `read` | List Policy Language Settings |
| `policyLanguages.listPolicyLanguageVersions` | `drata.api.policyLanguages.listPolicyLanguageVersions` | `read` | List Policy Language Versions |
| `policyLanguages.listPolicyVersionLanguages` | `drata.api.policyLanguages.listPolicyVersionLanguages` | `read` | List Policy Version Languages |
| `residualRisk.get` | `drata.api.residualRisk.get` | `read` | Get Security Review Residual Risk 🧪 |
| `riskDocuments.list` | `drata.api.riskDocuments.list` | `read` | List Risk Documents |
| `riskLibrary.getRiskLibraryItem` | `drata.api.riskLibrary.getRiskLibraryItem` | `read` | Get Risk Library Item by ID. |
| `riskLibrary.list` | `drata.api.riskLibrary.list` | `read` | List Risk Libraries |
| `riskManagement.getRisk` | `drata.api.riskManagement.getRisk` | `read` | Get Risk |
| `riskManagement.getRiskInsights` | `drata.api.riskManagement.getRiskInsights` | `read` | Get Risk Insights |
| `riskManagement.getRiskPostureOverTime` | `drata.api.riskManagement.getRiskPostureOverTime` | `read` | Get Risk posture over time |
| `riskManagement.getRiskReport` | `drata.api.riskManagement.getRiskReport` | `read` | Download Risks report |
| `riskManagement.getRiskSettings` | `drata.api.riskManagement.getRiskSettings` | `read` | Get Risk settings |
| `riskManagement.getRiskStatistics` | `drata.api.riskManagement.getRiskStatistics` | `read` | Get Risk statistics |
| `riskManagement.listRiskCategories` | `drata.api.riskManagement.listRiskCategories` | `read` | List Risk Categories |
| `riskManagement.listRisks` | `drata.api.riskManagement.listRisks` | `read` | List Risks |
| `riskManagement.searchRisks` | `drata.api.riskManagement.searchRisks` | `read` | Search Risks by Risk Register |
| `riskManagement.searchRisksAcrossRegisters` | `drata.api.riskManagement.searchRisksAcrossRegisters` | `read` | Search Risks |
| `riskNotes.get` | `drata.api.riskNotes.get` | `read` | Get Risk Note |
| `riskNotes.getRiskNotes` | `drata.api.riskNotes.getRiskNotes` | `read` | List Risk Notes |
| `riskRegister.get` | `drata.api.riskRegister.get` | `read` | Get Risk Register |
| `riskRegister.listRiskRegisters` | `drata.api.riskRegister.listRiskRegisters` | `read` | List Risk Registers |
| `riskTickets.getRiskTickets` | `drata.api.riskTickets.getRiskTickets` | `read` | List Risk Tickets |
| `roles.get` | `drata.api.roles.get` | `read` | Get Role |
| `roles.list` | `drata.api.roles.list` | `read` | List Roles |
| `roles.listUsers` | `drata.api.roles.listUsers` | `read` | List Users with Role |
| `scopedPersonnelGroups.getScopedPersonnelCounts` | `drata.api.scopedPersonnelGroups.getScopedPersonnelCounts` | `read` | Get Workspace Scoped Personnel Counts 🧪 |
| `scopedPersonnelGroups.list` | `drata.api.scopedPersonnelGroups.list` | `read` | List Workspace Scoped Personnel Groups 🧪 |
| `securityReviewNotes.getNote` | `drata.api.securityReviewNotes.getNote` | `read` | Get Note 🧪 |
| `securityReviewNotes.listNotes` | `drata.api.securityReviewNotes.listNotes` | `read` | List Notes 🧪 |
| `tasks.get` | `drata.api.tasks.get` | `read` | Get Task |
| `tasks.list` | `drata.api.tasks.list` | `read` | List Tasks |
| `trustOverview.get` | `drata.api.trustOverview.get` | `read` | Get Vendor Trust Center Overview |
| `upcomingTasks.list` | `drata.api.upcomingTasks.list` | `read` | List Upcoming Tasks |
| `userDocuments.list` | `drata.api.userDocuments.list` | `read` | List User Documents |
| `users.get` | `drata.api.users.get` | `read` | Get User |
| `users.list` | `drata.api.users.list` | `read` | List Users |
| `usersPolicies.getPolicyVersionsForUser` | `drata.api.usersPolicies.getPolicyVersionsForUser` | `read` | Get User's Assigned Policy details |
| `vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `drata.api.vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `read` | Get Vendor Security Review Workflow 🧪 |
| `vendorCatalog.searchVendorCatalog` | `drata.api.vendorCatalog.searchVendorCatalog` | `read` | Search Vendor Catalog |
| `vendorCriteria.getVendorCriterion` | `drata.api.vendorCriteria.getVendorCriterion` | `read` | Get Vendor Criterion |
| `vendorCriteria.list` | `drata.api.vendorCriteria.list` | `read` | List Vendor Criteria |
| `vendorCriteriaCreations.list` | `drata.api.vendorCriteriaCreations.list` | `read` | List Vendor Criteria Creations |
| `vendorDocuments.getVendorDocuments` | `drata.api.vendorDocuments.getVendorDocuments` | `read` | List Vendor Documents |
| `vendorQuestionnaires.get` | `drata.api.vendorQuestionnaires.get` | `read` | Get Vendor Questionnaire |
| `vendorQuestionnaires.list` | `drata.api.vendorQuestionnaires.list` | `read` | List Vendor Questionnaires |
| `vendorQuestionnaires.listVendorQuestionnaireQuestions` | `drata.api.vendorQuestionnaires.listVendorQuestionnaireQuestions` | `read` | List Vendor Questionnaire Questions |
| `vendorQuestionnaireTemplates.list` | `drata.api.vendorQuestionnaireTemplates.list` | `read` | List Vendor Questionnaire Templates |
| `vendorQuestionnaireTemplates.listVendorQuestionnaireTemplateQuestions` | `drata.api.vendorQuestionnaireTemplates.listVendorQuestionnaireTemplateQuestions` | `read` | List Vendor Questionnaire Template Questions |
| `vendorRiskLevels.list` | `drata.api.vendorRiskLevels.list` | `read` | List Vendor Risk Levels |
| `vendors.get` | `drata.api.vendors.get` | `read` | Get Vendor |
| `vendors.getVendorStats` | `drata.api.vendors.getVendorStats` | `read` | Get Vendor Statistics |
| `vendors.list` | `drata.api.vendors.list` | `read` | List Vendors |
| `vendors.searchVendors` | `drata.api.vendors.searchVendors` | `read` | Search Vendors |
| `vendorSecurityReviews.get` | `drata.api.vendorSecurityReviews.get` | `read` | Get Vendor Security Review 🧪 |
| `vendorSecurityReviews.getVendorSecurityReviewSummaryStatus` | `drata.api.vendorSecurityReviews.getVendorSecurityReviewSummaryStatus` | `read` | Get Vendor Security Review Summary 🧪 |
| `vendorSecurityReviews.list` | `drata.api.vendorSecurityReviews.list` | `read` | List Vendor Security Reviews |
| `vendorSecurityReviews.listSecurityReviewActions` | `drata.api.vendorSecurityReviews.listSecurityReviewActions` | `read` | List Security Review Actions 🧪 |
| `vendorSecurityReviews.listVendorSecurityReviewsAcrossVendors` | `drata.api.vendorSecurityReviews.listVendorSecurityReviewsAcrossVendors` | `read` | List Vendor Security Reviews Across Vendors |
| `vendorSecurityReviews.listVendorSecurityReviewSecurityQuestionnaires` | `drata.api.vendorSecurityReviews.listVendorSecurityReviewSecurityQuestionnaires` | `read` | List Security Review Questionnaires 🧪 |
| `vendorTypes.list` | `drata.api.vendorTypes.list` | `read` | List Vendor Types |
| `versionControlUserIdentities.getVersionControlUserIdentity` | `drata.api.versionControlUserIdentities.getVersionControlUserIdentity` | `read` | Get Version Control User Identity |
| `versionControlUserIdentities.list` | `drata.api.versionControlUserIdentities.list` | `read` | List Version Control User Identities |
| `versionControlUserIdentities.listVersionControlUserIdentityActions` | `drata.api.versionControlUserIdentities.listVersionControlUserIdentityActions` | `read` | List Version Control User Identity Actions |
| `workspaces.list` | `drata.api.workspaces.list` | `read` | List Workspaces |

## Auth

API key from Settings → API Keys, or OAuth client secret.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/drata

## License

Apache-2.0
