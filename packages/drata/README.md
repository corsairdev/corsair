# @corsair-dev/drata

Manage Drata controls, audits, evidence, policies, access reviews, vendors and personnel across workspaces.

## Install

```bash
pnpm add @corsair-dev/drata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessReview.conductReview` | `drata.api.accessReview.conductReview` | `destructive` | Start a review period, scoping in one or more Applications and assigning reviewers. |
| `accessReview.createApplication` | `drata.api.accessReview.createApplication` | `write` | Create a manually-managed Access Review Application (a system whose user access will be reviewed). |
| `accessReview.deleteApplication` | `drata.api.accessReview.deleteApplication` | `destructive` | Delete a manually-managed Access Review Application. |
| `accessReview.getApplication` | `drata.api.accessReview.getApplication` | `read` | Get Access Review Application. |
| `accessReview.getPeriod` | `drata.api.accessReview.getPeriod` | `read` | Get a review period and the Applications scoped into it. |
| `accessReview.getPeriodApplication` | `drata.api.accessReview.getPeriodApplication` | `read` | Get one Application within a review period, with its reviewers and counts of its users by review decision. |
| `accessReview.getPeriodEvidencePackage` | `drata.api.accessReview.getPeriodEvidencePackage` | `read` | Get a short-lived signed URL for the evidence package ZIP of a review period. |
| `accessReview.listApplications` | `drata.api.accessReview.listApplications` | `read` | List Access Review Applications. |
| `accessReview.listApplicationUsers` | `drata.api.accessReview.listApplicationUsers` | `read` | List the user set currently loaded into an Access Review Application (see PUT .../access-review-applications/:applicationId/users). |
| `accessReview.listPeriodApplicationUsers` | `drata.api.accessReview.listPeriodApplicationUsers` | `read` | List the users under review in one Application within a review period, with each user's review decision. |
| `accessReview.listPeriods` | `drata.api.accessReview.listPeriods` | `read` | List review periods, optionally filtered to active or completed ones. |
| `accessReview.loadApplicationUsers` | `drata.api.accessReview.loadApplicationUsers` | `destructive` | Load the full set of reviewable users for a manually-managed Access Review Application. |
| `accessReview.performPeriodAction` | `drata.api.accessReview.performPeriodAction` | `destructive` | Complete: complete a review period. |
| `accessReview.performPeriodApplicationAction` | `drata.api.accessReview.performPeriodApplicationAction` | `destructive` | Complete: mark one Application within a review period as reviewed. |
| `accessReview.updateApplication` | `drata.api.accessReview.updateApplication` | `write` | Update an Access Review Application's name, vendor URL, or default reviewers. |
| `accessReview.updatePeriodApplication` | `drata.api.accessReview.updatePeriodApplication` | `write` | Reassign the reviewers of one Application within a review period. |
| `agentReviews.collectPublicDocuments` | `drata.api.agentReviews.collectPublicDocuments` | `destructive` | Collect the documents the Vendor publishes on its Trust Center, which need no access, and assess them once the criteria are confirmed. |
| `agentReviews.confirmCriteria` | `drata.api.agentReviews.confirmCriteria` | `destructive` | Confirm assessment criteria and potentially start document collection. |
| `agentReviews.finalize` | `drata.api.agentReviews.finalize` | `destructive` | Complete the Security Review with a decision. |
| `agentReviews.generateFollowUpQuestionnaire` | `drata.api.agentReviews.generateFollowUpQuestionnaire` | `destructive` | Generate the follow-up questionnaire for the criteria the assessment did not meet. |
| `agentReviews.getAccessRequestRequirements` | `drata.api.agentReviews.getAccessRequestRequirements` | `read` | Read the requirements for requesting Trust Center access without submitting the request. |
| `agentReviews.getFollowUpQuestionnaire` | `drata.api.agentReviews.getFollowUpQuestionnaire` | `read` | Read the follow-up questionnaire the agent generated for the Security Review: its status and questions. |
| `agentReviews.getObservationSuggestions` | `drata.api.agentReviews.getObservationSuggestions` | `read` | Read the latest observation suggestions of the Security Review and their status. |
| `agentReviews.initiate` | `drata.api.agentReviews.initiate` | `destructive` | Start the AI agent on an existing Security Review, or get the workflow id of the agent already running on it. |
| `agentReviews.provideTrustCenterAccessLink` | `drata.api.agentReviews.provideTrustCenterAccessLink` | `destructive` | Give the agent a link that opens the Vendor Trust Center documents, such as one the Vendor shared, so it collects them without an access request. |
| `agentReviews.requestObservationSuggestions` | `drata.api.agentReviews.requestObservationSuggestions` | `destructive` | Draft observations for the gaps of the assessment: the criteria whose current status is not met, inconclusive or partially met. |
| `agentReviews.requestTrustCenterAccess` | `drata.api.agentReviews.requestTrustCenterAccess` | `destructive` | Ask the Vendor for access to the private documents of its Trust Center, so the agent collects them once access is granted. |
| `agentReviews.sendFollowUpQuestionnaire` | `drata.api.agentReviews.sendFollowUpQuestionnaire` | `destructive` | Email the Vendor a link to the follow-up questionnaire of this Security Review. |
| `agentReviews.skipTrustCenterAccessRequest` | `drata.api.agentReviews.skipTrustCenterAccessRequest` | `destructive` | Stop waiting on a Trust Center access request that is still pending, so documents can be uploaded with POST .../documents. |
| `agentReviews.startAssessment` | `drata.api.agentReviews.startAssessment` | `destructive` | Start the assessment, or re-run it when it already ran. |
| `agentReviews.stopAssessment` | `drata.api.agentReviews.stopAssessment` | `destructive` | Stop the assessment that is running or preparing. |
| `agentReviews.uploadDocuments` | `drata.api.agentReviews.uploadDocuments` | `write` | Upload documents to a Security Review and notify its agent, so the next assessment run uses them. |
| `assessments.get` | `drata.api.assessments.get` | `read` | Get one Assessment of a Vendor Security Review, including the Vendor Document excerpts the agent cited and the criterion requirements it tested. |
| `assessments.getStats` | `drata.api.assessments.getStats` | `read` | Count the Assessments of a Vendor Security Review by current status: met, not met, partially met, inconclusive and not applicable. |
| `assessments.list` | `drata.api.assessments.list` | `read` | Get a paginated list of Assessments for a given Vendor Security Review. |
| `assets.create` | `drata.api.assets.create` | `write` | Manually add a new Asset to the Account. |
| `assets.delete` | `drata.api.assets.delete` | `destructive` | Remove a virtual or manually-added Asset. |
| `assets.get` | `drata.api.assets.get` | `read` | Get Asset. |
| `assets.list` | `drata.api.assets.list` | `read` | Find Assets by search terms and filters. |
| `assets.update` | `drata.api.assets.update` | `write` | Update Asset 🔒 Requires **Assets: Update Asset** permission. |
| `auditRequestControls.mapControls` | `drata.api.auditRequestControls.mapControls` | `destructive` | Map controls to an Audit Request. |
| `auditRequestControls.unmapControls` | `drata.api.auditRequestControls.unmapControls` | `destructive` | Unmap controls from an audit request. |
| `auditRequestDcfSuggestions.acceptDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.acceptDcfSuggestions` | `destructive` | Accept Audit Request DCF Suggestions 🧪. |
| `auditRequestDcfSuggestions.decideDcfSuggestion` | `drata.api.auditRequestDcfSuggestions.decideDcfSuggestion` | `destructive` | Decide an Audit Request DCF Suggestion 🧪. |
| `auditRequestDcfSuggestions.generateDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.generateDcfSuggestions` | `destructive` | Starts DCF suggestion generation for each audit request and returns without waiting for it to finish. |
| `auditRequestDcfSuggestions.getDcfSuggestion` | `drata.api.auditRequestDcfSuggestions.getDcfSuggestion` | `read` | Get Audit Request DCF Suggestion 🧪. |
| `auditRequestDcfSuggestions.listDcfSuggestions` | `drata.api.auditRequestDcfSuggestions.listDcfSuggestions` | `read` | List Audit Request DCF Suggestions 🧪. |
| `auditRequestEvidenceAnalysis.decideEvidenceAnalysis` | `drata.api.auditRequestEvidenceAnalysis.decideEvidenceAnalysis` | `destructive` | ACCEPT_AS_IS overrides the AI verdict to SATISFIED. |
| `auditRequestEvidenceAnalysis.evaluateEvidence` | `drata.api.auditRequestEvidenceAnalysis.evaluateEvidence` | `destructive` | Starts a new AI evidence evaluation for each Audit Request and returns without waiting for it to finish. |
| `auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `drata.api.auditRequestEvidenceAnalysis.getEvidenceAnalysis` | `read` | Returns the AI evaluation of the Request's evidence: its status, the verdict in effect, any person's override of the AI verdict, the AI's narrative and its per-evidence findings. |
| `auditRequests.get` | `drata.api.auditRequests.get` | `read` | Get Audit Request. |
| `auditRequests.list` | `drata.api.auditRequests.list` | `read` | List Audit Requests. |
| `auditRequests.listControls` | `drata.api.auditRequests.listControls` | `read` | List Audit Request Controls. |
| `auditRequests.listEvidence` | `drata.api.auditRequests.listEvidence` | `read` | Lists the evidence collected for an Audit Request. |
| `audits.create` | `drata.api.audits.create` | `destructive` | Create an Audit in the Workspace. |
| `audits.get` | `drata.api.audits.get` | `read` | Get Audit. |
| `audits.list` | `drata.api.audits.list` | `read` | List Audits. |
| `audits.listPersonnel` | `drata.api.audits.listPersonnel` | `read` | Get a paginated list of the personnel an auditor can sample for the Audit. |
| `audits.listRequestOwners` | `drata.api.audits.listRequestOwners` | `read` | List Audit Request Owners. |
| `awsConnections.create` | `drata.api.awsConnections.create` | `destructive` | Create a new AWS Connection by providing the ARN of an IAM Role for Drata to assume. |
| `awsConnections.delete` | `drata.api.awsConnections.delete` | `destructive` | Delete AWS Connection. |
| `awsConnections.get` | `drata.api.awsConnections.get` | `read` | Get AWS Connection. |
| `awsConnections.list` | `drata.api.awsConnections.list` | `read` | Find AWS Connections matching the provided filters. |
| `awsConnections.update` | `drata.api.awsConnections.update` | `destructive` | Update an AWS Connection. |
| `azureConnections.create` | `drata.api.azureConnections.create` | `destructive` | Create a new Azure Connection using an Azure App Registration (Service Principal) and its client secret. |
| `azureConnections.delete` | `drata.api.azureConnections.delete` | `destructive` | Delete Azure Connection. |
| `azureConnections.get` | `drata.api.azureConnections.get` | `read` | Get Azure Connection. |
| `azureConnections.list` | `drata.api.azureConnections.list` | `read` | Find Azure Connections matching the provided filters. |
| `azureConnections.update` | `drata.api.azureConnections.update` | `destructive` | Update an Azure Connection. |
| `backgroundChecks.create` | `drata.api.backgroundChecks.create` | `write` | Create a Background Check record and mark the user as compliant for Background Check requirements. |
| `companies.get` | `drata.api.companies.get` | `read` | Get Company. |
| `complianceCheckExclusions.bulkDeleteExclusions` | `drata.api.complianceCheckExclusions.bulkDeleteExclusions` | `destructive` | Deletes a curated list of personnel's exclusions for the given compliance check types, putting those personnel back in scope for those checks. |
| `complianceCheckExclusions.bulkExcludePersonnel` | `drata.api.complianceCheckExclusions.bulkExcludePersonnel` | `destructive` | Excludes a curated list of personnel from the given compliance check types (e.g. |
| `complianceCheckExclusions.list` | `drata.api.complianceCheckExclusions.list` | `read` | Returns a cursor-paginated list of personnel compliance-check exclusions that are currently in force, most-recently-created first. |
| `controlNotes.create` | `drata.api.controlNotes.create` | `write` | Create a Note for a given Control. |
| `controlNotes.deleteNote` | `drata.api.controlNotes.deleteNote` | `destructive` | Delete a Note for a given Control. |
| `controlNotes.get` | `drata.api.controlNotes.get` | `read` | Get a Note associated with a given Control. |
| `controlNotes.list` | `drata.api.controlNotes.list` | `read` | Find Control Notes matching the provided filters. |
| `controlNotes.updateNote` | `drata.api.controlNotes.updateNote` | `write` | Update a Note for a given Control. |
| `controlOwners.create` | `drata.api.controlOwners.create` | `write` | Add Control Owner. |
| `controlOwners.delete` | `drata.api.controlOwners.delete` | `destructive` | Delete Control Owner. |
| `controlOwners.list` | `drata.api.controlOwners.list` | `read` | Find Control Owners matching the provided filters. |
| `controlOwners.replace` | `drata.api.controlOwners.replace` | `destructive` | Modify all Owners for a given Control 🔒 Requires **Controls: Manage Control Owners** permission. |
| `controls.compareControlRequirements` | `drata.api.controls.compareControlRequirements` | `read` | Compare requirements for multiple controls between tenant mappings and global template mappings. |
| `controls.create` | `drata.api.controls.create` | `write` | Create a new custom Control 🔒 Requires **Controls: Create Control** permission. |
| `controls.get` | `drata.api.controls.get` | `read` | Get all the information for a specific Control 🔒 Requires **Controls: Get Control** permission. |
| `controls.getMappedRequirements` | `drata.api.controls.getMappedRequirements` | `read` | Find Control Requirements matching the provided filters. |
| `controls.list` | `drata.api.controls.list` | `read` | Find Controls matching the provided filters. |
| `controls.modify` | `drata.api.controls.modify` | `write` | Modify Control. |
| `controls.performAction` | `drata.api.controls.performAction` | `destructive` | Perform an action on a Control: markOutOfScope archives it, markInScope restores it. |
| `controls.resetControlRequirementMappings` | `drata.api.controls.resetControlRequirementMappings` | `destructive` | Reset multiple controls to their original requirement mappings from control templates. |
| `controlTickets.create` | `drata.api.controlTickets.create` | `destructive` | Create a new Ticket in a connected ticket management system and link it to a Control. |
| `controlTickets.link` | `drata.api.controlTickets.link` | `write` | Link an existing Ticket to a Control by its URL. |
| `controlTickets.list` | `drata.api.controlTickets.list` | `read` | List the remediation Tickets linked to a Control. |
| `controlTickets.unlink` | `drata.api.controlTickets.unlink` | `destructive` | Remove the association between a Ticket and a Control. |
| `controlWorkspaceGroups.get` | `drata.api.controlWorkspaceGroups.get` | `read` | Get the Workspace Group a Control belongs to and the Controls linked to it in other Workspaces. |
| `customConnections.create` | `drata.api.customConnections.create` | `destructive` | Create a new Custom Connection. |
| `customConnections.delete` | `drata.api.customConnections.delete` | `destructive` | Delete Custom Connection. |
| `customConnections.get` | `drata.api.customConnections.get` | `read` | Get Custom Connection. |
| `customConnections.getResourceAttributes` | `drata.api.customConnections.getResourceAttributes` | `read` | List the fields of a Custom Connection resource that custom Monitoring Test logic can evaluate, with each field's types and supported operators. |
| `customConnections.list` | `drata.api.customConnections.list` | `read` | Find Custom Connections matching the provided filters. |
| `customConnections.update` | `drata.api.customConnections.update` | `destructive` | Update Custom Connection details 🔒 Requires **Custom Connections Management: Update Custom Connection** permission. |
| `customDataRecords.createCustomData` | `drata.api.customDataRecords.createCustomData` | `write` | Create or update Custom Data records for a Custom Connection. |
| `customDataRecords.deleteCustomData` | `drata.api.customDataRecords.deleteCustomData` | `destructive` | Delete a Custom Data Record by ID. |
| `customDataRecords.list` | `drata.api.customDataRecords.list` | `read` | List Custom Data Records matching the provided filters. |
| `customDataRecords.listSessions` | `drata.api.customDataRecords.listSessions` | `read` | List Custom Data Sessions matching the provided filters. |
| `customDataRecords.performSessionAction` | `drata.api.customDataRecords.performSessionAction` | `destructive` | Perform an action on a Custom Data record Session 🔒 Requires **Custom Connections Data: Create Custom Connection Data** permission. |
| `customDataRecords.updateCustomData` | `drata.api.customDataRecords.updateCustomData` | `write` | Update an existing Custom Data record by ID. |
| `customDataRecords.uploadSessionRecords` | `drata.api.customDataRecords.uploadSessionRecords` | `write` | Insert or update Custom Data records in batches using Session Management. |
| `customFieldDefinitions.create` | `drata.api.customFieldDefinitions.create` | `write` | Create a new Custom Field Definition. |
| `customFieldDefinitions.get` | `drata.api.customFieldDefinitions.get` | `read` | Returns a single Custom Field Definition. |
| `customFieldDefinitions.list` | `drata.api.customFieldDefinitions.list` | `read` | Returns the Custom Field Definitions configured for this account. |
| `customHrisUserIdentities.create` | `drata.api.customHrisUserIdentities.create` | `destructive` | Submit one or more HR user identities for a custom HRIS connection. |
| `customHrisUserIdentities.delete` | `drata.api.customHrisUserIdentities.delete` | `destructive` | Soft-deletes an HR user identity. |
| `customHrisUserIdentities.get` | `drata.api.customHrisUserIdentities.get` | `read` | Returns a single HR user identity. |
| `customHrisUserIdentities.list` | `drata.api.customHrisUserIdentities.list` | `read` | Returns a cursor-paginated list of all active HR user identities for the specified custom HRIS connection. |
| `deviceDocuments.delete` | `drata.api.deviceDocuments.delete` | `destructive` | Removes a specific Device Document using the provided Document ID 🔒 Requires **Devices: Manage Device Documents** permission. |
| `deviceDocuments.get` | `drata.api.deviceDocuments.get` | `read` | Get Device Document. |
| `deviceDocuments.list` | `drata.api.deviceDocuments.list` | `read` | Get a list of Documents for a given Device and Document type. |
| `deviceDocuments.uploadDocumentForDevice` | `drata.api.deviceDocuments.uploadDocumentForDevice` | `write` | Upload a new Device compliance Document for a given Device. |
| `devices.createForCustomConnection` | `drata.api.devices.createForCustomConnection` | `destructive` | Create a new device or update an existing device for a custom connection. |
| `devices.deleteFromCustomConnection` | `drata.api.devices.deleteFromCustomConnection` | `destructive` | Delete a Device from a Custom Connection. |
| `devices.get` | `drata.api.devices.get` | `read` | Get Device. |
| `devices.list` | `drata.api.devices.list` | `read` | List Devices. |
| `devices.listApps` | `drata.api.devices.listApps` | `read` | Get a list of Apps associated with a given Device. |
| `devices.listForConnection` | `drata.api.devices.listForConnection` | `read` | Get a list of Devices for a given connection 🧪 **Note:** This endpoint is in beta and may change. |
| `devices.listForPerson` | `drata.api.devices.listForPerson` | `read` | List Devices for Personnel. |
| `discoveredVendors.convertDiscoveredVendor` | `drata.api.discoveredVendors.convertDiscoveredVendor` | `write` | Add a discovered vendor as a Vendor (ADD), or add it as an archived Vendor (ARCHIVE). |
| `discoveredVendors.convertDiscoveredVendors` | `drata.api.discoveredVendors.convertDiscoveredVendors` | `write` | Add discovered vendors as Vendors (ADD), or as archived Vendors (ARCHIVE). |
| `discoveredVendors.delete` | `drata.api.discoveredVendors.delete` | `destructive` | Delete a discovered vendor so it no longer shows up for review. |
| `discoveredVendors.deleteDiscoveredVendors` | `drata.api.discoveredVendors.deleteDiscoveredVendors` | `destructive` | Delete discovered vendors so they no longer show up for review. |
| `discoveredVendors.list` | `drata.api.discoveredVendors.list` | `read` | List the pending discovered vendors: those not yet archived, added or linked to a Vendor. |
| `events.createDownloadJob` | `drata.api.events.createDownloadJob` | `write` | Creates an asynchronous job to generate a PDF for an Event. |
| `events.get` | `drata.api.events.get` | `read` | Get details for an Event. |
| `events.getDownloadJobStatus` | `drata.api.events.getDownloadJobStatus` | `read` | Retrieves the Event PDF download job. |
| `events.list` | `drata.api.events.list` | `read` | Find Events matching the provided filters. |
| `evidence.create` | `drata.api.evidence.create` | `write` | Create a new Evidence item with one or more artifacts. |
| `evidence.createArtifactAction` | `drata.api.evidence.createArtifactAction` | `write` | Archive an artifact (move it to past artifacts) or restore it (move it back to current artifacts). |
| `evidence.delete` | `drata.api.evidence.delete` | `destructive` | Permanently delete an Evidence item and all of its artifacts. |
| `evidence.deleteArtifact` | `drata.api.evidence.deleteArtifact` | `destructive` | Permanently delete a single artifact from an evidence item, including its full version history. |
| `evidence.get` | `drata.api.evidence.get` | `read` | Get a specific evidence item by ID with optional expand. |
| `evidence.list` | `drata.api.evidence.list` | `read` | List evidence items with pagination, filtering, and optional expand. |
| `evidence.listArtifacts` | `drata.api.evidence.listArtifacts` | `read` | List the artifacts of a single evidence item. |
| `evidence.update` | `drata.api.evidence.update` | `destructive` | Update evidence, including replacing its artifacts or changing their archive state. |
| `evidence.updateArtifact` | `drata.api.evidence.updateArtifact` | `write` | Partially update an existing artifact's artifactName and/or filedAt in place on its current version. |
| `evidence.uploadArtifactFile` | `drata.api.evidence.uploadArtifactFile` | `write` | Pre-upload a file to be used as an evidence artifact. |
| `evidenceLibrary.create` | `drata.api.evidenceLibrary.create` | `write` | Create Evidence Library Item. |
| `evidenceLibrary.delete` | `drata.api.evidenceLibrary.delete` | `destructive` | Delete an Evidence Library Item. |
| `evidenceLibrary.get` | `drata.api.evidenceLibrary.get` | `read` | Get Evidence Library Item. |
| `evidenceLibrary.getVersion` | `drata.api.evidenceLibrary.getVersion` | `read` | Get Evidence Library Version. |
| `evidenceLibrary.list` | `drata.api.evidenceLibrary.list` | `read` | List Evidence Library Items. |
| `evidenceLibrary.update` | `drata.api.evidenceLibrary.update` | `write` | Update Evidence Library Item. |
| `frameworks.create` | `drata.api.frameworks.create` | `write` | Create a new custom compliance Framework. |
| `frameworks.createRequirements` | `drata.api.frameworks.createRequirements` | `write` | Create or update one or more Requirements on a custom Framework. |
| `frameworks.list` | `drata.api.frameworks.list` | `read` | Find Frameworks matching the provided filters. |
| `frameworks.listRequirementControls` | `drata.api.frameworks.listRequirementControls` | `read` | Retrieve a cursor-paginated list of all Controls mapped to the specified Framework Requirement. |
| `frameworks.listRequirements` | `drata.api.frameworks.listRequirements` | `read` | List Requirements scoped to the specified Framework. |
| `frameworks.update` | `drata.api.frameworks.update` | `write` | Update an existing custom compliance Framework. |
| `frameworks.updateRequirement` | `drata.api.frameworks.updateRequirement` | `write` | Update a custom Framework Requirement, including core fields, control mappings, and Custom Field values. |
| `gcpConnections.create` | `drata.api.gcpConnections.create` | `destructive` | Create a new GCP Connection by providing a GCP service account key. |
| `gcpConnections.delete` | `drata.api.gcpConnections.delete` | `destructive` | Delete GCP Connection. |
| `gcpConnections.get` | `drata.api.gcpConnections.get` | `read` | Get GCP Connection. |
| `gcpConnections.list` | `drata.api.gcpConnections.list` | `read` | Find GCP Connections matching the provided filters. |
| `gcpConnections.update` | `drata.api.gcpConnections.update` | `destructive` | Update a GCP Connection. |
| `gitlabConnections.create` | `drata.api.gitlabConnections.create` | `destructive` | Create a new GitLab.com Connection from a Personal Access Token. |
| `gitlabConnections.delete` | `drata.api.gitlabConnections.delete` | `destructive` | Delete GitLab Connection. |
| `gitlabConnections.get` | `drata.api.gitlabConnections.get` | `read` | Get GitLab Connection. |
| `gitlabConnections.list` | `drata.api.gitlabConnections.list` | `read` | Find GitLab Connections matching the provided filters. |
| `gitlabConnections.update` | `drata.api.gitlabConnections.update` | `destructive` | Update a GitLab Connection. |
| `groups.list` | `drata.api.groups.list` | `read` | Lists personnel groups (teams / departments) for the account, optionally filtered by a case-insensitive name substring via q. |
| `infrastructureUserIdentities.get` | `drata.api.infrastructureUserIdentities.get` | `read` | Get the full detail of an Infrastructure User Identity. |
| `infrastructureUserIdentities.list` | `drata.api.infrastructureUserIdentities.list` | `read` | List the external accounts reported by your infrastructure Connections. |
| `infrastructureUserIdentities.listActions` | `drata.api.infrastructureUserIdentities.listActions` | `read` | List the actions currently performable on an Infrastructure User Identity. |
| `infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `drata.api.infrastructureUserIdentities.performInfrastructureUserIdentityAction` | `destructive` | Perform an action on an Infrastructure User Identity. |
| `inherentRisk.classifyInherentRisk` | `drata.api.inherentRisk.classifyInherentRisk` | `destructive` | Start AI classification that can change the vendor’s inherent risk. |
| `inherentRisk.getClassification` | `drata.api.inherentRisk.getClassification` | `read` | Get Vendor Inherent Risk Classification 🧪. |
| `inherentRisk.getRules` | `drata.api.inherentRisk.getRules` | `read` | Return the active inherent risk rules of the account, ordered by position. |
| `inherentRisk.replaceInherentRiskRules` | `drata.api.inherentRisk.replaceInherentRiskRules` | `destructive` | Replace the inherent risk rules of the account with the rules in the body. |
| `inherentRisk.resetInherentRiskRules` | `drata.api.inherentRisk.resetInherentRiskRules` | `destructive` | Remove the active inherent risk rules of the account and restore the default rules. |
| `inherentRisk.update` | `drata.api.inherentRisk.update` | `write` | Set the Inherent Risk of the Vendor to the given Risk level. |
| `monitoringTestTickets.create` | `drata.api.monitoringTestTickets.create` | `destructive` | Create a new Ticket in a connected ticket management system and link it to a Monitoring Test. |
| `monitoringTestTickets.get` | `drata.api.monitoringTestTickets.get` | `read` | Get one Ticket linked to a Monitoring Test, by its Drata ID or its key in the connected system. |
| `monitoringTestTickets.link` | `drata.api.monitoringTestTickets.link` | `write` | Link an existing Ticket to a Monitoring Test by its URL. |
| `monitoringTestTickets.list` | `drata.api.monitoringTestTickets.list` | `read` | List the remediation Tickets linked to a Monitoring Test. |
| `monitoringTestTickets.unlink` | `drata.api.monitoringTestTickets.unlink` | `destructive` | Remove the association between a Ticket and a Monitoring Test. |
| `monitors.createCodebaseExclusions` | `drata.api.monitors.createCodebaseExclusions` | `destructive` | Exclude Findings of a codebase Monitoring Test, with a reason. |
| `monitors.createCustomMonitoringTest` | `drata.api.monitors.createCustomMonitoringTest` | `write` | Create a custom Monitoring Test over Custom Connection data. |
| `monitors.createExclusions` | `drata.api.monitors.createExclusions` | `destructive` | Exclude failures of a Monitoring Test, with a reason. |
| `monitors.deleteCodebaseExclusions` | `drata.api.monitors.deleteCodebaseExclusions` | `destructive` | Delete Codebase Exclusions by ID, so their Findings count against the test again from the next test run. |
| `monitors.deleteExclusions` | `drata.api.monitors.deleteExclusions` | `destructive` | Delete Monitoring Test Exclusions by ID, so their failures count against the test again from the next test run. |
| `monitors.get` | `drata.api.monitors.get` | `read` | Get a specific Monitoring Test by Test ID 🔒 Requires **Monitoring: Get Monitor** permission. |
| `monitors.list` | `drata.api.monitors.list` | `read` | Find Monitoring Tests matching the provided filters 🔒 Requires **Monitoring: List Monitors** permission. |
| `monitors.listCodebaseExclusions` | `drata.api.monitors.listCodebaseExclusions` | `read` | List the Codebase Exclusions of a codebase Monitoring Test. |
| `monitors.listExclusions` | `drata.api.monitors.listExclusions` | `read` | Find Monitor Exclusions for a specific Monitoring Test 🔒 Requires **Monitoring: Get Monitor** permission. |
| `monitors.listTestFailures` | `drata.api.monitors.listTestFailures` | `read` | Find Monitoring Test Failures for a specific Monitoring Test. |
| `monitors.listTestPasses` | `drata.api.monitors.listTestPasses` | `read` | Find resources that are currently passing a specific Monitoring Test. |
| `monitors.setPassRateTolerance` | `drata.api.monitors.setPassRateTolerance` | `destructive` | Set the minimum pass rate a Monitoring Test must reach to pass, as a percentage from 50 to 100 with up to 2 decimal places. |
| `monitors.update` | `drata.api.monitors.update` | `destructive` | Update a Monitoring Test's name, description, and/or enabled state. |
| `monitors.updateCustomMonitoringTestRecipe` | `drata.api.monitors.updateCustomMonitoringTestRecipe` | `destructive` | Replace all test logic in the draft monitoring recipe. |
| `monitors.validateCustomTestRecipe` | `drata.api.monitors.validateCustomTestRecipe` | `read` | Check custom test logic (a recipe) against the Custom Connection data sources in this workspace without saving anything. |
| `observations.create` | `drata.api.observations.create` | `write` | Record an Observation against a given Vendor Security Review, optionally related to the assessment of one of its criteria through vendorAssessmentId. |
| `observations.delete` | `drata.api.observations.delete` | `destructive` | Delete an Observation of a given Vendor Security Review. |
| `observations.get` | `drata.api.observations.get` | `read` | Get an Observation of a given Vendor Security Review. |
| `observations.list` | `drata.api.observations.list` | `read` | Get a paginated list of Observations for a given Vendor Security Review. |
| `observations.update` | `drata.api.observations.update` | `write` | Update the text or source of an Observation of a given Vendor Security Review. |
| `personnel.get` | `drata.api.personnel.get` | `read` | Get a single Personnel record. |
| `personnel.list` | `drata.api.personnel.list` | `read` | Get a paginated list of Personnel records. |
| `personnel.performPersonnelAction` | `drata.api.personnel.performPersonnelAction` | `destructive` | Perform actions on Personnel records. |
| `personnel.search` | `drata.api.personnel.search` | `read` | Workspace-scoped Personnel listing with full-text search via q, prefix matching on firstName/lastName, and a richer filter / sort surface than GET /personnel. |
| `personnel.searchAcrossWorkspaces` | `drata.api.personnel.searchAcrossWorkspaces` | `read` | Personnel listing across all accessible workspaces with full-text search via q, prefix matching on firstName/lastName, and a richer filter / sort surface than GET /personnel. |
| `personnel.update` | `drata.api.personnel.update` | `destructive` | Update a single Personnel record. |
| `policies.addApprovalConfiguration` | `drata.api.policies.addApprovalConfiguration` | `destructive` | Appends a new review group configuration (tier) to the end of the approval sequence. |
| `policies.assignOwner` | `drata.api.policies.assignOwner` | `write` | Assign Policy Owner. |
| `policies.create` | `drata.api.policies.create` | `write` | Create a new Policy with an initial draft version. |
| `policies.createVersion` | `drata.api.policies.createVersion` | `destructive` | Create a policy version. Non-material changes can publish immediately without a separate approval step. |
| `policies.get` | `drata.api.policies.get` | `read` | Get a specific published Policy. |
| `policies.getApprovalConfiguration` | `drata.api.policies.getApprovalConfiguration` | `read` | Get Policy Approval Configuration. |
| `policies.getVersion` | `drata.api.policies.getVersion` | `read` | Get a specific Policy Version. |
| `policies.list` | `drata.api.policies.list` | `read` | List published Policies matching the provided filters. |
| `policies.listActions` | `drata.api.policies.listActions` | `read` | List available actions the authenticated user can perform on this Policy based on its current state. |
| `policies.listVersions` | `drata.api.policies.listVersions` | `read` | List Policy Versions for a specific Policy matching the provided filters. |
| `policies.modify` | `drata.api.policies.modify` | `destructive` | Update a policy, including acknowledgement assignments and notifications to assigned groups. |
| `policies.performAction` | `drata.api.policies.performAction` | `destructive` | Execute an action on a Policy (e.g., submit for approval, approve, request changes, publish, discard). |
| `policies.removeApprovalConfiguration` | `drata.api.policies.removeApprovalConfiguration` | `destructive` | Removes a single review group configuration (tier) by its tier position (1-based). |
| `policies.replacePolicyVersionFile` | `drata.api.policies.replacePolicyVersionFile` | `destructive` | Replace the file backing an existing Policy Version. |
| `policies.updateApprovalConfiguration` | `drata.api.policies.updateApprovalConfiguration` | `destructive` | Updates a single review group configuration by its tier position (1-based). |
| `policyLanguages.getVersion` | `drata.api.policyLanguages.getVersion` | `read` | Get a single Policy Version language variant by its identifier, as returned in the id of a /policy-language-versions row. |
| `policyLanguages.listPolicyVersionLanguages` | `drata.api.policyLanguages.listPolicyVersionLanguages` | `read` | List the language variants of a single Policy Version. |
| `policyLanguages.listSettings` | `drata.api.policyLanguages.listSettings` | `read` | List the organization's configured Policy languages and which one is the default. |
| `policyLanguages.listVersions` | `drata.api.policyLanguages.listVersions` | `read` | List Policy Version language variants. |
| `procurementConnectionMappings.getVendorMapping` | `drata.api.procurementConnectionMappings.getVendorMapping` | `read` | Get the vendor mapping configuration for a procurement connection (Ironclad or Tropic). |
| `procurementConnectionMappings.updateVendorMapping` | `drata.api.procurementConnectionMappings.updateVendorMapping` | `destructive` | Update vendor mapping. Disabling dry-run mode enables live vendor creation. |
| `residualRisk.get` | `drata.api.residualRisk.get` | `read` | Return the Recommended Residual Risk evaluation for a Vendor Security Review: the deterministic score and Risk level, the confidence flag, and the supporting breakdown and persisted reasoning. |
| `residualRisk.update` | `drata.api.residualRisk.update` | `write` | Set the Residual Risk of the Vendor to the given Risk level as the outcome of a Vendor Security Review, and return the refreshed Recommended Residual Risk evaluation. |
| `riskDocuments.delete` | `drata.api.riskDocuments.delete` | `destructive` | Delete a specific Risk Document using the provided Document ID. |
| `riskDocuments.get` | `drata.api.riskDocuments.get` | `read` | Retrieve a specific Risk Document by its ID. |
| `riskDocuments.list` | `drata.api.riskDocuments.list` | `read` | Retrieve all Documents associated with a specific Risk. |
| `riskDocuments.upload` | `drata.api.riskDocuments.upload` | `write` | Upload one or more Documents for a given Risk. |
| `riskLibrary.copyRiskLibrary` | `drata.api.riskLibrary.copyRiskLibrary` | `write` | Copy Risk Library Items to Register 🔒 Requires **Risk Management: Create Risk** permission. |
| `riskLibrary.get` | `drata.api.riskLibrary.get` | `read` | Get Risk Library 🔒 Requires **Risk Management: Get Risk** permission. |
| `riskLibrary.list` | `drata.api.riskLibrary.list` | `read` | Find Library Risks by search terms and filters. |
| `riskManagement.createRisk` | `drata.api.riskManagement.createRisk` | `write` | Create a new custom Risk in the Risk Register. |
| `riskManagement.createRiskCategory` | `drata.api.riskManagement.createRiskCategory` | `write` | Create a custom Risk Category. |
| `riskManagement.deleteRisk` | `drata.api.riskManagement.deleteRisk` | `destructive` | Delete a Risk from the Risk Register. |
| `riskManagement.deleteRiskCategories` | `drata.api.riskManagement.deleteRiskCategories` | `destructive` | Delete several Risk Categories. |
| `riskManagement.deleteRisks` | `drata.api.riskManagement.deleteRisks` | `destructive` | Delete several Risks from the Risk Register. |
| `riskManagement.getRisk` | `drata.api.riskManagement.getRisk` | `read` | Get detail for a Risk item. |
| `riskManagement.getRiskInsights` | `drata.api.riskManagement.getRiskInsights` | `read` | Retrieve comprehensive analytics and dashboard data for a Risk Register, including risk posture distribution, treatment overview, risk heatmap, category breakdown, scoring progress, and historical trends over time. |
| `riskManagement.getRiskPostureOverTime` | `drata.api.riskManagement.getRiskPostureOverTime` | `read` | Count of Risks in each Risk Threshold band at the end of each calendar month (UTC), for the inherent or residual score. |
| `riskManagement.getRiskReport` | `drata.api.riskManagement.getRiskReport` | `read` | Get a short-lived signed URL for a CSV report of the Risks in a Risk Register. |
| `riskManagement.getRiskSettings` | `drata.api.riskManagement.getRiskSettings` | `read` | Get the Risk scoring settings: impact and likelihood levels, their definitions, and the Risk Thresholds. |
| `riskManagement.getRiskStatistics` | `drata.api.riskManagement.getRiskStatistics` | `read` | Count the Risks in a Risk Register, and how many of them are assessed and scored. |
| `riskManagement.listRiskCategories` | `drata.api.riskManagement.listRiskCategories` | `read` | Find Risk Categories, optionally filtered by source. |
| `riskManagement.listRisks` | `drata.api.riskManagement.listRisks` | `read` | Find Risks matching the provided filters. |
| `riskManagement.searchRisks` | `drata.api.riskManagement.searchRisks` | `read` | Search Risks in a Risk Register with rich filtering, sorting, faceting, and expand. |
| `riskManagement.searchRisksAcrossRegisters` | `drata.api.riskManagement.searchRisksAcrossRegisters` | `read` | Search Risks across every Risk Register the caller can access, with rich filtering, sorting, faceting, and expand. |
| `riskManagement.updateRisk` | `drata.api.riskManagement.updateRisk` | `write` | Update an existing Risk. |
| `riskNotes.create` | `drata.api.riskNotes.create` | `write` | Create a new Note for a specific Risk. |
| `riskNotes.delete` | `drata.api.riskNotes.delete` | `destructive` | Delete a specific Risk Note using the provided Note ID. |
| `riskNotes.get` | `drata.api.riskNotes.get` | `read` | Get a Note associated with a given Risk. |
| `riskNotes.list` | `drata.api.riskNotes.list` | `read` | Find Risk Notes matching the provided filters. |
| `riskNotes.update` | `drata.api.riskNotes.update` | `write` | Update a specific Risk Note using the provided Note ID. |
| `riskRegister.create` | `drata.api.riskRegister.create` | `write` | Create Risk Register. |
| `riskRegister.delete` | `drata.api.riskRegister.delete` | `destructive` | Deletes a Risk Register 🔒 Requires **Risk Management: Delete Risk Register** permission. |
| `riskRegister.get` | `drata.api.riskRegister.get` | `read` | Get Risk Register details 🔒 Requires **Risk Management: Get Risk Register** permission. |
| `riskRegister.list` | `drata.api.riskRegister.list` | `read` | Retrieve all Risk Registers associated with the account. |
| `riskRegister.update` | `drata.api.riskRegister.update` | `write` | Update the Risk Register details 🔒 Requires **Risk Management: Update Risk Register** permission. |
| `riskTickets.create` | `drata.api.riskTickets.create` | `destructive` | Create a new Ticket in a connected ticket management system and link it to a Risk. |
| `riskTickets.link` | `drata.api.riskTickets.link` | `write` | Link an existing Ticket to a Risk by its URL. |
| `riskTickets.list` | `drata.api.riskTickets.list` | `read` | List the remediation Tickets linked to a Risk. |
| `riskTickets.unlink` | `drata.api.riskTickets.unlink` | `destructive` | Remove the association between a Ticket and a Risk. |
| `roles.get` | `drata.api.roles.get` | `read` | Get the full detail of a Role record. |
| `roles.list` | `drata.api.roles.list` | `read` | Find Roles matching the provided filters. |
| `roles.listUsers` | `drata.api.roles.listUsers` | `read` | List all Users that have a specific Role assigned. |
| `scopedPersonnelGroups.add` | `drata.api.scopedPersonnelGroups.add` | `destructive` | Adds a single personnel group to the workspace's scope. |
| `scopedPersonnelGroups.getScopedPersonnelCounts` | `drata.api.scopedPersonnelGroups.getScopedPersonnelCounts` | `read` | Returns the deduplicated count of personnel reachable through the workspace's scoped groups and the tenant-wide personnel total. |
| `scopedPersonnelGroups.list` | `drata.api.scopedPersonnelGroups.list` | `read` | Returns a cursor-paginated list of personnel groups currently assigned to the workspace's scope. |
| `scopedPersonnelGroups.putScopedPersonnelGroups` | `drata.api.scopedPersonnelGroups.putScopedPersonnelGroups` | `destructive` | Full replace of the personnel groups in scope for the workspace. |
| `scopedPersonnelGroups.remove` | `drata.api.scopedPersonnelGroups.remove` | `destructive` | Remove Personnel Group From Workspace Scope 🧪. |
| `securityReviewNotes.createNote` | `drata.api.securityReviewNotes.createNote` | `write` | Record an Internal Note against a given Vendor Security Review, optionally related to the assessment of one of its criteria through vendorAssessmentId. |
| `securityReviewNotes.deleteNote` | `drata.api.securityReviewNotes.deleteNote` | `destructive` | Delete an Internal Note of a given Vendor Security Review. |
| `securityReviewNotes.getNote` | `drata.api.securityReviewNotes.getNote` | `read` | Get an Internal Note of a given Vendor Security Review. |
| `securityReviewNotes.listNotes` | `drata.api.securityReviewNotes.listNotes` | `read` | Get a paginated list of Internal Notes for a given Vendor Security Review. |
| `securityReviewNotes.updateNote` | `drata.api.securityReviewNotes.updateNote` | `write` | Update the text or source of an Internal Note of a given Vendor Security Review. |
| `tasks.create` | `drata.api.tasks.create` | `write` | Create a new Task. |
| `tasks.get` | `drata.api.tasks.get` | `read` | Get details for a specific Task. |
| `tasks.list` | `drata.api.tasks.list` | `read` | Find Tasks matching the provided filters. |
| `tasks.performTaskAction` | `drata.api.tasks.performTaskAction` | `write` | Perform an action on a Task: complete or uncomplete. |
| `tasks.update` | `drata.api.tasks.update` | `write` | Update an existing Task. |
| `ticketingConnections.getIssueTypeFields` | `drata.api.ticketingConnections.getIssueTypeFields` | `read` | List the fields an Issue Type offers in a Project, and which of them the connected system requires. |
| `ticketingConnections.getIssueTypes` | `drata.api.ticketingConnections.getIssueTypes` | `read` | List the Issue Types a Project accepts. |
| `ticketingConnections.getLists` | `drata.api.ticketingConnections.getLists` | `read` | List the Lists the connected system offers, for providers that organize work into Lists. |
| `ticketingConnections.getProjects` | `drata.api.ticketingConnections.getProjects` | `read` | List the Projects the connected system offers. |
| `ticketingConnections.getTeams` | `drata.api.ticketingConnections.getTeams` | `read` | List the Teams the connected system offers, for providers that organize work into Teams. |
| `ticketingConnections.list` | `drata.api.ticketingConnections.list` | `read` | List the Connections a Ticket can be created through. |
| `trustOverview.get` | `drata.api.trustOverview.get` | `read` | Get the Trust Center overview summary for a given Vendor. |
| `upcomingTasks.list` | `drata.api.upcomingTasks.list` | `read` | Find Upcoming Tasks for a workspace. |
| `uploads.requestUploadUrl` | `drata.api.uploads.requestUploadUrl` | `write` | Generate a pre-signed S3 URL to upload a file for the given purpose. |
| `userDocuments.delete` | `drata.api.userDocuments.delete` | `destructive` | Delete User Document. |
| `userDocuments.get` | `drata.api.userDocuments.get` | `read` | Get the full detail of a User Document. |
| `userDocuments.list` | `drata.api.userDocuments.list` | `read` | Find User Documents matching the provided filters. |
| `userDocuments.upload` | `drata.api.userDocuments.upload` | `write` | Upload a User Document. |
| `users.get` | `drata.api.users.get` | `read` | Get the full detail of a User record. |
| `users.list` | `drata.api.users.list` | `read` | Find Users matching the provided filters. |
| `usersPolicies.acceptUserPolicyVersion` | `drata.api.usersPolicies.acceptUserPolicyVersion` | `destructive` | Acknowledge User's Assigned Policy. |
| `usersPolicies.getPolicyVersionsForUser` | `drata.api.usersPolicies.getPolicyVersionsForUser` | `read` | Get User's Assigned Policy details. |
| `vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `drata.api.vendorAssessmentSecurityReviews.getVendorSecurityReviewWorkflow` | `read` | Get the vendor assessment agent workflow for a Security Review. |
| `vendorCatalog.search` | `drata.api.vendorCatalog.search` | `read` | Search the curated vendor catalog by company or product name. |
| `vendorCriteria.create` | `drata.api.vendorCriteria.create` | `write` | Create a custom Vendor Criterion with its Severity, the inherent Risk levels it is assessed at and, optionally, the Vendor Types it applies to. |
| `vendorCriteria.delete` | `drata.api.vendorCriteria.delete` | `destructive` | Soft delete a Vendor Criterion. |
| `vendorCriteria.get` | `drata.api.vendorCriteria.get` | `read` | Return a Vendor Criterion with its Vendor Types and impact levels. |
| `vendorCriteria.list` | `drata.api.vendorCriteria.list` | `read` | Find vendor assessment criteria matching the provided filters. |
| `vendorCriteria.update` | `drata.api.vendorCriteria.update` | `write` | Update the given fields of a Vendor Criterion; omitted fields keep their value. |
| `vendorCriteriaCreations.list` | `drata.api.vendorCriteriaCreations.list` | `read` | Find Vendor Criteria Creation workflows in a Workspace matching the provided filters. |
| `vendorDocuments.get` | `drata.api.vendorDocuments.get` | `read` | Get Vendor Document. |
| `vendorDocuments.list` | `drata.api.vendorDocuments.list` | `read` | Get a list of Documents for a given Vendor. |
| `vendorDocuments.upload` | `drata.api.vendorDocuments.upload` | `write` | Upload a Vendor Document. |
| `vendorQuestionnaires.get` | `drata.api.vendorQuestionnaires.get` | `read` | Get a specific Questionnaire sent to a Vendor. |
| `vendorQuestionnaires.list` | `drata.api.vendorQuestionnaires.list` | `read` | Get Questionnaires sent to a Vendor. |
| `vendorQuestionnaires.listQuestions` | `drata.api.vendorQuestionnaires.listQuestions` | `read` | Get the questions of a Questionnaire sent to a Vendor. |
| `vendorQuestionnaires.sendQuestionnaireToVendor` | `drata.api.vendorQuestionnaires.sendQuestionnaireToVendor` | `destructive` | Send a Questionnaire to a Vendor by email. |
| `vendorQuestionnaireTemplates.list` | `drata.api.vendorQuestionnaireTemplates.list` | `read` | List the Questionnaire Templates that can be sent to a Vendor. |
| `vendorQuestionnaireTemplates.listQuestions` | `drata.api.vendorQuestionnaireTemplates.listQuestions` | `read` | List the questions a Questionnaire Template asks, in the order the Vendor will see them. |
| `vendorRiskLevels.list` | `drata.api.vendorRiskLevels.list` | `read` | List all vendor risk levels configured for your account. |
| `vendors.bulkUpdateVendors` | `drata.api.vendors.bulkUpdateVendors` | `destructive` | Apply one update to every listed Vendor: assign a security review owner, set the renewal date, set the risk, set the Vendor Type, or archive. |
| `vendors.create` | `drata.api.vendors.create` | `write` | Create a new Vendor 🔒 Requires **Vendors: Create Vendor** permission. |
| `vendors.delete` | `drata.api.vendors.delete` | `destructive` | Remove Vendor. |
| `vendors.get` | `drata.api.vendors.get` | `read` | Get Vendor. |
| `vendors.getStats` | `drata.api.vendors.getStats` | `read` | Retrieve vendor statistics for specified scopes. |
| `vendors.list` | `drata.api.vendors.list` | `read` | Find Vendors matching the provided filters. |
| `vendors.search` | `drata.api.vendors.search` | `read` | Vendor listing with full-text search via q and a richer filter, sort, and facet surface than GET /vendors. |
| `vendors.update` | `drata.api.vendors.update` | `write` | Update the given fields of a Vendor; omitted fields keep their value. |
| `vendorSecurityReviews.create` | `drata.api.vendorSecurityReviews.create` | `write` | Create a new Security Review for a given Vendor. |
| `vendorSecurityReviews.get` | `drata.api.vendorSecurityReviews.get` | `read` | Get a specific Security Review for a given Vendor. |
| `vendorSecurityReviews.getSummaryStatus` | `drata.api.vendorSecurityReviews.getSummaryStatus` | `read` | Get the status of a Vendor Security Review summary PDF. |
| `vendorSecurityReviews.list` | `drata.api.vendorSecurityReviews.list` | `read` | Get a paginated list of all Security Reviews for a given Vendor. |
| `vendorSecurityReviews.listAcrossVendors` | `drata.api.vendorSecurityReviews.listAcrossVendors` | `read` | Get a paginated list of Security Reviews across all Vendors in the account, subject to the caller's vendor access. |
| `vendorSecurityReviews.listSecurityQuestionnaires` | `drata.api.vendorSecurityReviews.listSecurityQuestionnaires` | `read` | List the questionnaires that belong to a Vendor Security Review. |
| `vendorSecurityReviews.listSecurityReviewActions` | `drata.api.vendorSecurityReviews.listSecurityReviewActions` | `read` | List available actions for a security review based on its current state (e.g. |
| `vendorSecurityReviews.performSecurityReviewAction` | `drata.api.vendorSecurityReviews.performSecurityReviewAction` | `destructive` | Execute an action on a security review. |
| `vendorSecurityReviews.sendSecurityQuestionnaire` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaire` | `destructive` | Upload Security Questionnaire. |
| `vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `drata.api.vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview` | `destructive` | Upload a Security Questionnaire to a Vendor for a specific Security Review. |
| `vendorSecurityReviews.update` | `drata.api.vendorSecurityReviews.update` | `write` | Update a Vendor Security Review. |
| `vendorTypes.create` | `drata.api.vendorTypes.create` | `write` | Create a new vendor type. |
| `vendorTypes.delete` | `drata.api.vendorTypes.delete` | `destructive` | Soft delete a Vendor Type. |
| `vendorTypes.list` | `drata.api.vendorTypes.list` | `read` | List all Vendor Types configured for your account. |
| `vendorTypes.update` | `drata.api.vendorTypes.update` | `write` | Update an existing Vendor Type. |
| `versionControlUserIdentities.get` | `drata.api.versionControlUserIdentities.get` | `read` | Get the full detail of a Version Control User Identity. |
| `versionControlUserIdentities.list` | `drata.api.versionControlUserIdentities.list` | `read` | List the external accounts reported by your version control Connections. |
| `versionControlUserIdentities.listActions` | `drata.api.versionControlUserIdentities.listActions` | `read` | List the actions currently performable on a Version Control User Identity. |
| `versionControlUserIdentities.performVersionControlUserIdentityAction` | `drata.api.versionControlUserIdentities.performVersionControlUserIdentityAction` | `destructive` | Perform an action on a Version Control User Identity. |
| `workspaces.list` | `drata.api.workspaces.list` | `read` | List Workspaces. |

## Auth

API key from Settings → API Keys, or OAuth client secret.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/drata

## License

Apache-2.0
