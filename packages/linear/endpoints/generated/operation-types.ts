// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
import type {
	LinearAgentActivityCreateInput,
	LinearAgentActivityFilterInput,
	LinearAgentSessionCreateOnCommentInput,
	LinearAgentSessionCreateOnIssueInput,
	LinearAgentSessionUpdateExternalUrlInput,
	LinearAgentSessionUpdateInput,
	LinearAgentSkillCreateInput,
	LinearAgentSkillFilterInput,
	LinearAgentSkillUpdateInput,
	LinearAirbyteConfigurationInput,
	LinearAttachmentCreateInput,
	LinearAttachmentFilterInput,
	LinearAttachmentUpdateInput,
	LinearAuditEntryFilterInput,
	LinearCandidateRepositoryInput,
	LinearCommentFilterInput,
	LinearContactCreateInput,
	LinearCustomerCreateInput,
	LinearCustomerFilterInput,
	LinearCustomerNeedCreateFromAttachmentInput,
	LinearCustomerNeedCreateInput,
	LinearCustomerNeedFilterInput,
	LinearCustomerNeedUpdateInput,
	LinearCustomerSortInput,
	LinearCustomerStatusCreateInput,
	LinearCustomerStatusUpdateInput,
	LinearCustomerTierCreateInput,
	LinearCustomerTierUpdateInput,
	LinearCustomerUpdateInput,
	LinearCustomerUpsertInput,
	LinearCustomViewCreateInput,
	LinearCustomViewFilterInput,
	LinearCustomViewSortInput,
	LinearCustomViewUpdateInput,
	LinearCycleShiftAllInput,
	LinearCycleUpdateInput,
	LinearDependencyPackageInput,
	LinearDocumentCreateInput,
	LinearDocumentFilterInput,
	LinearDocumentShareRole,
	LinearDocumentSortInput,
	LinearDocumentUpdateInput,
	LinearEmailIntakeAddressCreateInput,
	LinearEmailIntakeAddressUpdateInput,
	LinearEmojiCreateInput,
	LinearEmojiFilterInput,
	LinearEmojiSortInput,
	LinearEntityExternalLinkCreateInput,
	LinearEntityExternalLinkUpdateInput,
	LinearExternalSyncService,
	LinearFavoriteCreateInput,
	LinearFavoriteUpdateInput,
	LinearGitAutomationStateCreateInput,
	LinearGitAutomationStateUpdateInput,
	LinearGitAutomationTargetBranchCreateInput,
	LinearGitAutomationTargetBranchUpdateInput,
	LinearGitLinkKind,
	LinearInboxNotificationUpdateInput,
	LinearInheritanceEntityMappingInput,
	LinearInitiativeCreateInput,
	LinearInitiativeFilterInput,
	LinearInitiativeLabelCreateInput,
	LinearInitiativeLabelFilterInput,
	LinearInitiativeLabelUpdateInput,
	LinearInitiativeRelationCreateInput,
	LinearInitiativeRelationUpdateInput,
	LinearInitiativeSortInput,
	LinearInitiativeToProjectCreateInput,
	LinearInitiativeToProjectUpdateInput,
	LinearInitiativeUpdateCreateInput,
	LinearInitiativeUpdateFilterInput,
	LinearInitiativeUpdateInput,
	LinearInitiativeUpdateUpdateInput,
	LinearIntegrationRequestInput,
	LinearIntegrationsSettingsCreateInput,
	LinearIntegrationsSettingsUpdateInput,
	LinearIntegrationTemplateCreateInput,
	LinearIssueBatchCreateInput,
	LinearIssueFilterInput,
	LinearIssueImportUpdateInput,
	LinearIssueLabelCreateInput,
	LinearIssueLabelUpdateInput,
	LinearIssueRelationUpdateInput,
	LinearIssueToReleaseCreateInput,
	LinearIssueUpdateInput,
	LinearJiraProjectBatchMigrateInput,
	LinearJiraProjectFilterInput,
	LinearJsonValue,
	LinearNotificationCategory,
	LinearNotificationChannel,
	LinearNotificationEntityInput,
	LinearNotificationFilterInput,
	LinearNotificationSubscriptionCreateInput,
	LinearNotificationSubscriptionUpdateInput,
	LinearNotificationUpdateInput,
	LinearOAuthApplicationCreateInput,
	LinearOAuthApplicationUpdateInput,
	LinearOrganizationInviteCreateInput,
	LinearOrganizationInviteUpdateInput,
	LinearOrganizationQuotaFilterInput,
	LinearOrganizationStartTrialInput,
	LinearOrganizationUpdateInput,
	LinearPaginationOrderBy,
	LinearProjectLabelCreateInput,
	LinearProjectLabelFilterInput,
	LinearProjectLabelUpdateInput,
	LinearProjectMilestoneCreateInput,
	LinearProjectMilestoneFilterInput,
	LinearProjectMilestoneMoveInput,
	LinearProjectMilestoneUpdateInput,
	LinearProjectRelationCreateInput,
	LinearProjectRelationUpdateInput,
	LinearProjectStatusCreateInput,
	LinearProjectStatusUpdateInput,
	LinearProjectUpdateCreateInput,
	LinearProjectUpdateFilterInput,
	LinearProjectUpdateUpdateInput,
	LinearReactionCreateInput,
	LinearReleaseCompleteInput,
	LinearReleaseCreateInput,
	LinearReleaseFilterInput,
	LinearReleaseNoteCreateInput,
	LinearReleaseNoteFilterInput,
	LinearReleaseNoteUpdateInput,
	LinearReleasePipelineCreateInput,
	LinearReleasePipelineFilterInput,
	LinearReleasePipelineSortInput,
	LinearReleasePipelineUpdateInput,
	LinearReleaseSortInput,
	LinearReleaseStageCreateInput,
	LinearReleaseStageFilterInput,
	LinearReleaseStageUpdateInput,
	LinearReleaseSyncInput,
	LinearReleaseUpdateByPipelineInput,
	LinearReleaseUpdateInput,
	LinearSemanticSearchFiltersInput,
	LinearSemanticSearchResultType,
	LinearTeamCreateInput,
	LinearTeamFilterInput,
	LinearTeamMembershipCreateInput,
	LinearTeamMembershipUpdateInput,
	LinearTeamUpdateInput,
	LinearTemplateCreateInput,
	LinearTemplateFilterInput,
	LinearTemplateUpdateInput,
	LinearTimeScheduleCreateInput,
	LinearTimeScheduleUpdateInput,
	LinearTriageResponsibilityCreateInput,
	LinearTriageResponsibilityUpdateInput,
	LinearUsageAlertFilterInput,
	LinearUserFlagType,
	LinearUserFlagUpdateOperation,
	LinearUserRoleType,
	LinearUserSettingsUpdateInput,
	LinearUserUpdateInput,
	LinearViewPreferencesCreateInput,
	LinearViewPreferencesUpdateInput,
	LinearViewType,
	LinearWebhookCreateInput,
	LinearWebhookUpdateInput,
	LinearWorkflowStateCreateInput,
	LinearWorkflowStateUpdateInput,
} from './operation-input-types';
import type {
	LinearAgentActivity,
	LinearAgentActivityConnection,
	LinearAgentActivityPayload,
	LinearAgentSession,
	LinearAgentSessionConnection,
	LinearAgentSessionPayload,
	LinearAgentSkill,
	LinearAgentSkillConnection,
	LinearAgentSkillPayload,
	LinearApplication,
	LinearArchivedIntegrationPayload,
	LinearAttachment,
	LinearAttachmentConnection,
	LinearAttachmentPayload,
	LinearAttachmentSourcesPayload,
	LinearAuditEntryConnection,
	LinearAuditEntryType,
	LinearAuthenticationSessionResponse,
	LinearComment,
	LinearCommentConnection,
	LinearCommentPayload,
	LinearContactPayload,
	LinearCreateCsvExportReportPayload,
	LinearCustomer,
	LinearCustomerConnection,
	LinearCustomerNeed,
	LinearCustomerNeedArchivePayload,
	LinearCustomerNeedConnection,
	LinearCustomerNeedPayload,
	LinearCustomerNeedUpdatePayload,
	LinearCustomerPayload,
	LinearCustomerStatus,
	LinearCustomerStatusConnection,
	LinearCustomerStatusPayload,
	LinearCustomerTier,
	LinearCustomerTierConnection,
	LinearCustomerTierPayload,
	LinearCustomView,
	LinearCustomViewConnection,
	LinearCustomViewHasSubscribersPayload,
	LinearCustomViewPayload,
	LinearCycle,
	LinearCycleArchivePayload,
	LinearCyclePayload,
	LinearDeletePayload,
	LinearDependencyPackageMetadataResult,
	LinearDocument,
	LinearDocumentArchivePayload,
	LinearDocumentConnection,
	LinearDocumentContentHistoryPayload,
	LinearDocumentPayload,
	LinearDocumentSearchPayload,
	LinearEmailIntakeAddress,
	LinearEmailIntakeAddressConnection,
	LinearEmailIntakeAddressPayload,
	LinearEmailIntakeAddressRefreshSesDomainStatusPayload,
	LinearEmoji,
	LinearEmojiConnection,
	LinearEmojiPayload,
	LinearEntityExternalLink,
	LinearEntityExternalLinkPayload,
	LinearExternalUser,
	LinearExternalUserConnection,
	LinearFavorite,
	LinearFavoriteConnection,
	LinearFavoritePayload,
	LinearFileUploadDeletePayload,
	LinearFrontAttachmentPayload,
	LinearGitAutomationStatePayload,
	LinearGitAutomationTargetBranchPayload,
	LinearGitHubCommitIntegrationPayload,
	LinearGitHubEnterpriseServerInstallVerificationPayload,
	LinearGitHubEnterpriseServerPayload,
	LinearGitLabIntegrationCreatePayload,
	LinearGitLabTestConnectionPayload,
	LinearImageUploadFromUrlPayload,
	LinearInboxNotificationUpdatePayload,
	LinearInitiative,
	LinearInitiativeArchivePayload,
	LinearInitiativeConnection,
	LinearInitiativeFilterSuggestionPayload,
	LinearInitiativeLabel,
	LinearInitiativeLabelConnection,
	LinearInitiativeLabelPayload,
	LinearInitiativePayload,
	LinearInitiativeRelation,
	LinearInitiativeRelationConnection,
	LinearInitiativeRelationPayload,
	LinearInitiativeToProject,
	LinearInitiativeToProjectConnection,
	LinearInitiativeToProjectPayload,
	LinearInitiativeUpdate,
	LinearInitiativeUpdateArchivePayload,
	LinearInitiativeUpdateConnection,
	LinearInitiativeUpdatePayload,
	LinearInitiativeUpdateReminderPayload,
	LinearIntegration,
	LinearIntegrationConnection,
	LinearIntegrationGithubRemoveCodeAccessPayload,
	LinearIntegrationHasScopesPayload,
	LinearIntegrationPayload,
	LinearIntegrationRequestPayload,
	LinearIntegrationSlackWorkspaceNamePayload,
	LinearIntegrationsSettings,
	LinearIntegrationsSettingsPayload,
	LinearIntegrationTemplate,
	LinearIntegrationTemplateConnection,
	LinearIntegrationTemplatePayload,
	LinearIssue,
	LinearIssueArchivePayload,
	LinearIssueBatchPayload,
	LinearIssueConnection,
	LinearIssueFilterSuggestionPayload,
	LinearIssueImportCheckPayload,
	LinearIssueImportDeletePayload,
	LinearIssueImportJqlCheckPayload,
	LinearIssueImportPayload,
	LinearIssueImportSyncCheckPayload,
	LinearIssueLabel,
	LinearIssueLabelPayload,
	LinearIssuePayload,
	LinearIssuePriorityValue,
	LinearIssueRelation,
	LinearIssueRelationConnection,
	LinearIssueRelationPayload,
	LinearIssueSearchPayload,
	LinearIssueTitleSuggestionFromCustomerRequestPayload,
	LinearIssueToRelease,
	LinearIssueToReleaseConnection,
	LinearIssueToReleasePayload,
	LinearJiraProject,
	LinearJiraProjectBatchMigratePayload,
	LinearJiraProjectConnection,
	LinearNotification,
	LinearNotificationArchivePayload,
	LinearNotificationBatchActionPayload,
	LinearNotificationConnection,
	LinearNotificationPayload,
	LinearNotificationSubscription,
	LinearNotificationSubscriptionConnection,
	LinearNotificationSubscriptionPayload,
	LinearOAuthApplication,
	LinearOAuthApplicationArchivePayload,
	LinearOAuthApplicationCodingSessionTrustedSource,
	LinearOAuthApplicationCreatePayload,
	LinearOAuthApplicationPayload,
	LinearOAuthApplicationRotateSecretPayload,
	LinearOAuthApplicationRotateWebhookSecretPayload,
	LinearOrganization,
	LinearOrganizationExistsPayload,
	LinearOrganizationInvite,
	LinearOrganizationInviteConnection,
	LinearOrganizationInviteDetailsPayload,
	LinearOrganizationInvitePayload,
	LinearOrganizationPayload,
	LinearOrganizationQuotaConnection,
	LinearOrganizationStartTrialPayload,
	LinearProjectArchivePayload,
	LinearProjectFilterSuggestionPayload,
	LinearProjectLabel,
	LinearProjectLabelConnection,
	LinearProjectLabelPayload,
	LinearProjectMilestone,
	LinearProjectMilestoneConnection,
	LinearProjectMilestoneMovePayload,
	LinearProjectMilestonePayload,
	LinearProjectPayload,
	LinearProjectRelation,
	LinearProjectRelationConnection,
	LinearProjectRelationPayload,
	LinearProjectSearchPayload,
	LinearProjectStatus,
	LinearProjectStatusArchivePayload,
	LinearProjectStatusConnection,
	LinearProjectStatusPayload,
	LinearProjectUpdate,
	LinearProjectUpdateArchivePayload,
	LinearProjectUpdateConnection,
	LinearProjectUpdatePayload,
	LinearProjectUpdateReminderPayload,
	LinearRateLimitPayload,
	LinearReactionPayload,
	LinearRelease,
	LinearReleaseArchivePayload,
	LinearReleaseConnection,
	LinearReleaseNote,
	LinearReleaseNoteConnection,
	LinearReleaseNotePayload,
	LinearReleasePayload,
	LinearReleasePipeline,
	LinearReleasePipelineArchivePayload,
	LinearReleasePipelineConnection,
	LinearReleasePipelinePayload,
	LinearReleaseStage,
	LinearReleaseStageArchivePayload,
	LinearReleaseStageConnection,
	LinearReleaseStagePayload,
	LinearRepositorySuggestionsPayload,
	LinearSemanticSearchPayload,
	LinearSlaConfiguration,
	LinearTeamArchivePayload,
	LinearTeamConnection,
	LinearTeamMembership,
	LinearTeamMembershipConnection,
	LinearTeamMembershipPayload,
	LinearTeamPayload,
	LinearTemplate,
	LinearTemplatePayload,
	LinearTimeSchedule,
	LinearTimeScheduleConnection,
	LinearTimeSchedulePayload,
	LinearTriageResponsibility,
	LinearTriageResponsibilityConnection,
	LinearTriageResponsibilityPayload,
	LinearUploadPayload,
	LinearUsageAlert,
	LinearUsageAlertConnection,
	LinearUser,
	LinearUserAdminPayload,
	LinearUserPayload,
	LinearUserSettings,
	LinearUserSettingsFlagPayload,
	LinearUserSettingsFlagsResetPayload,
	LinearUserSettingsPayload,
	LinearViewPreferences,
	LinearViewPreferencesPayload,
	LinearWebhook,
	LinearWebhookConnection,
	LinearWebhookPayload,
	LinearWebhookRotateSecretPayload,
	LinearWorkflowState,
	LinearWorkflowStateArchivePayload,
	LinearWorkflowStatePayload,
} from './operation-output-types';

export type { LinearJsonValue } from './operation-input-types';

export const LINEAR_OPERATION_IDS = [
	'agentActivities.create',
	'agentActivities.get',
	'agentActivities.list',
	'agentSessions.createOnComment',
	'agentSessions.createOnIssue',
	'agentSessions.get',
	'agentSessions.list',
	'agentSessions.update',
	'agentSessions.updateExternalUrl',
	'agentSkills.create',
	'agentSkills.delete',
	'agentSkills.get',
	'agentSkills.list',
	'agentSkills.update',
	'applications.info',
	'attachments.create',
	'attachments.delete',
	'attachments.get',
	'attachments.linkDiscord',
	'attachments.linkFront',
	'attachments.linkGitHubIssue',
	'attachments.linkGitHubPr',
	'attachments.linkGitLabMr',
	'attachments.linkIntercom',
	'attachments.linkJiraIssue',
	'attachments.linkSalesforce',
	'attachments.linkSlack',
	'attachments.linkUrl',
	'attachments.linkZendesk',
	'attachments.list',
	'attachments.listForUrl',
	'attachments.sources',
	'attachments.syncToSlack',
	'attachments.update',
	'auditEntries.list',
	'auditEntries.listTypes',
	'comments.get',
	'comments.listAll',
	'comments.resolve',
	'comments.unresolve',
	'contacts.create',
	'customViews.create',
	'customViews.delete',
	'customViews.get',
	'customViews.hasSubscribers',
	'customViews.list',
	'customViews.update',
	'customerNeeds.archive',
	'customerNeeds.create',
	'customerNeeds.createFromAttachment',
	'customerNeeds.delete',
	'customerNeeds.get',
	'customerNeeds.list',
	'customerNeeds.unarchive',
	'customerNeeds.update',
	'customerStatuses.create',
	'customerStatuses.delete',
	'customerStatuses.get',
	'customerStatuses.list',
	'customerStatuses.update',
	'customerTiers.create',
	'customerTiers.delete',
	'customerTiers.get',
	'customerTiers.list',
	'customerTiers.update',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.merge',
	'customers.unsync',
	'customers.update',
	'customers.upsert',
	'cycles.archive',
	'cycles.get',
	'cycles.shiftAll',
	'cycles.startUpcomingCycleToday',
	'cycles.update',
	'dependencyPackages.metadata',
	'documents.contentHistory',
	'documents.create',
	'documents.delete',
	'documents.get',
	'documents.list',
	'documents.search',
	'documents.share',
	'documents.unarchive',
	'documents.unshare',
	'documents.update',
	'documents.updateGeneralAccess',
	'documents.updateWorkspaceAccess',
	'emailIntakeAddresses.create',
	'emailIntakeAddresses.delete',
	'emailIntakeAddresses.get',
	'emailIntakeAddresses.list',
	'emailIntakeAddresses.refreshSesDomainStatus',
	'emailIntakeAddresses.rotate',
	'emailIntakeAddresses.update',
	'emojis.create',
	'emojis.delete',
	'emojis.get',
	'emojis.list',
	'entityExternalLinks.create',
	'entityExternalLinks.delete',
	'entityExternalLinks.get',
	'entityExternalLinks.update',
	'externalUsers.get',
	'externalUsers.list',
	'favorites.create',
	'favorites.delete',
	'favorites.get',
	'favorites.list',
	'favorites.update',
	'files.dangerouslyDelete',
	'files.upload',
	'files.uploadImageFromUrl',
	'files.uploadImport',
	'gitAutomationStates.create',
	'gitAutomationStates.delete',
	'gitAutomationStates.update',
	'gitAutomationTargetBranches.create',
	'gitAutomationTargetBranches.delete',
	'gitAutomationTargetBranches.update',
	'initiativeLabels.create',
	'initiativeLabels.delete',
	'initiativeLabels.get',
	'initiativeLabels.list',
	'initiativeLabels.restore',
	'initiativeLabels.retire',
	'initiativeLabels.update',
	'initiativeRelations.create',
	'initiativeRelations.delete',
	'initiativeRelations.get',
	'initiativeRelations.list',
	'initiativeRelations.update',
	'initiativeToProjects.create',
	'initiativeToProjects.delete',
	'initiativeToProjects.get',
	'initiativeToProjects.list',
	'initiativeToProjects.update',
	'initiativeUpdates.archive',
	'initiativeUpdates.create',
	'initiativeUpdates.get',
	'initiativeUpdates.list',
	'initiativeUpdates.unarchive',
	'initiativeUpdates.update',
	'initiatives.addLabel',
	'initiatives.archive',
	'initiatives.create',
	'initiatives.createUpdateReminder',
	'initiatives.delete',
	'initiatives.filterSuggestion',
	'initiatives.get',
	'initiatives.list',
	'initiatives.removeLabel',
	'initiatives.unarchive',
	'initiatives.update',
	'integrationTemplates.create',
	'integrationTemplates.delete',
	'integrationTemplates.get',
	'integrationTemplates.list',
	'integrations.archive',
	'integrations.connectAirbyte',
	'integrations.connectGitHubEnterpriseServer',
	'integrations.connectGitlab',
	'integrations.connectJiraPersonal',
	'integrations.connectZendesk',
	'integrations.delete',
	'integrations.get',
	'integrations.githubCommitCreate',
	'integrations.githubImportRefresh',
	'integrations.githubRemoveCodeAccess',
	'integrations.gitlabRotate',
	'integrations.gitlabTestConnection',
	'integrations.gitlabUpdateRotationSettings',
	'integrations.gitlabUpdateToken',
	'integrations.hasScopes',
	'integrations.intercomDelete',
	'integrations.list',
	'integrations.listArchived',
	'integrations.refreshGoogleSheetsData',
	'integrations.request',
	'integrations.slackOrAsksUpdateSlackTeamName',
	'integrations.verifyGitHubEnterpriseServerInstallation',
	'integrationsSettings.create',
	'integrationsSettings.get',
	'integrationsSettings.update',
	'issueImports.checkCsv',
	'issueImports.checkJql',
	'issueImports.checkSync',
	'issueImports.createAsana',
	'issueImports.createClubhouse',
	'issueImports.createCsvJira',
	'issueImports.createGithub',
	'issueImports.createJira',
	'issueImports.delete',
	'issueImports.process',
	'issueImports.update',
	'issueLabels.create',
	'issueLabels.delete',
	'issueLabels.get',
	'issueLabels.restore',
	'issueLabels.retire',
	'issueLabels.update',
	'issueRelations.delete',
	'issueRelations.get',
	'issueRelations.listAll',
	'issueRelations.update',
	'issueToReleases.create',
	'issueToReleases.delete',
	'issueToReleases.deleteByIssueAndRelease',
	'issueToReleases.get',
	'issueToReleases.list',
	'issues.addLabel',
	'issues.archive',
	'issues.batchCreate',
	'issues.batchUpdate',
	'issues.createCsvExport',
	'issues.externalSyncDisable',
	'issues.filterSuggestion',
	'issues.findByBranchName',
	'issues.listByFigmaFileKey',
	'issues.priorityValues',
	'issues.removeLabel',
	'issues.repositorySuggestions',
	'issues.search',
	'issues.setReminder',
	'issues.share',
	'issues.subscribe',
	'issues.titleSuggestionFromCustomerRequest',
	'issues.unarchive',
	'issues.unshare',
	'issues.unsubscribe',
	'jiraProjects.batchMigrate',
	'jiraProjects.get',
	'jiraProjects.list',
	'notificationSubscriptions.create',
	'notificationSubscriptions.get',
	'notificationSubscriptions.list',
	'notificationSubscriptions.update',
	'notifications.archive',
	'notifications.archiveAll',
	'notifications.get',
	'notifications.list',
	'notifications.listInbox',
	'notifications.markReadAll',
	'notifications.markUnreadAll',
	'notifications.snoozeAll',
	'notifications.unarchive',
	'notifications.unsnoozeAll',
	'notifications.update',
	'notifications.updateInbox',
	'oauthApplications.archive',
	'oauthApplications.codingSessionTrustedSource',
	'oauthApplications.create',
	'oauthApplications.get',
	'oauthApplications.list',
	'oauthApplications.rotateSecret',
	'oauthApplications.rotateWebhookSecret',
	'oauthApplications.update',
	'organizationDomains.delete',
	'organizationInvites.create',
	'organizationInvites.delete',
	'organizationInvites.details',
	'organizationInvites.get',
	'organizationInvites.list',
	'organizationInvites.resend',
	'organizationInvites.resendByEmail',
	'organizationInvites.update',
	'organizations.exists',
	'organizations.get',
	'organizations.quotas',
	'organizations.startTrialForPlan',
	'organizations.update',
	'projectLabels.create',
	'projectLabels.delete',
	'projectLabels.get',
	'projectLabels.list',
	'projectLabels.restore',
	'projectLabels.retire',
	'projectLabels.update',
	'projectMilestones.create',
	'projectMilestones.delete',
	'projectMilestones.get',
	'projectMilestones.list',
	'projectMilestones.move',
	'projectMilestones.update',
	'projectRelations.create',
	'projectRelations.delete',
	'projectRelations.get',
	'projectRelations.list',
	'projectRelations.update',
	'projectStatuses.archive',
	'projectStatuses.create',
	'projectStatuses.get',
	'projectStatuses.list',
	'projectStatuses.unarchive',
	'projectStatuses.update',
	'projectUpdates.archive',
	'projectUpdates.create',
	'projectUpdates.get',
	'projectUpdates.list',
	'projectUpdates.unarchive',
	'projectUpdates.update',
	'projects.addLabel',
	'projects.createUpdateReminder',
	'projects.externalSyncDisable',
	'projects.filterSuggestion',
	'projects.removeLabel',
	'projects.search',
	'projects.unarchive',
	'rateLimitStatus.get',
	'reactions.create',
	'reactions.delete',
	'releaseNotes.create',
	'releaseNotes.delete',
	'releaseNotes.get',
	'releaseNotes.list',
	'releaseNotes.update',
	'releasePipelines.archive',
	'releasePipelines.create',
	'releasePipelines.delete',
	'releasePipelines.get',
	'releasePipelines.list',
	'releasePipelines.unarchive',
	'releasePipelines.update',
	'releaseStages.archive',
	'releaseStages.create',
	'releaseStages.get',
	'releaseStages.list',
	'releaseStages.unarchive',
	'releaseStages.update',
	'releases.archive',
	'releases.complete',
	'releases.create',
	'releases.delete',
	'releases.get',
	'releases.list',
	'releases.search',
	'releases.sync',
	'releases.unarchive',
	'releases.update',
	'releases.updateByPipeline',
	'search.semantic',
	'teamKeys.delete',
	'teamMemberships.create',
	'teamMemberships.delete',
	'teamMemberships.get',
	'teamMemberships.list',
	'teamMemberships.update',
	'teams.create',
	'teams.delete',
	'teams.deleteCycles',
	'teams.listAdministrable',
	'teams.slaConfigurations',
	'teams.unarchive',
	'teams.update',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.listForIntegration',
	'templates.search',
	'templates.update',
	'timeSchedules.create',
	'timeSchedules.delete',
	'timeSchedules.get',
	'timeSchedules.list',
	'timeSchedules.refreshIntegrationSchedule',
	'timeSchedules.update',
	'timeSchedules.upsertExternal',
	'triageResponsibilities.create',
	'triageResponsibilities.delete',
	'triageResponsibilities.get',
	'triageResponsibilities.list',
	'triageResponsibilities.update',
	'usageAlerts.get',
	'usageAlerts.list',
	'userSettings.get',
	'userSettings.resetFlags',
	'userSettings.update',
	'userSettings.updateFlag',
	'userSettings.updateNotificationChannel',
	'users.changeRole',
	'users.disconnectExternalUser',
	'users.listMySessions',
	'users.listSessions',
	'users.me',
	'users.revokeAllSessions',
	'users.revokeSession',
	'users.suspend',
	'users.unlinkFromIdentityProvider',
	'users.unsuspend',
	'users.update',
	'viewPreferences.create',
	'viewPreferences.delete',
	'viewPreferences.getForUser',
	'viewPreferences.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.rotateSecret',
	'webhooks.update',
	'workflowStates.archive',
	'workflowStates.create',
	'workflowStates.get',
	'workflowStates.update',
] as const;

export type LinearOperationId = (typeof LINEAR_OPERATION_IDS)[number];

export type LinearOperationInputs = {
	'agentActivities.create': {
		/** The agent activity object to create. */
		input: LinearAgentActivityCreateInput;
	};
	'agentActivities.get': {
		/** The identifier of the agent activity to retrieve. */
		id: string;
	};
	'agentActivities.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned agent activities. */
		filter?: LinearAgentActivityFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'agentSessions.createOnComment': {
		/** The agent session object to create. */
		input: LinearAgentSessionCreateOnCommentInput;
	};
	'agentSessions.createOnIssue': {
		/** The agent session object to create. */
		input: LinearAgentSessionCreateOnIssueInput;
	};
	'agentSessions.get': {
		/** UUID or URL slug of the agent session. */
		id: string;
	};
	'agentSessions.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'agentSessions.update': {
		/** The identifier of the agent session to update. */
		id: string;
		/** A partial agent session object to update the agent session with. */
		input: LinearAgentSessionUpdateInput;
	};
	'agentSessions.updateExternalUrl': {
		/** The identifier of the agent session to update. */
		id: string;
		/** The agent session object to update. */
		input: LinearAgentSessionUpdateExternalUrlInput;
	};
	'agentSkills.create': {
		/** The agent skill object to create. */
		input: LinearAgentSkillCreateInput;
	};
	'agentSkills.delete': {
		/** The identifier of the agent skill to delete. */
		id: string;
	};
	'agentSkills.get': {
		/** The identifier of the agent skill to retrieve. */
		id: string;
	};
	'agentSkills.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned skills. */
		filter?: LinearAgentSkillFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'agentSkills.update': {
		/** The identifier of the agent skill to update. */
		id: string;
		/** Data to update the agent skill with. */
		input: LinearAgentSkillUpdateInput;
	};
	'applications.info': {
		/** The client ID of the application. */
		clientId: string;
	};
	'attachments.create': {
		/** The attachment object to create. */
		input: LinearAttachmentCreateInput;
	};
	'attachments.delete': {
		/** The identifier of the attachment to delete. */
		id: string;
	};
	'attachments.get': {
		/** The attachment UUID or URL. A URL returns one matching attachment. */
		id: string;
	};
	'attachments.linkDiscord': {
		/** The Discord channel ID for the message to link. */
		channelId: string;
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Discord message. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The Discord message ID for the message to link. */
		messageId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The Discord message URL for the message to link. */
		url: string;
	};
	'attachments.linkFront': {
		/** The Front conversation ID to link. */
		conversationId: string;
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Front conversation. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The title to use for the attachment. */
		title?: string | null;
	};
	'attachments.linkGitHubIssue': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The Linear issue for which to link the GitHub issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The URL of the GitHub issue to link. */
		url: string;
	};
	'attachments.linkGitHubPr': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the GitHub pull request. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The kind of link between the issue and the pull request. */
		linkKind?: LinearGitLinkKind | null;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The URL of the GitHub pull request to link. */
		url: string;
	};
	'attachments.linkGitLabMr': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the GitLab merge request. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The GitLab merge request number to link. */
		number: number;
		/** The path name to the project including any (sub)groups. E.g. linear/main/client. */
		projectPathWithNamespace: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The URL of the GitLab merge request to link. */
		url: string;
	};
	'attachments.linkIntercom': {
		/** The Intercom conversation ID to link. */
		conversationId: string;
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Intercom conversation. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** An optional Intercom conversation part ID to link to */
		partId?: string | null;
		/** The title to use for the attachment. */
		title?: string | null;
	};
	'attachments.linkJiraIssue': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Jira issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The Jira issue key or ID to link. */
		jiraIssueId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** URL used to select the connected Jira site and as a fallback if the Jira issue cannot be fetched. */
		url?: string | null;
	};
	'attachments.linkSalesforce': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Salesforce case. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The URL of the Salesforce case to link. */
		url: string;
	};
	'attachments.linkSlack': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue to which to link the Slack message. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** Sync the Slack thread with issue comments and import existing replies. Defaults to false; the thread cannot already be synced elsewhere. */
		syncToCommentThread?: boolean | null;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The Slack message URL for the message to link. */
		url: string;
	};
	'attachments.linkUrl': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the url. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The url to link. */
		url: string;
	};
	'attachments.linkZendesk': {
		/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
		createAsUser?: string | null;
		/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
		displayIconUrl?: string | null;
		/** The identifier in UUID format. If none is provided, the backend will generate one. */
		id?: string | null;
		/** The issue for which to link the Zendesk ticket. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The Zendesk ticket ID to link. */
		ticketId: string;
		/** The title to use for the attachment. */
		title?: string | null;
		/** The URL of the Zendesk ticket to link. */
		url?: string | null;
	};
	'attachments.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned attachments. */
		filter?: LinearAttachmentFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'attachments.listForUrl': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** The attachment URL. */
		url: string;
	};
	'attachments.sources': {
		/** (optional) if provided will only return attachment sources for the given team. */
		teamId?: string | null;
	};
	'attachments.syncToSlack': {
		/** The ID of the Slack attachment to begin syncing. */
		id: string;
	};
	'attachments.update': {
		/** The identifier of the attachment to update. */
		id: string;
		/** A partial attachment object to update the attachment with. */
		input: LinearAttachmentUpdateInput;
	};
	'auditEntries.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned audit entries. */
		filter?: LinearAuditEntryFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'auditEntries.listTypes': Record<string, never>;
	'comments.get': {
		/** Comment hash from a Linear comment URL. Supply either hash or id. */
		hash?: string | null;
		/** Comment UUID. Supply either id or hash. */
		id?: string | null;
	};
	'comments.listAll': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned comments. */
		filter?: LinearCommentFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'comments.resolve': {
		/** The identifier of the comment to resolve. */
		id: string;
		/** The identifier of the child comment that resolves the thread. If not provided, the thread is resolved without a specific resolving comment. */
		resolvingCommentId?: string | null;
	};
	'comments.unresolve': {
		/** The identifier of the comment to unresolve. */
		id: string;
	};
	'contacts.create': {
		/** The contact entry to create. */
		input: LinearContactCreateInput;
	};
	'customViews.create': {
		/** The properties of the custom view to create. */
		input: LinearCustomViewCreateInput;
	};
	'customViews.delete': {
		/** The identifier of the custom view to delete. */
		id: string;
	};
	'customViews.get': {
		/** The identifier of the custom view to retrieve. */
		id: string;
	};
	'customViews.hasSubscribers': {
		/** The identifier of the custom view. */
		id: string;
	};
	'customViews.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned custom views. */
		filter?: LinearCustomViewFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned custom views. */
		sort?: Array<LinearCustomViewSortInput> | null;
	};
	'customViews.update': {
		/** The identifier of the custom view to update. */
		id: string;
		/** The properties of the custom view to update. */
		input: LinearCustomViewUpdateInput;
	};
	'customerNeeds.archive': {
		/** The identifier of the customer need to archive. */
		id: string;
	};
	'customerNeeds.create': {
		/** The customer need to create. */
		input: LinearCustomerNeedCreateInput;
	};
	'customerNeeds.createFromAttachment': {
		/** The customer need to create. */
		input: LinearCustomerNeedCreateFromAttachmentInput;
	};
	'customerNeeds.delete': {
		/** The identifier of the customer need to delete. */
		id: string;
		/** Whether to keep the attachment associated with the customer need. */
		keepAttachment?: boolean | null;
	};
	'customerNeeds.get': {
		/** The hash prefix of the customer need to retrieve (minimum 8 characters). Cannot be used together with id. */
		hash?: string | null;
		/** The UUID of the customer need to retrieve. Cannot be used together with hash. */
		id?: string | null;
	};
	'customerNeeds.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned customer needs. */
		filter?: LinearCustomerNeedFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'customerNeeds.unarchive': {
		/** The identifier of the customer need to unarchive. */
		id: string;
	};
	'customerNeeds.update': {
		/** Whether to remove the manually added source attachment. Sources managed by an integration cannot be removed this way. A different, nonempty attachmentUrl takes precedence. */
		clearAttachment?: boolean | null;
		/** The identifier of the customer need to update. */
		id: string;
		/** The properties of the customer need to update. */
		input: LinearCustomerNeedUpdateInput;
	};
	'customerStatuses.create': {
		/** The CustomerStatus object to create. */
		input: LinearCustomerStatusCreateInput;
	};
	'customerStatuses.delete': {
		/** The identifier of the customer status to delete. */
		id: string;
	};
	'customerStatuses.get': {
		/** The identifier of the customer status to retrieve. */
		id: string;
	};
	'customerStatuses.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'customerStatuses.update': {
		/** The identifier of the customer status to update. */
		id: string;
		/** A partial CustomerStatus object to update the CustomerStatus with. */
		input: LinearCustomerStatusUpdateInput;
	};
	'customerTiers.create': {
		/** The CustomerTier object to create. */
		input: LinearCustomerTierCreateInput;
	};
	'customerTiers.delete': {
		/** The identifier of the customer tier to delete. */
		id: string;
	};
	'customerTiers.get': {
		/** The identifier of the customer tier to retrieve. */
		id: string;
	};
	'customerTiers.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'customerTiers.update': {
		/** The identifier of the customer tier to update. */
		id: string;
		/** A partial CustomerTier object to update the CustomerTier with. */
		input: LinearCustomerTierUpdateInput;
	};
	'customers.create': {
		/** The customer to create. */
		input: LinearCustomerCreateInput;
	};
	'customers.delete': {
		/** The identifier of the customer to delete. */
		id: string;
	};
	'customers.get': {
		/** The identifier or slug of the customer to retrieve. */
		id: string;
	};
	'customers.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned customers. */
		filter?: LinearCustomerFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort criteria for the returned customers. Up to 3 sort fields can be specified. */
		sorts?: Array<LinearCustomerSortInput> | null;
	};
	'customers.merge': {
		/** The ID of the source customer to merge. All needs from this customer will be transferred to the target, and this customer will be archived. */
		sourceCustomerId: string;
		/** The ID of the target customer to merge into. This customer will receive all needs from the source customer and retain its own. */
		targetCustomerId: string;
	};
	'customers.unsync': {
		/** The identifier of the customer to unsync. */
		id: string;
	};
	'customers.update': {
		/** The identifier of the customer to update. */
		id: string;
		/** The properties of the customer to update. */
		input: LinearCustomerUpdateInput;
	};
	'customers.upsert': {
		/** The customer to create. */
		input: LinearCustomerUpsertInput;
	};
	'cycles.archive': {
		/** The identifier of the cycle to archive. */
		id: string;
	};
	'cycles.get': {
		/** The cycle’s UUID or team-and-number identifier, such as ENG°12. */
		id: string;
	};
	'cycles.shiftAll': {
		/** The shift parameters specifying which cycle to start from and how many days to shift. */
		input: LinearCycleShiftAllInput;
	};
	'cycles.startUpcomingCycleToday': {
		/** The identifier of the cycle to start as of midnight today. Must be the upcoming cycle. */
		id: string;
	};
	'cycles.update': {
		/** The identifier of the cycle to update. */
		id: string;
		/** A partial cycle object to update the cycle with. */
		input: LinearCycleUpdateInput;
	};
	'dependencyPackages.metadata': {
		/** Packages to look up, in response order. Maximum 500. */
		packages: Array<LinearDependencyPackageInput>;
	};
	'documents.contentHistory': {
		/** The identifier of the document content to retrieve history for. */
		id: string;
	};
	'documents.create': {
		/** The document to create. */
		input: LinearDocumentCreateInput;
	};
	'documents.delete': {
		/** The identifier of the document to delete. */
		id: string;
		/** [Internal] Only trash the document if it is still a sub-document of this document. Otherwise the mutation fails and the document is left unchanged. */
		ifParentDocumentId?: string | null;
	};
	'documents.get': {
		/** The identifier or slug of the document to retrieve. */
		id: string;
	};
	'documents.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned documents. */
		filter?: LinearDocumentFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned documents. */
		sort?: Array<LinearDocumentSortInput> | null;
	};
	'documents.search': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned documents. */
		filter?: LinearDocumentFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** Include comment text when searching issues. Defaults to false; ignored for project and document searches. */
		includeComments?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** UUID of a team to restrict results to. Omit or pass null to search all accessible teams. */
		teamId?: string | null;
		/** The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning. */
		term: string;
	};
	'documents.share': {
		/** The identifier of the document to share. */
		id: string;
		/** The role to share the document at. Defaults to edit. */
		role?: LinearDocumentShareRole | null;
		/** The identifiers of the users to share the document with. */
		userIds: Array<string>;
	};
	'documents.unarchive': {
		/** The identifier of the document to restore. */
		id: string;
	};
	'documents.unshare': {
		/** The identifier of the document to stop sharing. */
		id: string;
		/** The identifiers of the users to remove from the document. */
		userIds: Array<string>;
	};
	'documents.update': {
		/** The identifier of the document to update. Also the identifier from the URL is accepted. */
		id: string;
		/** A partial document object to update the document with. */
		input: LinearDocumentUpdateInput;
	};
	'documents.updateGeneralAccess': {
		/** Whether to also change the sub-documents whose level equals the document's level before the change. Sub-documents with another level, without an owner who can access them, or that the user cannot loosen keep their level. */
		applyToSubDocuments?: boolean | null;
		/** The new general access level: edit, comment, or view. */
		generalAccess: string;
		/** The identifier of the document. */
		id: string;
		/** The general access level of this document when the change was confirmed. When given, the change fails if the document has another level now. */
		previousGeneralAccess?: string | null;
		/** The users whose roles to remove where this change makes the role give more access than the new level. It removes only those roles from this document and from each sub-document this change also changes. It leaves roles that were already above the document's previous level. Users who can't open… */
		removeCollaboratorIds?: Array<string> | null;
	};
	'documents.updateWorkspaceAccess': {
		/** Whether to also change the sub-documents whose levels equal the document's levels before the change. Sub-documents with other levels, without an owner who can access them, or that the user cannot loosen keep their level. */
		applyToSubDocuments?: boolean | null;
		/** The identifier of the document. */
		id: string;
		/** The workspace access level of this document when the change was confirmed. When given, the change fails if the document has another level now. */
		previousWorkspaceAccess?: string | null;
		/** The new workspace access level: edit, comment, or view. */
		workspaceAccess: string;
	};
	'emailIntakeAddresses.create': {
		/** The email intake address object to create. */
		input: LinearEmailIntakeAddressCreateInput;
	};
	'emailIntakeAddresses.delete': {
		/** The identifier of the email intake address to delete. */
		id: string;
	};
	'emailIntakeAddresses.get': {
		/** The UUID of the intake address. */
		id: string;
	};
	'emailIntakeAddresses.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'emailIntakeAddresses.refreshSesDomainStatus': {
		/** The identifier of the email intake address to refresh the domain status for. */
		id: string;
	};
	'emailIntakeAddresses.rotate': {
		/** The identifier of the email intake address. */
		id: string;
	};
	'emailIntakeAddresses.update': {
		/** The identifier of the email intake address. */
		id: string;
		/** The properties of the email intake address to update. */
		input: LinearEmailIntakeAddressUpdateInput;
	};
	'emojis.create': {
		/** The emoji object to create. */
		input: LinearEmojiCreateInput;
	};
	'emojis.delete': {
		/** The identifier of the emoji to delete. */
		id: string;
	};
	'emojis.get': {
		/** The identifier or the name of the emoji to retrieve. */
		id: string;
	};
	'emojis.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned emojis. */
		filter?: LinearEmojiFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned emojis. */
		sort?: Array<LinearEmojiSortInput> | null;
	};
	'entityExternalLinks.create': {
		/** The entity link object to create. */
		input: LinearEntityExternalLinkCreateInput;
	};
	'entityExternalLinks.delete': {
		/** The identifier of the entity link to delete. */
		id: string;
	};
	'entityExternalLinks.get': {
		/** The identifier of the entity external link to retrieve. */
		id: string;
	};
	'entityExternalLinks.update': {
		/** The identifier of the entity link to update. */
		id: string;
		/** The entity link object to update. */
		input: LinearEntityExternalLinkUpdateInput;
	};
	'externalUsers.get': {
		/** The identifier of the external user to retrieve. */
		id: string;
	};
	'externalUsers.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'favorites.create': {
		/** The favorite object to create. */
		input: LinearFavoriteCreateInput;
	};
	'favorites.delete': {
		/** The identifier of the favorite reference to delete. */
		id: string;
	};
	'favorites.get': {
		/** The UUID of the favorite. */
		id: string;
	};
	'favorites.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'favorites.update': {
		/** The identifier of the favorite to update. */
		id: string;
		/** A partial favorite object to update the favorite with. */
		input: LinearFavoriteUpdateInput;
	};
	'files.dangerouslyDelete': {
		/** The asset URL of the uploaded file to delete. */
		assetUrl: string;
	};
	'files.upload': {
		/** MIME type of the uploaded file. */
		contentType: string;
		/** Filename of the uploaded file. */
		filename: string;
		/** Whether anyone with the asset URL can view the uploaded image without authenticating. Omit or set false for a private upload. Only non-SVG images can be public; other file types are rejected when this is true. */
		makePublic?: boolean | null;
		/** Optional metadata encoded as a JSON string, such as {"issueId":"..."} or {"commentId":"..."}. These references record upload context; they do not insert the file into that issue or comment. You still need to use assetUrl when creating or updating the content. */
		metaData?: LinearJsonValue | null;
		/** Exact file size in bytes. The upload request must match this size. */
		size: number;
	};
	'files.uploadImageFromUrl': {
		/** URL of the file to be uploaded to Linear. */
		url: string;
	};
	'files.uploadImport': {
		/** MIME type of the uploaded file. */
		contentType: string;
		/** Filename of the uploaded file. */
		filename: string;
		/** Optional metadata encoded as a JSON string, such as {"issueId":"..."} or {"commentId":"..."}. These references record upload context; they do not insert the file into that issue or comment. You still need to use assetUrl when creating or updating the content. */
		metaData?: LinearJsonValue | null;
		/** Exact file size in bytes. The upload request must match this size. */
		size: number;
	};
	'gitAutomationStates.create': {
		/** The automation state to create. */
		input: LinearGitAutomationStateCreateInput;
	};
	'gitAutomationStates.delete': {
		/** The identifier of the automation state to delete. */
		id: string;
	};
	'gitAutomationStates.update': {
		/** The identifier of the state to update. */
		id: string;
		/** The state to update. */
		input: LinearGitAutomationStateUpdateInput;
	};
	'gitAutomationTargetBranches.create': {
		/** The Git target branch automation to create. */
		input: LinearGitAutomationTargetBranchCreateInput;
	};
	'gitAutomationTargetBranches.delete': {
		/** The identifier of the target branch definition to delete. */
		id: string;
	};
	'gitAutomationTargetBranches.update': {
		/** The identifier of the Git target branch automation to update. */
		id: string;
		/** The updates. */
		input: LinearGitAutomationTargetBranchUpdateInput;
	};
	'initiativeLabels.create': {
		/** The initiative label to create. */
		input: LinearInitiativeLabelCreateInput;
	};
	'initiativeLabels.delete': {
		/** The identifier of the label to delete. */
		id: string;
	};
	'initiativeLabels.get': {
		/** The UUID of the initiative label. */
		id: string;
	};
	'initiativeLabels.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned initiative labels. */
		filter?: LinearInitiativeLabelFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'initiativeLabels.restore': {
		/** The identifier of the label to restore. */
		id: string;
	};
	'initiativeLabels.retire': {
		/** The identifier of the label to retire. */
		id: string;
	};
	'initiativeLabels.update': {
		/** The identifier of the label to update. */
		id: string;
		/** A partial label object to update. */
		input: LinearInitiativeLabelUpdateInput;
	};
	'initiativeRelations.create': {
		/** The initiative relation to create. */
		input: LinearInitiativeRelationCreateInput;
	};
	'initiativeRelations.delete': {
		/** The identifier of the initiative relation to delete. */
		id: string;
	};
	'initiativeRelations.get': {
		/** The UUID of the initiative relation. */
		id: string;
	};
	'initiativeRelations.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'initiativeRelations.update': {
		/** The identifier of the initiative relation to update. */
		id: string;
		/** The properties of the initiative relation to update. */
		input: LinearInitiativeRelationUpdateInput;
	};
	'initiativeToProjects.create': {
		/** The properties of the initiativeToProject to create. */
		input: LinearInitiativeToProjectCreateInput;
	};
	'initiativeToProjects.delete': {
		/** The identifier of the initiativeToProject to delete. */
		id: string;
	};
	'initiativeToProjects.get': {
		/** The UUID of the initiative-to-project link. */
		id: string;
	};
	'initiativeToProjects.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'initiativeToProjects.update': {
		/** The identifier of the initiativeToProject to update. */
		id: string;
		/** The properties of the initiativeToProject to update. */
		input: LinearInitiativeToProjectUpdateInput;
	};
	'initiativeUpdates.archive': {
		/** The identifier of the initiative update to archive. */
		id: string;
	};
	'initiativeUpdates.create': {
		/** The initiative update object to create. */
		input: LinearInitiativeUpdateCreateInput;
	};
	'initiativeUpdates.get': {
		/** The identifier of the initiative update to retrieve. */
		id: string;
	};
	'initiativeUpdates.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned initiative updates. */
		filter?: LinearInitiativeUpdateFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'initiativeUpdates.unarchive': {
		/** The identifier of the initiative update to unarchive. */
		id: string;
	};
	'initiativeUpdates.update': {
		/** The identifier of the initiative update to update. */
		id: string;
		/** The properties of the initiative update to update. */
		input: LinearInitiativeUpdateUpdateInput;
	};
	'initiatives.addLabel': {
		/** The identifier of the initiative to add the label to. */
		id: string;
		/** The identifier of the label to add. */
		labelId: string;
	};
	'initiatives.archive': {
		/** The identifier of the initiative to archive. */
		id: string;
	};
	'initiatives.create': {
		/** The properties of the initiative to create. */
		input: LinearInitiativeCreateInput;
	};
	'initiatives.createUpdateReminder': {
		/** The identifier of the initiative to remind about. */
		initiativeId: string;
		/** The user identifier to whom the notification will be sent. By default, it is set to the initiative owner. */
		userId?: string | null;
	};
	'initiatives.delete': {
		/** The identifier of the initiative to delete. */
		id: string;
	};
	'initiatives.filterSuggestion': {
		/** The text prompt to generate a filter suggestion from. */
		prompt: string;
		/** [Internal] The ID of the team if filtering a team view. */
		teamId?: string | null;
	};
	'initiatives.get': {
		/** The initiative UUID, slug ID, or human-readable identifier. */
		id: string;
	};
	'initiatives.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned initiatives. */
		filter?: LinearInitiativeFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned initiatives. */
		sort?: Array<LinearInitiativeSortInput> | null;
	};
	'initiatives.removeLabel': {
		/** The identifier of the initiative to remove the label from. */
		id: string;
		/** The identifier of the label to remove. */
		labelId: string;
	};
	'initiatives.unarchive': {
		/** The identifier of the initiative to unarchive. */
		id: string;
	};
	'initiatives.update': {
		/** The identifier of the initiative to update. */
		id: string;
		/** The properties of the initiative to update. */
		input: LinearInitiativeUpdateInput;
	};
	'integrationTemplates.create': {
		/** The template, integration, and optional external resource to link. */
		input: LinearIntegrationTemplateCreateInput;
	};
	'integrationTemplates.delete': {
		/** The identifier of the template-integration link to delete. */
		id: string;
	};
	'integrationTemplates.get': {
		/** The identifier of the integration template to retrieve. */
		id: string;
	};
	'integrationTemplates.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'integrations.archive': {
		/** The identifier of the integration to archive. */
		id: string;
	};
	'integrations.connectAirbyte': {
		/** Airbyte integration settings. */
		input: LinearAirbyteConfigurationInput;
	};
	'integrations.connectGitHubEnterpriseServer': {
		/** The base URL of the GitHub Enterprise Server installation. */
		githubUrl: string;
		/** GitHub organization login name. Use an empty string to create the app for a personal account. */
		organizationName: string;
	};
	'integrations.connectGitlab': {
		/** GitLab access token for the instance being connected. Linear validates it before saving the connection and uses its reported scopes and expiry when available. */
		accessToken: string;
		/** ISO timestamp when the access token expires. Used as a fallback when `validationProjectPath` is set and `personal_access_tokens/self` is unreachable. */
		expiresAt?: string | null;
		/** Base URL of the GitLab instance, including its URL scheme. Linear uses this host for token validation and subsequent API requests. */
		gitlabUrl: string;
		/** Whether the access token is limited to a read-only scope. Used as a fallback when `validationProjectPath` is set and `personal_access_tokens/self` is unreachable. */
		readonly?: boolean | null;
		/** Optional path or numeric ID of a project to use for the setup health check. Set this when the GitLab tenant blocks non-project API endpoints. */
		validationProjectPath?: string | null;
	};
	'integrations.connectJiraPersonal': {
		/** The Jira personal access token, when connecting using a PAT. */
		accessToken?: string | null;
		/** The Jira OAuth code, when connecting using OAuth. */
		code?: string | null;
		/** The workspace Jira integration to connect to. Required when the connection would otherwise be ambiguous. */
		workspaceIntegrationId?: string | null;
	};
	'integrations.connectZendesk': {
		/** Bearer token that authenticates API requests instead of a Zendesk OAuth token. Requires `customApiUrl`; no OAuth exchange is performed. */
		accessToken?: string | null;
		/** The Zendesk user ID to use as the author of internal notes instead of creating a bot user. Omit to keep the configured user on reconnect, or pass null to create a new bot user. */
		botUserId?: string | null;
		/** Role for the Zendesk bot user Linear creates: end-user or agent. Omit to retain the role on reconnect; new connections default to end-user. Ignored when botUserId selects an existing user. */
		botUserRole?: string | null;
		/** The Zendesk OAuth authorization code. */
		code?: string | null;
		/** Custom base URL for Zendesk API requests, such as a proxy in front of Zendesk. OAuth requests always use the standard subdomain URL. */
		customApiUrl?: string | null;
		/** The Zendesk OAuth redirect URI. Required when connecting with `code`. */
		redirectUri?: string | null;
		/** The Zendesk OAuth scopes. Required when connecting with `code`. */
		scope?: string | null;
		/** Zendesk subdomain, such as acme for acme.zendesk.com. Use letters, numbers, and dashes without a scheme or domain suffix. */
		subdomain: string;
	};
	'integrations.delete': {
		/** The identifier of the integration to delete. */
		id: string;
		/** Whether to skip deleting the installation on the external service side. */
		skipInstallationDeletion?: boolean | null;
	};
	'integrations.get': {
		/** The identifier of the integration to retrieve. */
		id: string;
	};
	'integrations.githubCommitCreate': Record<string, never>;
	'integrations.githubImportRefresh': {
		/** The id of the integration to update. */
		id: string;
	};
	'integrations.githubRemoveCodeAccess': {
		/** The ID of the integration to remove code access from. */
		integrationId: string;
	};
	'integrations.gitlabRotate': {
		/** UUID of the GitLab integration. */
		integrationId: string;
	};
	'integrations.gitlabTestConnection': {
		/** The ID of the GitLab integration to test. */
		integrationId: string;
	};
	'integrations.gitlabUpdateRotationSettings': {
		/** Whether Linear should automatically rotate the GitLab token. */
		enabled: boolean;
		/** UUID of the GitLab integration. */
		integrationId: string;
	};
	'integrations.gitlabUpdateToken': {
		/** Replacement GitLab access token. Validated before it replaces the current token. */
		accessToken: string;
		/** The time at which the replacement token expires. Used when GitLab cannot return its expiry. */
		expiresAt?: string | null;
		/** UUID of the GitLab integration. */
		integrationId: string;
		/** Whether the replacement token has read-only access. Required when GitLab cannot return its scopes. */
		readonly?: boolean | null;
	};
	'integrations.hasScopes': {
		/** The integration ID. */
		integrationId: string;
		/** Required scopes. */
		scopes: Array<string>;
	};
	'integrations.intercomDelete': Record<string, never>;
	'integrations.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'integrations.listArchived': Record<string, never>;
	'integrations.refreshGoogleSheetsData': {
		/** The identifier of the Google Sheets integration to update. */
		id: string;
		/** Export type: issue, project, or initiative. Defaults to issue. */
		type?: string | null;
	};
	'integrations.request': {
		/** Integration request details. */
		input: LinearIntegrationRequestInput;
	};
	'integrations.slackOrAsksUpdateSlackTeamName': {
		/** The integration ID. */
		integrationId: string;
	};
	'integrations.verifyGitHubEnterpriseServerInstallation': {
		/** The integration ID. */
		integrationId: string;
	};
	'integrationsSettings.create': {
		/** The settings to create. */
		input: LinearIntegrationsSettingsCreateInput;
	};
	'integrationsSettings.get': {
		/** The identifier of the integration settings to retrieve. */
		id: string;
	};
	'integrationsSettings.update': {
		/** The identifier of the settings to update. */
		id: string;
		/** A settings object to update the settings with. */
		input: LinearIntegrationsSettingsUpdateInput;
	};
	'issueImports.checkCsv': {
		/** Asset URL of a CSV uploaded to this workspace’s import storage. */
		csvUrl: string;
		/** CSV source service. Only jira is supported. */
		service: string;
	};
	'issueImports.checkJql': {
		/** Jira user account email. */
		jiraEmail: string;
		/** Jira installation or cloud hostname. */
		jiraHostname: string;
		/** Jira project key to use as the base filter of the query. */
		jiraProject: string;
		/** Jira personal access token to access Jira REST API. */
		jiraToken: string;
		/** The JQL query to validate. */
		jql: string;
	};
	'issueImports.checkSync': {
		/** The ID of the issue import for which to check sync eligibility */
		issueImportId: string;
	};
	'issueImports.createAsana': {
		/** Names of Asana projects in the team. When set, only tasks from these projects are imported. When empty, all projects are imported. */
		asanaProjectNames?: Array<string> | null;
		/** Name of the source Asana team. */
		asanaTeamName: string;
		/** Asana token to fetch information from the Asana API. */
		asanaToken: string;
		/** ID of issue import. If not provided it will be generated. */
		id?: string | null;
		/** Include completed Asana tasks when fetching source data. */
		includeClosedIssues?: boolean | null;
		/** Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first. */
		instantProcess?: boolean | null;
		/** UUID of an existing destination team. Provide either teamId or teamName. */
		teamId?: string | null;
		/** Name of a new destination team. Provide either teamId or teamName. */
		teamName?: string | null;
	};
	'issueImports.createClubhouse': {
		/** Name of the source Shortcut group. */
		clubhouseGroupName: string;
		/** Shortcut (formerly Clubhouse) token to fetch information from the Clubhouse API. */
		clubhouseToken: string;
		/** ID of issue import. If not provided it will be generated. */
		id?: string | null;
		/** Include completed Shortcut stories when fetching source data. */
		includeClosedIssues?: boolean | null;
		/** Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first. */
		instantProcess?: boolean | null;
		/** UUID of an existing destination team. Provide either teamId or teamName. */
		teamId?: string | null;
		/** Name of a new destination team. Provide either teamId or teamName. */
		teamName?: string | null;
	};
	'issueImports.createCsvJira': {
		/** Asset URL of a Jira CSV uploaded to this workspace’s import storage. */
		csvUrl: string;
		/** Jira user account email. */
		jiraEmail?: string | null;
		/** Jira installation or cloud hostname. */
		jiraHostname?: string | null;
		/** Jira personal access token to access Jira REST API. */
		jiraToken?: string | null;
		/** UUID of an existing destination team. To create a team, omit this and provide teamName. */
		teamId?: string | null;
		/** Name of a new destination team. Cannot be combined with teamId. */
		teamName?: string | null;
	};
	'issueImports.createGithub': {
		/** GitHub label names to use when filtering the imported issues. Omit or send an empty list to import without a label filter. */
		githubLabels?: Array<string> | null;
		/** Numeric GitHub repository IDs to import. The workspace must have import access to these repositories. */
		githubRepoIds?: Array<number> | null;
		/** Include closed GitHub issues when fetching source data. */
		includeClosedIssues?: boolean | null;
		/** Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first. */
		instantProcess?: boolean | null;
		/** UUID of an existing destination team. Provide either teamId or teamName. */
		teamId?: string | null;
		/** Name of a new destination team. Provide either teamId or teamName. */
		teamName?: string | null;
	};
	'issueImports.createJira': {
		/** ID of issue import. If not provided it will be generated. */
		id?: string | null;
		/** Include closed Jira issues when fetching source data. */
		includeClosedIssues?: boolean | null;
		/** Start creating Linear records after fetching source data, using default mappings. Defaults to false, allowing mappings to be reviewed first. */
		instantProcess?: boolean | null;
		/** Jira user account email. */
		jiraEmail: string;
		/** Jira installation or cloud hostname. */
		jiraHostname: string;
		/** Jira project key from which we will import data. */
		jiraProject: string;
		/** Jira personal access token to access Jira REST API. */
		jiraToken: string;
		/** Additional JQL conditions within jiraProject. The project restriction is always applied. */
		jql?: string | null;
		/** UUID of an existing destination team. Provide either teamId or teamName. */
		teamId?: string | null;
		/** Name of a new destination team. Provide either teamId or teamName. */
		teamName?: string | null;
	};
	'issueImports.delete': {
		/** ID of the issue import to delete. */
		issueImportId: string;
	};
	'issueImports.process': {
		/** ID of the issue import which we're going to process. */
		issueImportId: string;
		/** The mapping configuration to use for processing the import. */
		mapping:
			| Record<string, LinearJsonValue>
			| Array<LinearJsonValue>
			| string
			| number
			| boolean;
	};
	'issueImports.update': {
		/** The identifier of the issue import. */
		id: string;
		/** The properties of the issue import to update. */
		input: LinearIssueImportUpdateInput;
	};
	'issueLabels.create': {
		/** The issue label to create. */
		input: LinearIssueLabelCreateInput;
		/** Whether to replace all team-specific labels with the same name with this newly created workspace label (default: false). */
		replaceTeamLabels?: boolean | null;
	};
	'issueLabels.delete': {
		/** The identifier of the label to delete. */
		id: string;
	};
	'issueLabels.get': {
		/** The identifier of the label to retrieve. */
		id: string;
	};
	'issueLabels.restore': {
		/** The identifier of the label to restore. */
		id: string;
	};
	'issueLabels.retire': {
		/** The identifier of the label to retire. */
		id: string;
	};
	'issueLabels.update': {
		/** The identifier of the label to update. */
		id: string;
		/** A partial label object to update. */
		input: LinearIssueLabelUpdateInput;
		/** Whether to replace all team-specific labels with the same name with this updated workspace label (default: false). */
		replaceTeamLabels?: boolean | null;
	};
	'issueRelations.delete': {
		/** The identifier of the issue relation to delete. */
		id: string;
	};
	'issueRelations.get': {
		/** The identifier of the issue relation to retrieve. */
		id: string;
	};
	'issueRelations.listAll': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'issueRelations.update': {
		/** The identifier of the issue relation to update. */
		id: string;
		/** The properties of the issue relation to update. */
		input: LinearIssueRelationUpdateInput;
	};
	'issueToReleases.create': {
		/** The properties of the issueToRelease to create. */
		input: LinearIssueToReleaseCreateInput;
	};
	'issueToReleases.delete': {
		/** The identifier of the issue-to-release association to delete. */
		id: string;
	};
	'issueToReleases.deleteByIssueAndRelease': {
		/** The identifier of the issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
		issueId: string;
		/** The identifier of the release. */
		releaseId: string;
	};
	'issueToReleases.get': {
		/** The identifier of the issue-to-release association to retrieve. */
		id: string;
	};
	'issueToReleases.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'issues.addLabel': {
		/** The identifier of the issue to add the label to. */
		id: string;
		/** The identifier of the label to add. */
		labelId: string;
	};
	'issues.archive': {
		/** The identifier of the issue to archive. */
		id: string;
		/** Whether to trash the issue and its sub-issues. */
		trash?: boolean | null;
	};
	'issues.batchCreate': {
		/** A list of issue objects to create. */
		input: LinearIssueBatchCreateInput;
	};
	'issues.batchUpdate': {
		/** One to 50 distinct issue UUIDs to update. */
		ids: Array<string>;
		/** A partial issue object to update the issues with. */
		input: LinearIssueUpdateInput;
	};
	'issues.createCsvExport': {
		/** UUIDs of private teams to include in the export. Omit or use an empty list to exclude private teams. Restricted teams are selected separately. */
		includePrivateTeamIds?: Array<string> | null;
		/** UUIDs of restricted teams to include in the export. An empty list excludes restricted teams. Omission falls back to the deprecated includeProtectedTeamIds list, or excludes them if neither list is provided. */
		includeRestrictedTeamIds?: Array<string> | null;
	};
	'issues.externalSyncDisable': {
		/** The ID of the sync attachment to disable. */
		attachmentId: string;
	};
	'issues.filterSuggestion': {
		/** The ID of the project if filtering a project view. */
		projectId?: string | null;
		/** The text prompt to generate a filter suggestion from. */
		prompt: string;
		/** [Internal] The ID of the team if filtering a team view. */
		teamId?: string | null;
	};
	'issues.findByBranchName': {
		/** The VCS branch name to search for. */
		branchName: string;
	};
	'issues.listByFigmaFileKey': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The Figma file key. */
		fileKey: string;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'issues.priorityValues': Record<string, never>;
	'issues.removeLabel': {
		/** The identifier of the issue to remove the label from. */
		id: string;
		/** The identifier of the label to remove. */
		labelId: string;
	};
	'issues.repositorySuggestions': {
		/** Optional AgentSession ID associated with the issue for which the suggestions are being generated. */
		agentSessionId?: string | null;
		/** List of candidate repositories to restrict suggestions to. */
		candidateRepositories: Array<LinearCandidateRepositoryInput>;
		/** The ID of the issue to get repository suggestions for. */
		issueId: string;
	};
	'issues.search': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned issues. */
		filter?: LinearIssueFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** Include comment text when searching issues. Defaults to false; ignored for project and document searches. */
		includeComments?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** UUID of a team to restrict results to. Omit or pass null to search all accessible teams. */
		teamId?: string | null;
		/** The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning. */
		term: string;
	};
	'issues.setReminder': {
		/** The identifier of the issue to add a reminder for. */
		id: string;
		/** Future time at which to deliver the reminder notification. */
		reminderAt: string;
	};
	'issues.share': {
		/** The identifier of the issue to share. */
		id: string;
		/** The identifier of the user to share the issue with. */
		userId: string;
	};
	'issues.subscribe': {
		/** The identifier of the issue to subscribe to. */
		id: string;
		/** Email of an active workspace user to subscribe. Cannot be combined with userId. */
		userEmail?: string | null;
		/** UUID of the user to subscribe. Cannot be combined with userEmail. */
		userId?: string | null;
	};
	'issues.titleSuggestionFromCustomerRequest': {
		/** The customer request message to generate an issue title from. */
		request: string;
	};
	'issues.unarchive': {
		/** The identifier of the issue to unarchive. */
		id: string;
	};
	'issues.unshare': {
		/** The identifier of the issue to stop sharing. */
		id: string;
		/** The identifier of the user to remove from the issue share. */
		userId: string;
	};
	'issues.unsubscribe': {
		/** The identifier of the issue to unsubscribe from. */
		id: string;
		/** Email of an active workspace user to unsubscribe. Cannot be combined with userId. */
		userEmail?: string | null;
		/** UUID of the user to unsubscribe. Cannot be combined with userEmail. */
		userId?: string | null;
	};
	'jiraProjects.batchMigrate': {
		/** The Jira projects to migrate. */
		input: LinearJiraProjectBatchMigrateInput;
	};
	'jiraProjects.get': {
		/** The identifier of the Jira project to retrieve. */
		id: string;
	};
	'jiraProjects.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned Jira projects. */
		filter?: LinearJiraProjectFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'notificationSubscriptions.create': {
		/** The subscription object to create. */
		input: LinearNotificationSubscriptionCreateInput;
	};
	'notificationSubscriptions.get': {
		/** The identifier of the notification subscription to retrieve. */
		id: string;
	};
	'notificationSubscriptions.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'notificationSubscriptions.update': {
		/** The identifier of the notification subscription to update. */
		id: string;
		/** A partial notification subscription object to update the notification subscription with. */
		input: LinearNotificationSubscriptionUpdateInput;
	};
	'notifications.archive': {
		/** The id of the notification to archive. */
		id: string;
	};
	'notifications.archiveAll': {
		/** The entity or notification group whose notifications to change. Supply exactly one identifier. */
		input: LinearNotificationEntityInput;
	};
	'notifications.get': {
		/** The identifier of the notification to retrieve. */
		id: string;
	};
	'notifications.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filters returned notifications. */
		filter?: LinearNotificationFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'notifications.listInbox': {
		/** The cursor after which to return inbox notification stacks. */
		after?: string | null;
		/** The maximum number of inbox notification stacks to return. Defaults to 50. */
		first?: number | null;
		/** Whether to return only unread inbox notification stacks. */
		unreadOnly?: boolean | null;
	};
	'notifications.markReadAll': {
		/** The entity or notification group whose notifications to change. Supply exactly one identifier. */
		input: LinearNotificationEntityInput;
		/** The time when notification was marked as read. */
		readAt: string;
	};
	'notifications.markUnreadAll': {
		/** The entity or notification group whose notifications to change. Supply exactly one identifier. */
		input: LinearNotificationEntityInput;
	};
	'notifications.snoozeAll': {
		/** The entity or notification group whose notifications to change. Supply exactly one identifier. */
		input: LinearNotificationEntityInput;
		/** The time until a notification will be snoozed. After that it will appear in the inbox again. */
		snoozedUntilAt: string;
	};
	'notifications.unarchive': {
		/** The id of the notification to unarchive. */
		id: string;
	};
	'notifications.unsnoozeAll': {
		/** The entity or notification group whose notifications to change. Supply exactly one identifier. */
		input: LinearNotificationEntityInput;
		/** The time when the notification was unsnoozed. */
		unsnoozedAt: string;
	};
	'notifications.update': {
		/** The identifier of the notification to update. */
		id: string;
		/** A partial notification object to update the notification with. */
		input: LinearNotificationUpdateInput;
	};
	'notifications.updateInbox': {
		/** The identifier of the inbox notification to update. */
		id: string;
		/** The inbox state changes to apply. */
		input: LinearInboxNotificationUpdateInput;
	};
	'oauthApplications.archive': {
		/** The identifier of the OAuth application to archive. */
		id: string;
	};
	'oauthApplications.codingSessionTrustedSource': Record<string, never>;
	'oauthApplications.create': {
		/** The OAuth application object to create. */
		input: LinearOAuthApplicationCreateInput;
	};
	'oauthApplications.get': {
		/** The identifier of the OAuth application to retrieve. */
		id: string;
	};
	'oauthApplications.list': Record<string, never>;
	'oauthApplications.rotateSecret': {
		/** The identifier of the OAuth application for which to rotate the secret. */
		id: string;
	};
	'oauthApplications.rotateWebhookSecret': {
		/** The identifier of the OAuth application for which to rotate the webhook secret. */
		id: string;
	};
	'oauthApplications.update': {
		/** The identifier of the OAuth application to update. */
		id: string;
		/** A partial OAuth application object to update. */
		input: LinearOAuthApplicationUpdateInput;
	};
	'organizationDomains.delete': {
		/** The identifier of the domain to delete. */
		id: string;
	};
	'organizationInvites.create': {
		/** The organization invite object to create. */
		input: LinearOrganizationInviteCreateInput;
	};
	'organizationInvites.delete': {
		/** The identifier of the organization invite to delete. */
		id: string;
	};
	'organizationInvites.details': {
		/** The identifier of the invite to retrieve details for. */
		id: string;
	};
	'organizationInvites.get': {
		/** The identifier of the invite to retrieve. */
		id: string;
	};
	'organizationInvites.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'organizationInvites.resend': {
		/** The identifier of the organization invite to re-send. */
		id: string;
	};
	'organizationInvites.resendByEmail': {
		/** The email address tied to the organization invite to re-send. */
		email: string;
	};
	'organizationInvites.update': {
		/** The identifier of the organization invite to update. */
		id: string;
		/** The updates to make to the organization invite object. */
		input: LinearOrganizationInviteUpdateInput;
	};
	'organizations.exists': {
		/** The URL key of the workspace to check. */
		urlKey: string;
	};
	'organizations.get': Record<string, never>;
	'organizations.quotas': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Limits the returned quotas by key or scope. */
		filter?: LinearOrganizationQuotaFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
	};
	'organizations.startTrialForPlan': {
		/** Plan details for trial */
		input: LinearOrganizationStartTrialInput;
	};
	'organizations.update': {
		/** A partial workspace object to update the workspace with. */
		input: LinearOrganizationUpdateInput;
	};
	'projectLabels.create': {
		/** The project label to create. */
		input: LinearProjectLabelCreateInput;
		/** Whether to replace all team-specific labels with the same name with this newly created workspace label (default: false). */
		replaceTeamLabels?: boolean | null;
	};
	'projectLabels.delete': {
		/** The identifier of the label to delete. */
		id: string;
	};
	'projectLabels.get': {
		/** The UUID of the project label. */
		id: string;
	};
	'projectLabels.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned project labels. */
		filter?: LinearProjectLabelFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'projectLabels.restore': {
		/** The identifier of the label to restore. */
		id: string;
	};
	'projectLabels.retire': {
		/** The identifier of the label to retire. */
		id: string;
	};
	'projectLabels.update': {
		/** The identifier of the label to update. */
		id: string;
		/** A partial label object to update. */
		input: LinearProjectLabelUpdateInput;
		/** Whether to replace all team-specific labels with the same name with this updated workspace label (default: false). */
		replaceTeamLabels?: boolean | null;
	};
	'projectMilestones.create': {
		/** The project milestone to create. */
		input: LinearProjectMilestoneCreateInput;
	};
	'projectMilestones.delete': {
		/** The identifier of the project milestone to delete. */
		id: string;
	};
	'projectMilestones.get': {
		/** The UUID of the milestone. */
		id: string;
	};
	'projectMilestones.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned project milestones. */
		filter?: LinearProjectMilestoneFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'projectMilestones.move': {
		/** The identifier of the project milestone to move. */
		id: string;
		/** The project to move the milestone to, as well as any additional options need to make a successful move, or undo a previous move. */
		input: LinearProjectMilestoneMoveInput;
	};
	'projectMilestones.update': {
		/** The identifier of the project milestone to update. Also the identifier from the URL is accepted. */
		id: string;
		/** A partial object to update the project milestone with. */
		input: LinearProjectMilestoneUpdateInput;
	};
	'projectRelations.create': {
		/** The project relation to create. */
		input: LinearProjectRelationCreateInput;
	};
	'projectRelations.delete': {
		/** The identifier of the project relation to delete. */
		id: string;
	};
	'projectRelations.get': {
		/** The UUID of the project relation. */
		id: string;
	};
	'projectRelations.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'projectRelations.update': {
		/** The identifier of the project relation to update. */
		id: string;
		/** The properties of the project relation to update. */
		input: LinearProjectRelationUpdateInput;
	};
	'projectStatuses.archive': {
		/** The identifier of the project status to archive. */
		id: string;
	};
	'projectStatuses.create': {
		/** The ProjectStatus object to create. */
		input: LinearProjectStatusCreateInput;
	};
	'projectStatuses.get': {
		/** The UUID of the project status. */
		id: string;
	};
	'projectStatuses.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'projectStatuses.unarchive': {
		/** The identifier of the project status to unarchive. */
		id: string;
	};
	'projectStatuses.update': {
		/** The identifier of the project status to update. */
		id: string;
		/** A partial ProjectStatus object to update the ProjectStatus with. */
		input: LinearProjectStatusUpdateInput;
	};
	'projectUpdates.archive': {
		/** The identifier of the project update to archive. */
		id: string;
	};
	'projectUpdates.create': {
		/** Data for the project update to create. */
		input: LinearProjectUpdateCreateInput;
	};
	'projectUpdates.get': {
		/** The identifier of the project update to retrieve. */
		id: string;
		/** The id or URL slug of the project containing the update. When provided, the update is resolved by id or URL slug within that project. */
		projectId?: string | null;
	};
	'projectUpdates.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned project updates. */
		filter?: LinearProjectUpdateFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'projectUpdates.unarchive': {
		/** The identifier of the project update to unarchive. */
		id: string;
	};
	'projectUpdates.update': {
		/** The identifier of the project update to update. */
		id: string;
		/** The properties of the project update to update. */
		input: LinearProjectUpdateUpdateInput;
	};
	'projects.addLabel': {
		/** The identifier of the project to add the label to. */
		id: string;
		/** The identifier of the label to add. */
		labelId: string;
	};
	'projects.createUpdateReminder': {
		/** The identifier of the project to remind about. */
		projectId: string;
		/** The user identifier to whom the notification will be sent. By default, it is set to the project lead. */
		userId?: string | null;
	};
	'projects.externalSyncDisable': {
		/** The ID of the project to disable external sync for. */
		projectId: string;
		/** The source of the external sync to disable. */
		syncSource: LinearExternalSyncService;
	};
	'projects.filterSuggestion': {
		/** Text describing the projects to match. */
		prompt: string;
		/** [Internal] The ID of the team if filtering a team view. */
		teamId?: string | null;
	};
	'projects.removeLabel': {
		/** The identifier of the project to remove the label from. */
		id: string;
		/** The identifier of the label to remove. */
		labelId: string;
	};
	'projects.search': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** Include comment text when searching issues. Defaults to false; ignored for project and document searches. */
		includeComments?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** UUID of a team to restrict results to. Omit or pass null to search all accessible teams. */
		teamId?: string | null;
		/** The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning. */
		term: string;
	};
	'projects.unarchive': {
		/** The identifier of the project to restore. Also the identifier from the URL is accepted. */
		id: string;
	};
	'rateLimitStatus.get': Record<string, never>;
	'reactions.create': {
		/** The reaction object to create. */
		input: LinearReactionCreateInput;
	};
	'reactions.delete': {
		/** The identifier of the reaction to delete. */
		id: string;
	};
	'releaseNotes.create': {
		/** The release note fields. */
		input: LinearReleaseNoteCreateInput;
	};
	'releaseNotes.delete': {
		/** The identifier of the release note to delete. */
		id: string;
	};
	'releaseNotes.get': {
		/** The release note UUID or slug ID. */
		id: string;
	};
	'releaseNotes.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned release notes. */
		filter?: LinearReleaseNoteFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'releaseNotes.update': {
		/** The identifier of the release note to update. */
		id: string;
		/** The fields to update. */
		input: LinearReleaseNoteUpdateInput;
	};
	'releasePipelines.archive': {
		/** The identifier of the release pipeline to archive. */
		id: string;
	};
	'releasePipelines.create': {
		/** The ReleasePipeline object to create. */
		input: LinearReleasePipelineCreateInput;
	};
	'releasePipelines.delete': {
		/** The identifier of the release pipeline to delete. */
		id: string;
	};
	'releasePipelines.get': {
		/** The release pipeline UUID or slug ID. */
		id: string;
	};
	'releasePipelines.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned release pipelines. */
		filter?: LinearReleasePipelineFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned release pipelines. */
		sort?: Array<LinearReleasePipelineSortInput> | null;
	};
	'releasePipelines.unarchive': {
		/** The identifier of the release pipeline to unarchive. */
		id: string;
	};
	'releasePipelines.update': {
		/** The identifier of the release pipeline to update. */
		id: string;
		/** A partial ReleasePipeline object to update the ReleasePipeline with. */
		input: LinearReleasePipelineUpdateInput;
	};
	'releaseStages.archive': {
		/** The identifier of the release stage to archive. */
		id: string;
	};
	'releaseStages.create': {
		/** The ReleaseStage object to create. */
		input: LinearReleaseStageCreateInput;
	};
	'releaseStages.get': {
		/** The UUID of the release stage. */
		id: string;
	};
	'releaseStages.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned release stages. */
		filter?: LinearReleaseStageFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'releaseStages.unarchive': {
		/** The identifier of the release stage to unarchive. */
		id: string;
	};
	'releaseStages.update': {
		/** The identifier of the release stage to update. */
		id: string;
		/** A partial ReleaseStage object to update the ReleaseStage with. */
		input: LinearReleaseStageUpdateInput;
	};
	'releases.archive': {
		/** The identifier of the release to archive. */
		id: string;
	};
	'releases.complete': {
		/** The input containing the pipeline ID and optional version. */
		input: LinearReleaseCompleteInput;
	};
	'releases.create': {
		/** The release to create. */
		input: LinearReleaseCreateInput;
	};
	'releases.delete': {
		/** The identifier of the release to delete. */
		id: string;
	};
	'releases.get': {
		/** The release UUID or slug ID. */
		id: string;
	};
	'releases.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned releases. */
		filter?: LinearReleaseFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
		/** Sort returned releases. */
		sort?: Array<LinearReleaseSortInput> | null;
	};
	'releases.search': {
		/** Filter to apply to the release results. */
		filter?: LinearReleaseFilterInput | null;
		/** Maximum results. Capped at 50. */
		first?: number | null;
		/** Search term to match against release name, version, and pipeline name. When omitted, returns releases ordered by stage priority. */
		term?: string | null;
	};
	'releases.sync': {
		/** The release data to sync. */
		input: LinearReleaseSyncInput;
	};
	'releases.unarchive': {
		/** The identifier of the release to unarchive. */
		id: string;
	};
	'releases.update': {
		/** The identifier of the release to update. */
		id: string;
		/** A partial Release object to update the Release with. */
		input: LinearReleaseUpdateInput;
	};
	'releases.updateByPipeline': {
		/** The input containing the pipeline ID, optional version, and optional stage name. */
		input: LinearReleaseUpdateByPipelineInput;
	};
	'search.semantic': {
		/** Filters to apply to the semantic search results of each type. */
		filters?: LinearSemanticSearchFiltersInput | null;
		/** Whether to include archived results in the search (default: false). */
		includeArchived?: boolean | null;
		/** The requested number of ranked search results, from 1 to 50; defaults to 50. Exact matches and original issues for matching duplicates can add results beyond this number. */
		maxResults?: number | null;
		/** A search phrase or natural-language description of what you are looking for, from 1 to 1024 characters. Results combine text matching with relevance by meaning. */
		query: string;
		/** The types of results to return (default: all). */
		types?: Array<LinearSemanticSearchResultType> | null;
	};
	'teamKeys.delete': {
		/** The identifier of the team key to delete. */
		id: string;
	};
	'teamMemberships.create': {
		/** The team membership object to create. */
		input: LinearTeamMembershipCreateInput;
	};
	'teamMemberships.delete': {
		/** Whether to leave the parent teams. */
		alsoLeaveParentTeams?: boolean | null;
		/** The identifier of the team membership to delete. */
		id: string;
	};
	'teamMemberships.get': {
		/** The identifier of the team membership to retrieve. */
		id: string;
	};
	'teamMemberships.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'teamMemberships.update': {
		/** The identifier of the team membership to update. */
		id: string;
		/** A partial team membership object to update the team membership with. */
		input: LinearTeamMembershipUpdateInput;
	};
	'teams.create': {
		/** The team id to copy settings from, if any. */
		copySettingsFromTeamId?: string | null;
		/** The team object to create. */
		input: LinearTeamCreateInput;
	};
	'teams.delete': {
		/** The identifier of the team to delete. */
		id: string;
	};
	'teams.deleteCycles': {
		/** The identifier of the team, which cycles will be deleted. */
		id: string;
	};
	'teams.listAdministrable': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned teams. */
		filter?: LinearTeamFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'teams.slaConfigurations': {
		/** The identifier or key of the team to evaluate SLA rules against. */
		teamId: string;
	};
	'teams.unarchive': {
		/** The identifier of the team to unarchive. */
		id: string;
	};
	'teams.update': {
		/** The identifier of the team to update. */
		id: string;
		/** A partial team object to update the team with. */
		input: LinearTeamUpdateInput;
		/** [INTERNAL] Mapping of existing team entities to those inherited from the parent team */
		mapping?: LinearInheritanceEntityMappingInput | null;
	};
	'templates.create': {
		/** The template object to create. */
		input: LinearTemplateCreateInput;
	};
	'templates.delete': {
		/** The identifier of the template to delete. */
		id: string;
	};
	'templates.get': {
		/** The identifier of the template to retrieve. */
		id: string;
	};
	'templates.list': Record<string, never>;
	'templates.listForIntegration': {
		/** The type of integration for which to return associated templates. */
		integrationType: string;
	};
	'templates.search': {
		/** Filter to apply to the template results. */
		filter?: LinearTemplateFilterInput | null;
		/** Maximum results. Capped at 250. */
		first?: number | null;
		/** Should archived resources be included (default: false). */
		includeArchived?: boolean | null;
	};
	'templates.update': {
		/** The identifier of the template. */
		id: string;
		/** The properties of the template to update. */
		input: LinearTemplateUpdateInput;
	};
	'timeSchedules.create': {
		/** The properties of the time schedule to create. */
		input: LinearTimeScheduleCreateInput;
	};
	'timeSchedules.delete': {
		/** The identifier of the time schedule to delete. */
		id: string;
	};
	'timeSchedules.get': {
		/** The identifier of the time schedule to retrieve. */
		id: string;
	};
	'timeSchedules.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'timeSchedules.refreshIntegrationSchedule': {
		/** The identifier of the time schedule to refresh. */
		id: string;
	};
	'timeSchedules.update': {
		/** The identifier of the time schedule to update. */
		id: string;
		/** The properties of the time schedule to update. */
		input: LinearTimeScheduleUpdateInput;
	};
	'timeSchedules.upsertExternal': {
		/** Schedule identifier in the external service, unique within the workspace. */
		externalId: string;
		/** The properties of the time schedule to insert or update. */
		input: LinearTimeScheduleUpdateInput;
	};
	'triageResponsibilities.create': {
		/** The properties of the triage responsibility to create. */
		input: LinearTriageResponsibilityCreateInput;
	};
	'triageResponsibilities.delete': {
		/** The identifier of the triage responsibility to delete. */
		id: string;
	};
	'triageResponsibilities.get': {
		/** The identifier of the triage responsibility to retrieve. */
		id: string;
	};
	'triageResponsibilities.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'triageResponsibilities.update': {
		/** The identifier of the triage responsibility to update. */
		id: string;
		/** The properties of the triage responsibility to update. */
		input: LinearTriageResponsibilityUpdateInput;
	};
	'usageAlerts.get': {
		/** The identifier of the usage alert to retrieve. */
		id: string;
	};
	'usageAlerts.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** Filter returned usage alerts. */
		filter?: LinearUsageAlertFilterInput | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'userSettings.get': Record<string, never>;
	'userSettings.resetFlags': {
		/** The flags to reset. If not provided all flags will be reset. */
		flags?: Array<LinearUserFlagType> | null;
	};
	'userSettings.update': {
		/** The identifier of the userSettings to update. */
		id: string;
		/** A partial notification object to update the settings with. */
		input: LinearUserSettingsUpdateInput;
	};
	'userSettings.updateFlag': {
		/** Settings flag to increment. */
		flag: LinearUserFlagType;
		/** Flag operation to perform. */
		operation: LinearUserFlagUpdateOperation;
	};
	'userSettings.updateNotificationChannel': {
		/** The notification category to subscribe to or unsubscribe from */
		category: LinearNotificationCategory;
		/** The notification channel in which to subscribe to or unsubscribe from the category */
		channel: LinearNotificationChannel;
		/** True if the user wants to subscribe, false if the user wants to unsubscribe */
		subscribe: boolean;
	};
	'users.changeRole': {
		/** The identifier of the user */
		id: string;
		/** The new role for the user. */
		role: LinearUserRoleType;
	};
	'users.disconnectExternalUser': {
		/** The external service to disconnect. */
		service: string;
		/** The workspace Jira integration whose account mapping to remove. If omitted, removes all Jira mappings without a personal connection. */
		workspaceIntegrationId?: string | null;
	};
	'users.listMySessions': Record<string, never>;
	'users.listSessions': {
		/** The identifier of the user to list sessions of. */
		id: string;
	};
	'users.me': Record<string, never>;
	'users.revokeAllSessions': {
		/** The identifier of the user to logout all sessions of. */
		id: string;
	};
	'users.revokeSession': {
		/** The identifier of the user whose session to revoke. */
		id: string;
		/** The identifier of the session to revoke. */
		sessionId: string;
	};
	'users.suspend': {
		/** [INTERNAL] Whether to bypass SCIM restrictions when suspending. Use with caution — this overrides identity provider management. */
		forceBypassScimRestrictions?: boolean | null;
		/** The identifier of the user to suspend. */
		id: string;
	};
	'users.unlinkFromIdentityProvider': {
		/** The identifier of the guest user to unlink from their identity provider. */
		id: string;
	};
	'users.unsuspend': {
		/** [INTERNAL] Whether to bypass SCIM restrictions when unsuspending. Use with caution — this overrides identity provider management. */
		forceBypassScimRestrictions?: boolean | null;
		/** The identifier of the user to unsuspend. */
		id: string;
	};
	'users.update': {
		/** The identifier of the user to update. Use `me` to reference currently authenticated user. */
		id: string;
		/** A partial user object to update the user with. */
		input: LinearUserUpdateInput;
	};
	'viewPreferences.create': {
		/** The ViewPreferences object to create. */
		input: LinearViewPreferencesCreateInput;
	};
	'viewPreferences.delete': {
		/** The identifier of the ViewPreferences to delete. */
		id: string;
	};
	'viewPreferences.getForUser': {
		/** The view type the preferences are associated with. */
		viewType: LinearViewType;
	};
	'viewPreferences.update': {
		/** The identifier of the ViewPreferences object. */
		id: string;
		/** The properties of the view preferences. */
		input: LinearViewPreferencesUpdateInput;
	};
	'webhooks.create': {
		/** The webhook object to create. */
		input: LinearWebhookCreateInput;
	};
	'webhooks.delete': {
		/** The identifier of the Webhook to delete. */
		id: string;
	};
	'webhooks.get': {
		/** The identifier of the webhook to retrieve. */
		id: string;
	};
	'webhooks.list': {
		/** Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`. */
		after?: string | null;
		/** Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`. */
		before?: string | null;
		/** The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`. */
		first?: number | null;
		/** Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources. */
		includeArchived?: boolean | null;
		/** The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`. */
		last?: number | null;
		/** Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them. */
		orderBy?: LinearPaginationOrderBy | null;
	};
	'webhooks.rotateSecret': {
		/** The identifier of the Webhook to rotate the secret for. */
		id: string;
	};
	'webhooks.update': {
		/** The identifier of the Webhook. */
		id: string;
		/** The properties of the Webhook. */
		input: LinearWebhookUpdateInput;
	};
	'workflowStates.archive': {
		/** The identifier of the state to archive. */
		id: string;
	};
	'workflowStates.create': {
		/** The state to create. */
		input: LinearWorkflowStateCreateInput;
	};
	'workflowStates.get': {
		/** The identifier of the workflow state to retrieve. */
		id: string;
	};
	'workflowStates.update': {
		/** The identifier of the state to update. */
		id: string;
		/** A partial state object to update. */
		input: LinearWorkflowStateUpdateInput;
	};
};

export type LinearOperationOutputs = {
	'agentActivities.create': LinearAgentActivityPayload;
	'agentActivities.get': LinearAgentActivity;
	'agentActivities.list': LinearAgentActivityConnection;
	'agentSessions.createOnComment': LinearAgentSessionPayload;
	'agentSessions.createOnIssue': LinearAgentSessionPayload;
	'agentSessions.get': LinearAgentSession;
	'agentSessions.list': LinearAgentSessionConnection;
	'agentSessions.update': LinearAgentSessionPayload;
	'agentSessions.updateExternalUrl': LinearAgentSessionPayload;
	'agentSkills.create': LinearAgentSkillPayload;
	'agentSkills.delete': LinearDeletePayload;
	'agentSkills.get': LinearAgentSkill;
	'agentSkills.list': LinearAgentSkillConnection;
	'agentSkills.update': LinearAgentSkillPayload;
	'applications.info': LinearApplication;
	'attachments.create': LinearAttachmentPayload;
	'attachments.delete': LinearDeletePayload;
	'attachments.get': LinearAttachment;
	'attachments.linkDiscord': LinearAttachmentPayload;
	'attachments.linkFront': LinearFrontAttachmentPayload;
	'attachments.linkGitHubIssue': LinearAttachmentPayload;
	'attachments.linkGitHubPr': LinearAttachmentPayload;
	'attachments.linkGitLabMr': LinearAttachmentPayload;
	'attachments.linkIntercom': LinearAttachmentPayload;
	'attachments.linkJiraIssue': LinearAttachmentPayload;
	'attachments.linkSalesforce': LinearAttachmentPayload;
	'attachments.linkSlack': LinearAttachmentPayload;
	'attachments.linkUrl': LinearAttachmentPayload;
	'attachments.linkZendesk': LinearAttachmentPayload;
	'attachments.list': LinearAttachmentConnection;
	'attachments.listForUrl': LinearAttachmentConnection;
	'attachments.sources': LinearAttachmentSourcesPayload;
	'attachments.syncToSlack': LinearAttachmentPayload;
	'attachments.update': LinearAttachmentPayload;
	'auditEntries.list': LinearAuditEntryConnection;
	'auditEntries.listTypes': Array<LinearAuditEntryType>;
	'comments.get': LinearComment;
	'comments.listAll': LinearCommentConnection;
	'comments.resolve': LinearCommentPayload;
	'comments.unresolve': LinearCommentPayload;
	'contacts.create': LinearContactPayload;
	'customViews.create': LinearCustomViewPayload;
	'customViews.delete': LinearDeletePayload;
	'customViews.get': LinearCustomView;
	'customViews.hasSubscribers': LinearCustomViewHasSubscribersPayload;
	'customViews.list': LinearCustomViewConnection;
	'customViews.update': LinearCustomViewPayload;
	'customerNeeds.archive': LinearCustomerNeedArchivePayload;
	'customerNeeds.create': LinearCustomerNeedPayload;
	'customerNeeds.createFromAttachment': LinearCustomerNeedPayload;
	'customerNeeds.delete': LinearDeletePayload;
	'customerNeeds.get': LinearCustomerNeed;
	'customerNeeds.list': LinearCustomerNeedConnection;
	'customerNeeds.unarchive': LinearCustomerNeedArchivePayload;
	'customerNeeds.update': LinearCustomerNeedUpdatePayload;
	'customerStatuses.create': LinearCustomerStatusPayload;
	'customerStatuses.delete': LinearDeletePayload;
	'customerStatuses.get': LinearCustomerStatus;
	'customerStatuses.list': LinearCustomerStatusConnection;
	'customerStatuses.update': LinearCustomerStatusPayload;
	'customerTiers.create': LinearCustomerTierPayload;
	'customerTiers.delete': LinearDeletePayload;
	'customerTiers.get': LinearCustomerTier;
	'customerTiers.list': LinearCustomerTierConnection;
	'customerTiers.update': LinearCustomerTierPayload;
	'customers.create': LinearCustomerPayload;
	'customers.delete': LinearDeletePayload;
	'customers.get': LinearCustomer;
	'customers.list': LinearCustomerConnection;
	'customers.merge': LinearCustomerPayload;
	'customers.unsync': LinearCustomerPayload;
	'customers.update': LinearCustomerPayload;
	'customers.upsert': LinearCustomerPayload;
	'cycles.archive': LinearCycleArchivePayload;
	'cycles.get': LinearCycle;
	'cycles.shiftAll': LinearCyclePayload;
	'cycles.startUpcomingCycleToday': LinearCyclePayload;
	'cycles.update': LinearCyclePayload;
	'dependencyPackages.metadata': Array<LinearDependencyPackageMetadataResult>;
	'documents.contentHistory': LinearDocumentContentHistoryPayload;
	'documents.create': LinearDocumentPayload;
	'documents.delete': LinearDocumentArchivePayload;
	'documents.get': LinearDocument;
	'documents.list': LinearDocumentConnection;
	'documents.search': LinearDocumentSearchPayload;
	'documents.share': LinearDocumentPayload;
	'documents.unarchive': LinearDocumentArchivePayload;
	'documents.unshare': LinearDocumentPayload;
	'documents.update': LinearDocumentPayload;
	'documents.updateGeneralAccess': LinearDocumentPayload;
	'documents.updateWorkspaceAccess': LinearDocumentPayload;
	'emailIntakeAddresses.create': LinearEmailIntakeAddressPayload;
	'emailIntakeAddresses.delete': LinearDeletePayload;
	'emailIntakeAddresses.get': LinearEmailIntakeAddress;
	'emailIntakeAddresses.list': LinearEmailIntakeAddressConnection;
	'emailIntakeAddresses.refreshSesDomainStatus': LinearEmailIntakeAddressRefreshSesDomainStatusPayload;
	'emailIntakeAddresses.rotate': LinearEmailIntakeAddressPayload;
	'emailIntakeAddresses.update': LinearEmailIntakeAddressPayload;
	'emojis.create': LinearEmojiPayload;
	'emojis.delete': LinearDeletePayload;
	'emojis.get': LinearEmoji;
	'emojis.list': LinearEmojiConnection;
	'entityExternalLinks.create': LinearEntityExternalLinkPayload;
	'entityExternalLinks.delete': LinearDeletePayload;
	'entityExternalLinks.get': LinearEntityExternalLink;
	'entityExternalLinks.update': LinearEntityExternalLinkPayload;
	'externalUsers.get': LinearExternalUser;
	'externalUsers.list': LinearExternalUserConnection;
	'favorites.create': LinearFavoritePayload;
	'favorites.delete': LinearDeletePayload;
	'favorites.get': LinearFavorite;
	'favorites.list': LinearFavoriteConnection;
	'favorites.update': LinearFavoritePayload;
	'files.dangerouslyDelete': LinearFileUploadDeletePayload;
	'files.upload': LinearUploadPayload;
	'files.uploadImageFromUrl': LinearImageUploadFromUrlPayload;
	'files.uploadImport': LinearUploadPayload;
	'gitAutomationStates.create': LinearGitAutomationStatePayload;
	'gitAutomationStates.delete': LinearDeletePayload;
	'gitAutomationStates.update': LinearGitAutomationStatePayload;
	'gitAutomationTargetBranches.create': LinearGitAutomationTargetBranchPayload;
	'gitAutomationTargetBranches.delete': LinearDeletePayload;
	'gitAutomationTargetBranches.update': LinearGitAutomationTargetBranchPayload;
	'initiativeLabels.create': LinearInitiativeLabelPayload;
	'initiativeLabels.delete': LinearDeletePayload;
	'initiativeLabels.get': LinearInitiativeLabel;
	'initiativeLabels.list': LinearInitiativeLabelConnection;
	'initiativeLabels.restore': LinearInitiativeLabelPayload;
	'initiativeLabels.retire': LinearInitiativeLabelPayload;
	'initiativeLabels.update': LinearInitiativeLabelPayload;
	'initiativeRelations.create': LinearInitiativeRelationPayload;
	'initiativeRelations.delete': LinearDeletePayload;
	'initiativeRelations.get': LinearInitiativeRelation;
	'initiativeRelations.list': LinearInitiativeRelationConnection;
	'initiativeRelations.update': LinearInitiativeRelationPayload;
	'initiativeToProjects.create': LinearInitiativeToProjectPayload;
	'initiativeToProjects.delete': LinearDeletePayload;
	'initiativeToProjects.get': LinearInitiativeToProject;
	'initiativeToProjects.list': LinearInitiativeToProjectConnection;
	'initiativeToProjects.update': LinearInitiativeToProjectPayload;
	'initiativeUpdates.archive': LinearInitiativeUpdateArchivePayload;
	'initiativeUpdates.create': LinearInitiativeUpdatePayload;
	'initiativeUpdates.get': LinearInitiativeUpdate;
	'initiativeUpdates.list': LinearInitiativeUpdateConnection;
	'initiativeUpdates.unarchive': LinearInitiativeUpdateArchivePayload;
	'initiativeUpdates.update': LinearInitiativeUpdatePayload;
	'initiatives.addLabel': LinearInitiativePayload;
	'initiatives.archive': LinearInitiativeArchivePayload;
	'initiatives.create': LinearInitiativePayload;
	'initiatives.createUpdateReminder': LinearInitiativeUpdateReminderPayload;
	'initiatives.delete': LinearDeletePayload;
	'initiatives.filterSuggestion': LinearInitiativeFilterSuggestionPayload;
	'initiatives.get': LinearInitiative;
	'initiatives.list': LinearInitiativeConnection;
	'initiatives.removeLabel': LinearInitiativePayload;
	'initiatives.unarchive': LinearInitiativeArchivePayload;
	'initiatives.update': LinearInitiativePayload;
	'integrationTemplates.create': LinearIntegrationTemplatePayload;
	'integrationTemplates.delete': LinearDeletePayload;
	'integrationTemplates.get': LinearIntegrationTemplate;
	'integrationTemplates.list': LinearIntegrationTemplateConnection;
	'integrations.archive': LinearDeletePayload;
	'integrations.connectAirbyte': LinearIntegrationPayload;
	'integrations.connectGitHubEnterpriseServer': LinearGitHubEnterpriseServerPayload;
	'integrations.connectGitlab': LinearGitLabIntegrationCreatePayload;
	'integrations.connectJiraPersonal': LinearIntegrationPayload;
	'integrations.connectZendesk': LinearIntegrationPayload;
	'integrations.delete': LinearDeletePayload;
	'integrations.get': LinearIntegration;
	'integrations.githubCommitCreate': LinearGitHubCommitIntegrationPayload;
	'integrations.githubImportRefresh': LinearIntegrationPayload;
	'integrations.githubRemoveCodeAccess': LinearIntegrationGithubRemoveCodeAccessPayload;
	'integrations.gitlabRotate': LinearIntegrationPayload;
	'integrations.gitlabTestConnection': LinearGitLabTestConnectionPayload;
	'integrations.gitlabUpdateRotationSettings': LinearIntegrationPayload;
	'integrations.gitlabUpdateToken': LinearIntegrationPayload;
	'integrations.hasScopes': LinearIntegrationHasScopesPayload;
	'integrations.intercomDelete': LinearIntegrationPayload;
	'integrations.list': LinearIntegrationConnection;
	'integrations.listArchived': Array<LinearArchivedIntegrationPayload>;
	'integrations.refreshGoogleSheetsData': LinearIntegrationPayload;
	'integrations.request': LinearIntegrationRequestPayload;
	'integrations.slackOrAsksUpdateSlackTeamName': LinearIntegrationSlackWorkspaceNamePayload;
	'integrations.verifyGitHubEnterpriseServerInstallation': LinearGitHubEnterpriseServerInstallVerificationPayload;
	'integrationsSettings.create': LinearIntegrationsSettingsPayload;
	'integrationsSettings.get': LinearIntegrationsSettings;
	'integrationsSettings.update': LinearIntegrationsSettingsPayload;
	'issueImports.checkCsv': LinearIssueImportCheckPayload;
	'issueImports.checkJql': LinearIssueImportJqlCheckPayload;
	'issueImports.checkSync': LinearIssueImportSyncCheckPayload;
	'issueImports.createAsana': LinearIssueImportPayload;
	'issueImports.createClubhouse': LinearIssueImportPayload;
	'issueImports.createCsvJira': LinearIssueImportPayload;
	'issueImports.createGithub': LinearIssueImportPayload;
	'issueImports.createJira': LinearIssueImportPayload;
	'issueImports.delete': LinearIssueImportDeletePayload;
	'issueImports.process': LinearIssueImportPayload;
	'issueImports.update': LinearIssueImportPayload;
	'issueLabels.create': LinearIssueLabelPayload;
	'issueLabels.delete': LinearDeletePayload;
	'issueLabels.get': LinearIssueLabel;
	'issueLabels.restore': LinearIssueLabelPayload;
	'issueLabels.retire': LinearIssueLabelPayload;
	'issueLabels.update': LinearIssueLabelPayload;
	'issueRelations.delete': LinearDeletePayload;
	'issueRelations.get': LinearIssueRelation;
	'issueRelations.listAll': LinearIssueRelationConnection;
	'issueRelations.update': LinearIssueRelationPayload;
	'issueToReleases.create': LinearIssueToReleasePayload;
	'issueToReleases.delete': LinearDeletePayload;
	'issueToReleases.deleteByIssueAndRelease': LinearDeletePayload;
	'issueToReleases.get': LinearIssueToRelease;
	'issueToReleases.list': LinearIssueToReleaseConnection;
	'issues.addLabel': LinearIssuePayload;
	'issues.archive': LinearIssueArchivePayload;
	'issues.batchCreate': LinearIssueBatchPayload;
	'issues.batchUpdate': LinearIssueBatchPayload;
	'issues.createCsvExport': LinearCreateCsvExportReportPayload;
	'issues.externalSyncDisable': LinearIssuePayload;
	'issues.filterSuggestion': LinearIssueFilterSuggestionPayload;
	'issues.findByBranchName': LinearIssue | null;
	'issues.listByFigmaFileKey': LinearIssueConnection;
	'issues.priorityValues': Array<LinearIssuePriorityValue>;
	'issues.removeLabel': LinearIssuePayload;
	'issues.repositorySuggestions': LinearRepositorySuggestionsPayload;
	'issues.search': LinearIssueSearchPayload;
	'issues.setReminder': LinearIssuePayload;
	'issues.share': LinearIssuePayload;
	'issues.subscribe': LinearIssuePayload;
	'issues.titleSuggestionFromCustomerRequest': LinearIssueTitleSuggestionFromCustomerRequestPayload;
	'issues.unarchive': LinearIssueArchivePayload;
	'issues.unshare': LinearIssuePayload;
	'issues.unsubscribe': LinearIssuePayload;
	'jiraProjects.batchMigrate': LinearJiraProjectBatchMigratePayload;
	'jiraProjects.get': LinearJiraProject;
	'jiraProjects.list': LinearJiraProjectConnection;
	'notificationSubscriptions.create': LinearNotificationSubscriptionPayload;
	'notificationSubscriptions.get': LinearNotificationSubscription;
	'notificationSubscriptions.list': LinearNotificationSubscriptionConnection;
	'notificationSubscriptions.update': LinearNotificationSubscriptionPayload;
	'notifications.archive': LinearNotificationArchivePayload;
	'notifications.archiveAll': LinearNotificationBatchActionPayload;
	'notifications.get': LinearNotification;
	'notifications.list': LinearNotificationConnection;
	'notifications.listInbox': LinearNotificationConnection;
	'notifications.markReadAll': LinearNotificationBatchActionPayload;
	'notifications.markUnreadAll': LinearNotificationBatchActionPayload;
	'notifications.snoozeAll': LinearNotificationBatchActionPayload;
	'notifications.unarchive': LinearNotificationArchivePayload;
	'notifications.unsnoozeAll': LinearNotificationBatchActionPayload;
	'notifications.update': LinearNotificationPayload;
	'notifications.updateInbox': LinearInboxNotificationUpdatePayload;
	'oauthApplications.archive': LinearOAuthApplicationArchivePayload;
	'oauthApplications.codingSessionTrustedSource': LinearOAuthApplicationCodingSessionTrustedSource;
	'oauthApplications.create': LinearOAuthApplicationCreatePayload;
	'oauthApplications.get': LinearOAuthApplication;
	'oauthApplications.list': Array<LinearOAuthApplication>;
	'oauthApplications.rotateSecret': LinearOAuthApplicationRotateSecretPayload;
	'oauthApplications.rotateWebhookSecret': LinearOAuthApplicationRotateWebhookSecretPayload;
	'oauthApplications.update': LinearOAuthApplicationPayload;
	'organizationDomains.delete': LinearDeletePayload;
	'organizationInvites.create': LinearOrganizationInvitePayload;
	'organizationInvites.delete': LinearDeletePayload;
	'organizationInvites.details': LinearOrganizationInviteDetailsPayload;
	'organizationInvites.get': LinearOrganizationInvite;
	'organizationInvites.list': LinearOrganizationInviteConnection;
	'organizationInvites.resend': LinearDeletePayload;
	'organizationInvites.resendByEmail': LinearDeletePayload;
	'organizationInvites.update': LinearOrganizationInvitePayload;
	'organizations.exists': LinearOrganizationExistsPayload;
	'organizations.get': LinearOrganization;
	'organizations.quotas': LinearOrganizationQuotaConnection;
	'organizations.startTrialForPlan': LinearOrganizationStartTrialPayload;
	'organizations.update': LinearOrganizationPayload;
	'projectLabels.create': LinearProjectLabelPayload;
	'projectLabels.delete': LinearDeletePayload;
	'projectLabels.get': LinearProjectLabel;
	'projectLabels.list': LinearProjectLabelConnection;
	'projectLabels.restore': LinearProjectLabelPayload;
	'projectLabels.retire': LinearProjectLabelPayload;
	'projectLabels.update': LinearProjectLabelPayload;
	'projectMilestones.create': LinearProjectMilestonePayload;
	'projectMilestones.delete': LinearDeletePayload;
	'projectMilestones.get': LinearProjectMilestone;
	'projectMilestones.list': LinearProjectMilestoneConnection;
	'projectMilestones.move': LinearProjectMilestoneMovePayload;
	'projectMilestones.update': LinearProjectMilestonePayload;
	'projectRelations.create': LinearProjectRelationPayload;
	'projectRelations.delete': LinearDeletePayload;
	'projectRelations.get': LinearProjectRelation;
	'projectRelations.list': LinearProjectRelationConnection;
	'projectRelations.update': LinearProjectRelationPayload;
	'projectStatuses.archive': LinearProjectStatusArchivePayload;
	'projectStatuses.create': LinearProjectStatusPayload;
	'projectStatuses.get': LinearProjectStatus;
	'projectStatuses.list': LinearProjectStatusConnection;
	'projectStatuses.unarchive': LinearProjectStatusArchivePayload;
	'projectStatuses.update': LinearProjectStatusPayload;
	'projectUpdates.archive': LinearProjectUpdateArchivePayload;
	'projectUpdates.create': LinearProjectUpdatePayload;
	'projectUpdates.get': LinearProjectUpdate;
	'projectUpdates.list': LinearProjectUpdateConnection;
	'projectUpdates.unarchive': LinearProjectUpdateArchivePayload;
	'projectUpdates.update': LinearProjectUpdatePayload;
	'projects.addLabel': LinearProjectPayload;
	'projects.createUpdateReminder': LinearProjectUpdateReminderPayload;
	'projects.externalSyncDisable': LinearProjectPayload;
	'projects.filterSuggestion': LinearProjectFilterSuggestionPayload;
	'projects.removeLabel': LinearProjectPayload;
	'projects.search': LinearProjectSearchPayload;
	'projects.unarchive': LinearProjectArchivePayload;
	'rateLimitStatus.get': LinearRateLimitPayload;
	'reactions.create': LinearReactionPayload;
	'reactions.delete': LinearDeletePayload;
	'releaseNotes.create': LinearReleaseNotePayload;
	'releaseNotes.delete': LinearDeletePayload;
	'releaseNotes.get': LinearReleaseNote;
	'releaseNotes.list': LinearReleaseNoteConnection;
	'releaseNotes.update': LinearReleaseNotePayload;
	'releasePipelines.archive': LinearReleasePipelineArchivePayload;
	'releasePipelines.create': LinearReleasePipelinePayload;
	'releasePipelines.delete': LinearReleasePipelineArchivePayload;
	'releasePipelines.get': LinearReleasePipeline;
	'releasePipelines.list': LinearReleasePipelineConnection;
	'releasePipelines.unarchive': LinearReleasePipelineArchivePayload;
	'releasePipelines.update': LinearReleasePipelinePayload;
	'releaseStages.archive': LinearReleaseStageArchivePayload;
	'releaseStages.create': LinearReleaseStagePayload;
	'releaseStages.get': LinearReleaseStage;
	'releaseStages.list': LinearReleaseStageConnection;
	'releaseStages.unarchive': LinearReleaseStageArchivePayload;
	'releaseStages.update': LinearReleaseStagePayload;
	'releases.archive': LinearReleaseArchivePayload;
	'releases.complete': LinearReleasePayload;
	'releases.create': LinearReleasePayload;
	'releases.delete': LinearReleaseArchivePayload;
	'releases.get': LinearRelease;
	'releases.list': LinearReleaseConnection;
	'releases.search': Array<LinearRelease>;
	'releases.sync': LinearReleasePayload;
	'releases.unarchive': LinearReleaseArchivePayload;
	'releases.update': LinearReleasePayload;
	'releases.updateByPipeline': LinearReleasePayload;
	'search.semantic': LinearSemanticSearchPayload;
	'teamKeys.delete': LinearDeletePayload;
	'teamMemberships.create': LinearTeamMembershipPayload;
	'teamMemberships.delete': LinearDeletePayload;
	'teamMemberships.get': LinearTeamMembership;
	'teamMemberships.list': LinearTeamMembershipConnection;
	'teamMemberships.update': LinearTeamMembershipPayload;
	'teams.create': LinearTeamPayload;
	'teams.delete': LinearDeletePayload;
	'teams.deleteCycles': LinearTeamPayload;
	'teams.listAdministrable': LinearTeamConnection;
	'teams.slaConfigurations': Array<LinearSlaConfiguration>;
	'teams.unarchive': LinearTeamArchivePayload;
	'teams.update': LinearTeamPayload;
	'templates.create': LinearTemplatePayload;
	'templates.delete': LinearDeletePayload;
	'templates.get': LinearTemplate;
	'templates.list': Array<LinearTemplate>;
	'templates.listForIntegration': Array<LinearTemplate>;
	'templates.search': Array<LinearTemplate>;
	'templates.update': LinearTemplatePayload;
	'timeSchedules.create': LinearTimeSchedulePayload;
	'timeSchedules.delete': LinearDeletePayload;
	'timeSchedules.get': LinearTimeSchedule;
	'timeSchedules.list': LinearTimeScheduleConnection;
	'timeSchedules.refreshIntegrationSchedule': LinearTimeSchedulePayload;
	'timeSchedules.update': LinearTimeSchedulePayload;
	'timeSchedules.upsertExternal': LinearTimeSchedulePayload;
	'triageResponsibilities.create': LinearTriageResponsibilityPayload;
	'triageResponsibilities.delete': LinearDeletePayload;
	'triageResponsibilities.get': LinearTriageResponsibility;
	'triageResponsibilities.list': LinearTriageResponsibilityConnection;
	'triageResponsibilities.update': LinearTriageResponsibilityPayload;
	'usageAlerts.get': LinearUsageAlert;
	'usageAlerts.list': LinearUsageAlertConnection;
	'userSettings.get': LinearUserSettings;
	'userSettings.resetFlags': LinearUserSettingsFlagsResetPayload;
	'userSettings.update': LinearUserSettingsPayload;
	'userSettings.updateFlag': LinearUserSettingsFlagPayload;
	'userSettings.updateNotificationChannel': LinearUserSettingsPayload;
	'users.changeRole': LinearUserAdminPayload;
	'users.disconnectExternalUser': LinearUserPayload;
	'users.listMySessions': Array<LinearAuthenticationSessionResponse>;
	'users.listSessions': Array<LinearAuthenticationSessionResponse>;
	'users.me': LinearUser;
	'users.revokeAllSessions': LinearUserAdminPayload;
	'users.revokeSession': LinearUserAdminPayload;
	'users.suspend': LinearUserAdminPayload;
	'users.unlinkFromIdentityProvider': LinearUserAdminPayload;
	'users.unsuspend': LinearUserAdminPayload;
	'users.update': LinearUserPayload;
	'viewPreferences.create': LinearViewPreferencesPayload;
	'viewPreferences.delete': LinearDeletePayload;
	'viewPreferences.getForUser': LinearViewPreferences | null;
	'viewPreferences.update': LinearViewPreferencesPayload;
	'webhooks.create': LinearWebhookPayload;
	'webhooks.delete': LinearDeletePayload;
	'webhooks.get': LinearWebhook;
	'webhooks.list': LinearWebhookConnection;
	'webhooks.rotateSecret': LinearWebhookRotateSecretPayload;
	'webhooks.update': LinearWebhookPayload;
	'workflowStates.archive': LinearWorkflowStateArchivePayload;
	'workflowStates.create': LinearWorkflowStatePayload;
	'workflowStates.get': LinearWorkflowState;
	'workflowStates.update': LinearWorkflowStatePayload;
};
