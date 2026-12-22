# @corsair-dev/hackerone

Manage HackerOne reports, triage, bounties, programs, assets, structured scope and attachments.

## Install

```bash
pnpm add @corsair-dev/hackerone
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.get` | `hackerone.api.activities.get` | `read` | Get activity |
| `activities.query` | `hackerone.api.activities.query` | `read` | Query activities |
| `analytics.get` | `hackerone.api.analytics.get` | `read` | Get analytics data |
| `assets.addToScope` | `hackerone.api.assets.addToScope` | `destructive` | Add asset to scope |
| `assets.archive` | `hackerone.api.assets.archive` | `destructive` | Archive assets |
| `assets.archiveScopes` | `hackerone.api.assets.archiveScopes` | `destructive` | Archive asset scopes |
| `assets.attachScreenshot` | `hackerone.api.assets.attachScreenshot` | `write` | Attach screenshot to asset |
| `assets.create` | `hackerone.api.assets.create` | `write` | Create asset |
| `assets.createPort` | `hackerone.api.assets.createPort` | `destructive` | Create asset port |
| `assets.createTag` | `hackerone.api.assets.createTag` | `write` | Create asset tag |
| `assets.createTagCategory` | `hackerone.api.assets.createTagCategory` | `write` | Create asset tag category |
| `assets.get` | `hackerone.api.assets.get` | `read` | Get asset |
| `assets.getImport` | `hackerone.api.assets.getImport` | `read` | Retrieve an assets import |
| `assets.importCsv` | `hackerone.api.assets.importCsv` | `destructive` | Import assets with csv file |
| `assets.list` | `hackerone.api.assets.list` | `read` | Get all assets |
| `assets.listPorts` | `hackerone.api.assets.listPorts` | `read` | List asset ports |
| `assets.listTagCategories` | `hackerone.api.assets.listTagCategories` | `read` | Get all asset tag categories |
| `assets.listTags` | `hackerone.api.assets.listTags` | `read` | Get all asset tags |
| `assets.update` | `hackerone.api.assets.update` | `write` | Update asset |
| `assets.updateScope` | `hackerone.api.assets.updateScope` | `destructive` | Update asset scope |
| `automations.get` | `hackerone.api.automations.get` | `read` | Get automation |
| `automations.getRun` | `hackerone.api.automations.getRun` | `read` | Get automation run |
| `automations.list` | `hackerone.api.automations.list` | `read` | Get all automations |
| `automations.listRuns` | `hackerone.api.automations.listRuns` | `read` | Get all automation runs |
| `email.send` | `hackerone.api.email.send` | `destructive` | Send email |
| `findings.createView` | `hackerone.api.findings.createView` | `write` | Create view |
| `findings.createWorkboard` | `hackerone.api.findings.createWorkboard` | `write` | Create workboard |
| `findings.deleteView` | `hackerone.api.findings.deleteView` | `destructive` | Delete view |
| `findings.deleteWorkboard` | `hackerone.api.findings.deleteWorkboard` | `destructive` | Delete workboard |
| `findings.getView` | `hackerone.api.findings.getView` | `read` | Get view |
| `findings.getViewReports` | `hackerone.api.findings.getViewReports` | `read` | Get view reports |
| `findings.getWorkboard` | `hackerone.api.findings.getWorkboard` | `read` | Get workboard |
| `findings.listViews` | `hackerone.api.findings.listViews` | `read` | Get all views |
| `findings.listWorkboards` | `hackerone.api.findings.listWorkboards` | `read` | Get all workboards |
| `findings.updateView` | `hackerone.api.findings.updateView` | `write` | Update view |
| `findings.updateWorkboard` | `hackerone.api.findings.updateWorkboard` | `write` | Update workboard |
| `organizations.createGroup` | `hackerone.api.organizations.createGroup` | `destructive` | Create group |
| `organizations.getAuditLog` | `hackerone.api.organizations.getAuditLog` | `read` | Get audit log |
| `organizations.getEligibilitySetting` | `hackerone.api.organizations.getEligibilitySetting` | `read` | Get Eligibility Setting |
| `organizations.getGroup` | `hackerone.api.organizations.getGroup` | `read` | Get Group |
| `organizations.getMember` | `hackerone.api.organizations.getMember` | `read` | Get Member |
| `organizations.getPendingInvitations` | `hackerone.api.organizations.getPendingInvitations` | `read` | Get pending invitations |
| `organizations.invite` | `hackerone.api.organizations.invite` | `destructive` | Create an invitation |
| `organizations.list` | `hackerone.api.organizations.list` | `read` | Get Your Organizations |
| `organizations.listEligibilitySettings` | `hackerone.api.organizations.listEligibilitySettings` | `read` | Get All Eligibility Settings |
| `organizations.listGroups` | `hackerone.api.organizations.listGroups` | `read` | Get All Groups |
| `organizations.listInboxes` | `hackerone.api.organizations.listInboxes` | `read` | Get All Inboxes |
| `organizations.listMembers` | `hackerone.api.organizations.listMembers` | `read` | Get All Members |
| `organizations.listPrograms` | `hackerone.api.organizations.listPrograms` | `read` | Get All Programs |
| `organizations.removeMember` | `hackerone.api.organizations.removeMember` | `destructive` | Remove member |
| `organizations.updateGroup` | `hackerone.api.organizations.updateGroup` | `destructive` | Update group |
| `organizations.updateMember` | `hackerone.api.organizations.updateMember` | `destructive` | Update member |
| `programs.awardBounty` | `hackerone.api.programs.awardBounty` | `destructive` | Award bounty |
| `programs.createCampaign` | `hackerone.api.programs.createCampaign` | `write` | Create campaign |
| `programs.createCveRequest` | `hackerone.api.programs.createCveRequest` | `destructive` | Create a cve request |
| `programs.createScopeExclusion` | `hackerone.api.programs.createScopeExclusion` | `destructive` | Create scope exclusion |
| `programs.endCampaignPrematurely` | `hackerone.api.programs.endCampaignPrematurely` | `destructive` | End campaign prematurely |
| `programs.get` | `hackerone.api.programs.get` | `read` | Get Program |
| `programs.getAllowedReporterActivities` | `hackerone.api.programs.getAllowedReporterActivities` | `read` | Get allowed reporter activities |
| `programs.getAllowedReportersHistory` | `hackerone.api.programs.getAllowedReportersHistory` | `read` | Get allowed reporters history |
| `programs.getAllowedReporterUsernameHistory` | `hackerone.api.programs.getAllowedReporterUsernameHistory` | `read` | Get allowed reporter username history |
| `programs.getAuditLog` | `hackerone.api.programs.getAuditLog` | `read` | Get audit log |
| `programs.getBalance` | `hackerone.api.programs.getBalance` | `read` | Get your programs balance |
| `programs.getBountyTable` | `hackerone.api.programs.getBountyTable` | `read` | Get Bounty Table |
| `programs.getCampaign` | `hackerone.api.programs.getCampaign` | `read` | Get campaign |
| `programs.getHackerInvitations` | `hackerone.api.programs.getHackerInvitations` | `read` | Get hacker invitations |
| `programs.getIntegrations` | `hackerone.api.programs.getIntegrations` | `read` | Get integrations |
| `programs.getPaymentTransactions` | `hackerone.api.programs.getPaymentTransactions` | `read` | Get payment transactions |
| `programs.getScopeExclusions` | `hackerone.api.programs.getScopeExclusions` | `read` | Get scope exclusions |
| `programs.getStructuredScopes` | `hackerone.api.programs.getStructuredScopes` | `read` | Get structured scopes |
| `programs.getWeaknesses` | `hackerone.api.programs.getWeaknesses` | `read` | Get weaknesses |
| `programs.inviteHackers` | `hackerone.api.programs.inviteHackers` | `destructive` | Invite hackers to program |
| `programs.launchCampaign` | `hackerone.api.programs.launchCampaign` | `destructive` | Launch campaign |
| `programs.list` | `hackerone.api.programs.list` | `read` | Get Your Programs |
| `programs.listAllowedReporters` | `hackerone.api.programs.listAllowedReporters` | `read` | Get Allowed Reporters |
| `programs.listCampaigns` | `hackerone.api.programs.listCampaigns` | `read` | Get All Campaigns |
| `programs.listCommonResponses` | `hackerone.api.programs.listCommonResponses` | `read` | Get Common Responses |
| `programs.listCveRequests` | `hackerone.api.programs.listCveRequests` | `read` | Get all cve requests |
| `programs.listMembers` | `hackerone.api.programs.listMembers` | `read` | Get Program Members |
| `programs.listReporters` | `hackerone.api.programs.listReporters` | `read` | Get Reporters |
| `programs.listSwag` | `hackerone.api.programs.listSwag` | `read` | Get Awarded Swag |
| `programs.listThanks` | `hackerone.api.programs.listThanks` | `read` | Get Thanks to Hackers |
| `programs.listTriageReviews` | `hackerone.api.programs.listTriageReviews` | `read` | Get Triage Reviews |
| `programs.markSwagAsSent` | `hackerone.api.programs.markSwagAsSent` | `destructive` | Mark swag as sent |
| `programs.notifyExternalPlatform` | `hackerone.api.programs.notifyExternalPlatform` | `destructive` | Notify external platform |
| `programs.sendMessagesToHackers` | `hackerone.api.programs.sendMessagesToHackers` | `destructive` | Send messages to hackers |
| `programs.updateCampaign` | `hackerone.api.programs.updateCampaign` | `write` | Update campaign |
| `programs.updatePolicy` | `hackerone.api.programs.updatePolicy` | `destructive` | Update policy |
| `programs.updateScopeExclusion` | `hackerone.api.programs.updateScopeExclusion` | `destructive` | Update scope exclusion |
| `programs.uploadPolicyAttachments` | `hackerone.api.programs.uploadPolicyAttachments` | `write` | Upload policy attachments |
| `reports.addParticipant` | `hackerone.api.reports.addParticipant` | `destructive` | Add participant |
| `reports.addSummary` | `hackerone.api.reports.addSummary` | `destructive` | Add summary |
| `reports.approveRetest` | `hackerone.api.reports.approveRetest` | `destructive` | Approve retest |
| `reports.awardBounty` | `hackerone.api.reports.awardBounty` | `destructive` | Award bounty |
| `reports.awardSwag` | `hackerone.api.reports.awardSwag` | `destructive` | Award swag |
| `reports.cancelDisclosureRequest` | `hackerone.api.reports.cancelDisclosureRequest` | `destructive` | Cancel disclosure request |
| `reports.cancelRetest` | `hackerone.api.reports.cancelRetest` | `destructive` | Cancel retest |
| `reports.changeState` | `hackerone.api.reports.changeState` | `destructive` | Change state |
| `reports.closeComments` | `hackerone.api.reports.closeComments` | `destructive` | Close comments |
| `reports.create` | `hackerone.api.reports.create` | `destructive` | Create report |
| `reports.createBountySuggestion` | `hackerone.api.reports.createBountySuggestion` | `write` | Create bounty suggestion |
| `reports.createComment` | `hackerone.api.reports.createComment` | `destructive` | Create comment |
| `reports.escalateReport` | `hackerone.api.reports.escalateReport` | `destructive` | Escalate report |
| `reports.generatePdf` | `hackerone.api.reports.generatePdf` | `read` | Generate pdf |
| `reports.get` | `hackerone.api.reports.get` | `read` | Get Report |
| `reports.list` | `hackerone.api.reports.list` | `read` | Get All Reports |
| `reports.listBountySuggestions` | `hackerone.api.reports.listBountySuggestions` | `read` | List bounty suggestions |
| `reports.manageCustomFieldValues` | `hackerone.api.reports.manageCustomFieldValues` | `write` | Manage custom field values |
| `reports.markAsIneligibleForBounty` | `hackerone.api.reports.markAsIneligibleForBounty` | `destructive` | Mark as ineligible for bounty |
| `reports.redactReport` | `hackerone.api.reports.redactReport` | `destructive` | Redact report |
| `reports.rejectRetest` | `hackerone.api.reports.rejectRetest` | `destructive` | Reject retest |
| `reports.removeEscalation` | `hackerone.api.reports.removeEscalation` | `destructive` | Remove escalation |
| `reports.requestRetest` | `hackerone.api.reports.requestRetest` | `destructive` | Request retest |
| `reports.transferReport` | `hackerone.api.reports.transferReport` | `destructive` | Transfer report |
| `reports.updateAssignee` | `hackerone.api.reports.updateAssignee` | `destructive` | Update assignee |
| `reports.updateCves` | `hackerone.api.reports.updateCves` | `destructive` | Update cves |
| `reports.updateDisclosureRequest` | `hackerone.api.reports.updateDisclosureRequest` | `destructive` | Update disclosure request |
| `reports.updateInboxes` | `hackerone.api.reports.updateInboxes` | `write` | Update inboxes |
| `reports.updateReference` | `hackerone.api.reports.updateReference` | `destructive` | Update reference |
| `reports.updateSeverity` | `hackerone.api.reports.updateSeverity` | `destructive` | Update severity |
| `reports.updateStructuredScope` | `hackerone.api.reports.updateStructuredScope` | `destructive` | Update structured scope |
| `reports.updateTags` | `hackerone.api.reports.updateTags` | `write` | Update report tags |
| `reports.updateTitle` | `hackerone.api.reports.updateTitle` | `destructive` | Update title |
| `reports.updateWeakness` | `hackerone.api.reports.updateWeakness` | `destructive` | Update weakness |
| `reports.uploadAttachments` | `hackerone.api.reports.uploadAttachments` | `write` | Upload attachments |
| `users.getById` | `hackerone.api.users.getById` | `read` | Get user by id |
| `users.getByUsername` | `hackerone.api.users.getByUsername` | `read` | Get user |

## Auth

API token from HackerOne organization settings.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hackerone

## License

Apache-2.0
