# @corsair-dev/hackerone

Manage HackerOne reports, triage, bounties, programs, assets, structured scope and attachments.

## Install

```bash
pnpm add @corsair-dev/hackerone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.getActivity` | `hackerone.api.activities.getActivity` | `read` | Get activity |
| `activities.queryActivities` | `hackerone.api.activities.queryActivities` | `read` | Query activities |
| `analytics.getAnalyticsData` | `hackerone.api.analytics.getAnalyticsData` | `read` | Get analytics data |
| `assets.addAssetToScope` | `hackerone.api.assets.addAssetToScope` | `destructive` | Add asset to scope |
| `assets.archiveAssets` | `hackerone.api.assets.archiveAssets` | `destructive` | Archive assets |
| `assets.archiveAssetScopes` | `hackerone.api.assets.archiveAssetScopes` | `destructive` | Archive asset scopes |
| `assets.attachScreenshotToAsset` | `hackerone.api.assets.attachScreenshotToAsset` | `destructive` | Attach screenshot to asset |
| `assets.createAsset` | `hackerone.api.assets.createAsset` | `destructive` | Create asset |
| `assets.createAssetPort` | `hackerone.api.assets.createAssetPort` | `destructive` | Create asset port |
| `assets.createAssetTag` | `hackerone.api.assets.createAssetTag` | `destructive` | Create asset tag |
| `assets.createAssetTagCategory` | `hackerone.api.assets.createAssetTagCategory` | `destructive` | Create asset tag category |
| `assets.getAllAssets` | `hackerone.api.assets.getAllAssets` | `read` | Get all assets |
| `assets.getAllAssetTagCategories` | `hackerone.api.assets.getAllAssetTagCategories` | `read` | Get all asset tag categories |
| `assets.getAllAssetTags` | `hackerone.api.assets.getAllAssetTags` | `read` | Get all asset tags |
| `assets.getAsset` | `hackerone.api.assets.getAsset` | `read` | Get asset |
| `assets.importAssetsWithCsvFile` | `hackerone.api.assets.importAssetsWithCsvFile` | `destructive` | Import assets with csv file |
| `assets.listAssetPorts` | `hackerone.api.assets.listAssetPorts` | `read` | List asset ports |
| `assets.retrieveAnAssetsImport` | `hackerone.api.assets.retrieveAnAssetsImport` | `read` | Retrieve an assets import |
| `assets.updateAsset` | `hackerone.api.assets.updateAsset` | `destructive` | Update asset |
| `assets.updateAssetScope` | `hackerone.api.assets.updateAssetScope` | `destructive` | Update asset scope |
| `automations.getAllAutomationRuns` | `hackerone.api.automations.getAllAutomationRuns` | `read` | Get all automation runs |
| `automations.getAllAutomations` | `hackerone.api.automations.getAllAutomations` | `read` | Get all automations |
| `automations.getAutomation` | `hackerone.api.automations.getAutomation` | `read` | Get automation |
| `automations.getAutomationRun` | `hackerone.api.automations.getAutomationRun` | `read` | Get automation run |
| `email.sendEmail` | `hackerone.api.email.sendEmail` | `destructive` | Send email |
| `findings.createView` | `hackerone.api.findings.createView` | `destructive` | Create view |
| `findings.createWorkboard` | `hackerone.api.findings.createWorkboard` | `destructive` | Create workboard |
| `findings.deleteView` | `hackerone.api.findings.deleteView` | `destructive` | Delete view |
| `findings.deleteWorkboard` | `hackerone.api.findings.deleteWorkboard` | `destructive` | Delete workboard |
| `findings.getAllViews` | `hackerone.api.findings.getAllViews` | `read` | Get all views |
| `findings.getAllWorkboards` | `hackerone.api.findings.getAllWorkboards` | `read` | Get all workboards |
| `findings.getView` | `hackerone.api.findings.getView` | `read` | Get view |
| `findings.getViewReports` | `hackerone.api.findings.getViewReports` | `read` | Get view reports |
| `findings.getWorkboard` | `hackerone.api.findings.getWorkboard` | `read` | Get workboard |
| `findings.updateView` | `hackerone.api.findings.updateView` | `destructive` | Update view |
| `findings.updateWorkboard` | `hackerone.api.findings.updateWorkboard` | `destructive` | Update workboard |
| `organizations.createAnInvitation` | `hackerone.api.organizations.createAnInvitation` | `destructive` | Create an invitation |
| `organizations.createGroup` | `hackerone.api.organizations.createGroup` | `destructive` | Create group |
| `organizations.eligibilitySettings` | `hackerone.api.organizations.eligibilitySettings` | `read` | Get All Eligibility Settings |
| `organizations.eligibilitySettingsDetail` | `hackerone.api.organizations.eligibilitySettingsDetail` | `read` | Get Eligibility Setting |
| `organizations.getAuditLog` | `hackerone.api.organizations.getAuditLog` | `read` | Get audit log |
| `organizations.getPendingInvitations` | `hackerone.api.organizations.getPendingInvitations` | `read` | Get pending invitations |
| `organizations.groups` | `hackerone.api.organizations.groups` | `read` | Get All Groups |
| `organizations.groupsDetail` | `hackerone.api.organizations.groupsDetail` | `read` | Get Group |
| `organizations.inboxes` | `hackerone.api.organizations.inboxes` | `read` | Get All Inboxes |
| `organizations.list` | `hackerone.api.organizations.list` | `read` | Get Your Organizations |
| `organizations.members` | `hackerone.api.organizations.members` | `read` | Get All Members |
| `organizations.membersDetail` | `hackerone.api.organizations.membersDetail` | `read` | Get Member |
| `organizations.programs` | `hackerone.api.organizations.programs` | `read` | Get All Programs |
| `organizations.removeMember` | `hackerone.api.organizations.removeMember` | `destructive` | Remove member |
| `organizations.updateGroup` | `hackerone.api.organizations.updateGroup` | `destructive` | Update group |
| `organizations.updateMember` | `hackerone.api.organizations.updateMember` | `destructive` | Update member |
| `programs.allowedReporters` | `hackerone.api.programs.allowedReporters` | `read` | Get Allowed Reporters |
| `programs.awardBounty` | `hackerone.api.programs.awardBounty` | `destructive` | Award bounty |
| `programs.bountyTable` | `hackerone.api.programs.bountyTable` | `read` | Get Bounty Table |
| `programs.campaigns` | `hackerone.api.programs.campaigns` | `read` | Get All Campaigns |
| `programs.commonResponses` | `hackerone.api.programs.commonResponses` | `read` | Get Common Responses |
| `programs.createACveRequest` | `hackerone.api.programs.createACveRequest` | `destructive` | Create a cve request |
| `programs.createCampaign` | `hackerone.api.programs.createCampaign` | `destructive` | Create campaign |
| `programs.createScopeExclusion` | `hackerone.api.programs.createScopeExclusion` | `destructive` | Create scope exclusion |
| `programs.endCampaignPrematurely` | `hackerone.api.programs.endCampaignPrematurely` | `destructive` | End campaign prematurely |
| `programs.get` | `hackerone.api.programs.get` | `read` | Get Program |
| `programs.getAllCveRequests` | `hackerone.api.programs.getAllCveRequests` | `read` | Get all cve requests |
| `programs.getAllowedReporterActivities` | `hackerone.api.programs.getAllowedReporterActivities` | `read` | Get allowed reporter activities |
| `programs.getAllowedReportersHistory` | `hackerone.api.programs.getAllowedReportersHistory` | `read` | Get allowed reporters history |
| `programs.getAllowedReporterUsernameHistory` | `hackerone.api.programs.getAllowedReporterUsernameHistory` | `read` | Get allowed reporter username history |
| `programs.getAuditLog` | `hackerone.api.programs.getAuditLog` | `read` | Get audit log |
| `programs.getCampaign` | `hackerone.api.programs.getCampaign` | `read` | Get campaign |
| `programs.getHackerInvitations` | `hackerone.api.programs.getHackerInvitations` | `read` | Get hacker invitations |
| `programs.getIntegrations` | `hackerone.api.programs.getIntegrations` | `read` | Get integrations |
| `programs.getPaymentTransactions` | `hackerone.api.programs.getPaymentTransactions` | `read` | Get payment transactions |
| `programs.getScopeExclusions` | `hackerone.api.programs.getScopeExclusions` | `read` | Get scope exclusions |
| `programs.getStructuredScopes` | `hackerone.api.programs.getStructuredScopes` | `read` | Get structured scopes |
| `programs.getWeaknesses` | `hackerone.api.programs.getWeaknesses` | `read` | Get weaknesses |
| `programs.getYourProgramsBalance` | `hackerone.api.programs.getYourProgramsBalance` | `read` | Get your programs balance |
| `programs.inviteHackersToProgram` | `hackerone.api.programs.inviteHackersToProgram` | `destructive` | Invite hackers to program |
| `programs.launchCampaign` | `hackerone.api.programs.launchCampaign` | `destructive` | Launch campaign |
| `programs.list` | `hackerone.api.programs.list` | `read` | Get Your Programs |
| `programs.markSwagAsSent` | `hackerone.api.programs.markSwagAsSent` | `destructive` | Mark swag as sent |
| `programs.members` | `hackerone.api.programs.members` | `read` | Get Program Members |
| `programs.notifyExternalPlatform` | `hackerone.api.programs.notifyExternalPlatform` | `destructive` | Notify external platform |
| `programs.reporters` | `hackerone.api.programs.reporters` | `read` | Get Reporters |
| `programs.sendMessagesToHackers` | `hackerone.api.programs.sendMessagesToHackers` | `destructive` | Send messages to hackers |
| `programs.swag` | `hackerone.api.programs.swag` | `read` | Get Awarded Swag |
| `programs.thanks` | `hackerone.api.programs.thanks` | `read` | Get Thanks to Hackers |
| `programs.triageReviews` | `hackerone.api.programs.triageReviews` | `read` | Get Triage Reviews |
| `programs.updateCampaign` | `hackerone.api.programs.updateCampaign` | `destructive` | Update campaign |
| `programs.updatePolicy` | `hackerone.api.programs.updatePolicy` | `destructive` | Update policy |
| `programs.updateScopeExclusion` | `hackerone.api.programs.updateScopeExclusion` | `destructive` | Update scope exclusion |
| `programs.uploadPolicyAttachments` | `hackerone.api.programs.uploadPolicyAttachments` | `destructive` | Upload policy attachments |
| `reports.addParticipant` | `hackerone.api.reports.addParticipant` | `destructive` | Add participant |
| `reports.addSummary` | `hackerone.api.reports.addSummary` | `destructive` | Add summary |
| `reports.approveRetest` | `hackerone.api.reports.approveRetest` | `destructive` | Approve retest |
| `reports.awardBounty` | `hackerone.api.reports.awardBounty` | `destructive` | Award bounty |
| `reports.awardSwag` | `hackerone.api.reports.awardSwag` | `destructive` | Award swag |
| `reports.cancelDisclosureRequest` | `hackerone.api.reports.cancelDisclosureRequest` | `destructive` | Cancel disclosure request |
| `reports.cancelRetest` | `hackerone.api.reports.cancelRetest` | `destructive` | Cancel retest |
| `reports.changeState` | `hackerone.api.reports.changeState` | `destructive` | Change state |
| `reports.closeComments` | `hackerone.api.reports.closeComments` | `destructive` | Close comments |
| `reports.createBountySuggestion` | `hackerone.api.reports.createBountySuggestion` | `destructive` | Create bounty suggestion |
| `reports.createComment` | `hackerone.api.reports.createComment` | `destructive` | Create comment |
| `reports.createReport` | `hackerone.api.reports.createReport` | `destructive` | Create report |
| `reports.escalateReport` | `hackerone.api.reports.escalateReport` | `destructive` | Escalate report |
| `reports.generatePdf` | `hackerone.api.reports.generatePdf` | `read` | Generate pdf |
| `reports.get` | `hackerone.api.reports.get` | `read` | Get Report |
| `reports.list` | `hackerone.api.reports.list` | `read` | Get All Reports |
| `reports.listBountySuggestions` | `hackerone.api.reports.listBountySuggestions` | `read` | List bounty suggestions |
| `reports.manageCustomFieldValues` | `hackerone.api.reports.manageCustomFieldValues` | `destructive` | Manage custom field values |
| `reports.markAsIneligibleForBounty` | `hackerone.api.reports.markAsIneligibleForBounty` | `destructive` | Mark as ineligible for bounty |
| `reports.redactReport` | `hackerone.api.reports.redactReport` | `destructive` | Redact report |
| `reports.rejectRetest` | `hackerone.api.reports.rejectRetest` | `destructive` | Reject retest |
| `reports.removeEscalation` | `hackerone.api.reports.removeEscalation` | `destructive` | Remove escalation |
| `reports.requestRetest` | `hackerone.api.reports.requestRetest` | `destructive` | Request retest |
| `reports.transferReport` | `hackerone.api.reports.transferReport` | `destructive` | Transfer report |
| `reports.updateAssignee` | `hackerone.api.reports.updateAssignee` | `destructive` | Update assignee |
| `reports.updateCves` | `hackerone.api.reports.updateCves` | `destructive` | Update cves |
| `reports.updateDisclosureRequest` | `hackerone.api.reports.updateDisclosureRequest` | `destructive` | Update disclosure request |
| `reports.updateInboxes` | `hackerone.api.reports.updateInboxes` | `destructive` | Update inboxes |
| `reports.updateReference` | `hackerone.api.reports.updateReference` | `destructive` | Update reference |
| `reports.updateReportTags` | `hackerone.api.reports.updateReportTags` | `destructive` | Update report tags |
| `reports.updateSeverity` | `hackerone.api.reports.updateSeverity` | `destructive` | Update severity |
| `reports.updateStructuredScope` | `hackerone.api.reports.updateStructuredScope` | `destructive` | Update structured scope |
| `reports.updateTitle` | `hackerone.api.reports.updateTitle` | `destructive` | Update title |
| `reports.updateWeakness` | `hackerone.api.reports.updateWeakness` | `destructive` | Update weakness |
| `reports.uploadAttachments` | `hackerone.api.reports.uploadAttachments` | `destructive` | Upload attachments |
| `users.getUser` | `hackerone.api.users.getUser` | `read` | Get user |
| `users.getUserById` | `hackerone.api.users.getUserById` | `read` | Get user by id |

## Auth

API token from HackerOne organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackerone

## License

Apache-2.0
