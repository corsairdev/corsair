# @corsair-dev/gitbook

Search GitBook documentation, edit spaces through change requests, and manage sites, organizations and permissions.

## Install

```bash
pnpm add @corsair-dev/gitbook
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `billing.getOrganizationAIUsage` | `gitbook.api.billing.getOrganizationAIUsage` | `read` | Get AI credit usage by AI feature and time period |
| `changeRequestComments.deleteCommentInChangeRequest` | `gitbook.api.changeRequestComments.deleteCommentInChangeRequest` | `destructive` | Delete a change request comment |
| `changeRequestComments.deleteCommentReplyInChangeRequest` | `gitbook.api.changeRequestComments.deleteCommentReplyInChangeRequest` | `destructive` | Delete a change request comment reply |
| `changeRequestComments.getCommentInChangeRequest` | `gitbook.api.changeRequestComments.getCommentInChangeRequest` | `read` | Get a single comment from a change request by its ID |
| `changeRequestComments.getCommentReplyInChangeRequest` | `gitbook.api.changeRequestComments.getCommentReplyInChangeRequest` | `read` | Get a single reply to a change request comment |
| `changeRequestComments.listCommentersInChangeRequest` | `gitbook.api.changeRequestComments.listCommentersInChangeRequest` | `read` | List all users who have commented in a change request |
| `changeRequestComments.listCommentRepliesInChangeRequest` | `gitbook.api.changeRequestComments.listCommentRepliesInChangeRequest` | `read` | List all replies to a change request comment |
| `changeRequestComments.listCommentsInChangeRequest` | `gitbook.api.changeRequestComments.listCommentsInChangeRequest` | `read` | List all top-level comments in a change request |
| `changeRequestComments.postCommentInChangeRequest` | `gitbook.api.changeRequestComments.postCommentInChangeRequest` | `destructive` | Post a new comment on a change request |
| `changeRequestComments.postCommentReplyInChangeRequest` | `gitbook.api.changeRequestComments.postCommentReplyInChangeRequest` | `destructive` | Post a reply to a change request comment |
| `changeRequestComments.updateCommentInChangeRequest` | `gitbook.api.changeRequestComments.updateCommentInChangeRequest` | `destructive` | Update the content or status of a change request comment |
| `changeRequestComments.updateCommentReplyInChangeRequest` | `gitbook.api.changeRequestComments.updateCommentReplyInChangeRequest` | `destructive` | Update the content of a change request comment reply |
| `changeRequestContent.getChangeRequestChanges` | `gitbook.api.changeRequestContent.getChangeRequestChanges` | `read` | List semantic content changes in a change request vs its base |
| `changeRequestContent.getFileInChangeRequestById` | `gitbook.api.changeRequestContent.getFileInChangeRequestById` | `read` | Get a specific file in a change request by its ID |
| `changeRequestContent.getPageInChangeRequestById` | `gitbook.api.changeRequestContent.getPageInChangeRequestById` | `read` | Get a page in a change request by its ID |
| `changeRequestContent.getPageInChangeRequestByPath` | `gitbook.api.changeRequestContent.getPageInChangeRequestByPath` | `read` | Get a page in a change request by its URL path |
| `changeRequestContent.getReusableContentInChangeRequestById` | `gitbook.api.changeRequestContent.getReusableContentInChangeRequestById` | `read` | Get a reusable content block in a change request by its ID |
| `changeRequestContent.getRevisionOfChangeRequestById` | `gitbook.api.changeRequestContent.getRevisionOfChangeRequestById` | `read` | Get the latest content revision of a change request |
| `changeRequestContent.listChangeRequestPageMetaLinks` | `gitbook.api.changeRequestContent.listChangeRequestPageMetaLinks` | `read` | Get navigation meta-links (prev/next/parent) for a change request page |
| `changeRequestContent.listFilesInChangeRequestById` | `gitbook.api.changeRequestContent.listFilesInChangeRequestById` | `read` | List all files (images/attachments) in a change request |
| `changeRequestContent.listPagesInChangeRequest` | `gitbook.api.changeRequestContent.listPagesInChangeRequest` | `read` | List pages in a change request |
| `changeRequestContent.updateChangeRequestContent` | `gitbook.api.changeRequestContent.updateChangeRequestContent` | `write` | Apply a batch of content changes to a change request |
| `changeRequestContributors.getContributorsByChangeRequestId` | `gitbook.api.changeRequestContributors.getContributorsByChangeRequestId` | `read` | List all users who have made edits to a change request |
| `changeRequestConversations.deleteChangeRequestConversation` | `gitbook.api.changeRequestConversations.deleteChangeRequestConversation` | `destructive` | Delete an agent conversation |
| `changeRequestConversations.listChangeRequestConversations` | `gitbook.api.changeRequestConversations.listChangeRequestConversations` | `read` | List AI agent conversations associated with a change request |
| `changeRequestConversations.updateChangeRequestConversation` | `gitbook.api.changeRequestConversations.updateChangeRequestConversation` | `write` | Update an AI agent conversation on a change request |
| `changeRequestReviewers.getRequestedReviewersByChangeRequestId` | `gitbook.api.changeRequestReviewers.getRequestedReviewersByChangeRequestId` | `read` | List all users requested to review a change request |
| `changeRequestReviewers.listSuggestedReviewersForChangeRequest` | `gitbook.api.changeRequestReviewers.listSuggestedReviewersForChangeRequest` | `read` | List the users suggested to review a change request |
| `changeRequestReviewers.removeRequestedReviewerFromChangeRequest` | `gitbook.api.changeRequestReviewers.removeRequestedReviewerFromChangeRequest` | `destructive` | Remove a reviewer from a change request |
| `changeRequestReviewers.requestReviewersForChangeRequest` | `gitbook.api.changeRequestReviewers.requestReviewersForChangeRequest` | `destructive` | Send review requests to users for a change request |
| `changeRequests.createChangeRequest` | `gitbook.api.changeRequests.createChangeRequest` | `write` | Create a new change request in a space |
| `changeRequests.disableChangeRequestAutoMerge` | `gitbook.api.changeRequests.disableChangeRequestAutoMerge` | `destructive` | Turn off auto-merge for a change request |
| `changeRequests.enableChangeRequestAutoMerge` | `gitbook.api.changeRequests.enableChangeRequestAutoMerge` | `destructive` | Turn on auto-merge for a change request |
| `changeRequests.getChangeRequestAutoMerge` | `gitbook.api.changeRequests.getChangeRequestAutoMerge` | `read` | Get a change request's auto-merge status |
| `changeRequests.getChangeRequestById` | `gitbook.api.changeRequests.getChangeRequestById` | `read` | Get a change request by its ID |
| `changeRequests.getChangeRequestPDF` | `gitbook.api.changeRequests.getChangeRequestPDF` | `read` | Get a temporary URL to download a change request's content as PDF |
| `changeRequests.getChangeRequestRevert` | `gitbook.api.changeRequests.getChangeRequestRevert` | `read` | Check whether a merged change request can be reverted |
| `changeRequests.listChangeRequestsForOrganization` | `gitbook.api.changeRequests.listChangeRequestsForOrganization` | `read` | List all change requests across an entire organization |
| `changeRequests.listChangeRequestsForSpace` | `gitbook.api.changeRequests.listChangeRequestsForSpace` | `read` | List all change requests for a space |
| `changeRequests.mergeChangeRequest` | `gitbook.api.changeRequests.mergeChangeRequest` | `destructive` | Merge a change request into the space's live content |
| `changeRequests.revertChangeRequest` | `gitbook.api.changeRequests.revertChangeRequest` | `destructive` | Create a change request that undoes a merge |
| `changeRequests.updateChangeRequest` | `gitbook.api.changeRequests.updateChangeRequest` | `write` | Sync a change request with the latest live space content |
| `changeRequests.updateChangeRequestById` | `gitbook.api.changeRequests.updateChangeRequestById` | `write` | Update a change request's subject, description, or status |
| `changeRequestsReviews.getChangeRequestReviewById` | `gitbook.api.changeRequestsReviews.getChangeRequestReviewById` | `read` | Get a specific review on a change request by its ID |
| `changeRequestsReviews.getReviewsByChangeRequestId` | `gitbook.api.changeRequestsReviews.getReviewsByChangeRequestId` | `read` | List all formal reviews submitted for a change request |
| `changeRequestsReviews.getReviewStatsByChangeRequestId` | `gitbook.api.changeRequestsReviews.getReviewStatsByChangeRequestId` | `read` | Get review totals for a change request |
| `changeRequestsReviews.submitChangeRequestReview` | `gitbook.api.changeRequestsReviews.submitChangeRequestReview` | `destructive` | Submit an approve or request-changes review for a change request |
| `collectionPermissions.inviteToCollection` | `gitbook.api.collectionPermissions.inviteToCollection` | `destructive` | Invite to a collection |
| `collectionPermissions.listTeamPermissionsInCollection` | `gitbook.api.collectionPermissions.listTeamPermissionsInCollection` | `read` | List an org team's permission in collection |
| `collectionPermissions.listUserPermissionsInCollection` | `gitbook.api.collectionPermissions.listUserPermissionsInCollection` | `read` | List collection user permissions |
| `collectionPermissions.removeTeamFromCollection` | `gitbook.api.collectionPermissions.removeTeamFromCollection` | `destructive` | Remove an org team from a collection |
| `collectionPermissions.removeUserFromCollection` | `gitbook.api.collectionPermissions.removeUserFromCollection` | `destructive` | Remove a user from a collection |
| `collectionPermissions.updateTeamPermissionInCollection` | `gitbook.api.collectionPermissions.updateTeamPermissionInCollection` | `destructive` | Update an org team's permission in a collection |
| `collectionPermissions.updateUserPermissionInCollection` | `gitbook.api.collectionPermissions.updateUserPermissionInCollection` | `destructive` | Update a collection user permission |
| `collections.createCollection` | `gitbook.api.collections.createCollection` | `write` | Create a collection |
| `collections.deleteCollectionById` | `gitbook.api.collections.deleteCollectionById` | `destructive` | Delete a collection |
| `collections.getCollectionById` | `gitbook.api.collections.getCollectionById` | `read` | Get a collection by its ID |
| `collections.listCollectionsInOrganizationById` | `gitbook.api.collections.listCollectionsInOrganizationById` | `read` | List all collections |
| `collections.listSpacesInCollectionById` | `gitbook.api.collections.listSpacesInCollectionById` | `read` | List all collection spaces |
| `collections.moveCollection` | `gitbook.api.collections.moveCollection` | `write` | Move a collection to a new position. |
| `collections.transferCollection` | `gitbook.api.collections.transferCollection` | `destructive` | Transfer a collection |
| `collections.updateCollectionById` | `gitbook.api.collections.updateCollectionById` | `write` | Update a collection |
| `git.getGitHubRepoFileForGitSyncInstallation` | `gitbook.api.git.getGitHubRepoFileForGitSyncInstallation` | `read` | Get a file from a GitHub repository for a Git Sync installation |
| `git.getGitLabProjectFileForGitSyncInstallation` | `gitbook.api.git.getGitLabProjectFileForGitSyncInstallation` | `read` | Get a file from a GitLab project for a Git Sync installation |
| `git.getGitSyncInstallationById` | `gitbook.api.git.getGitSyncInstallationById` | `read` | Get a Git Sync installation |
| `git.installGitSyncProviderOnTarget` | `gitbook.api.git.installGitSyncProviderOnTarget` | `write` | Install a Git Sync provider on a target |
| `git.listGitHubRepoBranchesForGitSyncInstallation` | `gitbook.api.git.listGitHubRepoBranchesForGitSyncInstallation` | `read` | List GitHub repository branches available for a Git Sync installation |
| `git.listGitHubRepositoriesForGitSyncInstallation` | `gitbook.api.git.listGitHubRepositoriesForGitSyncInstallation` | `read` | List GitHub repositories available for a Git Sync installation |
| `git.listGitLabProjectBranchesForGitSyncInstallation` | `gitbook.api.git.listGitLabProjectBranchesForGitSyncInstallation` | `read` | List GitLab project branches available for a Git Sync installation |
| `git.listGitLabProjectsForGitSyncInstallation` | `gitbook.api.git.listGitLabProjectsForGitSyncInstallation` | `read` | List GitLab projects available for a Git Sync installation |
| `git.listSiteGitSyncInstallations` | `gitbook.api.git.listSiteGitSyncInstallations` | `read` | List the Git Sync installations for a site and its spaces |
| `git.uninstallGitSyncInstallation` | `gitbook.api.git.uninstallGitSyncInstallation` | `destructive` | Uninstall a Git Sync installation |
| `git.updateGitSyncInstallationById` | `gitbook.api.git.updateGitSyncInstallationById` | `write` | Update a Git Sync installation configuration |
| `glossary.getGlossaryEntry` | `gitbook.api.glossary.getGlossaryEntry` | `read` | Get a glossary entry by its ID |
| `glossary.listGlossaryEntries` | `gitbook.api.glossary.listGlossaryEntries` | `read` | List glossary entries |
| `glossary.updateGlossaryEntries` | `gitbook.api.glossary.updateGlossaryEntries` | `write` | Update glossary entries |
| `imports.cancelImportRun` | `gitbook.api.imports.cancelImportRun` | `destructive` | Cancel an import run |
| `imports.getImportRun` | `gitbook.api.imports.getImportRun` | `read` | Get an import run |
| `imports.listImportRuns` | `gitbook.api.imports.listImportRuns` | `read` | List the import runs of an organization |
| `imports.startImportRun` | `gitbook.api.imports.startImportRun` | `destructive` | Import content into a space from a website |
| `integrations.disableIntegrationDevelopmentMode` | `gitbook.api.integrations.disableIntegrationDevelopmentMode` | `destructive` | Disable integration dev mode |
| `integrations.getIntegrationByName` | `gitbook.api.integrations.getIntegrationByName` | `read` | Get an integration by its name |
| `integrations.getIntegrationEvent` | `gitbook.api.integrations.getIntegrationEvent` | `read` | Get an integration event by its ID |
| `integrations.getIntegrationInstallationById` | `gitbook.api.integrations.getIntegrationInstallationById` | `read` | Get an integration installation by its ID |
| `integrations.getIntegrationSiteInstallation` | `gitbook.api.integrations.getIntegrationSiteInstallation` | `read` | Get an integration site installation |
| `integrations.getIntegrationSpaceInstallation` | `gitbook.api.integrations.getIntegrationSpaceInstallation` | `read` | Get an integration space installation |
| `integrations.getOrganizationIntegrationStatus` | `gitbook.api.integrations.getOrganizationIntegrationStatus` | `read` | Get the status of an integration |
| `integrations.installIntegration` | `gitbook.api.integrations.installIntegration` | `write` | Install an integration |
| `integrations.installIntegrationOnSite` | `gitbook.api.integrations.installIntegrationOnSite` | `write` | Install an integration on a site |
| `integrations.listIntegrationEvents` | `gitbook.api.integrations.listIntegrationEvents` | `read` | List all integration events |
| `integrations.listIntegrationInstallationSites` | `gitbook.api.integrations.listIntegrationInstallationSites` | `read` | List all site integration installations |
| `integrations.listIntegrationInstallationSpaces` | `gitbook.api.integrations.listIntegrationInstallationSpaces` | `read` | List all space integration installations |
| `integrations.listIntegrations` | `gitbook.api.integrations.listIntegrations` | `read` | List all public integrations |
| `integrations.listOrganizationInstallations` | `gitbook.api.integrations.listOrganizationInstallations` | `read` | List all integration installations |
| `integrations.listOrganizationIntegrations` | `gitbook.api.integrations.listOrganizationIntegrations` | `read` | List all public integrations along with private ones trusted by the specific org. |
| `integrations.listOrganizationIntegrationsStatus` | `gitbook.api.integrations.listOrganizationIntegrationsStatus` | `read` | List all integration statuses |
| `integrations.listSiteIntegrations` | `gitbook.api.integrations.listSiteIntegrations` | `read` | List third-party integrations enabled on a site |
| `integrations.listSiteIntegrationScripts` | `gitbook.api.integrations.listSiteIntegrationScripts` | `read` | List custom scripts injected into a site's published pages |
| `integrations.publishIntegration` | `gitbook.api.integrations.publishIntegration` | `destructive` | Publish an integration |
| `integrations.renderIntegrationUIWithGet` | `gitbook.api.integrations.renderIntegrationUIWithGet` | `read` | Render an integration UI with GET method |
| `integrations.renderIntegrationUIWithPost` | `gitbook.api.integrations.renderIntegrationUIWithPost` | `write` | Render an integration UI with POST method |
| `integrations.setIntegrationDevelopmentMode` | `gitbook.api.integrations.setIntegrationDevelopmentMode` | `write` | Enable integration dev mode |
| `integrations.uninstallIntegration` | `gitbook.api.integrations.uninstallIntegration` | `destructive` | Uninstall an integration |
| `integrations.uninstallIntegrationFromSite` | `gitbook.api.integrations.uninstallIntegrationFromSite` | `destructive` | Uninstall an integration from a site |
| `integrations.uninstallIntegrationFromSpace` | `gitbook.api.integrations.uninstallIntegrationFromSpace` | `destructive` | Uninstall an integration from a space |
| `integrations.unpublishIntegration` | `gitbook.api.integrations.unpublishIntegration` | `destructive` | Unpublish an integration |
| `integrations.updateIntegrationInstallation` | `gitbook.api.integrations.updateIntegrationInstallation` | `write` | Update an integration installation |
| `integrations.updateIntegrationSiteInstallation` | `gitbook.api.integrations.updateIntegrationSiteInstallation` | `write` | Update an integration site installation |
| `integrations.updateIntegrationSpaceInstallation` | `gitbook.api.integrations.updateIntegrationSpaceInstallation` | `write` | Update an integration space installation |
| `openapi.createOpenAPISpec` | `gitbook.api.openapi.createOpenAPISpec` | `write` | Create an OpenAPI spec |
| `openapi.createOrUpdateOpenAPISpecBySlug` | `gitbook.api.openapi.createOrUpdateOpenAPISpecBySlug` | `write` | Create or update an OpenAPI spec |
| `openapi.deleteOpenAPISpecBySlug` | `gitbook.api.openapi.deleteOpenAPISpecBySlug` | `destructive` | Delete an OpenAPI spec |
| `openapi.getOpenAPISpecBySlug` | `gitbook.api.openapi.getOpenAPISpecBySlug` | `read` | Get an OpenAPI spec by its slug |
| `openapi.listOpenAPISpecs` | `gitbook.api.openapi.listOpenAPISpecs` | `read` | List all OpenAPI spec |
| `openapi.updateOpenAPISpecBySlug` | `gitbook.api.openapi.updateOpenAPISpecBySlug` | `write` | Update OpenAPI spec visibility |
| `openapiVersions.createOpenAPISpecVersion` | `gitbook.api.openapiVersions.createOpenAPISpecVersion` | `write` | Upload a preview version of an OpenAPI spec |
| `openapiVersions.getLatestOpenAPISpecVersion` | `gitbook.api.openapiVersions.getLatestOpenAPISpecVersion` | `read` | Get the latest OpenAPI spec version |
| `openapiVersions.getLatestOpenAPISpecVersionContent` | `gitbook.api.openapiVersions.getLatestOpenAPISpecVersionContent` | `read` | Get the latest OpenAPI spec version content |
| `openapiVersions.getLatestOpenAPISpecVersionContentRaw` | `gitbook.api.openapiVersions.getLatestOpenAPISpecVersionContentRaw` | `read` | Get the raw content of the latest OpenAPI spec version |
| `openapiVersions.getOpenAPISpecVersionById` | `gitbook.api.openapiVersions.getOpenAPISpecVersionById` | `read` | Get an OpenAPI spec version by its ID |
| `openapiVersions.getOpenAPISpecVersionContentById` | `gitbook.api.openapiVersions.getOpenAPISpecVersionContentById` | `read` | Get an OpenAPI spec version content by its ID |
| `openapiVersions.listOpenAPISpecVersions` | `gitbook.api.openapiVersions.listOpenAPISpecVersions` | `read` | List all OpenAPI spec versions |
| `organization.installIntegrationOnSpace` | `gitbook.api.organization.installIntegrationOnSpace` | `write` | Install an integration on a space |
| `organizationAsk.askInOrganization` | `gitbook.api.organizationAsk.askInOrganization` | `destructive` | Ask a question in an organization |
| `organizationAsk.getRecommendedQuestionsInOrganization` | `gitbook.api.organizationAsk.getRecommendedQuestionsInOrganization` | `read` | List recommended questions to ask in an organization |
| `organizationInvites.createOrganizationInvite` | `gitbook.api.organizationInvites.createOrganizationInvite` | `destructive` | Create an organization invite |
| `organizationInvites.getOrganizationInviteLink` | `gitbook.api.organizationInvites.getOrganizationInviteLink` | `read` | Get an organization by its ID |
| `organizationInvites.inviteUsersToOrganization` | `gitbook.api.organizationInvites.inviteUsersToOrganization` | `destructive` | Invite users in an organization |
| `organizationInvites.listOrganizationEmailInvites` | `gitbook.api.organizationInvites.listOrganizationEmailInvites` | `read` | List the email invitations waiting for their recipient |
| `organizationInvites.listOrganizationInviteLinks` | `gitbook.api.organizationInvites.listOrganizationInviteLinks` | `read` | List organization invites |
| `organizationInvites.resendOrganizationEmailInvite` | `gitbook.api.organizationInvites.resendOrganizationEmailInvite` | `destructive` | Send an email invitation again |
| `organizationInvites.updateOrganizationInviteById` | `gitbook.api.organizationInvites.updateOrganizationInviteById` | `destructive` | Update an organization invite |
| `organizationMembers.getMemberInOrganizationById` | `gitbook.api.organizationMembers.getMemberInOrganizationById` | `read` | Get an organization member by its ID |
| `organizationMembers.listMembersInOrganizationById` | `gitbook.api.organizationMembers.listMembersInOrganizationById` | `read` | List all organization members |
| `organizationMembers.listSpacesForOrganizationMember` | `gitbook.api.organizationMembers.listSpacesForOrganizationMember` | `read` | List an organization member space permissions |
| `organizationMembers.listTeamsForOrganizationMember` | `gitbook.api.organizationMembers.listTeamsForOrganizationMember` | `read` | List all organization member teams |
| `organizationMembers.removeMemberFromOrganizationById` | `gitbook.api.organizationMembers.removeMemberFromOrganizationById` | `destructive` | Remove an organization member or request an organization admin to do it |
| `organizationMembers.setUserAsSSOMemberForOrganization` | `gitbook.api.organizationMembers.setUserAsSSOMemberForOrganization` | `write` | Set a user as an SSO member of an organization |
| `organizationMembers.updateMemberInOrganizationById` | `gitbook.api.organizationMembers.updateMemberInOrganizationById` | `write` | Update an organization member |
| `organizationMembers.updateOrganizationMemberLastSeenAt` | `gitbook.api.organizationMembers.updateOrganizationMemberLastSeenAt` | `write` | Update an organization member last seen at |
| `organizations.createOrganization` | `gitbook.api.organizations.createOrganization` | `destructive` | Create an organization |
| `organizations.deleteOrganizationAgentConversation` | `gitbook.api.organizations.deleteOrganizationAgentConversation` | `destructive` | Delete an agent conversation in an organization |
| `organizations.deleteOrganizationInviteById` | `gitbook.api.organizations.deleteOrganizationInviteById` | `destructive` | Deletes an organization invite. |
| `organizations.getOrganizationAgentInstructions` | `gitbook.api.organizations.getOrganizationAgentInstructions` | `read` | Get Docs agent instructions for an organization |
| `organizations.getOrganizationAuditEvent` | `gitbook.api.organizations.getOrganizationAuditEvent` | `read` | Get an organization audit event |
| `organizations.getOrganizationById` | `gitbook.api.organizations.getOrganizationById` | `read` | Get an organization by its ID |
| `organizations.getOrganizationSubscription` | `gitbook.api.organizations.getOrganizationSubscription` | `read` | Get an organization's subscription |
| `organizations.joinOrganization` | `gitbook.api.organizations.joinOrganization` | `destructive` | Join an organization |
| `organizations.listOrganizationAgentConversations` | `gitbook.api.organizations.listOrganizationAgentConversations` | `read` | List AI agent conversations in an organization |
| `organizations.listOrganizationAuditEventActions` | `gitbook.api.organizations.listOrganizationAuditEventActions` | `read` | List organization audit event actions |
| `organizations.listOrganizationAuditEvents` | `gitbook.api.organizations.listOrganizationAuditEvents` | `read` | List organization audit events |
| `organizations.listOrganizationsForAuthenticatedUser` | `gitbook.api.organizations.listOrganizationsForAuthenticatedUser` | `read` | Get the list of organizations for the currently authenticated user |
| `organizations.listOrganizationStyleguides` | `gitbook.api.organizations.listOrganizationStyleguides` | `read` | List all style guides in an organization |
| `organizations.listStyleguideTemplates` | `gitbook.api.organizations.listStyleguideTemplates` | `read` | List all built-in style guide templates |
| `organizations.provisionOrganizationAgentConversation` | `gitbook.api.organizations.provisionOrganizationAgentConversation` | `write` | Provision an AI agent conversation in an organization |
| `organizations.searchOrganizationContent` | `gitbook.api.organizations.searchOrganizationContent` | `read` | Search content in an organization |
| `organizations.updateOrganizationAgentConversation` | `gitbook.api.organizations.updateOrganizationAgentConversation` | `write` | Update an AI agent conversation in an organization |
| `organizations.updateOrganizationAgentInstructions` | `gitbook.api.organizations.updateOrganizationAgentInstructions` | `write` | Update Docs agent instructions for an organization |
| `organizations.updateOrganizationById` | `gitbook.api.organizations.updateOrganizationById` | `write` | Update an organization |
| `siteAds.updateSiteAdsById` | `gitbook.api.siteAds.updateSiteAdsById` | `write` | Update the advertising settings for a site |
| `siteAgentSettings.getSiteAgentSettingsById` | `gitbook.api.siteAgentSettings.getSiteAgentSettingsById` | `read` | Get the AI agent configuration for a site |
| `siteAgentSettings.updateSiteAgentSettingsById` | `gitbook.api.siteAgentSettings.updateSiteAgentSettingsById` | `write` | Update the AI agent configuration for a site |
| `siteChangeRequests.updateSiteSpaceChangeRequestContent` | `gitbook.api.siteChangeRequests.updateSiteSpaceChangeRequestContent` | `write` | Apply a batch of content changes to a space in a site change request |
| `siteChannels.createSiteChannel` | `gitbook.api.siteChannels.createSiteChannel` | `destructive` | Create a new GitBook Agent channel for a site |
| `siteChannels.deleteSiteChannelById` | `gitbook.api.siteChannels.deleteSiteChannelById` | `destructive` | Delete a GitBook Agent channel from a site |
| `siteChannels.getSiteChannelById` | `gitbook.api.siteChannels.getSiteChannelById` | `read` | Get a GitBook Agent channel for a site by its ID |
| `siteChannels.listSiteChannels` | `gitbook.api.siteChannels.listSiteChannels` | `read` | List all GitBook Agent channels for a site |
| `siteChannels.listSiteChannelScopes` | `gitbook.api.siteChannels.listSiteChannelScopes` | `read` | List available site channel scopes |
| `siteChannels.updateSiteChannelById` | `gitbook.api.siteChannels.updateSiteChannelById` | `destructive` | Update a GitBook Agent channel for a site |
| `siteContext.applySiteFindingAction` | `gitbook.api.siteContext.applySiteFindingAction` | `destructive` | Apply an action to a finding |
| `siteContext.createSiteContextConnection` | `gitbook.api.siteContext.createSiteContextConnection` | `write` | Create a context connection |
| `siteContext.deleteSiteContextConnectionById` | `gitbook.api.siteContext.deleteSiteContextConnectionById` | `destructive` | Delete a context connection |
| `siteContext.deleteSiteTopicFindings` | `gitbook.api.siteContext.deleteSiteTopicFindings` | `destructive` | Delete all documentation issues found under a topic |
| `siteContext.getSiteContextConnectionById` | `gitbook.api.siteContext.getSiteContextConnectionById` | `read` | Get a context connection |
| `siteContext.getSiteContextRecordById` | `gitbook.api.siteContext.getSiteContextRecordById` | `read` | Get a context record |
| `siteContext.getSiteFindingById` | `gitbook.api.siteContext.getSiteFindingById` | `read` | Get details of a single documentation issue |
| `siteContext.getSiteFindingStats` | `gitbook.api.siteContext.getSiteFindingStats` | `read` | Get a summary of documentation issues found on a site |
| `siteContext.getSiteScanById` | `gitbook.api.siteContext.getSiteScanById` | `read` | Get a site scan by ID |
| `siteContext.getSiteTopicById` | `gitbook.api.siteContext.getSiteTopicById` | `read` | Get a topic |
| `siteContext.listChangeRequestsForSiteFinding` | `gitbook.api.siteContext.listChangeRequestsForSiteFinding` | `read` | List content fixes already proposed for a documentation issue |
| `siteContext.listPagesForSiteFinding` | `gitbook.api.siteContext.listPagesForSiteFinding` | `read` | List the pages affected by a documentation issue |
| `siteContext.listQuestionsForSiteFinding` | `gitbook.api.siteContext.listQuestionsForSiteFinding` | `read` | List the Ask-AI questions evidencing a documentation issue |
| `siteContext.listRecordsForSiteFinding` | `gitbook.api.siteContext.listRecordsForSiteFinding` | `read` | List the source content evidencing a documentation issue |
| `siteContext.listSiteContextConnections` | `gitbook.api.siteContext.listSiteContextConnections` | `read` | List all context connections |
| `siteContext.listSiteContextRecords` | `gitbook.api.siteContext.listSiteContextRecords` | `read` | List all context records |
| `siteContext.listSiteFindings` | `gitbook.api.siteContext.listSiteFindings` | `read` | List documentation issues GitBook has found on a site |
| `siteContext.listSiteScans` | `gitbook.api.siteContext.listSiteScans` | `read` | List all site scans |
| `siteContext.listSiteTopics` | `gitbook.api.siteContext.listSiteTopics` | `read` | List all topics |
| `siteContext.syncSiteContextConnection` | `gitbook.api.siteContext.syncSiteContextConnection` | `write` | Trigger a sync for a context connection |
| `siteContext.testSiteContextConnection` | `gitbook.api.siteContext.testSiteContextConnection` | `write` | Test a context connection's stored credentials |
| `siteContext.triggerChangeRequestsForSiteFinding` | `gitbook.api.siteContext.triggerChangeRequestsForSiteFinding` | `destructive` | Fix a documentation issue by generating a change request |
| `siteContext.updateSiteContextConnectionById` | `gitbook.api.siteContext.updateSiteContextConnectionById` | `write` | Update a context connection |
| `siteContext.updateSiteTopicById` | `gitbook.api.siteContext.updateSiteTopicById` | `write` | Update a topic |
| `siteContext.upsertSiteContextRecords` | `gitbook.api.siteContext.upsertSiteContextRecords` | `write` | Create or update context records |
| `siteCustomization.deleteSiteSpaceCustomizationById` | `gitbook.api.siteCustomization.deleteSiteSpaceCustomizationById` | `destructive` | Delete a site space customization settings |
| `siteCustomization.getSiteCustomizationById` | `gitbook.api.siteCustomization.getSiteCustomizationById` | `read` | Get the branding and visual customization settings for a site |
| `siteCustomization.getSiteSpaceCustomizationById` | `gitbook.api.siteCustomization.getSiteSpaceCustomizationById` | `read` | Get the customization overrides for a site space |
| `siteCustomization.overrideSiteSpaceCustomizationById` | `gitbook.api.siteCustomization.overrideSiteSpaceCustomizationById` | `write` | Override branding and customization settings for a specific site space |
| `siteCustomization.updateSiteCustomizationById` | `gitbook.api.siteCustomization.updateSiteCustomizationById` | `write` | Update the branding and visual customization settings for a site |
| `siteCustomization.updateSiteCustomizationMcpById` | `gitbook.api.siteCustomization.updateSiteCustomizationMcpById` | `write` | Set MCP access for a published site |
| `siteExternalLinks.addExternalLinkToSite` | `gitbook.api.siteExternalLinks.addExternalLinkToSite` | `write` | Add an external link to a site's navigation |
| `siteExternalLinks.deleteSiteExternalLinkById` | `gitbook.api.siteExternalLinks.deleteSiteExternalLinkById` | `destructive` | Delete an external link from a site's navigation |
| `siteExternalLinks.updateSiteExternalLinkById` | `gitbook.api.siteExternalLinks.updateSiteExternalLinkById` | `write` | Update an external link in a site's navigation |
| `siteInsights.aggregateSiteEvents` | `gitbook.api.siteInsights.aggregateSiteEvents` | `read` | Query a site's analytics events |
| `siteInsights.listSiteVisitorSegments` | `gitbook.api.siteInsights.listSiteVisitorSegments` | `read` | List a site visitor segments |
| `siteInsights.trackEventsInSiteById` | `gitbook.api.siteInsights.trackEventsInSiteById` | `destructive` | Track site events |
| `siteMcpServers.createSiteMcpServer` | `gitbook.api.siteMcpServers.createSiteMcpServer` | `write` | Add a new MCP server configuration to a site |
| `siteMcpServers.deleteSiteMcpServerById` | `gitbook.api.siteMcpServers.deleteSiteMcpServerById` | `destructive` | Delete a site MCP server |
| `siteMcpServers.getSiteMcpServerById` | `gitbook.api.siteMcpServers.getSiteMcpServerById` | `read` | Get an MCP server configuration for a site by its ID |
| `siteMcpServers.listSiteMcpServers` | `gitbook.api.siteMcpServers.listSiteMcpServers` | `read` | List all MCP servers configured for a site |
| `siteMcpServers.updateSiteMcpServerById` | `gitbook.api.siteMcpServers.updateSiteMcpServerById` | `write` | Update an MCP server configuration for a site |
| `sitePermissions.acceptSiteTeamInvite` | `gitbook.api.sitePermissions.acceptSiteTeamInvite` | `destructive` | Accept a team invitation to a site |
| `sitePermissions.deleteSiteTeamInvite` | `gitbook.api.sitePermissions.deleteSiteTeamInvite` | `destructive` | Decline or cancel a team invitation to a site |
| `sitePermissions.inviteToSite` | `gitbook.api.sitePermissions.inviteToSite` | `destructive` | Invite a user or a team to a site |
| `sitePermissions.listSiteTeamInvites` | `gitbook.api.sitePermissions.listSiteTeamInvites` | `read` | List pending team invitations to a site |
| `sitePermissions.listTeamMembersInSite` | `gitbook.api.sitePermissions.listTeamMembersInSite` | `read` | List the members of a team that has a role on a site |
| `sitePermissions.listTeamPermissionsInSite` | `gitbook.api.sitePermissions.listTeamPermissionsInSite` | `read` | List an org team's permission in a site |
| `sitePermissions.listTeamSiteInvites` | `gitbook.api.sitePermissions.listTeamSiteInvites` | `read` | List pending site invitations for a team |
| `sitePermissions.removeTeamFromSite` | `gitbook.api.sitePermissions.removeTeamFromSite` | `destructive` | Remove an org team from a site |
| `sitePermissions.resendSiteTeamInvite` | `gitbook.api.sitePermissions.resendSiteTeamInvite` | `destructive` | Renew and resend a team invitation to a site |
| `sitePermissions.updateTeamPermissionInSite` | `gitbook.api.sitePermissions.updateTeamPermissionInSite` | `destructive` | Update an org team's permission in a site |
| `sitePreview.getSitePublishingPreviewById` | `gitbook.api.sitePreview.getSitePublishingPreviewById` | `read` | Generate a temporary preview URL for a site's published content |
| `sitePublishingAuth.getSitePublishingAuthById` | `gitbook.api.sitePublishingAuth.getSitePublishingAuthById` | `read` | Get the published content authentication configuration for a site |
| `sitePublishingAuth.regenerateSitePublishingAuthById` | `gitbook.api.sitePublishingAuth.regenerateSitePublishingAuthById` | `destructive` | Regenerate the private key for a site's published content authentication |
| `sitePublishingAuth.updateSitePublishingAuthById` | `gitbook.api.sitePublishingAuth.updateSitePublishingAuthById` | `destructive` | Update the published content authentication configuration for a site |
| `siteQuestions.deleteSiteQuestionById` | `gitbook.api.siteQuestions.deleteSiteQuestionById` | `destructive` | Delete an Ask AI question |
| `siteQuestions.getSiteQuestionAnswerById` | `gitbook.api.siteQuestions.getSiteQuestionAnswerById` | `read` | Get a single Ask AI answer by ID |
| `siteQuestions.getSiteQuestionAnswerThreadById` | `gitbook.api.siteQuestions.getSiteQuestionAnswerThreadById` | `read` | Get the conversation thread for an Ask AI answer |
| `siteQuestions.getSiteQuestionById` | `gitbook.api.siteQuestions.getSiteQuestionById` | `read` | Get a single Ask AI question by ID |
| `siteQuestions.getSiteQuestionStats` | `gitbook.api.siteQuestions.getSiteQuestionStats` | `read` | Get aggregate Ask AI question statistics for a site |
| `siteQuestions.getSiteQuestionTimeline` | `gitbook.api.siteQuestions.getSiteQuestionTimeline` | `read` | Get Ask AI answers over time for a site |
| `siteQuestions.listSiteQuestionAnswers` | `gitbook.api.siteQuestions.listSiteQuestionAnswers` | `read` | List the answers a site's Ask AI assistant generated |
| `siteQuestions.listSiteQuestionAnswerSources` | `gitbook.api.siteQuestions.listSiteQuestionAnswerSources` | `read` | List the documentation sources cited for an answer |
| `siteQuestions.listSiteQuestions` | `gitbook.api.siteQuestions.listSiteQuestions` | `read` | List the questions visitors asked a site's Ask AI assistant |
| `siteQuestions.listSiteQuestionSources` | `gitbook.api.siteQuestions.listSiteQuestionSources` | `read` | List the documentation sources used to answer a question |
| `siteRedirects.bulkUpsertSiteRedirects` | `gitbook.api.siteRedirects.bulkUpsertSiteRedirects` | `destructive` | Create, update, delete, or publish site redirect rules in bulk |
| `siteRedirects.createSiteRedirect` | `gitbook.api.siteRedirects.createSiteRedirect` | `write` | Create a URL redirect rule for a site |
| `siteRedirects.deleteSiteRedirectById` | `gitbook.api.siteRedirects.deleteSiteRedirectById` | `destructive` | Delete a site redirect |
| `siteRedirects.getSiteRedirectBySource` | `gitbook.api.siteRedirects.getSiteRedirectBySource` | `read` | Resolve a site redirect rule by its source path |
| `siteRedirects.listSiteRedirects` | `gitbook.api.siteRedirects.listSiteRedirects` | `read` | List all URL redirect rules configured for a site |
| `siteRedirects.updateSiteRedirectById` | `gitbook.api.siteRedirects.updateSiteRedirectById` | `write` | Update a URL redirect rule for a site |
| `sites.applyTemplateToSite` | `gitbook.api.sites.applyTemplateToSite` | `destructive` | Apply the default documentation template to a site |
| `sites.createSite` | `gitbook.api.sites.createSite` | `write` | Create a new documentation site in an organization |
| `sites.createSiteRevision` | `gitbook.api.sites.createSiteRevision` | `write` | Create a site revision |
| `sites.createSiteStyleguideById` | `gitbook.api.sites.createSiteStyleguideById` | `write` | Create or retrieve the style guide space for a site |
| `sites.createSiteStyleguideRun` | `gitbook.api.sites.createSiteStyleguideRun` | `destructive` | Start a style guide check run for a site |
| `sites.deleteSiteById` | `gitbook.api.sites.deleteSiteById` | `destructive` | Delete a site |
| `sites.getOpenAPISpecChangesInSiteRevision` | `gitbook.api.sites.getOpenAPISpecChangesInSiteRevision` | `read` | Get the changes of an OpenAPI spec at a site revision |
| `sites.getOpenAPISpecContentInSiteRevision` | `gitbook.api.sites.getOpenAPISpecContentInSiteRevision` | `read` | Get the content of an OpenAPI spec at a site revision |
| `sites.getPageByPathInSiteRevision` | `gitbook.api.sites.getPageByPathInSiteRevision` | `read` | Get a page of a space by its path at a site revision |
| `sites.getPageDocumentInSiteRevision` | `gitbook.api.sites.getPageDocumentInSiteRevision` | `read` | Get the document of a page in a space at a site revision |
| `sites.getPageInSiteRevision` | `gitbook.api.sites.getPageInSiteRevision` | `read` | Get a page of a space at a site revision |
| `sites.getPublishedContentSite` | `gitbook.api.sites.getPublishedContentSite` | `read` | Get the full published profile of a site including structure and customization |
| `sites.getReusableContentDocumentInSiteRevision` | `gitbook.api.sites.getReusableContentDocumentInSiteRevision` | `read` | Get the document of a reusable content at a site revision |
| `sites.getRevisionInSiteRevision` | `gitbook.api.sites.getRevisionInSiteRevision` | `read` | Get the content revision of a space at a site revision |
| `sites.getSiteAdaptiveSchema` | `gitbook.api.sites.getSiteAdaptiveSchema` | `read` | Get the visitor attributes JSON schema for an adaptive content site |
| `sites.getSiteById` | `gitbook.api.sites.getSiteById` | `read` | Get a documentation site by its ID |
| `sites.getSiteRevisionById` | `gitbook.api.sites.getSiteRevisionById` | `read` | Get a site revision by its ID |
| `sites.getSiteRevisionChanges` | `gitbook.api.sites.getSiteRevisionChanges` | `read` | Get the changes of a site revision |
| `sites.getSiteSetup` | `gitbook.api.sites.getSiteSetup` | `read` | Get the setup steps of a site |
| `sites.listPageMetaLinksInSiteRevision` | `gitbook.api.sites.listPageMetaLinksInSiteRevision` | `read` | List the meta links of a page at a site revision |
| `sites.listSiteAdaptiveTemplateConditions` | `gitbook.api.sites.listSiteAdaptiveTemplateConditions` | `read` | List condition templates for adaptive content expressions in a site |
| `sites.listSites` | `gitbook.api.sites.listSites` | `read` | List all documentation sites in an organization |
| `sites.listSiteStyleguideRuns` | `gitbook.api.sites.listSiteStyleguideRuns` | `read` | List the style guide check runs of a site |
| `sites.prewarmSiteSearch` | `gitbook.api.sites.prewarmSiteSearch` | `write` | Prewarm a site's search cache |
| `sites.publishSite` | `gitbook.api.sites.publishSite` | `destructive` | Publish a site to make it publicly accessible |
| `sites.searchSiteContent` | `gitbook.api.sites.searchSiteContent` | `read` | Full-text search across all content in a site |
| `sites.sortSiteStructure` | `gitbook.api.sites.sortSiteStructure` | `write` | Move a site structure item to a new position |
| `sites.unpublishSite` | `gitbook.api.sites.unpublishSite` | `destructive` | Take a site offline by unpublishing it |
| `sites.updateSiteAdaptiveSchema` | `gitbook.api.sites.updateSiteAdaptiveSchema` | `write` | Update the visitor attributes JSON schema for an adaptive content site |
| `sites.updateSiteById` | `gitbook.api.sites.updateSiteById` | `write` | Update the properties of a documentation site |
| `siteSectionGroups.addSectionGroupToSite` | `gitbook.api.siteSectionGroups.addSectionGroupToSite` | `write` | Add a section group to a site's navigation structure |
| `siteSectionGroups.deleteSiteSectionGroupById` | `gitbook.api.siteSectionGroups.deleteSiteSectionGroupById` | `destructive` | Delete a site section group |
| `siteSectionGroups.listSiteSectionGroups` | `gitbook.api.siteSectionGroups.listSiteSectionGroups` | `read` | List all section groups in a site's navigation structure |
| `siteSectionGroups.updateSiteSectionGroupById` | `gitbook.api.siteSectionGroups.updateSiteSectionGroupById` | `write` | Update a section group in a site's navigation structure |
| `siteSections.addSectionToSite` | `gitbook.api.siteSections.addSectionToSite` | `write` | Add a new navigation section to a site backed by a space |
| `siteSections.deleteSiteSectionById` | `gitbook.api.siteSections.deleteSiteSectionById` | `destructive` | Delete a site section |
| `siteSections.listSiteSections` | `gitbook.api.siteSections.listSiteSections` | `read` | List all navigation sections in a site |
| `siteSections.updateSiteSectionById` | `gitbook.api.siteSections.updateSiteSectionById` | `write` | Update a navigation section in a site |
| `siteShareLinks.createSiteShareLink` | `gitbook.api.siteShareLinks.createSiteShareLink` | `write` | Create a private share link for a site |
| `siteShareLinks.deleteSiteShareLinkById` | `gitbook.api.siteShareLinks.deleteSiteShareLinkById` | `destructive` | Deletes a share link |
| `siteShareLinks.listSiteShareLinks` | `gitbook.api.siteShareLinks.listSiteShareLinks` | `read` | List all private share links for a site |
| `siteShareLinks.updateSiteShareLinkById` | `gitbook.api.siteShareLinks.updateSiteShareLinkById` | `write` | Update a private share link for a site |
| `siteSpaces.addSpaceToSite` | `gitbook.api.siteSpaces.addSpaceToSite` | `write` | Add a space to a site as a content source |
| `siteSpaces.deleteSiteSpaceById` | `gitbook.api.siteSpaces.deleteSiteSpaceById` | `destructive` | Delete a site space |
| `siteSpaces.duplicateSiteSpace` | `gitbook.api.siteSpaces.duplicateSiteSpace` | `write` | Duplicate a space in a site |
| `siteSpaces.listSiteSpaces` | `gitbook.api.siteSpaces.listSiteSpaces` | `read` | List all spaces linked to a site as content sources |
| `siteSpaces.updateSiteSpaceById` | `gitbook.api.siteSpaces.updateSiteSpaceById` | `write` | Update a space linked to a site |
| `siteStructure.getSiteStructure` | `gitbook.api.siteStructure.getSiteStructure` | `read` | Get the full navigation structure of a site |
| `siteUsers.listPermissionsAggregateInSite` | `gitbook.api.siteUsers.listPermissionsAggregateInSite` | `read` | List all sites users permissions |
| `siteUsers.listUserPermissionsInSite` | `gitbook.api.siteUsers.listUserPermissionsInSite` | `read` | List site user permissions |
| `siteUsers.removeUserFromSite` | `gitbook.api.siteUsers.removeUserFromSite` | `destructive` | Remove a site user |
| `siteUsers.updateUserPermissionInSite` | `gitbook.api.siteUsers.updateUserPermissionInSite` | `destructive` | Update site user permissions |
| `spaceComment.listCommentRepliesInSpace` | `gitbook.api.spaceComment.listCommentRepliesInSpace` | `read` | List all replies to a comment in a space |
| `spaceComments.deleteCommentInSpace` | `gitbook.api.spaceComments.deleteCommentInSpace` | `destructive` | Delete a space comment |
| `spaceComments.deleteCommentReplyInSpace` | `gitbook.api.spaceComments.deleteCommentReplyInSpace` | `destructive` | Delete a space comment reply |
| `spaceComments.getCommentInSpace` | `gitbook.api.spaceComments.getCommentInSpace` | `read` | Get a single comment from a space by its ID |
| `spaceComments.getCommentReplyInSpace` | `gitbook.api.spaceComments.getCommentReplyInSpace` | `read` | Get a single reply to a space comment by its ID |
| `spaceComments.listCommentersInSpace` | `gitbook.api.spaceComments.listCommentersInSpace` | `read` | List all users who have posted comments in a space |
| `spaceComments.listCommentsInSpace` | `gitbook.api.spaceComments.listCommentsInSpace` | `read` | List all top-level comments posted on a space |
| `spaceComments.postCommentInSpace` | `gitbook.api.spaceComments.postCommentInSpace` | `destructive` | Post a new comment on a space or a specific page |
| `spaceComments.postCommentReplyInSpace` | `gitbook.api.spaceComments.postCommentReplyInSpace` | `destructive` | Post a reply to an existing space comment |
| `spaceComments.updateCommentInSpace` | `gitbook.api.spaceComments.updateCommentInSpace` | `destructive` | Update the body or status of a space comment |
| `spaceComments.updateCommentReplyInSpace` | `gitbook.api.spaceComments.updateCommentReplyInSpace` | `destructive` | Update the body of a reply to a space comment |
| `spaceContent.applyTemplateToSpace` | `gitbook.api.spaceContent.applyTemplateToSpace` | `destructive` | Apply a content template to populate a space with initial pages |
| `spaceContent.getComputedDocument` | `gitbook.api.spaceContent.getComputedDocument` | `read` | Compute and render a document from a structured content source |
| `spaceContent.getComputedRevision` | `gitbook.api.spaceContent.getComputedRevision` | `read` | Compute and render a full revision from a structured content source |
| `spaceContent.getCurrentRevision` | `gitbook.api.spaceContent.getCurrentRevision` | `read` | Get the current published content revision of a space |
| `spaceContent.getDocumentById` | `gitbook.api.spaceContent.getDocumentById` | `read` | Get a raw document from a space by its document ID |
| `spaceContent.getFileById` | `gitbook.api.spaceContent.getFileById` | `read` | Get a specific uploaded file from a space by its ID |
| `spaceContent.getFileInRevisionById` | `gitbook.api.spaceContent.getFileInRevisionById` | `read` | Get a specific file from a space revision by its file ID |
| `spaceContent.getPageById` | `gitbook.api.spaceContent.getPageById` | `read` | Get a single page from a space by its ID |
| `spaceContent.getPageByPath` | `gitbook.api.spaceContent.getPageByPath` | `read` | Get a page from a space by its URL path |
| `spaceContent.getPageDocumentInRevisionById` | `gitbook.api.spaceContent.getPageDocumentInRevisionById` | `read` | Get the raw document body of a page in a historical revision |
| `spaceContent.getPageInRevisionById` | `gitbook.api.spaceContent.getPageInRevisionById` | `read` | Get a page from a specific historical revision by its page ID |
| `spaceContent.getPageInRevisionByPath` | `gitbook.api.spaceContent.getPageInRevisionByPath` | `read` | Get a page from a specific historical revision by its URL path |
| `spaceContent.getReusableContentById` | `gitbook.api.spaceContent.getReusableContentById` | `read` | Get a reusable content block from a space by its ID |
| `spaceContent.getReusableContentDocumentInRevisionById` | `gitbook.api.spaceContent.getReusableContentDocumentInRevisionById` | `read` | Get the document body of a reusable content block in a historical revision |
| `spaceContent.getReusableContentInRevisionById` | `gitbook.api.spaceContent.getReusableContentInRevisionById` | `read` | Get a reusable content block from a historical revision by its ID |
| `spaceContent.getRevisionById` | `gitbook.api.spaceContent.getRevisionById` | `read` | Get a specific historical revision of a space |
| `spaceContent.getRevisionSemanticChanges` | `gitbook.api.spaceContent.getRevisionSemanticChanges` | `read` | Get semantic content changes introduced by a revision |
| `spaceContent.getSpacePDF` | `gitbook.api.spaceContent.getSpacePDF` | `read` | Get a temporary URL to download a space or page as PDF |
| `spaceContent.listFiles` | `gitbook.api.spaceContent.listFiles` | `read` | List all uploaded files and assets in a space |
| `spaceContent.listFilesInRevisionById` | `gitbook.api.spaceContent.listFilesInRevisionById` | `read` | List all files (images, assets) in a specific space revision |
| `spaceContent.listPages` | `gitbook.api.spaceContent.listPages` | `read` | List all pages in a space with their hierarchy and metadata |
| `spaceContent.listPagesInRevisionById` | `gitbook.api.spaceContent.listPagesInRevisionById` | `read` | List all pages in a specific historical revision of a space |
| `spaceContent.listRevisionPageMetaLinks` | `gitbook.api.spaceContent.listRevisionPageMetaLinks` | `read` | List all meta links (prev/next navigation) for a page in a revision |
| `spaceContent.listSpacePageMetaLinks` | `gitbook.api.spaceContent.listSpacePageMetaLinks` | `read` | Get navigation metadata links for a page (previous, next, parent) |
| `spaceContent.listTags` | `gitbook.api.spaceContent.listTags` | `read` | List the tags of a space's published content |
| `spaceContent.searchSpaceContent` | `gitbook.api.spaceContent.searchSpaceContent` | `read` | Full-text search across all pages in a space |
| `spaceEmbeds.getEmbedByUrlInSpace` | `gitbook.api.spaceEmbeds.getEmbedByUrlInSpace` | `read` | Resolve a URL to an oEmbed object within a space |
| `spaceGit.exportToGitRepository` | `gitbook.api.spaceGit.exportToGitRepository` | `destructive` | Push space content to a connected Git repository |
| `spaceGit.getSpaceGitInfo` | `gitbook.api.spaceGit.getSpaceGitInfo` | `read` | Get the Git Sync configuration and status for a space |
| `spaceGit.importGitRepository` | `gitbook.api.spaceGit.importGitRepository` | `destructive` | Pull content into a space from a connected Git repository |
| `spaceIntegrations.listSpaceIntegrations` | `gitbook.api.spaceIntegrations.listSpaceIntegrations` | `read` | List all third-party integrations enabled on a space |
| `spaceIntegrations.listSpaceIntegrationsBlocks` | `gitbook.api.spaceIntegrations.listSpaceIntegrationsBlocks` | `read` | List all custom content blocks provided by integrations in a space |
| `spacePermissions.getUserPermissionInContent` | `gitbook.api.spacePermissions.getUserPermissionInContent` | `read` | Explain a member's content access |
| `spacePermissions.inviteToSpace` | `gitbook.api.spacePermissions.inviteToSpace` | `destructive` | Invite a user or a team to a space |
| `spacePermissions.listContentOverridesForMember` | `gitbook.api.spacePermissions.listContentOverridesForMember` | `read` | List a member's content access differences |
| `spacePermissions.listMembersInSpace` | `gitbook.api.spacePermissions.listMembersInSpace` | `read` | List the organization members who can access a space |
| `spacePermissions.listPermissionsAggregateInCollection` | `gitbook.api.spacePermissions.listPermissionsAggregateInCollection` | `read` | List all collections users permissions |
| `spacePermissions.listPermissionsAggregateInSpace` | `gitbook.api.spacePermissions.listPermissionsAggregateInSpace` | `read` | List all space users permissions |
| `spacePermissions.listTeamPermissionsInSpace` | `gitbook.api.spacePermissions.listTeamPermissionsInSpace` | `read` | List an org team's permission in a space |
| `spacePermissions.listUserPermissionsInSpace` | `gitbook.api.spacePermissions.listUserPermissionsInSpace` | `read` | List space user permissions |
| `spacePermissions.removeTeamFromSpace` | `gitbook.api.spacePermissions.removeTeamFromSpace` | `destructive` | Remove an org team from a space |
| `spacePermissions.removeUserFromSpace` | `gitbook.api.spacePermissions.removeUserFromSpace` | `destructive` | Remove a space user |
| `spacePermissions.updateTeamPermissionInSpace` | `gitbook.api.spacePermissions.updateTeamPermissionInSpace` | `destructive` | Update an org team's permission in a space |
| `spacePermissions.updateUserPermissionInSpace` | `gitbook.api.spacePermissions.updateUserPermissionInSpace` | `destructive` | Update space user permissions |
| `spaces.createSpace` | `gitbook.api.spaces.createSpace` | `write` | Create a new documentation space in an organization |
| `spaces.deleteSpaceById` | `gitbook.api.spaces.deleteSpaceById` | `destructive` | Delete a space |
| `spaces.duplicateSpace` | `gitbook.api.spaces.duplicateSpace` | `write` | Create a full copy of a space |
| `spaces.getSpaceById` | `gitbook.api.spaces.getSpaceById` | `read` | Get full details of a space by its ID |
| `spaces.listSpacesInOrganizationById` | `gitbook.api.spaces.listSpacesInOrganizationById` | `read` | List all spaces in an organization |
| `spaces.moveSpace` | `gitbook.api.spaces.moveSpace` | `write` | Move a space to a different collection or position |
| `spaces.restoreSpace` | `gitbook.api.spaces.restoreSpace` | `destructive` | Restore a recently deleted space from the trash |
| `spaces.updateSpaceById` | `gitbook.api.spaces.updateSpaceById` | `write` | Update a space's title, icon, or settings |
| `sso.createOrganizationSAMLProvider` | `gitbook.api.sso.createOrganizationSAMLProvider` | `write` | Create a new SAML provider |
| `sso.deleteOrganizationSAMLProvider` | `gitbook.api.sso.deleteOrganizationSAMLProvider` | `destructive` | Delete a SAML provider |
| `sso.getOrganizationSAMLProviderById` | `gitbook.api.sso.getOrganizationSAMLProviderById` | `read` | Get a SAML provider by its ID |
| `sso.listSAMLProvidersInOrganizationById` | `gitbook.api.sso.listSAMLProvidersInOrganizationById` | `read` | List all SAML providers |
| `sso.listSSOProviderLoginsInOrganization` | `gitbook.api.sso.listSSOProviderLoginsInOrganization` | `read` | List all SSO provider login infos |
| `sso.updateOrganizationSAMLProvider` | `gitbook.api.sso.updateOrganizationSAMLProvider` | `write` | Update a SAML provider |
| `storage.createSpaceStorageUpload` | `gitbook.api.storage.createSpaceStorageUpload` | `write` | Create a signed URL to upload a file to a space |
| `subdomains.getSubdomain` | `gitbook.api.subdomains.getSubdomain` | `read` | Get a subdomain |
| `system.getApiInformation` | `gitbook.api.system.getApiInformation` | `read` | Get API information |
| `teamMembers.addMemberToOrganizationTeamById` | `gitbook.api.teamMembers.addMemberToOrganizationTeamById` | `write` | Add a team member |
| `teamMembers.deleteMemberFromOrganizationTeamById` | `gitbook.api.teamMembers.deleteMemberFromOrganizationTeamById` | `destructive` | Delete a team member |
| `teamMembers.listTeamMembersInOrganizationById` | `gitbook.api.teamMembers.listTeamMembersInOrganizationById` | `read` | List all team members |
| `teamMembers.updateMembersInOrganizationTeam` | `gitbook.api.teamMembers.updateMembersInOrganizationTeam` | `write` | Updates members of a team |
| `teams.createOrganizationTeam` | `gitbook.api.teams.createOrganizationTeam` | `write` | Create a team |
| `teams.getTeamInOrganizationById` | `gitbook.api.teams.getTeamInOrganizationById` | `read` | Get a team |
| `teams.listTeamsInOrganizationById` | `gitbook.api.teams.listTeamsInOrganizationById` | `read` | List all teams |
| `teams.removeTeamFromOrganizationById` | `gitbook.api.teams.removeTeamFromOrganizationById` | `destructive` | Delete a team |
| `teams.updateTeamInOrganizationById` | `gitbook.api.teams.updateTeamInOrganizationById` | `write` | Update a team |
| `translations.createTranslation` | `gitbook.api.translations.createTranslation` | `write` | Create a translation |
| `translations.deleteTranslation` | `gitbook.api.translations.deleteTranslation` | `destructive` | Delete a translation |
| `translations.getTranslation` | `gitbook.api.translations.getTranslation` | `read` | Get a translation by its ID |
| `translations.listTranslations` | `gitbook.api.translations.listTranslations` | `read` | List all the translations |
| `translations.runTranslation` | `gitbook.api.translations.runTranslation` | `destructive` | Run a translation again |
| `translations.updateTranslation` | `gitbook.api.translations.updateTranslation` | `write` | Update a translation |
| `urls.getContentByUrl` | `gitbook.api.urls.getContentByUrl` | `read` | Resolve a URL to a content (space, collection, page) |
| `urls.getEmbedByUrl` | `gitbook.api.urls.getEmbedByUrl` | `read` | Resolve a URL to an embed |
| `urls.resolvePublishedContentByUrl` | `gitbook.api.urls.resolvePublishedContentByUrl` | `read` | Resolve a URL of a published content. |
| `users.getAuthenticatedUser` | `gitbook.api.users.getAuthenticatedUser` | `read` | Get profile of authenticated user |
| `users.getUserById` | `gitbook.api.users.getUserById` | `read` | Get a user by its ID |
| `users.updateUserById` | `gitbook.api.users.updateUserById` | `write` | Update a user by its ID |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gitbook

## License

Apache-2.0
