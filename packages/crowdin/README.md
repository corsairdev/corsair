# @corsair-dev/crowdin

Manage Crowdin localization projects, source files, translation strings, glossaries, and translation workflows.

## Install

```bash
pnpm add @corsair-dev/crowdin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.api.create` | `crowdin.api.applications.api.create` | `write` | Add Application Data. |
| `applications.api.delete` | `crowdin.api.applications.api.delete` | `destructive` | Delete Application Data. |
| `applications.api.get` | `crowdin.api.applications.api.get` | `read` | Get Application Data. |
| `applications.api.replace` | `crowdin.api.applications.api.replace` | `write` | Update or Restore Application Data. |
| `applications.api.update` | `crowdin.api.applications.api.update` | `write` | Edit Application Data. |
| `applications.apiAllJobs.list` | `crowdin.api.applications.apiAllJobs.list` | `read` | List Jobs (GET /applications/{applicationIdentifier}/api/all-jobs). |
| `applications.apiCrowdinFiles.list` | `crowdin.api.applications.apiCrowdinFiles.list` | `read` | List Crowdin Files (GET /applications/{applicationIdentifier}/api/crowdin-files). |
| `applications.apiCrowdinUpdate.create` | `crowdin.api.applications.apiCrowdinUpdate.create` | `write` | Update Crowdin Files. |
| `applications.apiFileProgress.get` | `crowdin.api.applications.apiFileProgress.get` | `read` | Get File Progress (GET /applications/{applicationIdentifier}/api/file-progress). |
| `applications.apiIntegrationFiles.list` | `crowdin.api.applications.apiIntegrationFiles.list` | `read` | List Integration Files. |
| `applications.apiIntegrationUpdate.create` | `crowdin.api.applications.apiIntegrationUpdate.create` | `write` | Update Integration Files. |
| `applications.apiJobInfo.get` | `crowdin.api.applications.apiJobInfo.get` | `read` | Get Job Info (GET /applications/{applicationIdentifier}/api/job-info). |
| `applications.apiJobs.delete` | `crowdin.api.applications.apiJobs.delete` | `destructive` | Cancel Job (DELETE /applications/{applicationIdentifier}/api/jobs). |
| `applications.apiLogin.create` | `crowdin.api.applications.apiLogin.create` | `write` | Integration Login (POST /applications/{applicationIdentifier}/api/login). |
| `applications.apiLoginFields.get` | `crowdin.api.applications.apiLoginFields.get` | `read` | Integration Login Form Fields. |
| `applications.apiSettings.create` | `crowdin.api.applications.apiSettings.create` | `write` | Update Application Settings. |
| `applications.apiSettings.get` | `crowdin.api.applications.apiSettings.get` | `read` | Get Application Settings. |
| `applications.apiSyncSettings.create` | `crowdin.api.applications.apiSyncSettings.create` | `write` | Update Sync Settings. |
| `applications.apiSyncSettings.get` | `crowdin.api.applications.apiSyncSettings.get` | `read` | Get Sync Settings (GET /applications/{applicationIdentifier}/api/sync-settings). |
| `applications.consents.create` | `crowdin.api.applications.consents.create` | `write` | Create Application Consent Decision. |
| `applications.consents.delete` | `crowdin.api.applications.consents.delete` | `destructive` | Delete Application Consent Decision. |
| `applications.consents.list` | `crowdin.api.applications.consents.list` | `read` | List Application Consent Decisions. |
| `applications.consents.update` | `crowdin.api.applications.consents.update` | `write` | Edit Application Consent Decision. |
| `applications.creditsSettings.get` | `crowdin.api.applications.creditsSettings.get` | `read` | Get Application Credit Settings. |
| `applications.creditsSettings.update` | `crowdin.api.applications.creditsSettings.update` | `destructive` | Edit Application Credit Settings. |
| `applications.creditsTransactions.create` | `crowdin.api.applications.creditsTransactions.create` | `destructive` | Add Application Credit Transaction. |
| `applications.creditsTransactions.get` | `crowdin.api.applications.creditsTransactions.get` | `read` | Get Application Credit Transaction. |
| `applications.creditsTransactions.list` | `crowdin.api.applications.creditsTransactions.list` | `read` | List Application Credit Transactions. |
| `applications.creditsTransactionsExports.create` | `crowdin.api.applications.creditsTransactionsExports.create` | `write` | Export Application Credit Transactions. |
| `applications.creditsTransactionsExports.get` | `crowdin.api.applications.creditsTransactionsExports.get` | `read` | Check Application Credit Transactions Export Status. |
| `applications.creditsTransactionsExportsDownload.get` | `crowdin.api.applications.creditsTransactionsExportsDownload.get` | `read` | Download Application Credit Transactions Export. |
| `applications.creditsUsage.get` | `crowdin.api.applications.creditsUsage.get` | `read` | Get Application Credit Usage. |
| `applications.creditsUsageMembers.get` | `crowdin.api.applications.creditsUsageMembers.get` | `read` | Get Application Credit Usage Member. |
| `applications.creditsUsageMembers.list` | `crowdin.api.applications.creditsUsageMembers.list` | `read` | List Application Credit Usage Members. |
| `applications.installations.create` | `crowdin.api.applications.installations.create` | `write` | Install Application (POST /applications/installations). |
| `applications.installations.delete` | `crowdin.api.applications.installations.delete` | `destructive` | Delete Application Installation. |
| `applications.installations.get` | `crowdin.api.applications.installations.get` | `read` | Get Application Installation. |
| `applications.installations.list` | `crowdin.api.applications.installations.list` | `read` | List Application Installations. |
| `applications.installations.update` | `crowdin.api.applications.installations.update` | `write` | Edit Application Installation. |
| `applications.installationsDownload.get` | `crowdin.api.applications.installationsDownload.get` | `read` | Download Application File. |
| `applications.installationsUpdate.create` | `crowdin.api.applications.installationsUpdate.create` | `write` | Apply Application Installation Update. |
| `applications.installationsUpdate.get` | `crowdin.api.applications.installationsUpdate.get` | `read` | Get Application Installation Update. |
| `applications.storageKvRecords.create` | `crowdin.api.applications.storageKvRecords.create` | `write` | Add Application KV Record. |
| `applications.storageKvRecords.delete` | `crowdin.api.applications.storageKvRecords.delete` | `destructive` | Delete Application KV Record. |
| `applications.storageKvRecords.get` | `crowdin.api.applications.storageKvRecords.get` | `read` | Get Application KV Record. |
| `applications.storageKvRecords.list` | `crowdin.api.applications.storageKvRecords.list` | `read` | List Application KV Records. |
| `applications.storageKvRecords.update` | `crowdin.api.applications.storageKvRecords.update` | `write` | Edit Application KV Record. |
| `billing.cdnUsage.get` | `crowdin.api.billing.cdnUsage.get` | `read` | Get CDN Usage (GET /billing/cdn/usage). |
| `billing.creditsUsage.get` | `crowdin.api.billing.creditsUsage.get` | `read` | Get Crowdin Credits Usage. |
| `billing.payments.list` | `crowdin.api.billing.payments.list` | `read` | List Billing Payments. |
| `billing.settings.get` | `crowdin.api.billing.settings.get` | `read` | Get Billing Settings. |
| `billing.settings.update` | `crowdin.api.billing.settings.update` | `write` | Edit Billing Settings. |
| `billing.subscription.get` | `crowdin.api.billing.subscription.get` | `read` | Get Billing Subscription. |
| `branches.list` | `crowdin.api.branches.list` | `read` | Search Branches (GET /branches). |
| `directories.list` | `crowdin.api.directories.list` | `read` | Search Directories (GET /directories). |
| `files.list` | `crowdin.api.files.list` | `read` | Search Files (GET /files). |
| `glossaries.concepts.delete` | `crowdin.api.glossaries.concepts.delete` | `destructive` | Delete Concept (DELETE /glossaries/{glossaryId}/concepts/{conceptId}). |
| `glossaries.concepts.get` | `crowdin.api.glossaries.concepts.get` | `read` | Get Concept (GET /glossaries/{glossaryId}/concepts/{conceptId}). |
| `glossaries.concepts.list` | `crowdin.api.glossaries.concepts.list` | `read` | List Concepts (GET /glossaries/{glossaryId}/concepts). |
| `glossaries.concepts.replace` | `crowdin.api.glossaries.concepts.replace` | `write` | Update Concept (PUT /glossaries/{glossaryId}/concepts/{conceptId}). |
| `glossaries.concordance.create` | `crowdin.api.glossaries.concordance.create` | `write` | Concordance search in Glossaries. |
| `glossaries.create` | `crowdin.api.glossaries.create` | `write` | Add Glossary (POST /glossaries). |
| `glossaries.delete` | `crowdin.api.glossaries.delete` | `destructive` | Delete Glossary (DELETE /glossaries/{glossaryId}). |
| `glossaries.exports.create` | `crowdin.api.glossaries.exports.create` | `write` | Export Glossary (POST /glossaries/{glossaryId}/exports). |
| `glossaries.exports.get` | `crowdin.api.glossaries.exports.get` | `read` | Check Glossary Export Status. |
| `glossaries.exportsDownload.get` | `crowdin.api.glossaries.exportsDownload.get` | `read` | Download Glossary (GET /glossaries/{glossaryId}/exports/{exportId}/download). |
| `glossaries.get` | `crowdin.api.glossaries.get` | `read` | Get Glossary (GET /glossaries/{glossaryId}). |
| `glossaries.imports.create` | `crowdin.api.glossaries.imports.create` | `write` | Import Glossary (POST /glossaries/{glossaryId}/imports). |
| `glossaries.imports.get` | `crowdin.api.glossaries.imports.get` | `read` | Check Glossary Import Status. |
| `glossaries.list` | `crowdin.api.glossaries.list` | `read` | List Glossaries (GET /glossaries). |
| `glossaries.terms.create` | `crowdin.api.glossaries.terms.create` | `write` | Add Term (POST /glossaries/{glossaryId}/terms). |
| `glossaries.terms.delete` | `crowdin.api.glossaries.terms.delete` | `destructive` | Delete Term (DELETE /glossaries/{glossaryId}/terms/{termId}). |
| `glossaries.terms.deleteMany` | `crowdin.api.glossaries.terms.deleteMany` | `destructive` | Clear Glossary (DELETE /glossaries/{glossaryId}/terms). |
| `glossaries.terms.get` | `crowdin.api.glossaries.terms.get` | `read` | Get Term (GET /glossaries/{glossaryId}/terms/{termId}). |
| `glossaries.terms.list` | `crowdin.api.glossaries.terms.list` | `read` | List Terms (GET /glossaries/{glossaryId}/terms). |
| `glossaries.terms.update` | `crowdin.api.glossaries.terms.update` | `write` | Edit Term (PATCH /glossaries/{glossaryId}/terms/{termId}). |
| `glossaries.update` | `crowdin.api.glossaries.update` | `write` | Edit Glossary (PATCH /glossaries/{glossaryId}). |
| `languages.create` | `crowdin.api.languages.create` | `write` | Add Custom Language (POST /languages). |
| `languages.delete` | `crowdin.api.languages.delete` | `destructive` | Delete Custom Language. |
| `languages.get` | `crowdin.api.languages.get` | `read` | Get Language (GET /languages/{languageId}). |
| `languages.list` | `crowdin.api.languages.list` | `read` | List Supported Languages. |
| `languages.update` | `crowdin.api.languages.update` | `write` | Edit Custom Language. |
| `managers.create` | `crowdin.api.managers.create` | `write` | Add Manager (POST /managers). |
| `managers.delete` | `crowdin.api.managers.delete` | `destructive` | Delete Manager (DELETE /managers/{managerId}). |
| `managers.get` | `crowdin.api.managers.get` | `read` | Get Manager (GET /managers/{managerId}). |
| `managers.list` | `crowdin.api.managers.list` | `read` | List Managers (GET /managers). |
| `managers.update` | `crowdin.api.managers.update` | `write` | Edit Manager (PATCH /managers/{managerId}). |
| `mts.get` | `crowdin.api.mts.get` | `read` | Get MT (GET /mts/{mtId}). |
| `mts.list` | `crowdin.api.mts.list` | `read` | List MTs (GET /mts). |
| `mts.translations.create` | `crowdin.api.mts.translations.create` | `write` | Translate via MT (POST /mts/{mtId}/translations). |
| `notify.create` | `crowdin.api.notify.create` | `destructive` | Send Notification to Authenticated User. |
| `oauthClients.create` | `crowdin.api.oauthClients.create` | `write` | Add OAuth Client (POST /oauth-clients). |
| `oauthClients.get` | `crowdin.api.oauthClients.get` | `read` | Get OAuth Client (GET /oauth-clients/{clientId}). |
| `oauthClients.list` | `crowdin.api.oauthClients.list` | `read` | List OAuth Clients (GET /oauth-clients). |
| `projects.advisorsChecks.create` | `crowdin.api.projects.advisorsChecks.create` | `write` | Create Advisor Check. |
| `projects.advisorsChecks.get` | `crowdin.api.projects.advisorsChecks.get` | `read` | Get Advisor Check Status. |
| `projects.advisorsInsights.list` | `crowdin.api.projects.advisorsInsights.list` | `read` | List Advisor Insights. |
| `projects.advisorsInsights.update` | `crowdin.api.projects.advisorsInsights.update` | `write` | Edit Advisor Insight. |
| `projects.aiSettings.get` | `crowdin.api.projects.aiSettings.get` | `read` | Get Project AI Settings. |
| `projects.aiSettings.update` | `crowdin.api.projects.aiSettings.update` | `write` | Edit Project AI Settings. |
| `projects.applicationsModules.list` | `crowdin.api.projects.applicationsModules.list` | `read` | List Project Application Modules. |
| `projects.applicationsModules.update` | `crowdin.api.projects.applicationsModules.update` | `write` | Edit Project Application Module. |
| `projects.applicationsModulesAdvisorsInsights.replace` | `crowdin.api.projects.applicationsModulesAdvisorsInsights.replace` | `write` | Create or Update Application Advisor Insight. |
| `projects.approvals.create` | `crowdin.api.projects.approvals.create` | `write` | Add Approval (POST /projects/{projectId}/approvals). |
| `projects.approvals.delete` | `crowdin.api.projects.approvals.delete` | `destructive` | Remove Approval (DELETE /projects/{projectId}/approvals/{approvalId}). |
| `projects.approvals.deleteMany` | `crowdin.api.projects.approvals.deleteMany` | `destructive` | Remove String/Asset Approvals. |
| `projects.approvals.get` | `crowdin.api.projects.approvals.get` | `read` | Get Approval (GET /projects/{projectId}/approvals/{approvalId}). |
| `projects.approvals.list` | `crowdin.api.projects.approvals.list` | `read` | List Translation Approvals. |
| `projects.approvals.update` | `crowdin.api.projects.approvals.update` | `write` | Approval Batch Operations. |
| `projects.branches.create` | `crowdin.api.projects.branches.create` | `write` | Add Branch (POST /projects/{projectId}/branches). |
| `projects.branches.delete` | `crowdin.api.projects.branches.delete` | `destructive` | Delete Branch (DELETE /projects/{projectId}/branches/{branchId}). |
| `projects.branches.get` | `crowdin.api.projects.branches.get` | `read` | Get Branch (GET /projects/{projectId}/branches/{branchId}). |
| `projects.branches.list` | `crowdin.api.projects.branches.list` | `read` | List Branches (GET /projects/{projectId}/branches). |
| `projects.branches.update` | `crowdin.api.projects.branches.update` | `write` | Edit Branch (PATCH /projects/{projectId}/branches/{branchId}). |
| `projects.branchesClones.create` | `crowdin.api.projects.branchesClones.create` | `write` | Clone Branch (POST /projects/{projectId}/branches/{branchId}/clones). |
| `projects.branchesClones.get` | `crowdin.api.projects.branchesClones.get` | `read` | Check Branch Clone Status. |
| `projects.branchesClonesBranch.get` | `crowdin.api.projects.branchesClonesBranch.get` | `read` | Get Cloned Branch (GET /projects/{projectId}/branches/{branchId}/clones/{cloneId}/branch). |
| `projects.branchesJobs.get` | `crowdin.api.projects.branchesJobs.get` | `read` | Check Delete Branch Job Status. |
| `projects.branchesLanguagesProgress.get` | `crowdin.api.projects.branchesLanguagesProgress.get` | `read` | Get Branch Progress (GET /projects/{projectId}/branches/{branchId}/languages/progress). |
| `projects.branchesMerges.create` | `crowdin.api.projects.branchesMerges.create` | `write` | Merge Branch (POST /projects/{projectId}/branches/{branchId}/merges). |
| `projects.branchesMerges.get` | `crowdin.api.projects.branchesMerges.get` | `read` | Check Branch Merge Status. |
| `projects.branchesMergesSummary.get` | `crowdin.api.projects.branchesMergesSummary.get` | `read` | Get Branch Merge Summary. |
| `projects.bundles.create` | `crowdin.api.projects.bundles.create` | `write` | Add Bundle (POST /projects/{projectId}/bundles). |
| `projects.bundles.delete` | `crowdin.api.projects.bundles.delete` | `destructive` | Delete Bundle (DELETE /projects/{projectId}/bundles/{bundleId}). |
| `projects.bundles.get` | `crowdin.api.projects.bundles.get` | `read` | Get Bundle (GET /projects/{projectId}/bundles/{bundleId}). |
| `projects.bundles.list` | `crowdin.api.projects.bundles.list` | `read` | List Bundles (GET /projects/{projectId}/bundles). |
| `projects.bundles.update` | `crowdin.api.projects.bundles.update` | `write` | Edit Bundle (PATCH /projects/{projectId}/bundles/{bundleId}). |
| `projects.bundlesBranches.get` | `crowdin.api.projects.bundlesBranches.get` | `read` | Bundle List Branches. |
| `projects.bundlesExports.create` | `crowdin.api.projects.bundlesExports.create` | `write` | Export Bundle (POST /projects/{projectId}/bundles/{bundleId}/exports). |
| `projects.bundlesExports.get` | `crowdin.api.projects.bundlesExports.get` | `read` | Check Bundle Export Status. |
| `projects.bundlesExportsDownload.get` | `crowdin.api.projects.bundlesExportsDownload.get` | `read` | Download Bundle (GET /projects/{projectId}/bundles/{bundleId}/exports/{exportId}/download). |
| `projects.bundlesFiles.get` | `crowdin.api.projects.bundlesFiles.get` | `read` | Bundle List Files (GET /projects/{projectId}/bundles/{bundleId}/files). |
| `projects.comments.create` | `crowdin.api.projects.comments.create` | `write` | Add String/Asset Comment. |
| `projects.comments.delete` | `crowdin.api.projects.comments.delete` | `destructive` | Delete String/Asset Comment. |
| `projects.comments.get` | `crowdin.api.projects.comments.get` | `read` | Get String/Asset Comment. |
| `projects.comments.list` | `crowdin.api.projects.comments.list` | `read` | List String/Asset Comments. |
| `projects.comments.update` | `crowdin.api.projects.comments.update` | `write` | Edit String/Asset Comment. |
| `projects.comments.updateMany` | `crowdin.api.projects.comments.updateMany` | `write` | String/Asset Comment Batch Operations. |
| `projects.commentsAttachments.delete` | `crowdin.api.projects.commentsAttachments.delete` | `destructive` | Delete Attachment from String/Asset Comment. |
| `projects.create` | `crowdin.api.projects.create` | `write` | Add Project (POST /projects). |
| `projects.delete` | `crowdin.api.projects.delete` | `destructive` | Delete Project (DELETE /projects/{projectId}). |
| `projects.dictionaries.list` | `crowdin.api.projects.dictionaries.list` | `read` | List Dictionaries (GET /projects/{projectId}/dictionaries). |
| `projects.dictionaries.update` | `crowdin.api.projects.dictionaries.update` | `write` | Edit Dictionary (PATCH /projects/{projectId}/dictionaries/{languageId}). |
| `projects.directories.create` | `crowdin.api.projects.directories.create` | `write` | Add Directory (POST /projects/{projectId}/directories). |
| `projects.directories.delete` | `crowdin.api.projects.directories.delete` | `destructive` | Delete Directory (DELETE /projects/{projectId}/directories/{directoryId}). |
| `projects.directories.get` | `crowdin.api.projects.directories.get` | `read` | Get Directory (GET /projects/{projectId}/directories/{directoryId}). |
| `projects.directories.list` | `crowdin.api.projects.directories.list` | `read` | List Directories (GET /projects/{projectId}/directories). |
| `projects.directories.update` | `crowdin.api.projects.directories.update` | `write` | Edit Directory (PATCH /projects/{projectId}/directories/{directoryId}). |
| `projects.directoriesJobs.get` | `crowdin.api.projects.directoriesJobs.get` | `read` | Check Delete Directory Job Status. |
| `projects.directoriesLanguagesProgress.get` | `crowdin.api.projects.directoriesLanguagesProgress.get` | `read` | Get Directory Progress. |
| `projects.discussions.create` | `crowdin.api.projects.discussions.create` | `write` | Add Project Discussion. |
| `projects.discussions.delete` | `crowdin.api.projects.discussions.delete` | `destructive` | Delete Project Discussion. |
| `projects.discussions.get` | `crowdin.api.projects.discussions.get` | `read` | Get Project Discussion. |
| `projects.discussions.list` | `crowdin.api.projects.discussions.list` | `read` | List Project Discussions. |
| `projects.discussions.update` | `crowdin.api.projects.discussions.update` | `write` | Edit Project Discussion. |
| `projects.discussionsReplies.create` | `crowdin.api.projects.discussionsReplies.create` | `write` | Add Discussion Reply. |
| `projects.discussionsReplies.delete` | `crowdin.api.projects.discussionsReplies.delete` | `destructive` | Delete Discussion Reply. |
| `projects.discussionsReplies.get` | `crowdin.api.projects.discussionsReplies.get` | `read` | Get Discussion Reply. |
| `projects.discussionsReplies.list` | `crowdin.api.projects.discussionsReplies.list` | `read` | List Discussion Replies. |
| `projects.discussionsReplies.update` | `crowdin.api.projects.discussionsReplies.update` | `write` | Edit Discussion Reply. |
| `projects.distributions.create` | `crowdin.api.projects.distributions.create` | `write` | Add Distribution (POST /projects/{projectId}/distributions). |
| `projects.distributions.delete` | `crowdin.api.projects.distributions.delete` | `destructive` | Delete Distribution (DELETE /projects/{projectId}/distributions/{hash}). |
| `projects.distributions.get` | `crowdin.api.projects.distributions.get` | `read` | Get Distribution (GET /projects/{projectId}/distributions/{hash}). |
| `projects.distributions.list` | `crowdin.api.projects.distributions.list` | `read` | List Distributions (GET /projects/{projectId}/distributions). |
| `projects.distributions.update` | `crowdin.api.projects.distributions.update` | `write` | Edit Distribution (PATCH /projects/{projectId}/distributions/{hash}). |
| `projects.distributionsRelease.create` | `crowdin.api.projects.distributionsRelease.create` | `write` | Release Distribution. |
| `projects.distributionsRelease.get` | `crowdin.api.projects.distributionsRelease.get` | `read` | Get Distribution Release. |
| `projects.fileFormatSettings.create` | `crowdin.api.projects.fileFormatSettings.create` | `write` | Add Project File Format Settings. |
| `projects.fileFormatSettings.delete` | `crowdin.api.projects.fileFormatSettings.delete` | `destructive` | Delete Project File Format Settings. |
| `projects.fileFormatSettings.get` | `crowdin.api.projects.fileFormatSettings.get` | `read` | Get Project File Format Settings. |
| `projects.fileFormatSettings.list` | `crowdin.api.projects.fileFormatSettings.list` | `read` | List Project File Format Settings. |
| `projects.fileFormatSettings.update` | `crowdin.api.projects.fileFormatSettings.update` | `write` | Edit Project File Format Settings. |
| `projects.fileFormatSettingsCustomSegmentations.delete` | `crowdin.api.projects.fileFormatSettingsCustomSegmentations.delete` | `destructive` | Reset Project File Format Settings Custom Segmentation. |
| `projects.fileFormatSettingsCustomSegmentations.get` | `crowdin.api.projects.fileFormatSettingsCustomSegmentations.get` | `read` | Download Project File Format Settings Custom Segmentation. |
| `projects.files.create` | `crowdin.api.projects.files.create` | `write` | Add File (POST /projects/{projectId}/files). |
| `projects.files.delete` | `crowdin.api.projects.files.delete` | `destructive` | Delete File (DELETE /projects/{projectId}/files/{fileId}). |
| `projects.files.get` | `crowdin.api.projects.files.get` | `read` | Get File (GET /projects/{projectId}/files/{fileId}). |
| `projects.files.list` | `crowdin.api.projects.files.list` | `read` | List Files (GET /projects/{projectId}/files). |
| `projects.files.replace` | `crowdin.api.projects.files.replace` | `write` | Update or Restore File. |
| `projects.files.update` | `crowdin.api.projects.files.update` | `write` | Edit File (PATCH /projects/{projectId}/files/{fileId}). |
| `projects.filesDownload.get` | `crowdin.api.projects.filesDownload.get` | `read` | Download File (GET /projects/{projectId}/files/{fileId}/download). |
| `projects.filesJobs.get` | `crowdin.api.projects.filesJobs.get` | `read` | Check Delete File Job Status. |
| `projects.filesLanguagesProgress.get` | `crowdin.api.projects.filesLanguagesProgress.get` | `read` | Get File Progress (GET /projects/{projectId}/files/{fileId}/languages/progress). |
| `projects.filesPreview.get` | `crowdin.api.projects.filesPreview.get` | `read` | Download File Preview. |
| `projects.filesReferences.create` | `crowdin.api.projects.filesReferences.create` | `write` | Add Asset Reference (POST /projects/{projectId}/files/{fileId}/references). |
| `projects.filesReferences.delete` | `crowdin.api.projects.filesReferences.delete` | `destructive` | Delete Asset Reference. |
| `projects.filesReferences.get` | `crowdin.api.projects.filesReferences.get` | `read` | Get Asset Reference (GET /projects/{projectId}/files/{fileId}/references/{referenceId}). |
| `projects.filesReferences.list` | `crowdin.api.projects.filesReferences.list` | `read` | List Asset References. |
| `projects.filesRevisions.get` | `crowdin.api.projects.filesRevisions.get` | `read` | Get File Revision (GET /projects/{projectId}/files/{fileId}/revisions/{revisionId}). |
| `projects.filesRevisions.list` | `crowdin.api.projects.filesRevisions.list` | `read` | List File Revisions (GET /projects/{projectId}/files/{fileId}/revisions). |
| `projects.get` | `crowdin.api.projects.get` | `read` | Get Project (GET /projects/{projectId}). |
| `projects.glossariesConcordance.create` | `crowdin.api.projects.glossariesConcordance.create` | `write` | Concordance search in project Glossaries. |
| `projects.joinRequests.get` | `crowdin.api.projects.joinRequests.get` | `read` | Get Project Join Request. |
| `projects.joinRequests.list` | `crowdin.api.projects.joinRequests.list` | `read` | List Project Join Requests. |
| `projects.joinRequests.update` | `crowdin.api.projects.joinRequests.update` | `write` | Edit Project Join Request. |
| `projects.labels.create` | `crowdin.api.projects.labels.create` | `write` | Add Label (POST /projects/{projectId}/labels). |
| `projects.labels.delete` | `crowdin.api.projects.labels.delete` | `destructive` | Delete Label (DELETE /projects/{projectId}/labels/{labelId}). |
| `projects.labels.get` | `crowdin.api.projects.labels.get` | `read` | Get Label (GET /projects/{projectId}/labels/{labelId}). |
| `projects.labels.list` | `crowdin.api.projects.labels.list` | `read` | List Labels (GET /projects/{projectId}/labels). |
| `projects.labels.update` | `crowdin.api.projects.labels.update` | `write` | Edit Label (PATCH /projects/{projectId}/labels/{labelId}). |
| `projects.labelsScreenshots.create` | `crowdin.api.projects.labelsScreenshots.create` | `write` | Assign Label to Screenshots. |
| `projects.labelsScreenshots.delete` | `crowdin.api.projects.labelsScreenshots.delete` | `destructive` | Unassign Label from Screenshots. |
| `projects.labelsStrings.create` | `crowdin.api.projects.labelsStrings.create` | `write` | Assign Label to Strings. |
| `projects.labelsStrings.delete` | `crowdin.api.projects.labelsStrings.delete` | `destructive` | Unassign Label from Strings. |
| `projects.languagesProgress.get` | `crowdin.api.projects.languagesProgress.get` | `read` | Get Language Progress. |
| `projects.languagesProgress.list` | `crowdin.api.projects.languagesProgress.list` | `read` | Get Project Progress. |
| `projects.languagesTranslations.list` | `crowdin.api.projects.languagesTranslations.list` | `read` | List Language Translations. |
| `projects.list` | `crowdin.api.projects.list` | `read` | List Projects (GET /projects). |
| `projects.logo.delete` | `crowdin.api.projects.logo.delete` | `destructive` | Delete Project Logo (DELETE /projects/{projectId}/logo). |
| `projects.logo.replace` | `crowdin.api.projects.logo.replace` | `write` | Upload Project Logo (PUT /projects/{projectId}/logo). |
| `projects.members.create` | `crowdin.api.projects.members.create` | `write` | Add Project Member (POST /projects/{projectId}/members). |
| `projects.members.delete` | `crowdin.api.projects.members.delete` | `destructive` | Delete Member From Project. |
| `projects.members.get` | `crowdin.api.projects.members.get` | `read` | Get Member Info (GET /projects/{projectId}/members/{memberId}). |
| `projects.members.list` | `crowdin.api.projects.members.list` | `read` | List Project Members. |
| `projects.members.replace` | `crowdin.api.projects.members.replace` | `write` | Replace Project Member Permissions. |
| `projects.notify.create` | `crowdin.api.projects.notify.create` | `destructive` | Send Notification To Project Members. |
| `projects.preTranslations.create` | `crowdin.api.projects.preTranslations.create` | `destructive` | Apply Auto-Translation. |
| `projects.preTranslations.get` | `crowdin.api.projects.preTranslations.get` | `read` | Auto-Translation Status. |
| `projects.preTranslations.list` | `crowdin.api.projects.preTranslations.list` | `read` | List Auto-Translations. |
| `projects.preTranslations.update` | `crowdin.api.projects.preTranslations.update` | `write` | Edit Auto-Translation. |
| `projects.preTranslations.updateMany` | `crowdin.api.projects.preTranslations.updateMany` | `write` | Auto-Translation Batch Operations. |
| `projects.preTranslationsReport.get` | `crowdin.api.projects.preTranslationsReport.get` | `read` | Auto-Translation Report. |
| `projects.qaChecks.list` | `crowdin.api.projects.qaChecks.list` | `read` | List QA Check Issues. |
| `projects.qaChecksRevalidate.create` | `crowdin.api.projects.qaChecksRevalidate.create` | `write` | Revalidate QA Checks. |
| `projects.qaChecksRevalidate.delete` | `crowdin.api.projects.qaChecksRevalidate.delete` | `destructive` | Cancel QA Checks Revalidation. |
| `projects.qaChecksRevalidate.get` | `crowdin.api.projects.qaChecksRevalidate.get` | `read` | QA Checks Revalidation Status. |
| `projects.reports.create` | `crowdin.api.projects.reports.create` | `write` | Generate Report (POST /projects/{projectId}/reports). |
| `projects.reports.get` | `crowdin.api.projects.reports.get` | `read` | Check Report Generation Status. |
| `projects.reportsDownload.get` | `crowdin.api.projects.reportsDownload.get` | `read` | Download Report (GET /projects/{projectId}/reports/{reportId}/download). |
| `projects.reportsSettingsTemplates.create` | `crowdin.api.projects.reportsSettingsTemplates.create` | `write` | Add Report Settings Template. |
| `projects.reportsSettingsTemplates.delete` | `crowdin.api.projects.reportsSettingsTemplates.delete` | `destructive` | Delete Report Settings Template. |
| `projects.reportsSettingsTemplates.get` | `crowdin.api.projects.reportsSettingsTemplates.get` | `read` | Get Report Settings Template. |
| `projects.reportsSettingsTemplates.list` | `crowdin.api.projects.reportsSettingsTemplates.list` | `read` | List Report Settings Templates. |
| `projects.reportsSettingsTemplates.update` | `crowdin.api.projects.reportsSettingsTemplates.update` | `write` | Edit Report Settings Template. |
| `projects.screenshots.create` | `crowdin.api.projects.screenshots.create` | `write` | Add Screenshot (POST /projects/{projectId}/screenshots). |
| `projects.screenshots.delete` | `crowdin.api.projects.screenshots.delete` | `destructive` | Delete Screenshot (DELETE /projects/{projectId}/screenshots/{screenshotId}). |
| `projects.screenshots.get` | `crowdin.api.projects.screenshots.get` | `read` | Get Screenshot (GET /projects/{projectId}/screenshots/{screenshotId}). |
| `projects.screenshots.list` | `crowdin.api.projects.screenshots.list` | `read` | List Screenshots (GET /projects/{projectId}/screenshots). |
| `projects.screenshots.replace` | `crowdin.api.projects.screenshots.replace` | `write` | Update Screenshot (PUT /projects/{projectId}/screenshots/{screenshotId}). |
| `projects.screenshots.update` | `crowdin.api.projects.screenshots.update` | `write` | Edit Screenshot (PATCH /projects/{projectId}/screenshots/{screenshotId}). |
| `projects.screenshotsTags.create` | `crowdin.api.projects.screenshotsTags.create` | `write` | Add Tag (POST /projects/{projectId}/screenshots/{screenshotId}/tags). |
| `projects.screenshotsTags.delete` | `crowdin.api.projects.screenshotsTags.delete` | `destructive` | Delete Tag (DELETE /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}). |
| `projects.screenshotsTags.deleteMany` | `crowdin.api.projects.screenshotsTags.deleteMany` | `destructive` | Clear Tags (DELETE /projects/{projectId}/screenshots/{screenshotId}/tags). |
| `projects.screenshotsTags.get` | `crowdin.api.projects.screenshotsTags.get` | `read` | Get Tag (GET /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}). |
| `projects.screenshotsTags.list` | `crowdin.api.projects.screenshotsTags.list` | `read` | List Tags (GET /projects/{projectId}/screenshots/{screenshotId}/tags). |
| `projects.screenshotsTags.replace` | `crowdin.api.projects.screenshotsTags.replace` | `write` | Replace Tags (Auto Tag). |
| `projects.screenshotsTags.update` | `crowdin.api.projects.screenshotsTags.update` | `write` | Edit Tag (PATCH /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}). |
| `projects.strings.create` | `crowdin.api.projects.strings.create` | `write` | Add String (POST /projects/{projectId}/strings). |
| `projects.strings.delete` | `crowdin.api.projects.strings.delete` | `destructive` | Delete String (DELETE /projects/{projectId}/strings/{stringId}). |
| `projects.strings.get` | `crowdin.api.projects.strings.get` | `read` | Get String (GET /projects/{projectId}/strings/{stringId}). |
| `projects.strings.list` | `crowdin.api.projects.strings.list` | `read` | List Strings (GET /projects/{projectId}/strings). |
| `projects.strings.update` | `crowdin.api.projects.strings.update` | `write` | Edit String (PATCH /projects/{projectId}/strings/{stringId}). |
| `projects.strings.updateMany` | `crowdin.api.projects.strings.updateMany` | `write` | String Batch Operations. |
| `projects.stringsExporterSettings.create` | `crowdin.api.projects.stringsExporterSettings.create` | `write` | Add Project Strings Exporter Settings. |
| `projects.stringsExporterSettings.delete` | `crowdin.api.projects.stringsExporterSettings.delete` | `destructive` | Delete Project Strings Exporter Settings. |
| `projects.stringsExporterSettings.get` | `crowdin.api.projects.stringsExporterSettings.get` | `read` | Get Project Strings Exporter Settings. |
| `projects.stringsExporterSettings.list` | `crowdin.api.projects.stringsExporterSettings.list` | `read` | List Project Strings Exporter Settings. |
| `projects.stringsExporterSettings.update` | `crowdin.api.projects.stringsExporterSettings.update` | `write` | Edit Project Strings Exporter Settings. |
| `projects.stringsReplacements.create` | `crowdin.api.projects.stringsReplacements.create` | `write` | Replace Text in Source Strings. |
| `projects.stringsReplacements.get` | `crowdin.api.projects.stringsReplacements.get` | `read` | Get String Replacement Status. |
| `projects.stringsReplacementsMatches.list` | `crowdin.api.projects.stringsReplacementsMatches.list` | `read` | List String Replacement Matches. |
| `projects.stringsReplacementsSummary.get` | `crowdin.api.projects.stringsReplacementsSummary.get` | `read` | Get String Replacement Summary. |
| `projects.stringsUploads.create` | `crowdin.api.projects.stringsUploads.create` | `write` | Upload Strings (POST /projects/{projectId}/strings/uploads). |
| `projects.stringsUploads.get` | `crowdin.api.projects.stringsUploads.get` | `read` | Upload Strings Status. |
| `projects.systemPlaceholders.list` | `crowdin.api.projects.systemPlaceholders.list` | `read` | List Project System Placeholders. |
| `projects.systemPlaceholders.update` | `crowdin.api.projects.systemPlaceholders.update` | `write` | Project System Placeholder Batch Operations. |
| `projects.tasks.create` | `crowdin.api.projects.tasks.create` | `write` | Add Project Task (POST /projects/{projectId}/tasks). |
| `projects.tasks.delete` | `crowdin.api.projects.tasks.delete` | `destructive` | Delete Project Task (DELETE /projects/{projectId}/tasks/{taskId}). |
| `projects.tasks.get` | `crowdin.api.projects.tasks.get` | `read` | Get Project Task (GET /projects/{projectId}/tasks/{taskId}). |
| `projects.tasks.list` | `crowdin.api.projects.tasks.list` | `read` | List Project Tasks (GET /projects/{projectId}/tasks). |
| `projects.tasks.update` | `crowdin.api.projects.tasks.update` | `write` | Edit Project Task (PATCH /projects/{projectId}/tasks/{taskId}). |
| `projects.tasksComments.create` | `crowdin.api.projects.tasksComments.create` | `write` | Add Project Task Comment. |
| `projects.tasksComments.delete` | `crowdin.api.projects.tasksComments.delete` | `destructive` | Delete Project Task Comment. |
| `projects.tasksComments.get` | `crowdin.api.projects.tasksComments.get` | `read` | Get Project Task Comment. |
| `projects.tasksComments.list` | `crowdin.api.projects.tasksComments.list` | `read` | List Project Task Comments. |
| `projects.tasksComments.update` | `crowdin.api.projects.tasksComments.update` | `write` | Edit Project Task Comment. |
| `projects.tasksExports.create` | `crowdin.api.projects.tasksExports.create` | `write` | Export Project Task Strings. |
| `projects.tasksSettingsTemplates.create` | `crowdin.api.projects.tasksSettingsTemplates.create` | `write` | Add Project Task Settings Template. |
| `projects.tasksSettingsTemplates.delete` | `crowdin.api.projects.tasksSettingsTemplates.delete` | `destructive` | Delete Project Task Settings Template. |
| `projects.tasksSettingsTemplates.get` | `crowdin.api.projects.tasksSettingsTemplates.get` | `read` | Get Project Task Settings Template. |
| `projects.tasksSettingsTemplates.list` | `crowdin.api.projects.tasksSettingsTemplates.list` | `read` | List Project Task Settings Templates. |
| `projects.tasksSettingsTemplates.update` | `crowdin.api.projects.tasksSettingsTemplates.update` | `write` | Edit Project Task Settings Template. |
| `projects.tmsConcordance.create` | `crowdin.api.projects.tmsConcordance.create` | `write` | Concordance search in project TMs. |
| `projects.translations.create` | `crowdin.api.projects.translations.create` | `write` | Add Translation (POST /projects/{projectId}/translations). |
| `projects.translations.delete` | `crowdin.api.projects.translations.delete` | `destructive` | Delete Translation (DELETE /projects/{projectId}/translations/{translationId}). |
| `projects.translations.deleteMany` | `crowdin.api.projects.translations.deleteMany` | `destructive` | Delete String/Asset Translations. |
| `projects.translations.get` | `crowdin.api.projects.translations.get` | `read` | Get Translation (GET /projects/{projectId}/translations/{translationId}). |
| `projects.translations.list` | `crowdin.api.projects.translations.list` | `read` | List String/Asset Translations. |
| `projects.translations.replace` | `crowdin.api.projects.translations.replace` | `write` | Restore Translation (PUT /projects/{projectId}/translations/{translationId}). |
| `projects.translations.update` | `crowdin.api.projects.translations.update` | `write` | Translation Batch Operations. |
| `projects.translations.validateQaChecks` | `crowdin.api.projects.translations.validateQaChecks` | `write` | Validate text by QA Checks. |
| `projects.translationsAlignment.create` | `crowdin.api.projects.translationsAlignment.create` | `write` | Translation Alignment. |
| `projects.translationsBuilds.create` | `crowdin.api.projects.translationsBuilds.create` | `write` | Build Project Translation. |
| `projects.translationsBuilds.delete` | `crowdin.api.projects.translationsBuilds.delete` | `destructive` | Cancel Build (DELETE /projects/{projectId}/translations/builds/{buildId}). |
| `projects.translationsBuilds.get` | `crowdin.api.projects.translationsBuilds.get` | `read` | Check Project Build Status. |
| `projects.translationsBuilds.list` | `crowdin.api.projects.translationsBuilds.list` | `read` | List Project Builds (GET /projects/{projectId}/translations/builds). |
| `projects.translationsBuildsDirectories.create` | `crowdin.api.projects.translationsBuildsDirectories.create` | `write` | Build Project Directory Translation. |
| `projects.translationsBuildsDownload.get` | `crowdin.api.projects.translationsBuildsDownload.get` | `read` | Download Project Translations. |
| `projects.translationsBuildsFiles.create` | `crowdin.api.projects.translationsBuildsFiles.create` | `write` | Build Project File Translation. |
| `projects.translationsExports.create` | `crowdin.api.projects.translationsExports.create` | `write` | Export Project Translation. |
| `projects.translationsImports.create` | `crowdin.api.projects.translationsImports.create` | `write` | Import Translations (POST /projects/{projectId}/translations/imports). |
| `projects.translationsImports.get` | `crowdin.api.projects.translationsImports.get` | `read` | Import Translations Status. |
| `projects.translationsImportsReport.get` | `crowdin.api.projects.translationsImportsReport.get` | `read` | Import Translations Report. |
| `projects.translationsReplacements.create` | `crowdin.api.projects.translationsReplacements.create` | `write` | Replace Text in Translations. |
| `projects.translationsReplacements.get` | `crowdin.api.projects.translationsReplacements.get` | `read` | Get Translation Replacement Status. |
| `projects.translationsReplacementsMatches.list` | `crowdin.api.projects.translationsReplacementsMatches.list` | `read` | List Translation Replacement Matches. |
| `projects.translationsReplacementsReverts.create` | `crowdin.api.projects.translationsReplacementsReverts.create` | `write` | Revert Translation Replacement. |
| `projects.translationsReplacementsReverts.get` | `crowdin.api.projects.translationsReplacementsReverts.get` | `read` | Get Translation Replacement Revert Status. |
| `projects.translationsReplacementsReverts.list` | `crowdin.api.projects.translationsReplacementsReverts.list` | `read` | List Translation Replacement Reverts. |
| `projects.translationsReplacementsRevertsSummary.get` | `crowdin.api.projects.translationsReplacementsRevertsSummary.get` | `read` | Get Translation Replacement Revert Summary. |
| `projects.translationsReplacementsSummary.get` | `crowdin.api.projects.translationsReplacementsSummary.get` | `read` | Get Translation Replacement Summary. |
| `projects.update` | `crowdin.api.projects.update` | `write` | Edit Project (PATCH /projects/{projectId}). |
| `projects.votes.create` | `crowdin.api.projects.votes.create` | `write` | Add Vote (POST /projects/{projectId}/votes). |
| `projects.votes.delete` | `crowdin.api.projects.votes.delete` | `destructive` | Cancel Vote (DELETE /projects/{projectId}/votes/{voteId}). |
| `projects.votes.get` | `crowdin.api.projects.votes.get` | `read` | Get Vote (GET /projects/{projectId}/votes/{voteId}). |
| `projects.votes.list` | `crowdin.api.projects.votes.list` | `read` | List Translation Votes. |
| `projects.webhooks.create` | `crowdin.api.projects.webhooks.create` | `write` | Add Webhook (POST /projects/{projectId}/webhooks). |
| `projects.webhooks.delete` | `crowdin.api.projects.webhooks.delete` | `destructive` | Delete Webhook (DELETE /projects/{projectId}/webhooks/{webhookId}). |
| `projects.webhooks.get` | `crowdin.api.projects.webhooks.get` | `read` | Get Webhook (GET /projects/{projectId}/webhooks/{webhookId}). |
| `projects.webhooks.list` | `crowdin.api.projects.webhooks.list` | `read` | List Webhooks (GET /projects/{projectId}/webhooks). |
| `projects.webhooks.update` | `crowdin.api.projects.webhooks.update` | `write` | Edit Webhook (PATCH /projects/{projectId}/webhooks/{webhookId}). |
| `projects.webhooksDeliveries.get` | `crowdin.api.projects.webhooksDeliveries.get` | `read` | Get Webhook Delivery. |
| `projects.webhooksDeliveries.list` | `crowdin.api.projects.webhooksDeliveries.list` | `read` | List Webhook Deliveries. |
| `projects.webhooksDeliveries.listAll` | `crowdin.api.projects.webhooksDeliveries.listAll` | `read` | List All Webhook Deliveries. |
| `projects.webhooksDeliveries.resend` | `crowdin.api.projects.webhooksDeliveries.resend` | `destructive` | Resend Webhook Delivery. |
| `projects.webhooksTests.create` | `crowdin.api.projects.webhooksTests.create` | `write` | Test Webhook (POST /projects/{projectId}/webhooks/{webhookId}/tests). |
| `storages.create` | `crowdin.api.storages.create` | `write` | Add Storage (POST /storages). |
| `storages.delete` | `crowdin.api.storages.delete` | `destructive` | Delete Storage (DELETE /storages/{storageId}). |
| `storages.get` | `crowdin.api.storages.get` | `read` | Get Storage (GET /storages/{storageId}). |
| `storages.list` | `crowdin.api.storages.list` | `read` | List Storages (GET /storages). |
| `strings.list` | `crowdin.api.strings.list` | `read` | Search Strings (GET /strings). |
| `styleGuides.create` | `crowdin.api.styleGuides.create` | `write` | Create Style Guide (POST /style-guides). |
| `styleGuides.delete` | `crowdin.api.styleGuides.delete` | `destructive` | Delete Style Guide (DELETE /style-guides/{styleGuideId}). |
| `styleGuides.get` | `crowdin.api.styleGuides.get` | `read` | Get Style Guide (GET /style-guides/{styleGuideId}). |
| `styleGuides.list` | `crowdin.api.styleGuides.list` | `read` | List Style Guides (GET /style-guides). |
| `styleGuides.update` | `crowdin.api.styleGuides.update` | `write` | Edit Style Guide (PATCH /style-guides/{styleGuideId}). |
| `tms.concordance.create` | `crowdin.api.tms.concordance.create` | `write` | Concordance search in TMs. |
| `tms.create` | `crowdin.api.tms.create` | `write` | Create a translation memory. |
| `tms.delete` | `crowdin.api.tms.delete` | `destructive` | Delete TM (DELETE /tms/{tmId}). |
| `tms.exports.create` | `crowdin.api.tms.exports.create` | `write` | Export TM (POST /tms/{tmId}/exports). |
| `tms.exports.get` | `crowdin.api.tms.exports.get` | `read` | Check TM Export Status. |
| `tms.exportsDownload.get` | `crowdin.api.tms.exportsDownload.get` | `read` | Download TM (GET /tms/{tmId}/exports/{exportId}/download). |
| `tms.get` | `crowdin.api.tms.get` | `read` | Get TM (GET /tms/{tmId}). |
| `tms.imports.create` | `crowdin.api.tms.imports.create` | `write` | Import TM (POST /tms/{tmId}/imports). |
| `tms.imports.get` | `crowdin.api.tms.imports.get` | `read` | Check TM Import Status. |
| `tms.list` | `crowdin.api.tms.list` | `read` | List TMs (GET /tms). |
| `tms.segments.create` | `crowdin.api.tms.segments.create` | `write` | Create TM Segment (POST /tms/{tmId}/segments). |
| `tms.segments.delete` | `crowdin.api.tms.segments.delete` | `destructive` | Delete TM Segment (DELETE /tms/{tmId}/segments/{segmentId}). |
| `tms.segments.deleteMany` | `crowdin.api.tms.segments.deleteMany` | `destructive` | Clear TM (DELETE /tms/{tmId}/segments). |
| `tms.segments.get` | `crowdin.api.tms.segments.get` | `read` | Get TM Segment (GET /tms/{tmId}/segments/{segmentId}). |
| `tms.segments.list` | `crowdin.api.tms.segments.list` | `read` | List TM Segments (GET /tms/{tmId}/segments). |
| `tms.segments.update` | `crowdin.api.tms.segments.update` | `write` | Edit TM Segment (PATCH /tms/{tmId}/segments/{segmentId}). |
| `tms.segments.updateMany` | `crowdin.api.tms.segments.updateMany` | `write` | TM Segment Batch Operations. |
| `tms.update` | `crowdin.api.tms.update` | `write` | Edit TM (PATCH /tms/{tmId}). |
| `translations.list` | `crowdin.api.translations.list` | `read` | Search Translations (GET /translations). |
| `user.list` | `crowdin.api.user.list` | `read` | Get Authenticated User. |
| `user.tasks.list` | `crowdin.api.user.tasks.list` | `read` | List User Tasks (GET /user/tasks). |
| `user.tasks.update` | `crowdin.api.user.tasks.update` | `write` | Edit Task Archived Status. |
| `user.update` | `crowdin.api.user.update` | `write` | Edit Authenticated User. |
| `users.aiFileTranslations.create` | `crowdin.api.users.aiFileTranslations.create` | `write` | AI File Translations. |
| `users.aiFileTranslations.delete` | `crowdin.api.users.aiFileTranslations.delete` | `destructive` | Cancel File Translations. |
| `users.aiFileTranslations.get` | `crowdin.api.users.aiFileTranslations.get` | `read` | Get File Translations Status. |
| `users.aiFileTranslationsDownload.get` | `crowdin.api.users.aiFileTranslationsDownload.get` | `read` | Download Translated File. |
| `users.aiFileTranslationsTranslations.get` | `crowdin.api.users.aiFileTranslationsTranslations.get` | `read` | Download Translated File Strings. |
| `users.aiPrompts.create` | `crowdin.api.users.aiPrompts.create` | `write` | Add AI Prompt (POST /users/{userId}/ai/prompts). |
| `users.aiPrompts.delete` | `crowdin.api.users.aiPrompts.delete` | `destructive` | Delete AI Prompt (DELETE /users/{userId}/ai/prompts/{aiPromptId}). |
| `users.aiPrompts.get` | `crowdin.api.users.aiPrompts.get` | `read` | Get AI Prompt (GET /users/{userId}/ai/prompts/{aiPromptId}). |
| `users.aiPrompts.list` | `crowdin.api.users.aiPrompts.list` | `read` | List AI Prompts (GET /users/{userId}/ai/prompts). |
| `users.aiPrompts.update` | `crowdin.api.users.aiPrompts.update` | `write` | Edit AI Prompt (PATCH /users/{userId}/ai/prompts/{aiPromptId}). |
| `users.aiPromptsClones.create` | `crowdin.api.users.aiPromptsClones.create` | `write` | Clone AI Prompt (POST /users/{userId}/ai/prompts/{aiPromptId}/clones). |
| `users.aiPromptsCompletions.create` | `crowdin.api.users.aiPromptsCompletions.create` | `destructive` | Generate AI Prompt Completion. |
| `users.aiPromptsCompletions.delete` | `crowdin.api.users.aiPromptsCompletions.delete` | `destructive` | Cancel AI Prompt Completion. |
| `users.aiPromptsCompletions.get` | `crowdin.api.users.aiPromptsCompletions.get` | `read` | Get AI Prompt Completion Status. |
| `users.aiPromptsCompletionsDownload.get` | `crowdin.api.users.aiPromptsCompletionsDownload.get` | `read` | Download AI Prompt Completion. |
| `users.aiPromptsFineTuningDatasets.create` | `crowdin.api.users.aiPromptsFineTuningDatasets.create` | `destructive` | Generate AI Prompt Fine-Tuning Dataset. |
| `users.aiPromptsFineTuningDatasets.get` | `crowdin.api.users.aiPromptsFineTuningDatasets.get` | `read` | Get AI Prompt Fine-Tuning Dataset Generation Status. |
| `users.aiPromptsFineTuningDatasetsDownload.get` | `crowdin.api.users.aiPromptsFineTuningDatasetsDownload.get` | `read` | Download AI Prompt Fine-Tuning Dataset. |
| `users.aiPromptsFineTuningJobs.create` | `crowdin.api.users.aiPromptsFineTuningJobs.create` | `destructive` | Create AI Prompt Fine-Tuning Job. |
| `users.aiPromptsFineTuningJobs.get` | `crowdin.api.users.aiPromptsFineTuningJobs.get` | `read` | Get AI Prompt Fine-Tuning Job Status. |
| `users.aiPromptsFineTuningJobs.list` | `crowdin.api.users.aiPromptsFineTuningJobs.list` | `read` | List AI Prompt Fine-Tuning Jobs. |
| `users.aiPromptsFineTuningJobsEvents.list` | `crowdin.api.users.aiPromptsFineTuningJobsEvents.list` | `read` | List AI Prompt Fine-Tuning Events. |
| `users.aiProviders.create` | `crowdin.api.users.aiProviders.create` | `destructive` | Add AI Provider (POST /users/{userId}/ai/providers). |
| `users.aiProviders.delete` | `crowdin.api.users.aiProviders.delete` | `destructive` | Delete AI Provider (DELETE /users/{userId}/ai/providers/{aiProviderId}). |
| `users.aiProviders.get` | `crowdin.api.users.aiProviders.get` | `read` | Get AI Provider (GET /users/{userId}/ai/providers/{aiProviderId}). |
| `users.aiProviders.list` | `crowdin.api.users.aiProviders.list` | `read` | List AI Providers (GET /users/{userId}/ai/providers). |
| `users.aiProviders.update` | `crowdin.api.users.aiProviders.update` | `write` | Edit AI Provider (PATCH /users/{userId}/ai/providers/{aiProviderId}). |
| `users.aiProvidersGateway.create` | `crowdin.api.users.aiProvidersGateway.create` | `write` | AI Gateway POST (POST /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}). |
| `users.aiProvidersGateway.delete` | `crowdin.api.users.aiProvidersGateway.delete` | `destructive` | AI Gateway DELETE (DELETE /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}). |
| `users.aiProvidersGateway.get` | `crowdin.api.users.aiProvidersGateway.get` | `read` | AI Gateway GET (GET /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}). |
| `users.aiProvidersGateway.replace` | `crowdin.api.users.aiProvidersGateway.replace` | `write` | AI Gateway PUT (PUT /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}). |
| `users.aiProvidersGateway.update` | `crowdin.api.users.aiProvidersGateway.update` | `write` | AI Gateway PATCH (PATCH /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}). |
| `users.aiProvidersModels.list` | `crowdin.api.users.aiProvidersModels.list` | `read` | List AI Provider Models. |
| `users.aiProvidersModels.listByProvider` | `crowdin.api.users.aiProvidersModels.listByProvider` | `read` | List AI Provider Models. |
| `users.aiProvidersSupportedModels.list` | `crowdin.api.users.aiProvidersSupportedModels.list` | `read` | List Supported AI Provider Models. |
| `users.aiReports.create` | `crowdin.api.users.aiReports.create` | `write` | Generate AI Report (POST /users/{userId}/ai/reports). |
| `users.aiReports.get` | `crowdin.api.users.aiReports.get` | `read` | Check AI Report Generation Status. |
| `users.aiReportsDownload.get` | `crowdin.api.users.aiReportsDownload.get` | `read` | Download AI Report (GET /users/{userId}/ai/reports/{aiReportId}/download). |
| `users.aiRequestLogs.list` | `crowdin.api.users.aiRequestLogs.list` | `read` | List AI Request Logs. |
| `users.aiRequestLogsExports.create` | `crowdin.api.users.aiRequestLogsExports.create` | `write` | Export AI Request Logs. |
| `users.aiRequestLogsExports.get` | `crowdin.api.users.aiRequestLogsExports.get` | `read` | Check AI Request Logs Export Status. |
| `users.aiRequestLogsExportsDownload.get` | `crowdin.api.users.aiRequestLogsExportsDownload.get` | `read` | Download AI Request Logs Export. |
| `users.aiSettings.get` | `crowdin.api.users.aiSettings.get` | `read` | Get AI Settings (GET /users/{userId}/ai/settings). |
| `users.aiSettings.update` | `crowdin.api.users.aiSettings.update` | `write` | Edit AI Settings (PATCH /users/{userId}/ai/settings). |
| `users.aiSettingsSnippets.create` | `crowdin.api.users.aiSettingsSnippets.create` | `write` | Add AI Snippet (POST /users/{userId}/ai/settings/snippets). |
| `users.aiSettingsSnippets.delete` | `crowdin.api.users.aiSettingsSnippets.delete` | `destructive` | Delete AI Snippet (DELETE /users/{userId}/ai/settings/snippets/{aiSnippetId}). |
| `users.aiSettingsSnippets.get` | `crowdin.api.users.aiSettingsSnippets.get` | `read` | Get AI Snippet (GET /users/{userId}/ai/settings/snippets/{aiSnippetId}). |
| `users.aiSettingsSnippets.list` | `crowdin.api.users.aiSettingsSnippets.list` | `read` | List AI Snippets (GET /users/{userId}/ai/settings/snippets). |
| `users.aiSettingsSnippets.update` | `crowdin.api.users.aiSettingsSnippets.update` | `write` | Edit AI Snippet (PATCH /users/{userId}/ai/settings/snippets/{aiSnippetId}). |
| `users.aiTranslate.create` | `crowdin.api.users.aiTranslate.create` | `write` | AI Translate Strings. |
| `users.aiUsageMembers.get` | `crowdin.api.users.aiUsageMembers.get` | `read` | Get AI Usage Member (GET /users/{userId}/ai/usage/members/{memberId}). |
| `users.aiUsageMembers.list` | `crowdin.api.users.aiUsageMembers.list` | `read` | List AI Usage Members. |
| `users.reportsArchives.delete` | `crowdin.api.users.reportsArchives.delete` | `destructive` | Delete Report Archive. |
| `users.reportsArchives.get` | `crowdin.api.users.reportsArchives.get` | `read` | Get Report Archive (GET /users/{userId}/reports/archives/{archiveId}). |
| `users.reportsArchives.list` | `crowdin.api.users.reportsArchives.list` | `read` | List Report Archives. |
| `users.reportsArchivesExports.create` | `crowdin.api.users.reportsArchivesExports.create` | `write` | Export Report Archive. |
| `users.reportsArchivesExports.get` | `crowdin.api.users.reportsArchivesExports.get` | `read` | Check Report Archive Export Status. |
| `users.reportsArchivesExportsDownload.get` | `crowdin.api.users.reportsArchivesExportsDownload.get` | `read` | Download Report Archive. |
| `users.reportsSettingsTemplates.create` | `crowdin.api.users.reportsSettingsTemplates.create` | `write` | Add User Report Settings Template. |
| `users.reportsSettingsTemplates.delete` | `crowdin.api.users.reportsSettingsTemplates.delete` | `destructive` | Delete User Report Settings Template. |
| `users.reportsSettingsTemplates.get` | `crowdin.api.users.reportsSettingsTemplates.get` | `read` | Get User Report Settings Template. |
| `users.reportsSettingsTemplates.list` | `crowdin.api.users.reportsSettingsTemplates.list` | `read` | List User Report Settings Templates. |
| `users.reportsSettingsTemplates.update` | `crowdin.api.users.reportsSettingsTemplates.update` | `write` | Edit User Report Settings Template. |
| `users.securityLogs.get` | `crowdin.api.users.securityLogs.get` | `read` | Get User Security Log. |
| `users.securityLogs.list` | `crowdin.api.users.securityLogs.list` | `read` | List User Security Logs. |
| `users.tasks.list` | `crowdin.api.users.tasks.list` | `read` | List Tasks (GET /users/{userId}/tasks). |
| `webhooks.create` | `crowdin.api.webhooks.create` | `write` | Add Webhook (POST /webhooks). |
| `webhooks.delete` | `crowdin.api.webhooks.delete` | `destructive` | Delete Webhook (DELETE /webhooks/{organizationWebhookId}). |
| `webhooks.deliveries.get` | `crowdin.api.webhooks.deliveries.get` | `read` | Get Organization Webhook Delivery. |
| `webhooks.deliveries.list` | `crowdin.api.webhooks.deliveries.list` | `read` | List Organization Webhook Deliveries. |
| `webhooks.deliveries.listAll` | `crowdin.api.webhooks.deliveries.listAll` | `read` | List All Organization Webhook Deliveries. |
| `webhooks.deliveries.resend` | `crowdin.api.webhooks.deliveries.resend` | `destructive` | Resend Organization Webhook Delivery. |
| `webhooks.get` | `crowdin.api.webhooks.get` | `read` | Get Webhook (GET /webhooks/{organizationWebhookId}). |
| `webhooks.list` | `crowdin.api.webhooks.list` | `read` | List Webhooks (GET /webhooks). |
| `webhooks.tests.create` | `crowdin.api.webhooks.tests.create` | `write` | Test Organization Webhook. |
| `webhooks.update` | `crowdin.api.webhooks.update` | `write` | Edit Webhook (PATCH /webhooks/{organizationWebhookId}). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/crowdin

## License

Apache-2.0
