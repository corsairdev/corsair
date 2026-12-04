// Generated from github/rest-api-description@cc4c0f2eadf3 (2022-11-28). Run the GitHub generator to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from './openapi-schema';
import { createGithubOperation as op } from './operations';
export const githubGeneratedEndpointsNested = {
	actions: {
		addCustomLabelsToSelfHostedRunnerForOrg: op(
			'actions.addCustomLabelsToSelfHostedRunnerForOrg',
		),
		addCustomLabelsToSelfHostedRunnerForRepo: op(
			'actions.addCustomLabelsToSelfHostedRunnerForRepo',
		),
		addRepoAccessToSelfHostedRunnerGroupInOrg: op(
			'actions.addRepoAccessToSelfHostedRunnerGroupInOrg',
		),
		addSelectedRepoToOrgSecret: op('actions.addSelectedRepoToOrgSecret'),
		addSelectedRepoToOrgVariable: op('actions.addSelectedRepoToOrgVariable'),
		addSelfHostedRunnerToGroupForOrg: op(
			'actions.addSelfHostedRunnerToGroupForOrg',
		),
		approveWorkflowRun: op('actions.approveWorkflowRun'),
		cancelWorkflowRun: op('actions.cancelWorkflowRun'),
		createEnvironmentVariable: op('actions.createEnvironmentVariable'),
		createHostedRunnerForOrg: op('actions.createHostedRunnerForOrg'),
		createOrUpdateEnvironmentSecret: op(
			'actions.createOrUpdateEnvironmentSecret',
		),
		createOrUpdateOrgSecret: op('actions.createOrUpdateOrgSecret'),
		createOrUpdateRepoSecret: op('actions.createOrUpdateRepoSecret'),
		createOrgActionsPolicy: op('actions.createOrgActionsPolicy'),
		createOrgVariable: op('actions.createOrgVariable'),
		createRegistrationTokenForOrg: op('actions.createRegistrationTokenForOrg'),
		createRegistrationTokenForRepo: op(
			'actions.createRegistrationTokenForRepo',
		),
		createRemoveTokenForOrg: op('actions.createRemoveTokenForOrg'),
		createRemoveTokenForRepo: op('actions.createRemoveTokenForRepo'),
		createRepoActionsPolicy: op('actions.createRepoActionsPolicy'),
		createRepoVariable: op('actions.createRepoVariable'),
		createSelfHostedRunnerGroupForOrg: op(
			'actions.createSelfHostedRunnerGroupForOrg',
		),
		createWorkflowDispatch: op('actions.createWorkflowDispatch'),
		deleteActionsCacheById: op('actions.deleteActionsCacheById'),
		deleteActionsCacheByKey: op('actions.deleteActionsCacheByKey'),
		deleteArtifact: op('actions.deleteArtifact'),
		deleteCustomImageFromOrg: op('actions.deleteCustomImageFromOrg'),
		deleteCustomImageVersionFromOrg: op(
			'actions.deleteCustomImageVersionFromOrg',
		),
		deleteEnvironmentSecret: op('actions.deleteEnvironmentSecret'),
		deleteEnvironmentVariable: op('actions.deleteEnvironmentVariable'),
		deleteHostedRunnerForOrg: op('actions.deleteHostedRunnerForOrg'),
		deleteOrgActionsPolicy: op('actions.deleteOrgActionsPolicy'),
		deleteOrgSecret: op('actions.deleteOrgSecret'),
		deleteOrgVariable: op('actions.deleteOrgVariable'),
		deleteRepoActionsPolicy: op('actions.deleteRepoActionsPolicy'),
		deleteRepoSecret: op('actions.deleteRepoSecret'),
		deleteRepoVariable: op('actions.deleteRepoVariable'),
		deleteSelfHostedRunnerFromOrg: op('actions.deleteSelfHostedRunnerFromOrg'),
		deleteSelfHostedRunnerFromRepo: op(
			'actions.deleteSelfHostedRunnerFromRepo',
		),
		deleteSelfHostedRunnerGroupFromOrg: op(
			'actions.deleteSelfHostedRunnerGroupFromOrg',
		),
		deleteWorkflowRun: op('actions.deleteWorkflowRun'),
		deleteWorkflowRunLogs: op('actions.deleteWorkflowRunLogs'),
		disableSelectedRepositoryGithubActionsOrganization: op(
			'actions.disableSelectedRepositoryGithubActionsOrganization',
		),
		disableSelectedRepositorySelfHostedRunnersOrganization: op(
			'actions.disableSelectedRepositorySelfHostedRunnersOrganization',
		),
		disableWorkflow: op('actions.disableWorkflow'),
		downloadArtifact: op('actions.downloadArtifact'),
		downloadJobLogsForWorkflowRun: op('actions.downloadJobLogsForWorkflowRun'),
		downloadStepLogsForWorkflowRunJob: op(
			'actions.downloadStepLogsForWorkflowRunJob',
		),
		downloadWorkflowRunAttemptLogs: op(
			'actions.downloadWorkflowRunAttemptLogs',
		),
		downloadWorkflowRunLogs: op('actions.downloadWorkflowRunLogs'),
		enableSelectedRepositoryGithubActionsOrganization: op(
			'actions.enableSelectedRepositoryGithubActionsOrganization',
		),
		enableSelectedRepositorySelfHostedRunnersOrganization: op(
			'actions.enableSelectedRepositorySelfHostedRunnersOrganization',
		),
		enableWorkflow: op('actions.enableWorkflow'),
		forceCancelWorkflowRun: op('actions.forceCancelWorkflowRun'),
		generateRunnerJitconfigForOrg: op('actions.generateRunnerJitconfigForOrg'),
		generateRunnerJitconfigForRepo: op(
			'actions.generateRunnerJitconfigForRepo',
		),
		getActionsCacheList: op('actions.getActionsCacheList'),
		getActionsCacheRetentionLimitForEnterprise: op(
			'actions.getActionsCacheRetentionLimitForEnterprise',
		),
		getActionsCacheRetentionLimitForOrganization: op(
			'actions.getActionsCacheRetentionLimitForOrganization',
		),
		getActionsCacheRetentionLimitForRepository: op(
			'actions.getActionsCacheRetentionLimitForRepository',
		),
		getActionsCacheStorageLimitForEnterprise: op(
			'actions.getActionsCacheStorageLimitForEnterprise',
		),
		getActionsCacheStorageLimitForOrganization: op(
			'actions.getActionsCacheStorageLimitForOrganization',
		),
		getActionsCacheStorageLimitForRepository: op(
			'actions.getActionsCacheStorageLimitForRepository',
		),
		getActionsCacheUsage: op('actions.getActionsCacheUsage'),
		getActionsCacheUsageByRepoForOrg: op(
			'actions.getActionsCacheUsageByRepoForOrg',
		),
		getActionsCacheUsageForOrg: op('actions.getActionsCacheUsageForOrg'),
		getAllowedActionsOrganization: op('actions.getAllowedActionsOrganization'),
		getAllowedActionsRepository: op('actions.getAllowedActionsRepository'),
		getArtifact: op('actions.getArtifact'),
		getArtifactAndLogRetentionSettingsOrganization: op(
			'actions.getArtifactAndLogRetentionSettingsOrganization',
		),
		getArtifactAndLogRetentionSettingsRepository: op(
			'actions.getArtifactAndLogRetentionSettingsRepository',
		),
		getConcurrencyGroupForRepository: op(
			'actions.getConcurrencyGroupForRepository',
		),
		getCustomImageForOrg: op('actions.getCustomImageForOrg'),
		getCustomImageVersionForOrg: op('actions.getCustomImageVersionForOrg'),
		getCustomOidcSubClaimForRepo: op('actions.getCustomOidcSubClaimForRepo'),
		getEnvironmentPublicKey: op('actions.getEnvironmentPublicKey'),
		getEnvironmentSecret: op('actions.getEnvironmentSecret'),
		getEnvironmentVariable: op('actions.getEnvironmentVariable'),
		getForkPrContributorApprovalPermissionsOrganization: op(
			'actions.getForkPrContributorApprovalPermissionsOrganization',
		),
		getForkPrContributorApprovalPermissionsRepository: op(
			'actions.getForkPrContributorApprovalPermissionsRepository',
		),
		getGithubActionsDefaultWorkflowPermissionsOrganization: op(
			'actions.getGithubActionsDefaultWorkflowPermissionsOrganization',
		),
		getGithubActionsDefaultWorkflowPermissionsRepository: op(
			'actions.getGithubActionsDefaultWorkflowPermissionsRepository',
		),
		getGithubActionsPermissionsOrganization: op(
			'actions.getGithubActionsPermissionsOrganization',
		),
		getGithubActionsPermissionsRepository: op(
			'actions.getGithubActionsPermissionsRepository',
		),
		getHostedRunnerForOrg: op('actions.getHostedRunnerForOrg'),
		getHostedRunnersGithubOwnedImagesForOrg: op(
			'actions.getHostedRunnersGithubOwnedImagesForOrg',
		),
		getHostedRunnersLimitsForOrg: op('actions.getHostedRunnersLimitsForOrg'),
		getHostedRunnersMachineSpecsForOrg: op(
			'actions.getHostedRunnersMachineSpecsForOrg',
		),
		getHostedRunnersPartnerImagesForOrg: op(
			'actions.getHostedRunnersPartnerImagesForOrg',
		),
		getHostedRunnersPlatformsForOrg: op(
			'actions.getHostedRunnersPlatformsForOrg',
		),
		getJobForWorkflowRun: op('actions.getJobForWorkflowRun'),
		getOrgActionsPolicies: op('actions.getOrgActionsPolicies'),
		getOrgActionsPolicy: op('actions.getOrgActionsPolicy'),
		getOrgPublicKey: op('actions.getOrgPublicKey'),
		getOrgSecret: op('actions.getOrgSecret'),
		getOrgVariable: op('actions.getOrgVariable'),
		getPendingDeploymentsForRun: op('actions.getPendingDeploymentsForRun'),
		getPrivateRepoForkPrWorkflowsSettingsOrganization: op(
			'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization',
		),
		getPrivateRepoForkPrWorkflowsSettingsRepository: op(
			'actions.getPrivateRepoForkPrWorkflowsSettingsRepository',
		),
		getRepoActionsPolicies: op('actions.getRepoActionsPolicies'),
		getRepoActionsPolicy: op('actions.getRepoActionsPolicy'),
		getRepoPublicKey: op('actions.getRepoPublicKey'),
		getRepoSecret: op('actions.getRepoSecret'),
		getRepoVariable: op('actions.getRepoVariable'),
		getReviewsForRun: op('actions.getReviewsForRun'),
		getRunnerVersionDeprecationForOrg: op(
			'actions.getRunnerVersionDeprecationForOrg',
		),
		getRunnerVersionDeprecationForRepo: op(
			'actions.getRunnerVersionDeprecationForRepo',
		),
		getSelfHostedRunnerForOrg: op('actions.getSelfHostedRunnerForOrg'),
		getSelfHostedRunnerForRepo: op('actions.getSelfHostedRunnerForRepo'),
		getSelfHostedRunnerGroupForOrg: op(
			'actions.getSelfHostedRunnerGroupForOrg',
		),
		getSelfHostedRunnersPermissionsOrganization: op(
			'actions.getSelfHostedRunnersPermissionsOrganization',
		),
		getWorkflowAccessToRepository: op('actions.getWorkflowAccessToRepository'),
		getWorkflowRun: op('actions.getWorkflowRun'),
		getWorkflowRunAttempt: op('actions.getWorkflowRunAttempt'),
		getWorkflowRunUsage: op('actions.getWorkflowRunUsage'),
		getWorkflowUsage: op('actions.getWorkflowUsage'),
		listArtifactsForRepo: op('actions.listArtifactsForRepo'),
		listConcurrencyGroupsForRepository: op(
			'actions.listConcurrencyGroupsForRepository',
		),
		listConcurrencyGroupsForWorkflowRun: op(
			'actions.listConcurrencyGroupsForWorkflowRun',
		),
		listCustomImageVersionsForOrg: op('actions.listCustomImageVersionsForOrg'),
		listCustomImagesForOrg: op('actions.listCustomImagesForOrg'),
		listEnvironmentSecrets: op('actions.listEnvironmentSecrets'),
		listEnvironmentVariables: op('actions.listEnvironmentVariables'),
		listGithubHostedRunnersInGroupForOrg: op(
			'actions.listGithubHostedRunnersInGroupForOrg',
		),
		listHostedRunnersForOrg: op('actions.listHostedRunnersForOrg'),
		listJobsForWorkflowRun: op('actions.listJobsForWorkflowRun'),
		listJobsForWorkflowRunAttempt: op('actions.listJobsForWorkflowRunAttempt'),
		listLabelsForSelfHostedRunnerForOrg: op(
			'actions.listLabelsForSelfHostedRunnerForOrg',
		),
		listLabelsForSelfHostedRunnerForRepo: op(
			'actions.listLabelsForSelfHostedRunnerForRepo',
		),
		listOrgSecrets: op('actions.listOrgSecrets'),
		listOrgVariables: op('actions.listOrgVariables'),
		listRepoAccessToSelfHostedRunnerGroupInOrg: op(
			'actions.listRepoAccessToSelfHostedRunnerGroupInOrg',
		),
		listRepoOrganizationSecrets: op('actions.listRepoOrganizationSecrets'),
		listRepoOrganizationVariables: op('actions.listRepoOrganizationVariables'),
		listRepoSecrets: op('actions.listRepoSecrets'),
		listRepoVariables: op('actions.listRepoVariables'),
		listRunnerApplicationsForOrg: op('actions.listRunnerApplicationsForOrg'),
		listRunnerApplicationsForRepo: op('actions.listRunnerApplicationsForRepo'),
		listSelectedReposForOrgSecret: op('actions.listSelectedReposForOrgSecret'),
		listSelectedReposForOrgVariable: op(
			'actions.listSelectedReposForOrgVariable',
		),
		listSelectedRepositoriesEnabledGithubActionsOrganization: op(
			'actions.listSelectedRepositoriesEnabledGithubActionsOrganization',
		),
		listSelectedRepositoriesSelfHostedRunnersOrganization: op(
			'actions.listSelectedRepositoriesSelfHostedRunnersOrganization',
		),
		listSelfHostedRunnerGroupsForOrg: op(
			'actions.listSelfHostedRunnerGroupsForOrg',
		),
		listSelfHostedRunnersForOrg: op('actions.listSelfHostedRunnersForOrg'),
		listSelfHostedRunnersForRepo: op('actions.listSelfHostedRunnersForRepo'),
		listSelfHostedRunnersInGroupForOrg: op(
			'actions.listSelfHostedRunnersInGroupForOrg',
		),
		listWorkflowRunArtifacts: op('actions.listWorkflowRunArtifacts'),
		listWorkflowRuns: op('actions.listWorkflowRuns'),
		reRunJobForWorkflowRun: op('actions.reRunJobForWorkflowRun'),
		reRunWorkflow: op('actions.reRunWorkflow'),
		reRunWorkflowFailedJobs: op('actions.reRunWorkflowFailedJobs'),
		removeAllCustomLabelsFromSelfHostedRunnerForOrg: op(
			'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg',
		),
		removeAllCustomLabelsFromSelfHostedRunnerForRepo: op(
			'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo',
		),
		removeCustomLabelFromSelfHostedRunnerForOrg: op(
			'actions.removeCustomLabelFromSelfHostedRunnerForOrg',
		),
		removeCustomLabelFromSelfHostedRunnerForRepo: op(
			'actions.removeCustomLabelFromSelfHostedRunnerForRepo',
		),
		removeRepoAccessToSelfHostedRunnerGroupInOrg: op(
			'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg',
		),
		removeSelectedRepoFromOrgSecret: op(
			'actions.removeSelectedRepoFromOrgSecret',
		),
		removeSelectedRepoFromOrgVariable: op(
			'actions.removeSelectedRepoFromOrgVariable',
		),
		removeSelfHostedRunnerFromGroupForOrg: op(
			'actions.removeSelfHostedRunnerFromGroupForOrg',
		),
		reviewCustomGatesForRun: op('actions.reviewCustomGatesForRun'),
		reviewPendingDeploymentsForRun: op(
			'actions.reviewPendingDeploymentsForRun',
		),
		setActionsCacheRetentionLimitForEnterprise: op(
			'actions.setActionsCacheRetentionLimitForEnterprise',
		),
		setActionsCacheRetentionLimitForOrganization: op(
			'actions.setActionsCacheRetentionLimitForOrganization',
		),
		setActionsCacheRetentionLimitForRepository: op(
			'actions.setActionsCacheRetentionLimitForRepository',
		),
		setActionsCacheStorageLimitForEnterprise: op(
			'actions.setActionsCacheStorageLimitForEnterprise',
		),
		setActionsCacheStorageLimitForOrganization: op(
			'actions.setActionsCacheStorageLimitForOrganization',
		),
		setActionsCacheStorageLimitForRepository: op(
			'actions.setActionsCacheStorageLimitForRepository',
		),
		setAllowedActionsOrganization: op('actions.setAllowedActionsOrganization'),
		setAllowedActionsRepository: op('actions.setAllowedActionsRepository'),
		setArtifactAndLogRetentionSettingsOrganization: op(
			'actions.setArtifactAndLogRetentionSettingsOrganization',
		),
		setArtifactAndLogRetentionSettingsRepository: op(
			'actions.setArtifactAndLogRetentionSettingsRepository',
		),
		setCustomLabelsForSelfHostedRunnerForOrg: op(
			'actions.setCustomLabelsForSelfHostedRunnerForOrg',
		),
		setCustomLabelsForSelfHostedRunnerForRepo: op(
			'actions.setCustomLabelsForSelfHostedRunnerForRepo',
		),
		setCustomOidcSubClaimForRepo: op('actions.setCustomOidcSubClaimForRepo'),
		setForkPrContributorApprovalPermissionsOrganization: op(
			'actions.setForkPrContributorApprovalPermissionsOrganization',
		),
		setForkPrContributorApprovalPermissionsRepository: op(
			'actions.setForkPrContributorApprovalPermissionsRepository',
		),
		setGithubActionsDefaultWorkflowPermissionsOrganization: op(
			'actions.setGithubActionsDefaultWorkflowPermissionsOrganization',
		),
		setGithubActionsDefaultWorkflowPermissionsRepository: op(
			'actions.setGithubActionsDefaultWorkflowPermissionsRepository',
		),
		setGithubActionsPermissionsOrganization: op(
			'actions.setGithubActionsPermissionsOrganization',
		),
		setGithubActionsPermissionsRepository: op(
			'actions.setGithubActionsPermissionsRepository',
		),
		setPrivateRepoForkPrWorkflowsSettingsOrganization: op(
			'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization',
		),
		setPrivateRepoForkPrWorkflowsSettingsRepository: op(
			'actions.setPrivateRepoForkPrWorkflowsSettingsRepository',
		),
		setRepoAccessToSelfHostedRunnerGroupInOrg: op(
			'actions.setRepoAccessToSelfHostedRunnerGroupInOrg',
		),
		setSelectedReposForOrgSecret: op('actions.setSelectedReposForOrgSecret'),
		setSelectedReposForOrgVariable: op(
			'actions.setSelectedReposForOrgVariable',
		),
		setSelectedRepositoriesEnabledGithubActionsOrganization: op(
			'actions.setSelectedRepositoriesEnabledGithubActionsOrganization',
		),
		setSelectedRepositoriesSelfHostedRunnersOrganization: op(
			'actions.setSelectedRepositoriesSelfHostedRunnersOrganization',
		),
		setSelfHostedRunnersInGroupForOrg: op(
			'actions.setSelfHostedRunnersInGroupForOrg',
		),
		setSelfHostedRunnersPermissionsOrganization: op(
			'actions.setSelfHostedRunnersPermissionsOrganization',
		),
		setWorkflowAccessToRepository: op('actions.setWorkflowAccessToRepository'),
		updateEnvironmentVariable: op('actions.updateEnvironmentVariable'),
		updateHostedRunnerForOrg: op('actions.updateHostedRunnerForOrg'),
		updateOrgActionsPolicy: op('actions.updateOrgActionsPolicy'),
		updateOrgVariable: op('actions.updateOrgVariable'),
		updateRepoActionsPolicy: op('actions.updateRepoActionsPolicy'),
		updateRepoVariable: op('actions.updateRepoVariable'),
		updateSelfHostedRunnerGroupForOrg: op(
			'actions.updateSelfHostedRunnerGroupForOrg',
		),
	},
	activity: {
		deleteRepoSubscription: op('activity.deleteRepoSubscription'),
		deleteThreadSubscription: op('activity.deleteThreadSubscription'),
		getFeeds: op('activity.getFeeds'),
		getRepoSubscription: op('activity.getRepoSubscription'),
		getStargazerCountForRepo: op('activity.getStargazerCountForRepo'),
		getStargazerHistoryForRepo: op('activity.getStargazerHistoryForRepo'),
		getThread: op('activity.getThread'),
		getThreadSubscriptionForAuthenticatedUser: op(
			'activity.getThreadSubscriptionForAuthenticatedUser',
		),
		listNotificationsForAuthenticatedUser: op(
			'activity.listNotificationsForAuthenticatedUser',
		),
		listRepoNotificationsForAuthenticatedUser: op(
			'activity.listRepoNotificationsForAuthenticatedUser',
		),
		listReposStarredByUser: op('activity.listReposStarredByUser'),
		listReposWatchedByUser: op('activity.listReposWatchedByUser'),
		listWatchedReposForAuthenticatedUser: op(
			'activity.listWatchedReposForAuthenticatedUser',
		),
		listWatchersForRepo: op('activity.listWatchersForRepo'),
		markNotificationsAsRead: op('activity.markNotificationsAsRead'),
		markRepoNotificationsAsRead: op('activity.markRepoNotificationsAsRead'),
		markThreadAsDone: op('activity.markThreadAsDone'),
		markThreadAsRead: op('activity.markThreadAsRead'),
		setRepoSubscription: op('activity.setRepoSubscription'),
		setThreadSubscription: op('activity.setThreadSubscription'),
	},
	agentAutomations: {
		attachAutomationTag: op('agentAutomations.attachAutomationTag'),
		createRepoAutomation: op('agentAutomations.createRepoAutomation'),
		createRepoAutomationTag: op('agentAutomations.createRepoAutomationTag'),
		createRepoAutomationTask: op('agentAutomations.createRepoAutomationTask'),
		deleteRepoAutomation: op('agentAutomations.deleteRepoAutomation'),
		deleteRepoAutomationTag: op('agentAutomations.deleteRepoAutomationTag'),
		detachAutomationTag: op('agentAutomations.detachAutomationTag'),
		editRepoAutomation: op('agentAutomations.editRepoAutomation'),
		getAutomationRevision: op('agentAutomations.getAutomationRevision'),
		getRepoAutomation: op('agentAutomations.getRepoAutomation'),
		getRepoAutomationTag: op('agentAutomations.getRepoAutomationTag'),
		listAutomationRevisions: op('agentAutomations.listAutomationRevisions'),
		listAutomations: op('agentAutomations.listAutomations'),
		listAvailableRepoAutomationTools: op(
			'agentAutomations.listAvailableRepoAutomationTools',
		),
		listAvailableRepoAutomationTriggers: op(
			'agentAutomations.listAvailableRepoAutomationTriggers',
		),
		listRepoAutomationTags: op('agentAutomations.listRepoAutomationTags'),
		listRepoAutomationTasks: op('agentAutomations.listRepoAutomationTasks'),
		listRepoAutomations: op('agentAutomations.listRepoAutomations'),
		updateRepoAutomationTag: op('agentAutomations.updateRepoAutomationTag'),
	},
	agentMerge: {
		deleteAgentMergeEnrollment: op('agentMerge.deleteAgentMergeEnrollment'),
		getAgentMergeEnrollment: op('agentMerge.getAgentMergeEnrollment'),
		putAgentMergeEnrollment: op('agentMerge.putAgentMergeEnrollment'),
	},
	agentTasks: {
		createTaskInRepo: op('agentTasks.createTaskInRepo'),
		getTaskById: op('agentTasks.getTaskById'),
		getTaskByRepoAndId: op('agentTasks.getTaskByRepoAndId'),
		listTasks: op('agentTasks.listTasks'),
		listTasksForRepo: op('agentTasks.listTasksForRepo'),
	},
	agents: {
		addSelectedRepoToOrgSecret: op('agents.addSelectedRepoToOrgSecret'),
		addSelectedRepoToOrgVariable: op('agents.addSelectedRepoToOrgVariable'),
		createOrUpdateOrgSecret: op('agents.createOrUpdateOrgSecret'),
		createOrUpdateRepoSecret: op('agents.createOrUpdateRepoSecret'),
		createOrgVariable: op('agents.createOrgVariable'),
		createRepoVariable: op('agents.createRepoVariable'),
		deleteOrgSecret: op('agents.deleteOrgSecret'),
		deleteOrgVariable: op('agents.deleteOrgVariable'),
		deleteRepoSecret: op('agents.deleteRepoSecret'),
		deleteRepoVariable: op('agents.deleteRepoVariable'),
		getOrgPublicKey: op('agents.getOrgPublicKey'),
		getOrgSecret: op('agents.getOrgSecret'),
		getOrgVariable: op('agents.getOrgVariable'),
		getRepoPublicKey: op('agents.getRepoPublicKey'),
		getRepoSecret: op('agents.getRepoSecret'),
		getRepoVariable: op('agents.getRepoVariable'),
		listOrgSecrets: op('agents.listOrgSecrets'),
		listOrgVariables: op('agents.listOrgVariables'),
		listRepoOrganizationSecrets: op('agents.listRepoOrganizationSecrets'),
		listRepoOrganizationVariables: op('agents.listRepoOrganizationVariables'),
		listRepoSecrets: op('agents.listRepoSecrets'),
		listRepoVariables: op('agents.listRepoVariables'),
		listSelectedReposForOrgSecret: op('agents.listSelectedReposForOrgSecret'),
		listSelectedReposForOrgVariable: op(
			'agents.listSelectedReposForOrgVariable',
		),
		removeSelectedRepoFromOrgSecret: op(
			'agents.removeSelectedRepoFromOrgSecret',
		),
		removeSelectedRepoFromOrgVariable: op(
			'agents.removeSelectedRepoFromOrgVariable',
		),
		setSelectedReposForOrgSecret: op('agents.setSelectedReposForOrgSecret'),
		setSelectedReposForOrgVariable: op('agents.setSelectedReposForOrgVariable'),
		updateOrgVariable: op('agents.updateOrgVariable'),
		updateRepoVariable: op('agents.updateRepoVariable'),
	},
	apiInsights: {
		getRouteStatsByActor: op('apiInsights.getRouteStatsByActor'),
		getSubjectStats: op('apiInsights.getSubjectStats'),
		getSummaryStats: op('apiInsights.getSummaryStats'),
		getSummaryStatsByActor: op('apiInsights.getSummaryStatsByActor'),
		getSummaryStatsByUser: op('apiInsights.getSummaryStatsByUser'),
		getTimeStats: op('apiInsights.getTimeStats'),
		getTimeStatsByActor: op('apiInsights.getTimeStatsByActor'),
		getTimeStatsByUser: op('apiInsights.getTimeStatsByUser'),
		getUserStats: op('apiInsights.getUserStats'),
	},
	apps: {
		addRepoToInstallationForAuthenticatedUser: op(
			'apps.addRepoToInstallationForAuthenticatedUser',
		),
		checkToken: op('apps.checkToken'),
		createFromManifest: op('apps.createFromManifest'),
		createInstallationAccessToken: op('apps.createInstallationAccessToken'),
		deleteAuthorization: op('apps.deleteAuthorization'),
		deleteInstallation: op('apps.deleteInstallation'),
		deleteToken: op('apps.deleteToken'),
		getAuthenticated: op('apps.getAuthenticated'),
		getBySlug: op('apps.getBySlug'),
		getInstallation: op('apps.getInstallation'),
		getOrgInstallation: op('apps.getOrgInstallation'),
		getRepoInstallation: op('apps.getRepoInstallation'),
		getSubscriptionPlanForAccount: op('apps.getSubscriptionPlanForAccount'),
		getSubscriptionPlanForAccountStubbed: op(
			'apps.getSubscriptionPlanForAccountStubbed',
		),
		getUserInstallation: op('apps.getUserInstallation'),
		getWebhookConfigForApp: op('apps.getWebhookConfigForApp'),
		getWebhookDelivery: op('apps.getWebhookDelivery'),
		listAccountsForPlan: op('apps.listAccountsForPlan'),
		listAccountsForPlanStubbed: op('apps.listAccountsForPlanStubbed'),
		listInstallationReposForAuthenticatedUser: op(
			'apps.listInstallationReposForAuthenticatedUser',
		),
		listInstallationRequestsForAuthenticatedApp: op(
			'apps.listInstallationRequestsForAuthenticatedApp',
		),
		listInstallations: op('apps.listInstallations'),
		listInstallationsForAuthenticatedUser: op(
			'apps.listInstallationsForAuthenticatedUser',
		),
		listPlans: op('apps.listPlans'),
		listPlansStubbed: op('apps.listPlansStubbed'),
		listReposAccessibleToInstallation: op(
			'apps.listReposAccessibleToInstallation',
		),
		listSubscriptionsForAuthenticatedUser: op(
			'apps.listSubscriptionsForAuthenticatedUser',
		),
		listSubscriptionsForAuthenticatedUserStubbed: op(
			'apps.listSubscriptionsForAuthenticatedUserStubbed',
		),
		listWebhookDeliveries: op('apps.listWebhookDeliveries'),
		redeliverWebhookDelivery: op('apps.redeliverWebhookDelivery'),
		removeRepoFromInstallationForAuthenticatedUser: op(
			'apps.removeRepoFromInstallationForAuthenticatedUser',
		),
		resetToken: op('apps.resetToken'),
		revokeInstallationAccessToken: op('apps.revokeInstallationAccessToken'),
		scopeToken: op('apps.scopeToken'),
		suspendInstallation: op('apps.suspendInstallation'),
		unsuspendInstallation: op('apps.unsuspendInstallation'),
		updateWebhookConfigForApp: op('apps.updateWebhookConfigForApp'),
	},
	billing: {
		createOrganizationBudget: op('billing.createOrganizationBudget'),
		deleteBudgetOrg: op('billing.deleteBudgetOrg'),
		getAllBudgetsOrg: op('billing.getAllBudgetsOrg'),
		getBudgetOrg: op('billing.getBudgetOrg'),
		getGithubBillingAiCreditUsageReportOrg: op(
			'billing.getGithubBillingAiCreditUsageReportOrg',
		),
		getGithubBillingAiCreditUsageReportUser: op(
			'billing.getGithubBillingAiCreditUsageReportUser',
		),
		getGithubBillingPremiumRequestUsageReportOrg: op(
			'billing.getGithubBillingPremiumRequestUsageReportOrg',
		),
		getGithubBillingPremiumRequestUsageReportUser: op(
			'billing.getGithubBillingPremiumRequestUsageReportUser',
		),
		getGithubBillingUsageReportOrg: op(
			'billing.getGithubBillingUsageReportOrg',
		),
		getGithubBillingUsageReportUser: op(
			'billing.getGithubBillingUsageReportUser',
		),
		getGithubBillingUsageSummaryReportOrg: op(
			'billing.getGithubBillingUsageSummaryReportOrg',
		),
		getGithubBillingUsageSummaryReportUser: op(
			'billing.getGithubBillingUsageSummaryReportUser',
		),
		updateBudgetOrg: op('billing.updateBudgetOrg'),
	},
	campaigns: {
		createCampaign: op('campaigns.createCampaign'),
		deleteCampaign: op('campaigns.deleteCampaign'),
		getCampaignSummary: op('campaigns.getCampaignSummary'),
		listOrgCampaigns: op('campaigns.listOrgCampaigns'),
		updateCampaign: op('campaigns.updateCampaign'),
	},
	checks: {
		create: op('checks.create'),
		createSuite: op('checks.createSuite'),
		get: op('checks.get'),
		getSuite: op('checks.getSuite'),
		listAnnotations: op('checks.listAnnotations'),
		listForRef: op('checks.listForRef'),
		listForSuite: op('checks.listForSuite'),
		listSuitesForRef: op('checks.listSuitesForRef'),
		rerequestRun: op('checks.rerequestRun'),
		rerequestSuite: op('checks.rerequestSuite'),
		setSuitesPreferences: op('checks.setSuitesPreferences'),
		update: op('checks.update'),
	},
	codeQuality: {
		getFinding: op('codeQuality.getFinding'),
		getSetup: op('codeQuality.getSetup'),
		listFindingsForRepo: op('codeQuality.listFindingsForRepo'),
		updateSetup: op('codeQuality.updateSetup'),
	},
	codeScanning: {
		commitAutofix: op('codeScanning.commitAutofix'),
		createAutofix: op('codeScanning.createAutofix'),
		createVariantAnalysis: op('codeScanning.createVariantAnalysis'),
		deleteAnalysis: op('codeScanning.deleteAnalysis'),
		deleteCodeqlDatabase: op('codeScanning.deleteCodeqlDatabase'),
		getAiScanEnablement: op('codeScanning.getAiScanEnablement'),
		getAiScanEnablementForOrg: op('codeScanning.getAiScanEnablementForOrg'),
		getAlert: op('codeScanning.getAlert'),
		getAnalysis: op('codeScanning.getAnalysis'),
		getAutofix: op('codeScanning.getAutofix'),
		getCodeqlDatabase: op('codeScanning.getCodeqlDatabase'),
		getDefaultSetup: op('codeScanning.getDefaultSetup'),
		getSarif: op('codeScanning.getSarif'),
		getVariantAnalysis: op('codeScanning.getVariantAnalysis'),
		getVariantAnalysisRepoTask: op('codeScanning.getVariantAnalysisRepoTask'),
		listAlertInstances: op('codeScanning.listAlertInstances'),
		listAlertsForOrg: op('codeScanning.listAlertsForOrg'),
		listAlertsForRepo: op('codeScanning.listAlertsForRepo'),
		listCodeqlDatabases: op('codeScanning.listCodeqlDatabases'),
		listRecentAnalyses: op('codeScanning.listRecentAnalyses'),
		updateAiScanEnablement: op('codeScanning.updateAiScanEnablement'),
		updateAiScanEnablementForOrg: op(
			'codeScanning.updateAiScanEnablementForOrg',
		),
		updateAlert: op('codeScanning.updateAlert'),
		updateDefaultSetup: op('codeScanning.updateDefaultSetup'),
		uploadSarif: op('codeScanning.uploadSarif'),
	},
	codeSecurity: {
		attachConfiguration: op('codeSecurity.attachConfiguration'),
		attachEnterpriseConfiguration: op(
			'codeSecurity.attachEnterpriseConfiguration',
		),
		createConfiguration: op('codeSecurity.createConfiguration'),
		createConfigurationForEnterprise: op(
			'codeSecurity.createConfigurationForEnterprise',
		),
		deleteConfiguration: op('codeSecurity.deleteConfiguration'),
		deleteConfigurationForEnterprise: op(
			'codeSecurity.deleteConfigurationForEnterprise',
		),
		detachConfiguration: op('codeSecurity.detachConfiguration'),
		getConfiguration: op('codeSecurity.getConfiguration'),
		getConfigurationForRepository: op(
			'codeSecurity.getConfigurationForRepository',
		),
		getConfigurationsForEnterprise: op(
			'codeSecurity.getConfigurationsForEnterprise',
		),
		getConfigurationsForOrg: op('codeSecurity.getConfigurationsForOrg'),
		getDefaultConfigurations: op('codeSecurity.getDefaultConfigurations'),
		getDefaultConfigurationsForEnterprise: op(
			'codeSecurity.getDefaultConfigurationsForEnterprise',
		),
		getRepositoriesForConfiguration: op(
			'codeSecurity.getRepositoriesForConfiguration',
		),
		getRepositoriesForEnterpriseConfiguration: op(
			'codeSecurity.getRepositoriesForEnterpriseConfiguration',
		),
		getSingleConfigurationForEnterprise: op(
			'codeSecurity.getSingleConfigurationForEnterprise',
		),
		setConfigurationAsDefault: op('codeSecurity.setConfigurationAsDefault'),
		setConfigurationAsDefaultForEnterprise: op(
			'codeSecurity.setConfigurationAsDefaultForEnterprise',
		),
		updateConfiguration: op('codeSecurity.updateConfiguration'),
		updateEnterpriseConfiguration: op(
			'codeSecurity.updateEnterpriseConfiguration',
		),
	},
	codesOfConduct: {
		getAllCodesOfConduct: op('codesOfConduct.getAllCodesOfConduct'),
		getConductCode: op('codesOfConduct.getConductCode'),
	},
	codespaces: {
		addRepositoryForSecretForAuthenticatedUser: op(
			'codespaces.addRepositoryForSecretForAuthenticatedUser',
		),
		addSelectedRepoToOrgSecret: op('codespaces.addSelectedRepoToOrgSecret'),
		checkPermissionsForDevcontainer: op(
			'codespaces.checkPermissionsForDevcontainer',
		),
		codespaceMachinesForAuthenticatedUser: op(
			'codespaces.codespaceMachinesForAuthenticatedUser',
		),
		createForAuthenticatedUser: op('codespaces.createForAuthenticatedUser'),
		createOrUpdateOrgSecret: op('codespaces.createOrUpdateOrgSecret'),
		createOrUpdateRepoSecret: op('codespaces.createOrUpdateRepoSecret'),
		createOrUpdateSecretForAuthenticatedUser: op(
			'codespaces.createOrUpdateSecretForAuthenticatedUser',
		),
		createWithPrForAuthenticatedUser: op(
			'codespaces.createWithPrForAuthenticatedUser',
		),
		createWithRepoForAuthenticatedUser: op(
			'codespaces.createWithRepoForAuthenticatedUser',
		),
		deleteForAuthenticatedUser: op('codespaces.deleteForAuthenticatedUser'),
		deleteFromOrganization: op('codespaces.deleteFromOrganization'),
		deleteOrgSecret: op('codespaces.deleteOrgSecret'),
		deleteRepoSecret: op('codespaces.deleteRepoSecret'),
		deleteSecretForAuthenticatedUser: op(
			'codespaces.deleteSecretForAuthenticatedUser',
		),
		exportForAuthenticatedUser: op('codespaces.exportForAuthenticatedUser'),
		getCodespacesForUserInOrg: op('codespaces.getCodespacesForUserInOrg'),
		getExportDetailsForAuthenticatedUser: op(
			'codespaces.getExportDetailsForAuthenticatedUser',
		),
		getForAuthenticatedUser: op('codespaces.getForAuthenticatedUser'),
		getOrgPublicKey: op('codespaces.getOrgPublicKey'),
		getOrgSecret: op('codespaces.getOrgSecret'),
		getPublicKeyForAuthenticatedUser: op(
			'codespaces.getPublicKeyForAuthenticatedUser',
		),
		getRepoPublicKey: op('codespaces.getRepoPublicKey'),
		getRepoSecret: op('codespaces.getRepoSecret'),
		getSecretForAuthenticatedUser: op(
			'codespaces.getSecretForAuthenticatedUser',
		),
		listDevcontainersInRepositoryForAuthenticatedUser: op(
			'codespaces.listDevcontainersInRepositoryForAuthenticatedUser',
		),
		listForAuthenticatedUser: op('codespaces.listForAuthenticatedUser'),
		listInOrganization: op('codespaces.listInOrganization'),
		listInRepositoryForAuthenticatedUser: op(
			'codespaces.listInRepositoryForAuthenticatedUser',
		),
		listOrgSecrets: op('codespaces.listOrgSecrets'),
		listRepoSecrets: op('codespaces.listRepoSecrets'),
		listRepositoriesForSecretForAuthenticatedUser: op(
			'codespaces.listRepositoriesForSecretForAuthenticatedUser',
		),
		listSecretsForAuthenticatedUser: op(
			'codespaces.listSecretsForAuthenticatedUser',
		),
		listSelectedReposForOrgSecret: op(
			'codespaces.listSelectedReposForOrgSecret',
		),
		preFlightWithRepoForAuthenticatedUser: op(
			'codespaces.preFlightWithRepoForAuthenticatedUser',
		),
		publishForAuthenticatedUser: op('codespaces.publishForAuthenticatedUser'),
		removeRepositoryForSecretForAuthenticatedUser: op(
			'codespaces.removeRepositoryForSecretForAuthenticatedUser',
		),
		removeSelectedRepoFromOrgSecret: op(
			'codespaces.removeSelectedRepoFromOrgSecret',
		),
		repoMachinesForAuthenticatedUser: op(
			'codespaces.repoMachinesForAuthenticatedUser',
		),
		setRepositoriesForSecretForAuthenticatedUser: op(
			'codespaces.setRepositoriesForSecretForAuthenticatedUser',
		),
		setSelectedReposForOrgSecret: op('codespaces.setSelectedReposForOrgSecret'),
		startForAuthenticatedUser: op('codespaces.startForAuthenticatedUser'),
		stopForAuthenticatedUser: op('codespaces.stopForAuthenticatedUser'),
		stopInOrganization: op('codespaces.stopInOrganization'),
		updateForAuthenticatedUser: op('codespaces.updateForAuthenticatedUser'),
	},
	copilot: {
		addCopilotSeatsForTeams: op('copilot.addCopilotSeatsForTeams'),
		addCopilotSeatsForUsers: op('copilot.addCopilotSeatsForUsers'),
		addOrganizationsToEnterpriseCodingAgentPolicy: op(
			'copilot.addOrganizationsToEnterpriseCodingAgentPolicy',
		),
		cancelCopilotSeatAssignmentForTeams: op(
			'copilot.cancelCopilotSeatAssignmentForTeams',
		),
		cancelCopilotSeatAssignmentForUsers: op(
			'copilot.cancelCopilotSeatAssignmentForUsers',
		),
		copilotContentExclusionForOrganization: op(
			'copilot.copilotContentExclusionForOrganization',
		),
		copilotEnterpriseOneDayUsageMetrics: op(
			'copilot.copilotEnterpriseOneDayUsageMetrics',
		),
		copilotEnterpriseReposOneDayReport: op(
			'copilot.copilotEnterpriseReposOneDayReport',
		),
		copilotEnterpriseUsageMetrics: op('copilot.copilotEnterpriseUsageMetrics'),
		copilotEnterpriseUserTeamsOneDayReport: op(
			'copilot.copilotEnterpriseUserTeamsOneDayReport',
		),
		copilotOrganizationOneDayUsageMetrics: op(
			'copilot.copilotOrganizationOneDayUsageMetrics',
		),
		copilotOrganizationReposOneDayReport: op(
			'copilot.copilotOrganizationReposOneDayReport',
		),
		copilotOrganizationUsageMetrics: op(
			'copilot.copilotOrganizationUsageMetrics',
		),
		copilotOrganizationUserTeamsOneDayReport: op(
			'copilot.copilotOrganizationUserTeamsOneDayReport',
		),
		copilotOrganizationUsersOneDayUsageMetrics: op(
			'copilot.copilotOrganizationUsersOneDayUsageMetrics',
		),
		copilotOrganizationUsersUsageMetrics: op(
			'copilot.copilotOrganizationUsersUsageMetrics',
		),
		copilotUsersOneDayUsageMetrics: op(
			'copilot.copilotUsersOneDayUsageMetrics',
		),
		copilotUsersUsageMetrics: op('copilot.copilotUsersUsageMetrics'),
		deleteCopilotTeamCustomizations: op(
			'copilot.deleteCopilotTeamCustomizations',
		),
		disableCopilotCodingAgentForRepositoryInOrganization: op(
			'copilot.disableCopilotCodingAgentForRepositoryInOrganization',
		),
		enableCopilotCodingAgentForRepositoryInOrganization: op(
			'copilot.enableCopilotCodingAgentForRepositoryInOrganization',
		),
		getCopilotCloudAgentConfiguration: op(
			'copilot.getCopilotCloudAgentConfiguration',
		),
		getCopilotCodingAgentPermissionsOrganization: op(
			'copilot.getCopilotCodingAgentPermissionsOrganization',
		),
		getCopilotOrganizationDetails: op('copilot.getCopilotOrganizationDetails'),
		getCopilotSeatDetailsForUser: op('copilot.getCopilotSeatDetailsForUser'),
		getCopilotTeamCustomizations: op('copilot.getCopilotTeamCustomizations'),
		getEnterpriseCodeReviewPolicy: op('copilot.getEnterpriseCodeReviewPolicy'),
		getOrganizationCodeReviewPolicy: op(
			'copilot.getOrganizationCodeReviewPolicy',
		),
		getOrganizationCodeReviewRunner: op(
			'copilot.getOrganizationCodeReviewRunner',
		),
		getOrganizationCodeReviewSettings: op(
			'copilot.getOrganizationCodeReviewSettings',
		),
		getRepositoryCodeReviewSettings: op(
			'copilot.getRepositoryCodeReviewSettings',
		),
		listCopilotCodingAgentSelectedRepositoriesForOrganization: op(
			'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization',
		),
		listCopilotSeats: op('copilot.listCopilotSeats'),
		removeOrganizationsFromEnterpriseCodingAgentPolicy: op(
			'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy',
		),
		setCopilotCodingAgentPermissionsOrganization: op(
			'copilot.setCopilotCodingAgentPermissionsOrganization',
		),
		setCopilotCodingAgentSelectedRepositoriesForOrganization: op(
			'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization',
		),
		setCopilotContentExclusionForOrganization: op(
			'copilot.setCopilotContentExclusionForOrganization',
		),
		setCopilotTeamCustomizations: op('copilot.setCopilotTeamCustomizations'),
		setEnterpriseCodeReviewPolicy: op('copilot.setEnterpriseCodeReviewPolicy'),
		setEnterpriseCodingAgentPolicy: op(
			'copilot.setEnterpriseCodingAgentPolicy',
		),
		setOrganizationCodeReviewPolicy: op(
			'copilot.setOrganizationCodeReviewPolicy',
		),
		setOrganizationCodeReviewRunner: op(
			'copilot.setOrganizationCodeReviewRunner',
		),
		updateOrganizationCodeReviewSettings: op(
			'copilot.updateOrganizationCodeReviewSettings',
		),
		updateRepositoryCodeReviewSettings: op(
			'copilot.updateRepositoryCodeReviewSettings',
		),
	},
	copilotSpaces: {
		addCollaboratorForOrg: op('copilotSpaces.addCollaboratorForOrg'),
		addCollaboratorForUser: op('copilotSpaces.addCollaboratorForUser'),
		createForOrg: op('copilotSpaces.createForOrg'),
		createForUser: op('copilotSpaces.createForUser'),
		createResourceForOrg: op('copilotSpaces.createResourceForOrg'),
		createResourceForUser: op('copilotSpaces.createResourceForUser'),
		deleteForOrg: op('copilotSpaces.deleteForOrg'),
		deleteForUser: op('copilotSpaces.deleteForUser'),
		deleteResourceForOrg: op('copilotSpaces.deleteResourceForOrg'),
		deleteResourceForUser: op('copilotSpaces.deleteResourceForUser'),
		getForOrg: op('copilotSpaces.getForOrg'),
		getForUser: op('copilotSpaces.getForUser'),
		getResourceForOrg: op('copilotSpaces.getResourceForOrg'),
		getResourceForUser: op('copilotSpaces.getResourceForUser'),
		listCollaboratorsForOrg: op('copilotSpaces.listCollaboratorsForOrg'),
		listCollaboratorsForUser: op('copilotSpaces.listCollaboratorsForUser'),
		listForOrg: op('copilotSpaces.listForOrg'),
		listForUser: op('copilotSpaces.listForUser'),
		listResourcesForOrg: op('copilotSpaces.listResourcesForOrg'),
		listResourcesForUser: op('copilotSpaces.listResourcesForUser'),
		removeCollaboratorForOrg: op('copilotSpaces.removeCollaboratorForOrg'),
		removeCollaboratorForUser: op('copilotSpaces.removeCollaboratorForUser'),
		updateCollaboratorForOrg: op('copilotSpaces.updateCollaboratorForOrg'),
		updateCollaboratorForUser: op('copilotSpaces.updateCollaboratorForUser'),
		updateForOrg: op('copilotSpaces.updateForOrg'),
		updateForUser: op('copilotSpaces.updateForUser'),
		updateResourceForOrg: op('copilotSpaces.updateResourceForOrg'),
		updateResourceForUser: op('copilotSpaces.updateResourceForUser'),
	},
	credentials: {
		revoke: op('credentials.revoke'),
	},
	dependabot: {
		addSelectedRepoToOrgSecret: op('dependabot.addSelectedRepoToOrgSecret'),
		createOrUpdateOrgSecret: op('dependabot.createOrUpdateOrgSecret'),
		createOrUpdateRepoSecret: op('dependabot.createOrUpdateRepoSecret'),
		deleteOrgSecret: op('dependabot.deleteOrgSecret'),
		deleteRepoSecret: op('dependabot.deleteRepoSecret'),
		getAlert: op('dependabot.getAlert'),
		getOrgPublicKey: op('dependabot.getOrgPublicKey'),
		getOrgSecret: op('dependabot.getOrgSecret'),
		getRepoPublicKey: op('dependabot.getRepoPublicKey'),
		getRepoSecret: op('dependabot.getRepoSecret'),
		getRepositoryRunnerSettings: op('dependabot.getRepositoryRunnerSettings'),
		listAlertsForEnterprise: op('dependabot.listAlertsForEnterprise'),
		listAlertsForOrg: op('dependabot.listAlertsForOrg'),
		listAlertsForRepo: op('dependabot.listAlertsForRepo'),
		listOrgSecrets: op('dependabot.listOrgSecrets'),
		listRepoSecrets: op('dependabot.listRepoSecrets'),
		listSelectedReposForOrgSecret: op(
			'dependabot.listSelectedReposForOrgSecret',
		),
		removeSelectedRepoFromOrgSecret: op(
			'dependabot.removeSelectedRepoFromOrgSecret',
		),
		repositoryAccessForEnterprise: op(
			'dependabot.repositoryAccessForEnterprise',
		),
		repositoryAccessForOrg: op('dependabot.repositoryAccessForOrg'),
		setRepositoryAccessDefaultLevel: op(
			'dependabot.setRepositoryAccessDefaultLevel',
		),
		setRepositoryAccessDefaultLevelForEnterprise: op(
			'dependabot.setRepositoryAccessDefaultLevelForEnterprise',
		),
		setRepositoryRunnerSettings: op('dependabot.setRepositoryRunnerSettings'),
		setSelectedReposForOrgSecret: op('dependabot.setSelectedReposForOrgSecret'),
		updateAlert: op('dependabot.updateAlert'),
		updateRepositoryAccessForEnterprise: op(
			'dependabot.updateRepositoryAccessForEnterprise',
		),
		updateRepositoryAccessForOrg: op('dependabot.updateRepositoryAccessForOrg'),
	},
	dependencyGraph: {
		createRepositorySnapshot: op('dependencyGraph.createRepositorySnapshot'),
		diffRange: op('dependencyGraph.diffRange'),
		fetchSbomReport: op('dependencyGraph.fetchSbomReport'),
		generateSbomReport: op('dependencyGraph.generateSbomReport'),
	},
	emojis: {
		get: op('emojis.get'),
	},
	gists: {
		checkIsStarred: op('gists.checkIsStarred'),
		create: op('gists.create'),
		createComment: op('gists.createComment'),
		delete: op('gists.delete'),
		deleteComment: op('gists.deleteComment'),
		fork: op('gists.fork'),
		get: op('gists.get'),
		getComment: op('gists.getComment'),
		getRevision: op('gists.getRevision'),
		list: op('gists.list'),
		listComments: op('gists.listComments'),
		listCommits: op('gists.listCommits'),
		listForUser: op('gists.listForUser'),
		listForks: op('gists.listForks'),
		listPublic: op('gists.listPublic'),
		listStarred: op('gists.listStarred'),
		star: op('gists.star'),
		unstar: op('gists.unstar'),
		update: op('gists.update'),
		updateComment: op('gists.updateComment'),
	},
	git: {
		createBlob: op('git.createBlob'),
		createCommit: op('git.createCommit'),
		createRef: op('git.createRef'),
		createTag: op('git.createTag'),
		createTree: op('git.createTree'),
		deleteRef: op('git.deleteRef'),
		getBlob: op('git.getBlob'),
		getCommit: op('git.getCommit'),
		getRef: op('git.getRef'),
		getTag: op('git.getTag'),
		getTree: op('git.getTree'),
		listMatchingRefs: op('git.listMatchingRefs'),
		updateRef: op('git.updateRef'),
	},
	gitignore: {
		getAllTemplates: op('gitignore.getAllTemplates'),
		getTemplate: op('gitignore.getTemplate'),
	},
	hostedCompute: {
		createNetworkConfigurationForOrg: op(
			'hostedCompute.createNetworkConfigurationForOrg',
		),
		deleteNetworkConfigurationFromOrg: op(
			'hostedCompute.deleteNetworkConfigurationFromOrg',
		),
		getNetworkConfigurationForOrg: op(
			'hostedCompute.getNetworkConfigurationForOrg',
		),
		getNetworkSettingsForOrg: op('hostedCompute.getNetworkSettingsForOrg'),
		listNetworkConfigurationsForOrg: op(
			'hostedCompute.listNetworkConfigurationsForOrg',
		),
		updateNetworkConfigurationForOrg: op(
			'hostedCompute.updateNetworkConfigurationForOrg',
		),
	},
	interactions: {
		getPullRequestBypassListForRepo: op(
			'interactions.getPullRequestBypassListForRepo',
		),
		getPullRequestCreationCapForOrg: op(
			'interactions.getPullRequestCreationCapForOrg',
		),
		getPullRequestCreationCapForRepo: op(
			'interactions.getPullRequestCreationCapForRepo',
		),
		getRestrictionsForAuthenticatedUser: op(
			'interactions.getRestrictionsForAuthenticatedUser',
		),
		getRestrictionsForOrg: op('interactions.getRestrictionsForOrg'),
		getRestrictionsForRepo: op('interactions.getRestrictionsForRepo'),
		removePullRequestBypassListForRepo: op(
			'interactions.removePullRequestBypassListForRepo',
		),
		removeRestrictionsForAuthenticatedUser: op(
			'interactions.removeRestrictionsForAuthenticatedUser',
		),
		removeRestrictionsForOrg: op('interactions.removeRestrictionsForOrg'),
		removeRestrictionsForRepo: op('interactions.removeRestrictionsForRepo'),
		setPullRequestBypassListForRepo: op(
			'interactions.setPullRequestBypassListForRepo',
		),
		setRestrictionsForAuthenticatedUser: op(
			'interactions.setRestrictionsForAuthenticatedUser',
		),
		setRestrictionsForOrg: op('interactions.setRestrictionsForOrg'),
		setRestrictionsForRepo: op('interactions.setRestrictionsForRepo'),
		updatePullRequestCreationCapForOrg: op(
			'interactions.updatePullRequestCreationCapForOrg',
		),
		updatePullRequestCreationCapForRepo: op(
			'interactions.updatePullRequestCreationCapForRepo',
		),
	},
	issues: {
		addAssignees: op('issues.addAssignees'),
		addBlockedByDependency: op('issues.addBlockedByDependency'),
		addIssueFieldValues: op('issues.addIssueFieldValues'),
		addLabels: op('issues.addLabels'),
		addRelatesTo: op('issues.addRelatesTo'),
		addSubIssue: op('issues.addSubIssue'),
		approveSuggestion: op('issues.approveSuggestion'),
		checkUserCanBeAssigned: op('issues.checkUserCanBeAssigned'),
		checkUserCanBeAssignedToIssue: op('issues.checkUserCanBeAssignedToIssue'),
		createIssueArtifact: op('issues.createIssueArtifact'),
		createLabel: op('issues.createLabel'),
		createMilestone: op('issues.createMilestone'),
		deleteIssueArtifact: op('issues.deleteIssueArtifact'),
		deleteIssueFieldValue: op('issues.deleteIssueFieldValue'),
		deleteLabel: op('issues.deleteLabel'),
		deleteMilestone: op('issues.deleteMilestone'),
		dismissSuggestion: op('issues.dismissSuggestion'),
		getEvent: op('issues.getEvent'),
		getIssueArtifact: op('issues.getIssueArtifact'),
		getLabel: op('issues.getLabel'),
		getMilestone: op('issues.getMilestone'),
		getParent: op('issues.getParent'),
		listAcrossRepositories: op('issues.listAcrossRepositories'),
		listAssignees: op('issues.listAssignees'),
		listDependenciesBlockedBy: op('issues.listDependenciesBlockedBy'),
		listDependenciesBlocking: op('issues.listDependenciesBlocking'),
		listEvents: op('issues.listEvents'),
		listEventsForRepo: op('issues.listEventsForRepo'),
		listEventsForTimeline: op('issues.listEventsForTimeline'),
		listForOrg: op('issues.listForOrg'),
		listIssueArtifacts: op('issues.listIssueArtifacts'),
		listIssueFieldValuesForIssue: op('issues.listIssueFieldValuesForIssue'),
		listLabelsForMilestone: op('issues.listLabelsForMilestone'),
		listLabelsForRepo: op('issues.listLabelsForRepo'),
		listLabelsOnIssue: op('issues.listLabelsOnIssue'),
		listMilestones: op('issues.listMilestones'),
		listRelatesTo: op('issues.listRelatesTo'),
		listSubIssues: op('issues.listSubIssues'),
		listSuggestions: op('issues.listSuggestions'),
		lock: op('issues.lock'),
		pinComment: op('issues.pinComment'),
		removeAllLabels: op('issues.removeAllLabels'),
		removeAssignees: op('issues.removeAssignees'),
		removeDependencyBlockedBy: op('issues.removeDependencyBlockedBy'),
		removeLabel: op('issues.removeLabel'),
		removeRelatesTo: op('issues.removeRelatesTo'),
		removeSubIssue: op('issues.removeSubIssue'),
		reprioritizeSubIssue: op('issues.reprioritizeSubIssue'),
		setIssueFieldValues: op('issues.setIssueFieldValues'),
		setLabels: op('issues.setLabels'),
		unlock: op('issues.unlock'),
		unpinComment: op('issues.unpinComment'),
		updateIssueArtifact: op('issues.updateIssueArtifact'),
		updateLabel: op('issues.updateLabel'),
		updateMilestone: op('issues.updateMilestone'),
	},
	licenses: {
		get: op('licenses.get'),
		getAllCommonlyUsed: op('licenses.getAllCommonlyUsed'),
		getForRepo: op('licenses.getForRepo'),
	},
	markdown: {
		render: op('markdown.render'),
		renderRaw: op('markdown.renderRaw'),
	},
	meta: {
		get: op('meta.get'),
		getAllVersions: op('meta.getAllVersions'),
		getOctocat: op('meta.getOctocat'),
		getZen: op('meta.getZen'),
		root: op('meta.root'),
	},
	migrations: {
		deleteArchiveForAuthenticatedUser: op(
			'migrations.deleteArchiveForAuthenticatedUser',
		),
		deleteArchiveForOrg: op('migrations.deleteArchiveForOrg'),
		downloadArchiveForOrg: op('migrations.downloadArchiveForOrg'),
		getArchiveForAuthenticatedUser: op(
			'migrations.getArchiveForAuthenticatedUser',
		),
		getStatusForAuthenticatedUser: op(
			'migrations.getStatusForAuthenticatedUser',
		),
		getStatusForOrg: op('migrations.getStatusForOrg'),
		listForAuthenticatedUser: op('migrations.listForAuthenticatedUser'),
		listForOrg: op('migrations.listForOrg'),
		listReposForAuthenticatedUser: op(
			'migrations.listReposForAuthenticatedUser',
		),
		listReposForOrg: op('migrations.listReposForOrg'),
		startForAuthenticatedUser: op('migrations.startForAuthenticatedUser'),
		startForOrg: op('migrations.startForOrg'),
		unlockRepoForAuthenticatedUser: op(
			'migrations.unlockRepoForAuthenticatedUser',
		),
		unlockRepoForOrg: op('migrations.unlockRepoForOrg'),
	},
	oidc: {
		createOidcCustomPropertyInclusionForEnterprise: op(
			'oidc.createOidcCustomPropertyInclusionForEnterprise',
		),
		createOidcCustomPropertyInclusionForOrg: op(
			'oidc.createOidcCustomPropertyInclusionForOrg',
		),
		deleteOidcCustomPropertyInclusionForEnterprise: op(
			'oidc.deleteOidcCustomPropertyInclusionForEnterprise',
		),
		deleteOidcCustomPropertyInclusionForOrg: op(
			'oidc.deleteOidcCustomPropertyInclusionForOrg',
		),
		getOidcCustomSubTemplateForOrg: op('oidc.getOidcCustomSubTemplateForOrg'),
		listOidcCustomPropertyInclusionsForEnterprise: op(
			'oidc.listOidcCustomPropertyInclusionsForEnterprise',
		),
		listOidcCustomPropertyInclusionsForOrg: op(
			'oidc.listOidcCustomPropertyInclusionsForOrg',
		),
		updateOidcCustomSubTemplateForOrg: op(
			'oidc.updateOidcCustomSubTemplateForOrg',
		),
	},
	orgs: {
		assignTeamToOrgRole: op('orgs.assignTeamToOrgRole'),
		assignUserToOrgRole: op('orgs.assignUserToOrgRole'),
		blockUser: op('orgs.blockUser'),
		cancelInvitation: op('orgs.cancelInvitation'),
		checkBlockedUser: op('orgs.checkBlockedUser'),
		checkMembershipForUser: op('orgs.checkMembershipForUser'),
		checkPublicMembershipForUser: op('orgs.checkPublicMembershipForUser'),
		convertMemberToOutsideCollaborator: op(
			'orgs.convertMemberToOutsideCollaborator',
		),
		createArtifactDeploymentRecord: op('orgs.createArtifactDeploymentRecord'),
		createArtifactStorageRecord: op('orgs.createArtifactStorageRecord'),
		createClusterDeploymentRecordsJob: op(
			'orgs.createClusterDeploymentRecordsJob',
		),
		createInvitation: op('orgs.createInvitation'),
		createIssueField: op('orgs.createIssueField'),
		createIssueType: op('orgs.createIssueType'),
		createWebhook: op('orgs.createWebhook'),
		customPropertiesForReposCreateOrUpdateOrganizationDefinition: op(
			'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition',
		),
		customPropertiesForReposCreateOrUpdateOrganizationDefinitions: op(
			'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions',
		),
		customPropertiesForReposCreateOrUpdateOrganizationValues: op(
			'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues',
		),
		customPropertiesForReposDeleteOrganizationDefinition: op(
			'orgs.customPropertiesForReposDeleteOrganizationDefinition',
		),
		customPropertiesForReposGetOrganizationDefinition: op(
			'orgs.customPropertiesForReposGetOrganizationDefinition',
		),
		customPropertiesForReposGetOrganizationDefinitions: op(
			'orgs.customPropertiesForReposGetOrganizationDefinitions',
		),
		customPropertiesForReposGetOrganizationValues: op(
			'orgs.customPropertiesForReposGetOrganizationValues',
		),
		delete: op('orgs.delete'),
		deleteAttestationsBulk: op('orgs.deleteAttestationsBulk'),
		deleteAttestationsById: op('orgs.deleteAttestationsById'),
		deleteAttestationsBySubjectDigest: op(
			'orgs.deleteAttestationsBySubjectDigest',
		),
		deleteIssueField: op('orgs.deleteIssueField'),
		deleteIssueType: op('orgs.deleteIssueType'),
		deleteWebhook: op('orgs.deleteWebhook'),
		disableSelectedRepositoryImmutableReleasesOrganization: op(
			'orgs.disableSelectedRepositoryImmutableReleasesOrganization',
		),
		enableSelectedRepositoryImmutableReleasesOrganization: op(
			'orgs.enableSelectedRepositoryImmutableReleasesOrganization',
		),
		externalPropertiesForReposCreateOrUpdateOrganizationValues: op(
			'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues',
		),
		externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty: op(
			'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty',
		),
		externalPropertiesForReposDeleteOrganizationValues: op(
			'orgs.externalPropertiesForReposDeleteOrganizationValues',
		),
		externalPropertiesForReposGetOrganizationAppInstallations: op(
			'orgs.externalPropertiesForReposGetOrganizationAppInstallations',
		),
		externalPropertiesForReposGetOrganizationDefinitions: op(
			'orgs.externalPropertiesForReposGetOrganizationDefinitions',
		),
		externalPropertiesForReposRegisterOrganizationAppInstallation: op(
			'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation',
		),
		get: op('orgs.get'),
		getClusterDeploymentRecordsJob: op('orgs.getClusterDeploymentRecordsJob'),
		getImmutableReleasesSettings: op('orgs.getImmutableReleasesSettings'),
		getImmutableReleasesSettingsRepositories: op(
			'orgs.getImmutableReleasesSettingsRepositories',
		),
		getMembershipForAuthenticatedUser: op(
			'orgs.getMembershipForAuthenticatedUser',
		),
		getMembershipForUser: op('orgs.getMembershipForUser'),
		getOrgRole: op('orgs.getOrgRole'),
		getOrgRulesetHistory: op('orgs.getOrgRulesetHistory'),
		getOrgRulesetVersion: op('orgs.getOrgRulesetVersion'),
		getWebhook: op('orgs.getWebhook'),
		getWebhookConfigForOrg: op('orgs.getWebhookConfigForOrg'),
		getWebhookDelivery: op('orgs.getWebhookDelivery'),
		list: op('orgs.list'),
		listAppInstallations: op('orgs.listAppInstallations'),
		listArtifactDeploymentRecords: op('orgs.listArtifactDeploymentRecords'),
		listArtifactStorageRecords: op('orgs.listArtifactStorageRecords'),
		listAttestationRepositories: op('orgs.listAttestationRepositories'),
		listAttestations: op('orgs.listAttestations'),
		listAttestationsBulk: op('orgs.listAttestationsBulk'),
		listBlockedUsers: op('orgs.listBlockedUsers'),
		listFailedInvitations: op('orgs.listFailedInvitations'),
		listForAuthenticatedUser: op('orgs.listForAuthenticatedUser'),
		listForUser: op('orgs.listForUser'),
		listInvitationTeams: op('orgs.listInvitationTeams'),
		listIssueFields: op('orgs.listIssueFields'),
		listIssueTypes: op('orgs.listIssueTypes'),
		listMembers: op('orgs.listMembers'),
		listMembershipsForAuthenticatedUser: op(
			'orgs.listMembershipsForAuthenticatedUser',
		),
		listOrgRoleTeams: op('orgs.listOrgRoleTeams'),
		listOrgRoleUsers: op('orgs.listOrgRoleUsers'),
		listOrgRoles: op('orgs.listOrgRoles'),
		listOutsideCollaborators: op('orgs.listOutsideCollaborators'),
		listPatGrantRepositories: op('orgs.listPatGrantRepositories'),
		listPatGrantRequestRepositories: op('orgs.listPatGrantRequestRepositories'),
		listPatGrantRequests: op('orgs.listPatGrantRequests'),
		listPatGrants: op('orgs.listPatGrants'),
		listPendingInvitations: op('orgs.listPendingInvitations'),
		listPublicMembers: op('orgs.listPublicMembers'),
		listWebhookDeliveries: op('orgs.listWebhookDeliveries'),
		listWebhooks: op('orgs.listWebhooks'),
		pingWebhook: op('orgs.pingWebhook'),
		redeliverWebhookDelivery: op('orgs.redeliverWebhookDelivery'),
		removeMember: op('orgs.removeMember'),
		removeMembershipForUser: op('orgs.removeMembershipForUser'),
		removeOutsideCollaborator: op('orgs.removeOutsideCollaborator'),
		removePublicMembershipForAuthenticatedUser: op(
			'orgs.removePublicMembershipForAuthenticatedUser',
		),
		reviewPatGrantRequest: op('orgs.reviewPatGrantRequest'),
		reviewPatGrantRequestsInBulk: op('orgs.reviewPatGrantRequestsInBulk'),
		revokeAllOrgRolesTeam: op('orgs.revokeAllOrgRolesTeam'),
		revokeAllOrgRolesUser: op('orgs.revokeAllOrgRolesUser'),
		revokeOrgRoleTeam: op('orgs.revokeOrgRoleTeam'),
		revokeOrgRoleUser: op('orgs.revokeOrgRoleUser'),
		setClusterDeploymentRecords: op('orgs.setClusterDeploymentRecords'),
		setImmutableReleasesSettings: op('orgs.setImmutableReleasesSettings'),
		setImmutableReleasesSettingsRepositories: op(
			'orgs.setImmutableReleasesSettingsRepositories',
		),
		setMembershipForUser: op('orgs.setMembershipForUser'),
		setPublicMembershipForAuthenticatedUser: op(
			'orgs.setPublicMembershipForAuthenticatedUser',
		),
		unblockUser: op('orgs.unblockUser'),
		update: op('orgs.update'),
		updateIssueField: op('orgs.updateIssueField'),
		updateIssueType: op('orgs.updateIssueType'),
		updateMembershipForAuthenticatedUser: op(
			'orgs.updateMembershipForAuthenticatedUser',
		),
		updatePatAccess: op('orgs.updatePatAccess'),
		updatePatAccesses: op('orgs.updatePatAccesses'),
		updateWebhook: op('orgs.updateWebhook'),
		updateWebhookConfigForOrg: op('orgs.updateWebhookConfigForOrg'),
	},
	packages: {
		deletePackageForAuthenticatedUser: op(
			'packages.deletePackageForAuthenticatedUser',
		),
		deletePackageForOrg: op('packages.deletePackageForOrg'),
		deletePackageForUser: op('packages.deletePackageForUser'),
		deletePackageVersionForAuthenticatedUser: op(
			'packages.deletePackageVersionForAuthenticatedUser',
		),
		deletePackageVersionForOrg: op('packages.deletePackageVersionForOrg'),
		deletePackageVersionForUser: op('packages.deletePackageVersionForUser'),
		getAllPackageVersionsForPackageOwnedByAuthenticatedUser: op(
			'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser',
		),
		getAllPackageVersionsForPackageOwnedByOrg: op(
			'packages.getAllPackageVersionsForPackageOwnedByOrg',
		),
		getAllPackageVersionsForPackageOwnedByUser: op(
			'packages.getAllPackageVersionsForPackageOwnedByUser',
		),
		getPackageForAuthenticatedUser: op(
			'packages.getPackageForAuthenticatedUser',
		),
		getPackageForOrganization: op('packages.getPackageForOrganization'),
		getPackageForUser: op('packages.getPackageForUser'),
		getPackageVersionForAuthenticatedUser: op(
			'packages.getPackageVersionForAuthenticatedUser',
		),
		getPackageVersionForOrganization: op(
			'packages.getPackageVersionForOrganization',
		),
		getPackageVersionForUser: op('packages.getPackageVersionForUser'),
		listDockerMigrationConflictingPackagesForAuthenticatedUser: op(
			'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser',
		),
		listDockerMigrationConflictingPackagesForOrganization: op(
			'packages.listDockerMigrationConflictingPackagesForOrganization',
		),
		listDockerMigrationConflictingPackagesForUser: op(
			'packages.listDockerMigrationConflictingPackagesForUser',
		),
		listPackagesForAuthenticatedUser: op(
			'packages.listPackagesForAuthenticatedUser',
		),
		listPackagesForOrganization: op('packages.listPackagesForOrganization'),
		listPackagesForUser: op('packages.listPackagesForUser'),
		restorePackageForAuthenticatedUser: op(
			'packages.restorePackageForAuthenticatedUser',
		),
		restorePackageForOrg: op('packages.restorePackageForOrg'),
		restorePackageForUser: op('packages.restorePackageForUser'),
		restorePackageVersionForAuthenticatedUser: op(
			'packages.restorePackageVersionForAuthenticatedUser',
		),
		restorePackageVersionForOrg: op('packages.restorePackageVersionForOrg'),
		restorePackageVersionForUser: op('packages.restorePackageVersionForUser'),
	},
	privateRegistries: {
		createOrgPrivateRegistry: op('privateRegistries.createOrgPrivateRegistry'),
		deleteOrgPrivateRegistry: op('privateRegistries.deleteOrgPrivateRegistry'),
		getOrgPrivateRegistry: op('privateRegistries.getOrgPrivateRegistry'),
		getOrgPublicKey: op('privateRegistries.getOrgPublicKey'),
		listOrgPrivateRegistries: op('privateRegistries.listOrgPrivateRegistries'),
		updateOrgPrivateRegistry: op('privateRegistries.updateOrgPrivateRegistry'),
	},
	projects: {
		addFieldForOrg: op('projects.addFieldForOrg'),
		addFieldForUser: op('projects.addFieldForUser'),
		addItemForOrg: op('projects.addItemForOrg'),
		addItemForUser: op('projects.addItemForUser'),
		createDraftItemForAuthenticatedUser: op(
			'projects.createDraftItemForAuthenticatedUser',
		),
		createDraftItemForOrg: op('projects.createDraftItemForOrg'),
		createViewForOrg: op('projects.createViewForOrg'),
		createViewForUser: op('projects.createViewForUser'),
		deleteItemForOrg: op('projects.deleteItemForOrg'),
		deleteItemForUser: op('projects.deleteItemForUser'),
		getFieldForOrg: op('projects.getFieldForOrg'),
		getFieldForUser: op('projects.getFieldForUser'),
		getForOrg: op('projects.getForOrg'),
		getForUser: op('projects.getForUser'),
		getOrgItem: op('projects.getOrgItem'),
		getUserItem: op('projects.getUserItem'),
		listFieldsForOrg: op('projects.listFieldsForOrg'),
		listFieldsForUser: op('projects.listFieldsForUser'),
		listForOrg: op('projects.listForOrg'),
		listForUser: op('projects.listForUser'),
		listItemsForOrg: op('projects.listItemsForOrg'),
		listItemsForUser: op('projects.listItemsForUser'),
		listViewItemsForOrg: op('projects.listViewItemsForOrg'),
		listViewItemsForUser: op('projects.listViewItemsForUser'),
		updateItemForOrg: op('projects.updateItemForOrg'),
		updateItemForUser: op('projects.updateItemForUser'),
	},
	pullRequestStacks: {
		add: op('pullRequestStacks.add'),
		create: op('pullRequestStacks.create'),
		get: op('pullRequestStacks.get'),
		list: op('pullRequestStacks.list'),
		unstack: op('pullRequestStacks.unstack'),
	},
	pullRequests: {
		checkIfMerged: op('pullRequests.checkIfMerged'),
		create: op('pullRequests.create'),
		createReplyForReviewComment: op('pullRequests.createReplyForReviewComment'),
		createReviewComment: op('pullRequests.createReviewComment'),
		deletePendingReview: op('pullRequests.deletePendingReview'),
		deleteReviewComment: op('pullRequests.deleteReviewComment'),
		dismissReview: op('pullRequests.dismissReview'),
		getMergeAsyncResult: op('pullRequests.getMergeAsyncResult'),
		getReview: op('pullRequests.getReview'),
		getReviewComment: op('pullRequests.getReviewComment'),
		listCommentsForReview: op('pullRequests.listCommentsForReview'),
		listCommits: op('pullRequests.listCommits'),
		listFiles: op('pullRequests.listFiles'),
		listRequestedReviewers: op('pullRequests.listRequestedReviewers'),
		listReviewComments: op('pullRequests.listReviewComments'),
		listReviewCommentsForRepo: op('pullRequests.listReviewCommentsForRepo'),
		merge: op('pullRequests.merge'),
		mergeAsync: op('pullRequests.mergeAsync'),
		removeRequestedReviewers: op('pullRequests.removeRequestedReviewers'),
		requestCopilotCodeReview: op('pullRequests.requestCopilotCodeReview'),
		requestReviewers: op('pullRequests.requestReviewers'),
		rerequestReviewers: op('pullRequests.rerequestReviewers'),
		submitReview: op('pullRequests.submitReview'),
		update: op('pullRequests.update'),
		updateBranch: op('pullRequests.updateBranch'),
		updateReview: op('pullRequests.updateReview'),
		updateReviewComment: op('pullRequests.updateReviewComment'),
	},
	rateLimit: {
		get: op('rateLimit.get'),
	},
	reactions: {
		createForCommitComment: op('reactions.createForCommitComment'),
		createForIssue: op('reactions.createForIssue'),
		createForIssueComment: op('reactions.createForIssueComment'),
		createForPullRequestReviewComment: op(
			'reactions.createForPullRequestReviewComment',
		),
		createForRelease: op('reactions.createForRelease'),
		deleteForCommitComment: op('reactions.deleteForCommitComment'),
		deleteForIssue: op('reactions.deleteForIssue'),
		deleteForIssueComment: op('reactions.deleteForIssueComment'),
		deleteForPullRequestComment: op('reactions.deleteForPullRequestComment'),
		deleteForRelease: op('reactions.deleteForRelease'),
		listForCommitComment: op('reactions.listForCommitComment'),
		listForIssue: op('reactions.listForIssue'),
		listForIssueComment: op('reactions.listForIssueComment'),
		listForPullRequestReviewComment: op(
			'reactions.listForPullRequestReviewComment',
		),
		listForRelease: op('reactions.listForRelease'),
	},
	repositories: {
		acceptInvitationForAuthenticatedUser: op(
			'repositories.acceptInvitationForAuthenticatedUser',
		),
		addAppAccessRestrictions: op('repositories.addAppAccessRestrictions'),
		addCollaborator: op('repositories.addCollaborator'),
		addStatusCheckContexts: op('repositories.addStatusCheckContexts'),
		addTeamAccessRestrictions: op('repositories.addTeamAccessRestrictions'),
		addUserAccessRestrictions: op('repositories.addUserAccessRestrictions'),
		cancelPagesDeployment: op('repositories.cancelPagesDeployment'),
		checkAutomatedSecurityFixes: op('repositories.checkAutomatedSecurityFixes'),
		checkCollaborator: op('repositories.checkCollaborator'),
		checkImmutableReleases: op('repositories.checkImmutableReleases'),
		checkPrivateVulnerabilityReporting: op(
			'repositories.checkPrivateVulnerabilityReporting',
		),
		checkVulnerabilityAlerts: op('repositories.checkVulnerabilityAlerts'),
		codeownersErrors: op('repositories.codeownersErrors'),
		compareCommits: op('repositories.compareCommits'),
		createAttestation: op('repositories.createAttestation'),
		createAutolink: op('repositories.createAutolink'),
		createCommitComment: op('repositories.createCommitComment'),
		createCommitSignatureProtection: op(
			'repositories.createCommitSignatureProtection',
		),
		createCommitStatus: op('repositories.createCommitStatus'),
		createDeployKey: op('repositories.createDeployKey'),
		createDeployment: op('repositories.createDeployment'),
		createDeploymentBranchPolicy: op(
			'repositories.createDeploymentBranchPolicy',
		),
		createDeploymentProtectionRule: op(
			'repositories.createDeploymentProtectionRule',
		),
		createDeploymentStatus: op('repositories.createDeploymentStatus'),
		createDispatchEvent: op('repositories.createDispatchEvent'),
		createForAuthenticatedUser: op('repositories.createForAuthenticatedUser'),
		createInOrg: op('repositories.createInOrg'),
		createOrUpdateEnvironment: op('repositories.createOrUpdateEnvironment'),
		createOrUpdateFileContents: op('repositories.createOrUpdateFileContents'),
		createOrgRuleset: op('repositories.createOrgRuleset'),
		createPagesDeployment: op('repositories.createPagesDeployment'),
		createPagesSite: op('repositories.createPagesSite'),
		createRepoRuleset: op('repositories.createRepoRuleset'),
		createUsingTemplate: op('repositories.createUsingTemplate'),
		createWebhook: op('repositories.createWebhook'),
		customPropertiesForReposCreateOrUpdateRepositoryValues: op(
			'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues',
		),
		customPropertiesForReposGetRepositoryValues: op(
			'repositories.customPropertiesForReposGetRepositoryValues',
		),
		declineInvitationForAuthenticatedUser: op(
			'repositories.declineInvitationForAuthenticatedUser',
		),
		delete: op('repositories.delete'),
		deleteAccessRestrictions: op('repositories.deleteAccessRestrictions'),
		deleteAdminBranchProtection: op('repositories.deleteAdminBranchProtection'),
		deleteAnEnvironment: op('repositories.deleteAnEnvironment'),
		deleteAutolink: op('repositories.deleteAutolink'),
		deleteBranchProtection: op('repositories.deleteBranchProtection'),
		deleteCommitComment: op('repositories.deleteCommitComment'),
		deleteCommitSignatureProtection: op(
			'repositories.deleteCommitSignatureProtection',
		),
		deleteDeployKey: op('repositories.deleteDeployKey'),
		deleteDeployment: op('repositories.deleteDeployment'),
		deleteDeploymentBranchPolicy: op(
			'repositories.deleteDeploymentBranchPolicy',
		),
		deleteFile: op('repositories.deleteFile'),
		deleteInvitation: op('repositories.deleteInvitation'),
		deleteOrgRuleset: op('repositories.deleteOrgRuleset'),
		deletePagesSite: op('repositories.deletePagesSite'),
		deletePullRequestReviewProtection: op(
			'repositories.deletePullRequestReviewProtection',
		),
		deleteRelease: op('repositories.deleteRelease'),
		deleteReleaseAsset: op('repositories.deleteReleaseAsset'),
		deleteRepoRuleset: op('repositories.deleteRepoRuleset'),
		deleteWebhook: op('repositories.deleteWebhook'),
		disableAutomatedSecurityFixes: op(
			'repositories.disableAutomatedSecurityFixes',
		),
		disableDeploymentProtectionRule: op(
			'repositories.disableDeploymentProtectionRule',
		),
		disableImmutableReleases: op('repositories.disableImmutableReleases'),
		disablePrivateVulnerabilityReporting: op(
			'repositories.disablePrivateVulnerabilityReporting',
		),
		disableVulnerabilityAlerts: op('repositories.disableVulnerabilityAlerts'),
		downloadTarballArchive: op('repositories.downloadTarballArchive'),
		downloadZipballArchive: op('repositories.downloadZipballArchive'),
		enableAutomatedSecurityFixes: op(
			'repositories.enableAutomatedSecurityFixes',
		),
		enableImmutableReleases: op('repositories.enableImmutableReleases'),
		enablePrivateVulnerabilityReporting: op(
			'repositories.enablePrivateVulnerabilityReporting',
		),
		enableVulnerabilityAlerts: op('repositories.enableVulnerabilityAlerts'),
		generateReleaseNotes: op('repositories.generateReleaseNotes'),
		getAccessRestrictions: op('repositories.getAccessRestrictions'),
		getAdminBranchProtection: op('repositories.getAdminBranchProtection'),
		getAllDeploymentProtectionRules: op(
			'repositories.getAllDeploymentProtectionRules',
		),
		getAllEnvironments: op('repositories.getAllEnvironments'),
		getAllStatusCheckContexts: op('repositories.getAllStatusCheckContexts'),
		getAllTopics: op('repositories.getAllTopics'),
		getAppsWithAccessToProtectedBranch: op(
			'repositories.getAppsWithAccessToProtectedBranch',
		),
		getAutolink: op('repositories.getAutolink'),
		getBranch: op('repositories.getBranch'),
		getBranchProtection: op('repositories.getBranchProtection'),
		getBranchRules: op('repositories.getBranchRules'),
		getClones: op('repositories.getClones'),
		getCodeFrequencyStats: op('repositories.getCodeFrequencyStats'),
		getCollaboratorPermissionLevel: op(
			'repositories.getCollaboratorPermissionLevel',
		),
		getCombinedStatusForRef: op('repositories.getCombinedStatusForRef'),
		getCommit: op('repositories.getCommit'),
		getCommitActivityStats: op('repositories.getCommitActivityStats'),
		getCommitComment: op('repositories.getCommitComment'),
		getCommitSignatureProtection: op(
			'repositories.getCommitSignatureProtection',
		),
		getCommunityProfileMetrics: op('repositories.getCommunityProfileMetrics'),
		getContributorsStats: op('repositories.getContributorsStats'),
		getCustomDeploymentProtectionRule: op(
			'repositories.getCustomDeploymentProtectionRule',
		),
		getDeployKey: op('repositories.getDeployKey'),
		getDeployment: op('repositories.getDeployment'),
		getDeploymentBranchPolicy: op('repositories.getDeploymentBranchPolicy'),
		getDeploymentStatus: op('repositories.getDeploymentStatus'),
		getEnvironment: op('repositories.getEnvironment'),
		getHashAlgorithm: op('repositories.getHashAlgorithm'),
		getLatestPagesBuild: op('repositories.getLatestPagesBuild'),
		getLatestRelease: op('repositories.getLatestRelease'),
		getOrgRuleSuite: op('repositories.getOrgRuleSuite'),
		getOrgRuleSuites: op('repositories.getOrgRuleSuites'),
		getOrgRuleset: op('repositories.getOrgRuleset'),
		getOrgRulesets: op('repositories.getOrgRulesets'),
		getPages: op('repositories.getPages'),
		getPagesBuild: op('repositories.getPagesBuild'),
		getPagesDeployment: op('repositories.getPagesDeployment'),
		getPagesHealthCheck: op('repositories.getPagesHealthCheck'),
		getParticipationStats: op('repositories.getParticipationStats'),
		getPullRequestReviewProtection: op(
			'repositories.getPullRequestReviewProtection',
		),
		getPunchCardStats: op('repositories.getPunchCardStats'),
		getReadme: op('repositories.getReadme'),
		getReadmeInDirectory: op('repositories.getReadmeInDirectory'),
		getReleaseAsset: op('repositories.getReleaseAsset'),
		getReleaseByTag: op('repositories.getReleaseByTag'),
		getRepoRuleSuite: op('repositories.getRepoRuleSuite'),
		getRepoRuleSuites: op('repositories.getRepoRuleSuites'),
		getRepoRuleset: op('repositories.getRepoRuleset'),
		getRepoRulesetHistory: op('repositories.getRepoRulesetHistory'),
		getRepoRulesetVersion: op('repositories.getRepoRulesetVersion'),
		getRepoRulesets: op('repositories.getRepoRulesets'),
		getStatusChecksProtection: op('repositories.getStatusChecksProtection'),
		getTeamsWithAccessToProtectedBranch: op(
			'repositories.getTeamsWithAccessToProtectedBranch',
		),
		getTopPaths: op('repositories.getTopPaths'),
		getTopReferrers: op('repositories.getTopReferrers'),
		getUsersWithAccessToProtectedBranch: op(
			'repositories.getUsersWithAccessToProtectedBranch',
		),
		getViews: op('repositories.getViews'),
		getWebhook: op('repositories.getWebhook'),
		getWebhookConfigForRepo: op('repositories.getWebhookConfigForRepo'),
		getWebhookDelivery: op('repositories.getWebhookDelivery'),
		listActivities: op('repositories.listActivities'),
		listAttestations: op('repositories.listAttestations'),
		listAutolinks: op('repositories.listAutolinks'),
		listBranchesForHeadCommit: op('repositories.listBranchesForHeadCommit'),
		listCollaborators: op('repositories.listCollaborators'),
		listCommentsForCommit: op('repositories.listCommentsForCommit'),
		listCommitCommentsForRepo: op('repositories.listCommitCommentsForRepo'),
		listCommitStatusesForRef: op('repositories.listCommitStatusesForRef'),
		listContributors: op('repositories.listContributors'),
		listCustomDeploymentRuleIntegrations: op(
			'repositories.listCustomDeploymentRuleIntegrations',
		),
		listDeployKeys: op('repositories.listDeployKeys'),
		listDeploymentBranchPolicies: op(
			'repositories.listDeploymentBranchPolicies',
		),
		listDeploymentStatuses: op('repositories.listDeploymentStatuses'),
		listDeployments: op('repositories.listDeployments'),
		listForOrg: op('repositories.listForOrg'),
		listInvitations: op('repositories.listInvitations'),
		listInvitationsForAuthenticatedUser: op(
			'repositories.listInvitationsForAuthenticatedUser',
		),
		listIssueTypes: op('repositories.listIssueTypes'),
		listLanguages: op('repositories.listLanguages'),
		listPagesBuilds: op('repositories.listPagesBuilds'),
		listPlanningStatuses: op('repositories.listPlanningStatuses'),
		listPublic: op('repositories.listPublic'),
		listPullRequestsAssociatedWithCommit: op(
			'repositories.listPullRequestsAssociatedWithCommit',
		),
		listReleaseAssets: op('repositories.listReleaseAssets'),
		listTags: op('repositories.listTags'),
		listTeams: op('repositories.listTeams'),
		listWebhookDeliveries: op('repositories.listWebhookDeliveries'),
		listWebhooks: op('repositories.listWebhooks'),
		merge: op('repositories.merge'),
		mergeUpstream: op('repositories.mergeUpstream'),
		pingWebhook: op('repositories.pingWebhook'),
		redeliverWebhookDelivery: op('repositories.redeliverWebhookDelivery'),
		removeAppAccessRestrictions: op('repositories.removeAppAccessRestrictions'),
		removeCollaborator: op('repositories.removeCollaborator'),
		removeStatusCheckContexts: op('repositories.removeStatusCheckContexts'),
		removeStatusCheckProtection: op('repositories.removeStatusCheckProtection'),
		removeTeamAccessRestrictions: op(
			'repositories.removeTeamAccessRestrictions',
		),
		removeUserAccessRestrictions: op(
			'repositories.removeUserAccessRestrictions',
		),
		renameBranch: op('repositories.renameBranch'),
		replaceAllTopics: op('repositories.replaceAllTopics'),
		requestPagesBuild: op('repositories.requestPagesBuild'),
		setAdminBranchProtection: op('repositories.setAdminBranchProtection'),
		setAppAccessRestrictions: op('repositories.setAppAccessRestrictions'),
		setStatusCheckContexts: op('repositories.setStatusCheckContexts'),
		setTeamAccessRestrictions: op('repositories.setTeamAccessRestrictions'),
		setUserAccessRestrictions: op('repositories.setUserAccessRestrictions'),
		testPushWebhook: op('repositories.testPushWebhook'),
		transfer: op('repositories.transfer'),
		update: op('repositories.update'),
		updateBranchProtection: op('repositories.updateBranchProtection'),
		updateCommitComment: op('repositories.updateCommitComment'),
		updateDeploymentBranchPolicy: op(
			'repositories.updateDeploymentBranchPolicy',
		),
		updateInformationAboutPagesSite: op(
			'repositories.updateInformationAboutPagesSite',
		),
		updateInvitation: op('repositories.updateInvitation'),
		updateOrgRuleset: op('repositories.updateOrgRuleset'),
		updatePullRequestReviewProtection: op(
			'repositories.updatePullRequestReviewProtection',
		),
		updateReleaseAsset: op('repositories.updateReleaseAsset'),
		updateRepoRuleset: op('repositories.updateRepoRuleset'),
		updateStatusCheckProtection: op('repositories.updateStatusCheckProtection'),
		updateWebhook: op('repositories.updateWebhook'),
		updateWebhookConfigForRepo: op('repositories.updateWebhookConfigForRepo'),
		uploadReleaseAsset: op('repositories.uploadReleaseAsset'),
	},
	search: {
		code: op('search.code'),
		commits: op('search.commits'),
		labels: op('search.labels'),
		topics: op('search.topics'),
	},
	secretScanning: {
		bulkCreateOrgCustomPatterns: op(
			'secretScanning.bulkCreateOrgCustomPatterns',
		),
		bulkCreateRepoCustomPatterns: op(
			'secretScanning.bulkCreateRepoCustomPatterns',
		),
		bulkDeleteOrgCustomPatterns: op(
			'secretScanning.bulkDeleteOrgCustomPatterns',
		),
		bulkDeleteRepoCustomPatterns: op(
			'secretScanning.bulkDeleteRepoCustomPatterns',
		),
		createPushProtectionBypass: op('secretScanning.createPushProtectionBypass'),
		getAlert: op('secretScanning.getAlert'),
		getScanHistory: op('secretScanning.getScanHistory'),
		listAlertsForOrg: op('secretScanning.listAlertsForOrg'),
		listAlertsForRepo: op('secretScanning.listAlertsForRepo'),
		listLocationsForAlert: op('secretScanning.listLocationsForAlert'),
		listOrgCustomPatterns: op('secretScanning.listOrgCustomPatterns'),
		listOrgPatternConfigs: op('secretScanning.listOrgPatternConfigs'),
		listRepoCustomPatterns: op('secretScanning.listRepoCustomPatterns'),
		updateAlert: op('secretScanning.updateAlert'),
		updateOrgCustomPattern: op('secretScanning.updateOrgCustomPattern'),
		updateOrgPatternConfigs: op('secretScanning.updateOrgPatternConfigs'),
		updateRepoCustomPattern: op('secretScanning.updateRepoCustomPattern'),
	},
	securityAdvisories: {
		createFork: op('securityAdvisories.createFork'),
		createPrivateVulnerabilityReport: op(
			'securityAdvisories.createPrivateVulnerabilityReport',
		),
		createRepositoryAdvisory: op('securityAdvisories.createRepositoryAdvisory'),
		createRepositoryAdvisoryComment: op(
			'securityAdvisories.createRepositoryAdvisoryComment',
		),
		createRepositoryAdvisoryCveRequest: op(
			'securityAdvisories.createRepositoryAdvisoryCveRequest',
		),
		getGlobalAdvisory: op('securityAdvisories.getGlobalAdvisory'),
		getRepositoryAdvisory: op('securityAdvisories.getRepositoryAdvisory'),
		getRepositoryAdvisoryComment: op(
			'securityAdvisories.getRepositoryAdvisoryComment',
		),
		listGlobalAdvisories: op('securityAdvisories.listGlobalAdvisories'),
		listOrgRepositoryAdvisories: op(
			'securityAdvisories.listOrgRepositoryAdvisories',
		),
		listRepositoryAdvisories: op('securityAdvisories.listRepositoryAdvisories'),
		listRepositoryAdvisoryComments: op(
			'securityAdvisories.listRepositoryAdvisoryComments',
		),
		updateRepositoryAdvisory: op('securityAdvisories.updateRepositoryAdvisory'),
		updateRepositoryAdvisoryComment: op(
			'securityAdvisories.updateRepositoryAdvisoryComment',
		),
	},
	teams: {
		addOrUpdateMembershipForUserInOrg: op(
			'teams.addOrUpdateMembershipForUserInOrg',
		),
		addOrUpdateRepoPermissionsInOrg: op(
			'teams.addOrUpdateRepoPermissionsInOrg',
		),
		checkPermissionsForRepoInOrg: op('teams.checkPermissionsForRepoInOrg'),
		create: op('teams.create'),
		deleteInOrg: op('teams.deleteInOrg'),
		getByName: op('teams.getByName'),
		getMembershipForUserInOrg: op('teams.getMembershipForUserInOrg'),
		list: op('teams.list'),
		listChildInOrg: op('teams.listChildInOrg'),
		listForAuthenticatedUser: op('teams.listForAuthenticatedUser'),
		listMembersInOrg: op('teams.listMembersInOrg'),
		listPendingInvitationsInOrg: op('teams.listPendingInvitationsInOrg'),
		listReposInOrg: op('teams.listReposInOrg'),
		removeMembershipForUserInOrg: op('teams.removeMembershipForUserInOrg'),
		removeRepoInOrg: op('teams.removeRepoInOrg'),
		updateInOrg: op('teams.updateInOrg'),
	},
	users: {
		addEmailForAuthenticatedUser: op('users.addEmailForAuthenticatedUser'),
		addSocialAccountForAuthenticatedUser: op(
			'users.addSocialAccountForAuthenticatedUser',
		),
		block: op('users.block'),
		checkBlocked: op('users.checkBlocked'),
		checkFollowingForUser: op('users.checkFollowingForUser'),
		checkPersonIsFollowedByAuthenticated: op(
			'users.checkPersonIsFollowedByAuthenticated',
		),
		createGpgKeyForAuthenticatedUser: op(
			'users.createGpgKeyForAuthenticatedUser',
		),
		createIssueFieldForAuthenticatedUser: op(
			'users.createIssueFieldForAuthenticatedUser',
		),
		createIssueTypeForAuthenticatedUser: op(
			'users.createIssueTypeForAuthenticatedUser',
		),
		createPublicSshKeyForAuthenticatedUser: op(
			'users.createPublicSshKeyForAuthenticatedUser',
		),
		createSshSigningKeyForAuthenticatedUser: op(
			'users.createSshSigningKeyForAuthenticatedUser',
		),
		deleteAttestationsBulk: op('users.deleteAttestationsBulk'),
		deleteAttestationsById: op('users.deleteAttestationsById'),
		deleteAttestationsBySubjectDigest: op(
			'users.deleteAttestationsBySubjectDigest',
		),
		deleteEmailForAuthenticatedUser: op(
			'users.deleteEmailForAuthenticatedUser',
		),
		deleteGpgKeyForAuthenticatedUser: op(
			'users.deleteGpgKeyForAuthenticatedUser',
		),
		deleteIssueFieldForAuthenticatedUser: op(
			'users.deleteIssueFieldForAuthenticatedUser',
		),
		deleteIssueTypeForAuthenticatedUser: op(
			'users.deleteIssueTypeForAuthenticatedUser',
		),
		deletePublicSshKeyForAuthenticatedUser: op(
			'users.deletePublicSshKeyForAuthenticatedUser',
		),
		deleteSocialAccountForAuthenticatedUser: op(
			'users.deleteSocialAccountForAuthenticatedUser',
		),
		deleteSshSigningKeyForAuthenticatedUser: op(
			'users.deleteSshSigningKeyForAuthenticatedUser',
		),
		follow: op('users.follow'),
		getGpgKeyForAuthenticatedUser: op('users.getGpgKeyForAuthenticatedUser'),
		getPublicSshKeyForAuthenticatedUser: op(
			'users.getPublicSshKeyForAuthenticatedUser',
		),
		getSshSigningKeyForAuthenticatedUser: op(
			'users.getSshSigningKeyForAuthenticatedUser',
		),
		listAttestations: op('users.listAttestations'),
		listAttestationsBulk: op('users.listAttestationsBulk'),
		listBlockedByAuthenticatedUser: op('users.listBlockedByAuthenticatedUser'),
		listEmailsForAuthenticatedUser: op('users.listEmailsForAuthenticatedUser'),
		listFollowedByAuthenticatedUser: op(
			'users.listFollowedByAuthenticatedUser',
		),
		listFollowersForAuthenticatedUser: op(
			'users.listFollowersForAuthenticatedUser',
		),
		listFollowersForUser: op('users.listFollowersForUser'),
		listFollowingForUser: op('users.listFollowingForUser'),
		listGpgKeysForAuthenticatedUser: op(
			'users.listGpgKeysForAuthenticatedUser',
		),
		listGpgKeysForUser: op('users.listGpgKeysForUser'),
		listIssueFieldsForAuthenticatedUser: op(
			'users.listIssueFieldsForAuthenticatedUser',
		),
		listIssueTypesForAuthenticatedUser: op(
			'users.listIssueTypesForAuthenticatedUser',
		),
		listPublicEmailsForAuthenticatedUser: op(
			'users.listPublicEmailsForAuthenticatedUser',
		),
		listPublicKeysForUser: op('users.listPublicKeysForUser'),
		listPublicSshKeysForAuthenticatedUser: op(
			'users.listPublicSshKeysForAuthenticatedUser',
		),
		listSocialAccountsForAuthenticatedUser: op(
			'users.listSocialAccountsForAuthenticatedUser',
		),
		listSocialAccountsForUser: op('users.listSocialAccountsForUser'),
		listSshSigningKeysForAuthenticatedUser: op(
			'users.listSshSigningKeysForAuthenticatedUser',
		),
		listSshSigningKeysForUser: op('users.listSshSigningKeysForUser'),
		setPrimaryEmailVisibilityForAuthenticatedUser: op(
			'users.setPrimaryEmailVisibilityForAuthenticatedUser',
		),
		unblock: op('users.unblock'),
		unfollow: op('users.unfollow'),
		updateIssueFieldForAuthenticatedUser: op(
			'users.updateIssueFieldForAuthenticatedUser',
		),
		updateIssueTypeForAuthenticatedUser: op(
			'users.updateIssueTypeForAuthenticatedUser',
		),
	},
} as const;
export const githubGeneratedEndpointSchemas = {
	'actions.addCustomLabelsToSelfHostedRunnerForOrg': schemaEntry(
		'actions.addCustomLabelsToSelfHostedRunnerForOrg',
	),
	'actions.addCustomLabelsToSelfHostedRunnerForRepo': schemaEntry(
		'actions.addCustomLabelsToSelfHostedRunnerForRepo',
	),
	'actions.addRepoAccessToSelfHostedRunnerGroupInOrg': schemaEntry(
		'actions.addRepoAccessToSelfHostedRunnerGroupInOrg',
	),
	'actions.addSelectedRepoToOrgSecret': schemaEntry(
		'actions.addSelectedRepoToOrgSecret',
	),
	'actions.addSelectedRepoToOrgVariable': schemaEntry(
		'actions.addSelectedRepoToOrgVariable',
	),
	'actions.addSelfHostedRunnerToGroupForOrg': schemaEntry(
		'actions.addSelfHostedRunnerToGroupForOrg',
	),
	'actions.approveWorkflowRun': schemaEntry('actions.approveWorkflowRun'),
	'actions.cancelWorkflowRun': schemaEntry('actions.cancelWorkflowRun'),
	'actions.createEnvironmentVariable': schemaEntry(
		'actions.createEnvironmentVariable',
	),
	'actions.createHostedRunnerForOrg': schemaEntry(
		'actions.createHostedRunnerForOrg',
	),
	'actions.createOrUpdateEnvironmentSecret': schemaEntry(
		'actions.createOrUpdateEnvironmentSecret',
	),
	'actions.createOrUpdateOrgSecret': schemaEntry(
		'actions.createOrUpdateOrgSecret',
	),
	'actions.createOrUpdateRepoSecret': schemaEntry(
		'actions.createOrUpdateRepoSecret',
	),
	'actions.createOrgActionsPolicy': schemaEntry(
		'actions.createOrgActionsPolicy',
	),
	'actions.createOrgVariable': schemaEntry('actions.createOrgVariable'),
	'actions.createRegistrationTokenForOrg': schemaEntry(
		'actions.createRegistrationTokenForOrg',
	),
	'actions.createRegistrationTokenForRepo': schemaEntry(
		'actions.createRegistrationTokenForRepo',
	),
	'actions.createRemoveTokenForOrg': schemaEntry(
		'actions.createRemoveTokenForOrg',
	),
	'actions.createRemoveTokenForRepo': schemaEntry(
		'actions.createRemoveTokenForRepo',
	),
	'actions.createRepoActionsPolicy': schemaEntry(
		'actions.createRepoActionsPolicy',
	),
	'actions.createRepoVariable': schemaEntry('actions.createRepoVariable'),
	'actions.createSelfHostedRunnerGroupForOrg': schemaEntry(
		'actions.createSelfHostedRunnerGroupForOrg',
	),
	'actions.createWorkflowDispatch': schemaEntry(
		'actions.createWorkflowDispatch',
	),
	'actions.deleteActionsCacheById': schemaEntry(
		'actions.deleteActionsCacheById',
	),
	'actions.deleteActionsCacheByKey': schemaEntry(
		'actions.deleteActionsCacheByKey',
	),
	'actions.deleteArtifact': schemaEntry('actions.deleteArtifact'),
	'actions.deleteCustomImageFromOrg': schemaEntry(
		'actions.deleteCustomImageFromOrg',
	),
	'actions.deleteCustomImageVersionFromOrg': schemaEntry(
		'actions.deleteCustomImageVersionFromOrg',
	),
	'actions.deleteEnvironmentSecret': schemaEntry(
		'actions.deleteEnvironmentSecret',
	),
	'actions.deleteEnvironmentVariable': schemaEntry(
		'actions.deleteEnvironmentVariable',
	),
	'actions.deleteHostedRunnerForOrg': schemaEntry(
		'actions.deleteHostedRunnerForOrg',
	),
	'actions.deleteOrgActionsPolicy': schemaEntry(
		'actions.deleteOrgActionsPolicy',
	),
	'actions.deleteOrgSecret': schemaEntry('actions.deleteOrgSecret'),
	'actions.deleteOrgVariable': schemaEntry('actions.deleteOrgVariable'),
	'actions.deleteRepoActionsPolicy': schemaEntry(
		'actions.deleteRepoActionsPolicy',
	),
	'actions.deleteRepoSecret': schemaEntry('actions.deleteRepoSecret'),
	'actions.deleteRepoVariable': schemaEntry('actions.deleteRepoVariable'),
	'actions.deleteSelfHostedRunnerFromOrg': schemaEntry(
		'actions.deleteSelfHostedRunnerFromOrg',
	),
	'actions.deleteSelfHostedRunnerFromRepo': schemaEntry(
		'actions.deleteSelfHostedRunnerFromRepo',
	),
	'actions.deleteSelfHostedRunnerGroupFromOrg': schemaEntry(
		'actions.deleteSelfHostedRunnerGroupFromOrg',
	),
	'actions.deleteWorkflowRun': schemaEntry('actions.deleteWorkflowRun'),
	'actions.deleteWorkflowRunLogs': schemaEntry('actions.deleteWorkflowRunLogs'),
	'actions.disableSelectedRepositoryGithubActionsOrganization': schemaEntry(
		'actions.disableSelectedRepositoryGithubActionsOrganization',
	),
	'actions.disableSelectedRepositorySelfHostedRunnersOrganization': schemaEntry(
		'actions.disableSelectedRepositorySelfHostedRunnersOrganization',
	),
	'actions.disableWorkflow': schemaEntry('actions.disableWorkflow'),
	'actions.downloadArtifact': schemaEntry('actions.downloadArtifact'),
	'actions.downloadJobLogsForWorkflowRun': schemaEntry(
		'actions.downloadJobLogsForWorkflowRun',
	),
	'actions.downloadStepLogsForWorkflowRunJob': schemaEntry(
		'actions.downloadStepLogsForWorkflowRunJob',
	),
	'actions.downloadWorkflowRunAttemptLogs': schemaEntry(
		'actions.downloadWorkflowRunAttemptLogs',
	),
	'actions.downloadWorkflowRunLogs': schemaEntry(
		'actions.downloadWorkflowRunLogs',
	),
	'actions.enableSelectedRepositoryGithubActionsOrganization': schemaEntry(
		'actions.enableSelectedRepositoryGithubActionsOrganization',
	),
	'actions.enableSelectedRepositorySelfHostedRunnersOrganization': schemaEntry(
		'actions.enableSelectedRepositorySelfHostedRunnersOrganization',
	),
	'actions.enableWorkflow': schemaEntry('actions.enableWorkflow'),
	'actions.forceCancelWorkflowRun': schemaEntry(
		'actions.forceCancelWorkflowRun',
	),
	'actions.generateRunnerJitconfigForOrg': schemaEntry(
		'actions.generateRunnerJitconfigForOrg',
	),
	'actions.generateRunnerJitconfigForRepo': schemaEntry(
		'actions.generateRunnerJitconfigForRepo',
	),
	'actions.getActionsCacheList': schemaEntry('actions.getActionsCacheList'),
	'actions.getActionsCacheRetentionLimitForEnterprise': schemaEntry(
		'actions.getActionsCacheRetentionLimitForEnterprise',
	),
	'actions.getActionsCacheRetentionLimitForOrganization': schemaEntry(
		'actions.getActionsCacheRetentionLimitForOrganization',
	),
	'actions.getActionsCacheRetentionLimitForRepository': schemaEntry(
		'actions.getActionsCacheRetentionLimitForRepository',
	),
	'actions.getActionsCacheStorageLimitForEnterprise': schemaEntry(
		'actions.getActionsCacheStorageLimitForEnterprise',
	),
	'actions.getActionsCacheStorageLimitForOrganization': schemaEntry(
		'actions.getActionsCacheStorageLimitForOrganization',
	),
	'actions.getActionsCacheStorageLimitForRepository': schemaEntry(
		'actions.getActionsCacheStorageLimitForRepository',
	),
	'actions.getActionsCacheUsage': schemaEntry('actions.getActionsCacheUsage'),
	'actions.getActionsCacheUsageByRepoForOrg': schemaEntry(
		'actions.getActionsCacheUsageByRepoForOrg',
	),
	'actions.getActionsCacheUsageForOrg': schemaEntry(
		'actions.getActionsCacheUsageForOrg',
	),
	'actions.getAllowedActionsOrganization': schemaEntry(
		'actions.getAllowedActionsOrganization',
	),
	'actions.getAllowedActionsRepository': schemaEntry(
		'actions.getAllowedActionsRepository',
	),
	'actions.getArtifact': schemaEntry('actions.getArtifact'),
	'actions.getArtifactAndLogRetentionSettingsOrganization': schemaEntry(
		'actions.getArtifactAndLogRetentionSettingsOrganization',
	),
	'actions.getArtifactAndLogRetentionSettingsRepository': schemaEntry(
		'actions.getArtifactAndLogRetentionSettingsRepository',
	),
	'actions.getConcurrencyGroupForRepository': schemaEntry(
		'actions.getConcurrencyGroupForRepository',
	),
	'actions.getCustomImageForOrg': schemaEntry('actions.getCustomImageForOrg'),
	'actions.getCustomImageVersionForOrg': schemaEntry(
		'actions.getCustomImageVersionForOrg',
	),
	'actions.getCustomOidcSubClaimForRepo': schemaEntry(
		'actions.getCustomOidcSubClaimForRepo',
	),
	'actions.getEnvironmentPublicKey': schemaEntry(
		'actions.getEnvironmentPublicKey',
	),
	'actions.getEnvironmentSecret': schemaEntry('actions.getEnvironmentSecret'),
	'actions.getEnvironmentVariable': schemaEntry(
		'actions.getEnvironmentVariable',
	),
	'actions.getForkPrContributorApprovalPermissionsOrganization': schemaEntry(
		'actions.getForkPrContributorApprovalPermissionsOrganization',
	),
	'actions.getForkPrContributorApprovalPermissionsRepository': schemaEntry(
		'actions.getForkPrContributorApprovalPermissionsRepository',
	),
	'actions.getGithubActionsDefaultWorkflowPermissionsOrganization': schemaEntry(
		'actions.getGithubActionsDefaultWorkflowPermissionsOrganization',
	),
	'actions.getGithubActionsDefaultWorkflowPermissionsRepository': schemaEntry(
		'actions.getGithubActionsDefaultWorkflowPermissionsRepository',
	),
	'actions.getGithubActionsPermissionsOrganization': schemaEntry(
		'actions.getGithubActionsPermissionsOrganization',
	),
	'actions.getGithubActionsPermissionsRepository': schemaEntry(
		'actions.getGithubActionsPermissionsRepository',
	),
	'actions.getHostedRunnerForOrg': schemaEntry('actions.getHostedRunnerForOrg'),
	'actions.getHostedRunnersGithubOwnedImagesForOrg': schemaEntry(
		'actions.getHostedRunnersGithubOwnedImagesForOrg',
	),
	'actions.getHostedRunnersLimitsForOrg': schemaEntry(
		'actions.getHostedRunnersLimitsForOrg',
	),
	'actions.getHostedRunnersMachineSpecsForOrg': schemaEntry(
		'actions.getHostedRunnersMachineSpecsForOrg',
	),
	'actions.getHostedRunnersPartnerImagesForOrg': schemaEntry(
		'actions.getHostedRunnersPartnerImagesForOrg',
	),
	'actions.getHostedRunnersPlatformsForOrg': schemaEntry(
		'actions.getHostedRunnersPlatformsForOrg',
	),
	'actions.getJobForWorkflowRun': schemaEntry('actions.getJobForWorkflowRun'),
	'actions.getOrgActionsPolicies': schemaEntry('actions.getOrgActionsPolicies'),
	'actions.getOrgActionsPolicy': schemaEntry('actions.getOrgActionsPolicy'),
	'actions.getOrgPublicKey': schemaEntry('actions.getOrgPublicKey'),
	'actions.getOrgSecret': schemaEntry('actions.getOrgSecret'),
	'actions.getOrgVariable': schemaEntry('actions.getOrgVariable'),
	'actions.getPendingDeploymentsForRun': schemaEntry(
		'actions.getPendingDeploymentsForRun',
	),
	'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization': schemaEntry(
		'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization',
	),
	'actions.getPrivateRepoForkPrWorkflowsSettingsRepository': schemaEntry(
		'actions.getPrivateRepoForkPrWorkflowsSettingsRepository',
	),
	'actions.getRepoActionsPolicies': schemaEntry(
		'actions.getRepoActionsPolicies',
	),
	'actions.getRepoActionsPolicy': schemaEntry('actions.getRepoActionsPolicy'),
	'actions.getRepoPublicKey': schemaEntry('actions.getRepoPublicKey'),
	'actions.getRepoSecret': schemaEntry('actions.getRepoSecret'),
	'actions.getRepoVariable': schemaEntry('actions.getRepoVariable'),
	'actions.getReviewsForRun': schemaEntry('actions.getReviewsForRun'),
	'actions.getRunnerVersionDeprecationForOrg': schemaEntry(
		'actions.getRunnerVersionDeprecationForOrg',
	),
	'actions.getRunnerVersionDeprecationForRepo': schemaEntry(
		'actions.getRunnerVersionDeprecationForRepo',
	),
	'actions.getSelfHostedRunnerForOrg': schemaEntry(
		'actions.getSelfHostedRunnerForOrg',
	),
	'actions.getSelfHostedRunnerForRepo': schemaEntry(
		'actions.getSelfHostedRunnerForRepo',
	),
	'actions.getSelfHostedRunnerGroupForOrg': schemaEntry(
		'actions.getSelfHostedRunnerGroupForOrg',
	),
	'actions.getSelfHostedRunnersPermissionsOrganization': schemaEntry(
		'actions.getSelfHostedRunnersPermissionsOrganization',
	),
	'actions.getWorkflowAccessToRepository': schemaEntry(
		'actions.getWorkflowAccessToRepository',
	),
	'actions.getWorkflowRun': schemaEntry('actions.getWorkflowRun'),
	'actions.getWorkflowRunAttempt': schemaEntry('actions.getWorkflowRunAttempt'),
	'actions.getWorkflowRunUsage': schemaEntry('actions.getWorkflowRunUsage'),
	'actions.getWorkflowUsage': schemaEntry('actions.getWorkflowUsage'),
	'actions.listArtifactsForRepo': schemaEntry('actions.listArtifactsForRepo'),
	'actions.listConcurrencyGroupsForRepository': schemaEntry(
		'actions.listConcurrencyGroupsForRepository',
	),
	'actions.listConcurrencyGroupsForWorkflowRun': schemaEntry(
		'actions.listConcurrencyGroupsForWorkflowRun',
	),
	'actions.listCustomImageVersionsForOrg': schemaEntry(
		'actions.listCustomImageVersionsForOrg',
	),
	'actions.listCustomImagesForOrg': schemaEntry(
		'actions.listCustomImagesForOrg',
	),
	'actions.listEnvironmentSecrets': schemaEntry(
		'actions.listEnvironmentSecrets',
	),
	'actions.listEnvironmentVariables': schemaEntry(
		'actions.listEnvironmentVariables',
	),
	'actions.listGithubHostedRunnersInGroupForOrg': schemaEntry(
		'actions.listGithubHostedRunnersInGroupForOrg',
	),
	'actions.listHostedRunnersForOrg': schemaEntry(
		'actions.listHostedRunnersForOrg',
	),
	'actions.listJobsForWorkflowRun': schemaEntry(
		'actions.listJobsForWorkflowRun',
	),
	'actions.listJobsForWorkflowRunAttempt': schemaEntry(
		'actions.listJobsForWorkflowRunAttempt',
	),
	'actions.listLabelsForSelfHostedRunnerForOrg': schemaEntry(
		'actions.listLabelsForSelfHostedRunnerForOrg',
	),
	'actions.listLabelsForSelfHostedRunnerForRepo': schemaEntry(
		'actions.listLabelsForSelfHostedRunnerForRepo',
	),
	'actions.listOrgSecrets': schemaEntry('actions.listOrgSecrets'),
	'actions.listOrgVariables': schemaEntry('actions.listOrgVariables'),
	'actions.listRepoAccessToSelfHostedRunnerGroupInOrg': schemaEntry(
		'actions.listRepoAccessToSelfHostedRunnerGroupInOrg',
	),
	'actions.listRepoOrganizationSecrets': schemaEntry(
		'actions.listRepoOrganizationSecrets',
	),
	'actions.listRepoOrganizationVariables': schemaEntry(
		'actions.listRepoOrganizationVariables',
	),
	'actions.listRepoSecrets': schemaEntry('actions.listRepoSecrets'),
	'actions.listRepoVariables': schemaEntry('actions.listRepoVariables'),
	'actions.listRunnerApplicationsForOrg': schemaEntry(
		'actions.listRunnerApplicationsForOrg',
	),
	'actions.listRunnerApplicationsForRepo': schemaEntry(
		'actions.listRunnerApplicationsForRepo',
	),
	'actions.listSelectedReposForOrgSecret': schemaEntry(
		'actions.listSelectedReposForOrgSecret',
	),
	'actions.listSelectedReposForOrgVariable': schemaEntry(
		'actions.listSelectedReposForOrgVariable',
	),
	'actions.listSelectedRepositoriesEnabledGithubActionsOrganization':
		schemaEntry(
			'actions.listSelectedRepositoriesEnabledGithubActionsOrganization',
		),
	'actions.listSelectedRepositoriesSelfHostedRunnersOrganization': schemaEntry(
		'actions.listSelectedRepositoriesSelfHostedRunnersOrganization',
	),
	'actions.listSelfHostedRunnerGroupsForOrg': schemaEntry(
		'actions.listSelfHostedRunnerGroupsForOrg',
	),
	'actions.listSelfHostedRunnersForOrg': schemaEntry(
		'actions.listSelfHostedRunnersForOrg',
	),
	'actions.listSelfHostedRunnersForRepo': schemaEntry(
		'actions.listSelfHostedRunnersForRepo',
	),
	'actions.listSelfHostedRunnersInGroupForOrg': schemaEntry(
		'actions.listSelfHostedRunnersInGroupForOrg',
	),
	'actions.listWorkflowRunArtifacts': schemaEntry(
		'actions.listWorkflowRunArtifacts',
	),
	'actions.listWorkflowRuns': schemaEntry('actions.listWorkflowRuns'),
	'actions.reRunJobForWorkflowRun': schemaEntry(
		'actions.reRunJobForWorkflowRun',
	),
	'actions.reRunWorkflow': schemaEntry('actions.reRunWorkflow'),
	'actions.reRunWorkflowFailedJobs': schemaEntry(
		'actions.reRunWorkflowFailedJobs',
	),
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg': schemaEntry(
		'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg',
	),
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo': schemaEntry(
		'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo',
	),
	'actions.removeCustomLabelFromSelfHostedRunnerForOrg': schemaEntry(
		'actions.removeCustomLabelFromSelfHostedRunnerForOrg',
	),
	'actions.removeCustomLabelFromSelfHostedRunnerForRepo': schemaEntry(
		'actions.removeCustomLabelFromSelfHostedRunnerForRepo',
	),
	'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg': schemaEntry(
		'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg',
	),
	'actions.removeSelectedRepoFromOrgSecret': schemaEntry(
		'actions.removeSelectedRepoFromOrgSecret',
	),
	'actions.removeSelectedRepoFromOrgVariable': schemaEntry(
		'actions.removeSelectedRepoFromOrgVariable',
	),
	'actions.removeSelfHostedRunnerFromGroupForOrg': schemaEntry(
		'actions.removeSelfHostedRunnerFromGroupForOrg',
	),
	'actions.reviewCustomGatesForRun': schemaEntry(
		'actions.reviewCustomGatesForRun',
	),
	'actions.reviewPendingDeploymentsForRun': schemaEntry(
		'actions.reviewPendingDeploymentsForRun',
	),
	'actions.setActionsCacheRetentionLimitForEnterprise': schemaEntry(
		'actions.setActionsCacheRetentionLimitForEnterprise',
	),
	'actions.setActionsCacheRetentionLimitForOrganization': schemaEntry(
		'actions.setActionsCacheRetentionLimitForOrganization',
	),
	'actions.setActionsCacheRetentionLimitForRepository': schemaEntry(
		'actions.setActionsCacheRetentionLimitForRepository',
	),
	'actions.setActionsCacheStorageLimitForEnterprise': schemaEntry(
		'actions.setActionsCacheStorageLimitForEnterprise',
	),
	'actions.setActionsCacheStorageLimitForOrganization': schemaEntry(
		'actions.setActionsCacheStorageLimitForOrganization',
	),
	'actions.setActionsCacheStorageLimitForRepository': schemaEntry(
		'actions.setActionsCacheStorageLimitForRepository',
	),
	'actions.setAllowedActionsOrganization': schemaEntry(
		'actions.setAllowedActionsOrganization',
	),
	'actions.setAllowedActionsRepository': schemaEntry(
		'actions.setAllowedActionsRepository',
	),
	'actions.setArtifactAndLogRetentionSettingsOrganization': schemaEntry(
		'actions.setArtifactAndLogRetentionSettingsOrganization',
	),
	'actions.setArtifactAndLogRetentionSettingsRepository': schemaEntry(
		'actions.setArtifactAndLogRetentionSettingsRepository',
	),
	'actions.setCustomLabelsForSelfHostedRunnerForOrg': schemaEntry(
		'actions.setCustomLabelsForSelfHostedRunnerForOrg',
	),
	'actions.setCustomLabelsForSelfHostedRunnerForRepo': schemaEntry(
		'actions.setCustomLabelsForSelfHostedRunnerForRepo',
	),
	'actions.setCustomOidcSubClaimForRepo': schemaEntry(
		'actions.setCustomOidcSubClaimForRepo',
	),
	'actions.setForkPrContributorApprovalPermissionsOrganization': schemaEntry(
		'actions.setForkPrContributorApprovalPermissionsOrganization',
	),
	'actions.setForkPrContributorApprovalPermissionsRepository': schemaEntry(
		'actions.setForkPrContributorApprovalPermissionsRepository',
	),
	'actions.setGithubActionsDefaultWorkflowPermissionsOrganization': schemaEntry(
		'actions.setGithubActionsDefaultWorkflowPermissionsOrganization',
	),
	'actions.setGithubActionsDefaultWorkflowPermissionsRepository': schemaEntry(
		'actions.setGithubActionsDefaultWorkflowPermissionsRepository',
	),
	'actions.setGithubActionsPermissionsOrganization': schemaEntry(
		'actions.setGithubActionsPermissionsOrganization',
	),
	'actions.setGithubActionsPermissionsRepository': schemaEntry(
		'actions.setGithubActionsPermissionsRepository',
	),
	'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization': schemaEntry(
		'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization',
	),
	'actions.setPrivateRepoForkPrWorkflowsSettingsRepository': schemaEntry(
		'actions.setPrivateRepoForkPrWorkflowsSettingsRepository',
	),
	'actions.setRepoAccessToSelfHostedRunnerGroupInOrg': schemaEntry(
		'actions.setRepoAccessToSelfHostedRunnerGroupInOrg',
	),
	'actions.setSelectedReposForOrgSecret': schemaEntry(
		'actions.setSelectedReposForOrgSecret',
	),
	'actions.setSelectedReposForOrgVariable': schemaEntry(
		'actions.setSelectedReposForOrgVariable',
	),
	'actions.setSelectedRepositoriesEnabledGithubActionsOrganization':
		schemaEntry(
			'actions.setSelectedRepositoriesEnabledGithubActionsOrganization',
		),
	'actions.setSelectedRepositoriesSelfHostedRunnersOrganization': schemaEntry(
		'actions.setSelectedRepositoriesSelfHostedRunnersOrganization',
	),
	'actions.setSelfHostedRunnersInGroupForOrg': schemaEntry(
		'actions.setSelfHostedRunnersInGroupForOrg',
	),
	'actions.setSelfHostedRunnersPermissionsOrganization': schemaEntry(
		'actions.setSelfHostedRunnersPermissionsOrganization',
	),
	'actions.setWorkflowAccessToRepository': schemaEntry(
		'actions.setWorkflowAccessToRepository',
	),
	'actions.updateEnvironmentVariable': schemaEntry(
		'actions.updateEnvironmentVariable',
	),
	'actions.updateHostedRunnerForOrg': schemaEntry(
		'actions.updateHostedRunnerForOrg',
	),
	'actions.updateOrgActionsPolicy': schemaEntry(
		'actions.updateOrgActionsPolicy',
	),
	'actions.updateOrgVariable': schemaEntry('actions.updateOrgVariable'),
	'actions.updateRepoActionsPolicy': schemaEntry(
		'actions.updateRepoActionsPolicy',
	),
	'actions.updateRepoVariable': schemaEntry('actions.updateRepoVariable'),
	'actions.updateSelfHostedRunnerGroupForOrg': schemaEntry(
		'actions.updateSelfHostedRunnerGroupForOrg',
	),
	'activity.deleteRepoSubscription': schemaEntry(
		'activity.deleteRepoSubscription',
	),
	'activity.deleteThreadSubscription': schemaEntry(
		'activity.deleteThreadSubscription',
	),
	'activity.getFeeds': schemaEntry('activity.getFeeds'),
	'activity.getRepoSubscription': schemaEntry('activity.getRepoSubscription'),
	'activity.getStargazerCountForRepo': schemaEntry(
		'activity.getStargazerCountForRepo',
	),
	'activity.getStargazerHistoryForRepo': schemaEntry(
		'activity.getStargazerHistoryForRepo',
	),
	'activity.getThread': schemaEntry('activity.getThread'),
	'activity.getThreadSubscriptionForAuthenticatedUser': schemaEntry(
		'activity.getThreadSubscriptionForAuthenticatedUser',
	),
	'activity.listNotificationsForAuthenticatedUser': schemaEntry(
		'activity.listNotificationsForAuthenticatedUser',
	),
	'activity.listRepoNotificationsForAuthenticatedUser': schemaEntry(
		'activity.listRepoNotificationsForAuthenticatedUser',
	),
	'activity.listReposStarredByUser': schemaEntry(
		'activity.listReposStarredByUser',
	),
	'activity.listReposWatchedByUser': schemaEntry(
		'activity.listReposWatchedByUser',
	),
	'activity.listWatchedReposForAuthenticatedUser': schemaEntry(
		'activity.listWatchedReposForAuthenticatedUser',
	),
	'activity.listWatchersForRepo': schemaEntry('activity.listWatchersForRepo'),
	'activity.markNotificationsAsRead': schemaEntry(
		'activity.markNotificationsAsRead',
	),
	'activity.markRepoNotificationsAsRead': schemaEntry(
		'activity.markRepoNotificationsAsRead',
	),
	'activity.markThreadAsDone': schemaEntry('activity.markThreadAsDone'),
	'activity.markThreadAsRead': schemaEntry('activity.markThreadAsRead'),
	'activity.setRepoSubscription': schemaEntry('activity.setRepoSubscription'),
	'activity.setThreadSubscription': schemaEntry(
		'activity.setThreadSubscription',
	),
	'agentAutomations.attachAutomationTag': schemaEntry(
		'agentAutomations.attachAutomationTag',
	),
	'agentAutomations.createRepoAutomation': schemaEntry(
		'agentAutomations.createRepoAutomation',
	),
	'agentAutomations.createRepoAutomationTag': schemaEntry(
		'agentAutomations.createRepoAutomationTag',
	),
	'agentAutomations.createRepoAutomationTask': schemaEntry(
		'agentAutomations.createRepoAutomationTask',
	),
	'agentAutomations.deleteRepoAutomation': schemaEntry(
		'agentAutomations.deleteRepoAutomation',
	),
	'agentAutomations.deleteRepoAutomationTag': schemaEntry(
		'agentAutomations.deleteRepoAutomationTag',
	),
	'agentAutomations.detachAutomationTag': schemaEntry(
		'agentAutomations.detachAutomationTag',
	),
	'agentAutomations.editRepoAutomation': schemaEntry(
		'agentAutomations.editRepoAutomation',
	),
	'agentAutomations.getAutomationRevision': schemaEntry(
		'agentAutomations.getAutomationRevision',
	),
	'agentAutomations.getRepoAutomation': schemaEntry(
		'agentAutomations.getRepoAutomation',
	),
	'agentAutomations.getRepoAutomationTag': schemaEntry(
		'agentAutomations.getRepoAutomationTag',
	),
	'agentAutomations.listAutomationRevisions': schemaEntry(
		'agentAutomations.listAutomationRevisions',
	),
	'agentAutomations.listAutomations': schemaEntry(
		'agentAutomations.listAutomations',
	),
	'agentAutomations.listAvailableRepoAutomationTools': schemaEntry(
		'agentAutomations.listAvailableRepoAutomationTools',
	),
	'agentAutomations.listAvailableRepoAutomationTriggers': schemaEntry(
		'agentAutomations.listAvailableRepoAutomationTriggers',
	),
	'agentAutomations.listRepoAutomationTags': schemaEntry(
		'agentAutomations.listRepoAutomationTags',
	),
	'agentAutomations.listRepoAutomationTasks': schemaEntry(
		'agentAutomations.listRepoAutomationTasks',
	),
	'agentAutomations.listRepoAutomations': schemaEntry(
		'agentAutomations.listRepoAutomations',
	),
	'agentAutomations.updateRepoAutomationTag': schemaEntry(
		'agentAutomations.updateRepoAutomationTag',
	),
	'agentMerge.deleteAgentMergeEnrollment': schemaEntry(
		'agentMerge.deleteAgentMergeEnrollment',
	),
	'agentMerge.getAgentMergeEnrollment': schemaEntry(
		'agentMerge.getAgentMergeEnrollment',
	),
	'agentMerge.putAgentMergeEnrollment': schemaEntry(
		'agentMerge.putAgentMergeEnrollment',
	),
	'agentTasks.createTaskInRepo': schemaEntry('agentTasks.createTaskInRepo'),
	'agentTasks.getTaskById': schemaEntry('agentTasks.getTaskById'),
	'agentTasks.getTaskByRepoAndId': schemaEntry('agentTasks.getTaskByRepoAndId'),
	'agentTasks.listTasks': schemaEntry('agentTasks.listTasks'),
	'agentTasks.listTasksForRepo': schemaEntry('agentTasks.listTasksForRepo'),
	'agents.addSelectedRepoToOrgSecret': schemaEntry(
		'agents.addSelectedRepoToOrgSecret',
	),
	'agents.addSelectedRepoToOrgVariable': schemaEntry(
		'agents.addSelectedRepoToOrgVariable',
	),
	'agents.createOrUpdateOrgSecret': schemaEntry(
		'agents.createOrUpdateOrgSecret',
	),
	'agents.createOrUpdateRepoSecret': schemaEntry(
		'agents.createOrUpdateRepoSecret',
	),
	'agents.createOrgVariable': schemaEntry('agents.createOrgVariable'),
	'agents.createRepoVariable': schemaEntry('agents.createRepoVariable'),
	'agents.deleteOrgSecret': schemaEntry('agents.deleteOrgSecret'),
	'agents.deleteOrgVariable': schemaEntry('agents.deleteOrgVariable'),
	'agents.deleteRepoSecret': schemaEntry('agents.deleteRepoSecret'),
	'agents.deleteRepoVariable': schemaEntry('agents.deleteRepoVariable'),
	'agents.getOrgPublicKey': schemaEntry('agents.getOrgPublicKey'),
	'agents.getOrgSecret': schemaEntry('agents.getOrgSecret'),
	'agents.getOrgVariable': schemaEntry('agents.getOrgVariable'),
	'agents.getRepoPublicKey': schemaEntry('agents.getRepoPublicKey'),
	'agents.getRepoSecret': schemaEntry('agents.getRepoSecret'),
	'agents.getRepoVariable': schemaEntry('agents.getRepoVariable'),
	'agents.listOrgSecrets': schemaEntry('agents.listOrgSecrets'),
	'agents.listOrgVariables': schemaEntry('agents.listOrgVariables'),
	'agents.listRepoOrganizationSecrets': schemaEntry(
		'agents.listRepoOrganizationSecrets',
	),
	'agents.listRepoOrganizationVariables': schemaEntry(
		'agents.listRepoOrganizationVariables',
	),
	'agents.listRepoSecrets': schemaEntry('agents.listRepoSecrets'),
	'agents.listRepoVariables': schemaEntry('agents.listRepoVariables'),
	'agents.listSelectedReposForOrgSecret': schemaEntry(
		'agents.listSelectedReposForOrgSecret',
	),
	'agents.listSelectedReposForOrgVariable': schemaEntry(
		'agents.listSelectedReposForOrgVariable',
	),
	'agents.removeSelectedRepoFromOrgSecret': schemaEntry(
		'agents.removeSelectedRepoFromOrgSecret',
	),
	'agents.removeSelectedRepoFromOrgVariable': schemaEntry(
		'agents.removeSelectedRepoFromOrgVariable',
	),
	'agents.setSelectedReposForOrgSecret': schemaEntry(
		'agents.setSelectedReposForOrgSecret',
	),
	'agents.setSelectedReposForOrgVariable': schemaEntry(
		'agents.setSelectedReposForOrgVariable',
	),
	'agents.updateOrgVariable': schemaEntry('agents.updateOrgVariable'),
	'agents.updateRepoVariable': schemaEntry('agents.updateRepoVariable'),
	'apiInsights.getRouteStatsByActor': schemaEntry(
		'apiInsights.getRouteStatsByActor',
	),
	'apiInsights.getSubjectStats': schemaEntry('apiInsights.getSubjectStats'),
	'apiInsights.getSummaryStats': schemaEntry('apiInsights.getSummaryStats'),
	'apiInsights.getSummaryStatsByActor': schemaEntry(
		'apiInsights.getSummaryStatsByActor',
	),
	'apiInsights.getSummaryStatsByUser': schemaEntry(
		'apiInsights.getSummaryStatsByUser',
	),
	'apiInsights.getTimeStats': schemaEntry('apiInsights.getTimeStats'),
	'apiInsights.getTimeStatsByActor': schemaEntry(
		'apiInsights.getTimeStatsByActor',
	),
	'apiInsights.getTimeStatsByUser': schemaEntry(
		'apiInsights.getTimeStatsByUser',
	),
	'apiInsights.getUserStats': schemaEntry('apiInsights.getUserStats'),
	'apps.addRepoToInstallationForAuthenticatedUser': schemaEntry(
		'apps.addRepoToInstallationForAuthenticatedUser',
	),
	'apps.checkToken': schemaEntry('apps.checkToken'),
	'apps.createFromManifest': schemaEntry('apps.createFromManifest'),
	'apps.createInstallationAccessToken': schemaEntry(
		'apps.createInstallationAccessToken',
	),
	'apps.deleteAuthorization': schemaEntry('apps.deleteAuthorization'),
	'apps.deleteInstallation': schemaEntry('apps.deleteInstallation'),
	'apps.deleteToken': schemaEntry('apps.deleteToken'),
	'apps.getAuthenticated': schemaEntry('apps.getAuthenticated'),
	'apps.getBySlug': schemaEntry('apps.getBySlug'),
	'apps.getInstallation': schemaEntry('apps.getInstallation'),
	'apps.getOrgInstallation': schemaEntry('apps.getOrgInstallation'),
	'apps.getRepoInstallation': schemaEntry('apps.getRepoInstallation'),
	'apps.getSubscriptionPlanForAccount': schemaEntry(
		'apps.getSubscriptionPlanForAccount',
	),
	'apps.getSubscriptionPlanForAccountStubbed': schemaEntry(
		'apps.getSubscriptionPlanForAccountStubbed',
	),
	'apps.getUserInstallation': schemaEntry('apps.getUserInstallation'),
	'apps.getWebhookConfigForApp': schemaEntry('apps.getWebhookConfigForApp'),
	'apps.getWebhookDelivery': schemaEntry('apps.getWebhookDelivery'),
	'apps.listAccountsForPlan': schemaEntry('apps.listAccountsForPlan'),
	'apps.listAccountsForPlanStubbed': schemaEntry(
		'apps.listAccountsForPlanStubbed',
	),
	'apps.listInstallationReposForAuthenticatedUser': schemaEntry(
		'apps.listInstallationReposForAuthenticatedUser',
	),
	'apps.listInstallationRequestsForAuthenticatedApp': schemaEntry(
		'apps.listInstallationRequestsForAuthenticatedApp',
	),
	'apps.listInstallations': schemaEntry('apps.listInstallations'),
	'apps.listInstallationsForAuthenticatedUser': schemaEntry(
		'apps.listInstallationsForAuthenticatedUser',
	),
	'apps.listPlans': schemaEntry('apps.listPlans'),
	'apps.listPlansStubbed': schemaEntry('apps.listPlansStubbed'),
	'apps.listReposAccessibleToInstallation': schemaEntry(
		'apps.listReposAccessibleToInstallation',
	),
	'apps.listSubscriptionsForAuthenticatedUser': schemaEntry(
		'apps.listSubscriptionsForAuthenticatedUser',
	),
	'apps.listSubscriptionsForAuthenticatedUserStubbed': schemaEntry(
		'apps.listSubscriptionsForAuthenticatedUserStubbed',
	),
	'apps.listWebhookDeliveries': schemaEntry('apps.listWebhookDeliveries'),
	'apps.redeliverWebhookDelivery': schemaEntry('apps.redeliverWebhookDelivery'),
	'apps.removeRepoFromInstallationForAuthenticatedUser': schemaEntry(
		'apps.removeRepoFromInstallationForAuthenticatedUser',
	),
	'apps.resetToken': schemaEntry('apps.resetToken'),
	'apps.revokeInstallationAccessToken': schemaEntry(
		'apps.revokeInstallationAccessToken',
	),
	'apps.scopeToken': schemaEntry('apps.scopeToken'),
	'apps.suspendInstallation': schemaEntry('apps.suspendInstallation'),
	'apps.unsuspendInstallation': schemaEntry('apps.unsuspendInstallation'),
	'apps.updateWebhookConfigForApp': schemaEntry(
		'apps.updateWebhookConfigForApp',
	),
	'billing.createOrganizationBudget': schemaEntry(
		'billing.createOrganizationBudget',
	),
	'billing.deleteBudgetOrg': schemaEntry('billing.deleteBudgetOrg'),
	'billing.getAllBudgetsOrg': schemaEntry('billing.getAllBudgetsOrg'),
	'billing.getBudgetOrg': schemaEntry('billing.getBudgetOrg'),
	'billing.getGithubBillingAiCreditUsageReportOrg': schemaEntry(
		'billing.getGithubBillingAiCreditUsageReportOrg',
	),
	'billing.getGithubBillingAiCreditUsageReportUser': schemaEntry(
		'billing.getGithubBillingAiCreditUsageReportUser',
	),
	'billing.getGithubBillingPremiumRequestUsageReportOrg': schemaEntry(
		'billing.getGithubBillingPremiumRequestUsageReportOrg',
	),
	'billing.getGithubBillingPremiumRequestUsageReportUser': schemaEntry(
		'billing.getGithubBillingPremiumRequestUsageReportUser',
	),
	'billing.getGithubBillingUsageReportOrg': schemaEntry(
		'billing.getGithubBillingUsageReportOrg',
	),
	'billing.getGithubBillingUsageReportUser': schemaEntry(
		'billing.getGithubBillingUsageReportUser',
	),
	'billing.getGithubBillingUsageSummaryReportOrg': schemaEntry(
		'billing.getGithubBillingUsageSummaryReportOrg',
	),
	'billing.getGithubBillingUsageSummaryReportUser': schemaEntry(
		'billing.getGithubBillingUsageSummaryReportUser',
	),
	'billing.updateBudgetOrg': schemaEntry('billing.updateBudgetOrg'),
	'campaigns.createCampaign': schemaEntry('campaigns.createCampaign'),
	'campaigns.deleteCampaign': schemaEntry('campaigns.deleteCampaign'),
	'campaigns.getCampaignSummary': schemaEntry('campaigns.getCampaignSummary'),
	'campaigns.listOrgCampaigns': schemaEntry('campaigns.listOrgCampaigns'),
	'campaigns.updateCampaign': schemaEntry('campaigns.updateCampaign'),
	'checks.create': schemaEntry('checks.create'),
	'checks.createSuite': schemaEntry('checks.createSuite'),
	'checks.get': schemaEntry('checks.get'),
	'checks.getSuite': schemaEntry('checks.getSuite'),
	'checks.listAnnotations': schemaEntry('checks.listAnnotations'),
	'checks.listForRef': schemaEntry('checks.listForRef'),
	'checks.listForSuite': schemaEntry('checks.listForSuite'),
	'checks.listSuitesForRef': schemaEntry('checks.listSuitesForRef'),
	'checks.rerequestRun': schemaEntry('checks.rerequestRun'),
	'checks.rerequestSuite': schemaEntry('checks.rerequestSuite'),
	'checks.setSuitesPreferences': schemaEntry('checks.setSuitesPreferences'),
	'checks.update': schemaEntry('checks.update'),
	'codeQuality.getFinding': schemaEntry('codeQuality.getFinding'),
	'codeQuality.getSetup': schemaEntry('codeQuality.getSetup'),
	'codeQuality.listFindingsForRepo': schemaEntry(
		'codeQuality.listFindingsForRepo',
	),
	'codeQuality.updateSetup': schemaEntry('codeQuality.updateSetup'),
	'codeScanning.commitAutofix': schemaEntry('codeScanning.commitAutofix'),
	'codeScanning.createAutofix': schemaEntry('codeScanning.createAutofix'),
	'codeScanning.createVariantAnalysis': schemaEntry(
		'codeScanning.createVariantAnalysis',
	),
	'codeScanning.deleteAnalysis': schemaEntry('codeScanning.deleteAnalysis'),
	'codeScanning.deleteCodeqlDatabase': schemaEntry(
		'codeScanning.deleteCodeqlDatabase',
	),
	'codeScanning.getAiScanEnablement': schemaEntry(
		'codeScanning.getAiScanEnablement',
	),
	'codeScanning.getAiScanEnablementForOrg': schemaEntry(
		'codeScanning.getAiScanEnablementForOrg',
	),
	'codeScanning.getAlert': schemaEntry('codeScanning.getAlert'),
	'codeScanning.getAnalysis': schemaEntry('codeScanning.getAnalysis'),
	'codeScanning.getAutofix': schemaEntry('codeScanning.getAutofix'),
	'codeScanning.getCodeqlDatabase': schemaEntry(
		'codeScanning.getCodeqlDatabase',
	),
	'codeScanning.getDefaultSetup': schemaEntry('codeScanning.getDefaultSetup'),
	'codeScanning.getSarif': schemaEntry('codeScanning.getSarif'),
	'codeScanning.getVariantAnalysis': schemaEntry(
		'codeScanning.getVariantAnalysis',
	),
	'codeScanning.getVariantAnalysisRepoTask': schemaEntry(
		'codeScanning.getVariantAnalysisRepoTask',
	),
	'codeScanning.listAlertInstances': schemaEntry(
		'codeScanning.listAlertInstances',
	),
	'codeScanning.listAlertsForOrg': schemaEntry('codeScanning.listAlertsForOrg'),
	'codeScanning.listAlertsForRepo': schemaEntry(
		'codeScanning.listAlertsForRepo',
	),
	'codeScanning.listCodeqlDatabases': schemaEntry(
		'codeScanning.listCodeqlDatabases',
	),
	'codeScanning.listRecentAnalyses': schemaEntry(
		'codeScanning.listRecentAnalyses',
	),
	'codeScanning.updateAiScanEnablement': schemaEntry(
		'codeScanning.updateAiScanEnablement',
	),
	'codeScanning.updateAiScanEnablementForOrg': schemaEntry(
		'codeScanning.updateAiScanEnablementForOrg',
	),
	'codeScanning.updateAlert': schemaEntry('codeScanning.updateAlert'),
	'codeScanning.updateDefaultSetup': schemaEntry(
		'codeScanning.updateDefaultSetup',
	),
	'codeScanning.uploadSarif': schemaEntry('codeScanning.uploadSarif'),
	'codeSecurity.attachConfiguration': schemaEntry(
		'codeSecurity.attachConfiguration',
	),
	'codeSecurity.attachEnterpriseConfiguration': schemaEntry(
		'codeSecurity.attachEnterpriseConfiguration',
	),
	'codeSecurity.createConfiguration': schemaEntry(
		'codeSecurity.createConfiguration',
	),
	'codeSecurity.createConfigurationForEnterprise': schemaEntry(
		'codeSecurity.createConfigurationForEnterprise',
	),
	'codeSecurity.deleteConfiguration': schemaEntry(
		'codeSecurity.deleteConfiguration',
	),
	'codeSecurity.deleteConfigurationForEnterprise': schemaEntry(
		'codeSecurity.deleteConfigurationForEnterprise',
	),
	'codeSecurity.detachConfiguration': schemaEntry(
		'codeSecurity.detachConfiguration',
	),
	'codeSecurity.getConfiguration': schemaEntry('codeSecurity.getConfiguration'),
	'codeSecurity.getConfigurationForRepository': schemaEntry(
		'codeSecurity.getConfigurationForRepository',
	),
	'codeSecurity.getConfigurationsForEnterprise': schemaEntry(
		'codeSecurity.getConfigurationsForEnterprise',
	),
	'codeSecurity.getConfigurationsForOrg': schemaEntry(
		'codeSecurity.getConfigurationsForOrg',
	),
	'codeSecurity.getDefaultConfigurations': schemaEntry(
		'codeSecurity.getDefaultConfigurations',
	),
	'codeSecurity.getDefaultConfigurationsForEnterprise': schemaEntry(
		'codeSecurity.getDefaultConfigurationsForEnterprise',
	),
	'codeSecurity.getRepositoriesForConfiguration': schemaEntry(
		'codeSecurity.getRepositoriesForConfiguration',
	),
	'codeSecurity.getRepositoriesForEnterpriseConfiguration': schemaEntry(
		'codeSecurity.getRepositoriesForEnterpriseConfiguration',
	),
	'codeSecurity.getSingleConfigurationForEnterprise': schemaEntry(
		'codeSecurity.getSingleConfigurationForEnterprise',
	),
	'codeSecurity.setConfigurationAsDefault': schemaEntry(
		'codeSecurity.setConfigurationAsDefault',
	),
	'codeSecurity.setConfigurationAsDefaultForEnterprise': schemaEntry(
		'codeSecurity.setConfigurationAsDefaultForEnterprise',
	),
	'codeSecurity.updateConfiguration': schemaEntry(
		'codeSecurity.updateConfiguration',
	),
	'codeSecurity.updateEnterpriseConfiguration': schemaEntry(
		'codeSecurity.updateEnterpriseConfiguration',
	),
	'codesOfConduct.getAllCodesOfConduct': schemaEntry(
		'codesOfConduct.getAllCodesOfConduct',
	),
	'codesOfConduct.getConductCode': schemaEntry('codesOfConduct.getConductCode'),
	'codespaces.addRepositoryForSecretForAuthenticatedUser': schemaEntry(
		'codespaces.addRepositoryForSecretForAuthenticatedUser',
	),
	'codespaces.addSelectedRepoToOrgSecret': schemaEntry(
		'codespaces.addSelectedRepoToOrgSecret',
	),
	'codespaces.checkPermissionsForDevcontainer': schemaEntry(
		'codespaces.checkPermissionsForDevcontainer',
	),
	'codespaces.codespaceMachinesForAuthenticatedUser': schemaEntry(
		'codespaces.codespaceMachinesForAuthenticatedUser',
	),
	'codespaces.createForAuthenticatedUser': schemaEntry(
		'codespaces.createForAuthenticatedUser',
	),
	'codespaces.createOrUpdateOrgSecret': schemaEntry(
		'codespaces.createOrUpdateOrgSecret',
	),
	'codespaces.createOrUpdateRepoSecret': schemaEntry(
		'codespaces.createOrUpdateRepoSecret',
	),
	'codespaces.createOrUpdateSecretForAuthenticatedUser': schemaEntry(
		'codespaces.createOrUpdateSecretForAuthenticatedUser',
	),
	'codespaces.createWithPrForAuthenticatedUser': schemaEntry(
		'codespaces.createWithPrForAuthenticatedUser',
	),
	'codespaces.createWithRepoForAuthenticatedUser': schemaEntry(
		'codespaces.createWithRepoForAuthenticatedUser',
	),
	'codespaces.deleteForAuthenticatedUser': schemaEntry(
		'codespaces.deleteForAuthenticatedUser',
	),
	'codespaces.deleteFromOrganization': schemaEntry(
		'codespaces.deleteFromOrganization',
	),
	'codespaces.deleteOrgSecret': schemaEntry('codespaces.deleteOrgSecret'),
	'codespaces.deleteRepoSecret': schemaEntry('codespaces.deleteRepoSecret'),
	'codespaces.deleteSecretForAuthenticatedUser': schemaEntry(
		'codespaces.deleteSecretForAuthenticatedUser',
	),
	'codespaces.exportForAuthenticatedUser': schemaEntry(
		'codespaces.exportForAuthenticatedUser',
	),
	'codespaces.getCodespacesForUserInOrg': schemaEntry(
		'codespaces.getCodespacesForUserInOrg',
	),
	'codespaces.getExportDetailsForAuthenticatedUser': schemaEntry(
		'codespaces.getExportDetailsForAuthenticatedUser',
	),
	'codespaces.getForAuthenticatedUser': schemaEntry(
		'codespaces.getForAuthenticatedUser',
	),
	'codespaces.getOrgPublicKey': schemaEntry('codespaces.getOrgPublicKey'),
	'codespaces.getOrgSecret': schemaEntry('codespaces.getOrgSecret'),
	'codespaces.getPublicKeyForAuthenticatedUser': schemaEntry(
		'codespaces.getPublicKeyForAuthenticatedUser',
	),
	'codespaces.getRepoPublicKey': schemaEntry('codespaces.getRepoPublicKey'),
	'codespaces.getRepoSecret': schemaEntry('codespaces.getRepoSecret'),
	'codespaces.getSecretForAuthenticatedUser': schemaEntry(
		'codespaces.getSecretForAuthenticatedUser',
	),
	'codespaces.listDevcontainersInRepositoryForAuthenticatedUser': schemaEntry(
		'codespaces.listDevcontainersInRepositoryForAuthenticatedUser',
	),
	'codespaces.listForAuthenticatedUser': schemaEntry(
		'codespaces.listForAuthenticatedUser',
	),
	'codespaces.listInOrganization': schemaEntry('codespaces.listInOrganization'),
	'codespaces.listInRepositoryForAuthenticatedUser': schemaEntry(
		'codespaces.listInRepositoryForAuthenticatedUser',
	),
	'codespaces.listOrgSecrets': schemaEntry('codespaces.listOrgSecrets'),
	'codespaces.listRepoSecrets': schemaEntry('codespaces.listRepoSecrets'),
	'codespaces.listRepositoriesForSecretForAuthenticatedUser': schemaEntry(
		'codespaces.listRepositoriesForSecretForAuthenticatedUser',
	),
	'codespaces.listSecretsForAuthenticatedUser': schemaEntry(
		'codespaces.listSecretsForAuthenticatedUser',
	),
	'codespaces.listSelectedReposForOrgSecret': schemaEntry(
		'codespaces.listSelectedReposForOrgSecret',
	),
	'codespaces.preFlightWithRepoForAuthenticatedUser': schemaEntry(
		'codespaces.preFlightWithRepoForAuthenticatedUser',
	),
	'codespaces.publishForAuthenticatedUser': schemaEntry(
		'codespaces.publishForAuthenticatedUser',
	),
	'codespaces.removeRepositoryForSecretForAuthenticatedUser': schemaEntry(
		'codespaces.removeRepositoryForSecretForAuthenticatedUser',
	),
	'codespaces.removeSelectedRepoFromOrgSecret': schemaEntry(
		'codespaces.removeSelectedRepoFromOrgSecret',
	),
	'codespaces.repoMachinesForAuthenticatedUser': schemaEntry(
		'codespaces.repoMachinesForAuthenticatedUser',
	),
	'codespaces.setRepositoriesForSecretForAuthenticatedUser': schemaEntry(
		'codespaces.setRepositoriesForSecretForAuthenticatedUser',
	),
	'codespaces.setSelectedReposForOrgSecret': schemaEntry(
		'codespaces.setSelectedReposForOrgSecret',
	),
	'codespaces.startForAuthenticatedUser': schemaEntry(
		'codespaces.startForAuthenticatedUser',
	),
	'codespaces.stopForAuthenticatedUser': schemaEntry(
		'codespaces.stopForAuthenticatedUser',
	),
	'codespaces.stopInOrganization': schemaEntry('codespaces.stopInOrganization'),
	'codespaces.updateForAuthenticatedUser': schemaEntry(
		'codespaces.updateForAuthenticatedUser',
	),
	'copilot.addCopilotSeatsForTeams': schemaEntry(
		'copilot.addCopilotSeatsForTeams',
	),
	'copilot.addCopilotSeatsForUsers': schemaEntry(
		'copilot.addCopilotSeatsForUsers',
	),
	'copilot.addOrganizationsToEnterpriseCodingAgentPolicy': schemaEntry(
		'copilot.addOrganizationsToEnterpriseCodingAgentPolicy',
	),
	'copilot.cancelCopilotSeatAssignmentForTeams': schemaEntry(
		'copilot.cancelCopilotSeatAssignmentForTeams',
	),
	'copilot.cancelCopilotSeatAssignmentForUsers': schemaEntry(
		'copilot.cancelCopilotSeatAssignmentForUsers',
	),
	'copilot.copilotContentExclusionForOrganization': schemaEntry(
		'copilot.copilotContentExclusionForOrganization',
	),
	'copilot.copilotEnterpriseOneDayUsageMetrics': schemaEntry(
		'copilot.copilotEnterpriseOneDayUsageMetrics',
	),
	'copilot.copilotEnterpriseReposOneDayReport': schemaEntry(
		'copilot.copilotEnterpriseReposOneDayReport',
	),
	'copilot.copilotEnterpriseUsageMetrics': schemaEntry(
		'copilot.copilotEnterpriseUsageMetrics',
	),
	'copilot.copilotEnterpriseUserTeamsOneDayReport': schemaEntry(
		'copilot.copilotEnterpriseUserTeamsOneDayReport',
	),
	'copilot.copilotOrganizationOneDayUsageMetrics': schemaEntry(
		'copilot.copilotOrganizationOneDayUsageMetrics',
	),
	'copilot.copilotOrganizationReposOneDayReport': schemaEntry(
		'copilot.copilotOrganizationReposOneDayReport',
	),
	'copilot.copilotOrganizationUsageMetrics': schemaEntry(
		'copilot.copilotOrganizationUsageMetrics',
	),
	'copilot.copilotOrganizationUserTeamsOneDayReport': schemaEntry(
		'copilot.copilotOrganizationUserTeamsOneDayReport',
	),
	'copilot.copilotOrganizationUsersOneDayUsageMetrics': schemaEntry(
		'copilot.copilotOrganizationUsersOneDayUsageMetrics',
	),
	'copilot.copilotOrganizationUsersUsageMetrics': schemaEntry(
		'copilot.copilotOrganizationUsersUsageMetrics',
	),
	'copilot.copilotUsersOneDayUsageMetrics': schemaEntry(
		'copilot.copilotUsersOneDayUsageMetrics',
	),
	'copilot.copilotUsersUsageMetrics': schemaEntry(
		'copilot.copilotUsersUsageMetrics',
	),
	'copilot.deleteCopilotTeamCustomizations': schemaEntry(
		'copilot.deleteCopilotTeamCustomizations',
	),
	'copilot.disableCopilotCodingAgentForRepositoryInOrganization': schemaEntry(
		'copilot.disableCopilotCodingAgentForRepositoryInOrganization',
	),
	'copilot.enableCopilotCodingAgentForRepositoryInOrganization': schemaEntry(
		'copilot.enableCopilotCodingAgentForRepositoryInOrganization',
	),
	'copilot.getCopilotCloudAgentConfiguration': schemaEntry(
		'copilot.getCopilotCloudAgentConfiguration',
	),
	'copilot.getCopilotCodingAgentPermissionsOrganization': schemaEntry(
		'copilot.getCopilotCodingAgentPermissionsOrganization',
	),
	'copilot.getCopilotOrganizationDetails': schemaEntry(
		'copilot.getCopilotOrganizationDetails',
	),
	'copilot.getCopilotSeatDetailsForUser': schemaEntry(
		'copilot.getCopilotSeatDetailsForUser',
	),
	'copilot.getCopilotTeamCustomizations': schemaEntry(
		'copilot.getCopilotTeamCustomizations',
	),
	'copilot.getEnterpriseCodeReviewPolicy': schemaEntry(
		'copilot.getEnterpriseCodeReviewPolicy',
	),
	'copilot.getOrganizationCodeReviewPolicy': schemaEntry(
		'copilot.getOrganizationCodeReviewPolicy',
	),
	'copilot.getOrganizationCodeReviewRunner': schemaEntry(
		'copilot.getOrganizationCodeReviewRunner',
	),
	'copilot.getOrganizationCodeReviewSettings': schemaEntry(
		'copilot.getOrganizationCodeReviewSettings',
	),
	'copilot.getRepositoryCodeReviewSettings': schemaEntry(
		'copilot.getRepositoryCodeReviewSettings',
	),
	'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization':
		schemaEntry(
			'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization',
		),
	'copilot.listCopilotSeats': schemaEntry('copilot.listCopilotSeats'),
	'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy': schemaEntry(
		'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy',
	),
	'copilot.setCopilotCodingAgentPermissionsOrganization': schemaEntry(
		'copilot.setCopilotCodingAgentPermissionsOrganization',
	),
	'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization':
		schemaEntry(
			'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization',
		),
	'copilot.setCopilotContentExclusionForOrganization': schemaEntry(
		'copilot.setCopilotContentExclusionForOrganization',
	),
	'copilot.setCopilotTeamCustomizations': schemaEntry(
		'copilot.setCopilotTeamCustomizations',
	),
	'copilot.setEnterpriseCodeReviewPolicy': schemaEntry(
		'copilot.setEnterpriseCodeReviewPolicy',
	),
	'copilot.setEnterpriseCodingAgentPolicy': schemaEntry(
		'copilot.setEnterpriseCodingAgentPolicy',
	),
	'copilot.setOrganizationCodeReviewPolicy': schemaEntry(
		'copilot.setOrganizationCodeReviewPolicy',
	),
	'copilot.setOrganizationCodeReviewRunner': schemaEntry(
		'copilot.setOrganizationCodeReviewRunner',
	),
	'copilot.updateOrganizationCodeReviewSettings': schemaEntry(
		'copilot.updateOrganizationCodeReviewSettings',
	),
	'copilot.updateRepositoryCodeReviewSettings': schemaEntry(
		'copilot.updateRepositoryCodeReviewSettings',
	),
	'copilotSpaces.addCollaboratorForOrg': schemaEntry(
		'copilotSpaces.addCollaboratorForOrg',
	),
	'copilotSpaces.addCollaboratorForUser': schemaEntry(
		'copilotSpaces.addCollaboratorForUser',
	),
	'copilotSpaces.createForOrg': schemaEntry('copilotSpaces.createForOrg'),
	'copilotSpaces.createForUser': schemaEntry('copilotSpaces.createForUser'),
	'copilotSpaces.createResourceForOrg': schemaEntry(
		'copilotSpaces.createResourceForOrg',
	),
	'copilotSpaces.createResourceForUser': schemaEntry(
		'copilotSpaces.createResourceForUser',
	),
	'copilotSpaces.deleteForOrg': schemaEntry('copilotSpaces.deleteForOrg'),
	'copilotSpaces.deleteForUser': schemaEntry('copilotSpaces.deleteForUser'),
	'copilotSpaces.deleteResourceForOrg': schemaEntry(
		'copilotSpaces.deleteResourceForOrg',
	),
	'copilotSpaces.deleteResourceForUser': schemaEntry(
		'copilotSpaces.deleteResourceForUser',
	),
	'copilotSpaces.getForOrg': schemaEntry('copilotSpaces.getForOrg'),
	'copilotSpaces.getForUser': schemaEntry('copilotSpaces.getForUser'),
	'copilotSpaces.getResourceForOrg': schemaEntry(
		'copilotSpaces.getResourceForOrg',
	),
	'copilotSpaces.getResourceForUser': schemaEntry(
		'copilotSpaces.getResourceForUser',
	),
	'copilotSpaces.listCollaboratorsForOrg': schemaEntry(
		'copilotSpaces.listCollaboratorsForOrg',
	),
	'copilotSpaces.listCollaboratorsForUser': schemaEntry(
		'copilotSpaces.listCollaboratorsForUser',
	),
	'copilotSpaces.listForOrg': schemaEntry('copilotSpaces.listForOrg'),
	'copilotSpaces.listForUser': schemaEntry('copilotSpaces.listForUser'),
	'copilotSpaces.listResourcesForOrg': schemaEntry(
		'copilotSpaces.listResourcesForOrg',
	),
	'copilotSpaces.listResourcesForUser': schemaEntry(
		'copilotSpaces.listResourcesForUser',
	),
	'copilotSpaces.removeCollaboratorForOrg': schemaEntry(
		'copilotSpaces.removeCollaboratorForOrg',
	),
	'copilotSpaces.removeCollaboratorForUser': schemaEntry(
		'copilotSpaces.removeCollaboratorForUser',
	),
	'copilotSpaces.updateCollaboratorForOrg': schemaEntry(
		'copilotSpaces.updateCollaboratorForOrg',
	),
	'copilotSpaces.updateCollaboratorForUser': schemaEntry(
		'copilotSpaces.updateCollaboratorForUser',
	),
	'copilotSpaces.updateForOrg': schemaEntry('copilotSpaces.updateForOrg'),
	'copilotSpaces.updateForUser': schemaEntry('copilotSpaces.updateForUser'),
	'copilotSpaces.updateResourceForOrg': schemaEntry(
		'copilotSpaces.updateResourceForOrg',
	),
	'copilotSpaces.updateResourceForUser': schemaEntry(
		'copilotSpaces.updateResourceForUser',
	),
	'credentials.revoke': schemaEntry('credentials.revoke'),
	'dependabot.addSelectedRepoToOrgSecret': schemaEntry(
		'dependabot.addSelectedRepoToOrgSecret',
	),
	'dependabot.createOrUpdateOrgSecret': schemaEntry(
		'dependabot.createOrUpdateOrgSecret',
	),
	'dependabot.createOrUpdateRepoSecret': schemaEntry(
		'dependabot.createOrUpdateRepoSecret',
	),
	'dependabot.deleteOrgSecret': schemaEntry('dependabot.deleteOrgSecret'),
	'dependabot.deleteRepoSecret': schemaEntry('dependabot.deleteRepoSecret'),
	'dependabot.getAlert': schemaEntry('dependabot.getAlert'),
	'dependabot.getOrgPublicKey': schemaEntry('dependabot.getOrgPublicKey'),
	'dependabot.getOrgSecret': schemaEntry('dependabot.getOrgSecret'),
	'dependabot.getRepoPublicKey': schemaEntry('dependabot.getRepoPublicKey'),
	'dependabot.getRepoSecret': schemaEntry('dependabot.getRepoSecret'),
	'dependabot.getRepositoryRunnerSettings': schemaEntry(
		'dependabot.getRepositoryRunnerSettings',
	),
	'dependabot.listAlertsForEnterprise': schemaEntry(
		'dependabot.listAlertsForEnterprise',
	),
	'dependabot.listAlertsForOrg': schemaEntry('dependabot.listAlertsForOrg'),
	'dependabot.listAlertsForRepo': schemaEntry('dependabot.listAlertsForRepo'),
	'dependabot.listOrgSecrets': schemaEntry('dependabot.listOrgSecrets'),
	'dependabot.listRepoSecrets': schemaEntry('dependabot.listRepoSecrets'),
	'dependabot.listSelectedReposForOrgSecret': schemaEntry(
		'dependabot.listSelectedReposForOrgSecret',
	),
	'dependabot.removeSelectedRepoFromOrgSecret': schemaEntry(
		'dependabot.removeSelectedRepoFromOrgSecret',
	),
	'dependabot.repositoryAccessForEnterprise': schemaEntry(
		'dependabot.repositoryAccessForEnterprise',
	),
	'dependabot.repositoryAccessForOrg': schemaEntry(
		'dependabot.repositoryAccessForOrg',
	),
	'dependabot.setRepositoryAccessDefaultLevel': schemaEntry(
		'dependabot.setRepositoryAccessDefaultLevel',
	),
	'dependabot.setRepositoryAccessDefaultLevelForEnterprise': schemaEntry(
		'dependabot.setRepositoryAccessDefaultLevelForEnterprise',
	),
	'dependabot.setRepositoryRunnerSettings': schemaEntry(
		'dependabot.setRepositoryRunnerSettings',
	),
	'dependabot.setSelectedReposForOrgSecret': schemaEntry(
		'dependabot.setSelectedReposForOrgSecret',
	),
	'dependabot.updateAlert': schemaEntry('dependabot.updateAlert'),
	'dependabot.updateRepositoryAccessForEnterprise': schemaEntry(
		'dependabot.updateRepositoryAccessForEnterprise',
	),
	'dependabot.updateRepositoryAccessForOrg': schemaEntry(
		'dependabot.updateRepositoryAccessForOrg',
	),
	'dependencyGraph.createRepositorySnapshot': schemaEntry(
		'dependencyGraph.createRepositorySnapshot',
	),
	'dependencyGraph.diffRange': schemaEntry('dependencyGraph.diffRange'),
	'dependencyGraph.fetchSbomReport': schemaEntry(
		'dependencyGraph.fetchSbomReport',
	),
	'dependencyGraph.generateSbomReport': schemaEntry(
		'dependencyGraph.generateSbomReport',
	),
	'emojis.get': schemaEntry('emojis.get'),
	'gists.checkIsStarred': schemaEntry('gists.checkIsStarred'),
	'gists.create': schemaEntry('gists.create'),
	'gists.createComment': schemaEntry('gists.createComment'),
	'gists.delete': schemaEntry('gists.delete'),
	'gists.deleteComment': schemaEntry('gists.deleteComment'),
	'gists.fork': schemaEntry('gists.fork'),
	'gists.get': schemaEntry('gists.get'),
	'gists.getComment': schemaEntry('gists.getComment'),
	'gists.getRevision': schemaEntry('gists.getRevision'),
	'gists.list': schemaEntry('gists.list'),
	'gists.listComments': schemaEntry('gists.listComments'),
	'gists.listCommits': schemaEntry('gists.listCommits'),
	'gists.listForUser': schemaEntry('gists.listForUser'),
	'gists.listForks': schemaEntry('gists.listForks'),
	'gists.listPublic': schemaEntry('gists.listPublic'),
	'gists.listStarred': schemaEntry('gists.listStarred'),
	'gists.star': schemaEntry('gists.star'),
	'gists.unstar': schemaEntry('gists.unstar'),
	'gists.update': schemaEntry('gists.update'),
	'gists.updateComment': schemaEntry('gists.updateComment'),
	'git.createBlob': schemaEntry('git.createBlob'),
	'git.createCommit': schemaEntry('git.createCommit'),
	'git.createRef': schemaEntry('git.createRef'),
	'git.createTag': schemaEntry('git.createTag'),
	'git.createTree': schemaEntry('git.createTree'),
	'git.deleteRef': schemaEntry('git.deleteRef'),
	'git.getBlob': schemaEntry('git.getBlob'),
	'git.getCommit': schemaEntry('git.getCommit'),
	'git.getRef': schemaEntry('git.getRef'),
	'git.getTag': schemaEntry('git.getTag'),
	'git.getTree': schemaEntry('git.getTree'),
	'git.listMatchingRefs': schemaEntry('git.listMatchingRefs'),
	'git.updateRef': schemaEntry('git.updateRef'),
	'gitignore.getAllTemplates': schemaEntry('gitignore.getAllTemplates'),
	'gitignore.getTemplate': schemaEntry('gitignore.getTemplate'),
	'hostedCompute.createNetworkConfigurationForOrg': schemaEntry(
		'hostedCompute.createNetworkConfigurationForOrg',
	),
	'hostedCompute.deleteNetworkConfigurationFromOrg': schemaEntry(
		'hostedCompute.deleteNetworkConfigurationFromOrg',
	),
	'hostedCompute.getNetworkConfigurationForOrg': schemaEntry(
		'hostedCompute.getNetworkConfigurationForOrg',
	),
	'hostedCompute.getNetworkSettingsForOrg': schemaEntry(
		'hostedCompute.getNetworkSettingsForOrg',
	),
	'hostedCompute.listNetworkConfigurationsForOrg': schemaEntry(
		'hostedCompute.listNetworkConfigurationsForOrg',
	),
	'hostedCompute.updateNetworkConfigurationForOrg': schemaEntry(
		'hostedCompute.updateNetworkConfigurationForOrg',
	),
	'interactions.getPullRequestBypassListForRepo': schemaEntry(
		'interactions.getPullRequestBypassListForRepo',
	),
	'interactions.getPullRequestCreationCapForOrg': schemaEntry(
		'interactions.getPullRequestCreationCapForOrg',
	),
	'interactions.getPullRequestCreationCapForRepo': schemaEntry(
		'interactions.getPullRequestCreationCapForRepo',
	),
	'interactions.getRestrictionsForAuthenticatedUser': schemaEntry(
		'interactions.getRestrictionsForAuthenticatedUser',
	),
	'interactions.getRestrictionsForOrg': schemaEntry(
		'interactions.getRestrictionsForOrg',
	),
	'interactions.getRestrictionsForRepo': schemaEntry(
		'interactions.getRestrictionsForRepo',
	),
	'interactions.removePullRequestBypassListForRepo': schemaEntry(
		'interactions.removePullRequestBypassListForRepo',
	),
	'interactions.removeRestrictionsForAuthenticatedUser': schemaEntry(
		'interactions.removeRestrictionsForAuthenticatedUser',
	),
	'interactions.removeRestrictionsForOrg': schemaEntry(
		'interactions.removeRestrictionsForOrg',
	),
	'interactions.removeRestrictionsForRepo': schemaEntry(
		'interactions.removeRestrictionsForRepo',
	),
	'interactions.setPullRequestBypassListForRepo': schemaEntry(
		'interactions.setPullRequestBypassListForRepo',
	),
	'interactions.setRestrictionsForAuthenticatedUser': schemaEntry(
		'interactions.setRestrictionsForAuthenticatedUser',
	),
	'interactions.setRestrictionsForOrg': schemaEntry(
		'interactions.setRestrictionsForOrg',
	),
	'interactions.setRestrictionsForRepo': schemaEntry(
		'interactions.setRestrictionsForRepo',
	),
	'interactions.updatePullRequestCreationCapForOrg': schemaEntry(
		'interactions.updatePullRequestCreationCapForOrg',
	),
	'interactions.updatePullRequestCreationCapForRepo': schemaEntry(
		'interactions.updatePullRequestCreationCapForRepo',
	),
	'issues.addAssignees': schemaEntry('issues.addAssignees'),
	'issues.addBlockedByDependency': schemaEntry('issues.addBlockedByDependency'),
	'issues.addIssueFieldValues': schemaEntry('issues.addIssueFieldValues'),
	'issues.addLabels': schemaEntry('issues.addLabels'),
	'issues.addRelatesTo': schemaEntry('issues.addRelatesTo'),
	'issues.addSubIssue': schemaEntry('issues.addSubIssue'),
	'issues.approveSuggestion': schemaEntry('issues.approveSuggestion'),
	'issues.checkUserCanBeAssigned': schemaEntry('issues.checkUserCanBeAssigned'),
	'issues.checkUserCanBeAssignedToIssue': schemaEntry(
		'issues.checkUserCanBeAssignedToIssue',
	),
	'issues.createIssueArtifact': schemaEntry('issues.createIssueArtifact'),
	'issues.createLabel': schemaEntry('issues.createLabel'),
	'issues.createMilestone': schemaEntry('issues.createMilestone'),
	'issues.deleteIssueArtifact': schemaEntry('issues.deleteIssueArtifact'),
	'issues.deleteIssueFieldValue': schemaEntry('issues.deleteIssueFieldValue'),
	'issues.deleteLabel': schemaEntry('issues.deleteLabel'),
	'issues.deleteMilestone': schemaEntry('issues.deleteMilestone'),
	'issues.dismissSuggestion': schemaEntry('issues.dismissSuggestion'),
	'issues.getEvent': schemaEntry('issues.getEvent'),
	'issues.getIssueArtifact': schemaEntry('issues.getIssueArtifact'),
	'issues.getLabel': schemaEntry('issues.getLabel'),
	'issues.getMilestone': schemaEntry('issues.getMilestone'),
	'issues.getParent': schemaEntry('issues.getParent'),
	'issues.listAcrossRepositories': schemaEntry('issues.listAcrossRepositories'),
	'issues.listAssignees': schemaEntry('issues.listAssignees'),
	'issues.listDependenciesBlockedBy': schemaEntry(
		'issues.listDependenciesBlockedBy',
	),
	'issues.listDependenciesBlocking': schemaEntry(
		'issues.listDependenciesBlocking',
	),
	'issues.listEvents': schemaEntry('issues.listEvents'),
	'issues.listEventsForRepo': schemaEntry('issues.listEventsForRepo'),
	'issues.listEventsForTimeline': schemaEntry('issues.listEventsForTimeline'),
	'issues.listForOrg': schemaEntry('issues.listForOrg'),
	'issues.listIssueArtifacts': schemaEntry('issues.listIssueArtifacts'),
	'issues.listIssueFieldValuesForIssue': schemaEntry(
		'issues.listIssueFieldValuesForIssue',
	),
	'issues.listLabelsForMilestone': schemaEntry('issues.listLabelsForMilestone'),
	'issues.listLabelsForRepo': schemaEntry('issues.listLabelsForRepo'),
	'issues.listLabelsOnIssue': schemaEntry('issues.listLabelsOnIssue'),
	'issues.listMilestones': schemaEntry('issues.listMilestones'),
	'issues.listRelatesTo': schemaEntry('issues.listRelatesTo'),
	'issues.listSubIssues': schemaEntry('issues.listSubIssues'),
	'issues.listSuggestions': schemaEntry('issues.listSuggestions'),
	'issues.lock': schemaEntry('issues.lock'),
	'issues.pinComment': schemaEntry('issues.pinComment'),
	'issues.removeAllLabels': schemaEntry('issues.removeAllLabels'),
	'issues.removeAssignees': schemaEntry('issues.removeAssignees'),
	'issues.removeDependencyBlockedBy': schemaEntry(
		'issues.removeDependencyBlockedBy',
	),
	'issues.removeLabel': schemaEntry('issues.removeLabel'),
	'issues.removeRelatesTo': schemaEntry('issues.removeRelatesTo'),
	'issues.removeSubIssue': schemaEntry('issues.removeSubIssue'),
	'issues.reprioritizeSubIssue': schemaEntry('issues.reprioritizeSubIssue'),
	'issues.setIssueFieldValues': schemaEntry('issues.setIssueFieldValues'),
	'issues.setLabels': schemaEntry('issues.setLabels'),
	'issues.unlock': schemaEntry('issues.unlock'),
	'issues.unpinComment': schemaEntry('issues.unpinComment'),
	'issues.updateIssueArtifact': schemaEntry('issues.updateIssueArtifact'),
	'issues.updateLabel': schemaEntry('issues.updateLabel'),
	'issues.updateMilestone': schemaEntry('issues.updateMilestone'),
	'licenses.get': schemaEntry('licenses.get'),
	'licenses.getAllCommonlyUsed': schemaEntry('licenses.getAllCommonlyUsed'),
	'licenses.getForRepo': schemaEntry('licenses.getForRepo'),
	'markdown.render': schemaEntry('markdown.render'),
	'markdown.renderRaw': schemaEntry('markdown.renderRaw'),
	'meta.get': schemaEntry('meta.get'),
	'meta.getAllVersions': schemaEntry('meta.getAllVersions'),
	'meta.getOctocat': schemaEntry('meta.getOctocat'),
	'meta.getZen': schemaEntry('meta.getZen'),
	'meta.root': schemaEntry('meta.root'),
	'migrations.deleteArchiveForAuthenticatedUser': schemaEntry(
		'migrations.deleteArchiveForAuthenticatedUser',
	),
	'migrations.deleteArchiveForOrg': schemaEntry(
		'migrations.deleteArchiveForOrg',
	),
	'migrations.downloadArchiveForOrg': schemaEntry(
		'migrations.downloadArchiveForOrg',
	),
	'migrations.getArchiveForAuthenticatedUser': schemaEntry(
		'migrations.getArchiveForAuthenticatedUser',
	),
	'migrations.getStatusForAuthenticatedUser': schemaEntry(
		'migrations.getStatusForAuthenticatedUser',
	),
	'migrations.getStatusForOrg': schemaEntry('migrations.getStatusForOrg'),
	'migrations.listForAuthenticatedUser': schemaEntry(
		'migrations.listForAuthenticatedUser',
	),
	'migrations.listForOrg': schemaEntry('migrations.listForOrg'),
	'migrations.listReposForAuthenticatedUser': schemaEntry(
		'migrations.listReposForAuthenticatedUser',
	),
	'migrations.listReposForOrg': schemaEntry('migrations.listReposForOrg'),
	'migrations.startForAuthenticatedUser': schemaEntry(
		'migrations.startForAuthenticatedUser',
	),
	'migrations.startForOrg': schemaEntry('migrations.startForOrg'),
	'migrations.unlockRepoForAuthenticatedUser': schemaEntry(
		'migrations.unlockRepoForAuthenticatedUser',
	),
	'migrations.unlockRepoForOrg': schemaEntry('migrations.unlockRepoForOrg'),
	'oidc.createOidcCustomPropertyInclusionForEnterprise': schemaEntry(
		'oidc.createOidcCustomPropertyInclusionForEnterprise',
	),
	'oidc.createOidcCustomPropertyInclusionForOrg': schemaEntry(
		'oidc.createOidcCustomPropertyInclusionForOrg',
	),
	'oidc.deleteOidcCustomPropertyInclusionForEnterprise': schemaEntry(
		'oidc.deleteOidcCustomPropertyInclusionForEnterprise',
	),
	'oidc.deleteOidcCustomPropertyInclusionForOrg': schemaEntry(
		'oidc.deleteOidcCustomPropertyInclusionForOrg',
	),
	'oidc.getOidcCustomSubTemplateForOrg': schemaEntry(
		'oidc.getOidcCustomSubTemplateForOrg',
	),
	'oidc.listOidcCustomPropertyInclusionsForEnterprise': schemaEntry(
		'oidc.listOidcCustomPropertyInclusionsForEnterprise',
	),
	'oidc.listOidcCustomPropertyInclusionsForOrg': schemaEntry(
		'oidc.listOidcCustomPropertyInclusionsForOrg',
	),
	'oidc.updateOidcCustomSubTemplateForOrg': schemaEntry(
		'oidc.updateOidcCustomSubTemplateForOrg',
	),
	'orgs.assignTeamToOrgRole': schemaEntry('orgs.assignTeamToOrgRole'),
	'orgs.assignUserToOrgRole': schemaEntry('orgs.assignUserToOrgRole'),
	'orgs.blockUser': schemaEntry('orgs.blockUser'),
	'orgs.cancelInvitation': schemaEntry('orgs.cancelInvitation'),
	'orgs.checkBlockedUser': schemaEntry('orgs.checkBlockedUser'),
	'orgs.checkMembershipForUser': schemaEntry('orgs.checkMembershipForUser'),
	'orgs.checkPublicMembershipForUser': schemaEntry(
		'orgs.checkPublicMembershipForUser',
	),
	'orgs.convertMemberToOutsideCollaborator': schemaEntry(
		'orgs.convertMemberToOutsideCollaborator',
	),
	'orgs.createArtifactDeploymentRecord': schemaEntry(
		'orgs.createArtifactDeploymentRecord',
	),
	'orgs.createArtifactStorageRecord': schemaEntry(
		'orgs.createArtifactStorageRecord',
	),
	'orgs.createClusterDeploymentRecordsJob': schemaEntry(
		'orgs.createClusterDeploymentRecordsJob',
	),
	'orgs.createInvitation': schemaEntry('orgs.createInvitation'),
	'orgs.createIssueField': schemaEntry('orgs.createIssueField'),
	'orgs.createIssueType': schemaEntry('orgs.createIssueType'),
	'orgs.createWebhook': schemaEntry('orgs.createWebhook'),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition':
		schemaEntry(
			'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition',
		),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions':
		schemaEntry(
			'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions',
		),
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues': schemaEntry(
		'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues',
	),
	'orgs.customPropertiesForReposDeleteOrganizationDefinition': schemaEntry(
		'orgs.customPropertiesForReposDeleteOrganizationDefinition',
	),
	'orgs.customPropertiesForReposGetOrganizationDefinition': schemaEntry(
		'orgs.customPropertiesForReposGetOrganizationDefinition',
	),
	'orgs.customPropertiesForReposGetOrganizationDefinitions': schemaEntry(
		'orgs.customPropertiesForReposGetOrganizationDefinitions',
	),
	'orgs.customPropertiesForReposGetOrganizationValues': schemaEntry(
		'orgs.customPropertiesForReposGetOrganizationValues',
	),
	'orgs.delete': schemaEntry('orgs.delete'),
	'orgs.deleteAttestationsBulk': schemaEntry('orgs.deleteAttestationsBulk'),
	'orgs.deleteAttestationsById': schemaEntry('orgs.deleteAttestationsById'),
	'orgs.deleteAttestationsBySubjectDigest': schemaEntry(
		'orgs.deleteAttestationsBySubjectDigest',
	),
	'orgs.deleteIssueField': schemaEntry('orgs.deleteIssueField'),
	'orgs.deleteIssueType': schemaEntry('orgs.deleteIssueType'),
	'orgs.deleteWebhook': schemaEntry('orgs.deleteWebhook'),
	'orgs.disableSelectedRepositoryImmutableReleasesOrganization': schemaEntry(
		'orgs.disableSelectedRepositoryImmutableReleasesOrganization',
	),
	'orgs.enableSelectedRepositoryImmutableReleasesOrganization': schemaEntry(
		'orgs.enableSelectedRepositoryImmutableReleasesOrganization',
	),
	'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues':
		schemaEntry(
			'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues',
		),
	'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty':
		schemaEntry(
			'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty',
		),
	'orgs.externalPropertiesForReposDeleteOrganizationValues': schemaEntry(
		'orgs.externalPropertiesForReposDeleteOrganizationValues',
	),
	'orgs.externalPropertiesForReposGetOrganizationAppInstallations': schemaEntry(
		'orgs.externalPropertiesForReposGetOrganizationAppInstallations',
	),
	'orgs.externalPropertiesForReposGetOrganizationDefinitions': schemaEntry(
		'orgs.externalPropertiesForReposGetOrganizationDefinitions',
	),
	'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation':
		schemaEntry(
			'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation',
		),
	'orgs.get': schemaEntry('orgs.get'),
	'orgs.getClusterDeploymentRecordsJob': schemaEntry(
		'orgs.getClusterDeploymentRecordsJob',
	),
	'orgs.getImmutableReleasesSettings': schemaEntry(
		'orgs.getImmutableReleasesSettings',
	),
	'orgs.getImmutableReleasesSettingsRepositories': schemaEntry(
		'orgs.getImmutableReleasesSettingsRepositories',
	),
	'orgs.getMembershipForAuthenticatedUser': schemaEntry(
		'orgs.getMembershipForAuthenticatedUser',
	),
	'orgs.getMembershipForUser': schemaEntry('orgs.getMembershipForUser'),
	'orgs.getOrgRole': schemaEntry('orgs.getOrgRole'),
	'orgs.getOrgRulesetHistory': schemaEntry('orgs.getOrgRulesetHistory'),
	'orgs.getOrgRulesetVersion': schemaEntry('orgs.getOrgRulesetVersion'),
	'orgs.getWebhook': schemaEntry('orgs.getWebhook'),
	'orgs.getWebhookConfigForOrg': schemaEntry('orgs.getWebhookConfigForOrg'),
	'orgs.getWebhookDelivery': schemaEntry('orgs.getWebhookDelivery'),
	'orgs.list': schemaEntry('orgs.list'),
	'orgs.listAppInstallations': schemaEntry('orgs.listAppInstallations'),
	'orgs.listArtifactDeploymentRecords': schemaEntry(
		'orgs.listArtifactDeploymentRecords',
	),
	'orgs.listArtifactStorageRecords': schemaEntry(
		'orgs.listArtifactStorageRecords',
	),
	'orgs.listAttestationRepositories': schemaEntry(
		'orgs.listAttestationRepositories',
	),
	'orgs.listAttestations': schemaEntry('orgs.listAttestations'),
	'orgs.listAttestationsBulk': schemaEntry('orgs.listAttestationsBulk'),
	'orgs.listBlockedUsers': schemaEntry('orgs.listBlockedUsers'),
	'orgs.listFailedInvitations': schemaEntry('orgs.listFailedInvitations'),
	'orgs.listForAuthenticatedUser': schemaEntry('orgs.listForAuthenticatedUser'),
	'orgs.listForUser': schemaEntry('orgs.listForUser'),
	'orgs.listInvitationTeams': schemaEntry('orgs.listInvitationTeams'),
	'orgs.listIssueFields': schemaEntry('orgs.listIssueFields'),
	'orgs.listIssueTypes': schemaEntry('orgs.listIssueTypes'),
	'orgs.listMembers': schemaEntry('orgs.listMembers'),
	'orgs.listMembershipsForAuthenticatedUser': schemaEntry(
		'orgs.listMembershipsForAuthenticatedUser',
	),
	'orgs.listOrgRoleTeams': schemaEntry('orgs.listOrgRoleTeams'),
	'orgs.listOrgRoleUsers': schemaEntry('orgs.listOrgRoleUsers'),
	'orgs.listOrgRoles': schemaEntry('orgs.listOrgRoles'),
	'orgs.listOutsideCollaborators': schemaEntry('orgs.listOutsideCollaborators'),
	'orgs.listPatGrantRepositories': schemaEntry('orgs.listPatGrantRepositories'),
	'orgs.listPatGrantRequestRepositories': schemaEntry(
		'orgs.listPatGrantRequestRepositories',
	),
	'orgs.listPatGrantRequests': schemaEntry('orgs.listPatGrantRequests'),
	'orgs.listPatGrants': schemaEntry('orgs.listPatGrants'),
	'orgs.listPendingInvitations': schemaEntry('orgs.listPendingInvitations'),
	'orgs.listPublicMembers': schemaEntry('orgs.listPublicMembers'),
	'orgs.listWebhookDeliveries': schemaEntry('orgs.listWebhookDeliveries'),
	'orgs.listWebhooks': schemaEntry('orgs.listWebhooks'),
	'orgs.pingWebhook': schemaEntry('orgs.pingWebhook'),
	'orgs.redeliverWebhookDelivery': schemaEntry('orgs.redeliverWebhookDelivery'),
	'orgs.removeMember': schemaEntry('orgs.removeMember'),
	'orgs.removeMembershipForUser': schemaEntry('orgs.removeMembershipForUser'),
	'orgs.removeOutsideCollaborator': schemaEntry(
		'orgs.removeOutsideCollaborator',
	),
	'orgs.removePublicMembershipForAuthenticatedUser': schemaEntry(
		'orgs.removePublicMembershipForAuthenticatedUser',
	),
	'orgs.reviewPatGrantRequest': schemaEntry('orgs.reviewPatGrantRequest'),
	'orgs.reviewPatGrantRequestsInBulk': schemaEntry(
		'orgs.reviewPatGrantRequestsInBulk',
	),
	'orgs.revokeAllOrgRolesTeam': schemaEntry('orgs.revokeAllOrgRolesTeam'),
	'orgs.revokeAllOrgRolesUser': schemaEntry('orgs.revokeAllOrgRolesUser'),
	'orgs.revokeOrgRoleTeam': schemaEntry('orgs.revokeOrgRoleTeam'),
	'orgs.revokeOrgRoleUser': schemaEntry('orgs.revokeOrgRoleUser'),
	'orgs.setClusterDeploymentRecords': schemaEntry(
		'orgs.setClusterDeploymentRecords',
	),
	'orgs.setImmutableReleasesSettings': schemaEntry(
		'orgs.setImmutableReleasesSettings',
	),
	'orgs.setImmutableReleasesSettingsRepositories': schemaEntry(
		'orgs.setImmutableReleasesSettingsRepositories',
	),
	'orgs.setMembershipForUser': schemaEntry('orgs.setMembershipForUser'),
	'orgs.setPublicMembershipForAuthenticatedUser': schemaEntry(
		'orgs.setPublicMembershipForAuthenticatedUser',
	),
	'orgs.unblockUser': schemaEntry('orgs.unblockUser'),
	'orgs.update': schemaEntry('orgs.update'),
	'orgs.updateIssueField': schemaEntry('orgs.updateIssueField'),
	'orgs.updateIssueType': schemaEntry('orgs.updateIssueType'),
	'orgs.updateMembershipForAuthenticatedUser': schemaEntry(
		'orgs.updateMembershipForAuthenticatedUser',
	),
	'orgs.updatePatAccess': schemaEntry('orgs.updatePatAccess'),
	'orgs.updatePatAccesses': schemaEntry('orgs.updatePatAccesses'),
	'orgs.updateWebhook': schemaEntry('orgs.updateWebhook'),
	'orgs.updateWebhookConfigForOrg': schemaEntry(
		'orgs.updateWebhookConfigForOrg',
	),
	'packages.deletePackageForAuthenticatedUser': schemaEntry(
		'packages.deletePackageForAuthenticatedUser',
	),
	'packages.deletePackageForOrg': schemaEntry('packages.deletePackageForOrg'),
	'packages.deletePackageForUser': schemaEntry('packages.deletePackageForUser'),
	'packages.deletePackageVersionForAuthenticatedUser': schemaEntry(
		'packages.deletePackageVersionForAuthenticatedUser',
	),
	'packages.deletePackageVersionForOrg': schemaEntry(
		'packages.deletePackageVersionForOrg',
	),
	'packages.deletePackageVersionForUser': schemaEntry(
		'packages.deletePackageVersionForUser',
	),
	'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser':
		schemaEntry(
			'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser',
		),
	'packages.getAllPackageVersionsForPackageOwnedByOrg': schemaEntry(
		'packages.getAllPackageVersionsForPackageOwnedByOrg',
	),
	'packages.getAllPackageVersionsForPackageOwnedByUser': schemaEntry(
		'packages.getAllPackageVersionsForPackageOwnedByUser',
	),
	'packages.getPackageForAuthenticatedUser': schemaEntry(
		'packages.getPackageForAuthenticatedUser',
	),
	'packages.getPackageForOrganization': schemaEntry(
		'packages.getPackageForOrganization',
	),
	'packages.getPackageForUser': schemaEntry('packages.getPackageForUser'),
	'packages.getPackageVersionForAuthenticatedUser': schemaEntry(
		'packages.getPackageVersionForAuthenticatedUser',
	),
	'packages.getPackageVersionForOrganization': schemaEntry(
		'packages.getPackageVersionForOrganization',
	),
	'packages.getPackageVersionForUser': schemaEntry(
		'packages.getPackageVersionForUser',
	),
	'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser':
		schemaEntry(
			'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser',
		),
	'packages.listDockerMigrationConflictingPackagesForOrganization': schemaEntry(
		'packages.listDockerMigrationConflictingPackagesForOrganization',
	),
	'packages.listDockerMigrationConflictingPackagesForUser': schemaEntry(
		'packages.listDockerMigrationConflictingPackagesForUser',
	),
	'packages.listPackagesForAuthenticatedUser': schemaEntry(
		'packages.listPackagesForAuthenticatedUser',
	),
	'packages.listPackagesForOrganization': schemaEntry(
		'packages.listPackagesForOrganization',
	),
	'packages.listPackagesForUser': schemaEntry('packages.listPackagesForUser'),
	'packages.restorePackageForAuthenticatedUser': schemaEntry(
		'packages.restorePackageForAuthenticatedUser',
	),
	'packages.restorePackageForOrg': schemaEntry('packages.restorePackageForOrg'),
	'packages.restorePackageForUser': schemaEntry(
		'packages.restorePackageForUser',
	),
	'packages.restorePackageVersionForAuthenticatedUser': schemaEntry(
		'packages.restorePackageVersionForAuthenticatedUser',
	),
	'packages.restorePackageVersionForOrg': schemaEntry(
		'packages.restorePackageVersionForOrg',
	),
	'packages.restorePackageVersionForUser': schemaEntry(
		'packages.restorePackageVersionForUser',
	),
	'privateRegistries.createOrgPrivateRegistry': schemaEntry(
		'privateRegistries.createOrgPrivateRegistry',
	),
	'privateRegistries.deleteOrgPrivateRegistry': schemaEntry(
		'privateRegistries.deleteOrgPrivateRegistry',
	),
	'privateRegistries.getOrgPrivateRegistry': schemaEntry(
		'privateRegistries.getOrgPrivateRegistry',
	),
	'privateRegistries.getOrgPublicKey': schemaEntry(
		'privateRegistries.getOrgPublicKey',
	),
	'privateRegistries.listOrgPrivateRegistries': schemaEntry(
		'privateRegistries.listOrgPrivateRegistries',
	),
	'privateRegistries.updateOrgPrivateRegistry': schemaEntry(
		'privateRegistries.updateOrgPrivateRegistry',
	),
	'projects.addFieldForOrg': schemaEntry('projects.addFieldForOrg'),
	'projects.addFieldForUser': schemaEntry('projects.addFieldForUser'),
	'projects.addItemForOrg': schemaEntry('projects.addItemForOrg'),
	'projects.addItemForUser': schemaEntry('projects.addItemForUser'),
	'projects.createDraftItemForAuthenticatedUser': schemaEntry(
		'projects.createDraftItemForAuthenticatedUser',
	),
	'projects.createDraftItemForOrg': schemaEntry(
		'projects.createDraftItemForOrg',
	),
	'projects.createViewForOrg': schemaEntry('projects.createViewForOrg'),
	'projects.createViewForUser': schemaEntry('projects.createViewForUser'),
	'projects.deleteItemForOrg': schemaEntry('projects.deleteItemForOrg'),
	'projects.deleteItemForUser': schemaEntry('projects.deleteItemForUser'),
	'projects.getFieldForOrg': schemaEntry('projects.getFieldForOrg'),
	'projects.getFieldForUser': schemaEntry('projects.getFieldForUser'),
	'projects.getForOrg': schemaEntry('projects.getForOrg'),
	'projects.getForUser': schemaEntry('projects.getForUser'),
	'projects.getOrgItem': schemaEntry('projects.getOrgItem'),
	'projects.getUserItem': schemaEntry('projects.getUserItem'),
	'projects.listFieldsForOrg': schemaEntry('projects.listFieldsForOrg'),
	'projects.listFieldsForUser': schemaEntry('projects.listFieldsForUser'),
	'projects.listForOrg': schemaEntry('projects.listForOrg'),
	'projects.listForUser': schemaEntry('projects.listForUser'),
	'projects.listItemsForOrg': schemaEntry('projects.listItemsForOrg'),
	'projects.listItemsForUser': schemaEntry('projects.listItemsForUser'),
	'projects.listViewItemsForOrg': schemaEntry('projects.listViewItemsForOrg'),
	'projects.listViewItemsForUser': schemaEntry('projects.listViewItemsForUser'),
	'projects.updateItemForOrg': schemaEntry('projects.updateItemForOrg'),
	'projects.updateItemForUser': schemaEntry('projects.updateItemForUser'),
	'pullRequestStacks.add': schemaEntry('pullRequestStacks.add'),
	'pullRequestStacks.create': schemaEntry('pullRequestStacks.create'),
	'pullRequestStacks.get': schemaEntry('pullRequestStacks.get'),
	'pullRequestStacks.list': schemaEntry('pullRequestStacks.list'),
	'pullRequestStacks.unstack': schemaEntry('pullRequestStacks.unstack'),
	'pullRequests.checkIfMerged': schemaEntry('pullRequests.checkIfMerged'),
	'pullRequests.create': schemaEntry('pullRequests.create'),
	'pullRequests.createReplyForReviewComment': schemaEntry(
		'pullRequests.createReplyForReviewComment',
	),
	'pullRequests.createReviewComment': schemaEntry(
		'pullRequests.createReviewComment',
	),
	'pullRequests.deletePendingReview': schemaEntry(
		'pullRequests.deletePendingReview',
	),
	'pullRequests.deleteReviewComment': schemaEntry(
		'pullRequests.deleteReviewComment',
	),
	'pullRequests.dismissReview': schemaEntry('pullRequests.dismissReview'),
	'pullRequests.getMergeAsyncResult': schemaEntry(
		'pullRequests.getMergeAsyncResult',
	),
	'pullRequests.getReview': schemaEntry('pullRequests.getReview'),
	'pullRequests.getReviewComment': schemaEntry('pullRequests.getReviewComment'),
	'pullRequests.listCommentsForReview': schemaEntry(
		'pullRequests.listCommentsForReview',
	),
	'pullRequests.listCommits': schemaEntry('pullRequests.listCommits'),
	'pullRequests.listFiles': schemaEntry('pullRequests.listFiles'),
	'pullRequests.listRequestedReviewers': schemaEntry(
		'pullRequests.listRequestedReviewers',
	),
	'pullRequests.listReviewComments': schemaEntry(
		'pullRequests.listReviewComments',
	),
	'pullRequests.listReviewCommentsForRepo': schemaEntry(
		'pullRequests.listReviewCommentsForRepo',
	),
	'pullRequests.merge': schemaEntry('pullRequests.merge'),
	'pullRequests.mergeAsync': schemaEntry('pullRequests.mergeAsync'),
	'pullRequests.removeRequestedReviewers': schemaEntry(
		'pullRequests.removeRequestedReviewers',
	),
	'pullRequests.requestCopilotCodeReview': schemaEntry(
		'pullRequests.requestCopilotCodeReview',
	),
	'pullRequests.requestReviewers': schemaEntry('pullRequests.requestReviewers'),
	'pullRequests.rerequestReviewers': schemaEntry(
		'pullRequests.rerequestReviewers',
	),
	'pullRequests.submitReview': schemaEntry('pullRequests.submitReview'),
	'pullRequests.update': schemaEntry('pullRequests.update'),
	'pullRequests.updateBranch': schemaEntry('pullRequests.updateBranch'),
	'pullRequests.updateReview': schemaEntry('pullRequests.updateReview'),
	'pullRequests.updateReviewComment': schemaEntry(
		'pullRequests.updateReviewComment',
	),
	'rateLimit.get': schemaEntry('rateLimit.get'),
	'reactions.createForCommitComment': schemaEntry(
		'reactions.createForCommitComment',
	),
	'reactions.createForIssue': schemaEntry('reactions.createForIssue'),
	'reactions.createForIssueComment': schemaEntry(
		'reactions.createForIssueComment',
	),
	'reactions.createForPullRequestReviewComment': schemaEntry(
		'reactions.createForPullRequestReviewComment',
	),
	'reactions.createForRelease': schemaEntry('reactions.createForRelease'),
	'reactions.deleteForCommitComment': schemaEntry(
		'reactions.deleteForCommitComment',
	),
	'reactions.deleteForIssue': schemaEntry('reactions.deleteForIssue'),
	'reactions.deleteForIssueComment': schemaEntry(
		'reactions.deleteForIssueComment',
	),
	'reactions.deleteForPullRequestComment': schemaEntry(
		'reactions.deleteForPullRequestComment',
	),
	'reactions.deleteForRelease': schemaEntry('reactions.deleteForRelease'),
	'reactions.listForCommitComment': schemaEntry(
		'reactions.listForCommitComment',
	),
	'reactions.listForIssue': schemaEntry('reactions.listForIssue'),
	'reactions.listForIssueComment': schemaEntry('reactions.listForIssueComment'),
	'reactions.listForPullRequestReviewComment': schemaEntry(
		'reactions.listForPullRequestReviewComment',
	),
	'reactions.listForRelease': schemaEntry('reactions.listForRelease'),
	'repositories.acceptInvitationForAuthenticatedUser': schemaEntry(
		'repositories.acceptInvitationForAuthenticatedUser',
	),
	'repositories.addAppAccessRestrictions': schemaEntry(
		'repositories.addAppAccessRestrictions',
	),
	'repositories.addCollaborator': schemaEntry('repositories.addCollaborator'),
	'repositories.addStatusCheckContexts': schemaEntry(
		'repositories.addStatusCheckContexts',
	),
	'repositories.addTeamAccessRestrictions': schemaEntry(
		'repositories.addTeamAccessRestrictions',
	),
	'repositories.addUserAccessRestrictions': schemaEntry(
		'repositories.addUserAccessRestrictions',
	),
	'repositories.cancelPagesDeployment': schemaEntry(
		'repositories.cancelPagesDeployment',
	),
	'repositories.checkAutomatedSecurityFixes': schemaEntry(
		'repositories.checkAutomatedSecurityFixes',
	),
	'repositories.checkCollaborator': schemaEntry(
		'repositories.checkCollaborator',
	),
	'repositories.checkImmutableReleases': schemaEntry(
		'repositories.checkImmutableReleases',
	),
	'repositories.checkPrivateVulnerabilityReporting': schemaEntry(
		'repositories.checkPrivateVulnerabilityReporting',
	),
	'repositories.checkVulnerabilityAlerts': schemaEntry(
		'repositories.checkVulnerabilityAlerts',
	),
	'repositories.codeownersErrors': schemaEntry('repositories.codeownersErrors'),
	'repositories.compareCommits': schemaEntry('repositories.compareCommits'),
	'repositories.createAttestation': schemaEntry(
		'repositories.createAttestation',
	),
	'repositories.createAutolink': schemaEntry('repositories.createAutolink'),
	'repositories.createCommitComment': schemaEntry(
		'repositories.createCommitComment',
	),
	'repositories.createCommitSignatureProtection': schemaEntry(
		'repositories.createCommitSignatureProtection',
	),
	'repositories.createCommitStatus': schemaEntry(
		'repositories.createCommitStatus',
	),
	'repositories.createDeployKey': schemaEntry('repositories.createDeployKey'),
	'repositories.createDeployment': schemaEntry('repositories.createDeployment'),
	'repositories.createDeploymentBranchPolicy': schemaEntry(
		'repositories.createDeploymentBranchPolicy',
	),
	'repositories.createDeploymentProtectionRule': schemaEntry(
		'repositories.createDeploymentProtectionRule',
	),
	'repositories.createDeploymentStatus': schemaEntry(
		'repositories.createDeploymentStatus',
	),
	'repositories.createDispatchEvent': schemaEntry(
		'repositories.createDispatchEvent',
	),
	'repositories.createForAuthenticatedUser': schemaEntry(
		'repositories.createForAuthenticatedUser',
	),
	'repositories.createInOrg': schemaEntry('repositories.createInOrg'),
	'repositories.createOrUpdateEnvironment': schemaEntry(
		'repositories.createOrUpdateEnvironment',
	),
	'repositories.createOrUpdateFileContents': schemaEntry(
		'repositories.createOrUpdateFileContents',
	),
	'repositories.createOrgRuleset': schemaEntry('repositories.createOrgRuleset'),
	'repositories.createPagesDeployment': schemaEntry(
		'repositories.createPagesDeployment',
	),
	'repositories.createPagesSite': schemaEntry('repositories.createPagesSite'),
	'repositories.createRepoRuleset': schemaEntry(
		'repositories.createRepoRuleset',
	),
	'repositories.createUsingTemplate': schemaEntry(
		'repositories.createUsingTemplate',
	),
	'repositories.createWebhook': schemaEntry('repositories.createWebhook'),
	'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues':
		schemaEntry(
			'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues',
		),
	'repositories.customPropertiesForReposGetRepositoryValues': schemaEntry(
		'repositories.customPropertiesForReposGetRepositoryValues',
	),
	'repositories.declineInvitationForAuthenticatedUser': schemaEntry(
		'repositories.declineInvitationForAuthenticatedUser',
	),
	'repositories.delete': schemaEntry('repositories.delete'),
	'repositories.deleteAccessRestrictions': schemaEntry(
		'repositories.deleteAccessRestrictions',
	),
	'repositories.deleteAdminBranchProtection': schemaEntry(
		'repositories.deleteAdminBranchProtection',
	),
	'repositories.deleteAnEnvironment': schemaEntry(
		'repositories.deleteAnEnvironment',
	),
	'repositories.deleteAutolink': schemaEntry('repositories.deleteAutolink'),
	'repositories.deleteBranchProtection': schemaEntry(
		'repositories.deleteBranchProtection',
	),
	'repositories.deleteCommitComment': schemaEntry(
		'repositories.deleteCommitComment',
	),
	'repositories.deleteCommitSignatureProtection': schemaEntry(
		'repositories.deleteCommitSignatureProtection',
	),
	'repositories.deleteDeployKey': schemaEntry('repositories.deleteDeployKey'),
	'repositories.deleteDeployment': schemaEntry('repositories.deleteDeployment'),
	'repositories.deleteDeploymentBranchPolicy': schemaEntry(
		'repositories.deleteDeploymentBranchPolicy',
	),
	'repositories.deleteFile': schemaEntry('repositories.deleteFile'),
	'repositories.deleteInvitation': schemaEntry('repositories.deleteInvitation'),
	'repositories.deleteOrgRuleset': schemaEntry('repositories.deleteOrgRuleset'),
	'repositories.deletePagesSite': schemaEntry('repositories.deletePagesSite'),
	'repositories.deletePullRequestReviewProtection': schemaEntry(
		'repositories.deletePullRequestReviewProtection',
	),
	'repositories.deleteRelease': schemaEntry('repositories.deleteRelease'),
	'repositories.deleteReleaseAsset': schemaEntry(
		'repositories.deleteReleaseAsset',
	),
	'repositories.deleteRepoRuleset': schemaEntry(
		'repositories.deleteRepoRuleset',
	),
	'repositories.deleteWebhook': schemaEntry('repositories.deleteWebhook'),
	'repositories.disableAutomatedSecurityFixes': schemaEntry(
		'repositories.disableAutomatedSecurityFixes',
	),
	'repositories.disableDeploymentProtectionRule': schemaEntry(
		'repositories.disableDeploymentProtectionRule',
	),
	'repositories.disableImmutableReleases': schemaEntry(
		'repositories.disableImmutableReleases',
	),
	'repositories.disablePrivateVulnerabilityReporting': schemaEntry(
		'repositories.disablePrivateVulnerabilityReporting',
	),
	'repositories.disableVulnerabilityAlerts': schemaEntry(
		'repositories.disableVulnerabilityAlerts',
	),
	'repositories.downloadTarballArchive': schemaEntry(
		'repositories.downloadTarballArchive',
	),
	'repositories.downloadZipballArchive': schemaEntry(
		'repositories.downloadZipballArchive',
	),
	'repositories.enableAutomatedSecurityFixes': schemaEntry(
		'repositories.enableAutomatedSecurityFixes',
	),
	'repositories.enableImmutableReleases': schemaEntry(
		'repositories.enableImmutableReleases',
	),
	'repositories.enablePrivateVulnerabilityReporting': schemaEntry(
		'repositories.enablePrivateVulnerabilityReporting',
	),
	'repositories.enableVulnerabilityAlerts': schemaEntry(
		'repositories.enableVulnerabilityAlerts',
	),
	'repositories.generateReleaseNotes': schemaEntry(
		'repositories.generateReleaseNotes',
	),
	'repositories.getAccessRestrictions': schemaEntry(
		'repositories.getAccessRestrictions',
	),
	'repositories.getAdminBranchProtection': schemaEntry(
		'repositories.getAdminBranchProtection',
	),
	'repositories.getAllDeploymentProtectionRules': schemaEntry(
		'repositories.getAllDeploymentProtectionRules',
	),
	'repositories.getAllEnvironments': schemaEntry(
		'repositories.getAllEnvironments',
	),
	'repositories.getAllStatusCheckContexts': schemaEntry(
		'repositories.getAllStatusCheckContexts',
	),
	'repositories.getAllTopics': schemaEntry('repositories.getAllTopics'),
	'repositories.getAppsWithAccessToProtectedBranch': schemaEntry(
		'repositories.getAppsWithAccessToProtectedBranch',
	),
	'repositories.getAutolink': schemaEntry('repositories.getAutolink'),
	'repositories.getBranch': schemaEntry('repositories.getBranch'),
	'repositories.getBranchProtection': schemaEntry(
		'repositories.getBranchProtection',
	),
	'repositories.getBranchRules': schemaEntry('repositories.getBranchRules'),
	'repositories.getClones': schemaEntry('repositories.getClones'),
	'repositories.getCodeFrequencyStats': schemaEntry(
		'repositories.getCodeFrequencyStats',
	),
	'repositories.getCollaboratorPermissionLevel': schemaEntry(
		'repositories.getCollaboratorPermissionLevel',
	),
	'repositories.getCombinedStatusForRef': schemaEntry(
		'repositories.getCombinedStatusForRef',
	),
	'repositories.getCommit': schemaEntry('repositories.getCommit'),
	'repositories.getCommitActivityStats': schemaEntry(
		'repositories.getCommitActivityStats',
	),
	'repositories.getCommitComment': schemaEntry('repositories.getCommitComment'),
	'repositories.getCommitSignatureProtection': schemaEntry(
		'repositories.getCommitSignatureProtection',
	),
	'repositories.getCommunityProfileMetrics': schemaEntry(
		'repositories.getCommunityProfileMetrics',
	),
	'repositories.getContributorsStats': schemaEntry(
		'repositories.getContributorsStats',
	),
	'repositories.getCustomDeploymentProtectionRule': schemaEntry(
		'repositories.getCustomDeploymentProtectionRule',
	),
	'repositories.getDeployKey': schemaEntry('repositories.getDeployKey'),
	'repositories.getDeployment': schemaEntry('repositories.getDeployment'),
	'repositories.getDeploymentBranchPolicy': schemaEntry(
		'repositories.getDeploymentBranchPolicy',
	),
	'repositories.getDeploymentStatus': schemaEntry(
		'repositories.getDeploymentStatus',
	),
	'repositories.getEnvironment': schemaEntry('repositories.getEnvironment'),
	'repositories.getHashAlgorithm': schemaEntry('repositories.getHashAlgorithm'),
	'repositories.getLatestPagesBuild': schemaEntry(
		'repositories.getLatestPagesBuild',
	),
	'repositories.getLatestRelease': schemaEntry('repositories.getLatestRelease'),
	'repositories.getOrgRuleSuite': schemaEntry('repositories.getOrgRuleSuite'),
	'repositories.getOrgRuleSuites': schemaEntry('repositories.getOrgRuleSuites'),
	'repositories.getOrgRuleset': schemaEntry('repositories.getOrgRuleset'),
	'repositories.getOrgRulesets': schemaEntry('repositories.getOrgRulesets'),
	'repositories.getPages': schemaEntry('repositories.getPages'),
	'repositories.getPagesBuild': schemaEntry('repositories.getPagesBuild'),
	'repositories.getPagesDeployment': schemaEntry(
		'repositories.getPagesDeployment',
	),
	'repositories.getPagesHealthCheck': schemaEntry(
		'repositories.getPagesHealthCheck',
	),
	'repositories.getParticipationStats': schemaEntry(
		'repositories.getParticipationStats',
	),
	'repositories.getPullRequestReviewProtection': schemaEntry(
		'repositories.getPullRequestReviewProtection',
	),
	'repositories.getPunchCardStats': schemaEntry(
		'repositories.getPunchCardStats',
	),
	'repositories.getReadme': schemaEntry('repositories.getReadme'),
	'repositories.getReadmeInDirectory': schemaEntry(
		'repositories.getReadmeInDirectory',
	),
	'repositories.getReleaseAsset': schemaEntry('repositories.getReleaseAsset'),
	'repositories.getReleaseByTag': schemaEntry('repositories.getReleaseByTag'),
	'repositories.getRepoRuleSuite': schemaEntry('repositories.getRepoRuleSuite'),
	'repositories.getRepoRuleSuites': schemaEntry(
		'repositories.getRepoRuleSuites',
	),
	'repositories.getRepoRuleset': schemaEntry('repositories.getRepoRuleset'),
	'repositories.getRepoRulesetHistory': schemaEntry(
		'repositories.getRepoRulesetHistory',
	),
	'repositories.getRepoRulesetVersion': schemaEntry(
		'repositories.getRepoRulesetVersion',
	),
	'repositories.getRepoRulesets': schemaEntry('repositories.getRepoRulesets'),
	'repositories.getStatusChecksProtection': schemaEntry(
		'repositories.getStatusChecksProtection',
	),
	'repositories.getTeamsWithAccessToProtectedBranch': schemaEntry(
		'repositories.getTeamsWithAccessToProtectedBranch',
	),
	'repositories.getTopPaths': schemaEntry('repositories.getTopPaths'),
	'repositories.getTopReferrers': schemaEntry('repositories.getTopReferrers'),
	'repositories.getUsersWithAccessToProtectedBranch': schemaEntry(
		'repositories.getUsersWithAccessToProtectedBranch',
	),
	'repositories.getViews': schemaEntry('repositories.getViews'),
	'repositories.getWebhook': schemaEntry('repositories.getWebhook'),
	'repositories.getWebhookConfigForRepo': schemaEntry(
		'repositories.getWebhookConfigForRepo',
	),
	'repositories.getWebhookDelivery': schemaEntry(
		'repositories.getWebhookDelivery',
	),
	'repositories.listActivities': schemaEntry('repositories.listActivities'),
	'repositories.listAttestations': schemaEntry('repositories.listAttestations'),
	'repositories.listAutolinks': schemaEntry('repositories.listAutolinks'),
	'repositories.listBranchesForHeadCommit': schemaEntry(
		'repositories.listBranchesForHeadCommit',
	),
	'repositories.listCollaborators': schemaEntry(
		'repositories.listCollaborators',
	),
	'repositories.listCommentsForCommit': schemaEntry(
		'repositories.listCommentsForCommit',
	),
	'repositories.listCommitCommentsForRepo': schemaEntry(
		'repositories.listCommitCommentsForRepo',
	),
	'repositories.listCommitStatusesForRef': schemaEntry(
		'repositories.listCommitStatusesForRef',
	),
	'repositories.listContributors': schemaEntry('repositories.listContributors'),
	'repositories.listCustomDeploymentRuleIntegrations': schemaEntry(
		'repositories.listCustomDeploymentRuleIntegrations',
	),
	'repositories.listDeployKeys': schemaEntry('repositories.listDeployKeys'),
	'repositories.listDeploymentBranchPolicies': schemaEntry(
		'repositories.listDeploymentBranchPolicies',
	),
	'repositories.listDeploymentStatuses': schemaEntry(
		'repositories.listDeploymentStatuses',
	),
	'repositories.listDeployments': schemaEntry('repositories.listDeployments'),
	'repositories.listForOrg': schemaEntry('repositories.listForOrg'),
	'repositories.listInvitations': schemaEntry('repositories.listInvitations'),
	'repositories.listInvitationsForAuthenticatedUser': schemaEntry(
		'repositories.listInvitationsForAuthenticatedUser',
	),
	'repositories.listIssueTypes': schemaEntry('repositories.listIssueTypes'),
	'repositories.listLanguages': schemaEntry('repositories.listLanguages'),
	'repositories.listPagesBuilds': schemaEntry('repositories.listPagesBuilds'),
	'repositories.listPlanningStatuses': schemaEntry(
		'repositories.listPlanningStatuses',
	),
	'repositories.listPublic': schemaEntry('repositories.listPublic'),
	'repositories.listPullRequestsAssociatedWithCommit': schemaEntry(
		'repositories.listPullRequestsAssociatedWithCommit',
	),
	'repositories.listReleaseAssets': schemaEntry(
		'repositories.listReleaseAssets',
	),
	'repositories.listTags': schemaEntry('repositories.listTags'),
	'repositories.listTeams': schemaEntry('repositories.listTeams'),
	'repositories.listWebhookDeliveries': schemaEntry(
		'repositories.listWebhookDeliveries',
	),
	'repositories.listWebhooks': schemaEntry('repositories.listWebhooks'),
	'repositories.merge': schemaEntry('repositories.merge'),
	'repositories.mergeUpstream': schemaEntry('repositories.mergeUpstream'),
	'repositories.pingWebhook': schemaEntry('repositories.pingWebhook'),
	'repositories.redeliverWebhookDelivery': schemaEntry(
		'repositories.redeliverWebhookDelivery',
	),
	'repositories.removeAppAccessRestrictions': schemaEntry(
		'repositories.removeAppAccessRestrictions',
	),
	'repositories.removeCollaborator': schemaEntry(
		'repositories.removeCollaborator',
	),
	'repositories.removeStatusCheckContexts': schemaEntry(
		'repositories.removeStatusCheckContexts',
	),
	'repositories.removeStatusCheckProtection': schemaEntry(
		'repositories.removeStatusCheckProtection',
	),
	'repositories.removeTeamAccessRestrictions': schemaEntry(
		'repositories.removeTeamAccessRestrictions',
	),
	'repositories.removeUserAccessRestrictions': schemaEntry(
		'repositories.removeUserAccessRestrictions',
	),
	'repositories.renameBranch': schemaEntry('repositories.renameBranch'),
	'repositories.replaceAllTopics': schemaEntry('repositories.replaceAllTopics'),
	'repositories.requestPagesBuild': schemaEntry(
		'repositories.requestPagesBuild',
	),
	'repositories.setAdminBranchProtection': schemaEntry(
		'repositories.setAdminBranchProtection',
	),
	'repositories.setAppAccessRestrictions': schemaEntry(
		'repositories.setAppAccessRestrictions',
	),
	'repositories.setStatusCheckContexts': schemaEntry(
		'repositories.setStatusCheckContexts',
	),
	'repositories.setTeamAccessRestrictions': schemaEntry(
		'repositories.setTeamAccessRestrictions',
	),
	'repositories.setUserAccessRestrictions': schemaEntry(
		'repositories.setUserAccessRestrictions',
	),
	'repositories.testPushWebhook': schemaEntry('repositories.testPushWebhook'),
	'repositories.transfer': schemaEntry('repositories.transfer'),
	'repositories.update': schemaEntry('repositories.update'),
	'repositories.updateBranchProtection': schemaEntry(
		'repositories.updateBranchProtection',
	),
	'repositories.updateCommitComment': schemaEntry(
		'repositories.updateCommitComment',
	),
	'repositories.updateDeploymentBranchPolicy': schemaEntry(
		'repositories.updateDeploymentBranchPolicy',
	),
	'repositories.updateInformationAboutPagesSite': schemaEntry(
		'repositories.updateInformationAboutPagesSite',
	),
	'repositories.updateInvitation': schemaEntry('repositories.updateInvitation'),
	'repositories.updateOrgRuleset': schemaEntry('repositories.updateOrgRuleset'),
	'repositories.updatePullRequestReviewProtection': schemaEntry(
		'repositories.updatePullRequestReviewProtection',
	),
	'repositories.updateReleaseAsset': schemaEntry(
		'repositories.updateReleaseAsset',
	),
	'repositories.updateRepoRuleset': schemaEntry(
		'repositories.updateRepoRuleset',
	),
	'repositories.updateStatusCheckProtection': schemaEntry(
		'repositories.updateStatusCheckProtection',
	),
	'repositories.updateWebhook': schemaEntry('repositories.updateWebhook'),
	'repositories.updateWebhookConfigForRepo': schemaEntry(
		'repositories.updateWebhookConfigForRepo',
	),
	'repositories.uploadReleaseAsset': schemaEntry(
		'repositories.uploadReleaseAsset',
	),
	'search.code': schemaEntry('search.code'),
	'search.commits': schemaEntry('search.commits'),
	'search.labels': schemaEntry('search.labels'),
	'search.topics': schemaEntry('search.topics'),
	'secretScanning.bulkCreateOrgCustomPatterns': schemaEntry(
		'secretScanning.bulkCreateOrgCustomPatterns',
	),
	'secretScanning.bulkCreateRepoCustomPatterns': schemaEntry(
		'secretScanning.bulkCreateRepoCustomPatterns',
	),
	'secretScanning.bulkDeleteOrgCustomPatterns': schemaEntry(
		'secretScanning.bulkDeleteOrgCustomPatterns',
	),
	'secretScanning.bulkDeleteRepoCustomPatterns': schemaEntry(
		'secretScanning.bulkDeleteRepoCustomPatterns',
	),
	'secretScanning.createPushProtectionBypass': schemaEntry(
		'secretScanning.createPushProtectionBypass',
	),
	'secretScanning.getAlert': schemaEntry('secretScanning.getAlert'),
	'secretScanning.getScanHistory': schemaEntry('secretScanning.getScanHistory'),
	'secretScanning.listAlertsForOrg': schemaEntry(
		'secretScanning.listAlertsForOrg',
	),
	'secretScanning.listAlertsForRepo': schemaEntry(
		'secretScanning.listAlertsForRepo',
	),
	'secretScanning.listLocationsForAlert': schemaEntry(
		'secretScanning.listLocationsForAlert',
	),
	'secretScanning.listOrgCustomPatterns': schemaEntry(
		'secretScanning.listOrgCustomPatterns',
	),
	'secretScanning.listOrgPatternConfigs': schemaEntry(
		'secretScanning.listOrgPatternConfigs',
	),
	'secretScanning.listRepoCustomPatterns': schemaEntry(
		'secretScanning.listRepoCustomPatterns',
	),
	'secretScanning.updateAlert': schemaEntry('secretScanning.updateAlert'),
	'secretScanning.updateOrgCustomPattern': schemaEntry(
		'secretScanning.updateOrgCustomPattern',
	),
	'secretScanning.updateOrgPatternConfigs': schemaEntry(
		'secretScanning.updateOrgPatternConfigs',
	),
	'secretScanning.updateRepoCustomPattern': schemaEntry(
		'secretScanning.updateRepoCustomPattern',
	),
	'securityAdvisories.createFork': schemaEntry('securityAdvisories.createFork'),
	'securityAdvisories.createPrivateVulnerabilityReport': schemaEntry(
		'securityAdvisories.createPrivateVulnerabilityReport',
	),
	'securityAdvisories.createRepositoryAdvisory': schemaEntry(
		'securityAdvisories.createRepositoryAdvisory',
	),
	'securityAdvisories.createRepositoryAdvisoryComment': schemaEntry(
		'securityAdvisories.createRepositoryAdvisoryComment',
	),
	'securityAdvisories.createRepositoryAdvisoryCveRequest': schemaEntry(
		'securityAdvisories.createRepositoryAdvisoryCveRequest',
	),
	'securityAdvisories.getGlobalAdvisory': schemaEntry(
		'securityAdvisories.getGlobalAdvisory',
	),
	'securityAdvisories.getRepositoryAdvisory': schemaEntry(
		'securityAdvisories.getRepositoryAdvisory',
	),
	'securityAdvisories.getRepositoryAdvisoryComment': schemaEntry(
		'securityAdvisories.getRepositoryAdvisoryComment',
	),
	'securityAdvisories.listGlobalAdvisories': schemaEntry(
		'securityAdvisories.listGlobalAdvisories',
	),
	'securityAdvisories.listOrgRepositoryAdvisories': schemaEntry(
		'securityAdvisories.listOrgRepositoryAdvisories',
	),
	'securityAdvisories.listRepositoryAdvisories': schemaEntry(
		'securityAdvisories.listRepositoryAdvisories',
	),
	'securityAdvisories.listRepositoryAdvisoryComments': schemaEntry(
		'securityAdvisories.listRepositoryAdvisoryComments',
	),
	'securityAdvisories.updateRepositoryAdvisory': schemaEntry(
		'securityAdvisories.updateRepositoryAdvisory',
	),
	'securityAdvisories.updateRepositoryAdvisoryComment': schemaEntry(
		'securityAdvisories.updateRepositoryAdvisoryComment',
	),
	'teams.addOrUpdateMembershipForUserInOrg': schemaEntry(
		'teams.addOrUpdateMembershipForUserInOrg',
	),
	'teams.addOrUpdateRepoPermissionsInOrg': schemaEntry(
		'teams.addOrUpdateRepoPermissionsInOrg',
	),
	'teams.checkPermissionsForRepoInOrg': schemaEntry(
		'teams.checkPermissionsForRepoInOrg',
	),
	'teams.create': schemaEntry('teams.create'),
	'teams.deleteInOrg': schemaEntry('teams.deleteInOrg'),
	'teams.getByName': schemaEntry('teams.getByName'),
	'teams.getMembershipForUserInOrg': schemaEntry(
		'teams.getMembershipForUserInOrg',
	),
	'teams.list': schemaEntry('teams.list'),
	'teams.listChildInOrg': schemaEntry('teams.listChildInOrg'),
	'teams.listForAuthenticatedUser': schemaEntry(
		'teams.listForAuthenticatedUser',
	),
	'teams.listMembersInOrg': schemaEntry('teams.listMembersInOrg'),
	'teams.listPendingInvitationsInOrg': schemaEntry(
		'teams.listPendingInvitationsInOrg',
	),
	'teams.listReposInOrg': schemaEntry('teams.listReposInOrg'),
	'teams.removeMembershipForUserInOrg': schemaEntry(
		'teams.removeMembershipForUserInOrg',
	),
	'teams.removeRepoInOrg': schemaEntry('teams.removeRepoInOrg'),
	'teams.updateInOrg': schemaEntry('teams.updateInOrg'),
	'users.addEmailForAuthenticatedUser': schemaEntry(
		'users.addEmailForAuthenticatedUser',
	),
	'users.addSocialAccountForAuthenticatedUser': schemaEntry(
		'users.addSocialAccountForAuthenticatedUser',
	),
	'users.block': schemaEntry('users.block'),
	'users.checkBlocked': schemaEntry('users.checkBlocked'),
	'users.checkFollowingForUser': schemaEntry('users.checkFollowingForUser'),
	'users.checkPersonIsFollowedByAuthenticated': schemaEntry(
		'users.checkPersonIsFollowedByAuthenticated',
	),
	'users.createGpgKeyForAuthenticatedUser': schemaEntry(
		'users.createGpgKeyForAuthenticatedUser',
	),
	'users.createIssueFieldForAuthenticatedUser': schemaEntry(
		'users.createIssueFieldForAuthenticatedUser',
	),
	'users.createIssueTypeForAuthenticatedUser': schemaEntry(
		'users.createIssueTypeForAuthenticatedUser',
	),
	'users.createPublicSshKeyForAuthenticatedUser': schemaEntry(
		'users.createPublicSshKeyForAuthenticatedUser',
	),
	'users.createSshSigningKeyForAuthenticatedUser': schemaEntry(
		'users.createSshSigningKeyForAuthenticatedUser',
	),
	'users.deleteAttestationsBulk': schemaEntry('users.deleteAttestationsBulk'),
	'users.deleteAttestationsById': schemaEntry('users.deleteAttestationsById'),
	'users.deleteAttestationsBySubjectDigest': schemaEntry(
		'users.deleteAttestationsBySubjectDigest',
	),
	'users.deleteEmailForAuthenticatedUser': schemaEntry(
		'users.deleteEmailForAuthenticatedUser',
	),
	'users.deleteGpgKeyForAuthenticatedUser': schemaEntry(
		'users.deleteGpgKeyForAuthenticatedUser',
	),
	'users.deleteIssueFieldForAuthenticatedUser': schemaEntry(
		'users.deleteIssueFieldForAuthenticatedUser',
	),
	'users.deleteIssueTypeForAuthenticatedUser': schemaEntry(
		'users.deleteIssueTypeForAuthenticatedUser',
	),
	'users.deletePublicSshKeyForAuthenticatedUser': schemaEntry(
		'users.deletePublicSshKeyForAuthenticatedUser',
	),
	'users.deleteSocialAccountForAuthenticatedUser': schemaEntry(
		'users.deleteSocialAccountForAuthenticatedUser',
	),
	'users.deleteSshSigningKeyForAuthenticatedUser': schemaEntry(
		'users.deleteSshSigningKeyForAuthenticatedUser',
	),
	'users.follow': schemaEntry('users.follow'),
	'users.getGpgKeyForAuthenticatedUser': schemaEntry(
		'users.getGpgKeyForAuthenticatedUser',
	),
	'users.getPublicSshKeyForAuthenticatedUser': schemaEntry(
		'users.getPublicSshKeyForAuthenticatedUser',
	),
	'users.getSshSigningKeyForAuthenticatedUser': schemaEntry(
		'users.getSshSigningKeyForAuthenticatedUser',
	),
	'users.listAttestations': schemaEntry('users.listAttestations'),
	'users.listAttestationsBulk': schemaEntry('users.listAttestationsBulk'),
	'users.listBlockedByAuthenticatedUser': schemaEntry(
		'users.listBlockedByAuthenticatedUser',
	),
	'users.listEmailsForAuthenticatedUser': schemaEntry(
		'users.listEmailsForAuthenticatedUser',
	),
	'users.listFollowedByAuthenticatedUser': schemaEntry(
		'users.listFollowedByAuthenticatedUser',
	),
	'users.listFollowersForAuthenticatedUser': schemaEntry(
		'users.listFollowersForAuthenticatedUser',
	),
	'users.listFollowersForUser': schemaEntry('users.listFollowersForUser'),
	'users.listFollowingForUser': schemaEntry('users.listFollowingForUser'),
	'users.listGpgKeysForAuthenticatedUser': schemaEntry(
		'users.listGpgKeysForAuthenticatedUser',
	),
	'users.listGpgKeysForUser': schemaEntry('users.listGpgKeysForUser'),
	'users.listIssueFieldsForAuthenticatedUser': schemaEntry(
		'users.listIssueFieldsForAuthenticatedUser',
	),
	'users.listIssueTypesForAuthenticatedUser': schemaEntry(
		'users.listIssueTypesForAuthenticatedUser',
	),
	'users.listPublicEmailsForAuthenticatedUser': schemaEntry(
		'users.listPublicEmailsForAuthenticatedUser',
	),
	'users.listPublicKeysForUser': schemaEntry('users.listPublicKeysForUser'),
	'users.listPublicSshKeysForAuthenticatedUser': schemaEntry(
		'users.listPublicSshKeysForAuthenticatedUser',
	),
	'users.listSocialAccountsForAuthenticatedUser': schemaEntry(
		'users.listSocialAccountsForAuthenticatedUser',
	),
	'users.listSocialAccountsForUser': schemaEntry(
		'users.listSocialAccountsForUser',
	),
	'users.listSshSigningKeysForAuthenticatedUser': schemaEntry(
		'users.listSshSigningKeysForAuthenticatedUser',
	),
	'users.listSshSigningKeysForUser': schemaEntry(
		'users.listSshSigningKeysForUser',
	),
	'users.setPrimaryEmailVisibilityForAuthenticatedUser': schemaEntry(
		'users.setPrimaryEmailVisibilityForAuthenticatedUser',
	),
	'users.unblock': schemaEntry('users.unblock'),
	'users.unfollow': schemaEntry('users.unfollow'),
	'users.updateIssueFieldForAuthenticatedUser': schemaEntry(
		'users.updateIssueFieldForAuthenticatedUser',
	),
	'users.updateIssueTypeForAuthenticatedUser': schemaEntry(
		'users.updateIssueTypeForAuthenticatedUser',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof githubGeneratedEndpointsNested
>;
export const githubGeneratedEndpointMeta = {
	'actions.addCustomLabelsToSelfHostedRunnerForOrg': {
		description:
			'Add custom labels to a self-hosted runner for an organization. Adds custom labels to a self-hosted runner configured in an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.addCustomLabelsToSelfHostedRunnerForRepo': {
		description:
			'Add custom labels to a self-hosted runner for a repository. Adds custom labels to a self-hosted runner configured in a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.addRepoAccessToSelfHostedRunnerGroupInOrg': {
		description:
			'Add repository access to a self-hosted runner group in an organization. Adds a repository to the list of repositories that can access a self-hosted runner group. The runner group must have `visibility` set to `selected`. For more information, see "[Create a self-hosted runner group for an organization](#create-a-self-hosted-runner-group-for-an-organization)." GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.addSelectedRepoToOrgSecret': {
		description:
			'Add selected repository to an organization secret. Adds a repository to an organization secret when the `visibility` for repository access is set to `selected`. For more information about setting the visibility, see [Create or update an organization secret](https://docs.github.com/rest/actions/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_secrets (write).',
		riskLevel: 'write',
	},
	'actions.addSelectedRepoToOrgVariable': {
		description:
			'Add selected repository to an organization variable. Adds a repository to an organization variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.addSelfHostedRunnerToGroupForOrg': {
		description:
			'Add a self-hosted runner to a group for an organization. Adds a self-hosted runner to a runner group configured in an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.approveWorkflowRun': {
		description:
			'Approve a workflow run for a fork pull request. Approves a workflow run for a pull request from a public fork of a first time contributor. For more information, see ["Approving workflow runs from public forks](https://docs.github.com/actions/managing-workflow-runs/approving-workflow-runs-from-public-forks)." GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.cancelWorkflowRun': {
		description:
			'Cancel a workflow run. Cancels a workflow run using its `id`. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.createEnvironmentVariable': {
		description:
			'Create an environment variable. Create an environment variable that you can reference in a GitHub Actions workflow. GitHub App permission: environments (write).',
		riskLevel: 'write',
	},
	'actions.createHostedRunnerForOrg': {
		description:
			'Create a GitHub-hosted runner for an organization. Creates a GitHub-hosted runner for an organization. OAuth tokens and personal access tokens (classic) need the `manage_runners:org` scope to use this endpoint. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.createOrUpdateEnvironmentSecret': {
		description:
			'Create or update an environment secret. Creates or updates an environment secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: environments (write).',
		riskLevel: 'write',
	},
	'actions.createOrUpdateOrgSecret': {
		description:
			'Create or update an organization secret. Creates or updates an organization secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: organization_secrets (write).',
		riskLevel: 'write',
	},
	'actions.createOrUpdateRepoSecret': {
		description:
			'Create or update a repository secret. Creates or updates a repository secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: secrets (write).',
		riskLevel: 'write',
	},
	'actions.createOrgActionsPolicy': {
		description:
			'Create an organization Actions policy. Create an Actions policy for an organization. Omitting `workflow_path` targets all workflows without storing an explicit condition. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.createOrgVariable': {
		description:
			'Create an organization variable. Creates an organization variable that you can reference in a GitHub Actions workflow. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.createRegistrationTokenForOrg': {
		description:
			'Create a registration token for an organization. Returns a token that you can pass to the `config` script. The token expires after one hour. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.createRegistrationTokenForRepo': {
		description:
			'Create a registration token for a repository. Returns a token that you can pass to the `config` script. The token expires after one hour. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.createRemoveTokenForOrg': {
		description:
			'Create a remove token for an organization. Returns a token that you can pass to the `config` script to remove a self-hosted runner from an organization. The token expires after one hour. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.createRemoveTokenForRepo': {
		description:
			'Create a remove token for a repository. Returns a token that you can pass to the `config` script to remove a self-hosted runner from an repository. The token expires after one hour. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.createRepoActionsPolicy': {
		description:
			'Create a repository Actions policy. Create an Actions policy for a repository. Omitting `workflow_path` targets all workflows without storing an explicit condition. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.createRepoVariable': {
		description:
			'Create a repository variable. Creates a repository variable that you can reference in a GitHub Actions workflow. GitHub App permission: actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.createSelfHostedRunnerGroupForOrg': {
		description:
			'Create a self-hosted runner group for an organization. Creates a new self-hosted runner group for an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.createWorkflowDispatch': {
		description:
			'Create a workflow dispatch event. You can use this endpoint to manually trigger a GitHub Actions workflow run. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteActionsCacheById': {
		description:
			'Delete a GitHub Actions cache for a repository (using a cache ID). Deletes a GitHub Actions cache for a repository, using a cache ID. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteActionsCacheByKey': {
		description:
			'Delete GitHub Actions caches for a repository (using a cache key). Deletes one or more GitHub Actions caches for a repository, using a complete cache key. By default, all caches that match the provided key are deleted, but you can optionally provide a Git ref to restrict deletions to caches that match both the provided key and the Git ref. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteArtifact': {
		description:
			'Delete an artifact. Deletes an artifact for a workflow run. OAuth tokens and personal access tokens (classic) need the `repo` scope to use this endpoint. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteCustomImageFromOrg': {
		description:
			'Delete a custom image from the organization. GitHub App permission: organization_runner_custom_images (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteCustomImageVersionFromOrg': {
		description:
			'Delete an image version of custom image from the organization. GitHub App permission: organization_runner_custom_images (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteEnvironmentSecret': {
		description:
			'Delete an environment secret. Deletes a secret in an environment using the secret name. GitHub App permission: environments (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteEnvironmentVariable': {
		description:
			'Delete an environment variable. Deletes an environment variable using the variable name. GitHub App permission: environments (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteHostedRunnerForOrg': {
		description:
			'Delete a GitHub-hosted runner for an organization. Deletes a GitHub-hosted runner for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteOrgActionsPolicy': {
		description:
			'Delete an organization Actions policy. Delete an Actions policy for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteOrgSecret': {
		description:
			'Delete an organization secret. Deletes a secret in an organization using the secret name. GitHub App permission: organization_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteOrgVariable': {
		description:
			'Delete an organization variable. Deletes an organization variable using the variable name. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteRepoActionsPolicy': {
		description:
			'Delete a repository Actions policy. Delete an Actions policy for a repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteRepoSecret': {
		description:
			'Delete a repository secret. Deletes a secret in a repository using the secret name. GitHub App permission: secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteRepoVariable': {
		description:
			'Delete a repository variable. Deletes a repository variable using the variable name. GitHub App permission: actions_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteSelfHostedRunnerFromOrg': {
		description:
			'Delete a self-hosted runner from an organization. Forces the removal of a self-hosted runner from an organization. You can use this endpoint to completely remove the runner when the machine you were using no longer exists. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteSelfHostedRunnerFromRepo': {
		description:
			'Delete a self-hosted runner from a repository. Forces the removal of a self-hosted runner from a repository. You can use this endpoint to completely remove the runner when the machine you were using no longer exists. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteSelfHostedRunnerGroupFromOrg': {
		description:
			'Delete a self-hosted runner group from an organization. Deletes a self-hosted runner group for an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteWorkflowRun': {
		description:
			'Delete a workflow run. Deletes a specific workflow run. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.deleteWorkflowRunLogs': {
		description:
			'Delete workflow run logs. Deletes all logs for a workflow run. GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.disableSelectedRepositoryGithubActionsOrganization': {
		description:
			'Disable a selected repository for GitHub Actions in an organization. Removes a repository from the list of selected repositories that are enabled for GitHub Actions in an organization. To use this endpoint, the organization permission policy for `enabled_repositories` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an... GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.disableSelectedRepositorySelfHostedRunnersOrganization': {
		description:
			'Remove a repository from the list of repositories allowed to use self-hosted runners in an organization. Removes a repository from the list of repositories that are allowed to use self-hosted runners in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.disableWorkflow': {
		description:
			'Disable a workflow. Disables a workflow and sets the `state` of the workflow to `disabled_manually`. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.downloadArtifact': {
		description:
			'Download an artifact. Gets a redirect URL to download an archive for a repository. This URL expires after 1 minute. Look for `Location:` in the response header to find the URL for the download. The `:archive_format` must be `zip`. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.downloadJobLogsForWorkflowRun': {
		description:
			'Download job logs for a workflow run. Gets a redirect URL to download a plain text file of logs for a workflow job. This link expires after 1 minute. Look for `Location:` in the response header to find the URL for the download. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.downloadStepLogsForWorkflowRunJob': {
		description:
			'Download step logs for a workflow run job. Gets a redirect URL to download a plain text file of logs for a specific step of a workflow job. This link expires after 1 minute. Look for `Location:` in the response header to find the URL for the download. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.downloadWorkflowRunAttemptLogs': {
		description:
			'Download workflow run attempt logs. Gets a redirect URL to download an archive of log files for a specific workflow run attempt. This link expires after 1 minute. Look for `Location:` in the response header to find the URL for the download. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.downloadWorkflowRunLogs': {
		description:
			'Download workflow run logs. Gets a redirect URL to download an archive of log files for a workflow run. This link expires after 1 minute. Look for `Location:` in the response header to find the URL for the download. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.enableSelectedRepositoryGithubActionsOrganization': {
		description:
			'Enable a selected repository for GitHub Actions in an organization. Adds a repository to the list of selected repositories that are enabled for GitHub Actions in an organization. To use this endpoint, the organization permission policy for `enabled_repositories` must be must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an... GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.enableSelectedRepositorySelfHostedRunnersOrganization': {
		description:
			'Add a repository to the list of repositories allowed to use self-hosted runners in an organization. Adds a repository to the list of repositories that are allowed to use self-hosted runners in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.enableWorkflow': {
		description:
			'Enable a workflow. Enables a workflow and sets the `state` of the workflow to `active`. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.forceCancelWorkflowRun': {
		description:
			'Force cancel a workflow run. Cancels a workflow run and bypasses conditions that would otherwise cause a workflow execution to continue, such as an `always()` condition on a job. You should only use this endpoint to cancel a workflow run when the workflow run is not responding to [`POST /repos/{owner}/{repo}/actions/runs/{run_id}/cancel`](https://docs.github.com/rest/actions/workflow-runs#cancel-a-workflow-run). GitHub App permission: actions (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.generateRunnerJitconfigForOrg': {
		description:
			'Create configuration for a just-in-time runner for an organization. Generates a configuration that can be passed to the runner application at startup. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.generateRunnerJitconfigForRepo': {
		description:
			'Create configuration for a just-in-time runner for a repository. Generates a configuration that can be passed to the runner application at startup. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.getActionsCacheList': {
		description:
			'List GitHub Actions caches for a repository. Lists the GitHub Actions caches for a repository. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheRetentionLimitForEnterprise': {
		description:
			'Get GitHub Actions cache retention limit for an enterprise. Gets GitHub Actions cache retention limit for an enterprise. All organizations and repositories under this enterprise may not set a higher cache retention limit. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'actions.getActionsCacheRetentionLimitForOrganization': {
		description:
			'Get GitHub Actions cache retention limit for an organization. Gets GitHub Actions cache retention limit for an organization. All repositories under this organization may not set a higher cache retention limit. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheRetentionLimitForRepository': {
		description:
			'Get GitHub Actions cache retention limit for a repository. Gets GitHub Actions cache retention limit for a repository. This determines how long caches will be retained for, if not manually removed or evicted due to size constraints. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheStorageLimitForEnterprise': {
		description:
			'Get GitHub Actions cache storage limit for an enterprise. Gets GitHub Actions cache storage limit for an enterprise. All organizations and repositories under this enterprise may not set a higher cache storage limit. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'actions.getActionsCacheStorageLimitForOrganization': {
		description:
			'Get GitHub Actions cache storage limit for an organization. Gets GitHub Actions cache storage limit for an organization. All repositories under this organization may not set a higher cache storage limit. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheStorageLimitForRepository': {
		description:
			'Get GitHub Actions cache storage limit for a repository. Gets GitHub Actions cache storage limit for a repository. This determines the maximum size of caches that can be stored before eviction occurs. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheUsage': {
		description:
			'Get GitHub Actions cache usage for a repository. Gets GitHub Actions cache usage for a repository. The data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheUsageByRepoForOrg': {
		description:
			'List repositories with GitHub Actions cache usage for an organization. Lists repositories and their GitHub Actions cache usage for an organization. The data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getActionsCacheUsageForOrg': {
		description:
			'Get GitHub Actions cache usage for an organization. Gets the total GitHub Actions cache usage for an organization. The data fetched using this API is refreshed approximately every 5 minutes, so values returned from this endpoint may take at least 5 minutes to get updated. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getAllowedActionsOrganization': {
		description:
			'Get allowed actions and reusable workflows for an organization. Gets the selected actions and reusable workflows that are allowed in an organization. To use this endpoint, the organization permission policy for `allowed_actions` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an organization](#set-github-actions-permissions-for-an-organization)." GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getAllowedActionsRepository': {
		description:
			'Get allowed actions and reusable workflows for a repository. Gets the settings for selected actions and reusable workflows that are allowed in a repository. To use this endpoint, the repository policy for `allowed_actions` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for a repository](#set-github-actions-permissions-for-a-repository)." GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getArtifact': {
		description:
			'Get an artifact. Gets a specific artifact for a workflow run. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getArtifactAndLogRetentionSettingsOrganization': {
		description:
			'Get artifact and log retention settings for an organization. Gets retention settings for checks, workflow runs, commit statuses, artifacts, and logs for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getArtifactAndLogRetentionSettingsRepository': {
		description:
			'Get artifact and log retention settings for a repository. Gets retention settings for checks, workflow runs, commit statuses, artifacts, and logs for a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getConcurrencyGroupForRepository': {
		description:
			"Get a concurrency group for a repository. Gets a specific concurrency group for a repository, including all instances in the group's queue. Returns 404 if the group is inactive or does not exist. GitHub App permission: actions (read).",
		riskLevel: 'read',
	},
	'actions.getCustomImageForOrg': {
		description:
			'Get a custom image definition for GitHub Actions Hosted Runners. GitHub App permission: organization_runner_custom_images (read).',
		riskLevel: 'read',
	},
	'actions.getCustomImageVersionForOrg': {
		description:
			'Get an image version of a custom image for GitHub Actions Hosted Runners. GitHub App permission: organization_runner_custom_images (read).',
		riskLevel: 'read',
	},
	'actions.getCustomOidcSubClaimForRepo': {
		description:
			'Get the customization template for an OIDC subject claim for a repository. Gets the customization template for an OpenID Connect (OIDC) subject claim. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getEnvironmentPublicKey': {
		description:
			'Get an environment public key. Get the public key for an environment, which you need to encrypt environment secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: environments (read).',
		riskLevel: 'read',
	},
	'actions.getEnvironmentSecret': {
		description:
			'Get an environment secret. Gets a single environment secret without revealing its encrypted value. GitHub App permission: environments (read).',
		riskLevel: 'read',
	},
	'actions.getEnvironmentVariable': {
		description:
			'Get an environment variable. Gets a specific variable in an environment. GitHub App permission: environments (read).',
		riskLevel: 'read',
	},
	'actions.getForkPrContributorApprovalPermissionsOrganization': {
		description:
			'Get fork PR contributor approval permissions for an organization. Gets the fork PR contributor approval policy for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getForkPrContributorApprovalPermissionsRepository': {
		description:
			'Get fork PR contributor approval permissions for a repository. Gets the fork PR contributor approval policy for a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getGithubActionsDefaultWorkflowPermissionsOrganization': {
		description:
			'Get default workflow permissions for an organization. Gets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in an organization, as well as whether GitHub Actions can submit approving pull request reviews. For more information, see "[Setting the permissions of the GITHUB_TOKEN for your... GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getGithubActionsDefaultWorkflowPermissionsRepository': {
		description:
			'Get default workflow permissions for a repository. Gets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in a repository, as well as if GitHub Actions can submit approving pull request reviews. For more information, see "[Setting the permissions of the GITHUB_TOKEN for your... GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getGithubActionsPermissionsOrganization': {
		description:
			'Get GitHub Actions permissions for an organization. Gets the GitHub Actions permissions policy for repositories and allowed actions and reusable workflows in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getGithubActionsPermissionsRepository': {
		description:
			'Get GitHub Actions permissions for a repository. Gets the GitHub Actions permissions policy for a repository, including whether GitHub Actions is enabled and the actions and reusable workflows allowed to run in the repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnerForOrg': {
		description:
			'Get a GitHub-hosted runner for an organization. Gets a GitHub-hosted runner configured in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnersGithubOwnedImagesForOrg': {
		description:
			'Get GitHub-owned images for GitHub-hosted runners in an organization. Get the list of GitHub-owned images available for GitHub-hosted runners for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnersLimitsForOrg': {
		description:
			'Get limits on GitHub-hosted runners for an organization. Get the GitHub-hosted runners limits for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnersMachineSpecsForOrg': {
		description:
			'Get GitHub-hosted runners machine specs for an organization. Get the list of machine specs available for GitHub-hosted runners for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnersPartnerImagesForOrg': {
		description:
			'Get partner images for GitHub-hosted runners in an organization. Get the list of partner images available for GitHub-hosted runners for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getHostedRunnersPlatformsForOrg': {
		description:
			'Get platforms for GitHub-hosted runners in an organization. Get the list of platforms available for GitHub-hosted runners for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getJobForWorkflowRun': {
		description:
			'Get a job for a workflow run. Gets a specific job in a workflow run. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getOrgActionsPolicies': {
		description:
			'List organization Actions policies. List all Actions policies for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'actions.getOrgActionsPolicy': {
		description:
			'Get an organization Actions policy. Get a specific Actions policy for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'actions.getOrgPublicKey': {
		description:
			'Get an organization public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: organization_secrets (read).',
		riskLevel: 'read',
	},
	'actions.getOrgSecret': {
		description:
			'Get an organization secret. Gets a single organization secret without revealing its encrypted value. GitHub App permission: organization_secrets (read).',
		riskLevel: 'read',
	},
	'actions.getOrgVariable': {
		description:
			'Get an organization variable. Gets a specific variable in an organization. GitHub App permission: organization_actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.getPendingDeploymentsForRun': {
		description:
			'Get pending deployments for a workflow run. Get all deployment environments for a workflow run that are waiting for protection rules to pass. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getPrivateRepoForkPrWorkflowsSettingsOrganization': {
		description:
			'Get private repo fork PR workflow settings for an organization. Gets the settings for whether workflows from fork pull requests can run on private repositories in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getPrivateRepoForkPrWorkflowsSettingsRepository': {
		description:
			'Get private repo fork PR workflow settings for a repository. Gets the settings for whether workflows from fork pull requests can run on a private repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getRepoActionsPolicies': {
		description:
			'List repository Actions policies. List all Actions policies for a repository. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'actions.getRepoActionsPolicy': {
		description:
			'Get a repository Actions policy. Get a specific Actions policy for a repository. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'actions.getRepoPublicKey': {
		description:
			'Get a repository public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: secrets (read).',
		riskLevel: 'read',
	},
	'actions.getRepoSecret': {
		description:
			'Get a repository secret. Gets a single repository secret without revealing its encrypted value. GitHub App permission: secrets (read).',
		riskLevel: 'read',
	},
	'actions.getRepoVariable': {
		description:
			'Get a repository variable. Gets a specific variable in a repository. GitHub App permission: actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.getReviewsForRun': {
		description:
			'Get the review history for a workflow run. Anyone with read access to the repository can use this endpoint. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getRunnerVersionDeprecationForOrg': {
		description:
			'Get runner version end-of-life schedule for an organization. Gets the end-of-life schedule for a specific runner version in an organization. Returns the runner version and the dates when registration and runtime support will end. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.getRunnerVersionDeprecationForRepo': {
		description:
			'Get runner version end-of-life schedule for a repository. Gets the end-of-life schedule for a specific runner version in a repository. Returns the runner version and the dates when registration and runtime support will end. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getSelfHostedRunnerForOrg': {
		description:
			'Get a self-hosted runner for an organization. Gets a specific self-hosted runner configured in an organization. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.getSelfHostedRunnerForRepo': {
		description:
			'Get a self-hosted runner for a repository. Gets a specific self-hosted runner configured in a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getSelfHostedRunnerGroupForOrg': {
		description:
			'Get a self-hosted runner group for an organization. Gets a specific self-hosted runner group for an organization. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.getSelfHostedRunnersPermissionsOrganization': {
		description:
			'Get self-hosted runners settings for an organization. Gets the settings for self-hosted runners for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.getWorkflowAccessToRepository': {
		description:
			'Get the level of access for workflows outside of the repository. Gets the level of access that workflows outside of the repository have to actions and reusable workflows in the repository. This endpoint only applies to private repositories. For more information, see "[Allowing access to components in a private... GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.getWorkflowRun': {
		description:
			'Get a workflow run. Gets a specific workflow run. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getWorkflowRunAttempt': {
		description:
			'Get a workflow run attempt. Gets a specific workflow run attempt. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getWorkflowRunUsage': {
		description:
			'Get workflow run usage. > [!WARNING] > This endpoint is in the process of closing down. Refer to "[Actions Get workflow usage and Get workflow run usage endpoints closing down](https://github.blog/changelog/2025-02-02-actions-get-workflow-usage-and-get-workflow-run-usage-endpoints-closing-down/)" for more information. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.getWorkflowUsage': {
		description:
			'Get workflow usage. > [!WARNING] > This endpoint is in the process of closing down. Refer to "[Actions Get workflow usage and Get workflow run usage endpoints closing down](https://github.blog/changelog/2025-02-02-actions-get-workflow-usage-and-get-workflow-run-usage-endpoints-closing-down/)" for more information. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listArtifactsForRepo': {
		description:
			'List artifacts for a repository. Lists all artifacts for a repository. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listConcurrencyGroupsForRepository': {
		description:
			'List concurrency groups for a repository. Lists the active concurrency groups for a repository. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listConcurrencyGroupsForWorkflowRun': {
		description:
			'List concurrency groups for a workflow run. Lists all concurrency groups associated with a workflow run or its jobs. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listCustomImageVersionsForOrg': {
		description:
			'List image versions of a custom image for an organization. GitHub App permission: organization_runner_custom_images (read).',
		riskLevel: 'read',
	},
	'actions.listCustomImagesForOrg': {
		description:
			'List custom images for an organization. GitHub App permission: organization_runner_custom_images (read).',
		riskLevel: 'read',
	},
	'actions.listEnvironmentSecrets': {
		description:
			'List environment secrets. Lists all secrets available in an environment without revealing their encrypted values. GitHub App permission: environments (read).',
		riskLevel: 'read',
	},
	'actions.listEnvironmentVariables': {
		description:
			'List environment variables. Lists all environment variables. GitHub App permission: environments (read).',
		riskLevel: 'read',
	},
	'actions.listGithubHostedRunnersInGroupForOrg': {
		description:
			'List GitHub-hosted runners in a group for an organization. Lists the GitHub-hosted runners in an organization group. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listHostedRunnersForOrg': {
		description:
			'List GitHub-hosted runners for an organization. Lists all GitHub-hosted runners configured in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.listJobsForWorkflowRun': {
		description:
			'List jobs for a workflow run. Lists jobs for a workflow run. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#parameters). GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listJobsForWorkflowRunAttempt': {
		description:
			'List jobs for a workflow run attempt. Lists jobs for a specific workflow run attempt. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#parameters). GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listLabelsForSelfHostedRunnerForOrg': {
		description:
			'List labels for a self-hosted runner for an organization. Lists all labels for a self-hosted runner configured in an organization. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listLabelsForSelfHostedRunnerForRepo': {
		description:
			'List labels for a self-hosted runner for a repository. Lists all labels for a self-hosted runner configured in a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.listOrgSecrets': {
		description:
			'List organization secrets. Lists all secrets available in an organization without revealing their encrypted values. GitHub App permission: organization_secrets (read).',
		riskLevel: 'read',
	},
	'actions.listOrgVariables': {
		description:
			'List organization variables. Lists all organization variables. GitHub App permission: organization_actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.listRepoAccessToSelfHostedRunnerGroupInOrg': {
		description:
			'List repository access to a self-hosted runner group in an organization. Lists the repositories with access to a self-hosted runner group configured in an organization. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listRepoOrganizationSecrets': {
		description:
			'List repository organization secrets. Lists all organization secrets shared with a repository without revealing their encrypted values. GitHub App permission: secrets (read).',
		riskLevel: 'read',
	},
	'actions.listRepoOrganizationVariables': {
		description:
			'List repository organization variables. Lists all organization variables shared with a repository. GitHub App permission: actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.listRepoSecrets': {
		description:
			'List repository secrets. Lists all secrets available in a repository without revealing their encrypted values. GitHub App permission: secrets (read).',
		riskLevel: 'read',
	},
	'actions.listRepoVariables': {
		description:
			'List repository variables. Lists all repository variables. GitHub App permission: actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.listRunnerApplicationsForOrg': {
		description:
			'List runner applications for an organization. Lists binaries for the runner application that you can download and run. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listRunnerApplicationsForRepo': {
		description:
			'List runner applications for a repository. Lists binaries for the runner application that you can download and run. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.listSelectedReposForOrgSecret': {
		description:
			'List selected repositories for an organization secret. Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. GitHub App permission: organization_secrets (read).',
		riskLevel: 'read',
	},
	'actions.listSelectedReposForOrgVariable': {
		description:
			'List selected repositories for an organization variable. Lists all repositories that can access an organization variable that is available to selected repositories. GitHub App permission: organization_actions_variables (read).',
		riskLevel: 'read',
	},
	'actions.listSelectedRepositoriesEnabledGithubActionsOrganization': {
		description:
			'List selected repositories enabled for GitHub Actions in an organization. Lists the selected repositories that are enabled for GitHub Actions in an organization. To use this endpoint, the organization permission policy for `enabled_repositories` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an organization](#set-github-actions-permissions-for-an-organization)." GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.listSelectedRepositoriesSelfHostedRunnersOrganization': {
		description:
			'List repositories allowed to use self-hosted runners in an organization. Lists repositories that are allowed to use self-hosted runners in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'actions.listSelfHostedRunnerGroupsForOrg': {
		description:
			'List self-hosted runner groups for an organization. Lists all self-hosted runner groups configured in an organization and inherited from an enterprise. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listSelfHostedRunnersForOrg': {
		description:
			'List self-hosted runners for an organization. Lists all self-hosted runners configured in an organization. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listSelfHostedRunnersForRepo': {
		description:
			'List self-hosted runners for a repository. Lists all self-hosted runners configured in a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'actions.listSelfHostedRunnersInGroupForOrg': {
		description:
			'List self-hosted runners in a group for an organization. Lists self-hosted runners that are in a specific organization group. GitHub App permission: organization_self_hosted_runners (read).',
		riskLevel: 'read',
	},
	'actions.listWorkflowRunArtifacts': {
		description:
			'List workflow run artifacts. Lists artifacts for a workflow run. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.listWorkflowRuns': {
		description:
			'List workflow runs for a workflow. List all workflow runs for a workflow. You can replace `workflow_id` with the workflow file name. For example, you could use `main.yaml`. You can use parameters to narrow the list of results. For more information about using parameters, see [Parameters](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#parameters). GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'actions.reRunJobForWorkflowRun': {
		description:
			'Re-run a job from a workflow run. Re-run a job and its dependent jobs in a workflow run. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.reRunWorkflow': {
		description:
			'Re-run a workflow. Re-runs your workflow run using its `id`. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.reRunWorkflowFailedJobs': {
		description:
			'Re-run failed jobs from a workflow run. Re-run all of the failed jobs and their dependent jobs in a workflow run using the `id` of the workflow run. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForOrg': {
		description:
			'Remove all custom labels from a self-hosted runner for an organization. Remove all custom labels from a self-hosted runner configured in an organization. Returns the remaining read-only labels from the runner. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeAllCustomLabelsFromSelfHostedRunnerForRepo': {
		description:
			'Remove all custom labels from a self-hosted runner for a repository. Remove all custom labels from a self-hosted runner configured in a repository. Returns the remaining read-only labels from the runner. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeCustomLabelFromSelfHostedRunnerForOrg': {
		description:
			'Remove a custom label from a self-hosted runner for an organization. Remove a custom label from a self-hosted runner configured in an organization. Returns the remaining labels from the runner. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeCustomLabelFromSelfHostedRunnerForRepo': {
		description:
			'Remove a custom label from a self-hosted runner for a repository. Remove a custom label from a self-hosted runner configured in a repository. Returns the remaining labels from the runner. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeRepoAccessToSelfHostedRunnerGroupInOrg': {
		description:
			'Remove repository access to a self-hosted runner group in an organization. Removes a repository from the list of selected repositories that can access a self-hosted runner group. The runner group must have `visibility` set to `selected`. For more information, see "[Create a self-hosted runner group for an organization](#create-a-self-hosted-runner-group-for-an-organization)." GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeSelectedRepoFromOrgSecret': {
		description:
			'Remove selected repository from an organization secret. Removes a repository from an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/actions/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeSelectedRepoFromOrgVariable': {
		description:
			'Remove selected repository from an organization variable. Removes a repository from an organization variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.removeSelfHostedRunnerFromGroupForOrg': {
		description:
			'Remove a self-hosted runner from a group for an organization. Removes a self-hosted runner from a group configured in an organization. The runner is then returned to the default group. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'actions.reviewCustomGatesForRun': {
		description:
			'Review custom deployment protection rules for a workflow run. Approve or reject custom deployment protection rules provided by a GitHub App for a workflow run. For more information, see "[Using environments for deployment](https://docs.github.com/actions/deployment/targeting-different-environments/using-environments-for-deployment)." GitHub App permission: deployments (write). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'actions.reviewPendingDeploymentsForRun': {
		description:
			'Review pending deployments for a workflow run. Approve or reject pending deployments that are waiting on approval by a required reviewer. GitHub App permission: deployments (write).',
		riskLevel: 'write',
	},
	'actions.setActionsCacheRetentionLimitForEnterprise': {
		description:
			'Set GitHub Actions cache retention limit for an enterprise. Sets GitHub Actions cache retention limit for an enterprise. All organizations and repositories under this enterprise may not set a higher cache retention limit. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'actions.setActionsCacheRetentionLimitForOrganization': {
		description:
			'Set GitHub Actions cache retention limit for an organization. Sets GitHub Actions cache retention limit for an organization. All repositories under this organization may not set a higher cache retention limit. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setActionsCacheRetentionLimitForRepository': {
		description:
			'Set GitHub Actions cache retention limit for a repository. Sets GitHub Actions cache retention limit for a repository. This determines how long caches will be retained for, if not manually removed or evicted due to size constraints. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setActionsCacheStorageLimitForEnterprise': {
		description:
			'Set GitHub Actions cache storage limit for an enterprise. Sets GitHub Actions cache storage limit for an enterprise. All organizations and repositories under this enterprise may not set a higher cache storage limit. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'actions.setActionsCacheStorageLimitForOrganization': {
		description:
			'Set GitHub Actions cache storage limit for an organization. Sets GitHub Actions cache storage limit for an organization. All organizations and repositories under this organization may not set a higher cache storage limit. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setActionsCacheStorageLimitForRepository': {
		description:
			'Set GitHub Actions cache storage limit for a repository. Sets GitHub Actions cache storage limit for a repository. This determines the maximum size of caches that can be stored before eviction occurs. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setAllowedActionsOrganization': {
		description:
			'Set allowed actions and reusable workflows for an organization. Sets the actions and reusable workflows that are allowed in an organization. To use this endpoint, the organization permission policy for `allowed_actions` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an organization](#set-github-actions-permissions-for-an-organization)." GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setAllowedActionsRepository': {
		description:
			'Set allowed actions and reusable workflows for a repository. Sets the actions and reusable workflows that are allowed in a repository. To use this endpoint, the repository permission policy for `allowed_actions` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for a repository](#set-github-actions-permissions-for-a-repository)." GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setArtifactAndLogRetentionSettingsOrganization': {
		description:
			'Set artifact and log retention settings for an organization. Sets retention settings for checks, workflow runs, commit statuses, artifacts, and logs for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setArtifactAndLogRetentionSettingsRepository': {
		description:
			'Set artifact and log retention settings for a repository. Sets retention settings for checks, workflow runs, commit statuses, artifacts, and logs for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setCustomLabelsForSelfHostedRunnerForOrg': {
		description:
			'Set custom labels for a self-hosted runner for an organization. Remove all previous custom labels and set the new custom labels for a specific self-hosted runner configured in an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.setCustomLabelsForSelfHostedRunnerForRepo': {
		description:
			'Set custom labels for a self-hosted runner for a repository. Remove all previous custom labels and set the new custom labels for a specific self-hosted runner configured in a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setCustomOidcSubClaimForRepo': {
		description:
			'Set the customization template for an OIDC subject claim for a repository. Sets the customization template and `opt-in` or `opt-out` flag for an OpenID Connect (OIDC) subject claim for a repository. GitHub App permission: actions (write).',
		riskLevel: 'write',
	},
	'actions.setForkPrContributorApprovalPermissionsOrganization': {
		description:
			'Set fork PR contributor approval permissions for an organization. Sets the fork PR contributor approval policy for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setForkPrContributorApprovalPermissionsRepository': {
		description:
			'Set fork PR contributor approval permissions for a repository. Sets the fork PR contributor approval policy for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setGithubActionsDefaultWorkflowPermissionsOrganization': {
		description:
			'Set default workflow permissions for an organization. Sets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in an organization, and sets if GitHub Actions can submit approving pull request reviews. For more information, see "[Setting the permissions of the GITHUB_TOKEN for your... GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setGithubActionsDefaultWorkflowPermissionsRepository': {
		description:
			'Set default workflow permissions for a repository. Sets the default workflow permissions granted to the `GITHUB_TOKEN` when running workflows in a repository, and sets if GitHub Actions can submit approving pull request reviews. For more information, see "[Setting the permissions of the GITHUB_TOKEN for your... GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setGithubActionsPermissionsOrganization': {
		description:
			'Set GitHub Actions permissions for an organization. Sets the GitHub Actions permissions policy for repositories and allowed actions and reusable workflows in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setGithubActionsPermissionsRepository': {
		description:
			'Set GitHub Actions permissions for a repository. Sets the GitHub Actions permissions policy for enabling GitHub Actions and allowed actions and reusable workflows in the repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setPrivateRepoForkPrWorkflowsSettingsOrganization': {
		description:
			'Set private repo fork PR workflow settings for an organization. Sets the settings for whether workflows from fork pull requests can run on private repositories in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setPrivateRepoForkPrWorkflowsSettingsRepository': {
		description:
			'Set private repo fork PR workflow settings for a repository. Sets the settings for whether workflows from fork pull requests can run on a private repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.setRepoAccessToSelfHostedRunnerGroupInOrg': {
		description:
			'Set repository access for a self-hosted runner group in an organization. Replaces the list of repositories that have access to a self-hosted runner group configured in an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.setSelectedReposForOrgSecret': {
		description:
			'Set selected repositories for an organization secret. Replaces all repositories for an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/actions/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_secrets (write).',
		riskLevel: 'write',
	},
	'actions.setSelectedReposForOrgVariable': {
		description:
			'Set selected repositories for an organization variable. Replaces all repositories for an organization variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.setSelectedRepositoriesEnabledGithubActionsOrganization': {
		description:
			'Set selected repositories enabled for GitHub Actions in an organization. Replaces the list of selected repositories that are enabled for GitHub Actions in an organization. To use this endpoint, the organization permission policy for `enabled_repositories` must be configured to `selected`. For more information, see "[Set GitHub Actions permissions for an... GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setSelectedRepositoriesSelfHostedRunnersOrganization': {
		description:
			'Set repositories allowed to use self-hosted runners in an organization. Sets repositories that are allowed to use self-hosted runners in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setSelfHostedRunnersInGroupForOrg': {
		description:
			'Set self-hosted runners in a group for an organization. Replaces the list of self-hosted runners that are part of an organization runner group. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'actions.setSelfHostedRunnersPermissionsOrganization': {
		description:
			'Set self-hosted runners settings for an organization. Sets the settings for self-hosted runners for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.setWorkflowAccessToRepository': {
		description:
			'Set the level of access for workflows outside of the repository. Sets the level of access that workflows outside of the repository have to actions and reusable workflows in the repository. This endpoint only applies to private repositories. For more information, see "[Allowing access to components in a private... GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'actions.updateEnvironmentVariable': {
		description:
			'Update an environment variable. Updates an environment variable that you can reference in a GitHub Actions workflow. GitHub App permission: environments (write).',
		riskLevel: 'write',
	},
	'actions.updateHostedRunnerForOrg': {
		description:
			'Update a GitHub-hosted runner for an organization. Updates a GitHub-hosted runner for an organization. OAuth app tokens and personal access tokens (classic) need the `manage_runners:org` scope to use this endpoint. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'actions.updateOrgActionsPolicy': {
		description:
			"Update an organization Actions policy. Update an Actions policy for an organization. Omitting `workflow_path` preserves the policy's existing workflow targeting. GitHub App permission: organization_administration (write).",
		riskLevel: 'write',
	},
	'actions.updateOrgVariable': {
		description:
			'Update an organization variable. Updates an organization variable that you can reference in a GitHub Actions workflow. GitHub App permission: organization_actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.updateRepoActionsPolicy': {
		description:
			"Update a repository Actions policy. Update an Actions policy for a repository. Omitting `workflow_path` preserves the policy's existing workflow targeting. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'actions.updateRepoVariable': {
		description:
			'Update a repository variable. Updates a repository variable that you can reference in a GitHub Actions workflow. GitHub App permission: actions_variables (write).',
		riskLevel: 'write',
	},
	'actions.updateSelfHostedRunnerGroupForOrg': {
		description:
			'Update a self-hosted runner group for an organization. Updates the `name` and `visibility` of a self-hosted runner group in an organization. GitHub App permission: organization_self_hosted_runners (write).',
		riskLevel: 'write',
	},
	'activity.deleteRepoSubscription': {
		description:
			"Delete a repository subscription. This endpoint should only be used to stop watching a repository. To control whether or not you wish to receive notifications from a repository, [set the repository's subscription manually](https://docs.github.com/rest/activity/watching#set-a-repository-subscription). Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'activity.deleteThreadSubscription': {
		description:
			'Delete a thread subscription. Mutes all future notifications for a conversation until you comment on the thread or get an **@mention**. If you are watching the repository of the thread, you will still receive notifications. To ignore future notifications for a repository you are watching, use the [Set a thread subscription](https://docs.github.com/rest/activity/notifications#set-a-thread-subscription) endpoint... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'activity.getFeeds': {
		description:
			'Get feeds. Lists the feeds available to the authenticated user. The response provides a URL for each feed. You can then get a specific feed by sending a request to one of the feed URLs.',
		riskLevel: 'read',
	},
	'activity.getRepoSubscription': {
		description:
			'Get a repository subscription. Gets information about whether the authenticated user is subscribed to the repository. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'activity.getStargazerCountForRepo': {
		description:
			'Get stargazer count. Gets the current number of users who have starred the repository. Users who previously starred the repository but later removed their star are not included. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'activity.getStargazerHistoryForRepo': {
		description:
			"Get repository star history. Returns repository stars grouped by calendar weeks, most recent first. Pages move backward toward the repository's creation week, and weeks within a page are ordered newest to oldest, so concatenating pages produces one continuous series. Weeks without stars contain zero counts. Week and day boundaries are not guaranteed to align with UTC. The `days` array contains the number of stars... GitHub App permission: metadata (read).",
		riskLevel: 'read',
	},
	'activity.getThread': {
		description:
			'Get a thread. Gets information about a notification thread. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'activity.getThreadSubscriptionForAuthenticatedUser': {
		description:
			'Get a thread subscription for the authenticated user. This checks to see if the current user is subscribed to a thread. You can also [get a repository subscription](https://docs.github.com/rest/activity/watching#get-a-repository-subscription). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'activity.listNotificationsForAuthenticatedUser': {
		description:
			'List notifications for the authenticated user. List all notifications for the current user, sorted by most recently updated. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'activity.listRepoNotificationsForAuthenticatedUser': {
		description:
			'List repository notifications for the authenticated user. Lists all notifications for the current user in the specified repository. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'activity.listReposStarredByUser': {
		description:
			'List repositories starred by a user. Lists repositories a user has starred. GitHub App permission: starring (read).',
		riskLevel: 'read',
	},
	'activity.listReposWatchedByUser': {
		description:
			'List repositories watched by a user. Lists repositories a user is watching. GitHub App permission: watching (read).',
		riskLevel: 'read',
	},
	'activity.listWatchedReposForAuthenticatedUser': {
		description:
			'List repositories watched by the authenticated user. Lists repositories the authenticated user is watching. GitHub App permission: watching (read).',
		riskLevel: 'read',
	},
	'activity.listWatchersForRepo': {
		description:
			'List watchers. Lists the people watching the specified repository. GitHub App permission: contents (write).',
		riskLevel: 'read',
	},
	'activity.markNotificationsAsRead': {
		description:
			'Mark notifications as read. Marks all notifications as "read" for the current user. If the number of notifications is too large to complete in one request, you will receive a `202 Accepted` status and GitHub will run an asynchronous process to mark notifications as "read." To check whether any "unread" notifications remain, you can use the [List notifications for the authenticated... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'activity.markRepoNotificationsAsRead': {
		description:
			'Mark repository notifications as read. Marks all notifications in a repository as "read" for the current user. If the number of notifications is too large to complete in one request, you will receive a `202 Accepted` status and GitHub will run an asynchronous process to mark notifications as "read." To check whether any "unread" notifications remain, you can use the [List repository notifications for the... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'activity.markThreadAsDone': {
		description:
			'Mark a thread as done. Marks a thread as "done." Marking a thread as "done" is equivalent to marking a notification in your notification inbox on GitHub as done: https://github.com/notifications. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'activity.markThreadAsRead': {
		description:
			'Mark a thread as read. Marks a thread as "read." Marking a thread as "read" is equivalent to clicking a notification in your notification inbox on GitHub: https://github.com/notifications. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'activity.setRepoSubscription': {
		description:
			"Set a repository subscription. If you would like to watch a repository, set `subscribed` to `true`. If you would like to ignore notifications made within a repository, set `ignored` to `true`. If you would like to stop watching a repository, [delete the repository's subscription](https://docs.github.com/rest/activity/watching#delete-a-repository-subscription) completely. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'write',
	},
	'activity.setThreadSubscription': {
		description:
			'Set a thread subscription. If you are watching a repository, you receive notifications for all threads by default. Use this endpoint to ignore future notifications for threads until you comment on the thread or get an **@mention**. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.attachAutomationTag': {
		description:
			'Attach an automation tag. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.createRepoAutomation': {
		description:
			'Create an automation for a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.createRepoAutomationTag': {
		description:
			'Create an automation tag in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.createRepoAutomationTask': {
		description:
			'Run an automation. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.deleteRepoAutomation': {
		description:
			'Delete an automation. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agentAutomations.deleteRepoAutomationTag': {
		description:
			'Delete an automation tag in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agentAutomations.detachAutomationTag': {
		description:
			'Detach an automation tag. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agentAutomations.editRepoAutomation': {
		description:
			'Update an automation. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentAutomations.getAutomationRevision': {
		description:
			'Get an automation revision. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.getRepoAutomation': {
		description:
			'Get an automation. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.getRepoAutomationTag': {
		description:
			'Get an automation tag in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listAutomationRevisions': {
		description:
			'List revisions for an automation. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listAutomations': {
		description:
			'List automations for user. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listAvailableRepoAutomationTools': {
		description:
			'List available automation tools for a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listAvailableRepoAutomationTriggers': {
		description:
			'List available automation triggers for a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listRepoAutomationTags': {
		description:
			'List automation tags in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listRepoAutomationTasks': {
		description:
			'List tasks for an automation in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.listRepoAutomations': {
		description:
			'List automations for a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentAutomations.updateRepoAutomationTag': {
		description:
			'Update an automation tag in a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentMerge.deleteAgentMergeEnrollment': {
		description:
			'Disable Agent Merge for a pull request. Disables Agent Merge for a pull request. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agentMerge.getAgentMergeEnrollment': {
		description:
			'Get Agent Merge configuration for a pull request. Gets the Agent Merge configuration for a pull request. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentMerge.putAgentMergeEnrollment': {
		description:
			'Update Agent Merge configuration for a pull request. Updates the Agent Merge configuration for a pull request, enabling Agent Merge or changing the allowed actions that Copilot is allowed to take on the pull request. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentTasks.createTaskInRepo': {
		description:
			'Start a task. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'agentTasks.getTaskById': {
		description:
			'Get a task by ID. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentTasks.getTaskByRepoAndId': {
		description:
			'Get a task by repo. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentTasks.listTasks': {
		description:
			'List tasks. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agentTasks.listTasksForRepo': {
		description:
			'List tasks for repository. > [!NOTE] > This endpoint is in public preview and is subject to change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'agents.addSelectedRepoToOrgSecret': {
		description:
			'Add selected repository to an organization secret. Adds a repository to an organization secret when the `visibility` for repository access is set to `selected`. For more information about setting the visibility, see [Create or update an organization secret](https://docs.github.com/rest/agents/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_agent_secrets (write).',
		riskLevel: 'write',
	},
	'agents.addSelectedRepoToOrgVariable': {
		description:
			'Add selected repository to an organization variable. Adds a repository to an organization agent variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'write',
	},
	'agents.createOrUpdateOrgSecret': {
		description:
			'Create or update an organization secret. Creates or updates an organization secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: organization_agent_secrets (write).',
		riskLevel: 'write',
	},
	'agents.createOrUpdateRepoSecret': {
		description:
			'Create or update a repository secret. Creates or updates a repository secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: agent_secrets (write).',
		riskLevel: 'write',
	},
	'agents.createOrgVariable': {
		description:
			'Create an organization variable. Creates an organization agent variable that you can reference in a GitHub Actions workflow. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'write',
	},
	'agents.createRepoVariable': {
		description:
			'Create a repository variable. Creates a repository variable that you can reference in a GitHub Actions workflow. GitHub App permission: agent_variables (write).',
		riskLevel: 'write',
	},
	'agents.deleteOrgSecret': {
		description:
			'Delete an organization secret. Deletes a secret in an organization using the secret name. GitHub App permission: organization_agent_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.deleteOrgVariable': {
		description:
			'Delete an organization variable. Deletes an organization agent variable using the variable name. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.deleteRepoSecret': {
		description:
			'Delete a repository secret. Deletes a secret in a repository using the secret name. GitHub App permission: agent_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.deleteRepoVariable': {
		description:
			'Delete a repository variable. Deletes a repository variable using the variable name. GitHub App permission: agent_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.getOrgPublicKey': {
		description:
			'Get an organization public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: organization_agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.getOrgSecret': {
		description:
			'Get an organization secret. Gets a single organization secret without revealing its encrypted value. GitHub App permission: organization_agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.getOrgVariable': {
		description:
			'Get an organization variable. Gets a specific agent variable in an organization. GitHub App permission: organization_agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.getRepoPublicKey': {
		description:
			'Get a repository public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.getRepoSecret': {
		description:
			'Get a repository secret. Gets a single repository secret without revealing its encrypted value. GitHub App permission: agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.getRepoVariable': {
		description:
			'Get a repository variable. Gets a specific variable in a repository. GitHub App permission: agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.listOrgSecrets': {
		description:
			'List organization secrets. Lists all secrets available in an organization without revealing their encrypted values. GitHub App permission: organization_agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.listOrgVariables': {
		description:
			'List organization variables. Lists all agent variables available in an organization. Returned variables include their values. GitHub App permission: organization_agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.listRepoOrganizationSecrets': {
		description:
			'List repository organization secrets. Lists all organization secrets shared with a repository without revealing their encrypted values. GitHub App permission: agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.listRepoOrganizationVariables': {
		description:
			'List repository organization variables. Lists all organization variables shared with a repository. GitHub App permission: agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.listRepoSecrets': {
		description:
			'List repository secrets. Lists all secrets available in a repository without revealing their encrypted values. GitHub App permission: agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.listRepoVariables': {
		description:
			'List repository variables. Lists all repository variables. GitHub App permission: agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.listSelectedReposForOrgSecret': {
		description:
			'List selected repositories for an organization secret. Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. GitHub App permission: organization_agent_secrets (read).',
		riskLevel: 'read',
	},
	'agents.listSelectedReposForOrgVariable': {
		description:
			'List selected repositories for an organization variable. Lists all repositories that can access an organization agent variable that is available to selected repositories. GitHub App permission: organization_agent_variables (read).',
		riskLevel: 'read',
	},
	'agents.removeSelectedRepoFromOrgSecret': {
		description:
			'Remove selected repository from an organization secret. Removes a repository from an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/agents/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_agent_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.removeSelectedRepoFromOrgVariable': {
		description:
			'Remove selected repository from an organization variable. Removes a repository from an organization agent variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'agents.setSelectedReposForOrgSecret': {
		description:
			'Set selected repositories for an organization secret. Replaces all repositories for an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/agents/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_agent_secrets (write).',
		riskLevel: 'write',
	},
	'agents.setSelectedReposForOrgVariable': {
		description:
			'Set selected repositories for an organization variable. Replaces all repositories for an organization agent variable that is available to selected repositories. Organization variables that are available to selected repositories have their `visibility` field set to `selected`. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'write',
	},
	'agents.updateOrgVariable': {
		description:
			'Update an organization variable. Updates an organization agent variable that you can reference in a GitHub Actions workflow. GitHub App permission: organization_agent_variables (write).',
		riskLevel: 'write',
	},
	'agents.updateRepoVariable': {
		description:
			'Update a repository variable. Updates a repository variable that you can reference in a GitHub Actions workflow. GitHub App permission: agent_variables (write).',
		riskLevel: 'write',
	},
	'apiInsights.getRouteStatsByActor': {
		description:
			'Get route stats by actor. Get API request count statistics for an actor broken down by route within a specified time frame. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getSubjectStats': {
		description:
			'Get subject stats. Get API request statistics for all subjects within an organization within a specified time frame. Subjects can be users or GitHub Apps. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getSummaryStats': {
		description:
			'Get summary stats. Get overall statistics of API requests made within an organization by all users and apps within a specified time frame. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getSummaryStatsByActor': {
		description:
			'Get summary stats by actor. Get overall statistics of API requests within the organization made by a specific actor. Actors can be GitHub App installations, OAuth apps or other tokens on behalf of a user. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getSummaryStatsByUser': {
		description:
			'Get summary stats by user. Get overall statistics of API requests within the organization for a user. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getTimeStats': {
		description:
			'Get time stats. Get the number of API requests and rate-limited requests made within an organization over a specified time period. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getTimeStatsByActor': {
		description:
			'Get time stats by actor. Get the number of API requests and rate-limited requests made within an organization by a specific actor within a specified time period. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getTimeStatsByUser': {
		description:
			'Get time stats by user. Get the number of API requests and rate-limited requests made within an organization by a specific user over a specified time period. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apiInsights.getUserStats': {
		description:
			'Get user stats. Get API usage statistics within an organization for a user broken down by the type of access. GitHub App permission: organization_api_insights (read).',
		riskLevel: 'read',
	},
	'apps.addRepoToInstallationForAuthenticatedUser': {
		description:
			'Add a repository to an app installation. Add a single repository to an installation. The authenticated user must have admin access to the repository. GitHub App permission: installation_repositories (write).',
		riskLevel: 'write',
	},
	'apps.checkToken': {
		description:
			'Check a token. OAuth applications and GitHub applications with OAuth authorizations can use this API method for checking OAuth token validity without exceeding the normal rate limits for failed login attempts. Authentication works differently with this particular endpoint. Invalid tokens will return `404 NOT FOUND`. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'apps.createFromManifest': {
		description:
			"Create a GitHub App from a manifest. Use this endpoint to complete the handshake necessary when implementing the [GitHub App Manifest flow](https://docs.github.com/apps/building-github-apps/creating-github-apps-from-a-manifest/). When you create a GitHub App with the manifest flow, you receive a temporary `code` used to retrieve the GitHub App's `id`, `pem` (private key), and `webhook_secret`. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'write',
	},
	'apps.createInstallationAccessToken': {
		description:
			"Create an installation access token for an app. Creates an installation access token that enables a GitHub App to make authenticated API requests for the app's installation on an organization or individual account. Installation tokens expire one hour from the time you create them. Using an expired token produces a status code of `401 - Unauthorized`, and requires creating a new installation token. By default the... Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.deleteAuthorization': {
		description:
			"Delete an app authorization. OAuth and GitHub application owners can revoke a grant for their application and a specific user. You must provide a valid OAuth `access_token` as an input parameter and the grant for the token's owner will be deleted. Deleting an application's grant will also delete all OAuth tokens associated with the application for the user. Once deleted, the application will have no access to the... Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.deleteInstallation': {
		description:
			'Delete an installation for the authenticated app. Uninstalls a GitHub App on a user, organization, or enterprise account. If you prefer to temporarily suspend an app\'s access to your account\'s resources, then we recommend the "[Suspend an app installation](https://docs.github.com/rest/apps/apps#suspend-an-app-installation)" endpoint. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.deleteToken': {
		description:
			'Delete an app token. OAuth or GitHub application owners can revoke a single token for an OAuth application or a GitHub application with an OAuth authorization. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.getAuthenticated': {
		description:
			'Get the authenticated app. Returns the GitHub App associated with the authentication credentials used. To see how many app installations are associated with this GitHub App, see the `installations_count` in the response. For more details about your app\'s installations, see the "[List installations for the authenticated app](https://docs.github.com/rest/apps/apps#list-installations-for-the-authenticated-app)"... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.getBySlug': {
		description:
			'Get an app. > [!NOTE] > The `:app_slug` is just the URL-friendly name of your GitHub App. You can find this on the settings page for your GitHub App (e.g., `https://github.com/settings/apps/:app_slug`).',
		riskLevel: 'read',
	},
	'apps.getInstallation': {
		description:
			"Get an installation for the authenticated app. Enables an authenticated GitHub App to find an installation's information using the installation id. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.getOrgInstallation': {
		description:
			"Get an organization installation for the authenticated app. Enables an authenticated GitHub App to find the organization's installation information. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.getRepoInstallation': {
		description:
			"Get a repository installation for the authenticated app. Enables an authenticated GitHub App to find the repository's installation information. The installation's account type will be either an organization or a user account, depending which account the repository belongs to. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.getSubscriptionPlanForAccount': {
		description:
			"Get a subscription plan for an account. Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.getSubscriptionPlanForAccountStubbed': {
		description:
			"Get a subscription plan for an account (stubbed). Shows whether the user or organization account actively subscribes to a plan listed by the authenticated GitHub App. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.getUserInstallation': {
		description:
			'Get a user installation for the authenticated app. Enables an authenticated GitHub App to find the user’s installation information. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.getWebhookConfigForApp': {
		description:
			'Get a webhook configuration for an app. Returns the webhook configuration for a GitHub App. For more information about configuring a webhook for your app, see "[Creating a GitHub App](https://docs.github.com/developers/apps/creating-a-github-app)." Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.getWebhookDelivery': {
		description:
			'Get a delivery for an app webhook. Returns a delivery for the webhook configured for a GitHub App. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listAccountsForPlan': {
		description:
			"List accounts for a plan. Returns user and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.listAccountsForPlanStubbed': {
		description:
			"List accounts for a plan (stubbed). Returns repository and organization accounts associated with the specified plan, including free plans. For per-seat pricing, you see the list of accounts that have purchased the plan, including the number of seats purchased. When someone submits a plan change that won't be processed until the end of their billing cycle, you will also see the upcoming pending change. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'apps.listInstallationReposForAuthenticatedUser': {
		description:
			'List repositories accessible to the user access token. List repositories that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access for an installation. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'apps.listInstallationRequestsForAuthenticatedApp': {
		description:
			'List installation requests for the authenticated app. Lists all the pending installation requests for the authenticated GitHub App. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listInstallations': {
		description:
			'List installations for the authenticated app. The permissions the installation has are included under the `permissions` key. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listInstallationsForAuthenticatedUser': {
		description:
			'List app installations accessible to the user access token. Lists installations of your GitHub App that the authenticated user has explicit permission (`:read`, `:write`, or `:admin`) to access.',
		riskLevel: 'read',
	},
	'apps.listPlans': {
		description:
			'List plans. Lists all plans that are part of your GitHub Marketplace listing. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listPlansStubbed': {
		description:
			'List plans (stubbed). Lists all plans that are part of your GitHub Marketplace listing. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listReposAccessibleToInstallation': {
		description:
			'List repositories accessible to the app installation. List repositories that an app installation can access. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.listSubscriptionsForAuthenticatedUser': {
		description:
			'List subscriptions for the authenticated user. Lists the active subscriptions for the authenticated user.',
		riskLevel: 'read',
	},
	'apps.listSubscriptionsForAuthenticatedUserStubbed': {
		description:
			'List subscriptions for the authenticated user (stubbed). Lists the active subscriptions for the authenticated user.',
		riskLevel: 'read',
	},
	'apps.listWebhookDeliveries': {
		description:
			'List deliveries for an app webhook. Returns a list of webhook deliveries for the webhook configured for a GitHub App. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'apps.redeliverWebhookDelivery': {
		description:
			'Redeliver a delivery for an app webhook. Redeliver a delivery for the webhook configured for a GitHub App. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'apps.removeRepoFromInstallationForAuthenticatedUser': {
		description:
			'Remove a repository from an app installation. Remove a single repository from an installation. The authenticated user must have admin access to the repository. The installation must have the `repository_selection` of `selected`. GitHub App permission: installation_repositories (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.resetToken': {
		description:
			'Reset a token. OAuth applications and GitHub applications with OAuth authorizations can use this API method to reset a valid OAuth token without end-user involvement. Applications must save the "token" property in the response because changes take effect immediately. Invalid tokens will return `404 NOT FOUND`. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.revokeInstallationAccessToken': {
		description:
			"Revoke an installation access token. Revokes the installation token you're using to authenticate as an installation and access this endpoint. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.scopeToken': {
		description:
			'Create a scoped access token. Use a non-scoped user access token to create a repository-scoped and/or permission-scoped user access token. You can specify which repositories the token can access and which permissions are granted to the token. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.suspendInstallation': {
		description:
			"Suspend an app installation. Suspends a GitHub App on a user, organization, or enterprise account, which blocks the app from accessing the account's resources. When a GitHub App is suspended, the app's access to the GitHub API or webhook events is blocked for that account. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'write',
	},
	'apps.unsuspendInstallation': {
		description:
			'Unsuspend an app installation. Removes a GitHub App installation suspension. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.updateWebhookConfigForApp': {
		description:
			'Update a webhook configuration for an app. Updates the webhook configuration for a GitHub App. For more information about configuring a webhook for your app, see "[Creating a GitHub App](https://docs.github.com/developers/apps/creating-a-github-app)." Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'billing.createOrganizationBudget': {
		description:
			'Create a budget for an organization. Creates a new budget for an organization. The authenticated user must be an organization admin or billing manager. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'billing.deleteBudgetOrg': {
		description:
			'Delete a budget for an organization. Deletes a budget by ID for an organization. The authenticated user must be an organization admin or billing manager. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.getAllBudgetsOrg': {
		description:
			'Get all budgets for an organization. Gets all budgets for an organization. The authenticated user must be an organization admin or billing manager. Each page returns up to 100 budgets. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getBudgetOrg': {
		description:
			'Get a budget by ID for an organization. Gets a budget by ID. The authenticated user must be an organization admin or billing manager. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingAiCreditUsageReportOrg': {
		description:
			'Get billing AI credit usage report for an organization. Gets a report of AI credit usage for an organization. To use this endpoint, you must be an administrator of an organization within an enterprise or an organization account. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingAiCreditUsageReportUser': {
		description:
			'Get billing AI credit usage report for a user. Gets a report of AI credit usage for a user. GitHub App permission: plan (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingPremiumRequestUsageReportOrg': {
		description:
			'Get billing premium request usage report for an organization. Gets a report of premium request usage for an organization. To use this endpoint, you must be an administrator of an organization within an enterprise or an organization account. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingPremiumRequestUsageReportUser': {
		description:
			'Get billing premium request usage report for a user. Gets a report of premium request usage for a user. GitHub App permission: plan (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingUsageReportOrg': {
		description:
			'Get billing usage report for an organization. Gets a report of the total usage for an organization. To use this endpoint, you must be an administrator of an organization within an enterprise or an organization account. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingUsageReportUser': {
		description:
			'Get billing usage report for a user. Gets a report of the total usage for a user. GitHub App permission: plan (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingUsageSummaryReportOrg': {
		description:
			'Get billing usage summary for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'billing.getGithubBillingUsageSummaryReportUser': {
		description:
			'Get billing usage summary for a user. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: plan (read).',
		riskLevel: 'read',
	},
	'billing.updateBudgetOrg': {
		description:
			'Update a budget for an organization. Updates an existing budget for an organization. The authenticated user must be an organization admin or billing manager. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'campaigns.createCampaign': {
		description:
			'Create a campaign for an organization. GitHub App permission: organization_campaigns (write).',
		riskLevel: 'write',
	},
	'campaigns.deleteCampaign': {
		description:
			'Delete a campaign for an organization. Deletes a campaign in an organization. GitHub App permission: organization_campaigns (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'campaigns.getCampaignSummary': {
		description:
			'Get a campaign for an organization. Gets a campaign for an organization. GitHub App permission: organization_campaigns (read).',
		riskLevel: 'read',
	},
	'campaigns.listOrgCampaigns': {
		description:
			'List campaigns for an organization. Lists campaigns in an organization. GitHub App permission: organization_campaigns (read).',
		riskLevel: 'read',
	},
	'campaigns.updateCampaign': {
		description:
			'Update a campaign. Updates a campaign in an organization. GitHub App permission: organization_campaigns (write).',
		riskLevel: 'write',
	},
	'checks.create': {
		description:
			'Create a check run. Creates a new check run for a specific commit in a repository. GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'checks.createSuite': {
		description:
			'Create a check suite. Creates a check suite manually. By default, check suites are automatically created when you create a [check run](https://docs.github.com/rest/checks/runs). You only need to use this endpoint for manually creating check suites when you\'ve disabled automatic creation using "[Update repository preferences for check... GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'checks.get': {
		description:
			'Get a check run. Gets a single check run using its `id`. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.getSuite': {
		description:
			'Get a check suite. Gets a single check suite using its `id`. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.listAnnotations': {
		description:
			'List check run annotations. Lists annotations for a check run using the annotation `id`. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.listForRef': {
		description:
			'List check runs for a Git reference. Lists check runs for a commit ref. The `ref` can be a SHA, branch name, or a tag name. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.listForSuite': {
		description:
			'List check runs in a check suite. Lists check runs for a check suite using its `id`. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.listSuitesForRef': {
		description:
			'List check suites for a Git reference. Lists check suites for a commit `ref`. The `ref` can be a SHA, branch name, or a tag name. GitHub App permission: checks (read).',
		riskLevel: 'read',
	},
	'checks.rerequestRun': {
		description:
			'Rerequest a check run. Triggers GitHub to rerequest an existing check run, without pushing new code to a repository. This endpoint will trigger the [`check_run` webhook](https://docs.github.com/webhooks/event-payloads/#check_run) event with the action `rerequested`. When a check run is `rerequested`, the `status` of the check suite it belongs to is reset to `queued` and the `conclusion` is cleared. The check run... GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'checks.rerequestSuite': {
		description:
			'Rerequest a check suite. Triggers GitHub to rerequest an existing check suite, without pushing new code to a repository. This endpoint will trigger the [`check_suite` webhook](https://docs.github.com/webhooks/event-payloads/#check_suite) event with the action `rerequested`. When a check suite is `rerequested`, its `status` is reset to `queued` and the `conclusion` is cleared. GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'checks.setSuitesPreferences': {
		description:
			'Update repository preferences for check suites. Changes the default automatic flow when creating check suites. By default, a check suite is automatically created each time code is pushed to a repository. When you disable the automatic creation of check suites, you can manually [Create a check suite](https://docs.github.com/rest/checks/suites#create-a-check-suite). You must have admin permissions in the repository... GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'checks.update': {
		description:
			'Update a check run. Updates a check run for a specific commit in a repository. GitHub App permission: checks (write).',
		riskLevel: 'write',
	},
	'codeQuality.getFinding': {
		description:
			'Get a code quality finding. Gets a single code quality finding. GitHub App permission: code_quality (read).',
		riskLevel: 'read',
	},
	'codeQuality.getSetup': {
		description:
			'Get a code quality setup configuration. Gets a code quality setup configuration. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'codeQuality.listFindingsForRepo': {
		description:
			'List code quality findings for a repository. Lists code quality findings for a repository. GitHub App permission: code_quality (read).',
		riskLevel: 'read',
	},
	'codeQuality.updateSetup': {
		description:
			'Update a code quality setup configuration. Updates a code quality setup configuration. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'codeScanning.commitAutofix': {
		description:
			"Commit an autofix for a code scanning alert. Commits an autofix for a code scanning alert from the repository's default branch. GitHub App permission: contents (write).",
		riskLevel: 'write',
	},
	'codeScanning.createAutofix': {
		description:
			"Create an autofix for a code scanning alert. Creates an autofix for a code scanning alert from the repository's default branch. GitHub App permission: security_events (write).",
		riskLevel: 'write',
	},
	'codeScanning.createVariantAnalysis': {
		description:
			'Create a CodeQL variant analysis. Creates a new CodeQL variant analysis, which will run a CodeQL query against one or more repositories. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'codeScanning.deleteAnalysis': {
		description:
			'Delete a code scanning analysis from a repository. Deletes a specified code scanning analysis from a repository. GitHub App permission: security_events (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeScanning.deleteCodeqlDatabase': {
		description:
			'Delete a CodeQL database. Deletes a CodeQL database for a language in a repository. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeScanning.getAiScanEnablement': {
		description:
			'Get AI Scan enablement for a repository. Gets whether AI Scan is enabled for a repository. GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.getAiScanEnablementForOrg': {
		description:
			'Get the AI Scan setting for an organization. Gets the AI Scan setting stored on an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'codeScanning.getAlert': {
		description:
			'Get a code scanning alert. Gets a single code scanning alert. GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.getAnalysis': {
		description:
			'Get a code scanning analysis for a repository. Gets a specified code scanning analysis for a repository. GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.getAutofix': {
		description:
			"Get the status of an autofix for a code scanning alert. Gets the status and description of an autofix for a code scanning alert on the repository's default branch. GitHub App permission: security_events (read).",
		riskLevel: 'read',
	},
	'codeScanning.getCodeqlDatabase': {
		description:
			'Get a CodeQL database for a repository. Gets a CodeQL database for a language in a repository. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'codeScanning.getDefaultSetup': {
		description:
			'Get a code scanning default setup configuration. Gets a code scanning default setup configuration. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'codeScanning.getSarif': {
		description:
			'Get information about a SARIF upload. Gets information about a SARIF upload, including the status and the URL of the analysis that was uploaded so that you can retrieve details of the analysis. For more information, see "[Get a code scanning analysis for a repository](https://docs.github.com/rest/code-scanning/code-scanning#get-a-code-scanning-analysis-for-a-repository)." OAuth app tokens and personal access... GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.getVariantAnalysis': {
		description:
			'Get the summary of a CodeQL variant analysis. Gets the summary of a CodeQL variant analysis. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'codeScanning.getVariantAnalysisRepoTask': {
		description:
			'Get the analysis status of a repository in a CodeQL variant analysis. Gets the analysis status of a repository in a CodeQL variant analysis. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'codeScanning.listAlertInstances': {
		description:
			'List instances of a code scanning alert. Lists all instances of the specified code scanning alert. GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.listAlertsForOrg': {
		description:
			'List code scanning alerts for an organization. Lists code scanning alerts for the default branch for all eligible repositories in an organization. Eligible repositories are repositories that are owned by organizations that you own or for which you are a security manager. For more information, see "[Managing security managers in your... GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.listAlertsForRepo': {
		description:
			'List code scanning alerts for a repository. Lists code scanning alerts. GitHub App permission: security_events (read).',
		riskLevel: 'read',
	},
	'codeScanning.listCodeqlDatabases': {
		description:
			'List CodeQL databases for a repository. Lists the CodeQL databases that are available in a repository. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'codeScanning.listRecentAnalyses': {
		description:
			"List code scanning analyses for a repository. Lists the details of all code scanning analyses for a repository, starting with the most recent. The response is paginated and you can use the `page` and `per_page` parameters to list the analyses you're interested in. By default 30 analyses are listed per page. GitHub App permission: security_events (read).",
		riskLevel: 'read',
	},
	'codeScanning.updateAiScanEnablement': {
		description:
			'Update AI Scan enablement for a repository. Updates whether AI Scan is enabled for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'codeScanning.updateAiScanEnablementForOrg': {
		description:
			'Update the AI Scan setting for an organization. Updates the AI Scan setting stored on an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'codeScanning.updateAlert': {
		description:
			'Update a code scanning alert. Updates the status of a single code scanning alert. OAuth app tokens and personal access tokens (classic) need the `security_events` scope to use this endpoint with private or public repositories, or the `public_repo` scope to use this endpoint with only public repositories. GitHub App permission: security_events (write).',
		riskLevel: 'write',
	},
	'codeScanning.updateDefaultSetup': {
		description:
			'Update a code scanning default setup configuration. Updates a code scanning default setup configuration. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'codeScanning.uploadSarif': {
		description:
			'Upload an analysis as SARIF data. Uploads SARIF data containing the results of a code scanning analysis to make the results available in a repository. For troubleshooting information, see "[Troubleshooting SARIF uploads](https://docs.github.com/code-security/code-scanning/troubleshooting-sarif)." GitHub App permission: security_events (write).',
		riskLevel: 'write',
	},
	'codeSecurity.attachConfiguration': {
		description:
			'Attach a configuration to repositories. Attach a code security configuration to a set of repositories. If the repositories specified are already attached to a configuration, they will be re-attached to the provided configuration. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'codeSecurity.attachEnterpriseConfiguration': {
		description:
			'Attach an enterprise configuration to repositories. Attaches an enterprise code security configuration to repositories. If the repositories specified are already attached to a configuration, they will be re-attached to the provided configuration. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'codeSecurity.createConfiguration': {
		description:
			'Create a code security configuration. Creates a code security configuration in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'codeSecurity.createConfigurationForEnterprise': {
		description:
			'Create a code security configuration for an enterprise. Creates a code security configuration in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'codeSecurity.deleteConfiguration': {
		description:
			'Delete a code security configuration. Deletes the desired code security configuration from an organization. Repositories attached to the configuration will retain their settings but will no longer be associated with the configuration. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeSecurity.deleteConfigurationForEnterprise': {
		description:
			'Delete a code security configuration for an enterprise. Deletes a code security configuration from an enterprise. Repositories attached to the configuration will retain their settings but will no longer be associated with the configuration. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeSecurity.detachConfiguration': {
		description:
			'Detach configurations from repositories. Detach code security configuration(s) from a set of repositories. Repositories will retain their settings but will no longer be associated with the configuration. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeSecurity.getConfiguration': {
		description:
			'Get a code security configuration. Gets a code security configuration available in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'codeSecurity.getConfigurationForRepository': {
		description:
			"Get the code security configuration associated with a repository. Get the code security configuration that manages a repository's code security settings. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'codeSecurity.getConfigurationsForEnterprise': {
		description:
			'Get code security configurations for an enterprise. Lists all code security configurations available in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'codeSecurity.getConfigurationsForOrg': {
		description:
			'Get code security configurations for an organization. Lists all code security configurations available in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'codeSecurity.getDefaultConfigurations': {
		description:
			'Get default code security configurations. Lists the default code security configurations for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'codeSecurity.getDefaultConfigurationsForEnterprise': {
		description:
			'Get default code security configurations for an enterprise. Lists the default code security configurations for an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'codeSecurity.getRepositoriesForConfiguration': {
		description:
			'Get repositories associated with a code security configuration. Lists the repositories associated with a code security configuration in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'codeSecurity.getRepositoriesForEnterpriseConfiguration': {
		description:
			'Get repositories associated with an enterprise code security configuration. Lists the repositories associated with an enterprise code security configuration in an organization. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'codeSecurity.getSingleConfigurationForEnterprise': {
		description:
			'Retrieve a code security configuration of an enterprise. Gets a code security configuration available in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'codeSecurity.setConfigurationAsDefault': {
		description:
			'Set a code security configuration as a default for an organization. Sets a code security configuration as a default to be applied to new repositories in your organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'codeSecurity.setConfigurationAsDefaultForEnterprise': {
		description:
			'Set a code security configuration as a default for an enterprise. Sets a code security configuration as a default to be applied to new repositories in your enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'codeSecurity.updateConfiguration': {
		description:
			'Update a code security configuration. Updates a code security configuration in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'codeSecurity.updateEnterpriseConfiguration': {
		description:
			'Update a custom code security configuration for an enterprise. Updates a code security configuration in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'codesOfConduct.getAllCodesOfConduct': {
		description:
			"Get all codes of conduct. Returns array of all GitHub's codes of conduct.",
		riskLevel: 'read',
	},
	'codesOfConduct.getConductCode': {
		description:
			'Get a code of conduct. Returns information about the specified GitHub code of conduct.',
		riskLevel: 'read',
	},
	'codespaces.addRepositoryForSecretForAuthenticatedUser': {
		description:
			"Add a selected repository to a user secret. Adds a repository to the selected repositories for a user's development environment secret. GitHub App permission: codespaces_user_secrets (write).",
		riskLevel: 'write',
	},
	'codespaces.addSelectedRepoToOrgSecret': {
		description:
			'Add selected repository to an organization secret. Adds a repository to an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret). OAuth app tokens and personal access tokens (classic)... GitHub App permission: organization_codespaces_secrets (write).',
		riskLevel: 'write',
	},
	'codespaces.checkPermissionsForDevcontainer': {
		description:
			'Check if permissions defined by a devcontainer have been accepted by the authenticated user. Checks whether the permissions defined by a given devcontainer configuration have been accepted by the authenticated user. GitHub App permission: codespaces (write).',
		riskLevel: 'read',
	},
	'codespaces.codespaceMachinesForAuthenticatedUser': {
		description:
			'List machine types for a codespace. List the machine types a codespace can transition to use. GitHub App permission: codespaces_metadata (read).',
		riskLevel: 'read',
	},
	'codespaces.createForAuthenticatedUser': {
		description:
			'Create a codespace for the authenticated user. Creates a new codespace, owned by the authenticated user. GitHub App permission: codespaces (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.createOrUpdateOrgSecret': {
		description:
			'Create or update an organization secret. Creates or updates an organization development environment secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: organization_codespaces_secrets (write).',
		riskLevel: 'write',
	},
	'codespaces.createOrUpdateRepoSecret': {
		description:
			'Create or update a repository secret. Creates or updates a repository development environment secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: codespaces_secrets (write).',
		riskLevel: 'write',
	},
	'codespaces.createOrUpdateSecretForAuthenticatedUser': {
		description:
			'Create or update a secret for the authenticated user. Creates or updates a development environment secret for a user\'s codespace with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: codespaces_user_secrets (write).',
		riskLevel: 'write',
	},
	'codespaces.createWithPrForAuthenticatedUser': {
		description:
			'Create a codespace from a pull request. Creates a codespace owned by the authenticated user for the specified pull request. GitHub App permission: codespaces (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.createWithRepoForAuthenticatedUser': {
		description:
			'Create a codespace in a repository. Creates a codespace owned by the authenticated user in the specified repository. GitHub App permission: codespaces (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.deleteForAuthenticatedUser': {
		description:
			"Delete a codespace for the authenticated user. Deletes a user's codespace. GitHub App permission: codespaces (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.deleteFromOrganization': {
		description:
			"Delete a codespace from the organization. Deletes a user's codespace. GitHub App permission: organization_codespaces (write), codespaces (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.deleteOrgSecret': {
		description:
			'Delete an organization secret. Deletes an organization development environment secret using the secret name. GitHub App permission: organization_codespaces_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.deleteRepoSecret': {
		description:
			'Delete a repository secret. Deletes a development environment secret in a repository using the secret name. GitHub App permission: codespaces_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.deleteSecretForAuthenticatedUser': {
		description:
			"Delete a secret for the authenticated user. Deletes a development environment secret from a user's codespaces using the secret name. Deleting the secret will remove access from all codespaces that were allowed to access the secret. GitHub App permission: codespaces_user_secrets (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.exportForAuthenticatedUser': {
		description:
			'Export a codespace for the authenticated user. Triggers an export of the specified codespace and returns a URL and ID where the status of the export can be monitored. GitHub App permission: codespaces_lifecycle_admin (write).',
		riskLevel: 'write',
	},
	'codespaces.getCodespacesForUserInOrg': {
		description:
			'List codespaces for a user in organization. Lists the codespaces that a member of an organization has for repositories in that organization. GitHub App permission: organization_codespaces (read), codespaces (read).',
		riskLevel: 'read',
	},
	'codespaces.getExportDetailsForAuthenticatedUser': {
		description:
			'Get details about a codespace export. Gets information about an export of a codespace. GitHub App permission: codespaces_lifecycle_admin (read).',
		riskLevel: 'read',
	},
	'codespaces.getForAuthenticatedUser': {
		description:
			"Get a codespace for the authenticated user. Gets information about a user's codespace. GitHub App permission: codespaces (read).",
		riskLevel: 'read',
	},
	'codespaces.getOrgPublicKey': {
		description:
			'Get an organization public key. Gets a public key for an organization, which is required in order to encrypt secrets. You need to encrypt the value of a secret before you can create or update secrets. OAuth app tokens and personal access tokens (classic) need the `admin:org` scope to use this endpoint. GitHub App permission: organization_codespaces_secrets (read).',
		riskLevel: 'read',
	},
	'codespaces.getOrgSecret': {
		description:
			'Get an organization secret. Gets an organization development environment secret without revealing its encrypted value. GitHub App permission: organization_codespaces_secrets (read).',
		riskLevel: 'read',
	},
	'codespaces.getPublicKeyForAuthenticatedUser': {
		description:
			'Get public key for the authenticated user. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: codespaces_user_secrets (read).',
		riskLevel: 'read',
	},
	'codespaces.getRepoPublicKey': {
		description:
			'Get a repository public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: codespaces_secrets (write).',
		riskLevel: 'read',
	},
	'codespaces.getRepoSecret': {
		description:
			'Get a repository secret. Gets a single repository development environment secret without revealing its encrypted value. GitHub App permission: codespaces_secrets (write).',
		riskLevel: 'read',
	},
	'codespaces.getSecretForAuthenticatedUser': {
		description:
			"Get a secret for the authenticated user. Gets a development environment secret available to a user's codespaces without revealing its encrypted value. GitHub App permission: codespaces_user_secrets (read).",
		riskLevel: 'read',
	},
	'codespaces.listDevcontainersInRepositoryForAuthenticatedUser': {
		description:
			'List devcontainer configurations in a repository for the authenticated user. Lists the devcontainer.json files associated with a specified repository and the authenticated user. These files specify launchpoint configurations for codespaces created within the repository. GitHub App permission: codespaces_metadata (read).',
		riskLevel: 'read',
	},
	'codespaces.listForAuthenticatedUser': {
		description:
			"List codespaces for the authenticated user. Lists the authenticated user's codespaces. GitHub App permission: codespaces (read).",
		riskLevel: 'read',
	},
	'codespaces.listInOrganization': {
		description:
			'List codespaces for the organization. Lists the codespaces associated to a specified organization. GitHub App permission: organization_codespaces (read), codespaces (read).',
		riskLevel: 'read',
	},
	'codespaces.listInRepositoryForAuthenticatedUser': {
		description:
			'List codespaces in a repository for the authenticated user. Lists the codespaces associated to a specified repository and the authenticated user. GitHub App permission: codespaces (read).',
		riskLevel: 'read',
	},
	'codespaces.listOrgSecrets': {
		description:
			'List organization secrets. Lists all Codespaces development environment secrets available at the organization-level without revealing their encrypted values. GitHub App permission: organization_codespaces_secrets (read).',
		riskLevel: 'read',
	},
	'codespaces.listRepoSecrets': {
		description:
			'List repository secrets. Lists all development environment secrets available in a repository without revealing their encrypted values. GitHub App permission: codespaces_secrets (write).',
		riskLevel: 'read',
	},
	'codespaces.listRepositoriesForSecretForAuthenticatedUser': {
		description:
			"List selected repositories for a user secret. List the repositories that have been granted the ability to use a user's development environment secret. GitHub App permission: codespaces_user_secrets (read).",
		riskLevel: 'read',
	},
	'codespaces.listSecretsForAuthenticatedUser': {
		description:
			"List secrets for the authenticated user. Lists all development environment secrets available for a user's codespaces without revealing their encrypted values. GitHub App permission: codespaces_user_secrets (read).",
		riskLevel: 'read',
	},
	'codespaces.listSelectedReposForOrgSecret': {
		description:
			'List selected repositories for an organization secret. Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. GitHub App permission: organization_codespaces_secrets (read).',
		riskLevel: 'read',
	},
	'codespaces.preFlightWithRepoForAuthenticatedUser': {
		description:
			'Get default attributes for a codespace. Gets the default attributes for codespaces created by the user with the repository. GitHub App permission: codespaces (write).',
		riskLevel: 'read',
	},
	'codespaces.publishForAuthenticatedUser': {
		description:
			'Create a repository from an unpublished codespace. Publishes an unpublished codespace, creating a new repository and assigning it to the codespace. GitHub App permission: codespaces (write).',
		riskLevel: 'write',
	},
	'codespaces.removeRepositoryForSecretForAuthenticatedUser': {
		description:
			"Remove a selected repository from a user secret. Removes a repository from the selected repositories for a user's development environment secret. GitHub App permission: codespaces_user_secrets (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.removeSelectedRepoFromOrgSecret': {
		description:
			'Remove selected repository from an organization secret. Removes a repository from an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret). GitHub App permission: organization_codespaces_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codespaces.repoMachinesForAuthenticatedUser': {
		description:
			'List available machine types for a repository. List the machine types available for a given repository based on its configuration. GitHub App permission: codespaces_metadata (read).',
		riskLevel: 'read',
	},
	'codespaces.setRepositoriesForSecretForAuthenticatedUser': {
		description:
			"Set selected repositories for a user secret. Select the repositories that will use a user's development environment secret. GitHub App permission: codespaces_user_secrets (write).",
		riskLevel: 'write',
	},
	'codespaces.setSelectedReposForOrgSecret': {
		description:
			'Set selected repositories for an organization secret. Replaces all repositories for an organization development environment secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/codespaces/organization-secrets#create-or-update-an-organization-secret). GitHub App permission: organization_codespaces_secrets (write).',
		riskLevel: 'write',
	},
	'codespaces.startForAuthenticatedUser': {
		description:
			"Start a codespace for the authenticated user. Starts a user's codespace. GitHub App permission: codespaces_lifecycle_admin (write).",
		riskLevel: 'write',
	},
	'codespaces.stopForAuthenticatedUser': {
		description:
			"Stop a codespace for the authenticated user. Stops a user's codespace. GitHub App permission: codespaces_lifecycle_admin (write).",
		riskLevel: 'write',
	},
	'codespaces.stopInOrganization': {
		description:
			"Stop a codespace for an organization user. Stops a user's codespace. GitHub App permission: organization_codespaces (write), codespaces_lifecycle_admin (write).",
		riskLevel: 'write',
	},
	'codespaces.updateForAuthenticatedUser': {
		description:
			"Update a codespace for the authenticated user. Updates a codespace owned by the authenticated user. Currently only the codespace's machine type and recent folders can be modified using this endpoint. GitHub App permission: codespaces (write).",
		riskLevel: 'write',
	},
	'copilot.addCopilotSeatsForTeams': {
		description:
			'Add teams to the Copilot subscription for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (write), organization_copilot_seat_management (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.addCopilotSeatsForUsers': {
		description:
			'Add users to the Copilot subscription for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (write), organization_copilot_seat_management (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.addOrganizationsToEnterpriseCodingAgentPolicy': {
		description:
			'Add organizations to the enterprise coding agent policy. Enables Copilot cloud agent for the specified organizations within the enterprise. GitHub App permission: enterprise_ai_controls (write).',
		riskLevel: 'write',
	},
	'copilot.cancelCopilotSeatAssignmentForTeams': {
		description:
			'Remove teams from the Copilot subscription for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (write), organization_copilot_seat_management (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.cancelCopilotSeatAssignmentForUsers': {
		description:
			'Remove users from the Copilot subscription for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (write), organization_copilot_seat_management (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.copilotContentExclusionForOrganization': {
		description:
			'Get Copilot content exclusion rules for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: org_copilot_content_exclusion (read).',
		riskLevel: 'read',
	},
	'copilot.copilotEnterpriseOneDayUsageMetrics': {
		description:
			'Get Copilot enterprise usage metrics for a specific day. Use this endpoint to retrieve download links for the Copilot enterprise usage metrics report for a specific day. The report provides comprehensive usage data for Copilot features across the enterprise. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotEnterpriseReposOneDayReport': {
		description:
			'Get Copilot enterprise repository report for a specific day. Use this endpoint to retrieve download links for the Copilot enterprise repository report for a specific day. The report provides per-repository pull request metrics for Copilot across the enterprise, with one entry per repository. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotEnterpriseUsageMetrics': {
		description:
			'Get Copilot enterprise usage metrics. Use this endpoint to retrieve download links for the latest 28-day enterprise Copilot usage metrics report. The report provides comprehensive usage data for Copilot features across the enterprise. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotEnterpriseUserTeamsOneDayReport': {
		description:
			'Get Copilot enterprise user-teams report for a specific day. Use this endpoint to retrieve download links for the Copilot enterprise user-teams report for a specific day. The report provides user-team join data for Copilot across the enterprise, with one entry per user-team pair. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationOneDayUsageMetrics': {
		description:
			'Get Copilot organization usage metrics for a specific day. Use this endpoint to retrieve download links for the Copilot organization usage metrics report for a specific day. The report provides comprehensive usage data for Copilot features across the organization. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationReposOneDayReport': {
		description:
			'Get Copilot organization repository report for a specific day. Use this endpoint to retrieve download links for the Copilot organization repository report for a specific day. The report provides per-repository pull request metrics for Copilot across the organization, with one entry per repository. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationUsageMetrics': {
		description:
			'Get Copilot organization usage metrics. Use this endpoint to retrieve download links for the latest 28-day organization Copilot usage metrics report. The report provides comprehensive usage data for Copilot features across the organization. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationUserTeamsOneDayReport': {
		description:
			'Get Copilot organization user-teams report for a specific day. Use this endpoint to retrieve download links for the Copilot organization user-teams report for a specific day. The report provides user-team join data for Copilot across the organization, with one entry per user-team pair. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationUsersOneDayUsageMetrics': {
		description:
			'Get Copilot organization users usage metrics for a specific day. Use this endpoint to retrieve download links for the Copilot organization user usage metrics report for a specific day. The report provides detailed user-level usage data and engagement metrics for Copilot features across the organization. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotOrganizationUsersUsageMetrics': {
		description:
			'Get Copilot organization users usage metrics. Use this endpoint to retrieve download links for the latest 28-day organization users Copilot usage metrics report. The report provides detailed user-level usage data and engagement metrics for Copilot features across the organization. GitHub App permission: organization_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotUsersOneDayUsageMetrics': {
		description:
			'Get Copilot users usage metrics for a specific day. Use this endpoint to retrieve download links for the Copilot user usage metrics report for a specific day. The report provides detailed user-level usage data and engagement metrics for Copilot features across the enterprise. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.copilotUsersUsageMetrics': {
		description:
			'Get Copilot users usage metrics. Use this endpoint to retrieve download links for the latest 28-day enterprise users Copilot usage metrics report. The report provides detailed user-level usage data and engagement metrics for Copilot features across the enterprise. GitHub App permission: enterprise_copilot_metrics (read).',
		riskLevel: 'read',
	},
	'copilot.deleteCopilotTeamCustomizations': {
		description:
			'Delete Copilot customizations for a team. Deletes the GitHub-managed Copilot customization document for an organization team. Enterprise teams are not supported. Returns `204` with no response body, including when the team has no customization document. GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.disableCopilotCodingAgentForRepositoryInOrganization': {
		description:
			'Disable a repository for Copilot cloud agent in an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.enableCopilotCodingAgentForRepositoryInOrganization': {
		description:
			'Enable a repository for Copilot cloud agent in an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'write',
	},
	'copilot.getCopilotCloudAgentConfiguration': {
		description:
			'Get Copilot cloud agent configuration for a repository. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: copilot_agent_settings (read).',
		riskLevel: 'read',
	},
	'copilot.getCopilotCodingAgentPermissionsOrganization': {
		description:
			'Get Copilot cloud agent permissions for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (read).',
		riskLevel: 'read',
	},
	'copilot.getCopilotOrganizationDetails': {
		description:
			'Get Copilot seat information and settings for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (read), organization_copilot_seat_management (read).',
		riskLevel: 'read',
	},
	'copilot.getCopilotSeatDetailsForUser': {
		description:
			'Get Copilot seat assignment details for a user. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (read), organization_copilot_seat_management (read).',
		riskLevel: 'read',
	},
	'copilot.getCopilotTeamCustomizations': {
		description:
			'Get Copilot customizations for a team. Gets the GitHub-managed Copilot customization document for an organization team. Returns `404` if the team has no customization document. Enterprise teams are not supported. GitHub App permission: organization_copilot_agent_settings (read).',
		riskLevel: 'read',
	},
	'copilot.getEnterpriseCodeReviewPolicy': {
		description:
			"Get the Copilot code review policy for an enterprise. Gets the configured Copilot code review policy for an enterprise. This does not return a user's effective access, preview approval controls, or automatic-review rulesets. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'copilot.getOrganizationCodeReviewPolicy': {
		description:
			'Get the Copilot code review policy for an organization. Gets the configured and effective Copilot code review policy for an organization, whether organization administrators can edit it, and whether the enterprise or the organization manages it. This does not return review effort, repository settings, preview approval controls, or automatic-review rulesets. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilot.getOrganizationCodeReviewRunner': {
		description:
			"Get the Copilot code review runner configuration for an organization. Gets the runner configuration that Copilot code review uses for an organization. Until the organization saves a Copilot code review runner configuration, the response reports the values inherited from the organization's Copilot coding agent runner configuration, with `configured_by` set to `coding_agent`. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'copilot.getOrganizationCodeReviewSettings': {
		description:
			'Get Copilot code review settings for an organization. Gets the Copilot code review settings for an organization. Currently this is the default review effort that repositories in the organization use when they do not choose their own. For each setting, the response includes the configured value, the effective value, the default inherited when nothing is configured, whether organization administrators can edit it,... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilot.getRepositoryCodeReviewSettings': {
		description:
			'Get Copilot code review settings for a repository. Gets the Copilot code review settings for a repository. These settings tune how Copilot code review reviews pull requests in the repository. They do not enable Copilot code review. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'copilot.listCopilotCodingAgentSelectedRepositoriesForOrganization': {
		description:
			'List repositories enabled for Copilot cloud agent in an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (read).',
		riskLevel: 'read',
	},
	'copilot.listCopilotSeats': {
		description:
			'List all Copilot seat assignments for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_administration (read), organization_copilot_seat_management (read).',
		riskLevel: 'read',
	},
	'copilot.removeOrganizationsFromEnterpriseCodingAgentPolicy': {
		description:
			'Remove organizations from the enterprise coding agent policy. Disables Copilot cloud agent for the specified organizations within the enterprise. GitHub App permission: enterprise_ai_controls (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilot.setCopilotCodingAgentPermissionsOrganization': {
		description:
			'Set Copilot cloud agent permissions for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'write',
	},
	'copilot.setCopilotCodingAgentSelectedRepositoriesForOrganization': {
		description:
			'Set selected repositories for Copilot cloud agent in an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'write',
	},
	'copilot.setCopilotContentExclusionForOrganization': {
		description:
			'Set Copilot content exclusion rules for an organization. > [!NOTE] > This endpoint is in public preview and is subject to change. GitHub App permission: org_copilot_content_exclusion (write).',
		riskLevel: 'write',
	},
	'copilot.setCopilotTeamCustomizations': {
		description:
			'Set Copilot customizations for a team. Replaces the entire GitHub-managed Copilot customization document for an organization team, creating it on the first write. The request body is the customization document itself. Include every plugin assignment and marketplace you want to keep. Entries omitted from the request are removed from the stored document; this endpoint does not merge changes with existing... GitHub App permission: organization_copilot_agent_settings (write).',
		riskLevel: 'write',
	},
	'copilot.setEnterpriseCodeReviewPolicy': {
		description:
			'Set the Copilot code review policy for an enterprise. Sets the configured Copilot code review policy for an enterprise, using the same asynchronous propagation and notifications as enterprise settings. Policies that depend on Copilot code review keep their values. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilot.setEnterpriseCodingAgentPolicy': {
		description:
			'Set the coding agent policy for an enterprise. Sets the policy for Copilot cloud agent usage across an enterprise. GitHub App permission: enterprise_ai_controls (write).',
		riskLevel: 'write',
	},
	'copilot.setOrganizationCodeReviewPolicy': {
		description:
			'Set the Copilot code review policy for an organization. Sets the Copilot code review policy for an organization, using the same user settings propagation and notifications as organization settings. Policies that depend on Copilot code review keep their values. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilot.setOrganizationCodeReviewRunner': {
		description:
			'Set the Copilot code review runner configuration for an organization. Sets the runner configuration that Copilot code review uses for an organization. After a successful update, Copilot code review uses its own runner configuration and `configured_by` is `code_review`. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilot.updateOrganizationCodeReviewSettings': {
		description:
			"Update Copilot code review settings for an organization. Updates the Copilot code review settings for an organization. Omitted settings are not changed. Set `default_review_effort` to `inherit` to clear the organization's value so repositories use the inherited default again. Changes use the same audit logging and telemetry as organization settings. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'write',
	},
	'copilot.updateRepositoryCodeReviewSettings': {
		description:
			'Update Copilot code review settings for a repository. Updates the Copilot code review settings for a repository. These settings tune how Copilot code review reviews pull requests in the repository. They do not enable Copilot code review, and they can be stored while an enterprise or organization policy disables Copilot code review. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.addCollaboratorForOrg': {
		description:
			'Add a collaborator to an organization Copilot Space. Adds a collaborator (user or team) to a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators. GitHub App permission: organization_copilot_seat_management (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.addCollaboratorForUser': {
		description:
			'Add a collaborator to a Copilot Space for a user. Adds a collaborator to a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilotSpaces.createForOrg': {
		description:
			'Create an organization Copilot Space. Creates a new Copilot Space owned by an organization. The authenticated user must have permissions to create spaces in the organization. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.createForUser': {
		description:
			'Create a Copilot Space for a user. Creates a new Copilot Space owned by a user. Only the authenticated user can create spaces for their own account. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilotSpaces.createResourceForOrg': {
		description:
			'Create a resource for an organization Copilot Space. Creates a new resource in a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.createResourceForUser': {
		description:
			'Create a resource for a Copilot Space for a user. Creates a new resource in a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilotSpaces.deleteForOrg': {
		description:
			'Delete an organization Copilot Space. Deletes a Copilot Space owned by an organization. The authenticated user must have permissions to delete spaces in the organization. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.deleteForUser': {
		description:
			'Delete a Copilot Space for a user. Deletes a Copilot Space owned by a user. The authenticated user must be the owner of the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.deleteResourceForOrg': {
		description:
			'Delete a resource from an organization Copilot Space. Deletes a resource from a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.deleteResourceForUser': {
		description:
			'Delete a resource from a Copilot Space for a user. Deletes a resource from a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.getForOrg': {
		description:
			'Get an organization Copilot Space. Gets details about a specific Copilot Space owned by an organization. The authenticated user must have read access to the Space. GitHub App permission: organization_copilot_spaces (read).',
		riskLevel: 'read',
	},
	'copilotSpaces.getForUser': {
		description:
			'Get a Copilot Space for a user. Gets details about a specific Copilot Space owned by a user. The authenticated user must have read access to the Space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilotSpaces.getResourceForOrg': {
		description:
			'Get a resource for an organization Copilot Space. Gets a specific resource attached to a Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view the space. GitHub App permission: organization_copilot_spaces (read).',
		riskLevel: 'read',
	},
	'copilotSpaces.getResourceForUser': {
		description:
			'Get a resource for a Copilot Space for a user. Gets a specific resource attached to a Copilot Space owned by a user. The authenticated user must have appropriate permissions to view the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilotSpaces.listCollaboratorsForOrg': {
		description:
			'List collaborators for an organization Copilot Space. Lists all collaborators for a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view collaborators. GitHub App permission: organization_copilot_seat_management (read).',
		riskLevel: 'read',
	},
	'copilotSpaces.listCollaboratorsForUser': {
		description:
			'List collaborators for a Copilot Space for a user. Lists all collaborators for a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilotSpaces.listForOrg': {
		description:
			"List organization Copilot Spaces. Lists Copilot Spaces owned by an organization. The authenticated user must have read access to the organization's Copilot Spaces. GitHub App permission: organization_copilot_spaces (read).",
		riskLevel: 'read',
	},
	'copilotSpaces.listForUser': {
		description:
			"List Copilot Spaces for a user. Lists Copilot Spaces owned by a user. The authenticated user must have read access to the user's Copilot Spaces. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'copilotSpaces.listResourcesForOrg': {
		description:
			'List resources for an organization Copilot Space. Lists all resources attached to a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to view the space. GitHub App permission: organization_copilot_spaces (read).',
		riskLevel: 'read',
	},
	'copilotSpaces.listResourcesForUser': {
		description:
			'List resources for a Copilot Space for a user. Lists all resources attached to a specific Copilot Space owned by a user. The authenticated user must have appropriate permissions to view the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'copilotSpaces.removeCollaboratorForOrg': {
		description:
			'Remove a collaborator from an organization Copilot Space. Removes a collaborator from a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators. GitHub App permission: organization_copilot_seat_management (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.removeCollaboratorForUser': {
		description:
			'Remove a collaborator from a Copilot Space for a user. Removes a collaborator from a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'copilotSpaces.updateCollaboratorForOrg': {
		description:
			'Set a collaborator role for an organization Copilot Space. Updates the role of a collaborator for a specific Copilot Space owned by an organization. The authenticated user must have appropriate permissions to manage collaborators. GitHub App permission: organization_copilot_seat_management (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.updateCollaboratorForUser': {
		description:
			'Set a collaborator role for a Copilot Space for a user. Updates the role of a collaborator for a specific Copilot Space owned by a user. The authenticated user must be the owner of the space or have admin access to the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilotSpaces.updateForOrg': {
		description:
			'Set an organization Copilot Space. Updates a Copilot Space owned by an organization. The authenticated user must have permissions to update spaces in the organization. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.updateForUser': {
		description:
			'Set a Copilot Space for a user. Updates a Copilot Space owned by a user. Only the authenticated user can update spaces for their own account. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'copilotSpaces.updateResourceForOrg': {
		description:
			'Set a resource for an organization Copilot Space. Updates the metadata of a resource in a specific Copilot Space owned by an organization. The authenticated user must have write permissions on the space. GitHub App permission: organization_copilot_spaces (write).',
		riskLevel: 'write',
	},
	'copilotSpaces.updateResourceForUser': {
		description:
			'Set a resource for a Copilot Space for a user. Updates the metadata of a resource in a specific Copilot Space owned by a user. The authenticated user must have write permissions on the space. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'credentials.revoke': {
		description:
			'Revoke a list of credentials. Submit a list of credentials to be revoked. This endpoint is intended to revoke credentials the caller does not own and may have found exposed on GitHub.com or elsewhere. It can also be used for credentials associated with an old user account that you no longer have access to. Credential owners will be notified of the revocation. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'dependabot.addSelectedRepoToOrgSecret': {
		description:
			'Add selected repository to an organization secret. Adds a repository to an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/dependabot/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_dependabot_secrets (write).',
		riskLevel: 'write',
	},
	'dependabot.createOrUpdateOrgSecret': {
		description:
			'Create or update an organization secret. Creates or updates an organization secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: organization_dependabot_secrets (write).',
		riskLevel: 'write',
	},
	'dependabot.createOrUpdateRepoSecret': {
		description:
			'Create or update a repository secret. Creates or updates a repository secret with an encrypted value. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." GitHub App permission: dependabot_secrets (write).',
		riskLevel: 'write',
	},
	'dependabot.deleteOrgSecret': {
		description:
			'Delete an organization secret. Deletes a secret in an organization using the secret name. GitHub App permission: organization_dependabot_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'dependabot.deleteRepoSecret': {
		description:
			'Delete a repository secret. Deletes a secret in a repository using the secret name. GitHub App permission: dependabot_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'dependabot.getAlert': {
		description:
			'Get a Dependabot alert. OAuth app tokens and personal access tokens (classic) need the `security_events` scope to use this endpoint. If this endpoint is only used with public repositories, the token can use the `public_repo` scope instead. GitHub App permission: vulnerability_alerts (read).',
		riskLevel: 'read',
	},
	'dependabot.getOrgPublicKey': {
		description:
			'Get an organization public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: organization_dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.getOrgSecret': {
		description:
			'Get an organization secret. Gets a single organization secret without revealing its encrypted value. GitHub App permission: organization_dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.getRepoPublicKey': {
		description:
			'Get a repository public key. Gets your public key, which you need to encrypt secrets. You need to encrypt a secret before you can create or update secrets. Anyone with read access to the repository can use this endpoint. GitHub App permission: dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.getRepoSecret': {
		description:
			'Get a repository secret. Gets a single repository secret without revealing its encrypted value. GitHub App permission: dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.getRepositoryRunnerSettings': {
		description:
			"Get repository Dependabot runner settings. Gets the runner Dependabot uses for this repository: standard GitHub-hosted runners, or labeled runners with their labels and optional runner group. The response matches the repository's code security settings page. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'dependabot.listAlertsForEnterprise': {
		description:
			'List Dependabot alerts for an enterprise. Lists Dependabot alerts for repositories that are owned by the specified enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'dependabot.listAlertsForOrg': {
		description:
			'List Dependabot alerts for an organization. Lists Dependabot alerts for an organization. GitHub App permission: vulnerability_alerts (read).',
		riskLevel: 'read',
	},
	'dependabot.listAlertsForRepo': {
		description:
			'List Dependabot alerts for a repository. OAuth app tokens and personal access tokens (classic) need the `security_events` scope to use this endpoint. If this endpoint is only used with public repositories, the token can use the `public_repo` scope instead. GitHub App permission: vulnerability_alerts (read).',
		riskLevel: 'read',
	},
	'dependabot.listOrgSecrets': {
		description:
			'List organization secrets. Lists all secrets available in an organization without revealing their encrypted values. GitHub App permission: organization_dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.listRepoSecrets': {
		description:
			'List repository secrets. Lists all secrets available in a repository without revealing their encrypted values. GitHub App permission: dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.listSelectedReposForOrgSecret': {
		description:
			'List selected repositories for an organization secret. Lists all repositories that have been selected when the `visibility` for repository access to a secret is set to `selected`. GitHub App permission: organization_dependabot_secrets (read).',
		riskLevel: 'read',
	},
	'dependabot.removeSelectedRepoFromOrgSecret': {
		description:
			'Remove selected repository from an organization secret. Removes a repository from an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/dependabot/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_dependabot_secrets (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'dependabot.repositoryAccessForEnterprise': {
		description:
			'Lists the repositories Dependabot can access in an enterprise. Lists repositories that enterprise admins have allowed Dependabot to access when updating dependencies across organizations in the enterprise. GitHub App permission: enterprise_security_products (read).',
		riskLevel: 'read',
	},
	'dependabot.repositoryAccessForOrg': {
		description:
			'Lists the repositories Dependabot can access in an organization. Lists repositories that organization admins have allowed Dependabot to access when updating dependencies. > [!NOTE] > This operation supports both server-to-server and user-to-server access. Unauthorized users will not see the existence of this endpoint. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'dependabot.setRepositoryAccessDefaultLevel': {
		description:
			"Set the default repository access level for Dependabot. Sets the default level of repository access Dependabot will have while performing an update. Available values are: - 'public' - Dependabot will only have access to public repositories, unless access is explicitly granted to non-public repositories. - 'internal' - Dependabot will only have access to public and internal repositories, unless access is... GitHub App permission: organization_administration (write).",
		riskLevel: 'write',
	},
	'dependabot.setRepositoryAccessDefaultLevelForEnterprise': {
		description:
			"Set the default repository access level for Dependabot in an enterprise. Sets the default level of repository access Dependabot will have while performing an update across organizations in the enterprise. Available values are: - 'public' - Dependabot will only have access to public repositories, unless access is explicitly granted to non-public repositories. - 'internal' - Dependabot will only have access to... GitHub App permission: enterprise_security_products (write).",
		riskLevel: 'write',
	},
	'dependabot.setRepositoryRunnerSettings': {
		description:
			"Set repository Dependabot runner settings. Sets the runner Dependabot uses for this repository. This is the same setting as on the repository's code security settings page. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'dependabot.setSelectedReposForOrgSecret': {
		description:
			'Set selected repositories for an organization secret. Replaces all repositories for an organization secret when the `visibility` for repository access is set to `selected`. The visibility is set when you [Create or update an organization secret](https://docs.github.com/rest/dependabot/secrets#create-or-update-an-organization-secret). GitHub App permission: organization_dependabot_secrets (write).',
		riskLevel: 'write',
	},
	'dependabot.updateAlert': {
		description:
			'Update a Dependabot alert. The authenticated user must have access to security alerts for the repository to use this endpoint. For more information, see "[Granting access to security alerts](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository#granting-access-to-security-alerts)." GitHub App permission: vulnerability_alerts (write).',
		riskLevel: 'write',
	},
	'dependabot.updateRepositoryAccessForEnterprise': {
		description:
			"Updates Dependabot's repository access list for an enterprise. Updates repositories according to the list of repositories that enterprise admins have given Dependabot access to when they've updated dependencies across organizations in the enterprise. GitHub App permission: enterprise_security_products (write).",
		riskLevel: 'write',
	},
	'dependabot.updateRepositoryAccessForOrg': {
		description:
			"Updates Dependabot's repository access list for an organization. Updates repositories according to the list of repositories that organization admins have given Dependabot access to when they've updated dependencies. GitHub App permission: organization_administration (write).",
		riskLevel: 'write',
	},
	'dependencyGraph.createRepositorySnapshot': {
		description:
			"Create a snapshot of dependencies for a repository. Create a new snapshot of a repository's dependencies. GitHub App permission: contents (write).",
		riskLevel: 'write',
	},
	'dependencyGraph.diffRange': {
		description:
			'Get a diff of the dependencies between commits. Gets the diff of the dependency changes between two commits of a repository, based on the changes to the dependency manifests made in those commits. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'dependencyGraph.fetchSbomReport': {
		description:
			'Fetch a software bill of materials (SBOM) for a repository. Fetches a previously generated software bill of materials (SBOM) for a repository. When the SBOM is ready, the response is a 302 redirect to a temporary download URL for the SBOM in SPDX JSON format. The generated SBOM report may be retained for up to one week from the original request. The temporary download URL returned by this endpoint expires... GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'dependencyGraph.generateSbomReport': {
		description:
			'Request generation of a software bill of materials (SBOM) for a repository. Triggers a job to generate a software bill of materials (SBOM) for a repository in SPDX JSON format. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'emojis.get': {
		description: 'Get emojis. Lists all the emojis available to use on GitHub.',
		riskLevel: 'read',
	},
	'gists.checkIsStarred': {
		description: 'Check if a gist is starred.',
		riskLevel: 'read',
	},
	'gists.create': {
		description:
			'Create a gist. Allows you to add a new gist with one or more files. GitHub App permission: gists (write).',
		riskLevel: 'write',
	},
	'gists.createComment': {
		description:
			'Create a gist comment. Creates a comment on a gist. GitHub App permission: gists (write).',
		riskLevel: 'write',
	},
	'gists.delete': {
		description: 'Delete a gist. GitHub App permission: gists (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'gists.deleteComment': {
		description: 'Delete a gist comment. GitHub App permission: gists (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'gists.fork': {
		description: 'Fork a gist. GitHub App permission: gists (write).',
		riskLevel: 'write',
	},
	'gists.get': {
		description: 'Get a gist. Gets a specified gist.',
		riskLevel: 'read',
	},
	'gists.getComment': {
		description: 'Get a gist comment. Gets a comment on a gist.',
		riskLevel: 'read',
	},
	'gists.getRevision': {
		description: 'Get a gist revision. Gets a specified gist revision.',
		riskLevel: 'read',
	},
	'gists.list': {
		description:
			"List gists for the authenticated user. Lists the authenticated user's gists or if called anonymously, this endpoint returns all public gists:",
		riskLevel: 'read',
	},
	'gists.listComments': {
		description: 'List gist comments. Lists the comments on a gist.',
		riskLevel: 'read',
	},
	'gists.listCommits': { description: 'List gist commits.', riskLevel: 'read' },
	'gists.listForUser': {
		description:
			'List gists for a user. Lists public gists for the specified user:',
		riskLevel: 'read',
	},
	'gists.listForks': { description: 'List gist forks.', riskLevel: 'read' },
	'gists.listPublic': {
		description:
			'List public gists. List public gists sorted by most recently updated to least recently updated.',
		riskLevel: 'read',
	},
	'gists.listStarred': {
		description:
			"List starred gists. List the authenticated user's starred gists:",
		riskLevel: 'read',
	},
	'gists.star': {
		description:
			'Star a gist. Note that you\'ll need to set `Content-Length` to zero when calling out to this endpoint. For more information, see "[HTTP method](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#http-method)." GitHub App permission: gists (write).',
		riskLevel: 'write',
	},
	'gists.unstar': {
		description: 'Unstar a gist. GitHub App permission: gists (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'gists.update': {
		description:
			"Update a gist. Allows you to update a gist's description and to update, delete, or rename gist files. Files from the previous version of the gist that aren't explicitly changed during an edit are unchanged. GitHub App permission: gists (write).",
		riskLevel: 'write',
	},
	'gists.updateComment': {
		description:
			'Update a gist comment. Updates a comment on a gist. GitHub App permission: gists (write).',
		riskLevel: 'write',
	},
	'git.createBlob': {
		description: 'Create a blob. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'git.createCommit': {
		description:
			'Create a commit. Creates a new Git [commit object](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects). GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'git.createRef': {
		description:
			'Create a reference. Creates a reference for your repository. You are unable to create new references for empty repositories, even if the commit object ID used exists. Empty repositories are repositories without branches. GitHub App permission: contents (write), workflows (write).',
		riskLevel: 'write',
	},
	'git.createTag': {
		description:
			'Create a tag object. Note that creating a tag object does not create the reference that makes a tag in Git. If you want to create an annotated tag in Git, you have to do this call to create the tag object, and then [create](https://docs.github.com/rest/git/refs#create-a-reference) the `refs/tags/[tag]` reference. If you want to create a lightweight tag, you only have to... GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'git.createTree': {
		description:
			'Create a tree. The tree creation API accepts nested entries. If you specify both a tree and a nested path modifying that tree, this endpoint will overwrite the contents of the tree with the new path contents, and create a new tree structure. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'git.deleteRef': {
		description:
			'Delete a reference. Deletes the provided reference. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'git.getBlob': {
		description:
			'Get a blob. The `content` in the response will always be Base64 encoded. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'git.getCommit': {
		description:
			'Get a commit object. Gets a Git [commit object](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects). GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'git.getRef': {
		description:
			"Get a reference. Returns a single reference from your Git database. The `:ref` in the URL must be formatted as `heads/` for branches and `tags/` for tags. If the `:ref` doesn't match an existing ref, a `404` is returned. GitHub App permission: contents (read).",
		riskLevel: 'read',
	},
	'git.getTag': {
		description:
			'Get a tag. **Signature verification object** GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'git.getTree': {
		description:
			'Get a tree. Returns a single tree using the SHA1 value or ref name for that tree. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'git.listMatchingRefs': {
		description:
			"List matching references. Returns an array of references from your Git database that match the supplied name. The `:ref` in the URL must be formatted as `heads/` for branches and `tags/` for tags. If the `:ref` doesn't exist in the repository, but existing refs start with `:ref`, they will be returned as an array. GitHub App permission: contents (read).",
		riskLevel: 'read',
	},
	'git.updateRef': {
		description:
			'Update a reference. Updates the provided reference to point to a new SHA. For more information, see "[Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References)" in the Git documentation. GitHub App permission: contents (write), workflows (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'gitignore.getAllTemplates': {
		description:
			'Get all gitignore templates. List all templates available to pass as an option when [creating a repository](https://docs.github.com/rest/repos/repos#create-a-repository-for-the-authenticated-user).',
		riskLevel: 'read',
	},
	'gitignore.getTemplate': {
		description:
			'Get a gitignore template. Get the content of a gitignore template.',
		riskLevel: 'read',
	},
	'hostedCompute.createNetworkConfigurationForOrg': {
		description:
			'Create a hosted compute network configuration for an organization. Creates a hosted compute network configuration for an organization. GitHub App permission: organization_network_configurations (write).',
		riskLevel: 'write',
	},
	'hostedCompute.deleteNetworkConfigurationFromOrg': {
		description:
			'Delete a hosted compute network configuration from an organization. Deletes a hosted compute network configuration from an organization. GitHub App permission: organization_network_configurations (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'hostedCompute.getNetworkConfigurationForOrg': {
		description:
			'Get a hosted compute network configuration for an organization. Gets a hosted compute network configuration configured in an organization. GitHub App permission: organization_network_configurations (read).',
		riskLevel: 'read',
	},
	'hostedCompute.getNetworkSettingsForOrg': {
		description:
			'Get a hosted compute network settings resource for an organization. Gets a hosted compute network settings resource configured for an organization. GitHub App permission: organization_network_configurations (read).',
		riskLevel: 'read',
	},
	'hostedCompute.listNetworkConfigurationsForOrg': {
		description:
			'List hosted compute network configurations for an organization. Lists all hosted compute network configurations configured in an organization. GitHub App permission: organization_network_configurations (read).',
		riskLevel: 'read',
	},
	'hostedCompute.updateNetworkConfigurationForOrg': {
		description:
			'Update a hosted compute network configuration for an organization. Updates a hosted compute network configuration for an organization. GitHub App permission: organization_network_configurations (write).',
		riskLevel: 'write',
	},
	'interactions.getPullRequestBypassListForRepo': {
		description:
			'Get pull request creation cap bypass list for a repository. Lists the users that are on the pull request creation cap bypass list for a repository. Users on this list can create pull requests regardless of any configured pull request creation cap. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'interactions.getPullRequestCreationCapForOrg': {
		description:
			'Get pull request creation cap for an org. Gets the pull request creation cap configuration for an organization. The cap limits the total number of open pull requests a user can have across all public repositories in the organization at one time. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'interactions.getPullRequestCreationCapForRepo': {
		description:
			'Get pull request creation cap for a repository. Gets the pull request creation cap configuration for a repository. The cap limits the number of open pull requests a user can have at one time. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'interactions.getRestrictionsForAuthenticatedUser': {
		description:
			'Get interaction restrictions for your public repositories. Shows which type of GitHub user can interact with your public repositories and when the restriction expires. GitHub App permission: interaction_limits (read).',
		riskLevel: 'read',
	},
	'interactions.getRestrictionsForOrg': {
		description:
			'Get interaction restrictions for an organization. Shows which type of GitHub user can interact with this organization and when the restriction expires. If there is no restrictions, you will see an empty response. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'interactions.getRestrictionsForRepo': {
		description:
			'Get interaction restrictions for a repository. Shows which type of GitHub user can interact with this repository and when the restriction expires. If there are no restrictions, you will see an empty response. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'interactions.removePullRequestBypassListForRepo': {
		description:
			'Remove users from the pull request creation cap bypass list for a repository. Removes users from the pull request creation cap bypass list for a repository. Removed users will be subject to any configured pull request creation cap. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'interactions.removeRestrictionsForAuthenticatedUser': {
		description:
			'Remove interaction restrictions from your public repositories. Removes any interaction restrictions from your public repositories. GitHub App permission: interaction_limits (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'interactions.removeRestrictionsForOrg': {
		description:
			'Remove interaction restrictions for an organization. Removes all interaction restrictions from public repositories in the given organization. You must be an organization owner to remove restrictions. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'interactions.removeRestrictionsForRepo': {
		description:
			'Remove interaction restrictions for a repository. Removes all interaction restrictions from the given repository. You must have owner or admin access to remove restrictions. If the interaction limit is set for the user or organization that owns this repository, you will receive a `409 Conflict` response and will not be able to use this endpoint to change the interaction limit for a single repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'interactions.setPullRequestBypassListForRepo': {
		description:
			'Add users to the pull request creation cap bypass list for a repository. Adds users to the pull request creation cap bypass list for a repository. Users on this list can create pull requests regardless of any configured pull request creation cap. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'interactions.setRestrictionsForAuthenticatedUser': {
		description:
			'Set interaction restrictions for your public repositories. Temporarily restricts which type of GitHub user can interact with your public repositories. Setting the interaction limit at the user level will overwrite any interaction limits that are set for individual repositories owned by the user. GitHub App permission: interaction_limits (write).',
		riskLevel: 'write',
	},
	'interactions.setRestrictionsForOrg': {
		description:
			'Set interaction restrictions for an organization. Temporarily restricts interactions to a certain type of GitHub user in any public repository in the given organization. You must be an organization owner to set these restrictions. Setting the interaction limit at the organization level will overwrite any interaction limits that are set for individual repositories owned by the organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'interactions.setRestrictionsForRepo': {
		description:
			'Set interaction restrictions for a repository. Temporarily restricts interactions to a certain type of GitHub user within the given repository. You must have owner or admin access to set these restrictions. If an interaction limit is set for the user or organization that owns this repository, you will receive a `409 Conflict` response and will not be able to use this endpoint to change the interaction limit for a... GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'interactions.updatePullRequestCreationCapForOrg': {
		description:
			'Update pull request creation cap for an org. Updates the pull request creation cap for an organization. The cap limits the total number of open pull requests a user can have across all public repositories in the organization at one time. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'interactions.updatePullRequestCreationCapForRepo': {
		description:
			'Update pull request creation cap for a repository. Updates the pull request creation cap for a repository. The cap limits the number of open pull requests a user can have at one time. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'issues.addAssignees': {
		description:
			'Add assignees to an issue. Adds up to 10 assignees to an issue. Users already assigned to an issue are not replaced. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.addBlockedByDependency': {
		description:
			"Add a dependency an issue is blocked by. You can use the REST API to add a 'blocked by' relationship to an issue. GitHub App permission: issues (write).",
		riskLevel: 'write',
	},
	'issues.addIssueFieldValues': {
		description:
			"Add issue field values to an issue. Add custom field values to an issue. You can set values for issue fields that have been defined for the repository's owner. Adding an empty array will clear all existing field values for the issue. GitHub App permission: issues (write), pull_requests (write).",
		riskLevel: 'write',
	},
	'issues.addLabels': {
		description:
			'Add labels to an issue. Adds labels to an issue. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.addRelatesTo': {
		description:
			'Add a related issue. You can use the REST API to mark an issue as related to another issue. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.addSubIssue': {
		description:
			'Add sub-issue. You can use the REST API to add sub-issues to issues. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.approveSuggestion': {
		description:
			'Approve an issue suggestion. Approves a pending suggestion on an issue. Applies the proposed change (creating the corresponding timeline event), transitions the suggestion to `approved`, and dismisses any competing pending suggestions for the same change. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.checkUserCanBeAssigned': {
		description:
			'Check if a user can be assigned. Checks if a user has permission to be assigned to an issue in this repository. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.checkUserCanBeAssignedToIssue': {
		description:
			'Check if a user can be assigned to a issue. Checks if a user has permission to be assigned to a specific issue. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.createIssueArtifact': {
		description:
			'Create an issue artifact. Creates an artifact attached to an issue. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.createLabel': {
		description:
			'Create a label. Creates a label for the specified repository with the given name and color. The name and color parameters are required. The color must be a valid [hexadecimal color code](http://www.color-hex.com/). GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.createMilestone': {
		description:
			'Create a milestone. Creates a milestone. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.deleteIssueArtifact': {
		description:
			'Delete an issue artifact. Permanently deletes an artifact attached to an issue. GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.deleteIssueFieldValue': {
		description:
			'Delete an issue field value from an issue. Remove a specific custom field value from an issue. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.deleteLabel': {
		description:
			'Delete a label. Deletes a label using the given label name. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.deleteMilestone': {
		description:
			'Delete a milestone. Deletes a milestone using the given milestone number. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.dismissSuggestion': {
		description:
			'Dismiss an issue suggestion. Dismisses a pending suggestion on an issue. Transitions the suggestion to `dismissed` without applying any change or creating a timeline event. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.getEvent': {
		description:
			'Get an issue event. Gets a single event by the event id. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.getIssueArtifact': {
		description:
			'Get an issue artifact. Returns an artifact attached to an issue by its per-issue artifact number, along with its version history ordered from newest to oldest. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.getLabel': {
		description:
			'Get a label. Gets a label using the given name. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.getMilestone': {
		description:
			'Get a milestone. Gets a milestone using the given milestone number. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.getParent': {
		description:
			'Get parent issue. You can use the REST API to get the parent issue of a sub-issue. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listAcrossRepositories': {
		description:
			'List issues assigned to the authenticated user. List issues assigned to the authenticated user across all visible repositories including owned repositories, member repositories, and organization repositories. You can use the `filter` query parameter to fetch issues that are not necessarily assigned to you.',
		riskLevel: 'read',
	},
	'issues.listAssignees': {
		description:
			'List assignees. Lists the [available assignees](https://docs.github.com/articles/assigning-issues-and-pull-requests-to-other-github-users/) for issues in a repository. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listDependenciesBlockedBy': {
		description:
			'List dependencies an issue is blocked by. You can use the REST API to list the dependencies an issue is blocked by. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listDependenciesBlocking': {
		description:
			'List dependencies an issue is blocking. You can use the REST API to list the dependencies an issue is blocking. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listEvents': {
		description:
			'List issue events. Lists all events for an issue. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listEventsForRepo': {
		description:
			'List issue events for a repository. Lists events for a repository. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listEventsForTimeline': {
		description:
			'List timeline events for an issue. List all timeline events for an issue. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listForOrg': {
		description:
			'List organization issues assigned to the authenticated user. List issues in an organization assigned to the authenticated user.',
		riskLevel: 'read',
	},
	'issues.listIssueArtifacts': {
		description:
			'List issue artifacts. Lists artifacts attached to an issue. Results are ordered by artifact number. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listIssueFieldValuesForIssue': {
		description:
			'List issue field values for an issue. Lists all issue field values for an issue. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listLabelsForMilestone': {
		description:
			'List labels for issues in a milestone. Lists labels for issues in a milestone. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listLabelsForRepo': {
		description:
			'List labels for a repository. Lists all labels for a repository. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listLabelsOnIssue': {
		description:
			'List labels for an issue. Lists all labels for an issue. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listMilestones': {
		description:
			'List milestones. Lists milestones for a repository. GitHub App permission: issues (read), pull_requests (read).',
		riskLevel: 'read',
	},
	'issues.listRelatesTo': {
		description:
			'List issues related to an issue. You can use the REST API to list the issues that are related to an issue. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listSubIssues': {
		description:
			'List sub-issues. You can use the REST API to list the sub-issues on an issue. GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'issues.listSuggestions': {
		description:
			"List issue suggestions. Lists the suggestions on an issue. A suggestion is an agent-proposed change to an issue's type, labels, fields, assignees, or closed state that a maintainer can approve or dismiss. GitHub App permission: issues (read), pull_requests (read).",
		riskLevel: 'read',
	},
	'issues.lock': {
		description:
			"Lock an issue. Users with push access can lock an issue or pull request's conversation. GitHub App permission: issues (write), pull_requests (write).",
		riskLevel: 'write',
	},
	'issues.pinComment': {
		description:
			'Pin an issue comment. You can use the REST API to pin comments on issues. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.removeAllLabels': {
		description:
			'Remove all labels from an issue. Removes all labels from an issue. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.removeAssignees': {
		description:
			'Remove assignees from an issue. Removes one or more assignees from an issue. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.removeDependencyBlockedBy': {
		description:
			'Remove dependency an issue is blocked by. You can use the REST API to remove a dependency that an issue is blocked by. GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.removeLabel': {
		description:
			'Remove a label from an issue. Removes the specified label from the issue, and returns the remaining labels on the issue. This endpoint returns a `404 Not Found` status if the label does not exist. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.removeRelatesTo': {
		description:
			"Remove a related issue. You can use the REST API to remove a 'relates to' relationship between two issues. GitHub App permission: issues (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.removeSubIssue': {
		description:
			'Remove sub-issue. You can use the REST API to remove a sub-issue from an issue. Removing content too quickly using this endpoint may result in secondary rate limiting. For more information, see "[Rate limits for the API](https://docs.github.com/rest/using-the-rest-api/rate-limits-for-the-rest-api#about-secondary-rate-limits)" and "[Best practices for using the REST... GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.reprioritizeSubIssue': {
		description:
			'Reprioritize sub-issue. You can use the REST API to reprioritize a sub-issue to a different position in the parent list. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.setIssueFieldValues': {
		description:
			"Set issue field values for an issue. Set custom field values for an issue, replacing any existing values. You can set values for issue fields that have been defined for the repository's owner. GitHub App permission: issues (write), pull_requests (write).",
		riskLevel: 'write',
	},
	'issues.setLabels': {
		description:
			'Set labels for an issue. Removes any previous labels and sets the new labels for an issue. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.unlock': {
		description:
			"Unlock an issue. Users with push access can unlock an issue's conversation. GitHub App permission: issues (write), pull_requests (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.unpinComment': {
		description:
			'Unpin an issue comment. You can use the REST API to unpin comments on issues. GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.updateIssueArtifact': {
		description:
			'Update an issue artifact. Updates the name, body, or both for an artifact attached to an issue. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'issues.updateLabel': {
		description:
			'Update a label. Updates a label using the given label name. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'issues.updateMilestone': {
		description:
			'Update a milestone. GitHub App permission: issues (write), pull_requests (write).',
		riskLevel: 'write',
	},
	'licenses.get': {
		description:
			'Get a license. Gets information about a specific license. For more information, see "[Licensing a repository ](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)."',
		riskLevel: 'read',
	},
	'licenses.getAllCommonlyUsed': {
		description:
			'Get all commonly used licenses. Lists the most commonly used licenses on GitHub. For more information, see "[Licensing a repository ](https://docs.github.com/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)."',
		riskLevel: 'read',
	},
	'licenses.getForRepo': {
		description:
			"Get the license for a repository. This method returns the contents of the repository's license file, if one is detected. GitHub App permission: metadata (read).",
		riskLevel: 'read',
	},
	'markdown.render': {
		description:
			'Render a Markdown document. Depending on what is rendered in the Markdown, you may need to provide additional token scopes for labels, such as `issues:read` or `pull_requests:read`. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'markdown.renderRaw': {
		description:
			'Render a Markdown document in raw mode. You must send Markdown as plain text (using a `Content-Type` header of `text/plain` or `text/x-markdown`) to this endpoint, rather than using JSON format. In raw mode, [GitHub Flavored Markdown](https://github.github.com/gfm/) is not supported and Markdown will be rendered in plain format like a README.md file. Markdown content must be 400 KB or less.',
		riskLevel: 'read',
	},
	'meta.get': {
		description:
			'Get GitHub meta information. Returns meta information about GitHub, including a list of GitHub\'s IP addresses. For more information, see "[About GitHub\'s IP addresses](https://docs.github.com/articles/about-github-s-ip-addresses/)."',
		riskLevel: 'read',
	},
	'meta.getAllVersions': {
		description: 'Get all API versions. Get all supported GitHub API versions.',
		riskLevel: 'read',
	},
	'meta.getOctocat': {
		description: 'Get Octocat. Get the octocat as ASCII art',
		riskLevel: 'read',
	},
	'meta.getZen': {
		description:
			'Get the Zen of GitHub. Get a random sentence from the Zen of GitHub',
		riskLevel: 'read',
	},
	'meta.root': {
		description:
			"GitHub API Root. Get Hypermedia links to resources accessible in GitHub's REST API",
		riskLevel: 'read',
	},
	'migrations.deleteArchiveForAuthenticatedUser': {
		description:
			'Delete a user migration archive. Deletes a previous migration archive. Downloadable migration archives are automatically deleted after seven days. Migration metadata, which is returned in the [List user migrations](https://docs.github.com/rest/migrations/users#list-user-migrations) and [Get a user migration status](https://docs.github.com/rest/migrations/users#get-a-user-migration-status) endpoints, will continue... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'migrations.deleteArchiveForOrg': {
		description:
			'Delete an organization migration archive. Deletes a previous migration archive. Migration archives are automatically deleted after seven days. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'migrations.downloadArchiveForOrg': {
		description:
			'Download an organization migration archive. Fetches the URL to a migration archive. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.getArchiveForAuthenticatedUser': {
		description:
			'Download a user migration archive. Fetches the URL to download the migration archive as a `tar.gz` file. Depending on the resources your repository uses, the migration archive can contain JSON files with data for these objects: Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.getStatusForAuthenticatedUser': {
		description:
			'Get a user migration status. Fetches a single user migration. The response includes the `state` of the migration, which can be one of the following values: Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.getStatusForOrg': {
		description:
			'Get an organization migration status. Fetches the status of a migration. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.listForAuthenticatedUser': {
		description:
			'List user migrations. Lists all migrations a user has started. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.listForOrg': {
		description:
			'List organization migrations. Lists the most recent migrations, including both exports (which can be started through the REST API) and imports (which cannot be started using the REST API). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.listReposForAuthenticatedUser': {
		description:
			'List repositories for a user migration. Lists all the repositories for this user migration. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.listReposForOrg': {
		description:
			'List repositories in an organization migration. List all the repositories for this organization migration. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'migrations.startForAuthenticatedUser': {
		description:
			'Start a user migration. Initiates the generation of a user migration archive. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'migrations.startForOrg': {
		description:
			'Start an organization migration. Initiates the generation of a migration archive. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'migrations.unlockRepoForAuthenticatedUser': {
		description:
			'Unlock a user repository. Unlocks a repository. You can lock repositories when you [start a user migration](https://docs.github.com/rest/migrations/users#start-a-user-migration). Once the migration is complete you can unlock each repository to begin using it again or [delete the repository](https://docs.github.com/rest/repos/repos#delete-a-repository) if you no longer need the source data. Returns a status of... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'migrations.unlockRepoForOrg': {
		description:
			'Unlock an organization repository. Unlocks a repository that was locked for migration. You should unlock each migrated repository and [delete them](https://docs.github.com/rest/repos/repos#delete-a-repository) when the migration is complete and you no longer need the source data. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'oidc.createOidcCustomPropertyInclusionForEnterprise': {
		description:
			'Create an OIDC custom property inclusion for an enterprise. Adds a repository custom property to be included in the OIDC token for repository actions in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'oidc.createOidcCustomPropertyInclusionForOrg': {
		description:
			'Create an OIDC custom property inclusion for an organization. Adds a repository custom property to be included in the OIDC token for repository actions in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'oidc.deleteOidcCustomPropertyInclusionForEnterprise': {
		description:
			'Delete an OIDC custom property inclusion for an enterprise. Removes a repository custom property from being included in the OIDC token for repository actions in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'oidc.deleteOidcCustomPropertyInclusionForOrg': {
		description:
			'Delete an OIDC custom property inclusion for an organization. Removes a repository custom property from being included in the OIDC token for repository actions in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'oidc.getOidcCustomSubTemplateForOrg': {
		description:
			'Get the customization template for an OIDC subject claim for an organization. Gets the customization template for an OpenID Connect (OIDC) subject claim. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'oidc.listOidcCustomPropertyInclusionsForEnterprise': {
		description:
			'List OIDC custom property inclusions for an enterprise. Lists the repository custom properties that are included in the OIDC token for repository actions in an enterprise. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'oidc.listOidcCustomPropertyInclusionsForOrg': {
		description:
			'List OIDC custom property inclusions for an organization. Lists the repository custom properties that are included in the OIDC token for repository actions in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'oidc.updateOidcCustomSubTemplateForOrg': {
		description:
			'Set the customization template for an OIDC subject claim for an organization. Creates or updates the customization template for an OpenID Connect (OIDC) subject claim. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'orgs.assignTeamToOrgRole': {
		description:
			'Assign an organization role to a team. Assigns an organization role to a team in an organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'orgs.assignUserToOrgRole': {
		description:
			'Assign an organization role to a user. Assigns an organization role to a member of an organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'orgs.blockUser': {
		description:
			'Block a user from an organization. Blocks the given user on behalf of the specified organization and returns a 204. If the organization cannot block the given user a 422 is returned. GitHub App permission: organization_user_blocking (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.cancelInvitation': {
		description:
			'Cancel an organization invitation. Cancel an organization invitation. In order to cancel an organization invitation, the authenticated user must be an organization owner. GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.checkBlockedUser': {
		description:
			'Check if a user is blocked by an organization. Returns a 204 if the given user is blocked by the given organization. Returns a 404 if the organization is not blocking the user, or if the user account has been identified as spam by GitHub. GitHub App permission: organization_user_blocking (read).',
		riskLevel: 'read',
	},
	'orgs.checkMembershipForUser': {
		description:
			'Check organization membership for a user. Check if a user is, publicly or privately, a member of the organization. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.checkPublicMembershipForUser': {
		description:
			'Check public organization membership for a user. Check if the provided user is a public member of the organization. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.convertMemberToOutsideCollaborator': {
		description:
			'Convert an organization member to outside collaborator. When an organization member is converted to an outside collaborator, they\'ll only have access to the repositories that their current team membership allows. The user will no longer be a member of the organization. For more information, see "[Converting an organization member to an outside... GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.createArtifactDeploymentRecord': {
		description:
			'Create an artifact deployment record. Create or update deployment records for an artifact associated with an organization. This endpoint allows you to record information about a specific artifact, such as its name, digest, environments, cluster, and deployment. The deployment name has to be unique within a cluster (i.e a combination of logical, physical environment and cluster) as it identifies unique deployment.... GitHub App permission: artifact_metadata (write).',
		riskLevel: 'write',
	},
	'orgs.createArtifactStorageRecord': {
		description:
			'Create artifact metadata storage record. Create metadata storage records for artifacts associated with an organization. This endpoint will create a new artifact storage record on behalf of any artifact matching the provided digest and associated with a repository owned by the organization. GitHub App permission: artifact_metadata (write).',
		riskLevel: 'write',
	},
	'orgs.createClusterDeploymentRecordsJob': {
		description:
			'Create a cluster deployment records job. Create a background job to set deployment records for a given cluster. Performs validation and permission checks synchronously, returning rejected deployments immediately, then enqueues a background job for the actual deployment updates. Use the companion GET endpoint to poll for job status. GitHub App permission: artifact_metadata (write).',
		riskLevel: 'write',
	},
	'orgs.createInvitation': {
		description:
			'Create an organization invitation. Invite people to an organization by using their GitHub user ID or their email address. In order to create invitations in an organization, the authenticated user must be an organization owner. GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'orgs.createIssueField': {
		description:
			'Create issue field for an organization. Creates a new issue field for an organization. GitHub App permission: issue_fields (write).',
		riskLevel: 'write',
	},
	'orgs.createIssueType': {
		description:
			'Create issue type for an organization. Create a new issue type for an organization. GitHub App permission: issue_types (write).',
		riskLevel: 'write',
	},
	'orgs.createWebhook': {
		description:
			'Create an organization webhook. Create a hook that posts payloads in JSON format. GitHub App permission: organization_hooks (write).',
		riskLevel: 'write',
	},
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinition': {
		description:
			'Create or update a custom property for an organization. Creates a new or updates an existing custom property that is defined for an organization. GitHub App permission: organization_custom_properties (admin).',
		riskLevel: 'write',
	},
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationDefinitions': {
		description:
			'Create or update custom properties for an organization. Creates new or updates existing custom properties defined for an organization in a batch. GitHub App permission: organization_custom_properties (admin).',
		riskLevel: 'write',
	},
	'orgs.customPropertiesForReposCreateOrUpdateOrganizationValues': {
		description:
			'Create or update custom property values for organization repositories. Create new or update existing custom property values for repositories in a batch that belong to an organization. Each target repository will have its custom property values updated to match the values provided in the request. GitHub App permission: organization_custom_properties (write).',
		riskLevel: 'write',
	},
	'orgs.customPropertiesForReposDeleteOrganizationDefinition': {
		description:
			'Remove a custom property for an organization. Removes a custom property that is defined for an organization. GitHub App permission: organization_custom_properties (admin).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.customPropertiesForReposGetOrganizationDefinition': {
		description:
			'Get a custom property for an organization. Gets a custom property that is defined for an organization. Organization members can read these properties. GitHub App permission: organization_custom_properties (read).',
		riskLevel: 'read',
	},
	'orgs.customPropertiesForReposGetOrganizationDefinitions': {
		description:
			'Get all custom properties for an organization. Gets all custom properties defined for an organization. Organization members can read these properties. GitHub App permission: organization_custom_properties (read).',
		riskLevel: 'read',
	},
	'orgs.customPropertiesForReposGetOrganizationValues': {
		description:
			'List custom property values for organization repositories. Lists organization repositories with all of their custom property values. Organization members can read these properties. GitHub App permission: organization_custom_properties (read).',
		riskLevel: 'read',
	},
	'orgs.delete': {
		description:
			'Delete an organization. Deletes an organization and all its repositories. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.deleteAttestationsBulk': {
		description:
			'Delete attestations in bulk. Delete artifact attestations in bulk by either subject digests or unique ID. GitHub App permission: attestations (write).',
		riskLevel: 'write',
	},
	'orgs.deleteAttestationsById': {
		description:
			'Delete attestations by ID. Delete an artifact attestation by unique ID that is associated with a repository owned by an org. GitHub App permission: attestations (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.deleteAttestationsBySubjectDigest': {
		description:
			'Delete attestations by subject digest. Delete an artifact attestation by subject digest. GitHub App permission: attestations (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.deleteIssueField': {
		description:
			'Delete issue field for an organization. Deletes an issue field for an organization. GitHub App permission: issue_fields (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.deleteIssueType': {
		description:
			'Delete issue type for an organization. Deletes an issue type for an organization. GitHub App permission: issue_types (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.deleteWebhook': {
		description:
			'Delete an organization webhook. Delete a webhook for an organization. GitHub App permission: organization_hooks (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.disableSelectedRepositoryImmutableReleasesOrganization': {
		description:
			'Disable a selected repository for immutable releases in an organization. Removes a repository from the list of selected repositories that are enforced for immutable releases in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.enableSelectedRepositoryImmutableReleasesOrganization': {
		description:
			'Enable a selected repository for immutable releases in an organization. Adds a repository to the list of selected repositories that are enforced for immutable releases in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'orgs.externalPropertiesForReposCreateOrUpdateOrganizationValues': {
		description:
			'Create or update external custom property values for organization repositories. Create new or update existing external custom property values for repositories in a batch that belong to an organization. Each target repository will have its external custom property values updated to match the values provided in the request. GitHub App permission: organization_external_properties_for_repos (write). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'orgs.externalPropertiesForReposCreateOrUpdateValuesForOrganizationProperty':
		{
			description:
				'Create or update external custom property values for a property across organization repositories. Create new or update existing external custom property values for a single named property across repositories that belong to an organization. GitHub App permission: organization_external_properties_for_repos (write). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
			riskLevel: 'write',
		},
	'orgs.externalPropertiesForReposDeleteOrganizationValues': {
		description:
			'Remove all external custom property values for a property across all organization repositories. Removes all external custom property values for a specified property name across all repositories that belong to an organization. GitHub App permission: organization_external_properties_for_repos (write). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.externalPropertiesForReposGetOrganizationAppInstallations': {
		description:
			'Get registered app installations for external custom properties. Gets the registered GitHub App installations used to read and write external custom properties for an organization. GitHub App permission: organization_external_properties_for_repos (admin).',
		riskLevel: 'read',
	},
	'orgs.externalPropertiesForReposGetOrganizationDefinitions': {
		description:
			'Get all external custom properties for a GitHub App installation in an organization. Gets all external custom properties defined for the authenticated GitHub App installation on an organization. GitHub App permission: organization_external_properties_for_repos (read). Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'orgs.externalPropertiesForReposRegisterOrganizationAppInstallation': {
		description:
			'Register an app installation for external custom properties. Registers a GitHub App installation so it can read and write external custom properties for an organization, and assigns it a display name. GitHub App permission: organization_external_properties_for_repos (admin).',
		riskLevel: 'write',
	},
	'orgs.get': {
		description: 'Get an organization. Gets information about an organization.',
		riskLevel: 'read',
	},
	'orgs.getClusterDeploymentRecordsJob': {
		description:
			'Get cluster deployment records job status. Get the status and results of a previously created cluster deployment records job. GitHub App permission: artifact_metadata (read).',
		riskLevel: 'read',
	},
	'orgs.getImmutableReleasesSettings': {
		description:
			'Get immutable releases settings for an organization. Gets the immutable releases policy for repositories in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'orgs.getImmutableReleasesSettingsRepositories': {
		description:
			'List selected repositories for immutable releases enforcement. List all of the repositories that have been selected for immutable releases enforcement in an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'orgs.getMembershipForAuthenticatedUser': {
		description:
			"Get an organization membership for the authenticated user. If the authenticated user is an active or pending member of the organization, this endpoint will return the user's membership. If the authenticated user is not affiliated with the organization, a `404` is returned. This endpoint will return a `403` if the request is made by a GitHub App that is blocked by the organization. GitHub App permission: members (read).",
		riskLevel: 'read',
	},
	'orgs.getMembershipForUser': {
		description:
			"Get organization membership for a user. In order to get a user's membership with an organization, the authenticated user must be an organization member. The `state` parameter in the response can be used to identify the user's membership status. GitHub App permission: members (read).",
		riskLevel: 'read',
	},
	'orgs.getOrgRole': {
		description:
			'Get an organization role. Gets an organization role that is available to this organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: organization_custom_org_roles (read).',
		riskLevel: 'read',
	},
	'orgs.getOrgRulesetHistory': {
		description:
			'Get organization ruleset history. Get the history of an organization ruleset. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'orgs.getOrgRulesetVersion': {
		description:
			'Get organization ruleset version. Get a version of an organization ruleset. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'orgs.getWebhook': {
		description:
			'Get an organization webhook. Returns a webhook configured in an organization. To get only the webhook `config` properties, see "[Get a webhook configuration for an organization](https://docs.github.com/rest/orgs/webhooks#get-a-webhook-configuration-for-an-organization). GitHub App permission: organization_hooks (read).',
		riskLevel: 'read',
	},
	'orgs.getWebhookConfigForOrg': {
		description:
			'Get a webhook configuration for an organization. Returns the webhook configuration for an organization. To get more information about the webhook, including the `active` state and `events`, use "[Get an organization webhook ](https://docs.github.com/rest/orgs/webhooks#get-an-organization-webhook)." GitHub App permission: organization_hooks (read).',
		riskLevel: 'read',
	},
	'orgs.getWebhookDelivery': {
		description:
			'Get a webhook delivery for an organization webhook. Returns a delivery for a webhook configured in an organization. GitHub App permission: organization_hooks (read).',
		riskLevel: 'read',
	},
	'orgs.list': {
		description:
			'List organizations. Lists all organizations, in the order that they were created.',
		riskLevel: 'read',
	},
	'orgs.listAppInstallations': {
		description:
			'List app installations for an organization. Lists all GitHub Apps in an organization. The installation count includes all GitHub Apps installed on repositories in the organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'orgs.listArtifactDeploymentRecords': {
		description:
			'List artifact deployment records. List deployment records for an artifact metadata associated with an organization. GitHub App permission: artifact_metadata (read).',
		riskLevel: 'read',
	},
	'orgs.listArtifactStorageRecords': {
		description:
			'List artifact storage records. List artifact storage records with a given subject digest for repositories owned by an organization. GitHub App permission: artifact_metadata (read).',
		riskLevel: 'read',
	},
	'orgs.listAttestationRepositories': {
		description:
			'List attestation repositories. List repositories owned by the provided organization that have created at least one attested artifact. Results will be sorted in ascending order by repository ID. GitHub App permission: attestations (read).',
		riskLevel: 'read',
	},
	'orgs.listAttestations': {
		description:
			'List attestations. List a collection of artifact attestations with a given subject digest that are associated with repositories owned by an organization.',
		riskLevel: 'read',
	},
	'orgs.listAttestationsBulk': {
		description:
			'List attestations by bulk subject digests. List a collection of artifact attestations associated with any entry in a list of subject digests owned by an organization.',
		riskLevel: 'write',
	},
	'orgs.listBlockedUsers': {
		description:
			'List users blocked by an organization. List the users blocked by an organization. GitHub App permission: organization_user_blocking (read).',
		riskLevel: 'read',
	},
	'orgs.listFailedInvitations': {
		description:
			'List failed organization invitations. The return hash contains `failed_at` and `failed_reason` fields which represent the time at which the invitation failed and the reason for the failure. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listForAuthenticatedUser': {
		description: 'List organizations for the authenticated user.',
		riskLevel: 'read',
	},
	'orgs.listForUser': {
		description:
			'List organizations for a user. List [public organization memberships](https://docs.github.com/articles/publicizing-or-concealing-organization-membership) for the specified user.',
		riskLevel: 'read',
	},
	'orgs.listInvitationTeams': {
		description:
			'List organization invitation teams. List all teams associated with an invitation. In order to see invitations in an organization, the authenticated user must be an organization owner. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listIssueFields': {
		description:
			'List issue fields for an organization. Lists all issue fields for an organization. OAuth app tokens and personal access tokens (classic) need the read:org scope to use this endpoint. GitHub App permission: issue_fields (read).',
		riskLevel: 'read',
	},
	'orgs.listIssueTypes': {
		description:
			'List issue types for an organization. Lists all issue types for an organization. OAuth app tokens and personal access tokens (classic) need the read:org scope to use this endpoint. GitHub App permission: issue_types (read).',
		riskLevel: 'read',
	},
	'orgs.listMembers': {
		description:
			'List organization members. List all users who are members of an organization. If the authenticated user is also a member of this organization then both concealed and public members will be returned. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listMembershipsForAuthenticatedUser': {
		description:
			"List organization memberships for the authenticated user. Lists all of the authenticated user's organization memberships.",
		riskLevel: 'read',
	},
	'orgs.listOrgRoleTeams': {
		description:
			'List teams that are assigned to an organization role. Lists the teams that are assigned to an organization role. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listOrgRoleUsers': {
		description:
			'List users that are assigned to an organization role. Lists organization members that are assigned to an organization role. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listOrgRoles': {
		description:
			'Get all organization roles for an organization. Lists the organization roles available in this organization. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: organization_custom_org_roles (read).',
		riskLevel: 'read',
	},
	'orgs.listOutsideCollaborators': {
		description:
			'List outside collaborators for an organization. List all users who are outside collaborators of an organization. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listPatGrantRepositories': {
		description:
			'List repositories a fine-grained personal access token has access to. Lists the repositories a fine-grained personal access token has access to. GitHub App permission: organization_personal_access_tokens (read).',
		riskLevel: 'read',
	},
	'orgs.listPatGrantRequestRepositories': {
		description:
			'List repositories requested to be accessed by a fine-grained personal access token. Lists the repositories a fine-grained personal access token request is requesting access to. GitHub App permission: organization_personal_access_token_requests (read).',
		riskLevel: 'read',
	},
	'orgs.listPatGrantRequests': {
		description:
			'List requests to access organization resources with fine-grained personal access tokens. Lists requests from organization members to access organization resources with a fine-grained personal access token. GitHub App permission: organization_personal_access_token_requests (read).',
		riskLevel: 'read',
	},
	'orgs.listPatGrants': {
		description:
			'List fine-grained personal access tokens with access to organization resources. Lists approved fine-grained personal access tokens owned by organization members that can access organization resources. GitHub App permission: organization_personal_access_tokens (read).',
		riskLevel: 'read',
	},
	'orgs.listPendingInvitations': {
		description:
			'List pending organization invitations. The return hash contains a `role` field which refers to the Organization Invitation role and will be one of the following values: `direct_member`, `admin`, `billing_manager`, or `hiring_manager`. If the invitee is not a GitHub member, the `login` field in the return hash will be `null`. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listPublicMembers': {
		description:
			'List public organization members. Members of an organization can choose to have their membership publicized or not. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'orgs.listWebhookDeliveries': {
		description:
			'List deliveries for an organization webhook. Returns a list of webhook deliveries for a webhook configured in an organization. GitHub App permission: organization_hooks (read).',
		riskLevel: 'read',
	},
	'orgs.listWebhooks': {
		description:
			'List organization webhooks. List webhooks for an organization. GitHub App permission: organization_hooks (read).',
		riskLevel: 'read',
	},
	'orgs.pingWebhook': {
		description:
			'Ping an organization webhook. This will trigger a [ping event](https://docs.github.com/webhooks/#ping-event) to be sent to the hook. GitHub App permission: organization_hooks (write).',
		riskLevel: 'write',
	},
	'orgs.redeliverWebhookDelivery': {
		description:
			'Redeliver a delivery for an organization webhook. Redeliver a delivery for a webhook configured in an organization. GitHub App permission: organization_hooks (write).',
		riskLevel: 'write',
	},
	'orgs.removeMember': {
		description:
			"Remove an organization member. Removing a user from this list will remove them from all teams and they will no longer have any access to the organization's repositories. GitHub App permission: members (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.removeMembershipForUser': {
		description:
			"Remove organization membership for a user. In order to remove a user's membership with an organization, the authenticated user must be an organization owner. GitHub App permission: members (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.removeOutsideCollaborator': {
		description:
			"Remove outside collaborator from an organization. Removing a user from this list will remove them from all the organization's repositories. GitHub App permission: members (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.removePublicMembershipForAuthenticatedUser': {
		description:
			'Remove public organization membership for the authenticated user. Removes the public membership for the authenticated user from the specified organization, unless public visibility is enforced by default. GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.reviewPatGrantRequest': {
		description:
			'Review a request to access organization resources with a fine-grained personal access token. Approves or denies a pending request to access organization resources via a fine-grained personal access token. GitHub App permission: organization_personal_access_token_requests (write).',
		riskLevel: 'write',
	},
	'orgs.reviewPatGrantRequestsInBulk': {
		description:
			'Review requests to access organization resources with fine-grained personal access tokens. Approves or denies multiple pending requests to access organization resources via a fine-grained personal access token. GitHub App permission: organization_personal_access_token_requests (write).',
		riskLevel: 'write',
	},
	'orgs.revokeAllOrgRolesTeam': {
		description:
			'Remove all organization roles for a team. Removes all assigned organization roles from a team. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.revokeAllOrgRolesUser': {
		description:
			'Remove all organization roles for a user. Revokes all assigned organization roles from a user. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.revokeOrgRoleTeam': {
		description:
			'Remove an organization role from a team. Removes an organization role from a team. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.revokeOrgRoleUser': {
		description:
			'Remove an organization role from a user. Remove an organization role from a user. For more information on organization roles, see "[Using organization roles](https://docs.github.com/organizations/managing-peoples-access-to-your-organization-with-roles/using-organization-roles)." GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.setClusterDeploymentRecords': {
		description:
			"Set cluster deployment records. Set deployment records for a given cluster. If proposed records in the 'deployments' field have identical 'cluster', 'logical_environment', 'physical_environment', and 'deployment_name' values as existing records, the existing records will be updated. If no existing records match, new records will be created. Note: Artifacts are uniquely identified by the combination of their... GitHub App permission: artifact_metadata (write).",
		riskLevel: 'write',
	},
	'orgs.setImmutableReleasesSettings': {
		description:
			'Set immutable releases settings for an organization. Sets the immutable releases policy for repositories in an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'orgs.setImmutableReleasesSettingsRepositories': {
		description:
			'Set selected repositories for immutable releases enforcement. Replaces all repositories that have been selected for immutable releases enforcement in an organization. To use this endpoint, the organization immutable releases policy for `enforced_repositories` must be configured to `selected`. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'orgs.setMembershipForUser': {
		description:
			"Set organization membership for a user. Only authenticated organization owners can add a member to the organization or update the member's role. GitHub App permission: members (write).",
		riskLevel: 'write',
	},
	'orgs.setPublicMembershipForAuthenticatedUser': {
		description:
			'Set public organization membership for the authenticated user. The user can publicize their own membership. (A user cannot publicize the membership for another user.) GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'orgs.unblockUser': {
		description:
			'Unblock a user from an organization. Unblocks the given user on behalf of the specified organization. GitHub App permission: organization_user_blocking (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgs.update': {
		description:
			'Update an organization. > [!WARNING] > **Closing down notice:** GitHub will replace and discontinue `members_allowed_repository_creation_type` in favor of more granular permissions. The new input parameters are `members_can_create_public_repositories`, `members_can_create_private_repositories` for all organizations and `members_can_create_internal_repositories` for organizations associated with an enterprise... GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'orgs.updateIssueField': {
		description:
			'Update issue field for an organization. Updates an issue field for an organization. GitHub App permission: issue_fields (write).',
		riskLevel: 'write',
	},
	'orgs.updateIssueType': {
		description:
			'Update issue type for an organization. Updates an issue type for an organization. GitHub App permission: issue_types (write).',
		riskLevel: 'write',
	},
	'orgs.updateMembershipForAuthenticatedUser': {
		description:
			'Update an organization membership for the authenticated user. Converts the authenticated user to an active member of the organization, if that user has a pending invitation from the organization. GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'orgs.updatePatAccess': {
		description:
			"Update the access a fine-grained personal access token has to organization resources. Updates the access an organization member has to organization resources via a fine-grained personal access token. Limited to revoking the token's existing access. Limited to revoking a token's existing access. GitHub App permission: organization_personal_access_tokens (write).",
		riskLevel: 'write',
	},
	'orgs.updatePatAccesses': {
		description:
			"Update the access to organization resources via fine-grained personal access tokens. Updates the access organization members have to organization resources via fine-grained personal access tokens. Limited to revoking a token's existing access. GitHub App permission: organization_personal_access_tokens (write).",
		riskLevel: 'write',
	},
	'orgs.updateWebhook': {
		description:
			'Update an organization webhook. Updates a webhook configured in an organization. When you update a webhook, the `secret` will be overwritten. If you previously had a `secret` set, you must provide the same `secret` or set a new `secret` or the secret will be removed. If you are only updating individual webhook `config` properties, use "[Update a webhook configuration for an... GitHub App permission: organization_hooks (write).',
		riskLevel: 'write',
	},
	'orgs.updateWebhookConfigForOrg': {
		description:
			'Update a webhook configuration for an organization. Updates the webhook configuration for an organization. To update more information about the webhook, including the `active` state and `events`, use "[Update an organization webhook ](https://docs.github.com/rest/orgs/webhooks#update-an-organization-webhook)." GitHub App permission: organization_hooks (write).',
		riskLevel: 'write',
	},
	'packages.deletePackageForAuthenticatedUser': {
		description:
			'Delete a package for the authenticated user. Deletes a package owned by the authenticated user. You cannot delete a public package if any version of the package has more than 5,000 downloads. In this scenario, contact GitHub support for further assistance.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.deletePackageForOrg': {
		description:
			'Delete a package for an organization. Deletes an entire package in an organization. You cannot delete a public package if any version of the package has more than 5,000 downloads. In this scenario, contact GitHub support for further assistance.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.deletePackageForUser': {
		description:
			'Delete a package for a user. Deletes an entire package for a user. You cannot delete a public package if any version of the package has more than 5,000 downloads. In this scenario, contact GitHub support for further assistance.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.deletePackageVersionForAuthenticatedUser': {
		description:
			'Delete a package version for the authenticated user. Deletes a specific package version for a package owned by the authenticated user. If the package is public and the package version has more than 5,000 downloads, you cannot delete the package version. In this scenario, contact GitHub support for further assistance. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.deletePackageVersionForOrg': {
		description:
			'Delete package version for an organization. Deletes a specific package version in an organization. If the package is public and the package version has more than 5,000 downloads, you cannot delete the package version. In this scenario, contact GitHub support for further assistance. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.deletePackageVersionForUser': {
		description:
			'Delete package version for a user. Deletes a specific package version for a user. If the package is public and the package version has more than 5,000 downloads, you cannot delete the package version. In this scenario, contact GitHub support for further assistance. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'packages.getAllPackageVersionsForPackageOwnedByAuthenticatedUser': {
		description:
			'List package versions for a package owned by the authenticated user. Lists package versions for a package owned by the authenticated user.',
		riskLevel: 'read',
	},
	'packages.getAllPackageVersionsForPackageOwnedByOrg': {
		description:
			'List package versions for a package owned by an organization. Lists package versions for a package owned by an organization.',
		riskLevel: 'read',
	},
	'packages.getAllPackageVersionsForPackageOwnedByUser': {
		description:
			'List package versions for a package owned by a user. Lists package versions for a public package owned by a specified user.',
		riskLevel: 'read',
	},
	'packages.getPackageForAuthenticatedUser': {
		description:
			'Get a package for the authenticated user. Gets a specific package for a package owned by the authenticated user.',
		riskLevel: 'read',
	},
	'packages.getPackageForOrganization': {
		description:
			'Get a package for an organization. Gets a specific package in an organization.',
		riskLevel: 'read',
	},
	'packages.getPackageForUser': {
		description:
			'Get a package for a user. Gets a specific package metadata for a public package owned by a user.',
		riskLevel: 'read',
	},
	'packages.getPackageVersionForAuthenticatedUser': {
		description:
			'Get a package version for the authenticated user. Gets a specific package version for a package owned by the authenticated user.',
		riskLevel: 'read',
	},
	'packages.getPackageVersionForOrganization': {
		description:
			'Get a package version for an organization. Gets a specific package version in an organization.',
		riskLevel: 'read',
	},
	'packages.getPackageVersionForUser': {
		description:
			'Get a package version for a user. Gets a specific package version for a public package owned by a specified user.',
		riskLevel: 'read',
	},
	'packages.listDockerMigrationConflictingPackagesForAuthenticatedUser': {
		description:
			"Get list of conflicting packages during Docker migration for authenticated-user. Lists all packages that are owned by the authenticated user within the user's namespace, and that encountered a conflict during a Docker migration.",
		riskLevel: 'read',
	},
	'packages.listDockerMigrationConflictingPackagesForOrganization': {
		description:
			'Get list of conflicting packages during Docker migration for organization. Lists all packages that are in a specific organization, are readable by the requesting user, and that encountered a conflict during a Docker migration.',
		riskLevel: 'read',
	},
	'packages.listDockerMigrationConflictingPackagesForUser': {
		description:
			"Get list of conflicting packages during Docker migration for user. Lists all packages that are in a specific user's namespace, that the requesting user has access to, and that encountered a conflict during Docker migration.",
		riskLevel: 'read',
	},
	'packages.listPackagesForAuthenticatedUser': {
		description:
			"List packages for the authenticated user's namespace. Lists packages owned by the authenticated user within the user's namespace.",
		riskLevel: 'read',
	},
	'packages.listPackagesForOrganization': {
		description:
			'List packages for an organization. Lists packages in an organization readable by the user.',
		riskLevel: 'read',
	},
	'packages.listPackagesForUser': {
		description:
			"List packages for a user. Lists all packages in a user's namespace for which the requesting user has access.",
		riskLevel: 'read',
	},
	'packages.restorePackageForAuthenticatedUser': {
		description:
			'Restore a package for the authenticated user. Restores a package owned by the authenticated user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'packages.restorePackageForOrg': {
		description:
			'Restore a package for an organization. Restores an entire package in an organization. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'packages.restorePackageForUser': {
		description:
			'Restore a package for a user. Restores an entire package for a user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'packages.restorePackageVersionForAuthenticatedUser': {
		description:
			'Restore a package version for the authenticated user. Restores a package version owned by the authenticated user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'packages.restorePackageVersionForOrg': {
		description:
			'Restore package version for an organization. Restores a specific package version in an organization. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'packages.restorePackageVersionForUser': {
		description:
			'Restore package version for a user. Restores a specific package version for a user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'privateRegistries.createOrgPrivateRegistry': {
		description:
			'Create a private registry for an organization. Creates a private registry configuration with an encrypted value for an organization. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." For OIDC-based registries (`oidc_azure`,... GitHub App permission: organization_private_registries (write).',
		riskLevel: 'write',
	},
	'privateRegistries.deleteOrgPrivateRegistry': {
		description:
			'Delete a private registry for an organization. Delete a private registry configuration at the organization-level. GitHub App permission: organization_private_registries (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'privateRegistries.getOrgPrivateRegistry': {
		description:
			'Get a private registry for an organization. Get the configuration of a single private registry defined for an organization, omitting its encrypted value. GitHub App permission: organization_private_registries (read).',
		riskLevel: 'read',
	},
	'privateRegistries.getOrgPublicKey': {
		description:
			'Get private registries public key for an organization. Gets the org public key, which is needed to encrypt private registry secrets. You need to encrypt a secret before you can create or update secrets. GitHub App permission: organization_private_registries (read).',
		riskLevel: 'read',
	},
	'privateRegistries.listOrgPrivateRegistries': {
		description:
			'List private registries for an organization. Lists all private registry configurations available at the organization-level without revealing their encrypted values. GitHub App permission: organization_private_registries (read).',
		riskLevel: 'read',
	},
	'privateRegistries.updateOrgPrivateRegistry': {
		description:
			'Update a private registry for an organization. Updates a private registry configuration with an encrypted value for an organization. Encrypt your secret using [LibSodium](https://libsodium.gitbook.io/doc/bindings_for_other_languages). For more information, see "[Encrypting secrets for the REST API](https://docs.github.com/rest/guides/encrypting-secrets-for-the-rest-api)." For OIDC-based registries (`oidc_azure`,... GitHub App permission: organization_private_registries (write).',
		riskLevel: 'write',
	},
	'projects.addFieldForOrg': {
		description:
			'Add a field to an organization-owned project. GitHub App permission: organization_projects (write).',
		riskLevel: 'write',
	},
	'projects.addFieldForUser': {
		description:
			'Add field to user owned project. Add a field to a specified user owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'projects.addItemForOrg': {
		description:
			'Add item to organization owned project. Add an issue or pull request item to the specified organization owned project. GitHub App permission: organization_projects (write).',
		riskLevel: 'write',
	},
	'projects.addItemForUser': {
		description:
			'Add item to user owned project. Add an issue or pull request item to the specified user owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'projects.createDraftItemForAuthenticatedUser': {
		description:
			'Create draft item for user owned project. Create draft issue item for the specified user owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'projects.createDraftItemForOrg': {
		description:
			'Create draft item for organization owned project. Create draft issue item for the specified organization owned project. GitHub App permission: organization_projects (write).',
		riskLevel: 'write',
	},
	'projects.createViewForOrg': {
		description:
			'Create a view for an organization-owned project. Create a new view in an organization-owned project. Views allow you to customize how items in a project are displayed and filtered. GitHub App permission: organization_projects (write).',
		riskLevel: 'write',
	},
	'projects.createViewForUser': {
		description:
			'Create a view for a user-owned project. Create a new view in a user-owned project. Views allow you to customize how items in a project are displayed and filtered. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'projects.deleteItemForOrg': {
		description:
			'Delete project item for organization. Delete a specific item from an organization-owned project. GitHub App permission: organization_projects (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'projects.deleteItemForUser': {
		description:
			'Delete project item for user. Delete a specific item from a user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'projects.getFieldForOrg': {
		description:
			'Get project field for organization. Get a specific field for an organization-owned project. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.getFieldForUser': {
		description:
			'Get project field for user. Get a specific field for a user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.getForOrg': {
		description:
			'Get project for organization. Get a specific organization-owned project. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.getForUser': {
		description:
			'Get project for user. Get a specific user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.getOrgItem': {
		description:
			'Get an item for an organization owned project. Get a specific item from an organization-owned project. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.getUserItem': {
		description:
			'Get an item for a user owned project. Get a specific item from a user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.listFieldsForOrg': {
		description:
			'List project fields for organization. List all fields for a specific organization-owned project. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.listFieldsForUser': {
		description:
			'List project fields for user. List all fields for a specific user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.listForOrg': {
		description:
			'List projects for organization. List all projects owned by a specific organization accessible by the authenticated user. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.listForUser': {
		description:
			'List projects for user. List all projects owned by a specific user accessible by the authenticated user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.listItemsForOrg': {
		description:
			'List items for an organization owned project. List all items for a specific organization-owned project accessible by the authenticated user. GitHub App permission: organization_projects (read).',
		riskLevel: 'read',
	},
	'projects.listItemsForUser': {
		description:
			'List items for a user owned project. List all items for a specific user-owned project accessible by the authenticated user. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'read',
	},
	'projects.listViewItemsForOrg': {
		description:
			"List items for an organization project view. List items in an organization project with the saved view's filter applied. GitHub App permission: organization_projects (read).",
		riskLevel: 'read',
	},
	'projects.listViewItemsForUser': {
		description:
			"List items for a user project view. List items in a user project with the saved view's filter applied. Not available to GitHub App tokens: needs a personal access token or OAuth app token.",
		riskLevel: 'read',
	},
	'projects.updateItemForOrg': {
		description:
			'Update project item for organization. Update a specific item in an organization-owned project. GitHub App permission: organization_projects (write).',
		riskLevel: 'write',
	},
	'projects.updateItemForUser': {
		description:
			'Update project item for user. Update a specific item in a user-owned project. Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'pullRequestStacks.add': {
		description:
			"Add pull requests to a pull request stack. Appends an ordered list of pull request numbers onto the top of an existing stack. Provide only the pull requests you want to add, from the current top of the stack upward. The first new pull request's base ref must match the current top pull request's head ref. GitHub App permission: pull_requests (write).",
		riskLevel: 'write',
	},
	'pullRequestStacks.create': {
		description:
			"Create a pull request stack. Creates a stack from an ordered list of pull request numbers. Provide the pull request numbers from the bottom of the stack to the top. Each pull request's base ref must match the previous pull request's head ref. GitHub App permission: pull_requests (write).",
		riskLevel: 'write',
	},
	'pullRequestStacks.get': {
		description:
			'Get a pull request stack. Gets a pull request stack by providing its stack number. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequestStacks.list': {
		description:
			'List pull request stacks. Lists pull request stacks in a repository. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequestStacks.unstack': {
		description:
			'Remove pull requests from a pull request stack. Removes the unmerged pull requests from a stack. Pull requests that cannot be unstacked (for example, those that are queued for merge) are left in place. When pull requests remain in the stack, the updated stack is returned with a `200`. When no pull requests remain, the stack is dissolved and a `204` is returned. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.checkIfMerged': {
		description:
			'Check if a pull request has been merged. Checks if a pull request has been merged into the base branch. The HTTP status of the response indicates whether or not the pull request has been merged; the response body is empty. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.create': {
		description:
			"Create a pull request. Draft pull requests are available in public repositories with GitHub Free and GitHub Free for organizations, GitHub Pro, and legacy per-repository billing plans, and in public and private repositories with GitHub Team and GitHub Enterprise Cloud. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: pull_requests (write).",
		riskLevel: 'write',
	},
	'pullRequests.createReplyForReviewComment': {
		description:
			'Create a reply for a review comment. Creates a reply to a review comment for a pull request. For the `comment_id`, provide the ID of the review comment you are replying to. This must be the ID of a _top-level review comment_, not a reply to that comment. Replies to replies are not supported. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.createReviewComment': {
		description:
			'Create a review comment for a pull request. Creates a review comment on the diff of a specified pull request. To add a regular comment to a pull request timeline, see "[Create an issue comment](https://docs.github.com/rest/issues/comments#create-an-issue-comment)." GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.deletePendingReview': {
		description:
			'Delete a pending review for a pull request. Deletes a pull request review that has not been submitted. Submitted reviews cannot be deleted. GitHub App permission: pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pullRequests.deleteReviewComment': {
		description:
			'Delete a review comment for a pull request. Deletes a review comment. GitHub App permission: pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pullRequests.dismissReview': {
		description:
			'Dismiss a review for a pull request. Dismisses a specified review on a pull request. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.getMergeAsyncResult': {
		description:
			'Get the result of an asynchronous merge. Fetches the current result of an asynchronous merge request, identified by the UUID that was returned when the merge was requested. GitHub App permission: contents (write).',
		riskLevel: 'read',
	},
	'pullRequests.getReview': {
		description:
			'Get a review for a pull request. Retrieves a pull request review by its ID. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.getReviewComment': {
		description:
			'Get a review comment for a pull request. Provides details for a specified review comment. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listCommentsForReview': {
		description:
			'List comments for a pull request review. Lists comments for a specific pull request review. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listCommits': {
		description:
			'List commits on a pull request. Lists a maximum of 250 commits for a pull request. To receive a complete commit list for pull requests with more than 250 commits, use the [List commits](https://docs.github.com/rest/commits/commits#list-commits) endpoint. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listFiles': {
		description:
			'List pull requests files. Lists the files in a specified pull request. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listRequestedReviewers': {
		description:
			'Get all requested reviewers for a pull request. Gets the users or teams whose review is requested for a pull request. Once a requested reviewer submits a review, they are no longer considered a requested reviewer. Their review will instead be returned by the [List reviews for a pull request](https://docs.github.com/rest/pulls/reviews#list-reviews-for-a-pull-request) operation. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listReviewComments': {
		description:
			'List review comments on a pull request. Lists all review comments for a specified pull request. By default, review comments are in ascending order by ID. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.listReviewCommentsForRepo': {
		description:
			'List review comments in a repository. Lists review comments for all pull requests in a repository. By default, review comments are in ascending order by ID. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'pullRequests.merge': {
		description:
			'Merge a pull request. > [!NOTE] > We recommend using the [asynchronous merge API](https://docs.github.com/rest/pulls/pulls#merge-a-pull-request-asynchronously) instead. This endpoint does not support stacked pull requests or merging with a merge queue. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pullRequests.mergeAsync': {
		description:
			'Merge a pull request asynchronously. Merges a pull request into the base branch in the background or adds it to a merge queue. Background processing allows certain types of errors to be retried and reduces the risk of timeouts for complex merges. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'pullRequests.removeRequestedReviewers': {
		description:
			'Remove requested reviewers from a pull request. Removes review requests from a pull request for a given set of users and/or teams. GitHub App permission: pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'pullRequests.requestCopilotCodeReview': {
		description:
			'Request a Copilot code review for a pull request. Requests a Copilot code review for a pull request. Every call expresses intent to start a new review: if no Copilot review has been requested yet, an initial request is created; if the most recent Copilot review has already completed (including if it was later dismissed or superseded), a new request is created automatically to continue the review lifecycle. If a... GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.requestReviewers': {
		description:
			'Request reviewers for a pull request. Requests reviews for a pull request from a given set of users and/or teams. This endpoint triggers [notifications](https://docs.github.com/github/managing-subscriptions-and-notifications-on-github/about-notifications). Creating content too quickly using this endpoint may result in secondary rate limiting. For more information, see "[Rate limits for the... GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.rerequestReviewers': {
		description:
			'Rerequest reviewers for a pull request. Rerequests reviews for a pull request from a given set of users and/or teams. This endpoint triggers [notifications](https://docs.github.com/github/managing-subscriptions-and-notifications-on-github/about-notifications). Creating content too quickly using this endpoint may result in secondary rate limiting. For more information, see "[Rate limits for the... GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.submitReview': {
		description:
			'Submit a review for a pull request. Submits a pending review for a pull request. For more information about creating a pending review for a pull request, see "[Create a review for a pull request](https://docs.github.com/rest/pulls/reviews#create-a-review-for-a-pull-request)." GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.update': {
		description:
			"Update a pull request. Draft pull requests are available in public repositories with GitHub Free and GitHub Free for organizations, GitHub Pro, and legacy per-repository billing plans, and in public and private repositories with GitHub Team and GitHub Enterprise Cloud. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: pull_requests (write).",
		riskLevel: 'write',
	},
	'pullRequests.updateBranch': {
		description:
			'Update a pull request branch. Updates the pull request branch with the latest upstream changes by merging HEAD from the base branch into the pull request branch. Note: If making a request on behalf of a GitHub App you must also have permissions to write the contents of the head repository. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.updateReview': {
		description:
			'Update a review for a pull request. Updates the contents of a specified review summary comment. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'pullRequests.updateReviewComment': {
		description:
			'Update a review comment for a pull request. Edits the content of a specified review comment. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'rateLimit.get': {
		description:
			'Get rate limit status for the authenticated user. > [!NOTE] > Accessing this endpoint does not count against your REST API rate limit.',
		riskLevel: 'read',
	},
	'reactions.createForCommitComment': {
		description:
			'Create reaction for a commit comment. Create a reaction to a [commit comment](https://docs.github.com/rest/commits/comments#get-a-commit-comment). A response with an HTTP `200` status means that you already added the reaction type to this commit comment. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'reactions.createForIssue': {
		description:
			'Create reaction for an issue. Create a reaction to an [issue](https://docs.github.com/rest/issues/issues#get-an-issue). A response with an HTTP `200` status means that you already added the reaction type to this issue. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'reactions.createForIssueComment': {
		description:
			'Create reaction for an issue comment. Create a reaction to an [issue comment](https://docs.github.com/rest/issues/comments#get-an-issue-comment). A response with an HTTP `200` status means that you already added the reaction type to this issue comment. GitHub App permission: issues (write).',
		riskLevel: 'write',
	},
	'reactions.createForPullRequestReviewComment': {
		description:
			'Create reaction for a pull request review comment. Create a reaction to a [pull request review comment](https://docs.github.com/rest/pulls/comments#get-a-review-comment-for-a-pull-request). A response with an HTTP `200` status means that you already added the reaction type to this pull request review comment. GitHub App permission: pull_requests (write).',
		riskLevel: 'write',
	},
	'reactions.createForRelease': {
		description:
			'Create reaction for a release. Create a reaction to a [release](https://docs.github.com/rest/releases/releases#get-a-release). A response with a `Status: 200 OK` means that you already added the reaction type to this release.',
		riskLevel: 'write',
	},
	'reactions.deleteForCommitComment': {
		description:
			'Delete a commit comment reaction. > [!NOTE] > You can also specify a repository by `repository_id` using the route `DELETE /repositories/:repository_id/comments/:comment_id/reactions/:reaction_id`. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reactions.deleteForIssue': {
		description:
			'Delete an issue reaction. > [!NOTE] > You can also specify a repository by `repository_id` using the route `DELETE /repositories/:repository_id/issues/:issue_number/reactions/:reaction_id`. GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reactions.deleteForIssueComment': {
		description:
			'Delete an issue comment reaction. > [!NOTE] > You can also specify a repository by `repository_id` using the route `DELETE delete /repositories/:repository_id/issues/comments/:comment_id/reactions/:reaction_id`. GitHub App permission: issues (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reactions.deleteForPullRequestComment': {
		description:
			'Delete a pull request comment reaction. > [!NOTE] > You can also specify a repository by `repository_id` using the route `DELETE /repositories/:repository_id/pulls/comments/:comment_id/reactions/:reaction_id.` GitHub App permission: pull_requests (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reactions.deleteForRelease': {
		description:
			'Delete a release reaction. > [!NOTE] > You can also specify a repository by `repository_id` using the route `DELETE /repositories/:repository_id/releases/:release_id/reactions/:reaction_id`.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reactions.listForCommitComment': {
		description:
			'List reactions for a commit comment. List the reactions to a [commit comment](https://docs.github.com/rest/commits/comments#get-a-commit-comment). GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'reactions.listForIssue': {
		description:
			'List reactions for an issue. List the reactions to an [issue](https://docs.github.com/rest/issues/issues#get-an-issue). GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'reactions.listForIssueComment': {
		description:
			'List reactions for an issue comment. List the reactions to an [issue comment](https://docs.github.com/rest/issues/comments#get-an-issue-comment). GitHub App permission: issues (read).',
		riskLevel: 'read',
	},
	'reactions.listForPullRequestReviewComment': {
		description:
			'List reactions for a pull request review comment. List the reactions to a [pull request review comment](https://docs.github.com/rest/pulls/comments#get-a-review-comment-for-a-pull-request). GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'reactions.listForRelease': {
		description:
			'List reactions for a release. List the reactions to a [release](https://docs.github.com/rest/releases/releases#get-a-release).',
		riskLevel: 'read',
	},
	'repositories.acceptInvitationForAuthenticatedUser': {
		description:
			'Accept a repository invitation. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.addAppAccessRestrictions': {
		description:
			"Add app access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.addCollaborator': {
		description:
			'Add a repository collaborator. Add a user to a repository with a specified level of access. If the repository is owned by an organization, this API does not add the user to the organization - a user that has repository access without being an organization member is called an "outside collaborator" (if they are not an Enterprise Managed User) or a "repository collaborator" if they are an Enterprise Managed User.... GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.addStatusCheckContexts': {
		description:
			"Add status check contexts. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.addTeamAccessRestrictions': {
		description:
			"Add team access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.addUserAccessRestrictions': {
		description:
			"Add user access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.cancelPagesDeployment': {
		description:
			'Cancel a GitHub Pages deployment. Cancels a GitHub Pages deployment. GitHub App permission: pages (write).',
		riskLevel: 'write',
	},
	'repositories.checkAutomatedSecurityFixes': {
		description:
			'Check if Dependabot security updates are enabled for a repository. Shows whether Dependabot security updates are enabled, disabled or paused for a repository. The authenticated user must have admin read access to the repository. For more information, see "[Configuring Dependabot security updates](https://docs.github.com/articles/configuring-automated-security-fixes)". GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.checkCollaborator': {
		description:
			'Check if a user is a repository collaborator. For organization-owned repositories, the list of collaborators includes outside collaborators, organization members that are direct collaborators, organization members with access through team memberships, organization members with access through default organization permissions, and organization owners. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.checkImmutableReleases': {
		description:
			'Check if immutable releases are enabled for a repository. Shows whether immutable releases are enabled or disabled. Also identifies whether immutability is being enforced by the repository owner. The authenticated user must have admin read access to the repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.checkPrivateVulnerabilityReporting': {
		description:
			'Check if private vulnerability reporting is enabled for a repository. Returns a boolean indicating whether or not private vulnerability reporting is enabled for the repository. For more information, see "[Evaluating the security settings of a repository](https://docs.github.com/code-security/security-advisories/working-with-repository-security-advisories/evaluating-the-security-settings-of-a-repository)". GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.checkVulnerabilityAlerts': {
		description:
			'Check if vulnerability alerts are enabled for a repository. Shows whether dependency alerts are enabled or disabled for a repository. The authenticated user must have admin read access to the repository. For more information, see "[About security alerts for vulnerable dependencies](https://docs.github.com/articles/about-security-alerts-for-vulnerable-dependencies)". GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.codeownersErrors': {
		description:
			'List CODEOWNERS errors. List any syntax errors that are detected in the CODEOWNERS file. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.compareCommits': {
		description:
			'Compare two commits. Compares two commits against one another. You can compare refs (branches or tags) and commit SHAs in the same repository, or you can compare refs and commit SHAs that exist in different repositories within the same repository network, including fork branches. For more information about how to view a repository\'s network, see "[Understanding connections between... GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.createAttestation': {
		description:
			'Create an attestation. Store an artifact attestation and associate it with a repository. GitHub App permission: attestations (write).',
		riskLevel: 'write',
	},
	'repositories.createAutolink': {
		description:
			'Create an autolink reference for a repository. Users with admin access to the repository can create an autolink. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createCommitComment': {
		description:
			'Create a commit comment. Create a comment for a commit using its `:commit_sha`. GitHub App permission: contents (read).',
		riskLevel: 'write',
	},
	'repositories.createCommitSignatureProtection': {
		description:
			"Create commit signature protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.createCommitStatus': {
		description:
			'Create a commit status. Users with push access in a repository can create commit statuses for a given SHA. GitHub App permission: statuses (write).',
		riskLevel: 'write',
	},
	'repositories.createDeployKey': {
		description:
			'Create a deploy key. You can create a read-only deploy key. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createDeployment': {
		description:
			'Create a deployment. Deployments offer a few configurable parameters with certain defaults. GitHub App permission: deployments (write).',
		riskLevel: 'write',
	},
	'repositories.createDeploymentBranchPolicy': {
		description:
			'Create a deployment branch policy. Creates a deployment branch or tag policy for an environment. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createDeploymentProtectionRule': {
		description:
			'Create a custom deployment protection rule on an environment. Enable a custom deployment protection rule for an environment. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createDeploymentStatus': {
		description:
			'Create a deployment status. Users with `push` access can create deployment statuses for a given deployment. GitHub App permission: deployments (write).',
		riskLevel: 'write',
	},
	'repositories.createDispatchEvent': {
		description:
			'Create a repository dispatch event. You can use this endpoint to trigger a webhook event called `repository_dispatch` when you want activity that happens outside of GitHub to trigger a GitHub Actions workflow or GitHub App webhook. You must configure your GitHub Actions workflow or GitHub App to run when the `repository_dispatch` event occurs. For an example `repository_dispatch` webhook payload, see... GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.createForAuthenticatedUser': {
		description:
			'Create a repository for the authenticated user. Creates a new repository for the authenticated user. GitHub App permission: administration (write), repository_creation (write).',
		riskLevel: 'write',
	},
	'repositories.createInOrg': {
		description:
			'Create an organization repository. Creates a new repository in the specified organization. The authenticated user must be a member of the organization. GitHub App permission: administration (write), repository_creation (write).',
		riskLevel: 'write',
	},
	'repositories.createOrUpdateEnvironment': {
		description:
			'Create or update an environment. Create or update an environment with protection rules, such as required reviewers. For more information about environment protection rules, see "[Environments](https://docs.github.com/actions/reference/environments#environment-protection-rules)." GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createOrUpdateFileContents': {
		description:
			'Create or update file contents. Creates a new file or replaces an existing file in a repository. GitHub App permission: contents (write), workflows (write).',
		riskLevel: 'write',
	},
	'repositories.createOrgRuleset': {
		description:
			'Create an organization repository ruleset. Create a repository ruleset for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'repositories.createPagesDeployment': {
		description:
			'Create a GitHub Pages deployment. Create a GitHub Pages deployment for a repository. GitHub App permission: pages (write).',
		riskLevel: 'write',
	},
	'repositories.createPagesSite': {
		description:
			'Create a GitHub Pages site. Configures a GitHub Pages site. For more information, see "[About GitHub Pages](https://docs.github.com/github/working-with-github-pages/about-github-pages)." GitHub App permission: administration (write), pages (write).',
		riskLevel: 'write',
	},
	'repositories.createRepoRuleset': {
		description:
			'Create a repository ruleset. Create a ruleset for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.createUsingTemplate': {
		description:
			"Create a repository using a template. Creates a new repository using a repository template. Use the `template_owner` and `template_repo` route parameters to specify the repository to use as the template. If the repository is not public, the authenticated user must own or be a member of an organization that owns the repository. To check if a repository is available to use as a template, get the repository's... GitHub App permission: administration (write), contents (read), repository_creation (write).",
		riskLevel: 'write',
	},
	'repositories.createWebhook': {
		description:
			'Create a repository webhook. Repositories can have multiple webhooks installed. Each webhook should have a unique `config`. Multiple webhooks can share the same `config` as long as those webhooks do not have any `events` that overlap. GitHub App permission: repository_hooks (write).',
		riskLevel: 'write',
	},
	'repositories.customPropertiesForReposCreateOrUpdateRepositoryValues': {
		description:
			"Create or update custom property values for a repository. Create new or update existing custom property values for a repository. Using a value of `null` for a custom property will remove or 'unset' the property value from the repository. GitHub App permission: repository_custom_properties (write).",
		riskLevel: 'write',
	},
	'repositories.customPropertiesForReposGetRepositoryValues': {
		description:
			'Get all custom property values for a repository. Gets all custom property values that are set for a repository. Users with read access to the repository can use this endpoint. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.declineInvitationForAuthenticatedUser': {
		description:
			'Decline a repository invitation. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.delete': {
		description:
			'Delete a repository. Deleting a repository requires admin access. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteAccessRestrictions': {
		description:
			"Delete access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteAdminBranchProtection': {
		description:
			"Delete admin branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteAnEnvironment': {
		description:
			'Delete an environment. OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteAutolink': {
		description:
			'Delete an autolink reference from a repository. This deletes a single autolink reference by ID that was configured for the given repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteBranchProtection': {
		description:
			"Delete branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteCommitComment': {
		description:
			'Delete a commit comment. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteCommitSignatureProtection': {
		description:
			"Delete commit signature protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteDeployKey': {
		description:
			'Delete a deploy key. Deploy keys are immutable. If you need to update a key, remove the key and create a new one instead. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteDeployment': {
		description:
			'Delete a deployment. If the repository only has one deployment, you can delete the deployment regardless of its status. If the repository has more than one deployment, you can only delete inactive deployments. This ensures that repositories with multiple deployments will always have an active deployment. GitHub App permission: deployments (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteDeploymentBranchPolicy': {
		description:
			'Delete a deployment branch policy. Deletes a deployment branch or tag policy for an environment. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteFile': {
		description:
			'Delete a file. Deletes a file in a repository. GitHub App permission: contents (write), workflows (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteInvitation': {
		description:
			'Delete a repository invitation. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteOrgRuleset': {
		description:
			'Delete an organization repository ruleset. Delete a ruleset for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deletePagesSite': {
		description:
			'Delete a GitHub Pages site. Deletes a GitHub Pages site. For more information, see "[About GitHub Pages](https://docs.github.com/github/working-with-github-pages/about-github-pages). GitHub App permission: administration (write), pages (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deletePullRequestReviewProtection': {
		description:
			"Delete pull request review protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteRelease': {
		description:
			'Delete a release. Users with push access to the repository can delete a release. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteReleaseAsset': {
		description:
			'Delete a release asset. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteRepoRuleset': {
		description:
			'Delete a repository ruleset. Delete a ruleset for a repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.deleteWebhook': {
		description:
			'Delete a repository webhook. Delete a webhook for an organization. GitHub App permission: repository_hooks (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.disableAutomatedSecurityFixes': {
		description:
			'Disable Dependabot security updates. Disables Dependabot security updates for a repository. The authenticated user must have admin access to the repository. For more information, see "[Configuring Dependabot security updates](https://docs.github.com/articles/configuring-automated-security-fixes)". GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.disableDeploymentProtectionRule': {
		description:
			'Disable a custom protection rule for an environment. Disables a custom deployment protection rule for an environment. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.disableImmutableReleases': {
		description:
			'Disable immutable releases. Disables immutable releases for a repository. The authenticated user must have admin access to the repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.disablePrivateVulnerabilityReporting': {
		description:
			'Disable private vulnerability reporting for a repository. Disables private vulnerability reporting for a repository. The authenticated user must have admin access to the repository. For more information, see "[Privately reporting a security vulnerability](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)". GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.disableVulnerabilityAlerts': {
		description:
			'Disable vulnerability alerts. Disables dependency alerts and the dependency graph for a repository. The authenticated user must have admin access to the repository. For more information, see "[About security alerts for vulnerable dependencies](https://docs.github.com/articles/about-security-alerts-for-vulnerable-dependencies)". GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.downloadTarballArchive': {
		description:
			'Download a repository archive (tar). Gets a redirect URL to download a tar archive for a repository. If you omit `:ref`, the repository’s default branch (usually `main`) will be used. Please make sure your HTTP framework is configured to follow redirects or you will need to use the `Location` header to make a second `GET` request. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.downloadZipballArchive': {
		description:
			'Download a repository archive (zip). Gets a redirect URL to download a zip archive for a repository. If you omit `:ref`, the repository’s default branch (usually `main`) will be used. Please make sure your HTTP framework is configured to follow redirects or you will need to use the `Location` header to make a second `GET` request. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.enableAutomatedSecurityFixes': {
		description:
			'Enable Dependabot security updates. Enables Dependabot security updates for a repository. The authenticated user must have admin access to the repository. For more information, see "[Configuring Dependabot security updates](https://docs.github.com/articles/configuring-automated-security-fixes)". GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.enableImmutableReleases': {
		description:
			'Enable immutable releases. Enables immutable releases for a repository. The authenticated user must have admin access to the repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.enablePrivateVulnerabilityReporting': {
		description:
			'Enable private vulnerability reporting for a repository. Enables private vulnerability reporting for a repository. The authenticated user must have admin access to the repository. For more information, see "[Privately reporting a security vulnerability](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)." GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.enableVulnerabilityAlerts': {
		description:
			'Enable vulnerability alerts. Enables dependency alerts and the dependency graph for a repository. The authenticated user must have admin access to the repository. For more information, see "[About security alerts for vulnerable dependencies](https://docs.github.com/articles/about-security-alerts-for-vulnerable-dependencies)". GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.generateReleaseNotes': {
		description:
			'Generate release notes content for a release. Generate a name and body describing a [release](https://docs.github.com/rest/releases/releases#get-a-release). The body content will be markdown formatted and contain information like the changes since last release and users who contributed. The generated release notes are not saved anywhere. They are intended to be generated and used when creating a new release. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'repositories.getAccessRestrictions': {
		description:
			"Get access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getAdminBranchProtection': {
		description:
			"Get admin branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getAllDeploymentProtectionRules': {
		description:
			'Get all deployment protection rules for an environment. Gets all custom deployment protection rules that are enabled for an environment. Anyone with read access to the repository can use this endpoint. For more information about environments, see "[Using environments for deployment](https://docs.github.com/actions/deployment/targeting-different-environments/using-environments-for-deployment)." GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.getAllEnvironments': {
		description:
			'List environments. Lists the environments for a repository. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.getAllStatusCheckContexts': {
		description:
			"Get all status check contexts. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getAllTopics': {
		description:
			'Get all repository topics. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getAppsWithAccessToProtectedBranch': {
		description:
			"Get apps with access to the protected branch. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub... GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getAutolink': {
		description:
			'Get an autolink reference of a repository. This returns a single autolink reference by ID that was configured for the given repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getBranch': {
		description: 'Get a branch. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getBranchProtection': {
		description:
			"Get branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getBranchRules': {
		description:
			'Get rules for a branch. Returns all active rules that apply to the specified branch. The branch does not need to exist; rules that would apply to a branch with that name will be returned. All active rules that apply will be returned, regardless of the level at which they are configured (e.g. repository or organization). Rules in rulesets with "evaluate" or "disabled" enforcement statuses are not returned. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getClones': {
		description:
			'Get repository clones. Get the total number of clones and breakdown per day or week for the last 14 days. Timestamps are aligned to UTC midnight of the beginning of the day or week. Week begins on Monday. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getCodeFrequencyStats': {
		description:
			'Get the weekly commit activity. Returns a weekly aggregate of the number of additions and deletions pushed to a repository. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getCollaboratorPermissionLevel': {
		description:
			'Get repository permissions for a user. Checks the repository permission and role of a collaborator. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getCombinedStatusForRef': {
		description:
			'Get the combined status for a specific reference. Users with pull access in a repository can access a combined view of commit statuses for a given ref. The ref can be a SHA, a branch name, or a tag name. GitHub App permission: statuses (read).',
		riskLevel: 'read',
	},
	'repositories.getCommit': {
		description:
			'Get a commit. Returns the contents of a single commit reference. You must have `read` access for the repository to use this endpoint. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getCommitActivityStats': {
		description:
			'Get the last year of commit activity. Returns the last year of commit activity grouped by week. The `days` array is a group of commits per day, starting on `Sunday`. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getCommitComment': {
		description:
			'Get a commit comment. Gets a specified commit comment. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getCommitSignatureProtection': {
		description:
			"Get commit signature protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getCommunityProfileMetrics': {
		description:
			'Get community profile metrics. Returns all community profile metrics for a repository. The repository cannot be a fork. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getContributorsStats': {
		description:
			'Get all contributor commit activity. Returns the `total` number of commits authored by the contributor. In addition, the response includes a Weekly Hash (`weeks` array) with the following information: GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getCustomDeploymentProtectionRule': {
		description:
			'Get a custom deployment protection rule. Gets an enabled custom deployment protection rule for an environment. Anyone with read access to the repository can use this endpoint. For more information about environments, see "[Using environments for deployment](https://docs.github.com/actions/deployment/targeting-different-environments/using-environments-for-deployment)." GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.getDeployKey': {
		description:
			'Get a deploy key. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getDeployment': {
		description: 'Get a deployment. GitHub App permission: deployments (read).',
		riskLevel: 'read',
	},
	'repositories.getDeploymentBranchPolicy': {
		description:
			'Get a deployment branch policy. Gets a deployment branch or tag policy for an environment. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.getDeploymentStatus': {
		description:
			'Get a deployment status. Users with pull access can view a deployment status for a deployment: GitHub App permission: deployments (read).',
		riskLevel: 'read',
	},
	'repositories.getEnvironment': {
		description:
			'Get an environment. > [!NOTE] > To get information about name patterns that branches must match in order to deploy to this environment, see "[Get a deployment branch policy](https://docs.github.com/rest/deployments/branch-policies#get-a-deployment-branch-policy)." GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.getHashAlgorithm': {
		description:
			'Get the hash algorithm for a repository. Returns the hash algorithm used to store repository objects. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getLatestPagesBuild': {
		description:
			'Get latest Pages build. Gets information about the single most recent build of a GitHub Pages site. GitHub App permission: pages (read).',
		riskLevel: 'read',
	},
	'repositories.getLatestRelease': {
		description:
			'Get the latest release. View the latest published full release for the repository. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getOrgRuleSuite': {
		description:
			'Get an organization rule suite. Gets information about a suite of rule evaluations from within an organization. For more information, see "[Managing rulesets for repositories in your organization](https://docs.github.com/organizations/managing-organization-settings/managing-rulesets-for-repositories-in-your-organization#viewing-insights-for-rulesets)." GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'repositories.getOrgRuleSuites': {
		description:
			'List organization rule suites. Lists suites of rule evaluations at the organization level. For more information, see "[Managing rulesets for repositories in your organization](https://docs.github.com/organizations/managing-organization-settings/managing-rulesets-for-repositories-in-your-organization#viewing-insights-for-rulesets)." GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'repositories.getOrgRuleset': {
		description:
			'Get an organization repository ruleset. Get a repository ruleset for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'repositories.getOrgRulesets': {
		description:
			'Get all organization repository rulesets. Get all the repository rulesets for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'read',
	},
	'repositories.getPages': {
		description:
			'Get a GitHub Pages site. Gets information about a GitHub Pages site. GitHub App permission: pages (read).',
		riskLevel: 'read',
	},
	'repositories.getPagesBuild': {
		description:
			'Get GitHub Pages build. Gets information about a GitHub Pages build. GitHub App permission: pages (read).',
		riskLevel: 'read',
	},
	'repositories.getPagesDeployment': {
		description:
			'Get the status of a GitHub Pages deployment. Gets the current status of a GitHub Pages deployment. GitHub App permission: pages (read).',
		riskLevel: 'read',
	},
	'repositories.getPagesHealthCheck': {
		description:
			"Get a DNS health check for GitHub Pages. Gets a health check of the DNS settings for the `CNAME` record configured for a repository's GitHub Pages. GitHub App permission: administration (write), pages (write).",
		riskLevel: 'read',
	},
	'repositories.getParticipationStats': {
		description:
			"Get the weekly commit count. Returns the total commit counts for the `owner` and total commit counts in `all`. `all` is everyone combined, including the `owner` in the last 52 weeks. If you'd like to get the commit counts for non-owners, you can subtract `owner` from `all`. GitHub App permission: metadata (read).",
		riskLevel: 'read',
	},
	'repositories.getPullRequestReviewProtection': {
		description:
			"Get pull request review protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getPunchCardStats': {
		description:
			'Get the hourly commit count for each day. Each array contains the day number, hour number, and number of commits: GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getReadme': {
		description:
			'Get a repository README. Gets the preferred README for a repository. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getReadmeInDirectory': {
		description:
			'Get a repository README for a directory. Gets the README from a repository directory. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getReleaseAsset': {
		description:
			"Get a release asset. To download the asset's binary content: GitHub App permission: contents (read).",
		riskLevel: 'read',
	},
	'repositories.getReleaseByTag': {
		description:
			'Get a release by tag name. Get a published release with the specified tag. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.getRepoRuleSuite': {
		description:
			'Get a repository rule suite. Gets information about a suite of rule evaluations from within a repository. For more information, see "[Managing rulesets for a repository](https://docs.github.com/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository#viewing-insights-for-rulesets)." GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getRepoRuleSuites': {
		description:
			'List repository rule suites. Lists suites of rule evaluations at the repository level. For more information, see "[Managing rulesets for a repository](https://docs.github.com/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository#viewing-insights-for-rulesets)." GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getRepoRuleset': {
		description:
			'Get a repository ruleset. Get a ruleset for a repository. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getRepoRulesetHistory': {
		description:
			'Get repository ruleset history. Get the history of a repository ruleset. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'repositories.getRepoRulesetVersion': {
		description:
			'Get repository ruleset version. Get a version of a repository ruleset. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'repositories.getRepoRulesets': {
		description:
			'Get all repository rulesets. Get all the rulesets for a repository. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.getStatusChecksProtection': {
		description:
			"Get status checks protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getTeamsWithAccessToProtectedBranch': {
		description:
			"Get teams with access to the protected branch. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub... GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getTopPaths': {
		description:
			'Get top referral paths. Get the top 10 popular contents over the last 14 days. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getTopReferrers': {
		description:
			'Get top referral sources. Get the top 10 referrers over the last 14 days. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getUsersWithAccessToProtectedBranch': {
		description:
			"Get users with access to the protected branch. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub... GitHub App permission: administration (read).",
		riskLevel: 'read',
	},
	'repositories.getViews': {
		description:
			'Get page views. Get the total number of views and breakdown per day or week for the last 14 days. Timestamps are aligned to UTC midnight of the beginning of the day or week. Week begins on Monday. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.getWebhook': {
		description:
			'Get a repository webhook. Returns a webhook configured in a repository. To get only the webhook `config` properties, see "[Get a webhook configuration for a repository](https://docs.github.com/rest/webhooks/repo-config#get-a-webhook-configuration-for-a-repository)." GitHub App permission: repository_hooks (read).',
		riskLevel: 'read',
	},
	'repositories.getWebhookConfigForRepo': {
		description:
			'Get a webhook configuration for a repository. Returns the webhook configuration for a repository. To get more information about the webhook, including the `active` state and `events`, use "[Get a repository webhook](https://docs.github.com/rest/webhooks/repos#get-a-repository-webhook)." GitHub App permission: repository_hooks (read).',
		riskLevel: 'read',
	},
	'repositories.getWebhookDelivery': {
		description:
			'Get a delivery for a repository webhook. Returns a delivery for a webhook configured in a repository. GitHub App permission: repository_hooks (read).',
		riskLevel: 'read',
	},
	'repositories.listActivities': {
		description:
			'List repository activities. Lists a detailed history of changes to a repository, such as pushes, merges, force pushes, and branch changes, and associates these changes with commits and users. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.listAttestations': {
		description:
			'List attestations. List a collection of artifact attestations with a given subject digest that are associated with a repository. GitHub App permission: attestations (read).',
		riskLevel: 'read',
	},
	'repositories.listAutolinks': {
		description:
			'Get all autolinks of a repository. Gets all autolinks that are configured for a repository. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.listBranchesForHeadCommit': {
		description:
			"List branches for HEAD commit. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: contents (read).",
		riskLevel: 'read',
	},
	'repositories.listCollaborators': {
		description:
			'List repository collaborators. For organization-owned repositories, the list of collaborators includes outside collaborators, organization members that are direct collaborators, organization members with access through team memberships, organization members with access through default organization permissions, and organization owners. The `permissions` hash returned in the response contains the base role... GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listCommentsForCommit': {
		description:
			'List commit comments. Lists the comments for a specified commit. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listCommitCommentsForRepo': {
		description:
			'List commit comments for a repository. Lists the commit comments for a specified repository. Comments are ordered by ascending ID. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listCommitStatusesForRef': {
		description:
			'List commit statuses for a reference. Users with pull access in a repository can view commit statuses for a given ref. The ref can be a SHA, a branch name, or a tag name. Statuses are returned in reverse chronological order. The first status in the list will be the latest one. GitHub App permission: statuses (read).',
		riskLevel: 'read',
	},
	'repositories.listContributors': {
		description:
			'List repository contributors. Lists contributors to the specified repository and sorts them by the number of commits per contributor in descending order. This endpoint may return information that is a few hours old because the GitHub REST API caches contributor data to improve performance. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listCustomDeploymentRuleIntegrations': {
		description:
			'List custom deployment rule integrations available for an environment. Gets all custom deployment protection rule integrations that are available for an environment. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.listDeployKeys': {
		description:
			'List deploy keys. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.listDeploymentBranchPolicies': {
		description:
			'List deployment branch policies. Lists the deployment branch policies for an environment. GitHub App permission: actions (read).',
		riskLevel: 'read',
	},
	'repositories.listDeploymentStatuses': {
		description:
			'List deployment statuses. Users with pull access can view deployment statuses for a deployment: GitHub App permission: deployments (read).',
		riskLevel: 'read',
	},
	'repositories.listDeployments': {
		description:
			'List deployments. Simple filtering of deployments is available via query parameters: GitHub App permission: deployments (read).',
		riskLevel: 'read',
	},
	'repositories.listForOrg': {
		description:
			'List organization repositories. Lists repositories for the specified organization. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listInvitations': {
		description:
			'List repository invitations. When authenticating as a user with admin rights to a repository, this endpoint will list all currently open repository invitations. GitHub App permission: administration (read), private_repository_invitations (read).',
		riskLevel: 'read',
	},
	'repositories.listInvitationsForAuthenticatedUser': {
		description:
			'List repository invitations for the authenticated user. When authenticating as a user, this endpoint will list all currently open repository invitations for that user. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.listIssueTypes': {
		description:
			'List issue types for a repository. Lists enabled issue types inherited from the repository owner. OAuth app tokens and personal access tokens (classic) need the `repo` scope to use this endpoint. Fine-grained access tokens require the "Metadata" repository permission (read). GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listLanguages': {
		description:
			'List repository languages. Lists languages for the specified repository. The value shown for each language is the number of bytes of code written in that language. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listPagesBuilds': {
		description:
			'List GitHub Pages builds. Lists builts of a GitHub Pages site. GitHub App permission: pages (read).',
		riskLevel: 'read',
	},
	'repositories.listPlanningStatuses': {
		description:
			"List planning statuses for a repository. Lists the selectable planning statuses available. Planning statuses are returned in deterministic display order: Backlog, Todo, In progress, In review, Done, Not planned, and Duplicate. Clients should expect new keys to be added. Returns `404 Not Found` when issue statuses aren't available in the repository. GitHub App permission: issues (read).",
		riskLevel: 'read',
	},
	'repositories.listPublic': {
		description:
			'List public repositories. Lists all public repositories in the order that they were created. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listPullRequestsAssociatedWithCommit': {
		description:
			'List pull requests associated with a commit. Lists the merged pull request that introduced the commit to the repository. If the commit is not present in the default branch, it will return merged and open pull requests associated with the commit. GitHub App permission: pull_requests (read).',
		riskLevel: 'read',
	},
	'repositories.listReleaseAssets': {
		description: 'List release assets. GitHub App permission: contents (read).',
		riskLevel: 'read',
	},
	'repositories.listTags': {
		description:
			'List repository tags. GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'repositories.listTeams': {
		description:
			'List repository teams. Lists the teams that have access to the specified repository and that are also visible to the authenticated user. GitHub App permission: administration (read).',
		riskLevel: 'read',
	},
	'repositories.listWebhookDeliveries': {
		description:
			'List deliveries for a repository webhook. Returns a list of webhook deliveries for a webhook configured in a repository. GitHub App permission: repository_hooks (read).',
		riskLevel: 'read',
	},
	'repositories.listWebhooks': {
		description:
			'List repository webhooks. Lists webhooks for a repository. `last response` may return null if there have not been any deliveries within 30 days. GitHub App permission: repository_hooks (read).',
		riskLevel: 'read',
	},
	'repositories.merge': {
		description: 'Merge a branch. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.mergeUpstream': {
		description:
			'Sync a fork branch with the upstream repository. Sync a branch of a forked repository to keep it up-to-date with the upstream repository. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.pingWebhook': {
		description:
			'Ping a repository webhook. This will trigger a [ping event](https://docs.github.com/webhooks/#ping-event) to be sent to the hook. GitHub App permission: repository_hooks (read).',
		riskLevel: 'write',
	},
	'repositories.redeliverWebhookDelivery': {
		description:
			'Redeliver a delivery for a repository webhook. Redeliver a webhook delivery for a webhook configured in a repository. GitHub App permission: repository_hooks (write).',
		riskLevel: 'write',
	},
	'repositories.removeAppAccessRestrictions': {
		description:
			"Remove app access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.removeCollaborator': {
		description:
			'Remove a repository collaborator. Removes a collaborator from a repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.removeStatusCheckContexts': {
		description:
			"Remove status check contexts. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.removeStatusCheckProtection': {
		description:
			"Remove status check protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.removeTeamAccessRestrictions': {
		description:
			"Remove team access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.removeUserAccessRestrictions': {
		description:
			"Remove user access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.renameBranch': {
		description:
			'Rename a branch. Renames a branch in a repository. GitHub App permission: contents (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.replaceAllTopics': {
		description:
			'Replace all repository topics. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.requestPagesBuild': {
		description:
			'Request a GitHub Pages build. You can request that your site be built from the latest revision on the default branch. This has the same effect as pushing a commit to your default branch, but does not require an additional commit. Manually triggering page builds can be helpful when diagnosing build warnings and failures. GitHub App permission: pages (write).',
		riskLevel: 'write',
	},
	'repositories.setAdminBranchProtection': {
		description:
			"Set admin branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.setAppAccessRestrictions': {
		description:
			"Set app access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.setStatusCheckContexts': {
		description:
			"Set status check contexts. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.setTeamAccessRestrictions': {
		description:
			"Set team access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.setUserAccessRestrictions': {
		description:
			"Set user access restrictions. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.testPushWebhook': {
		description:
			'Test the push repository webhook. This will trigger the hook with the latest push to the current repository if the hook is subscribed to `push` events. If the hook is not subscribed to `push` events, the server will respond with 204 but no test POST will be generated. GitHub App permission: repository_hooks (read).',
		riskLevel: 'write',
	},
	'repositories.transfer': {
		description:
			'Transfer a repository. A transfer request will need to be accepted by the new owner when transferring a personal repository to another user. The response will contain the original `owner`, and the transfer will continue asynchronously. For more details on the requirements to transfer personal and organization-owned repositories, see [about repository... GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.update': {
		description:
			"Update a repository. **Note**: To edit a repository's topics, use the [Replace all repository topics](https://docs.github.com/rest/repos/repos#replace-all-repository-topics) endpoint. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.updateBranchProtection': {
		description:
			"Update branch protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'repositories.updateCommitComment': {
		description:
			'Update a commit comment. Updates the contents of a specified commit comment. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'repositories.updateDeploymentBranchPolicy': {
		description:
			'Update a deployment branch policy. Updates a deployment branch or tag policy for an environment. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.updateInformationAboutPagesSite': {
		description:
			'Update information about a GitHub Pages site. Updates information for a GitHub Pages site. For more information, see "[About GitHub Pages](https://docs.github.com/github/working-with-github-pages/about-github-pages). GitHub App permission: administration (write), pages (write).',
		riskLevel: 'write',
	},
	'repositories.updateInvitation': {
		description:
			'Update a repository invitation. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.updateOrgRuleset': {
		description:
			'Update an organization repository ruleset. Update a ruleset for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'repositories.updatePullRequestReviewProtection': {
		description:
			"Update pull request review protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help... GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.updateReleaseAsset': {
		description:
			'Update a release asset. Users with push access to the repository can edit a release asset. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'repositories.updateRepoRuleset': {
		description:
			'Update a repository ruleset. Update a ruleset for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'repositories.updateStatusCheckProtection': {
		description:
			"Update status check protection. Protected branches are available in public repositories with GitHub Free and GitHub Free for organizations, and in public and private repositories with GitHub Pro, GitHub Team, GitHub Enterprise Cloud, and GitHub Enterprise Server. For more information, see [GitHub's products](https://docs.github.com/github/getting-started-with-github/githubs-products) in the GitHub Help documentation. GitHub App permission: administration (write).",
		riskLevel: 'write',
	},
	'repositories.updateWebhook': {
		description:
			'Update a repository webhook. Updates a webhook configured in a repository. If you previously had a `secret` set, you must provide the same `secret` or set a new `secret` or the secret will be removed. If you are only updating individual webhook `config` properties, use "[Update a webhook configuration for a... GitHub App permission: repository_hooks (write).',
		riskLevel: 'write',
	},
	'repositories.updateWebhookConfigForRepo': {
		description:
			'Update a webhook configuration for a repository. Updates the webhook configuration for a repository. To update more information about the webhook, including the `active` state and `events`, use "[Update a repository webhook](https://docs.github.com/rest/webhooks/repos#update-a-repository-webhook)." GitHub App permission: repository_hooks (write).',
		riskLevel: 'write',
	},
	'repositories.uploadReleaseAsset': {
		description:
			'Upload a release asset. This endpoint makes use of a [Hypermedia relation](https://docs.github.com/rest/using-the-rest-api/getting-started-with-the-rest-api#hypermedia) to determine which URL to access. The endpoint you call to upload release assets is specific to your release. Use the `upload_url` returned in the response of the [Create a release... Not available to GitHub App tokens: needs a personal access token or OAuth app token.',
		riskLevel: 'write',
	},
	'search.code': {
		description:
			'Search code. Searches for query terms inside of a file. This method returns up to 100 results [per page](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api).',
		riskLevel: 'read',
	},
	'search.commits': {
		description:
			'Search commits. Find commits via various criteria on the default branch (usually `main`). This method returns up to 100 results [per page](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api).',
		riskLevel: 'read',
	},
	'search.labels': {
		description:
			'Search labels. Find labels in a repository with names or descriptions that match search keywords. Returns up to 100 results [per page](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api). GitHub App permission: metadata (read).',
		riskLevel: 'read',
	},
	'search.topics': {
		description:
			'Search topics. Find topics via various criteria. Results are sorted by best match. This method returns up to 100 results [per page](https://docs.github.com/rest/guides/using-pagination-in-the-rest-api). See "[Searching topics](https://docs.github.com/articles/searching-topics/)" for a detailed list of qualifiers.',
		riskLevel: 'read',
	},
	'secretScanning.bulkCreateOrgCustomPatterns': {
		description:
			'Bulk create organization custom patterns. Bulk creates secret scanning custom patterns for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'secretScanning.bulkCreateRepoCustomPatterns': {
		description:
			'Bulk create repository custom patterns. Bulk creates secret scanning custom patterns for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'secretScanning.bulkDeleteOrgCustomPatterns': {
		description:
			'Bulk delete organization custom patterns. Bulk deletes secret scanning custom patterns for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'secretScanning.bulkDeleteRepoCustomPatterns': {
		description:
			'Bulk delete repository custom patterns. Bulk deletes secret scanning custom patterns for a repository. GitHub App permission: administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'secretScanning.createPushProtectionBypass': {
		description:
			'Create a push protection bypass. Creates a bypass for a previously push protected secret. GitHub App permission: contents (write).',
		riskLevel: 'write',
	},
	'secretScanning.getAlert': {
		description:
			'Get a secret scanning alert. Gets a single secret scanning alert detected in an eligible repository. GitHub App permission: secret_scanning_alerts (read).',
		riskLevel: 'read',
	},
	'secretScanning.getScanHistory': {
		description:
			'Get secret scanning scan history for a repository. Lists the latest default incremental and backfill scans by type for a repository. GitHub App permission: secret_scanning_alerts (read).',
		riskLevel: 'read',
	},
	'secretScanning.listAlertsForOrg': {
		description:
			'List secret scanning alerts for an organization. Lists secret scanning alerts for eligible repositories in an organization, from newest to oldest. GitHub App permission: secret_scanning_alerts (read).',
		riskLevel: 'read',
	},
	'secretScanning.listAlertsForRepo': {
		description:
			'List secret scanning alerts for a repository. Lists secret scanning alerts for an eligible repository, from newest to oldest. GitHub App permission: secret_scanning_alerts (read).',
		riskLevel: 'read',
	},
	'secretScanning.listLocationsForAlert': {
		description:
			'List locations for a secret scanning alert. Lists all locations for a given secret scanning alert for an eligible repository. GitHub App permission: secret_scanning_alerts (read).',
		riskLevel: 'read',
	},
	'secretScanning.listOrgCustomPatterns': {
		description:
			'List organization custom patterns. Lists secret scanning custom patterns for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'secretScanning.listOrgPatternConfigs': {
		description:
			'List organization pattern configurations. Lists the secret scanning pattern configurations for an organization. GitHub App permission: organization_administration (read).',
		riskLevel: 'read',
	},
	'secretScanning.listRepoCustomPatterns': {
		description:
			'List repository custom patterns. Lists secret scanning custom patterns for a repository. GitHub App permission: administration (write).',
		riskLevel: 'read',
	},
	'secretScanning.updateAlert': {
		description:
			'Update a secret scanning alert. Updates the status of a secret scanning alert in an eligible repository. GitHub App permission: secret_scanning_alerts (write).',
		riskLevel: 'write',
	},
	'secretScanning.updateOrgCustomPattern': {
		description:
			'Update an organization custom pattern. Updates a secret scanning custom pattern for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'secretScanning.updateOrgPatternConfigs': {
		description:
			'Update organization pattern configurations. Updates the secret scanning pattern configurations for an organization. GitHub App permission: organization_administration (write).',
		riskLevel: 'write',
	},
	'secretScanning.updateRepoCustomPattern': {
		description:
			'Update a repository custom pattern. Updates a secret scanning custom pattern for a repository. GitHub App permission: administration (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.createFork': {
		description:
			'Create a temporary private fork. Create a temporary private fork to collaborate on fixing a security vulnerability in a repository. GitHub App permission: administration (write), repository_advisories (read).',
		riskLevel: 'write',
	},
	'securityAdvisories.createPrivateVulnerabilityReport': {
		description:
			'Privately report a security vulnerability. Report a security vulnerability to the maintainers of the repository. See "[Privately reporting a security vulnerability](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)" for more information about private vulnerability reporting. GitHub App permission: repository_advisories (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.createRepositoryAdvisory': {
		description:
			'Create a repository security advisory. Creates a new repository security advisory. GitHub App permission: repository_advisories (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.createRepositoryAdvisoryComment': {
		description:
			'Create a repository advisory comment. Creates a comment on a repository security advisory. GitHub App permission: repository_advisories (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.createRepositoryAdvisoryCveRequest': {
		description:
			'Request a CVE for a repository security advisory. If you want a CVE identification number for the security vulnerability in your project, and don\'t already have one, you can request a CVE identification number from GitHub. For more information see "[Requesting a CVE identification... GitHub App permission: repository_advisories (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.getGlobalAdvisory': {
		description:
			'Get a global security advisory. Gets a global security advisory using its GitHub Security Advisory (GHSA) identifier.',
		riskLevel: 'read',
	},
	'securityAdvisories.getRepositoryAdvisory': {
		description:
			'Get a repository security advisory. Get a repository security advisory using its GitHub Security Advisory (GHSA) identifier. GitHub App permission: repository_advisories (read).',
		riskLevel: 'read',
	},
	'securityAdvisories.getRepositoryAdvisoryComment': {
		description:
			"Get a repository advisory comment. Get a comment on a repository security advisory using the comment's ID. GitHub App permission: repository_advisories (read).",
		riskLevel: 'read',
	},
	'securityAdvisories.listGlobalAdvisories': {
		description:
			'List global security advisories. Lists all global security advisories that match the specified parameters. If no other parameters are defined, the request will return only GitHub-reviewed advisories that are not malware.',
		riskLevel: 'read',
	},
	'securityAdvisories.listOrgRepositoryAdvisories': {
		description:
			'List repository security advisories for an organization. Lists repository security advisories for an organization. GitHub App permission: repository_advisories (write).',
		riskLevel: 'read',
	},
	'securityAdvisories.listRepositoryAdvisories': {
		description:
			'List repository security advisories. Lists security advisories in a repository. GitHub App permission: repository_advisories (read).',
		riskLevel: 'read',
	},
	'securityAdvisories.listRepositoryAdvisoryComments': {
		description:
			'List repository security advisory comments. Lists comments on a repository security advisory. GitHub App permission: repository_advisories (read).',
		riskLevel: 'read',
	},
	'securityAdvisories.updateRepositoryAdvisory': {
		description:
			'Update a repository security advisory. Update a repository security advisory using its GitHub Security Advisory (GHSA) identifier. GitHub App permission: repository_advisories (write).',
		riskLevel: 'write',
	},
	'securityAdvisories.updateRepositoryAdvisoryComment': {
		description:
			"Update a repository advisory comment. Update the body of a comment on a repository security advisory using the comment's ID. GitHub App permission: repository_advisories (write).",
		riskLevel: 'write',
	},
	'teams.addOrUpdateMembershipForUserInOrg': {
		description:
			'Add or update team membership for a user. Adds an organization member to a team. An authenticated organization owner or team maintainer can add organization members to a team. GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'teams.addOrUpdateRepoPermissionsInOrg': {
		description:
			"Add or update team repository permissions. To add a repository to a team or update the team's permission on a repository, the authenticated user must have admin access to the repository, and must be able to see the team. The repository must be owned by the organization, or a direct fork of a repository owned by the organization. You will get a `422 Unprocessable Entity` status if you attempt to add a repository... GitHub App permission: members (read), administration (write).",
		riskLevel: 'write',
	},
	'teams.checkPermissionsForRepoInOrg': {
		description:
			'Check team permissions for a repository. Checks whether a team has `admin`, `push`, `maintain`, `triage`, or `pull` permission for a repository. Repositories inherited through a parent team will also be checked. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.create': {
		description:
			'Create a team. To create a team, the authenticated user must be a member or owner of `{org}`. By default, organization members can create teams. Organization owners can limit team creation to organization owners. For more information, see "[Setting team creation permissions](https://docs.github.com/articles/setting-team-creation-permissions-in-your-organization)." GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'teams.deleteInOrg': {
		description:
			'Delete a team. To delete a team, the authenticated user must be an organization owner or team maintainer. GitHub App permission: members (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teams.getByName': {
		description:
			'Get a team by name. Gets a team using the team\'s `slug`. To create the `slug`, GitHub replaces special characters in the `name` string, changes all words to lowercase, and replaces spaces with a `-` separator. For example, `"My TEam Näme"` would become `my-team-name`. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.getMembershipForUserInOrg': {
		description:
			'Get team membership for a user. Team members will include the members of child teams. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.list': {
		description:
			'List teams. Lists all teams in an organization that are visible to the authenticated user. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.listChildInOrg': {
		description:
			'List child teams. Lists the child teams of the team specified by `{team_slug}`. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.listForAuthenticatedUser': {
		description:
			'List teams for the authenticated user. List all of the teams across all of the organizations to which the authenticated user belongs.',
		riskLevel: 'read',
	},
	'teams.listMembersInOrg': {
		description:
			'List team members. Team members will include the members of child teams. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.listPendingInvitationsInOrg': {
		description:
			'List pending team invitations. The return hash contains a `role` field which refers to the Organization Invitation role and will be one of the following values: `direct_member`, `admin`, `billing_manager`, `hiring_manager`, or `reinstate`. If the invitee is not a GitHub member, the `login` field in the return hash will be `null`. GitHub App permission: members (read).',
		riskLevel: 'read',
	},
	'teams.listReposInOrg': {
		description:
			"List team repositories. Lists a team's repositories visible to the authenticated user. GitHub App permission: members (read).",
		riskLevel: 'read',
	},
	'teams.removeMembershipForUserInOrg': {
		description:
			"Remove team membership for a user. To remove a membership between a user and a team, the authenticated user must have 'admin' permissions to the team or be an owner of the organization that the team is associated with. Removing team membership does not delete the user, it just removes their membership from the team. GitHub App permission: members (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teams.removeRepoInOrg': {
		description:
			'Remove a repository from a team. If the authenticated user is an organization owner or a team maintainer, they can remove any repositories from the team. To remove a repository from a team as an organization member, the authenticated user must have admin access to the repository and must be able to see the team. This does not delete the repository, it just removes it from the team. GitHub App permission: members (read), administration (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teams.updateInOrg': {
		description:
			'Update a team. To edit a team, the authenticated user must either be an organization owner or a team maintainer. GitHub App permission: members (write).',
		riskLevel: 'write',
	},
	'users.addEmailForAuthenticatedUser': {
		description:
			'Add an email address for the authenticated user. OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint. GitHub App permission: emails (write).',
		riskLevel: 'write',
	},
	'users.addSocialAccountForAuthenticatedUser': {
		description:
			"Add social accounts for the authenticated user. Add one or more social accounts to the authenticated user's profile. GitHub App permission: profile (write).",
		riskLevel: 'write',
	},
	'users.block': {
		description:
			'Block a user. Blocks the given user and returns a 204. If the authenticated user cannot block the given user a 422 is returned. GitHub App permission: blocking (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.checkBlocked': {
		description:
			'Check if a user is blocked by the authenticated user. Returns a 204 if the given user is blocked by the authenticated user. Returns a 404 if the given user is not blocked by the authenticated user, or if the given user account has been identified as spam by GitHub. GitHub App permission: blocking (read).',
		riskLevel: 'read',
	},
	'users.checkFollowingForUser': {
		description: 'Check if a user follows another user.',
		riskLevel: 'read',
	},
	'users.checkPersonIsFollowedByAuthenticated': {
		description:
			'Check if a person is followed by the authenticated user. GitHub App permission: followers (read).',
		riskLevel: 'read',
	},
	'users.createGpgKeyForAuthenticatedUser': {
		description:
			"Create a GPG key for the authenticated user. Adds a GPG key to the authenticated user's GitHub account. GitHub App permission: gpg_keys (write).",
		riskLevel: 'write',
	},
	'users.createIssueFieldForAuthenticatedUser': {
		description:
			"Create an issue field. Creates a new issue field for the authenticated user's personal account. GitHub App permission: user_issue_fields (write).",
		riskLevel: 'write',
	},
	'users.createIssueTypeForAuthenticatedUser': {
		description:
			"Create an issue type. Creates a new issue type for the authenticated user's personal account. GitHub App permission: user_issue_types (write).",
		riskLevel: 'write',
	},
	'users.createPublicSshKeyForAuthenticatedUser': {
		description:
			"Create a public SSH key for the authenticated user. Adds a public SSH key to the authenticated user's GitHub account. GitHub App permission: keys (write).",
		riskLevel: 'write',
	},
	'users.createSshSigningKeyForAuthenticatedUser': {
		description:
			"Create a SSH signing key for the authenticated user. Creates an SSH signing key for the authenticated user's GitHub account. GitHub App permission: git_signing_ssh_public_keys (write).",
		riskLevel: 'write',
	},
	'users.deleteAttestationsBulk': {
		description:
			'Delete attestations in bulk. Delete artifact attestations in bulk by either subject digests or unique ID. GitHub App permission: attestations (write).',
		riskLevel: 'write',
	},
	'users.deleteAttestationsById': {
		description:
			'Delete attestations by ID. Delete an artifact attestation by unique ID that is associated with a repository owned by a user. GitHub App permission: attestations (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteAttestationsBySubjectDigest': {
		description:
			'Delete attestations by subject digest. Delete an artifact attestation by subject digest. GitHub App permission: attestations (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteEmailForAuthenticatedUser': {
		description:
			'Delete an email address for the authenticated user. OAuth app tokens and personal access tokens (classic) need the `user` scope to use this endpoint. GitHub App permission: emails (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteGpgKeyForAuthenticatedUser': {
		description:
			"Delete a GPG key for the authenticated user. Removes a GPG key from the authenticated user's GitHub account. GitHub App permission: gpg_keys (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteIssueFieldForAuthenticatedUser': {
		description:
			'Delete an issue field. Deletes an issue field for the authenticated user. GitHub App permission: user_issue_fields (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteIssueTypeForAuthenticatedUser': {
		description:
			'Delete an issue type. Deletes an issue type for the authenticated user. GitHub App permission: user_issue_types (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deletePublicSshKeyForAuthenticatedUser': {
		description:
			"Delete a public SSH key for the authenticated user. Removes a public SSH key from the authenticated user's GitHub account. GitHub App permission: keys (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteSocialAccountForAuthenticatedUser': {
		description:
			"Delete social accounts for the authenticated user. Deletes one or more social accounts from the authenticated user's profile. GitHub App permission: profile (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.deleteSshSigningKeyForAuthenticatedUser': {
		description:
			"Delete an SSH signing key for the authenticated user. Deletes an SSH signing key from the authenticated user's GitHub account. GitHub App permission: git_signing_ssh_public_keys (write).",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.follow': {
		description:
			'Follow a user. Note that you\'ll need to set `Content-Length` to zero when calling out to this endpoint. For more information, see "[HTTP verbs](https://docs.github.com/rest/guides/getting-started-with-the-rest-api#http-method)." GitHub App permission: followers (write).',
		riskLevel: 'write',
	},
	'users.getGpgKeyForAuthenticatedUser': {
		description:
			'Get a GPG key for the authenticated user. View extended details for a single GPG key. GitHub App permission: gpg_keys (read).',
		riskLevel: 'read',
	},
	'users.getPublicSshKeyForAuthenticatedUser': {
		description:
			'Get a public SSH key for the authenticated user. View extended details for a single public SSH key. GitHub App permission: keys (read).',
		riskLevel: 'read',
	},
	'users.getSshSigningKeyForAuthenticatedUser': {
		description:
			'Get an SSH signing key for the authenticated user. Gets extended details for an SSH signing key. GitHub App permission: git_signing_ssh_public_keys (read).',
		riskLevel: 'read',
	},
	'users.listAttestations': {
		description:
			'List attestations. List a collection of artifact attestations with a given subject digest that are associated with repositories owned by a user.',
		riskLevel: 'read',
	},
	'users.listAttestationsBulk': {
		description:
			'List attestations by bulk subject digests. List a collection of artifact attestations associated with any entry in a list of subject digests owned by a user.',
		riskLevel: 'write',
	},
	'users.listBlockedByAuthenticatedUser': {
		description:
			"List users blocked by the authenticated user. List the users you've blocked on your personal account. GitHub App permission: blocking (read).",
		riskLevel: 'read',
	},
	'users.listEmailsForAuthenticatedUser': {
		description:
			'List email addresses for the authenticated user. Lists all of your email addresses, and specifies which one is visible to the public. GitHub App permission: emails (read).',
		riskLevel: 'read',
	},
	'users.listFollowedByAuthenticatedUser': {
		description:
			'List the people the authenticated user follows. Lists the people who the authenticated user follows. GitHub App permission: followers (read).',
		riskLevel: 'read',
	},
	'users.listFollowersForAuthenticatedUser': {
		description:
			'List followers of the authenticated user. Lists the people following the authenticated user. GitHub App permission: followers (read).',
		riskLevel: 'read',
	},
	'users.listFollowersForUser': {
		description:
			'List followers of a user. Lists the people following the specified user.',
		riskLevel: 'read',
	},
	'users.listFollowingForUser': {
		description:
			'List the people a user follows. Lists the people who the specified user follows.',
		riskLevel: 'read',
	},
	'users.listGpgKeysForAuthenticatedUser': {
		description:
			"List GPG keys for the authenticated user. Lists the current user's GPG keys. GitHub App permission: gpg_keys (read).",
		riskLevel: 'read',
	},
	'users.listGpgKeysForUser': {
		description:
			'List GPG keys for a user. Lists the GPG keys for a user. This information is accessible by anyone.',
		riskLevel: 'read',
	},
	'users.listIssueFieldsForAuthenticatedUser': {
		description:
			'List issue fields. Lists all issue fields for the authenticated user. OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint. GitHub App permission: user_issue_fields (read).',
		riskLevel: 'read',
	},
	'users.listIssueTypesForAuthenticatedUser': {
		description:
			'List issue types. Lists all issue types for the authenticated user. OAuth app tokens and personal access tokens (classic) need the `read:user` scope to use this endpoint. GitHub App permission: user_issue_types (read).',
		riskLevel: 'read',
	},
	'users.listPublicEmailsForAuthenticatedUser': {
		description:
			'List public email addresses for the authenticated user. Lists your publicly visible email address, which you can set with the [Set primary email visibility for the authenticated user](https://docs.github.com/rest/users/emails#set-primary-email-visibility-for-the-authenticated-user) endpoint. GitHub App permission: emails (read).',
		riskLevel: 'read',
	},
	'users.listPublicKeysForUser': {
		description:
			'List public keys for a user. Lists the _verified_ public SSH keys for a user. This is accessible by anyone. GitHub App permission: keys (read).',
		riskLevel: 'read',
	},
	'users.listPublicSshKeysForAuthenticatedUser': {
		description:
			"List public SSH keys for the authenticated user. Lists the public SSH keys for the authenticated user's GitHub account. GitHub App permission: keys (read).",
		riskLevel: 'read',
	},
	'users.listSocialAccountsForAuthenticatedUser': {
		description:
			'List social accounts for the authenticated user. Lists all of your social accounts.',
		riskLevel: 'read',
	},
	'users.listSocialAccountsForUser': {
		description:
			'List social accounts for a user. Lists social media accounts for a user. This endpoint is accessible by anyone.',
		riskLevel: 'read',
	},
	'users.listSshSigningKeysForAuthenticatedUser': {
		description:
			"List SSH signing keys for the authenticated user. Lists the SSH signing keys for the authenticated user's GitHub account. GitHub App permission: git_signing_ssh_public_keys (read).",
		riskLevel: 'read',
	},
	'users.listSshSigningKeysForUser': {
		description:
			'List SSH signing keys for a user. Lists the SSH signing keys for a user. This operation is accessible by anyone.',
		riskLevel: 'read',
	},
	'users.setPrimaryEmailVisibilityForAuthenticatedUser': {
		description:
			'Set primary email visibility for the authenticated user. Sets the visibility for your primary email addresses. GitHub App permission: emails (write).',
		riskLevel: 'write',
	},
	'users.unblock': {
		description:
			'Unblock a user. Unblocks the given user and returns a 204. GitHub App permission: blocking (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.unfollow': {
		description:
			'Unfollow a user. OAuth app tokens and personal access tokens (classic) need the `user:follow` scope to use this endpoint. GitHub App permission: followers (write).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'users.updateIssueFieldForAuthenticatedUser': {
		description:
			'Update an issue field. Updates an issue field for the authenticated user. GitHub App permission: user_issue_fields (write).',
		riskLevel: 'write',
	},
	'users.updateIssueTypeForAuthenticatedUser': {
		description:
			'Update an issue type. Updates an issue type for the authenticated user. GitHub App permission: user_issue_types (write).',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof githubGeneratedEndpointsNested
>;
