# @corsair-dev/drata

Manage Drata controls, audits, evidence, policies, access reviews, vendors and personnel across workspaces.

## Install

```bash
pnpm add @corsair-dev/drata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessReview.conductReview` | `drata.api.accessReview.conductReview` | `destructive` | Conduct Access Review |
| `accessReview.createApplication` | `drata.api.accessReview.createApplication` | `write` | Create Access Review Application |
| `accessReview.deleteApplication` | `drata.api.accessReview.deleteApplication` | `destructive` | Delete Access Review Application |
| `accessReview.getApplication` | `drata.api.accessReview.getApplication` | `read` | Get Access Review Application |
| `accessReview.getPeriod` | `drata.api.accessReview.getPeriod` | `read` | Get Access Review |
| `accessReview.getPeriodApplication` | `drata.api.accessReview.getPeriodApplication` | `read` | Get Application in Access Review |
| `accessReview.getPeriodEvidencePackage` | `drata.api.accessReview.getPeriodEvidencePackage` | `read` | Download Access Review Evidence Package |
| `accessReview.listApplications` | `drata.api.accessReview.listApplications` | `read` | List Access Review Applications |
| `accessReview.listApplicationUsers` | `drata.api.accessReview.listApplicationUsers` | `read` | List Access Review Application Users |
| `accessReview.listPeriodApplicationUsers` | `drata.api.accessReview.listPeriodApplicationUsers` | `read` | List Application Users in Access Review |
| `accessReview.listPeriods` | `drata.api.accessReview.listPeriods` | `read` | List Access Reviews |
| `accessReview.loadApplicationUsers` | `drata.api.accessReview.loadApplicationUsers` | `destructive` | Create or Update Access Review Application Users |
| `accessReview.performPeriodAction` | `drata.api.accessReview.performPeriodAction` | `destructive` | Perform Access Review Action |
| `accessReview.performPeriodApplicationAction` | `drata.api.accessReview.performPeriodApplicationAction` | `destructive` | Perform Access Review Application Action |
| `accessReview.updateApplication` | `drata.api.accessReview.updateApplication` | `write` | Update Access Review Application |
| `accessReview.updatePeriodApplication` | `drata.api.accessReview.updatePeriodApplication` | `write` | Update Application Reviewers in Access Review |
| `agentReviews.collectPublicDocuments` | `drata.api.agentReviews.collectPublicDocuments` | `destructive` | Collect Agent Review Public Trust Center Documents 🧪 |
| `agentReviews.confirmCriteria` | `drata.api.agentReviews.confirmCriteria` | `write` | Confirm Agent Review Criteria 🧪 |
| `agentReviews.finalize` | `drata.api.agentReviews.finalize` | `destructive` | Finalize Agent Review 🧪 |
| `agentReviews.generateFollowUpQuestionnaire` | `drata.api.agentReviews.generateFollowUpQuestionnaire` | `destructive` | Generate Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.getAccessRequestRequirements` | `drata.api.agentReviews.getAccessRequestRequirements` | `destructive` | Get Agent Review Trust Center Access Request Requirements 🧪 |
| `agentReviews.getFollowUpQuestionnaire` | `drata.api.agentReviews.getFollowUpQuestionnaire` | `read` | Get Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.getObservationSuggestions` | `drata.api.agentReviews.getObservationSuggestions` | `read` | Get Agent Review Observation Suggestions 🧪 |
| `agentReviews.initiate` | `drata.api.agentReviews.initiate` | `destructive` | Start Agent Review on Security Review 🧪 |
| `agentReviews.provideTrustCenterAccessLink` | `drata.api.agentReviews.provideTrustCenterAccessLink` | `destructive` | Provide Agent Review Trust Center Access Link 🧪 |
| `agentReviews.requestObservationSuggestions` | `drata.api.agentReviews.requestObservationSuggestions` | `destructive` | Suggest Agent Review Observations 🧪 |
| `agentReviews.requestTrustCenterAccess` | `drata.api.agentReviews.requestTrustCenterAccess` | `destructive` | Request Agent Review Trust Center Access 🧪 |
| `agentReviews.sendFollowUpQuestionnaire` | `drata.api.agentReviews.sendFollowUpQuestionnaire` | `destructive` | Send Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.skipTrustCenterAccessRequest` | `drata.api.agentReviews.skipTrustCenterAccessRequest` | `destructive` | Skip Agent Review Trust Center Access Request 🧪 |
| `agentReviews.startAssessment` | `drata.api.agentReviews.startAssessment` | `destructive` | Start Agent Review Assessment 🧪 |
| `agentReviews.stopAssessment` | `drata.api.agentReviews.stopAssessment` | `destructive` | Stop Agent Review Assessment 🧪 |
| `agentReviews.uploadDocuments` | `drata.api.agentReviews.uploadDocuments` | `write` | Add Agent Review Documents 🧪 |
| `assessments.get` | `drata.api.assessments.get` | `read` | Get Assessment 🧪 |
| `assessments.getStats` | `drata.api.assessments.getStats` | `read` | Get Assessments Stats 🧪 |
| `assessments.list` | `drata.api.assessments.list` | `read` | List Assessments 🧪 |
| `assets.create` | `drata.api.assets.create` | `write` | Create Asset |
| `assets.delete` | `drata.api.assets.delete` | `destructive` | Remove Asset |
| `assets.get` | `drata.api.assets.get` | `read` | Get Asset |
| `assets.list` | `drata.api.assets.list` | `read` | List Assets |
| `assets.update` | `drata.api.assets.update` | `write` | Update Asset |
| `auditRequestControls.mapControls` | `drata.api.auditRequestControls.mapControls` | `destructive` | Map Audit Request Controls 🧪 |
| `auditRequestControls.unmapControls` | `drata.api.auditRequestControls.unmapControls` | `destructive` | Unmap Audit Request Controls 🧪 |
| `auditRequestDcfSuggestions.acceptDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.acceptDcfSuggestions` | `destructive` | Accept Audit Request DCF Suggestions 🧪 |
| `auditRequestDcfSuggestions.decideDcfSuggestion` | `drata.api.auditRequestDcfSuggestions.decideDcfSuggestion` | `destructive` | Decide an Audit Request DCF Suggestion 🧪 |
| `auditRequestDcfSuggestions.generateDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.generateDcfSuggestions` | `destructive` | Generate Audit Request DCF Suggestions 🧪 |
| `auditRequestDcfSuggestions.getDcfSuggestion` | `drata.api.auditRequestDcfSuggestions.getDcfSuggestion` | `read` | Get Audit Request DCF Suggestion 🧪 |
| `auditRequestDcfSuggestions.listDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.listDcfSuggestions` | `read` | List Audit Request DCF Suggestions 🧪 |
| `auditRequestEvidenceAnalysis.decideEvidenceAnalysis` | `drata.api.auditRequestEvidenceAnalysis.decideEvidenceAnalysis` | `destructive` | Decide an Audit Request Evidence Analysis 🧪 |
| `auditRequestEvidenceAnalysis.evaluateEvidence` | `drata.api.auditRequestEvidenceAnalysis.evaluateEvidence` | `destructive` | Evaluate Audit Request Evidence 🧪 |
| `auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `drata.api.auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `read` | Get Audit Request Evidence Analysis 🧪 |
| `auditRequests.get` | `drata.api.auditRequests.get` | `read` | Get Audit Request |
| `auditRequests.list` | `drata.api.auditRequests.list` | `read` | List Audit Requests |
| `auditRequests.listControls` | `drata.api.auditRequests.listControls` | `read` | List Audit Request Controls |
| `auditRequests.listEvidence` | `drata.api.auditRequests.listEvidence` | `read` | List Audit Request Evidence |
| `audits.create` | `drata.api.audits.create` | `destructive` | Create Audit |
| `audits.get` | `drata.api.audits.get` | `read` | Get Audit |
| `audits.list` | `drata.api.audits.list` | `read` | List Audits |
| `audits.listPersonnel` | `drata.api.audits.listPersonnel` | `read` | List Audit Personnel |
| `audits.listRequestOwners` | `drata.api.audits.listRequestOwners` | `read` | List Audit Request Owners |
| `awsConnections.create` | `drata.api.awsConnections.create` | `destructive` | Create AWS Connection |
| `awsConnections.delete` | `drata.api.awsConnections.delete` | `destructive` | Delete AWS Connection |
| `awsConnections.get` | `drata.api.awsConnections.get` | `read` | Get AWS Connection |
| `awsConnections.list` | `drata.api.awsConnections.list` | `read` | List AWS Connections |
| `awsConnections.update` | `drata.api.awsConnections.update` | `destructive` | Update AWS Connection |
| `azureConnections.create` | `drata.api.azureConnections.create` | `destructive` | Create Azure Connection |
| `azureConnections.delete` | `drata.api.azureConnections.delete` | `destructive` | Delete Azure Connection |
| `azureConnections.get` | `drata.api.azureConnections.get` | `read` | Get Azure Connection |
| `azureConnections.list` | `drata.api.azureConnections.list` | `read` | List Azure Connections |
| `azureConnections.update` | `drata.api.azureConnections.update` | `destructive` | Update Azure Connection |
| `backgroundChecks.create` | `drata.api.backgroundChecks.create` | `destructive` | Create Manual Background Check |
| `companies.get` | `drata.api.companies.get` | `read` | Get Company |
| `complianceCheckExclusions.bulkDeleteExclusions` | `drata.api.complianceCheckExclusions.bulkDeleteExclusions` | `destructive` | Delete Personnel Compliance Check Exclusions |
| `complianceCheckExclusions.bulkExcludePersonnel` | `drata.api.complianceCheckExclusions.bulkExcludePersonnel` | `destructive` | Exclude Personnel Compliance Checks |
| `complianceCheckExclusions.list` | `drata.api.complianceCheckExclusions.list` | `read` | List Compliance Check Exclusions |
| `controlNotes.create` | `drata.api.controlNotes.create` | `write` | Create Control Note |
| `controlNotes.deleteNote` | `drata.api.controlNotes.deleteNote` | `destructive` | Delete Control Note |
| `controlNotes.get` | `drata.api.controlNotes.get` | `read` | Get Control Note |
| `controlNotes.list` | `drata.api.controlNotes.list` | `read` | List Control Notes |
| `controlNotes.updateNote` | `drata.api.controlNotes.updateNote` | `write` | Update Control Note |
| `controlOwners.create` | `drata.api.controlOwners.create` | `write` | Add Control Owner |
| `controlOwners.delete` | `drata.api.controlOwners.delete` | `destructive` | Delete Control Owner |
| `controlOwners.list` | `drata.api.controlOwners.list` | `read` | List Control Owners |
| `controlOwners.replace` | `drata.api.controlOwners.replace` | `destructive` | Modify Control Owners |
| `controls.compareControlRequirements` | `drata.api.controls.compareControlRequirements` | `read` | Compare Control Requirements |
| `controls.create` | `drata.api.controls.create` | `write` | Create Control |
| `controls.get` | `drata.api.controls.get` | `read` | Get Control |
| `controls.getMappedRequirements` | `drata.api.controls.getMappedRequirements` | `read` | List Requirements for Control |
| `controls.list` | `drata.api.controls.list` | `read` | List Controls |
| `controls.modify` | `drata.api.controls.modify` | `write` | Modify Control |
| `controls.performAction` | `drata.api.controls.performAction` | `destructive` | Perform Control Action |
| `controls.resetControlRequirementMappings` | `drata.api.controls.resetControlRequirementMappings` | `destructive` | Reset Control Requirement Mappings |
| `controlTickets.create` | `drata.api.controlTickets.create` | `destructive` | Create Control Ticket |
| `controlTickets.link` | `drata.api.controlTickets.link` | `write` | Link Control Ticket |
| `controlTickets.list` | `drata.api.controlTickets.list` | `read` | List Control Tickets |
| `controlTickets.unlink` | `drata.api.controlTickets.unlink` | `destructive` | Unlink Control Ticket |
| `controlWorkspaceGroups.get` | `drata.api.controlWorkspaceGroups.get` | `read` | Get Control Workspace Group 🧪 |
| `customConnections.create` | `drata.api.customConnections.create` | `destructive` | Create Custom Connection |
| `customConnections.delete` | `drata.api.customConnections.delete` | `destructive` | Delete Custom Connection |
| `customConnections.get` | `drata.api.customConnections.get` | `read` | Get Custom Connection |
| `customConnections.getResourceAttributes` | `drata.api.customConnections.getResourceAttributes` | `read` | Get Custom Connection Resource Attributes |
| `customConnections.list` | `drata.api.customConnections.list` | `read` | List Custom Connections |
| `customConnections.update` | `drata.api.customConnections.update` | `destructive` | Update Custom Connection |
| `customDataRecords.createCustomData` | `drata.api.customDataRecords.createCustomData` | `write` | Upsert Custom Data Records |
| `customDataRecords.deleteCustomData` | `drata.api.customDataRecords.deleteCustomData` | `destructive` | Delete Custom Connection Data Record |
| `customDataRecords.list` | `drata.api.customDataRecords.list` | `read` | List Custom Data Records |
| `customDataRecords.listSessions` | `drata.api.customDataRecords.listSessions` | `read` | List Custom Data Sessions |
| `customDataRecords.performSessionAction` | `drata.api.customDataRecords.performSessionAction` | `destructive` | Perform Session Action |
| `customDataRecords.updateCustomData` | `drata.api.customDataRecords.updateCustomData` | `write` | Update Custom Data Record |
| `customDataRecords.uploadSessionRecords` | `drata.api.customDataRecords.uploadSessionRecords` | `write` | Upsert Custom Data Records with Session Management |
| `customFieldDefinitions.create` | `drata.api.customFieldDefinitions.create` | `write` | Create Custom Field Definition |
| `customFieldDefinitions.get` | `drata.api.customFieldDefinitions.get` | `read` | Get Custom Field Definition |
| `customFieldDefinitions.list` | `drata.api.customFieldDefinitions.list` | `read` | List Custom Field Definitions |
| `customHrisUserIdentities.create` | `drata.api.customHrisUserIdentities.create` | `destructive` | Create or Update HRIS User Identities |
| `customHrisUserIdentities.delete` | `drata.api.customHrisUserIdentities.delete` | `destructive` | Delete HRIS User Identity |
| `customHrisUserIdentities.get` | `drata.api.customHrisUserIdentities.get` | `read` | Get HRIS User Identity |
| `customHrisUserIdentities.list` | `drata.api.customHrisUserIdentities.list` | `read` | List HRIS User Identities |
| `deviceDocuments.delete` | `drata.api.deviceDocuments.delete` | `destructive` | Delete Device Document |
| `deviceDocuments.get` | `drata.api.deviceDocuments.get` | `read` | Get Device Document |
| `deviceDocuments.list` | `drata.api.deviceDocuments.list` | `read` | List Device Documents |
| `deviceDocuments.uploadDocumentForDevice` | `drata.api.deviceDocuments.uploadDocumentForDevice` | `write` | Upload Device Document |
| `devices.createForCustomConnection` | `drata.api.devices.createForCustomConnection` | `destructive` | Create or update Device for Custom Connection 🧪 |
| `devices.deleteFromCustomConnection` | `drata.api.devices.deleteFromCustomConnection` | `destructive` | Delete Device |
| `devices.get` | `drata.api.devices.get` | `read` | Get Device |
| `devices.list` | `drata.api.devices.list` | `read` | List Devices |
| `devices.listApps` | `drata.api.devices.listApps` | `read` | List Apps for Device |
| `devices.listForConnection` | `drata.api.devices.listForConnection` | `read` | List Devices for Connection 🧪 |
| `devices.listForPerson` | `drata.api.devices.listForPerson` | `read` | List Devices for Personnel |
| `discoveredVendors.convertDiscoveredVendor` | `drata.api.discoveredVendors.convertDiscoveredVendor` | `write` | Convert Discovered Vendor |
| `discoveredVendors.convertDiscoveredVendors` | `drata.api.discoveredVendors.convertDiscoveredVendors` | `write` | Convert Discovered Vendors |
| `discoveredVendors.delete` | `drata.api.discoveredVendors.delete` | `destructive` | Delete Discovered Vendor |
| `discoveredVendors.deleteDiscoveredVendors` | `drata.api.discoveredVendors.deleteDiscoveredVendors` | `destructive` | Delete Discovered Vendors |
| `discoveredVendors.list` | `drata.api.discoveredVendors.list` | `read` | List Discovered Vendors |
| `events.createDownloadJob` | `drata.api.events.createDownloadJob` | `destructive` | Create Event PDF Download Job |
| `events.get` | `drata.api.events.get` | `read` | Get Event |
| `events.getDownloadJobStatus` | `drata.api.events.getDownloadJobStatus` | `read` | Get Event PDF Export |
| `events.list` | `drata.api.events.list` | `read` | List Events |
| `evidence.create` | `drata.api.evidence.create` | `write` | Create Evidence |
| `evidence.createArtifactAction` | `drata.api.evidence.createArtifactAction` | `destructive` | Perform Evidence Artifact Action |
| `evidence.delete` | `drata.api.evidence.delete` | `destructive` | Delete Evidence |
| `evidence.deleteArtifact` | `drata.api.evidence.deleteArtifact` | `destructive` | Delete Evidence Artifact |
| `evidence.get` | `drata.api.evidence.get` | `read` | Get Evidence Item |
| `evidence.list` | `drata.api.evidence.list` | `read` | List Evidence Items |
| `evidence.listArtifacts` | `drata.api.evidence.listArtifacts` | `read` | List Evidence Artifacts |
| `evidence.update` | `drata.api.evidence.update` | `write` | Update Evidence |
| `evidence.updateArtifact` | `drata.api.evidence.updateArtifact` | `write` | Update Evidence Artifact |
| `evidence.uploadArtifactFile` | `drata.api.evidence.uploadArtifactFile` | `write` | Upload Evidence Artifact File |
| `evidenceLibrary.create` | `drata.api.evidenceLibrary.create` | `write` | Create Evidence Library Item |
| `evidenceLibrary.delete` | `drata.api.evidenceLibrary.delete` | `destructive` | Delete Evidence Library Item |
| `evidenceLibrary.get` | `drata.api.evidenceLibrary.get` | `read` | Get Evidence Library Item |
| `evidenceLibrary.getVersion` | `drata.api.evidenceLibrary.getVersion` | `read` | Get Evidence Library Version |
| `evidenceLibrary.list` | `drata.api.evidenceLibrary.list` | `read` | List Evidence Library Items |
| `evidenceLibrary.update` | `drata.api.evidenceLibrary.update` | `write` | Update Evidence Library Item |
| `frameworks.create` | `drata.api.frameworks.create` | `write` | Create Custom Framework |
| `frameworks.createRequirements` | `drata.api.frameworks.createRequirements` | `write` | Create Framework Requirements |
| `frameworks.list` | `drata.api.frameworks.list` | `read` | List Frameworks |
| `frameworks.listRequirementControls` | `drata.api.frameworks.listRequirementControls` | `read` | List Controls for a Framework Requirement |
| `frameworks.listRequirements` | `drata.api.frameworks.listRequirements` | `read` | List Framework Requirements |
| `frameworks.update` | `drata.api.frameworks.update` | `write` | Update Custom Framework |
| `frameworks.updateRequirement` | `drata.api.frameworks.updateRequirement` | `write` | Update Framework Requirement |
| `gcpConnections.create` | `drata.api.gcpConnections.create` | `destructive` | Create GCP Connection |
| `gcpConnections.delete` | `drata.api.gcpConnections.delete` | `destructive` | Delete GCP Connection |
| `gcpConnections.get` | `drata.api.gcpConnections.get` | `read` | Get GCP Connection |
| `gcpConnections.list` | `drata.api.gcpConnections.list` | `read` | List GCP Connections |
| `gcpConnections.update` | `drata.api.gcpConnections.update` | `destructive` | Update GCP Connection |
| `gitlabConnections.create` | `drata.api.gitlabConnections.create` | `destructive` | Create GitLab Connection |
| `gitlabConnections.delete` | `drata.api.gitlabConnections.delete` | `destructive` | Delete GitLab Connection |
| `gitlabConnections.get` | `drata.api.gitlabConnections.get` | `read` | Get GitLab Connection |
| `gitlabConnections.list` | `drata.api.gitlabConnections.list` | `read` | List GitLab Connections |
| `gitlabConnections.update` | `drata.api.gitlabConnections.update` | `destructive` | Update GitLab Connection |
| `groups.list` | `drata.api.groups.list` | `read` | List Groups |
| `infrastructureUserIdentities.get` | `drata.api.infrastructureUserIdentities.get` | `read` | Get Infrastructure User Identity |
| `infrastructureUserIdentities.list` | `drata.api.infrastructureUserIdentities.list` | `read` | List Infrastructure User Identities |
| `infrastructureUserIdentities.listActions` | `drata.api.infrastructureUserIdentities.listActions` | `read` | List Infrastructure User Identity Actions |
| `infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `drata.api.infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `destructive` | Perform Infrastructure User Identity Action |
| `inherentRisk.classifyInherentRisk` | `drata.api.inherentRisk.classifyInherentRisk` | `write` | Classify Vendor Inherent Risk 🧪 |
| `inherentRisk.getClassification` | `drata.api.inherentRisk.getClassification` | `read` | Get Vendor Inherent Risk Classification 🧪 |
| `inherentRisk.getRules` | `drata.api.inherentRisk.getRules` | `read` | Get Vendor Inherent Risk Rules |
| `inherentRisk.replaceInherentRiskRules` | `drata.api.inherentRisk.replaceInherentRiskRules` | `destructive` | Replace Vendor Inherent Risk Rules |
| `inherentRisk.resetInherentRiskRules` | `drata.api.inherentRisk.resetInherentRiskRules` | `destructive` | Reset Vendor Inherent Risk Rules |
| `inherentRisk.update` | `drata.api.inherentRisk.update` | `write` | Update Vendor Inherent Risk 🧪 |
| `monitoringTestTickets.create` | `drata.api.monitoringTestTickets.create` | `destructive` | Create Monitoring Test Ticket |
| `monitoringTestTickets.get` | `drata.api.monitoringTestTickets.get` | `read` | Get Monitoring Test Ticket |
| `monitoringTestTickets.link` | `drata.api.monitoringTestTickets.link` | `write` | Link Monitoring Test Ticket |
| `monitoringTestTickets.list` | `drata.api.monitoringTestTickets.list` | `read` | List Monitoring Test Tickets |
| `monitoringTestTickets.unlink` | `drata.api.monitoringTestTickets.unlink` | `destructive` | Unlink Monitoring Test Ticket |
| `monitors.createCodebaseExclusions` | `drata.api.monitors.createCodebaseExclusions` | `destructive` | Create Monitoring Test Codebase Exclusions |
| `monitors.createCustomMonitoringTest` | `drata.api.monitors.createCustomMonitoringTest` | `write` | Create Custom Monitoring Test |
| `monitors.createExclusions` | `drata.api.monitors.createExclusions` | `destructive` | Create Monitoring Test Exclusions |
| `monitors.deleteCodebaseExclusions` | `drata.api.monitors.deleteCodebaseExclusions` | `destructive` | Delete Monitoring Test Codebase Exclusions |
| `monitors.deleteExclusions` | `drata.api.monitors.deleteExclusions` | `destructive` | Delete Monitoring Test Exclusions |
| `monitors.get` | `drata.api.monitors.get` | `read` | Get Monitoring Test |
| `monitors.list` | `drata.api.monitors.list` | `read` | List Monitoring Tests |
| `monitors.listCodebaseExclusions` | `drata.api.monitors.listCodebaseExclusions` | `read` | List Monitoring Test Codebase Exclusions |
| `monitors.listExclusions` | `drata.api.monitors.listExclusions` | `read` | List Monitoring Test Exclusions |
| `monitors.listTestFailures` | `drata.api.monitors.listTestFailures` | `read` | List Monitoring Test Failures |
| `monitors.listTestPasses` | `drata.api.monitors.listTestPasses` | `read` | List Monitoring Test Passes |
| `monitors.setPassRateTolerance` | `drata.api.monitors.setPassRateTolerance` | `destructive` | Set Monitoring Test Minimum Pass Rate |
| `monitors.update` | `drata.api.monitors.update` | `destructive` | Update Monitoring Test |
| `monitors.updateCustomMonitoringTestRecipe` | `drata.api.monitors.updateCustomMonitoringTestRecipe` | `write` | Update Custom Monitoring Test Recipe |
| `monitors.validateCustomTestRecipe` | `drata.api.monitors.validateCustomTestRecipe` | `read` | Validate Custom Monitoring Test Recipe |
| `observations.create` | `drata.api.observations.create` | `write` | Create Observation 🧪 |
| `observations.delete` | `drata.api.observations.delete` | `destructive` | Delete Observation 🧪 |
| `observations.get` | `drata.api.observations.get` | `read` | Get Observation 🧪 |
| `observations.list` | `drata.api.observations.list` | `read` | List Observations 🧪 |
| `observations.update` | `drata.api.observations.update` | `write` | Update Observation 🧪 |
| `personnel.get` | `drata.api.personnel.get` | `read` | Get Personnel |
| `personnel.list` | `drata.api.personnel.list` | `read` | List Personnel |
| `personnel.performPersonnelAction` | `drata.api.personnel.performPersonnelAction` | `destructive` | Reset Personnel Sync |
| `personnel.search` | `drata.api.personnel.search` | `read` | Search Personnel within a workspace |
| `personnel.searchAcrossWorkspaces` | `drata.api.personnel.searchAcrossWorkspaces` | `read` | Search Personnel across all workspaces |
| `personnel.update` | `drata.api.personnel.update` | `destructive` | Update Personnel |
| `policies.addApprovalConfiguration` | `drata.api.policies.addApprovalConfiguration` | `destructive` | Add Review Group Configuration |
| `policies.assignOwner` | `drata.api.policies.assignOwner` | `write` | Assign Policy Owner |
| `policies.create` | `drata.api.policies.create` | `write` | Create Policy |
| `policies.createVersion` | `drata.api.policies.createVersion` | `write` | Create Policy Version |
| `policies.get` | `drata.api.policies.get` | `read` | Get Policy |
| `policies.getApprovalConfiguration` | `drata.api.policies.getApprovalConfiguration` | `read` | Get Policy Approval Configuration |
| `policies.getVersion` | `drata.api.policies.getVersion` | `read` | Get Policy Version |
| `policies.list` | `drata.api.policies.list` | `read` | List Policies |
| `policies.listActions` | `drata.api.policies.listActions` | `read` | List Policy Actions |
| `policies.listVersions` | `drata.api.policies.listVersions` | `read` | List Policy Versions |
| `policies.modify` | `drata.api.policies.modify` | `write` | Modify Policy |
| `policies.performAction` | `drata.api.policies.performAction` | `destructive` | Perform Policy Action |
| `policies.removeApprovalConfiguration` | `drata.api.policies.removeApprovalConfiguration` | `destructive` | Remove Review Group Configuration |
| `policies.replacePolicyVersionFile` | `drata.api.policies.replacePolicyVersionFile` | `destructive` | Replace Policy Version File |
| `policies.updateApprovalConfiguration` | `drata.api.policies.updateApprovalConfiguration` | `destructive` | Update Review Group Configuration |
| `policyLanguages.getVersion` | `drata.api.policyLanguages.getVersion` | `read` | Get Policy Language Version |
| `policyLanguages.listPolicyVersionLanguages` | `drata.api.policyLanguages.listPolicyVersionLanguages` | `read` | List Policy Version Languages |
| `policyLanguages.listSettings` | `drata.api.policyLanguages.listSettings` | `read` | List Policy Language Settings |
| `policyLanguages.listVersions` | `drata.api.policyLanguages.listVersions` | `read` | List Policy Language Versions |
| `procurementConnectionMappings.getVendorMapping` | `drata.api.procurementConnectionMappings.getVendorMapping` | `read` | Get Vendor Mapping |
| `procurementConnectionMappings.updateVendorMapping` | `drata.api.procurementConnectionMappings.updateVendorMapping` | `write` | Update Vendor Mapping |
| `residualRisk.get` | `drata.api.residualRisk.get` | `read` | Get Security Review Residual Risk 🧪 |
| `residualRisk.update` | `drata.api.residualRisk.update` | `write` | Update Security Review Residual Risk 🧪 |
| `riskDocuments.delete` | `drata.api.riskDocuments.delete` | `destructive` | Delete Risk Document |
| `riskDocuments.get` | `drata.api.riskDocuments.get` | `read` | Get Risk Document |
| `riskDocuments.list` | `drata.api.riskDocuments.list` | `read` | List Risk Documents |
| `riskDocuments.upload` | `drata.api.riskDocuments.upload` | `write` | Upload Risk Documents |
| `riskLibrary.copyRiskLibrary` | `drata.api.riskLibrary.copyRiskLibrary` | `write` | Copies Risk Library Items to a Risk Register. |
| `riskLibrary.get` | `drata.api.riskLibrary.get` | `read` | Get Risk Library Item by ID. |
| `riskLibrary.list` | `drata.api.riskLibrary.list` | `read` | List Risk Libraries |
| `riskManagement.createRisk` | `drata.api.riskManagement.createRisk` | `write` | Create Risk |
| `riskManagement.createRiskCategory` | `drata.api.riskManagement.createRiskCategory` | `write` | Create Risk Category |
| `riskManagement.deleteRisk` | `drata.api.riskManagement.deleteRisk` | `destructive` | Delete Risk |
| `riskManagement.deleteRiskCategories` | `drata.api.riskManagement.deleteRiskCategories` | `destructive` | Delete Risk Categories |
| `riskManagement.deleteRisks` | `drata.api.riskManagement.deleteRisks` | `destructive` | Delete Risks |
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
| `riskManagement.updateRisk` | `drata.api.riskManagement.updateRisk` | `write` | Update Risk |
| `riskNotes.create` | `drata.api.riskNotes.create` | `write` | Create Risk Note |
| `riskNotes.delete` | `drata.api.riskNotes.delete` | `destructive` | Delete Risk Note |
| `riskNotes.get` | `drata.api.riskNotes.get` | `read` | Get Risk Note |
| `riskNotes.list` | `drata.api.riskNotes.list` | `read` | List Risk Notes |
| `riskNotes.update` | `drata.api.riskNotes.update` | `write` | Update Risk Note |
| `riskRegister.create` | `drata.api.riskRegister.create` | `write` | Create Risk Register |
| `riskRegister.delete` | `drata.api.riskRegister.delete` | `destructive` | Delete Risk Register |
| `riskRegister.get` | `drata.api.riskRegister.get` | `read` | Get Risk Register |
| `riskRegister.list` | `drata.api.riskRegister.list` | `read` | List Risk Registers |
| `riskRegister.update` | `drata.api.riskRegister.update` | `write` | Update Risk Register |
| `riskTickets.create` | `drata.api.riskTickets.create` | `destructive` | Create Risk Ticket |
| `riskTickets.link` | `drata.api.riskTickets.link` | `write` | Link Risk Ticket |
| `riskTickets.list` | `drata.api.riskTickets.list` | `read` | List Risk Tickets |
| `riskTickets.unlink` | `drata.api.riskTickets.unlink` | `destructive` | Unlink Risk Ticket |
| `roles.get` | `drata.api.roles.get` | `read` | Get Role |
| `roles.list` | `drata.api.roles.list` | `read` | List Roles |
| `roles.listUsers` | `drata.api.roles.listUsers` | `read` | List Users with Role |
| `scopedPersonnelGroups.add` | `drata.api.scopedPersonnelGroups.add` | `destructive` | Add Personnel Group To Workspace Scope 🧪 |
| `scopedPersonnelGroups.getScopedPersonnelCounts` | `drata.api.scopedPersonnelGroups.getScopedPersonnelCounts` | `read` | Get Workspace Scoped Personnel Counts 🧪 |
| `scopedPersonnelGroups.list` | `drata.api.scopedPersonnelGroups.list` | `read` | List Workspace Scoped Personnel Groups 🧪 |
| `scopedPersonnelGroups.putScopedPersonnelGroups` | `drata.api.scopedPersonnelGroups.putScopedPersonnelGroups` | `destructive` | Replace Workspace Scoped Personnel Groups 🧪 |
| `scopedPersonnelGroups.remove` | `drata.api.scopedPersonnelGroups.remove` | `destructive` | Remove Personnel Group From Workspace Scope 🧪 |
| `securityReviewNotes.createNote` | `drata.api.securityReviewNotes.createNote` | `write` | Create Note 🧪 |
| `securityReviewNotes.deleteNote` | `drata.api.securityReviewNotes.deleteNote` | `destructive` | Delete Note 🧪 |
| `securityReviewNotes.getNote` | `drata.api.securityReviewNotes.getNote` | `read` | Get Note 🧪 |
| `securityReviewNotes.listNotes` | `drata.api.securityReviewNotes.listNotes` | `read` | List Notes 🧪 |
| `securityReviewNotes.updateNote` | `drata.api.securityReviewNotes.updateNote` | `write` | Update Note 🧪 |
| `tasks.create` | `drata.api.tasks.create` | `write` | Create Task |
| `tasks.get` | `drata.api.tasks.get` | `read` | Get Task |
| `tasks.list` | `drata.api.tasks.list` | `read` | List Tasks |
| `tasks.performTaskAction` | `drata.api.tasks.performTaskAction` | `destructive` | Perform Task Action |
| `tasks.update` | `drata.api.tasks.update` | `write` | Update Task |
| `ticketingConnections.getIssueTypeFields` | `drata.api.ticketingConnections.getIssueTypeFields` | `read` | List Ticketing Connection Issue Type Fields |
| `ticketingConnections.getIssueTypes` | `drata.api.ticketingConnections.getIssueTypes` | `read` | List Ticketing Connection Issue Types |
| `ticketingConnections.getLists` | `drata.api.ticketingConnections.getLists` | `read` | List Ticketing Connection Lists |
| `ticketingConnections.getProjects` | `drata.api.ticketingConnections.getProjects` | `read` | List Ticketing Connection Projects |
| `ticketingConnections.getTeams` | `drata.api.ticketingConnections.getTeams` | `read` | List Ticketing Connection Teams |
| `ticketingConnections.list` | `drata.api.ticketingConnections.list` | `read` | List Ticketing Connections |
| `trustOverview.get` | `drata.api.trustOverview.get` | `read` | Get Vendor Trust Center Overview |
| `upcomingTasks.list` | `drata.api.upcomingTasks.list` | `read` | List Upcoming Tasks |
| `uploads.requestUploadUrl` | `drata.api.uploads.requestUploadUrl` | `write` | Request Upload URL |
| `userDocuments.delete` | `drata.api.userDocuments.delete` | `destructive` | Delete User Document |
| `userDocuments.get` | `drata.api.userDocuments.get` | `read` | Get User Document |
| `userDocuments.list` | `drata.api.userDocuments.list` | `read` | List User Documents |
| `userDocuments.upload` | `drata.api.userDocuments.upload` | `write` | Upload User Document |
| `users.get` | `drata.api.users.get` | `read` | Get User |
| `users.list` | `drata.api.users.list` | `read` | List Users |
| `usersPolicies.acceptUserPolicyVersion` | `drata.api.usersPolicies.acceptUserPolicyVersion` | `destructive` | Acknowledge User's Assigned Policy |
| `usersPolicies.getPolicyVersionsForUser` | `drata.api.usersPolicies.getPolicyVersionsForUser` | `read` | Get User's Assigned Policy details |
| `vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `drata.api.vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `read` | Get Vendor Security Review Workflow 🧪 |
| `vendorCatalog.search` | `drata.api.vendorCatalog.search` | `read` | Search Vendor Catalog |
| `vendorCriteria.create` | `drata.api.vendorCriteria.create` | `write` | Create Vendor Criterion |
| `vendorCriteria.delete` | `drata.api.vendorCriteria.delete` | `destructive` | Delete Vendor Criterion |
| `vendorCriteria.get` | `drata.api.vendorCriteria.get` | `read` | Get Vendor Criterion |
| `vendorCriteria.list` | `drata.api.vendorCriteria.list` | `read` | List Vendor Criteria |
| `vendorCriteria.update` | `drata.api.vendorCriteria.update` | `write` | Update Vendor Criterion |
| `vendorCriteriaCreations.list` | `drata.api.vendorCriteriaCreations.list` | `read` | List Vendor Criteria Creations |
| `vendorDocuments.get` | `drata.api.vendorDocuments.get` | `read` | Get Vendor Document |
| `vendorDocuments.list` | `drata.api.vendorDocuments.list` | `read` | List Vendor Documents |
| `vendorDocuments.upload` | `drata.api.vendorDocuments.upload` | `write` | Upload Vendor Document |
| `vendorQuestionnaires.get` | `drata.api.vendorQuestionnaires.get` | `read` | Get Vendor Questionnaire |
| `vendorQuestionnaires.list` | `drata.api.vendorQuestionnaires.list` | `read` | List Vendor Questionnaires |
| `vendorQuestionnaires.listQuestions` | `drata.api.vendorQuestionnaires.listQuestions` | `read` | List Vendor Questionnaire Questions |
| `vendorQuestionnaires.sendQuestionnaireToVendor` | `drata.api.vendorQuestionnaires.sendQuestionnaireToVendor` | `destructive` | Send Questionnaire to Vendor |
| `vendorQuestionnaireTemplates.list` | `drata.api.vendorQuestionnaireTemplates.list` | `read` | List Vendor Questionnaire Templates |
| `vendorQuestionnaireTemplates.listQuestions` | `drata.api.vendorQuestionnaireTemplates.listQuestions` | `read` | List Vendor Questionnaire Template Questions |
| `vendorRiskLevels.list` | `drata.api.vendorRiskLevels.list` | `read` | List Vendor Risk Levels |
| `vendors.bulkUpdateVendors` | `drata.api.vendors.bulkUpdateVendors` | `destructive` | Update Vendors |
| `vendors.create` | `drata.api.vendors.create` | `write` | Create Vendor |
| `vendors.delete` | `drata.api.vendors.delete` | `destructive` | Remove Vendor |
| `vendors.get` | `drata.api.vendors.get` | `read` | Get Vendor |
| `vendors.getStats` | `drata.api.vendors.getStats` | `read` | Get Vendor Statistics |
| `vendors.list` | `drata.api.vendors.list` | `read` | List Vendors |
| `vendors.search` | `drata.api.vendors.search` | `read` | Search Vendors |
| `vendors.update` | `drata.api.vendors.update` | `write` | Update Vendor |
| `vendorSecurityReviews.create` | `drata.api.vendorSecurityReviews.create` | `write` | Create Vendor Security Review |
| `vendorSecurityReviews.createWithFile` | `drata.api.vendorSecurityReviews.createWithFile` | `write` | Create Vendor Security Review with File |
| `vendorSecurityReviews.get` | `drata.api.vendorSecurityReviews.get` | `read` | Get Vendor Security Review 🧪 |
| `vendorSecurityReviews.getSummaryStatus` | `drata.api.vendorSecurityReviews.getSummaryStatus` | `read` | Get Vendor Security Review Summary 🧪 |
| `vendorSecurityReviews.list` | `drata.api.vendorSecurityReviews.list` | `read` | List Vendor Security Reviews |
| `vendorSecurityReviews.listAcrossVendors` | `drata.api.vendorSecurityReviews.listAcrossVendors` | `read` | List Vendor Security Reviews Across Vendors |
| `vendorSecurityReviews.listSecurityQuestionnaires` | `drata.api.vendorSecurityReviews.listSecurityQuestionnaires` | `read` | List Security Review Questionnaires 🧪 |
| `vendorSecurityReviews.listSecurityReviewActions` | `drata.api.vendorSecurityReviews.listSecurityReviewActions` | `read` | List Security Review Actions 🧪 |
| `vendorSecurityReviews.performSecurityReviewAction` | `drata.api.vendorSecurityReviews.performSecurityReviewAction` | `destructive` | Perform Security Review Action 🧪 |
| `vendorSecurityReviews.sendSecurityQuestionnaire` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaire` | `destructive` | Upload Security Questionnaire |
| `vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `destructive` | Upload Security Questionnaire |
| `vendorSecurityReviews.update` | `drata.api.vendorSecurityReviews.update` | `write` | Update Vendor Security Review 🧪 |
| `vendorTypes.create` | `drata.api.vendorTypes.create` | `write` | Create Vendor Type |
| `vendorTypes.delete` | `drata.api.vendorTypes.delete` | `destructive` | Delete Vendor Type |
| `vendorTypes.list` | `drata.api.vendorTypes.list` | `read` | List Vendor Types |
| `vendorTypes.update` | `drata.api.vendorTypes.update` | `write` | Update Vendor Type |
| `versionControlUserIdentities.get` | `drata.api.versionControlUserIdentities.get` | `read` | Get Version Control User Identity |
| `versionControlUserIdentities.list` | `drata.api.versionControlUserIdentities.list` | `read` | List Version Control User Identities |
| `versionControlUserIdentities.listActions` | `drata.api.versionControlUserIdentities.listActions` | `read` | List Version Control User Identity Actions |
| `versionControlUserIdentities.performVersionControlUserIdentityAction` | `drata.api.versionControlUserIdentities.performVersionControlUserIdentityAction` | `destructive` | Perform Version Control User Identity Action |
| `workspaces.list` | `drata.api.workspaces.list` | `read` | List Workspaces |

## Auth

API key from Settings → API Keys, or OAuth client secret.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/drata

## License

Apache-2.0
