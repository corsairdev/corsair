# @corsair-dev/productlane

Productlane API v2 integration for Corsair. Each operation validates its request and response against the official route contract.

## Install

```bash
pnpm add @corsair-dev/productlane
```

## Authentication

Create a v2 API key in Productlane under **Settings â†’ Integrations â†’ API**, then connect it as the plugin API key. Productlane requires `Authorization: Bearer <token>` on every API request. Keys are scoped; grant only the read/write/admin scopes required by the operations you call. Productlane removed API v1 on November 20, 2026; this plugin targets only `https://productlane.com/api/v2`. The v2 scopes documented by Productlane are `threads:read`, `threads:write`, `messages:write`, `comments:write`, `contacts:read`, `contacts:write`, `companies:read`, `companies:write`, `changelogs:read`, `changelogs:write`, `docs:read`, `docs:write`, `tags:read`, `tags:write`, `snippets:read`, `snippets:write`, `portal:read`, `projects:read`, `projects:write`, `issues:read`, `issues:write`, and `admin`; `admin` is required for member and webhook management.

## Pagination and limits

List operations use opaque cursor pagination (`limit`, `cursor`) and return `{ data, page: { cursor, has_more, limit } }` where documented. The shared pagination contract defaults to 50 rows and permits at most 200; cursors must be passed through unchanged. Productlane documents 1,000 GET requests/minute and 60 writes/minute per key, with a 2Ã— burst over 10 seconds. HTTP 429 responses include `Retry-After`; the plugin preserves it and performs bounded endpoint-level retries. 5xx retries are restricted to reads.

## Operations

The route column is relative to `https://productlane.com/api/v2`. Every row links to its official Productlane v2 contract.

| Operation | Method | Route | Official contract |
|---|---|---|---|
| `agent.acceptAnAgentRecommendation` | `POST` | `/agent/recommendations/{id}/accept` | [Productlane API](https://productlane.com/docs/api/agent/accept-an-agent-recommendation) |
| `agent.declineAnAgentRecommendation` | `POST` | `/agent/recommendations/{id}/decline` | [Productlane API](https://productlane.com/docs/api/agent/decline-an-agent-recommendation) |
| `agent.getAnAgentRecommendation` | `GET` | `/agent/recommendations/{id}` | [Productlane API](https://productlane.com/docs/api/agent/get-an-agent-recommendation) |
| `agent.listAgentRecommendations` | `GET` | `/agent/recommendations` | [Productlane API](https://productlane.com/docs/api/agent/list-agent-recommendations) |
| `billing.cancelTheSubscription` | `POST` | `/billing/cancel` | [Productlane API](https://productlane.com/docs/api/billing/cancel-the-subscription) |
| `billing.getSubscription` | `GET` | `/billing/subscription` | [Productlane API](https://productlane.com/docs/api/billing/get-subscription) |
| `billing.listInvoices` | `GET` | `/billing/invoices` | [Productlane API](https://productlane.com/docs/api/billing/list-invoices) |
| `billing.resumeACancellingSubscription` | `POST` | `/billing/resume` | [Productlane API](https://productlane.com/docs/api/billing/resume-a-cancelling-subscription) |
| `changelogs.createAChangelogTag` | `POST` | `/changelog-tags` | [Productlane API](https://productlane.com/docs/api/changelogs/create-a-changelog-tag) |
| `changelogs.createChangelog` | `POST` | `/changelogs` | [Productlane API](https://productlane.com/docs/api/changelogs/create-changelog) |
| `changelogs.deleteAChangelogTag` | `DELETE` | `/changelog-tags/{id}` | [Productlane API](https://productlane.com/docs/api/changelogs/delete-a-changelog-tag) |
| `changelogs.deleteChangelog` | `DELETE` | `/changelogs/{id}` | [Productlane API](https://productlane.com/docs/api/changelogs/delete-changelog) |
| `changelogs.getChangelog` | `GET` | `/changelogs/{id}` | [Productlane API](https://productlane.com/docs/api/changelogs/get-changelog) |
| `changelogs.listChangelogTags` | `GET` | `/changelog-tags` | [Productlane API](https://productlane.com/docs/api/changelogs/list-changelog-tags) |
| `changelogs.listChangelogs` | `GET` | `/changelogs` | [Productlane API](https://productlane.com/docs/api/changelogs/list-changelogs) |
| `changelogs.sendAChangelogBroadcast` | `POST` | `/changelogs/{id}/broadcast` | [Productlane API](https://productlane.com/docs/api/changelogs/send-a-changelog-broadcast) |
| `changelogs.translateAChangelog` | `POST` | `/changelogs/{id}/translate` | [Productlane API](https://productlane.com/docs/api/changelogs/translate-a-changelog) |
| `changelogs.updateAChangelogTag` | `PATCH` | `/changelog-tags/{id}` | [Productlane API](https://productlane.com/docs/api/changelogs/update-a-changelog-tag) |
| `changelogs.updateChangelog` | `PATCH` | `/changelogs/{id}` | [Productlane API](https://productlane.com/docs/api/changelogs/update-changelog) |
| `codingAgent.getCodingAgentRun` | `GET` | `/coding-agent/runs/{id}` | [Productlane API](https://productlane.com/docs/api/coding-agent/get-coding-agent-run) |
| `codingAgent.listCodingAgentRuns` | `GET` | `/coding-agent/runs` | [Productlane API](https://productlane.com/docs/api/coding-agent/list-coding-agent-runs) |
| `codingAgent.sendAFollowUpToACodingAgentRun` | `POST` | `/coding-agent/runs/{id}/follow-up` | [Productlane API](https://productlane.com/docs/api/coding-agent/send-a-follow-up-to-a-coding-agent-run) |
| `codingAgent.startACodingAgentRun` | `POST` | `/coding-agent/runs` | [Productlane API](https://productlane.com/docs/api/coding-agent/start-a-coding-agent-run) |
| `codingAgent.stopACodingAgentRun` | `POST` | `/coding-agent/runs/{id}/stop` | [Productlane API](https://productlane.com/docs/api/coding-agent/stop-a-coding-agent-run) |
| `companies.createCompany` | `POST` | `/companies` | [Productlane API](https://productlane.com/docs/api/companies/create-company) |
| `companies.deleteCompany` | `DELETE` | `/companies/{id}` | [Productlane API](https://productlane.com/docs/api/companies/delete-company) |
| `companies.getCompany` | `GET` | `/companies/{id}` | [Productlane API](https://productlane.com/docs/api/companies/get-company) |
| `companies.getLinearCustomerOptions` | `GET` | `/companies/linear-options` | [Productlane API](https://productlane.com/docs/api/companies/get-linear-customer-options) |
| `companies.listCompanies` | `GET` | `/companies` | [Productlane API](https://productlane.com/docs/api/companies/list-companies) |
| `companies.mergeACompanyIntoAnother` | `POST` | `/companies/{id}/merge` | [Productlane API](https://productlane.com/docs/api/companies/merge-a-company-into-another) |
| `companies.updateCompany` | `PATCH` | `/companies/{id}` | [Productlane API](https://productlane.com/docs/api/companies/update-company) |
| `contacts.addAContactToACompany` | `POST` | `/contacts/{id}/companies` | [Productlane API](https://productlane.com/docs/api/contacts/add-a-contact-to-a-company) |
| `contacts.blockASender` | `POST` | `/contacts/blocked-senders` | [Productlane API](https://productlane.com/docs/api/contacts/block-a-sender) |
| `contacts.createContact` | `POST` | `/contacts` | [Productlane API](https://productlane.com/docs/api/contacts/create-contact) |
| `contacts.deleteContact` | `DELETE` | `/contacts/{id}` | [Productlane API](https://productlane.com/docs/api/contacts/delete-contact) |
| `contacts.getContact` | `GET` | `/contacts/{id}` | [Productlane API](https://productlane.com/docs/api/contacts/get-contact) |
| `contacts.listBlockedSenders` | `GET` | `/contacts/blocked-senders` | [Productlane API](https://productlane.com/docs/api/contacts/list-blocked-senders) |
| `contacts.listContactCompanies` | `GET` | `/contacts/{id}/companies` | [Productlane API](https://productlane.com/docs/api/contacts/list-contact-companies) |
| `contacts.listContactIssues` | `GET` | `/contacts/{id}/issues` | [Productlane API](https://productlane.com/docs/api/contacts/list-contact-issues) |
| `contacts.listContactProjects` | `GET` | `/contacts/{id}/projects` | [Productlane API](https://productlane.com/docs/api/contacts/list-contact-projects) |
| `contacts.listContacts` | `GET` | `/contacts` | [Productlane API](https://productlane.com/docs/api/contacts/list-contacts) |
| `contacts.removeAContactFromACompany` | `DELETE` | `/contacts/{id}/companies/{company_id}` | [Productlane API](https://productlane.com/docs/api/contacts/remove-a-contact-from-a-company) |
| `contacts.unblockASender` | `DELETE` | `/contacts/blocked-senders/{id}` | [Productlane API](https://productlane.com/docs/api/contacts/unblock-a-sender) |
| `contacts.updateContact` | `PATCH` | `/contacts/{id}` | [Productlane API](https://productlane.com/docs/api/contacts/update-contact) |
| `docs.acceptDocsDraft` | `POST` | `/docs/drafts/{id}/accept` | [Productlane API](https://productlane.com/docs/api/docs/accept-docs-draft) |
| `docs.createDocsArticle` | `POST` | `/docs/articles` | [Productlane API](https://productlane.com/docs/api/docs/create-docs-article) |
| `docs.createDocsDraft` | `POST` | `/docs/drafts` | [Productlane API](https://productlane.com/docs/api/docs/create-docs-draft) |
| `docs.createDocsGroup` | `POST` | `/docs/groups` | [Productlane API](https://productlane.com/docs/api/docs/create-docs-group) |
| `docs.createDocsTab` | `POST` | `/docs/tabs` | [Productlane API](https://productlane.com/docs/api/docs/create-docs-tab) |
| `docs.declineDocsDraft` | `POST` | `/docs/drafts/{id}/decline` | [Productlane API](https://productlane.com/docs/api/docs/decline-docs-draft) |
| `docs.deleteDocsArticle` | `DELETE` | `/docs/articles/{id}` | [Productlane API](https://productlane.com/docs/api/docs/delete-docs-article) |
| `docs.deleteDocsGroup` | `DELETE` | `/docs/groups/{id}` | [Productlane API](https://productlane.com/docs/api/docs/delete-docs-group) |
| `docs.deleteDocsTab` | `DELETE` | `/docs/tabs/{id}` | [Productlane API](https://productlane.com/docs/api/docs/delete-docs-tab) |
| `docs.getDocsArticle` | `GET` | `/docs/articles/{id}` | [Productlane API](https://productlane.com/docs/api/docs/get-docs-article) |
| `docs.getDocsDraft` | `GET` | `/docs/drafts/{id}` | [Productlane API](https://productlane.com/docs/api/docs/get-docs-draft) |
| `docs.getDocsGroup` | `GET` | `/docs/groups/{id}` | [Productlane API](https://productlane.com/docs/api/docs/get-docs-group) |
| `docs.getDocsTab` | `GET` | `/docs/tabs/{id}` | [Productlane API](https://productlane.com/docs/api/docs/get-docs-tab) |
| `docs.listDocsArticles` | `GET` | `/docs/articles` | [Productlane API](https://productlane.com/docs/api/docs/list-docs-articles) |
| `docs.listDocsDrafts` | `GET` | `/docs/drafts` | [Productlane API](https://productlane.com/docs/api/docs/list-docs-drafts) |
| `docs.listDocsGroups` | `GET` | `/docs/groups` | [Productlane API](https://productlane.com/docs/api/docs/list-docs-groups) |
| `docs.listDocsTabs` | `GET` | `/docs/tabs` | [Productlane API](https://productlane.com/docs/api/docs/list-docs-tabs) |
| `docs.moveArticlesToAGroup` | `POST` | `/docs/articles/move` | [Productlane API](https://productlane.com/docs/api/docs/move-articles-to-a-group) |
| `docs.searchDocsArticles` | `GET` | `/docs/articles/search` | [Productlane API](https://productlane.com/docs/api/docs/search-docs-articles) |
| `docs.syncApiReference` | `POST` | `/docs/tabs/{id}/sync` | [Productlane API](https://productlane.com/docs/api/docs/sync-api-reference) |
| `docs.translateAHelpCenterArticle` | `POST` | `/docs/articles/{id}/translate` | [Productlane API](https://productlane.com/docs/api/docs/translate-a-help-center-article) |
| `docs.updateDocsArticle` | `PATCH` | `/docs/articles/{id}` | [Productlane API](https://productlane.com/docs/api/docs/update-docs-article) |
| `docs.updateDocsGroup` | `PATCH` | `/docs/groups/{id}` | [Productlane API](https://productlane.com/docs/api/docs/update-docs-group) |
| `docs.updateDocsTab` | `PATCH` | `/docs/tabs/{id}` | [Productlane API](https://productlane.com/docs/api/docs/update-docs-tab) |
| `files.importAFile` | `POST` | `/files/import` | [Productlane API](https://productlane.com/docs/api/files/import-a-file) |
| `integrations.disconnectAnIntegration` | `DELETE` | `/integrations/{name}` | [Productlane API](https://productlane.com/docs/api/integrations/disconnect-an-integration) |
| `integrations.getCursorCloudSettings` | `GET` | `/integrations/cursor` | [Productlane API](https://productlane.com/docs/api/integrations/get-cursor-cloud-settings) |
| `integrations.getGithubConnection` | `GET` | `/integrations/github` | [Productlane API](https://productlane.com/docs/api/integrations/get-github-connection) |
| `integrations.getLinearConnection` | `GET` | `/integrations/linear` | [Productlane API](https://productlane.com/docs/api/integrations/get-linear-connection) |
| `integrations.listLinearTeamMembers` | `GET` | `/integrations/linear/members` | [Productlane API](https://productlane.com/docs/api/integrations/list-linear-team-members) |
| `integrations.listLinearTeams` | `GET` | `/integrations/linear/teams` | [Productlane API](https://productlane.com/docs/api/integrations/list-linear-teams) |
| `integrations.updateCursorCloudSettings` | `PATCH` | `/integrations/cursor` | [Productlane API](https://productlane.com/docs/api/integrations/update-cursor-cloud-settings) |
| `issues.createIssue` | `POST` | `/issues` | [Productlane API](https://productlane.com/docs/api/issues/create-issue) |
| `issues.deleteIssue` | `DELETE` | `/issues/{id}` | [Productlane API](https://productlane.com/docs/api/issues/delete-issue) |
| `issues.getIssue` | `GET` | `/issues/{id}` | [Productlane API](https://productlane.com/docs/api/issues/get-issue) |
| `issues.listIssues` | `GET` | `/issues` | [Productlane API](https://productlane.com/docs/api/issues/list-issues) |
| `issues.listWorkflows` | `GET` | `/issues/workflow-states` | [Productlane API](https://productlane.com/docs/api/issues/list-workflows) |
| `issues.updateIssue` | `PATCH` | `/issues/{id}` | [Productlane API](https://productlane.com/docs/api/issues/update-issue) |
| `members.cancelAPendingInvite` | `DELETE` | `/members/invites/{id}` | [Productlane API](https://productlane.com/docs/api/members/cancel-a-pending-invite) |
| `members.changeAMemberSRole` | `PATCH` | `/members/{user_id}` | [Productlane API](https://productlane.com/docs/api/members/change-a-member-s-role) |
| `members.inviteAMember` | `POST` | `/members/invites` | [Productlane API](https://productlane.com/docs/api/members/invite-a-member) |
| `members.listMembers` | `GET` | `/members` | [Productlane API](https://productlane.com/docs/api/members/list-members) |
| `members.listPendingInvites` | `GET` | `/members/invites` | [Productlane API](https://productlane.com/docs/api/members/list-pending-invites) |
| `members.removeAMember` | `DELETE` | `/members/{user_id}` | [Productlane API](https://productlane.com/docs/api/members/remove-a-member) |
| `meta.getAuthenticatedIdentity` | `GET` | `/me` | [Productlane API](https://productlane.com/docs/api/meta/get-authenticated-identity) |
| `portal.createAPortalInstance` | `POST` | `/portal/instances` | [Productlane API](https://productlane.com/docs/api/portal/create-a-portal-instance) |
| `portal.deleteAPortalInstance` | `DELETE` | `/portal/instances/{id}` | [Productlane API](https://productlane.com/docs/api/portal/delete-a-portal-instance) |
| `portal.getAPortalInstance` | `GET` | `/portal/instances/{id}` | [Productlane API](https://productlane.com/docs/api/portal/get-a-portal-instance) |
| `portal.getTheCustomerPortalViewForAContact` | `GET` | `/portal/customer-portal` | [Productlane API](https://productlane.com/docs/api/portal/get-the-customer-portal-view-for-a-contact) |
| `portal.getThePublicRoadmap` | `GET` | `/portal/roadmap` | [Productlane API](https://productlane.com/docs/api/portal/get-the-public-roadmap) |
| `portal.listPortalInstances` | `GET` | `/portal/instances` | [Productlane API](https://productlane.com/docs/api/portal/list-portal-instances) |
| `portal.moveRoadmapItemsToAnotherPortal` | `POST` | `/portal/instances/{id}/move-items` | [Productlane API](https://productlane.com/docs/api/portal/move-roadmap-items-to-another-portal) |
| `portal.updateAPortalInstance` | `PATCH` | `/portal/instances/{id}` | [Productlane API](https://productlane.com/docs/api/portal/update-a-portal-instance) |
| `projects.createProject` | `POST` | `/projects` | [Productlane API](https://productlane.com/docs/api/projects/create-project) |
| `projects.deleteProject` | `DELETE` | `/projects/{id}` | [Productlane API](https://productlane.com/docs/api/projects/delete-project) |
| `projects.getProject` | `GET` | `/projects/{id}` | [Productlane API](https://productlane.com/docs/api/projects/get-project) |
| `projects.listProjects` | `GET` | `/projects` | [Productlane API](https://productlane.com/docs/api/projects/list-projects) |
| `projects.listStatuses` | `GET` | `/projects/statuses` | [Productlane API](https://productlane.com/docs/api/projects/list-statuses) |
| `projects.updateProject` | `PATCH` | `/projects/{id}` | [Productlane API](https://productlane.com/docs/api/projects/update-project) |
| `reporting.getAiParticipationAndResolutionRate` | `GET` | `/reporting/ai-involvement` | [Productlane API](https://productlane.com/docs/api/reporting/get-ai-participation-and-resolution-rate) |
| `reporting.getAiSpendAndLimits` | `GET` | `/reporting/ai-spend` | [Productlane API](https://productlane.com/docs/api/reporting/get-ai-spend-and-limits) |
| `reporting.getConversationCountsByTag` | `GET` | `/reporting/tags` | [Productlane API](https://productlane.com/docs/api/reporting/get-conversation-counts-by-tag) |
| `reporting.getConversationVolume` | `GET` | `/reporting/conversations` | [Productlane API](https://productlane.com/docs/api/reporting/get-conversation-volume) |
| `reporting.getPerMemberConversationCounts` | `GET` | `/reporting/team` | [Productlane API](https://productlane.com/docs/api/reporting/get-per-member-conversation-counts) |
| `reporting.getResponseAndResolutionTimes` | `GET` | `/reporting/response-times` | [Productlane API](https://productlane.com/docs/api/reporting/get-response-and-resolution-times) |
| `settings.createApiKey` | `POST` | `/settings/api-keys` | [Productlane API](https://productlane.com/docs/api/settings/create-api-key) |
| `settings.createCustomConnector` | `POST` | `/settings/custom-connectors` | [Productlane API](https://productlane.com/docs/api/settings/create-custom-connector) |
| `settings.deleteAllowedEmailDomain` | `DELETE` | `/settings/allowed-email-domains/{id}` | [Productlane API](https://productlane.com/docs/api/settings/delete-allowed-email-domain) |
| `settings.deleteCustomConnector` | `DELETE` | `/settings/custom-connectors/{id}` | [Productlane API](https://productlane.com/docs/api/settings/delete-custom-connector) |
| `settings.deleteWebhook` | `DELETE` | `/settings/webhooks/{id}` | [Productlane API](https://productlane.com/docs/api/settings/delete-webhook) |
| `settings.getAiAgentSettings` | `GET` | `/settings/ai-agent` | [Productlane API](https://productlane.com/docs/api/settings/get-ai-agent-settings) |
| `settings.getCustomConnector` | `GET` | `/settings/custom-connectors/{id}` | [Productlane API](https://productlane.com/docs/api/settings/get-custom-connector) |
| `settings.getSsoSettings` | `GET` | `/settings/sso` | [Productlane API](https://productlane.com/docs/api/settings/get-sso-settings) |
| `settings.getWidgetSettings` | `GET` | `/settings/widget` | [Productlane API](https://productlane.com/docs/api/settings/get-widget-settings) |
| `settings.getWorkspaceSettings` | `GET` | `/settings/workspace` | [Productlane API](https://productlane.com/docs/api/settings/get-workspace-settings) |
| `settings.listAllowedEmailDomains` | `GET` | `/settings/allowed-email-domains` | [Productlane API](https://productlane.com/docs/api/settings/list-allowed-email-domains) |
| `settings.listApiKeys` | `GET` | `/settings/api-keys` | [Productlane API](https://productlane.com/docs/api/settings/list-api-keys) |
| `settings.listCustomConnectorTools` | `GET` | `/settings/custom-connectors/{id}/tools` | [Productlane API](https://productlane.com/docs/api/settings/list-custom-connector-tools) |
| `settings.listCustomConnectors` | `GET` | `/settings/custom-connectors` | [Productlane API](https://productlane.com/docs/api/settings/list-custom-connectors) |
| `settings.listEmailAddresses` | `GET` | `/settings/email-addresses` | [Productlane API](https://productlane.com/docs/api/settings/list-email-addresses) |
| `settings.listIntegrationConnections` | `GET` | `/settings/integrations` | [Productlane API](https://productlane.com/docs/api/settings/list-integration-connections) |
| `settings.listWebhooks` | `GET` | `/settings/webhooks` | [Productlane API](https://productlane.com/docs/api/settings/list-webhooks) |
| `settings.removeTheCustomDomain` | `DELETE` | `/settings/custom-domain` | [Productlane API](https://productlane.com/docs/api/settings/remove-the-custom-domain) |
| `settings.revokeApiKey` | `POST` | `/settings/api-keys/{id}/revoke` | [Productlane API](https://productlane.com/docs/api/settings/revoke-api-key) |
| `settings.rotateTheSsoSecret` | `POST` | `/settings/sso/rotate-secret` | [Productlane API](https://productlane.com/docs/api/settings/rotate-the-sso-secret) |
| `settings.rotateWebhookSigningSecret` | `POST` | `/settings/webhooks/{id}/rotate-secret` | [Productlane API](https://productlane.com/docs/api/settings/rotate-webhook-signing-secret) |
| `settings.setCustomConnectorToolPolicy` | `PUT` | `/settings/custom-connectors/{id}/tool-policy` | [Productlane API](https://productlane.com/docs/api/settings/set-custom-connector-tool-policy) |
| `settings.setTheCustomDomain` | `PUT` | `/settings/custom-domain` | [Productlane API](https://productlane.com/docs/api/settings/set-the-custom-domain) |
| `settings.updateAiAgentSettings` | `PATCH` | `/settings/ai-agent` | [Productlane API](https://productlane.com/docs/api/settings/update-ai-agent-settings) |
| `settings.updateCustomConnector` | `PATCH` | `/settings/custom-connectors/{id}` | [Productlane API](https://productlane.com/docs/api/settings/update-custom-connector) |
| `settings.updateEmailAddressSettings` | `PATCH` | `/settings/email-addresses/{id}` | [Productlane API](https://productlane.com/docs/api/settings/update-email-address-settings) |
| `settings.updateSsoSettings` | `PATCH` | `/settings/sso` | [Productlane API](https://productlane.com/docs/api/settings/update-sso-settings) |
| `settings.updateWebhook` | `PATCH` | `/settings/webhooks/{id}` | [Productlane API](https://productlane.com/docs/api/settings/update-webhook) |
| `settings.updateWidgetSettings` | `PATCH` | `/settings/widget` | [Productlane API](https://productlane.com/docs/api/settings/update-widget-settings) |
| `settings.updateWorkspaceSettings` | `PATCH` | `/settings/workspace` | [Productlane API](https://productlane.com/docs/api/settings/update-workspace-settings) |
| `snippets.createSnippet` | `POST` | `/snippets` | [Productlane API](https://productlane.com/docs/api/snippets/create-snippet) |
| `snippets.deleteSnippet` | `DELETE` | `/snippets/{id}` | [Productlane API](https://productlane.com/docs/api/snippets/delete-snippet) |
| `snippets.getSnippet` | `GET` | `/snippets/{id}` | [Productlane API](https://productlane.com/docs/api/snippets/get-snippet) |
| `snippets.listSnippetFolders` | `GET` | `/snippets/folders` | [Productlane API](https://productlane.com/docs/api/snippets/list-snippet-folders) |
| `snippets.listSnippets` | `GET` | `/snippets` | [Productlane API](https://productlane.com/docs/api/snippets/list-snippets) |
| `snippets.updateSnippet` | `PATCH` | `/snippets/{id}` | [Productlane API](https://productlane.com/docs/api/snippets/update-snippet) |
| `tags.createTagGroup` | `POST` | `/tags/groups` | [Productlane API](https://productlane.com/docs/api/tags/create-tag-group) |
| `tags.createTag` | `POST` | `/tags` | [Productlane API](https://productlane.com/docs/api/tags/create-tag) |
| `tags.deleteTagGroup` | `DELETE` | `/tags/groups/{id}` | [Productlane API](https://productlane.com/docs/api/tags/delete-tag-group) |
| `tags.deleteTag` | `DELETE` | `/tags/{id}` | [Productlane API](https://productlane.com/docs/api/tags/delete-tag) |
| `tags.getTagGroup` | `GET` | `/tags/groups/{id}` | [Productlane API](https://productlane.com/docs/api/tags/get-tag-group) |
| `tags.getTag` | `GET` | `/tags/{id}` | [Productlane API](https://productlane.com/docs/api/tags/get-tag) |
| `tags.listTagGroups` | `GET` | `/tags/groups` | [Productlane API](https://productlane.com/docs/api/tags/list-tag-groups) |
| `tags.listTags` | `GET` | `/tags` | [Productlane API](https://productlane.com/docs/api/tags/list-tags) |
| `tags.updateTagGroup` | `PATCH` | `/tags/groups/{id}` | [Productlane API](https://productlane.com/docs/api/tags/update-tag-group) |
| `tags.updateTag` | `PATCH` | `/tags/{id}` | [Productlane API](https://productlane.com/docs/api/tags/update-tag) |
| `threads.createATimelineEvent` | `POST` | `/threads/{thread_id}/activities` | [Productlane API](https://productlane.com/docs/api/threads/create-a-timeline-event) |
| `threads.createThread` | `POST` | `/threads` | [Productlane API](https://productlane.com/docs/api/threads/create-thread) |
| `threads.deleteAnInternalComment` | `DELETE` | `/threads/{thread_id}/comments/{comment_id}` | [Productlane API](https://productlane.com/docs/api/threads/delete-an-internal-comment) |
| `threads.deleteThread` | `DELETE` | `/threads/{id}` | [Productlane API](https://productlane.com/docs/api/threads/delete-thread) |
| `threads.deleteThreadsInBulk` | `POST` | `/threads/bulk-delete` | [Productlane API](https://productlane.com/docs/api/threads/delete-threads-in-bulk) |
| `threads.getThreadContext` | `GET` | `/threads/{thread_id}/context` | [Productlane API](https://productlane.com/docs/api/threads/get-thread-context) |
| `threads.getThread` | `GET` | `/threads/{id}` | [Productlane API](https://productlane.com/docs/api/threads/get-thread) |
| `threads.linkThreadToIssuesOrProjects` | `POST` | `/threads/{thread_id}/customer-needs` | [Productlane API](https://productlane.com/docs/api/threads/link-thread-to-issues-or-projects) |
| `threads.listInternalComments` | `GET` | `/threads/{thread_id}/comments` | [Productlane API](https://productlane.com/docs/api/threads/list-internal-comments) |
| `threads.listThreadMessages` | `GET` | `/threads/{thread_id}/messages` | [Productlane API](https://productlane.com/docs/api/threads/list-thread-messages) |
| `threads.listThreads` | `GET` | `/threads` | [Productlane API](https://productlane.com/docs/api/threads/list-threads) |
| `threads.listTimelineEvents` | `GET` | `/threads/{thread_id}/activities` | [Productlane API](https://productlane.com/docs/api/threads/list-timeline-events) |
| `threads.postAnInternalComment` | `POST` | `/threads/{thread_id}/comments` | [Productlane API](https://productlane.com/docs/api/threads/post-an-internal-comment) |
| `threads.sendAMessage` | `POST` | `/threads/{thread_id}/messages` | [Productlane API](https://productlane.com/docs/api/threads/send-a-message) |
| `threads.updateAnInternalComment` | `PATCH` | `/threads/{thread_id}/comments/{comment_id}` | [Productlane API](https://productlane.com/docs/api/threads/update-an-internal-comment) |
| `threads.updateThread` | `PATCH` | `/threads/{id}` | [Productlane API](https://productlane.com/docs/api/threads/update-thread) |
| `threads.updateThreadsInBulk` | `POST` | `/threads/bulk-update` | [Productlane API](https://productlane.com/docs/api/threads/update-threads-in-bulk) |

## Scope and exclusions

- The 172 REST operations linked above are implemented with strict Zod request validation, documented response schemas, and per-operation risk metadata.
- The 50 documented inbound webhook event payloads are intentionally excluded: this plugin registers no webhook receiver, as requested.
- Pagination documentation is inconsistent: the shared guide says every list is cursor-paginated, but the per-operation pages for `billing.listInvoices`, `changelogs.listChangelogTags`, `codingAgent.listCodingAgentRuns`, `contacts.listContactCompanies`, `docs.listDocsGroups`, `docs.listDocsTabs`, `integrations.listLinearTeamMembers`, `integrations.listLinearTeams`, `issues.listWorkflows`, `portal.listPortalInstances`, `projects.listStatuses`, `settings.listAllowedEmailDomains`, `settings.listApiKeys`, `settings.listCustomConnectorTools`, `settings.listCustomConnectors`, `settings.listEmailAddresses`, `settings.listIntegrationConnections`, `settings.listWebhooks` omit `cursor` and/or the `page` response envelope. This plugin follows those individual contracts and does not invent pagination; pagination for these 18 operations remains unverified.
- Legacy API v1 is excluded; Productlane states that v1 was removed on November 20, 2026.
- `POST /files` multipart upload is mentioned as an alternative in the file-import page, but the official reference publishes no multipart field or success-response contract. It is not guessed or implemented. The documented JSON `POST /files/import` route is included.
- API key management and other workspace/admin routes are included where Productlane publishes complete contracts; their required scopes remain enforced by Productlane.

## Errors

Productlane error responses use `{ error: { code, message, details?, request_id } }` and include `X-Request-Id`. Documented codes include `validation_failed`, `unauthenticated`, `scope_required`, `forbidden`, `not_found`, `conflict`, `unsupported_key_version`, `api_v1_removed`, `unprocessable`, `rate_limited`, `upstream_unavailable`, and `internal_error`. HTTP status and `Retry-After` are preserved for Corsair error handling; propagated error bodies and request values are stripped for privacy. See the [official error contract](https://productlane.com/docs/api/introduction/errors) and [rate limits](https://productlane.com/docs/api/introduction/rate-limits).

## Privacy

Endpoint logs contain operation ids and completion status only. Propagated API errors preserve HTTP status and retry/rate-limit metadata while omitting request bodies, query values, path values, and provider response bodies; the safe error message retains the documented error code and request id when available.

## Live smoke test

Set `PRODUCTLANE_API_KEY` to a valid Productlane v2 key, then run `pnpm --dir packages/productlane test:live`. The read-only smoke calls `GET /me`; it skips when no key is configured.

## License

Apache-2.0
