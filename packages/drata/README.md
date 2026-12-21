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
| `accessReview.createApplication` | `drata.api.accessReview.createApplication` | `destructive` | Create Access Review Application |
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
| `accessReview.updateApplication` | `drata.api.accessReview.updateApplication` | `destructive` | Update Access Review Application |
| `accessReview.updatePeriodApplication` | `drata.api.accessReview.updatePeriodApplication` | `destructive` | Update Application Reviewers in Access Review |
| `agentReviews.collectAgentReviewPublicDocuments` | `drata.api.agentReviews.collectAgentReviewPublicDocuments` | `destructive` | Collect Agent Review Public Trust Center Documents 🧪 |
| `agentReviews.confirmAgentReviewCriteria` | `drata.api.agentReviews.confirmAgentReviewCriteria` | `destructive` | Confirm Agent Review Criteria 🧪 |
| `agentReviews.finalizeAgentReview` | `drata.api.agentReviews.finalizeAgentReview` | `destructive` | Finalize Agent Review 🧪 |
| `agentReviews.generateAgentReviewFollowUpQuestionnaire` | `drata.api.agentReviews.generateAgentReviewFollowUpQuestionnaire` | `destructive` | Generate Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.getAgentReviewAccessRequestRequirements` | `drata.api.agentReviews.getAgentReviewAccessRequestRequirements` | `destructive` | Get Agent Review Trust Center Access Request Requirements 🧪 |
| `agentReviews.getAgentReviewFollowUpQuestionnaire` | `drata.api.agentReviews.getAgentReviewFollowUpQuestionnaire` | `read` | Get Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.getAgentReviewObservationSuggestions` | `drata.api.agentReviews.getAgentReviewObservationSuggestions` | `read` | Get Agent Review Observation Suggestions 🧪 |
| `agentReviews.initiateAgentReviewOnSecurityReview` | `drata.api.agentReviews.initiateAgentReviewOnSecurityReview` | `destructive` | Start Agent Review on Security Review 🧪 |
| `agentReviews.provideAgentReviewTrustCenterAccessLink` | `drata.api.agentReviews.provideAgentReviewTrustCenterAccessLink` | `destructive` | Provide Agent Review Trust Center Access Link 🧪 |
| `agentReviews.requestAgentReviewObservationSuggestions` | `drata.api.agentReviews.requestAgentReviewObservationSuggestions` | `destructive` | Suggest Agent Review Observations 🧪 |
| `agentReviews.requestAgentReviewTrustCenterAccess` | `drata.api.agentReviews.requestAgentReviewTrustCenterAccess` | `destructive` | Request Agent Review Trust Center Access 🧪 |
| `agentReviews.sendAgentReviewFollowUpQuestionnaire` | `drata.api.agentReviews.sendAgentReviewFollowUpQuestionnaire` | `destructive` | Send Agent Review Follow-up Questionnaire 🧪 |
| `agentReviews.skipAgentReviewTrustCenterAccessRequest` | `drata.api.agentReviews.skipAgentReviewTrustCenterAccessRequest` | `destructive` | Skip Agent Review Trust Center Access Request 🧪 |
| `agentReviews.startAgentReviewAssessment` | `drata.api.agentReviews.startAgentReviewAssessment` | `destructive` | Start Agent Review Assessment 🧪 |
| `agentReviews.stopAgentReviewAssessment` | `drata.api.agentReviews.stopAgentReviewAssessment` | `destructive` | Stop Agent Review Assessment 🧪 |
| `agentReviews.uploadAgentReviewDocuments` | `drata.api.agentReviews.uploadAgentReviewDocuments` | `destructive` | Add Agent Review Documents 🧪 |
| `assessments.get` | `drata.api.assessments.get` | `read` | Get Assessment 🧪 |
| `assessments.getAssessmentsStats` | `drata.api.assessments.getAssessmentsStats` | `read` | Get Assessments Stats 🧪 |
| `assessments.list` | `drata.api.assessments.list` | `read` | List Assessments 🧪 |
| `assets.createAsset` | `drata.api.assets.createAsset` | `destructive` | Create Asset |
| `assets.deleteAsset` | `drata.api.assets.deleteAsset` | `destructive` | Remove Asset |
| `assets.get` | `drata.api.assets.get` | `read` | Get Asset |
| `assets.list` | `drata.api.assets.list` | `read` | List Assets |
| `assets.updateAsset` | `drata.api.assets.updateAsset` | `write` | Update Asset |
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
| `auditRequests.listAuditRequestControls` | `drata.api.auditRequests.listAuditRequestControls` | `read` | List Audit Request Controls |
| `auditRequests.listAuditRequestEvidence` | `drata.api.auditRequests.listAuditRequestEvidence` | `read` | List Audit Request Evidence |
| `audits.createAudit` | `drata.api.audits.createAudit` | `destructive` | Create Audit |
| `audits.get` | `drata.api.audits.get` | `read` | Get Audit |
| `audits.list` | `drata.api.audits.list` | `read` | List Audits |
| `audits.listAuditPersonnel` | `drata.api.audits.listAuditPersonnel` | `read` | List Audit Personnel |
| `audits.listAuditRequestOwners` | `drata.api.audits.listAuditRequestOwners` | `read` | List Audit Request Owners |
| `awsConnections.createAwsConnection` | `drata.api.awsConnections.createAwsConnection` | `destructive` | Create AWS Connection |
| `awsConnections.deleteAwsConnection` | `drata.api.awsConnections.deleteAwsConnection` | `destructive` | Delete AWS Connection |
| `awsConnections.getAwsConnection` | `drata.api.awsConnections.getAwsConnection` | `read` | Get AWS Connection |
| `awsConnections.listAwsConnections` | `drata.api.awsConnections.listAwsConnections` | `read` | List AWS Connections |
| `awsConnections.updateAwsConnection` | `drata.api.awsConnections.updateAwsConnection` | `destructive` | Update AWS Connection |
| `azureConnections.createAzureConnection` | `drata.api.azureConnections.createAzureConnection` | `destructive` | Create Azure Connection |
| `azureConnections.deleteAzureConnection` | `drata.api.azureConnections.deleteAzureConnection` | `destructive` | Delete Azure Connection |
| `azureConnections.getAzureConnection` | `drata.api.azureConnections.getAzureConnection` | `read` | Get Azure Connection |
| `azureConnections.listAzureConnections` | `drata.api.azureConnections.listAzureConnections` | `read` | List Azure Connections |
| `azureConnections.updateAzureConnection` | `drata.api.azureConnections.updateAzureConnection` | `destructive` | Update Azure Connection |
| `backgroundChecks.createBackgroundCheck` | `drata.api.backgroundChecks.createBackgroundCheck` | `destructive` | Create Manual Background Check |
| `companies.getCompany` | `drata.api.companies.getCompany` | `read` | Get Company |
| `complianceCheckExclusions.bulkDeleteExclusions` | `drata.api.complianceCheckExclusions.bulkDeleteExclusions` | `destructive` | Delete Personnel Compliance Check Exclusions |
| `complianceCheckExclusions.bulkExcludePersonnel` | `drata.api.complianceCheckExclusions.bulkExcludePersonnel` | `destructive` | Exclude Personnel Compliance Checks |
| `complianceCheckExclusions.list` | `drata.api.complianceCheckExclusions.list` | `read` | List Compliance Check Exclusions |
| `controlNotes.createControlNote` | `drata.api.controlNotes.createControlNote` | `destructive` | Create Control Note |
| `controlNotes.deleteNote` | `drata.api.controlNotes.deleteNote` | `destructive` | Delete Control Note |
| `controlNotes.get` | `drata.api.controlNotes.get` | `read` | Get Control Note |
| `controlNotes.getControlNotes` | `drata.api.controlNotes.getControlNotes` | `read` | List Control Notes |
| `controlNotes.updateNote` | `drata.api.controlNotes.updateNote` | `destructive` | Update Control Note |
| `controlOwners.createControlOwner` | `drata.api.controlOwners.createControlOwner` | `destructive` | Add Control Owner |
| `controlOwners.deleteControlOwner` | `drata.api.controlOwners.deleteControlOwner` | `destructive` | Delete Control Owner |
| `controlOwners.getControlOwnersForAControl` | `drata.api.controlOwners.getControlOwnersForAControl` | `read` | List Control Owners |
| `controlOwners.modifyControlOwners` | `drata.api.controlOwners.modifyControlOwners` | `destructive` | Modify Control Owners |
| `controls.compareControlRequirements` | `drata.api.controls.compareControlRequirements` | `read` | Compare Control Requirements |
| `controls.createControl` | `drata.api.controls.createControl` | `destructive` | Create Control |
| `controls.getControlById` | `drata.api.controls.getControlById` | `read` | Get Control |
| `controls.getControls` | `drata.api.controls.getControls` | `read` | List Controls |
| `controls.getMappedRequirements` | `drata.api.controls.getMappedRequirements` | `read` | List Requirements for Control |
| `controls.modifyControl` | `drata.api.controls.modifyControl` | `destructive` | Modify Control |
| `controls.performControlAction` | `drata.api.controls.performControlAction` | `destructive` | Perform Control Action |
| `controls.resetControlRequirementMappings` | `drata.api.controls.resetControlRequirementMappings` | `destructive` | Reset Control Requirement Mappings |
| `controlTickets.createControlTicket` | `drata.api.controlTickets.createControlTicket` | `destructive` | Create Control Ticket |
| `controlTickets.getControlTickets` | `drata.api.controlTickets.getControlTickets` | `read` | List Control Tickets |
| `controlTickets.linkControlTicket` | `drata.api.controlTickets.linkControlTicket` | `destructive` | Link Control Ticket |
| `controlTickets.unlinkControlTicket` | `drata.api.controlTickets.unlinkControlTicket` | `destructive` | Unlink Control Ticket |
| `controlWorkspaceGroups.get` | `drata.api.controlWorkspaceGroups.get` | `read` | Get Control Workspace Group 🧪 |
| `customConnections.createCustomConnection` | `drata.api.customConnections.createCustomConnection` | `destructive` | Create Custom Connection |
| `customConnections.deleteCustomConnection` | `drata.api.customConnections.deleteCustomConnection` | `destructive` | Delete Custom Connection |
| `customConnections.getCustomConnection` | `drata.api.customConnections.getCustomConnection` | `read` | Get Custom Connection |
| `customConnections.getCustomConnectionResourceAttributes` | `drata.api.customConnections.getCustomConnectionResourceAttributes` | `read` | Get Custom Connection Resource Attributes |
| `customConnections.listCustomConnections` | `drata.api.customConnections.listCustomConnections` | `read` | List Custom Connections |
| `customConnections.updateCustomConnection` | `drata.api.customConnections.updateCustomConnection` | `destructive` | Update Custom Connection |
| `customDataRecords.createCustomData` | `drata.api.customDataRecords.createCustomData` | `destructive` | Upsert Custom Data Records |
| `customDataRecords.deleteCustomData` | `drata.api.customDataRecords.deleteCustomData` | `destructive` | Delete Custom Connection Data Record |
| `customDataRecords.listCustomDataRecords` | `drata.api.customDataRecords.listCustomDataRecords` | `read` | List Custom Data Records |
| `customDataRecords.listSessions` | `drata.api.customDataRecords.listSessions` | `read` | List Custom Data Sessions |
| `customDataRecords.performSessionAction` | `drata.api.customDataRecords.performSessionAction` | `destructive` | Perform Session Action |
| `customDataRecords.updateCustomData` | `drata.api.customDataRecords.updateCustomData` | `destructive` | Update Custom Data Record |
| `customDataRecords.uploadSessionRecords` | `drata.api.customDataRecords.uploadSessionRecords` | `destructive` | Upsert Custom Data Records with Session Management |
| `customFieldDefinitions.createCustomFieldDefinition` | `drata.api.customFieldDefinitions.createCustomFieldDefinition` | `destructive` | Create Custom Field Definition |
| `customFieldDefinitions.get` | `drata.api.customFieldDefinitions.get` | `read` | Get Custom Field Definition |
| `customFieldDefinitions.list` | `drata.api.customFieldDefinitions.list` | `read` | List Custom Field Definitions |
| `customHrisUserIdentities.createCustomHrisUserIdentities` | `drata.api.customHrisUserIdentities.createCustomHrisUserIdentities` | `destructive` | Create or Update HRIS User Identities |
| `customHrisUserIdentities.deleteCustomHrisUserIdentity` | `drata.api.customHrisUserIdentities.deleteCustomHrisUserIdentity` | `destructive` | Delete HRIS User Identity |
| `customHrisUserIdentities.getCustomHrisUserIdentity` | `drata.api.customHrisUserIdentities.getCustomHrisUserIdentity` | `read` | Get HRIS User Identity |
| `customHrisUserIdentities.listCustomHrisUserIdentities` | `drata.api.customHrisUserIdentities.listCustomHrisUserIdentities` | `read` | List HRIS User Identities |
| `deviceDocuments.deleteDeviceDocument` | `drata.api.deviceDocuments.deleteDeviceDocument` | `destructive` | Delete Device Document |
| `deviceDocuments.getDeviceDocument` | `drata.api.deviceDocuments.getDeviceDocument` | `read` | Get Device Document |
| `deviceDocuments.getDeviceDocuments` | `drata.api.deviceDocuments.getDeviceDocuments` | `read` | List Device Documents |
| `deviceDocuments.uploadDocumentForDevice` | `drata.api.deviceDocuments.uploadDocumentForDevice` | `destructive` | Upload Device Document |
| `devices.createDeviceForCustomConnection` | `drata.api.devices.createDeviceForCustomConnection` | `destructive` | Create or update Device for Custom Connection 🧪 |
| `devices.deleteDeviceFromCustomConnection` | `drata.api.devices.deleteDeviceFromCustomConnection` | `destructive` | Delete Device |
| `devices.get` | `drata.api.devices.get` | `read` | Get Device |
| `devices.getDeviceApps` | `drata.api.devices.getDeviceApps` | `read` | List Apps for Device |
| `devices.getDevices` | `drata.api.devices.getDevices` | `read` | List Devices |
| `devices.getDevicesForCustomConnection` | `drata.api.devices.getDevicesForCustomConnection` | `read` | List Devices for Connection 🧪 |
| `devices.getDevicesForPersonnel` | `drata.api.devices.getDevicesForPersonnel` | `read` | List Devices for Personnel |
| `discoveredVendors.convertDiscoveredVendor` | `drata.api.discoveredVendors.convertDiscoveredVendor` | `destructive` | Convert Discovered Vendor |
| `discoveredVendors.convertDiscoveredVendors` | `drata.api.discoveredVendors.convertDiscoveredVendors` | `destructive` | Convert Discovered Vendors |
| `discoveredVendors.deleteDiscoveredVendor` | `drata.api.discoveredVendors.deleteDiscoveredVendor` | `destructive` | Delete Discovered Vendor |
| `discoveredVendors.deleteDiscoveredVendors` | `drata.api.discoveredVendors.deleteDiscoveredVendors` | `destructive` | Delete Discovered Vendors |
| `discoveredVendors.list` | `drata.api.discoveredVendors.list` | `read` | List Discovered Vendors |
| `events.createEventDownloadJob` | `drata.api.events.createEventDownloadJob` | `destructive` | Create Event PDF Download Job |
| `events.get` | `drata.api.events.get` | `read` | Get Event |
| `events.getEventDownloadJobStatus` | `drata.api.events.getEventDownloadJobStatus` | `read` | Get Event PDF Export |
| `events.list` | `drata.api.events.list` | `read` | List Events |
| `evidence.createEvidence` | `drata.api.evidence.createEvidence` | `destructive` | Create Evidence |
| `evidence.createEvidenceArtifactAction` | `drata.api.evidence.createEvidenceArtifactAction` | `destructive` | Perform Evidence Artifact Action |
| `evidence.deleteEvidence` | `drata.api.evidence.deleteEvidence` | `destructive` | Delete Evidence |
| `evidence.deleteEvidenceArtifact` | `drata.api.evidence.deleteEvidenceArtifact` | `destructive` | Delete Evidence Artifact |
| `evidence.get` | `drata.api.evidence.get` | `read` | Get Evidence Item |
| `evidence.list` | `drata.api.evidence.list` | `read` | List Evidence Items |
| `evidence.listEvidenceArtifacts` | `drata.api.evidence.listEvidenceArtifacts` | `read` | List Evidence Artifacts |
| `evidence.updateEvidence` | `drata.api.evidence.updateEvidence` | `destructive` | Update Evidence |
| `evidence.updateEvidenceArtifact` | `drata.api.evidence.updateEvidenceArtifact` | `destructive` | Update Evidence Artifact |
| `evidence.uploadArtifactFile` | `drata.api.evidence.uploadArtifactFile` | `destructive` | Upload Evidence Artifact File |
| `evidenceLibrary.createEvidenceLibrary` | `drata.api.evidenceLibrary.createEvidenceLibrary` | `destructive` | Create Evidence Library Item |
| `evidenceLibrary.deleteEvidenceLibrary` | `drata.api.evidenceLibrary.deleteEvidenceLibrary` | `destructive` | Delete Evidence Library Item |
| `evidenceLibrary.get` | `drata.api.evidenceLibrary.get` | `read` | Get Evidence Library Item |
| `evidenceLibrary.getEvidenceLibraryVersion` | `drata.api.evidenceLibrary.getEvidenceLibraryVersion` | `read` | Get Evidence Library Version |
| `evidenceLibrary.list` | `drata.api.evidenceLibrary.list` | `read` | List Evidence Library Items |
| `evidenceLibrary.updateEvidenceLibrary` | `drata.api.evidenceLibrary.updateEvidenceLibrary` | `destructive` | Update Evidence Library Item |
| `frameworks.createFramework` | `drata.api.frameworks.createFramework` | `destructive` | Create Custom Framework |
| `frameworks.createFrameworkRequirements` | `drata.api.frameworks.createFrameworkRequirements` | `destructive` | Create Framework Requirements |
| `frameworks.getFrameworkRequirementsLegacy` | `drata.api.frameworks.getFrameworkRequirementsLegacy` | `read` | List Framework Requirements |
| `frameworks.getFrameworks` | `drata.api.frameworks.getFrameworks` | `read` | List Frameworks |
| `frameworks.listFrameworkRequirementControls` | `drata.api.frameworks.listFrameworkRequirementControls` | `read` | List Controls for a Framework Requirement |
| `frameworks.listFrameworkRequirements` | `drata.api.frameworks.listFrameworkRequirements` | `read` | List Framework Requirements |
| `frameworks.updateFramework` | `drata.api.frameworks.updateFramework` | `destructive` | Update Custom Framework |
| `frameworks.updateFrameworkRequirement` | `drata.api.frameworks.updateFrameworkRequirement` | `destructive` | Update Framework Requirement |
| `frameworks.updateFrameworkRequirementLegacy` | `drata.api.frameworks.updateFrameworkRequirementLegacy` | `destructive` | Update Framework Requirement |
| `gcpConnections.createGcpConnection` | `drata.api.gcpConnections.createGcpConnection` | `destructive` | Create GCP Connection |
| `gcpConnections.deleteGcpConnection` | `drata.api.gcpConnections.deleteGcpConnection` | `destructive` | Delete GCP Connection |
| `gcpConnections.getGcpConnection` | `drata.api.gcpConnections.getGcpConnection` | `read` | Get GCP Connection |
| `gcpConnections.listGcpConnections` | `drata.api.gcpConnections.listGcpConnections` | `read` | List GCP Connections |
| `gcpConnections.updateGcpConnection` | `drata.api.gcpConnections.updateGcpConnection` | `destructive` | Update GCP Connection |
| `gitlabConnections.createGitlabConnection` | `drata.api.gitlabConnections.createGitlabConnection` | `destructive` | Create GitLab Connection |
| `gitlabConnections.deleteGitlabConnection` | `drata.api.gitlabConnections.deleteGitlabConnection` | `destructive` | Delete GitLab Connection |
| `gitlabConnections.getGitlabConnection` | `drata.api.gitlabConnections.getGitlabConnection` | `read` | Get GitLab Connection |
| `gitlabConnections.listGitlabConnections` | `drata.api.gitlabConnections.listGitlabConnections` | `read` | List GitLab Connections |
| `gitlabConnections.updateGitlabConnection` | `drata.api.gitlabConnections.updateGitlabConnection` | `destructive` | Update GitLab Connection |
| `groups.list` | `drata.api.groups.list` | `read` | List Groups |
| `infrastructureUserIdentities.getInfrastructureUserIdentity` | `drata.api.infrastructureUserIdentities.getInfrastructureUserIdentity` | `read` | Get Infrastructure User Identity |
| `infrastructureUserIdentities.list` | `drata.api.infrastructureUserIdentities.list` | `read` | List Infrastructure User Identities |
| `infrastructureUserIdentities.listInfrastructureUserIdentityActions` | `drata.api.infrastructureUserIdentities.listInfrastructureUserIdentityActions` | `read` | List Infrastructure User Identity Actions |
| `infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `drata.api.infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `destructive` | Perform Infrastructure User Identity Action |
| `inherentRisk.classifyInherentRisk` | `drata.api.inherentRisk.classifyInherentRisk` | `destructive` | Classify Vendor Inherent Risk 🧪 |
| `inherentRisk.getInherentRiskClassification` | `drata.api.inherentRisk.getInherentRiskClassification` | `read` | Get Vendor Inherent Risk Classification 🧪 |
| `inherentRisk.getInherentRiskRules` | `drata.api.inherentRisk.getInherentRiskRules` | `read` | Get Vendor Inherent Risk Rules |
| `inherentRisk.replaceInherentRiskRules` | `drata.api.inherentRisk.replaceInherentRiskRules` | `destructive` | Replace Vendor Inherent Risk Rules |
| `inherentRisk.resetInherentRiskRules` | `drata.api.inherentRisk.resetInherentRiskRules` | `destructive` | Reset Vendor Inherent Risk Rules |
| `inherentRisk.updateInherentRisk` | `drata.api.inherentRisk.updateInherentRisk` | `destructive` | Update Vendor Inherent Risk 🧪 |
| `monitoringTestTickets.createMonitoringTestTicket` | `drata.api.monitoringTestTickets.createMonitoringTestTicket` | `destructive` | Create Monitoring Test Ticket |
| `monitoringTestTickets.get` | `drata.api.monitoringTestTickets.get` | `read` | Get Monitoring Test Ticket |
| `monitoringTestTickets.getMonitoringTestTickets` | `drata.api.monitoringTestTickets.getMonitoringTestTickets` | `read` | List Monitoring Test Tickets |
| `monitoringTestTickets.linkMonitoringTestTicket` | `drata.api.monitoringTestTickets.linkMonitoringTestTicket` | `destructive` | Link Monitoring Test Ticket |
| `monitoringTestTickets.unlinkMonitoringTestTicket` | `drata.api.monitoringTestTickets.unlinkMonitoringTestTicket` | `destructive` | Unlink Monitoring Test Ticket |
| `monitors.createCustomMonitoringTest` | `drata.api.monitors.createCustomMonitoringTest` | `destructive` | Create Custom Monitoring Test |
| `monitors.createMonitorCodebaseExclusions` | `drata.api.monitors.createMonitorCodebaseExclusions` | `destructive` | Create Monitoring Test Codebase Exclusions |
| `monitors.createMonitorExclusions` | `drata.api.monitors.createMonitorExclusions` | `destructive` | Create Monitoring Test Exclusions |
| `monitors.deleteMonitorCodebaseExclusions` | `drata.api.monitors.deleteMonitorCodebaseExclusions` | `destructive` | Delete Monitoring Test Codebase Exclusions |
| `monitors.deleteMonitorExclusions` | `drata.api.monitors.deleteMonitorExclusions` | `destructive` | Delete Monitoring Test Exclusions |
| `monitors.get` | `drata.api.monitors.get` | `read` | Get Monitoring Test |
| `monitors.list` | `drata.api.monitors.list` | `read` | List Monitoring Tests |
| `monitors.listMonitorCodebaseExclusions` | `drata.api.monitors.listMonitorCodebaseExclusions` | `read` | List Monitoring Test Codebase Exclusions |
| `monitors.listMonitorExclusions` | `drata.api.monitors.listMonitorExclusions` | `read` | List Monitoring Test Exclusions |
| `monitors.listMonitorTestFailures` | `drata.api.monitors.listMonitorTestFailures` | `read` | List Monitoring Test Failures |
| `monitors.listMonitorTestPasses` | `drata.api.monitors.listMonitorTestPasses` | `read` | List Monitoring Test Passes |
| `monitors.setMonitorPassRateTolerance` | `drata.api.monitors.setMonitorPassRateTolerance` | `destructive` | Set Monitoring Test Minimum Pass Rate |
| `monitors.updateCustomMonitoringTestRecipe` | `drata.api.monitors.updateCustomMonitoringTestRecipe` | `destructive` | Update Custom Monitoring Test Recipe |
| `monitors.updateMonitor` | `drata.api.monitors.updateMonitor` | `destructive` | Update Monitoring Test |
| `monitors.validateCustomTestRecipe` | `drata.api.monitors.validateCustomTestRecipe` | `destructive` | Validate Custom Monitoring Test Recipe |
| `observations.createObservation` | `drata.api.observations.createObservation` | `destructive` | Create Observation 🧪 |
| `observations.deleteObservation` | `drata.api.observations.deleteObservation` | `destructive` | Delete Observation 🧪 |
| `observations.get` | `drata.api.observations.get` | `read` | Get Observation 🧪 |
| `observations.list` | `drata.api.observations.list` | `read` | List Observations 🧪 |
| `observations.updateObservation` | `drata.api.observations.updateObservation` | `destructive` | Update Observation 🧪 |
| `personnel.getPerson` | `drata.api.personnel.getPerson` | `read` | Get Personnel |
| `personnel.list` | `drata.api.personnel.list` | `read` | List Personnel |
| `personnel.modifyPerson` | `drata.api.personnel.modifyPerson` | `destructive` | Update Personnel |
| `personnel.performPersonnelAction` | `drata.api.personnel.performPersonnelAction` | `destructive` | Reset Personnel Sync |
| `personnel.searchPersonnel` | `drata.api.personnel.searchPersonnel` | `read` | Search Personnel within a workspace |
| `personnel.searchPersonnelAcrossWorkspaces` | `drata.api.personnel.searchPersonnelAcrossWorkspaces` | `read` | Search Personnel across all workspaces |
| `policies.addPolicyApprovalConfiguration` | `drata.api.policies.addPolicyApprovalConfiguration` | `destructive` | Add Review Group Configuration |
| `policies.assignPolicyOwner` | `drata.api.policies.assignPolicyOwner` | `destructive` | Assign Policy Owner |
| `policies.createPolicy` | `drata.api.policies.createPolicy` | `destructive` | Create Policy |
| `policies.createPolicyVersion` | `drata.api.policies.createPolicyVersion` | `destructive` | Create Policy Version |
| `policies.getApprovalConfiguration` | `drata.api.policies.getApprovalConfiguration` | `read` | Get Policy Approval Configuration |
| `policies.getPolicy` | `drata.api.policies.getPolicy` | `read` | Get Policy |
| `policies.getPolicyVersion` | `drata.api.policies.getPolicyVersion` | `read` | Get Policy Version |
| `policies.list` | `drata.api.policies.list` | `read` | List Policies |
| `policies.listPolicyActions` | `drata.api.policies.listPolicyActions` | `read` | List Policy Actions |
| `policies.listPolicyVersions` | `drata.api.policies.listPolicyVersions` | `read` | List Policy Versions |
| `policies.modifyPolicy` | `drata.api.policies.modifyPolicy` | `destructive` | Modify Policy |
| `policies.performPolicyAction` | `drata.api.policies.performPolicyAction` | `destructive` | Perform Policy Action |
| `policies.removePolicyApprovalConfiguration` | `drata.api.policies.removePolicyApprovalConfiguration` | `destructive` | Remove Review Group Configuration |
| `policies.replacePolicyVersionFile` | `drata.api.policies.replacePolicyVersionFile` | `destructive` | Replace Policy Version File |
| `policies.updatePolicyApprovalConfiguration` | `drata.api.policies.updatePolicyApprovalConfiguration` | `destructive` | Update Review Group Configuration |
| `policyLanguages.getPolicyLanguageVersion` | `drata.api.policyLanguages.getPolicyLanguageVersion` | `read` | Get Policy Language Version |
| `policyLanguages.listPolicyLanguageSettings` | `drata.api.policyLanguages.listPolicyLanguageSettings` | `read` | List Policy Language Settings |
| `policyLanguages.listPolicyLanguageVersions` | `drata.api.policyLanguages.listPolicyLanguageVersions` | `read` | List Policy Language Versions |
| `policyLanguages.listPolicyVersionLanguages` | `drata.api.policyLanguages.listPolicyVersionLanguages` | `read` | List Policy Version Languages |
| `procurementConnectionMappings.getVendorMapping` | `drata.api.procurementConnectionMappings.getVendorMapping` | `read` | Get Vendor Mapping |
| `procurementConnectionMappings.updateVendorMapping` | `drata.api.procurementConnectionMappings.updateVendorMapping` | `destructive` | Update Vendor Mapping |
| `residualRisk.get` | `drata.api.residualRisk.get` | `read` | Get Security Review Residual Risk 🧪 |
| `residualRisk.updateResidualRisk` | `drata.api.residualRisk.updateResidualRisk` | `destructive` | Update Security Review Residual Risk 🧪 |
| `riskDocuments.deleteRiskDocument` | `drata.api.riskDocuments.deleteRiskDocument` | `destructive` | Delete Risk Document |
| `riskDocuments.getRiskDocument` | `drata.api.riskDocuments.getRiskDocument` | `read` | Get Risk Document |
| `riskDocuments.list` | `drata.api.riskDocuments.list` | `read` | List Risk Documents |
| `riskDocuments.uploadRiskDocuments` | `drata.api.riskDocuments.uploadRiskDocuments` | `destructive` | Upload Risk Documents |
| `riskLibrary.copyRiskLibrary` | `drata.api.riskLibrary.copyRiskLibrary` | `destructive` | Copies Risk Library Items to a Risk Register. |
| `riskLibrary.getRiskLibraryItem` | `drata.api.riskLibrary.getRiskLibraryItem` | `read` | Get Risk Library Item by ID. |
| `riskLibrary.list` | `drata.api.riskLibrary.list` | `read` | List Risk Libraries |
| `riskManagement.createRisk` | `drata.api.riskManagement.createRisk` | `destructive` | Create Risk |
| `riskManagement.createRiskCategory` | `drata.api.riskManagement.createRiskCategory` | `destructive` | Create Risk Category |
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
| `riskManagement.updateRisk` | `drata.api.riskManagement.updateRisk` | `destructive` | Update Risk |
| `riskNotes.createRiskNote` | `drata.api.riskNotes.createRiskNote` | `destructive` | Create Risk Note |
| `riskNotes.deleteRiskNote` | `drata.api.riskNotes.deleteRiskNote` | `destructive` | Delete Risk Note |
| `riskNotes.get` | `drata.api.riskNotes.get` | `read` | Get Risk Note |
| `riskNotes.getRiskNotes` | `drata.api.riskNotes.getRiskNotes` | `read` | List Risk Notes |
| `riskNotes.updateRiskNote` | `drata.api.riskNotes.updateRiskNote` | `write` | Update Risk Note |
| `riskRegister.createRiskRegister` | `drata.api.riskRegister.createRiskRegister` | `destructive` | Create Risk Register |
| `riskRegister.deleteRiskRegister` | `drata.api.riskRegister.deleteRiskRegister` | `destructive` | Delete Risk Register |
| `riskRegister.get` | `drata.api.riskRegister.get` | `read` | Get Risk Register |
| `riskRegister.listRiskRegisters` | `drata.api.riskRegister.listRiskRegisters` | `read` | List Risk Registers |
| `riskRegister.updateRiskRegister` | `drata.api.riskRegister.updateRiskRegister` | `destructive` | Update Risk Register |
| `riskTickets.createRiskTicket` | `drata.api.riskTickets.createRiskTicket` | `destructive` | Create Risk Ticket |
| `riskTickets.getRiskTickets` | `drata.api.riskTickets.getRiskTickets` | `read` | List Risk Tickets |
| `riskTickets.linkRiskTicket` | `drata.api.riskTickets.linkRiskTicket` | `destructive` | Link Risk Ticket |
| `riskTickets.unlinkRiskTicket` | `drata.api.riskTickets.unlinkRiskTicket` | `destructive` | Unlink Risk Ticket |
| `roles.get` | `drata.api.roles.get` | `read` | Get Role |
| `roles.list` | `drata.api.roles.list` | `read` | List Roles |
| `roles.listUsers` | `drata.api.roles.listUsers` | `read` | List Users with Role |
| `scopedPersonnelGroups.addScopedPersonnelGroup` | `drata.api.scopedPersonnelGroups.addScopedPersonnelGroup` | `destructive` | Add Personnel Group To Workspace Scope 🧪 |
| `scopedPersonnelGroups.getScopedPersonnelCounts` | `drata.api.scopedPersonnelGroups.getScopedPersonnelCounts` | `read` | Get Workspace Scoped Personnel Counts 🧪 |
| `scopedPersonnelGroups.list` | `drata.api.scopedPersonnelGroups.list` | `read` | List Workspace Scoped Personnel Groups 🧪 |
| `scopedPersonnelGroups.putScopedPersonnelGroups` | `drata.api.scopedPersonnelGroups.putScopedPersonnelGroups` | `destructive` | Replace Workspace Scoped Personnel Groups 🧪 |
| `scopedPersonnelGroups.removeScopedPersonnelGroup` | `drata.api.scopedPersonnelGroups.removeScopedPersonnelGroup` | `destructive` | Remove Personnel Group From Workspace Scope 🧪 |
| `securityReviewNotes.createNote` | `drata.api.securityReviewNotes.createNote` | `destructive` | Create Note 🧪 |
| `securityReviewNotes.deleteNote` | `drata.api.securityReviewNotes.deleteNote` | `destructive` | Delete Note 🧪 |
| `securityReviewNotes.getNote` | `drata.api.securityReviewNotes.getNote` | `read` | Get Note 🧪 |
| `securityReviewNotes.listNotes` | `drata.api.securityReviewNotes.listNotes` | `read` | List Notes 🧪 |
| `securityReviewNotes.updateNote` | `drata.api.securityReviewNotes.updateNote` | `destructive` | Update Note 🧪 |
| `tasks.createTask` | `drata.api.tasks.createTask` | `destructive` | Create Task |
| `tasks.get` | `drata.api.tasks.get` | `read` | Get Task |
| `tasks.list` | `drata.api.tasks.list` | `read` | List Tasks |
| `tasks.performTaskAction` | `drata.api.tasks.performTaskAction` | `destructive` | Perform Task Action |
| `tasks.updateTask` | `drata.api.tasks.updateTask` | `destructive` | Update Task |
| `ticketingConnections.getTicketingConnectionIssueTypeFields` | `drata.api.ticketingConnections.getTicketingConnectionIssueTypeFields` | `read` | List Ticketing Connection Issue Type Fields |
| `ticketingConnections.getTicketingConnectionIssueTypes` | `drata.api.ticketingConnections.getTicketingConnectionIssueTypes` | `read` | List Ticketing Connection Issue Types |
| `ticketingConnections.getTicketingConnectionLists` | `drata.api.ticketingConnections.getTicketingConnectionLists` | `read` | List Ticketing Connection Lists |
| `ticketingConnections.getTicketingConnectionProjects` | `drata.api.ticketingConnections.getTicketingConnectionProjects` | `read` | List Ticketing Connection Projects |
| `ticketingConnections.getTicketingConnections` | `drata.api.ticketingConnections.getTicketingConnections` | `read` | List Ticketing Connections |
| `ticketingConnections.getTicketingConnectionTeams` | `drata.api.ticketingConnections.getTicketingConnectionTeams` | `read` | List Ticketing Connection Teams |
| `trustOverview.get` | `drata.api.trustOverview.get` | `read` | Get Vendor Trust Center Overview |
| `upcomingTasks.list` | `drata.api.upcomingTasks.list` | `read` | List Upcoming Tasks |
| `uploads.requestUploadUrl` | `drata.api.uploads.requestUploadUrl` | `destructive` | Request Upload URL |
| `userDocuments.deleteUserDocument` | `drata.api.userDocuments.deleteUserDocument` | `destructive` | Delete User Document |
| `userDocuments.getUserDocument` | `drata.api.userDocuments.getUserDocument` | `read` | Get User Document |
| `userDocuments.list` | `drata.api.userDocuments.list` | `read` | List User Documents |
| `userDocuments.uploadUserDocument` | `drata.api.userDocuments.uploadUserDocument` | `destructive` | Upload User Document |
| `users.get` | `drata.api.users.get` | `read` | Get User |
| `users.list` | `drata.api.users.list` | `read` | List Users |
| `usersPolicies.acceptUserPolicyVersion` | `drata.api.usersPolicies.acceptUserPolicyVersion` | `destructive` | Acknowledge User's Assigned Policy |
| `usersPolicies.getPolicyVersionsForUser` | `drata.api.usersPolicies.getPolicyVersionsForUser` | `read` | Get User's Assigned Policy details |
| `vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `drata.api.vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `read` | Get Vendor Security Review Workflow 🧪 |
| `vendorCatalog.searchVendorCatalog` | `drata.api.vendorCatalog.searchVendorCatalog` | `read` | Search Vendor Catalog |
| `vendorCriteria.createVendorCriterion` | `drata.api.vendorCriteria.createVendorCriterion` | `destructive` | Create Vendor Criterion |
| `vendorCriteria.deleteVendorCriterion` | `drata.api.vendorCriteria.deleteVendorCriterion` | `destructive` | Delete Vendor Criterion |
| `vendorCriteria.getVendorCriterion` | `drata.api.vendorCriteria.getVendorCriterion` | `read` | Get Vendor Criterion |
| `vendorCriteria.list` | `drata.api.vendorCriteria.list` | `read` | List Vendor Criteria |
| `vendorCriteria.updateVendorCriterion` | `drata.api.vendorCriteria.updateVendorCriterion` | `destructive` | Update Vendor Criterion |
| `vendorCriteriaCreations.list` | `drata.api.vendorCriteriaCreations.list` | `read` | List Vendor Criteria Creations |
| `vendorDocuments.getVendorDocument` | `drata.api.vendorDocuments.getVendorDocument` | `read` | Get Vendor Document |
| `vendorDocuments.getVendorDocuments` | `drata.api.vendorDocuments.getVendorDocuments` | `read` | List Vendor Documents |
| `vendorDocuments.uploadVendorDocument` | `drata.api.vendorDocuments.uploadVendorDocument` | `destructive` | Upload Vendor Document |
| `vendorQuestionnaires.get` | `drata.api.vendorQuestionnaires.get` | `read` | Get Vendor Questionnaire |
| `vendorQuestionnaires.list` | `drata.api.vendorQuestionnaires.list` | `read` | List Vendor Questionnaires |
| `vendorQuestionnaires.listVendorQuestionnaireQuestions` | `drata.api.vendorQuestionnaires.listVendorQuestionnaireQuestions` | `read` | List Vendor Questionnaire Questions |
| `vendorQuestionnaires.sendQuestionnaireToVendor` | `drata.api.vendorQuestionnaires.sendQuestionnaireToVendor` | `destructive` | Send Questionnaire to Vendor |
| `vendorQuestionnaireTemplates.list` | `drata.api.vendorQuestionnaireTemplates.list` | `read` | List Vendor Questionnaire Templates |
| `vendorQuestionnaireTemplates.listVendorQuestionnaireTemplateQuestions` | `drata.api.vendorQuestionnaireTemplates.listVendorQuestionnaireTemplateQuestions` | `read` | List Vendor Questionnaire Template Questions |
| `vendorRiskLevels.list` | `drata.api.vendorRiskLevels.list` | `read` | List Vendor Risk Levels |
| `vendors.bulkUpdateVendors` | `drata.api.vendors.bulkUpdateVendors` | `destructive` | Update Vendors |
| `vendors.createVendor` | `drata.api.vendors.createVendor` | `destructive` | Create Vendor |
| `vendors.deleteVendor` | `drata.api.vendors.deleteVendor` | `destructive` | Remove Vendor |
| `vendors.get` | `drata.api.vendors.get` | `read` | Get Vendor |
| `vendors.getVendorStats` | `drata.api.vendors.getVendorStats` | `read` | Get Vendor Statistics |
| `vendors.list` | `drata.api.vendors.list` | `read` | List Vendors |
| `vendors.searchVendors` | `drata.api.vendors.searchVendors` | `read` | Search Vendors |
| `vendors.updateVendor` | `drata.api.vendors.updateVendor` | `destructive` | Update Vendor |
| `vendorSecurityReviews.createVendorSecurityReview` | `drata.api.vendorSecurityReviews.createVendorSecurityReview` | `destructive` | Create Vendor Security Review |
| `vendorSecurityReviews.createVendorSecurityReviewWithFile` | `drata.api.vendorSecurityReviews.createVendorSecurityReviewWithFile` | `destructive` | Create Vendor Security Review with File |
| `vendorSecurityReviews.get` | `drata.api.vendorSecurityReviews.get` | `read` | Get Vendor Security Review 🧪 |
| `vendorSecurityReviews.getVendorSecurityReviewSummaryStatus` | `drata.api.vendorSecurityReviews.getVendorSecurityReviewSummaryStatus` | `read` | Get Vendor Security Review Summary 🧪 |
| `vendorSecurityReviews.list` | `drata.api.vendorSecurityReviews.list` | `read` | List Vendor Security Reviews |
| `vendorSecurityReviews.listSecurityReviewActions` | `drata.api.vendorSecurityReviews.listSecurityReviewActions` | `read` | List Security Review Actions 🧪 |
| `vendorSecurityReviews.listVendorSecurityReviewsAcrossVendors` | `drata.api.vendorSecurityReviews.listVendorSecurityReviewsAcrossVendors` | `read` | List Vendor Security Reviews Across Vendors |
| `vendorSecurityReviews.listVendorSecurityReviewSecurityQuestionnaires` | `drata.api.vendorSecurityReviews.listVendorSecurityReviewSecurityQuestionnaires` | `read` | List Security Review Questionnaires 🧪 |
| `vendorSecurityReviews.performSecurityReviewAction` | `drata.api.vendorSecurityReviews.performSecurityReviewAction` | `destructive` | Perform Security Review Action 🧪 |
| `vendorSecurityReviews.sendSecurityQuestionnaire` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaire` | `destructive` | Upload Security Questionnaire |
| `vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `destructive` | Upload Security Questionnaire |
| `vendorSecurityReviews.updateVendorSecurityReview` | `drata.api.vendorSecurityReviews.updateVendorSecurityReview` | `destructive` | Update Vendor Security Review 🧪 |
| `vendorTypes.createVendorType` | `drata.api.vendorTypes.createVendorType` | `destructive` | Create Vendor Type |
| `vendorTypes.deleteVendorType` | `drata.api.vendorTypes.deleteVendorType` | `destructive` | Delete Vendor Type |
| `vendorTypes.list` | `drata.api.vendorTypes.list` | `read` | List Vendor Types |
| `vendorTypes.updateVendorType` | `drata.api.vendorTypes.updateVendorType` | `destructive` | Update Vendor Type |
| `versionControlUserIdentities.getVersionControlUserIdentity` | `drata.api.versionControlUserIdentities.getVersionControlUserIdentity` | `read` | Get Version Control User Identity |
| `versionControlUserIdentities.list` | `drata.api.versionControlUserIdentities.list` | `read` | List Version Control User Identities |
| `versionControlUserIdentities.listVersionControlUserIdentityActions` | `drata.api.versionControlUserIdentities.listVersionControlUserIdentityActions` | `read` | List Version Control User Identity Actions |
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
