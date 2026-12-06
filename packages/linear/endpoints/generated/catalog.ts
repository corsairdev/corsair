// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// One entry per operation in the manifest. Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { linearSchemaEntry } from '../graphql-schema';
import { createLinearOperation as op } from '../operations';

export const linearGeneratedEndpointsNested = {
	agentActivities: {
		create: op('agentActivities.create'),
		get: op('agentActivities.get'),
		list: op('agentActivities.list'),
	},
	agentSessions: {
		createOnComment: op('agentSessions.createOnComment'),
		createOnIssue: op('agentSessions.createOnIssue'),
		get: op('agentSessions.get'),
		list: op('agentSessions.list'),
		update: op('agentSessions.update'),
		updateExternalUrl: op('agentSessions.updateExternalUrl'),
	},
	agentSkills: {
		create: op('agentSkills.create'),
		delete: op('agentSkills.delete'),
		get: op('agentSkills.get'),
		list: op('agentSkills.list'),
		update: op('agentSkills.update'),
	},
	applications: {
		info: op('applications.info'),
	},
	attachments: {
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		linkDiscord: op('attachments.linkDiscord'),
		linkFront: op('attachments.linkFront'),
		linkGitHubIssue: op('attachments.linkGitHubIssue'),
		linkGitHubPr: op('attachments.linkGitHubPr'),
		linkGitLabMr: op('attachments.linkGitLabMr'),
		linkIntercom: op('attachments.linkIntercom'),
		linkJiraIssue: op('attachments.linkJiraIssue'),
		linkSalesforce: op('attachments.linkSalesforce'),
		linkSlack: op('attachments.linkSlack'),
		linkUrl: op('attachments.linkUrl'),
		linkZendesk: op('attachments.linkZendesk'),
		list: op('attachments.list'),
		listForUrl: op('attachments.listForUrl'),
		sources: op('attachments.sources'),
		syncToSlack: op('attachments.syncToSlack'),
		update: op('attachments.update'),
	},
	auditEntries: {
		list: op('auditEntries.list'),
		listTypes: op('auditEntries.listTypes'),
	},
	comments: {
		get: op('comments.get'),
		listAll: op('comments.listAll'),
		resolve: op('comments.resolve'),
		unresolve: op('comments.unresolve'),
	},
	contacts: {
		create: op('contacts.create'),
	},
	customViews: {
		create: op('customViews.create'),
		delete: op('customViews.delete'),
		get: op('customViews.get'),
		hasSubscribers: op('customViews.hasSubscribers'),
		list: op('customViews.list'),
		update: op('customViews.update'),
	},
	customerNeeds: {
		archive: op('customerNeeds.archive'),
		create: op('customerNeeds.create'),
		createFromAttachment: op('customerNeeds.createFromAttachment'),
		delete: op('customerNeeds.delete'),
		get: op('customerNeeds.get'),
		list: op('customerNeeds.list'),
		unarchive: op('customerNeeds.unarchive'),
		update: op('customerNeeds.update'),
	},
	customerStatuses: {
		create: op('customerStatuses.create'),
		delete: op('customerStatuses.delete'),
		get: op('customerStatuses.get'),
		list: op('customerStatuses.list'),
		update: op('customerStatuses.update'),
	},
	customerTiers: {
		create: op('customerTiers.create'),
		delete: op('customerTiers.delete'),
		get: op('customerTiers.get'),
		list: op('customerTiers.list'),
		update: op('customerTiers.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		merge: op('customers.merge'),
		unsync: op('customers.unsync'),
		update: op('customers.update'),
		upsert: op('customers.upsert'),
	},
	cycles: {
		archive: op('cycles.archive'),
		get: op('cycles.get'),
		shiftAll: op('cycles.shiftAll'),
		startUpcomingCycleToday: op('cycles.startUpcomingCycleToday'),
		update: op('cycles.update'),
	},
	dependencyPackages: {
		metadata: op('dependencyPackages.metadata'),
	},
	documents: {
		contentHistory: op('documents.contentHistory'),
		create: op('documents.create'),
		delete: op('documents.delete'),
		get: op('documents.get'),
		list: op('documents.list'),
		search: op('documents.search'),
		share: op('documents.share'),
		unarchive: op('documents.unarchive'),
		unshare: op('documents.unshare'),
		update: op('documents.update'),
		updateGeneralAccess: op('documents.updateGeneralAccess'),
		updateWorkspaceAccess: op('documents.updateWorkspaceAccess'),
	},
	emailIntakeAddresses: {
		create: op('emailIntakeAddresses.create'),
		delete: op('emailIntakeAddresses.delete'),
		get: op('emailIntakeAddresses.get'),
		list: op('emailIntakeAddresses.list'),
		refreshSesDomainStatus: op('emailIntakeAddresses.refreshSesDomainStatus'),
		rotate: op('emailIntakeAddresses.rotate'),
		update: op('emailIntakeAddresses.update'),
	},
	emojis: {
		create: op('emojis.create'),
		delete: op('emojis.delete'),
		get: op('emojis.get'),
		list: op('emojis.list'),
	},
	entityExternalLinks: {
		create: op('entityExternalLinks.create'),
		delete: op('entityExternalLinks.delete'),
		get: op('entityExternalLinks.get'),
		update: op('entityExternalLinks.update'),
	},
	externalUsers: {
		get: op('externalUsers.get'),
		list: op('externalUsers.list'),
	},
	favorites: {
		create: op('favorites.create'),
		delete: op('favorites.delete'),
		get: op('favorites.get'),
		list: op('favorites.list'),
		update: op('favorites.update'),
	},
	files: {
		dangerouslyDelete: op('files.dangerouslyDelete'),
		upload: op('files.upload'),
		uploadImageFromUrl: op('files.uploadImageFromUrl'),
		uploadImport: op('files.uploadImport'),
	},
	gitAutomationStates: {
		create: op('gitAutomationStates.create'),
		delete: op('gitAutomationStates.delete'),
		update: op('gitAutomationStates.update'),
	},
	gitAutomationTargetBranches: {
		create: op('gitAutomationTargetBranches.create'),
		delete: op('gitAutomationTargetBranches.delete'),
		update: op('gitAutomationTargetBranches.update'),
	},
	initiativeLabels: {
		create: op('initiativeLabels.create'),
		delete: op('initiativeLabels.delete'),
		get: op('initiativeLabels.get'),
		list: op('initiativeLabels.list'),
		restore: op('initiativeLabels.restore'),
		retire: op('initiativeLabels.retire'),
		update: op('initiativeLabels.update'),
	},
	initiativeRelations: {
		create: op('initiativeRelations.create'),
		delete: op('initiativeRelations.delete'),
		get: op('initiativeRelations.get'),
		list: op('initiativeRelations.list'),
		update: op('initiativeRelations.update'),
	},
	initiativeToProjects: {
		create: op('initiativeToProjects.create'),
		delete: op('initiativeToProjects.delete'),
		get: op('initiativeToProjects.get'),
		list: op('initiativeToProjects.list'),
		update: op('initiativeToProjects.update'),
	},
	initiativeUpdates: {
		archive: op('initiativeUpdates.archive'),
		create: op('initiativeUpdates.create'),
		get: op('initiativeUpdates.get'),
		list: op('initiativeUpdates.list'),
		unarchive: op('initiativeUpdates.unarchive'),
		update: op('initiativeUpdates.update'),
	},
	initiatives: {
		addLabel: op('initiatives.addLabel'),
		archive: op('initiatives.archive'),
		create: op('initiatives.create'),
		createUpdateReminder: op('initiatives.createUpdateReminder'),
		delete: op('initiatives.delete'),
		filterSuggestion: op('initiatives.filterSuggestion'),
		get: op('initiatives.get'),
		list: op('initiatives.list'),
		removeLabel: op('initiatives.removeLabel'),
		unarchive: op('initiatives.unarchive'),
		update: op('initiatives.update'),
	},
	integrationTemplates: {
		create: op('integrationTemplates.create'),
		delete: op('integrationTemplates.delete'),
		get: op('integrationTemplates.get'),
		list: op('integrationTemplates.list'),
	},
	integrations: {
		archive: op('integrations.archive'),
		connectAirbyte: op('integrations.connectAirbyte'),
		connectGitHubEnterpriseServer: op(
			'integrations.connectGitHubEnterpriseServer',
		),
		connectGitlab: op('integrations.connectGitlab'),
		connectJiraPersonal: op('integrations.connectJiraPersonal'),
		connectZendesk: op('integrations.connectZendesk'),
		delete: op('integrations.delete'),
		get: op('integrations.get'),
		githubCommitCreate: op('integrations.githubCommitCreate'),
		githubImportRefresh: op('integrations.githubImportRefresh'),
		githubRemoveCodeAccess: op('integrations.githubRemoveCodeAccess'),
		gitlabRotate: op('integrations.gitlabRotate'),
		gitlabTestConnection: op('integrations.gitlabTestConnection'),
		gitlabUpdateRotationSettings: op(
			'integrations.gitlabUpdateRotationSettings',
		),
		gitlabUpdateToken: op('integrations.gitlabUpdateToken'),
		hasScopes: op('integrations.hasScopes'),
		intercomDelete: op('integrations.intercomDelete'),
		list: op('integrations.list'),
		listArchived: op('integrations.listArchived'),
		refreshGoogleSheetsData: op('integrations.refreshGoogleSheetsData'),
		request: op('integrations.request'),
		slackOrAsksUpdateSlackTeamName: op(
			'integrations.slackOrAsksUpdateSlackTeamName',
		),
		verifyGitHubEnterpriseServerInstallation: op(
			'integrations.verifyGitHubEnterpriseServerInstallation',
		),
	},
	integrationsSettings: {
		create: op('integrationsSettings.create'),
		get: op('integrationsSettings.get'),
		update: op('integrationsSettings.update'),
	},
	issueImports: {
		checkCsv: op('issueImports.checkCsv'),
		checkJql: op('issueImports.checkJql'),
		checkSync: op('issueImports.checkSync'),
		createAsana: op('issueImports.createAsana'),
		createClubhouse: op('issueImports.createClubhouse'),
		createCsvJira: op('issueImports.createCsvJira'),
		createGithub: op('issueImports.createGithub'),
		createJira: op('issueImports.createJira'),
		delete: op('issueImports.delete'),
		process: op('issueImports.process'),
		update: op('issueImports.update'),
	},
	issueLabels: {
		create: op('issueLabels.create'),
		delete: op('issueLabels.delete'),
		get: op('issueLabels.get'),
		restore: op('issueLabels.restore'),
		retire: op('issueLabels.retire'),
		update: op('issueLabels.update'),
	},
	issueRelations: {
		delete: op('issueRelations.delete'),
		get: op('issueRelations.get'),
		listAll: op('issueRelations.listAll'),
		update: op('issueRelations.update'),
	},
	issueToReleases: {
		create: op('issueToReleases.create'),
		delete: op('issueToReleases.delete'),
		deleteByIssueAndRelease: op('issueToReleases.deleteByIssueAndRelease'),
		get: op('issueToReleases.get'),
		list: op('issueToReleases.list'),
	},
	issues: {
		addLabel: op('issues.addLabel'),
		archive: op('issues.archive'),
		batchCreate: op('issues.batchCreate'),
		batchUpdate: op('issues.batchUpdate'),
		createCsvExport: op('issues.createCsvExport'),
		externalSyncDisable: op('issues.externalSyncDisable'),
		filterSuggestion: op('issues.filterSuggestion'),
		findByBranchName: op('issues.findByBranchName'),
		listByFigmaFileKey: op('issues.listByFigmaFileKey'),
		priorityValues: op('issues.priorityValues'),
		removeLabel: op('issues.removeLabel'),
		repositorySuggestions: op('issues.repositorySuggestions'),
		search: op('issues.search'),
		setReminder: op('issues.setReminder'),
		share: op('issues.share'),
		subscribe: op('issues.subscribe'),
		titleSuggestionFromCustomerRequest: op(
			'issues.titleSuggestionFromCustomerRequest',
		),
		unarchive: op('issues.unarchive'),
		unshare: op('issues.unshare'),
		unsubscribe: op('issues.unsubscribe'),
	},
	jiraProjects: {
		batchMigrate: op('jiraProjects.batchMigrate'),
		get: op('jiraProjects.get'),
		list: op('jiraProjects.list'),
	},
	notificationSubscriptions: {
		create: op('notificationSubscriptions.create'),
		get: op('notificationSubscriptions.get'),
		list: op('notificationSubscriptions.list'),
		update: op('notificationSubscriptions.update'),
	},
	notifications: {
		archive: op('notifications.archive'),
		archiveAll: op('notifications.archiveAll'),
		get: op('notifications.get'),
		list: op('notifications.list'),
		listInbox: op('notifications.listInbox'),
		markReadAll: op('notifications.markReadAll'),
		markUnreadAll: op('notifications.markUnreadAll'),
		snoozeAll: op('notifications.snoozeAll'),
		unarchive: op('notifications.unarchive'),
		unsnoozeAll: op('notifications.unsnoozeAll'),
		update: op('notifications.update'),
		updateInbox: op('notifications.updateInbox'),
	},
	oauthApplications: {
		archive: op('oauthApplications.archive'),
		codingSessionTrustedSource: op(
			'oauthApplications.codingSessionTrustedSource',
		),
		create: op('oauthApplications.create'),
		get: op('oauthApplications.get'),
		list: op('oauthApplications.list'),
		rotateSecret: op('oauthApplications.rotateSecret'),
		rotateWebhookSecret: op('oauthApplications.rotateWebhookSecret'),
		update: op('oauthApplications.update'),
	},
	organizationDomains: {
		delete: op('organizationDomains.delete'),
	},
	organizationInvites: {
		create: op('organizationInvites.create'),
		delete: op('organizationInvites.delete'),
		details: op('organizationInvites.details'),
		get: op('organizationInvites.get'),
		list: op('organizationInvites.list'),
		resend: op('organizationInvites.resend'),
		resendByEmail: op('organizationInvites.resendByEmail'),
		update: op('organizationInvites.update'),
	},
	organizations: {
		exists: op('organizations.exists'),
		get: op('organizations.get'),
		quotas: op('organizations.quotas'),
		startTrialForPlan: op('organizations.startTrialForPlan'),
		update: op('organizations.update'),
	},
	projectLabels: {
		create: op('projectLabels.create'),
		delete: op('projectLabels.delete'),
		get: op('projectLabels.get'),
		list: op('projectLabels.list'),
		restore: op('projectLabels.restore'),
		retire: op('projectLabels.retire'),
		update: op('projectLabels.update'),
	},
	projectMilestones: {
		create: op('projectMilestones.create'),
		delete: op('projectMilestones.delete'),
		get: op('projectMilestones.get'),
		list: op('projectMilestones.list'),
		move: op('projectMilestones.move'),
		update: op('projectMilestones.update'),
	},
	projectRelations: {
		create: op('projectRelations.create'),
		delete: op('projectRelations.delete'),
		get: op('projectRelations.get'),
		list: op('projectRelations.list'),
		update: op('projectRelations.update'),
	},
	projectStatuses: {
		archive: op('projectStatuses.archive'),
		create: op('projectStatuses.create'),
		get: op('projectStatuses.get'),
		list: op('projectStatuses.list'),
		unarchive: op('projectStatuses.unarchive'),
		update: op('projectStatuses.update'),
	},
	projectUpdates: {
		archive: op('projectUpdates.archive'),
		create: op('projectUpdates.create'),
		get: op('projectUpdates.get'),
		list: op('projectUpdates.list'),
		unarchive: op('projectUpdates.unarchive'),
		update: op('projectUpdates.update'),
	},
	projects: {
		addLabel: op('projects.addLabel'),
		createUpdateReminder: op('projects.createUpdateReminder'),
		externalSyncDisable: op('projects.externalSyncDisable'),
		filterSuggestion: op('projects.filterSuggestion'),
		removeLabel: op('projects.removeLabel'),
		search: op('projects.search'),
		unarchive: op('projects.unarchive'),
	},
	rateLimitStatus: {
		get: op('rateLimitStatus.get'),
	},
	reactions: {
		create: op('reactions.create'),
		delete: op('reactions.delete'),
	},
	releaseNotes: {
		create: op('releaseNotes.create'),
		delete: op('releaseNotes.delete'),
		get: op('releaseNotes.get'),
		list: op('releaseNotes.list'),
		update: op('releaseNotes.update'),
	},
	releasePipelines: {
		archive: op('releasePipelines.archive'),
		create: op('releasePipelines.create'),
		delete: op('releasePipelines.delete'),
		get: op('releasePipelines.get'),
		list: op('releasePipelines.list'),
		unarchive: op('releasePipelines.unarchive'),
		update: op('releasePipelines.update'),
	},
	releaseStages: {
		archive: op('releaseStages.archive'),
		create: op('releaseStages.create'),
		get: op('releaseStages.get'),
		list: op('releaseStages.list'),
		unarchive: op('releaseStages.unarchive'),
		update: op('releaseStages.update'),
	},
	releases: {
		archive: op('releases.archive'),
		complete: op('releases.complete'),
		create: op('releases.create'),
		delete: op('releases.delete'),
		get: op('releases.get'),
		list: op('releases.list'),
		search: op('releases.search'),
		sync: op('releases.sync'),
		unarchive: op('releases.unarchive'),
		update: op('releases.update'),
		updateByPipeline: op('releases.updateByPipeline'),
	},
	search: {
		semantic: op('search.semantic'),
	},
	teamKeys: {
		delete: op('teamKeys.delete'),
	},
	teamMemberships: {
		create: op('teamMemberships.create'),
		delete: op('teamMemberships.delete'),
		get: op('teamMemberships.get'),
		list: op('teamMemberships.list'),
		update: op('teamMemberships.update'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		deleteCycles: op('teams.deleteCycles'),
		listAdministrable: op('teams.listAdministrable'),
		slaConfigurations: op('teams.slaConfigurations'),
		unarchive: op('teams.unarchive'),
		update: op('teams.update'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		listForIntegration: op('templates.listForIntegration'),
		search: op('templates.search'),
		update: op('templates.update'),
	},
	timeSchedules: {
		create: op('timeSchedules.create'),
		delete: op('timeSchedules.delete'),
		get: op('timeSchedules.get'),
		list: op('timeSchedules.list'),
		refreshIntegrationSchedule: op('timeSchedules.refreshIntegrationSchedule'),
		update: op('timeSchedules.update'),
		upsertExternal: op('timeSchedules.upsertExternal'),
	},
	triageResponsibilities: {
		create: op('triageResponsibilities.create'),
		delete: op('triageResponsibilities.delete'),
		get: op('triageResponsibilities.get'),
		list: op('triageResponsibilities.list'),
		update: op('triageResponsibilities.update'),
	},
	usageAlerts: {
		get: op('usageAlerts.get'),
		list: op('usageAlerts.list'),
	},
	userSettings: {
		get: op('userSettings.get'),
		resetFlags: op('userSettings.resetFlags'),
		update: op('userSettings.update'),
		updateFlag: op('userSettings.updateFlag'),
		updateNotificationChannel: op('userSettings.updateNotificationChannel'),
	},
	users: {
		changeRole: op('users.changeRole'),
		disconnectExternalUser: op('users.disconnectExternalUser'),
		listMySessions: op('users.listMySessions'),
		listSessions: op('users.listSessions'),
		me: op('users.me'),
		revokeAllSessions: op('users.revokeAllSessions'),
		revokeSession: op('users.revokeSession'),
		suspend: op('users.suspend'),
		unlinkFromIdentityProvider: op('users.unlinkFromIdentityProvider'),
		unsuspend: op('users.unsuspend'),
		update: op('users.update'),
	},
	viewPreferences: {
		create: op('viewPreferences.create'),
		delete: op('viewPreferences.delete'),
		getForUser: op('viewPreferences.getForUser'),
		update: op('viewPreferences.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		rotateSecret: op('webhooks.rotateSecret'),
		update: op('webhooks.update'),
	},
	workflowStates: {
		archive: op('workflowStates.archive'),
		create: op('workflowStates.create'),
		get: op('workflowStates.get'),
		update: op('workflowStates.update'),
	},
} as const;

export const linearGeneratedEndpointSchemas = {
	'agentActivities.create': linearSchemaEntry('agentActivities.create'),
	'agentActivities.get': linearSchemaEntry('agentActivities.get'),
	'agentActivities.list': linearSchemaEntry('agentActivities.list'),
	'agentSessions.createOnComment': linearSchemaEntry(
		'agentSessions.createOnComment',
	),
	'agentSessions.createOnIssue': linearSchemaEntry(
		'agentSessions.createOnIssue',
	),
	'agentSessions.get': linearSchemaEntry('agentSessions.get'),
	'agentSessions.list': linearSchemaEntry('agentSessions.list'),
	'agentSessions.update': linearSchemaEntry('agentSessions.update'),
	'agentSessions.updateExternalUrl': linearSchemaEntry(
		'agentSessions.updateExternalUrl',
	),
	'agentSkills.create': linearSchemaEntry('agentSkills.create'),
	'agentSkills.delete': linearSchemaEntry('agentSkills.delete'),
	'agentSkills.get': linearSchemaEntry('agentSkills.get'),
	'agentSkills.list': linearSchemaEntry('agentSkills.list'),
	'agentSkills.update': linearSchemaEntry('agentSkills.update'),
	'applications.info': linearSchemaEntry('applications.info'),
	'attachments.create': linearSchemaEntry('attachments.create'),
	'attachments.delete': linearSchemaEntry('attachments.delete'),
	'attachments.get': linearSchemaEntry('attachments.get'),
	'attachments.linkDiscord': linearSchemaEntry('attachments.linkDiscord'),
	'attachments.linkFront': linearSchemaEntry('attachments.linkFront'),
	'attachments.linkGitHubIssue': linearSchemaEntry(
		'attachments.linkGitHubIssue',
	),
	'attachments.linkGitHubPr': linearSchemaEntry('attachments.linkGitHubPr'),
	'attachments.linkGitLabMr': linearSchemaEntry('attachments.linkGitLabMr'),
	'attachments.linkIntercom': linearSchemaEntry('attachments.linkIntercom'),
	'attachments.linkJiraIssue': linearSchemaEntry('attachments.linkJiraIssue'),
	'attachments.linkSalesforce': linearSchemaEntry('attachments.linkSalesforce'),
	'attachments.linkSlack': linearSchemaEntry('attachments.linkSlack'),
	'attachments.linkUrl': linearSchemaEntry('attachments.linkUrl'),
	'attachments.linkZendesk': linearSchemaEntry('attachments.linkZendesk'),
	'attachments.list': linearSchemaEntry('attachments.list'),
	'attachments.listForUrl': linearSchemaEntry('attachments.listForUrl'),
	'attachments.sources': linearSchemaEntry('attachments.sources'),
	'attachments.syncToSlack': linearSchemaEntry('attachments.syncToSlack'),
	'attachments.update': linearSchemaEntry('attachments.update'),
	'auditEntries.list': linearSchemaEntry('auditEntries.list'),
	'auditEntries.listTypes': linearSchemaEntry('auditEntries.listTypes'),
	'comments.get': linearSchemaEntry('comments.get'),
	'comments.listAll': linearSchemaEntry('comments.listAll'),
	'comments.resolve': linearSchemaEntry('comments.resolve'),
	'comments.unresolve': linearSchemaEntry('comments.unresolve'),
	'contacts.create': linearSchemaEntry('contacts.create'),
	'customViews.create': linearSchemaEntry('customViews.create'),
	'customViews.delete': linearSchemaEntry('customViews.delete'),
	'customViews.get': linearSchemaEntry('customViews.get'),
	'customViews.hasSubscribers': linearSchemaEntry('customViews.hasSubscribers'),
	'customViews.list': linearSchemaEntry('customViews.list'),
	'customViews.update': linearSchemaEntry('customViews.update'),
	'customerNeeds.archive': linearSchemaEntry('customerNeeds.archive'),
	'customerNeeds.create': linearSchemaEntry('customerNeeds.create'),
	'customerNeeds.createFromAttachment': linearSchemaEntry(
		'customerNeeds.createFromAttachment',
	),
	'customerNeeds.delete': linearSchemaEntry('customerNeeds.delete'),
	'customerNeeds.get': linearSchemaEntry('customerNeeds.get'),
	'customerNeeds.list': linearSchemaEntry('customerNeeds.list'),
	'customerNeeds.unarchive': linearSchemaEntry('customerNeeds.unarchive'),
	'customerNeeds.update': linearSchemaEntry('customerNeeds.update'),
	'customerStatuses.create': linearSchemaEntry('customerStatuses.create'),
	'customerStatuses.delete': linearSchemaEntry('customerStatuses.delete'),
	'customerStatuses.get': linearSchemaEntry('customerStatuses.get'),
	'customerStatuses.list': linearSchemaEntry('customerStatuses.list'),
	'customerStatuses.update': linearSchemaEntry('customerStatuses.update'),
	'customerTiers.create': linearSchemaEntry('customerTiers.create'),
	'customerTiers.delete': linearSchemaEntry('customerTiers.delete'),
	'customerTiers.get': linearSchemaEntry('customerTiers.get'),
	'customerTiers.list': linearSchemaEntry('customerTiers.list'),
	'customerTiers.update': linearSchemaEntry('customerTiers.update'),
	'customers.create': linearSchemaEntry('customers.create'),
	'customers.delete': linearSchemaEntry('customers.delete'),
	'customers.get': linearSchemaEntry('customers.get'),
	'customers.list': linearSchemaEntry('customers.list'),
	'customers.merge': linearSchemaEntry('customers.merge'),
	'customers.unsync': linearSchemaEntry('customers.unsync'),
	'customers.update': linearSchemaEntry('customers.update'),
	'customers.upsert': linearSchemaEntry('customers.upsert'),
	'cycles.archive': linearSchemaEntry('cycles.archive'),
	'cycles.get': linearSchemaEntry('cycles.get'),
	'cycles.shiftAll': linearSchemaEntry('cycles.shiftAll'),
	'cycles.startUpcomingCycleToday': linearSchemaEntry(
		'cycles.startUpcomingCycleToday',
	),
	'cycles.update': linearSchemaEntry('cycles.update'),
	'dependencyPackages.metadata': linearSchemaEntry(
		'dependencyPackages.metadata',
	),
	'documents.contentHistory': linearSchemaEntry('documents.contentHistory'),
	'documents.create': linearSchemaEntry('documents.create'),
	'documents.delete': linearSchemaEntry('documents.delete'),
	'documents.get': linearSchemaEntry('documents.get'),
	'documents.list': linearSchemaEntry('documents.list'),
	'documents.search': linearSchemaEntry('documents.search'),
	'documents.share': linearSchemaEntry('documents.share'),
	'documents.unarchive': linearSchemaEntry('documents.unarchive'),
	'documents.unshare': linearSchemaEntry('documents.unshare'),
	'documents.update': linearSchemaEntry('documents.update'),
	'documents.updateGeneralAccess': linearSchemaEntry(
		'documents.updateGeneralAccess',
	),
	'documents.updateWorkspaceAccess': linearSchemaEntry(
		'documents.updateWorkspaceAccess',
	),
	'emailIntakeAddresses.create': linearSchemaEntry(
		'emailIntakeAddresses.create',
	),
	'emailIntakeAddresses.delete': linearSchemaEntry(
		'emailIntakeAddresses.delete',
	),
	'emailIntakeAddresses.get': linearSchemaEntry('emailIntakeAddresses.get'),
	'emailIntakeAddresses.list': linearSchemaEntry('emailIntakeAddresses.list'),
	'emailIntakeAddresses.refreshSesDomainStatus': linearSchemaEntry(
		'emailIntakeAddresses.refreshSesDomainStatus',
	),
	'emailIntakeAddresses.rotate': linearSchemaEntry(
		'emailIntakeAddresses.rotate',
	),
	'emailIntakeAddresses.update': linearSchemaEntry(
		'emailIntakeAddresses.update',
	),
	'emojis.create': linearSchemaEntry('emojis.create'),
	'emojis.delete': linearSchemaEntry('emojis.delete'),
	'emojis.get': linearSchemaEntry('emojis.get'),
	'emojis.list': linearSchemaEntry('emojis.list'),
	'entityExternalLinks.create': linearSchemaEntry('entityExternalLinks.create'),
	'entityExternalLinks.delete': linearSchemaEntry('entityExternalLinks.delete'),
	'entityExternalLinks.get': linearSchemaEntry('entityExternalLinks.get'),
	'entityExternalLinks.update': linearSchemaEntry('entityExternalLinks.update'),
	'externalUsers.get': linearSchemaEntry('externalUsers.get'),
	'externalUsers.list': linearSchemaEntry('externalUsers.list'),
	'favorites.create': linearSchemaEntry('favorites.create'),
	'favorites.delete': linearSchemaEntry('favorites.delete'),
	'favorites.get': linearSchemaEntry('favorites.get'),
	'favorites.list': linearSchemaEntry('favorites.list'),
	'favorites.update': linearSchemaEntry('favorites.update'),
	'files.dangerouslyDelete': linearSchemaEntry('files.dangerouslyDelete'),
	'files.upload': linearSchemaEntry('files.upload'),
	'files.uploadImageFromUrl': linearSchemaEntry('files.uploadImageFromUrl'),
	'files.uploadImport': linearSchemaEntry('files.uploadImport'),
	'gitAutomationStates.create': linearSchemaEntry('gitAutomationStates.create'),
	'gitAutomationStates.delete': linearSchemaEntry('gitAutomationStates.delete'),
	'gitAutomationStates.update': linearSchemaEntry('gitAutomationStates.update'),
	'gitAutomationTargetBranches.create': linearSchemaEntry(
		'gitAutomationTargetBranches.create',
	),
	'gitAutomationTargetBranches.delete': linearSchemaEntry(
		'gitAutomationTargetBranches.delete',
	),
	'gitAutomationTargetBranches.update': linearSchemaEntry(
		'gitAutomationTargetBranches.update',
	),
	'initiativeLabels.create': linearSchemaEntry('initiativeLabels.create'),
	'initiativeLabels.delete': linearSchemaEntry('initiativeLabels.delete'),
	'initiativeLabels.get': linearSchemaEntry('initiativeLabels.get'),
	'initiativeLabels.list': linearSchemaEntry('initiativeLabels.list'),
	'initiativeLabels.restore': linearSchemaEntry('initiativeLabels.restore'),
	'initiativeLabels.retire': linearSchemaEntry('initiativeLabels.retire'),
	'initiativeLabels.update': linearSchemaEntry('initiativeLabels.update'),
	'initiativeRelations.create': linearSchemaEntry('initiativeRelations.create'),
	'initiativeRelations.delete': linearSchemaEntry('initiativeRelations.delete'),
	'initiativeRelations.get': linearSchemaEntry('initiativeRelations.get'),
	'initiativeRelations.list': linearSchemaEntry('initiativeRelations.list'),
	'initiativeRelations.update': linearSchemaEntry('initiativeRelations.update'),
	'initiativeToProjects.create': linearSchemaEntry(
		'initiativeToProjects.create',
	),
	'initiativeToProjects.delete': linearSchemaEntry(
		'initiativeToProjects.delete',
	),
	'initiativeToProjects.get': linearSchemaEntry('initiativeToProjects.get'),
	'initiativeToProjects.list': linearSchemaEntry('initiativeToProjects.list'),
	'initiativeToProjects.update': linearSchemaEntry(
		'initiativeToProjects.update',
	),
	'initiativeUpdates.archive': linearSchemaEntry('initiativeUpdates.archive'),
	'initiativeUpdates.create': linearSchemaEntry('initiativeUpdates.create'),
	'initiativeUpdates.get': linearSchemaEntry('initiativeUpdates.get'),
	'initiativeUpdates.list': linearSchemaEntry('initiativeUpdates.list'),
	'initiativeUpdates.unarchive': linearSchemaEntry(
		'initiativeUpdates.unarchive',
	),
	'initiativeUpdates.update': linearSchemaEntry('initiativeUpdates.update'),
	'initiatives.addLabel': linearSchemaEntry('initiatives.addLabel'),
	'initiatives.archive': linearSchemaEntry('initiatives.archive'),
	'initiatives.create': linearSchemaEntry('initiatives.create'),
	'initiatives.createUpdateReminder': linearSchemaEntry(
		'initiatives.createUpdateReminder',
	),
	'initiatives.delete': linearSchemaEntry('initiatives.delete'),
	'initiatives.filterSuggestion': linearSchemaEntry(
		'initiatives.filterSuggestion',
	),
	'initiatives.get': linearSchemaEntry('initiatives.get'),
	'initiatives.list': linearSchemaEntry('initiatives.list'),
	'initiatives.removeLabel': linearSchemaEntry('initiatives.removeLabel'),
	'initiatives.unarchive': linearSchemaEntry('initiatives.unarchive'),
	'initiatives.update': linearSchemaEntry('initiatives.update'),
	'integrationTemplates.create': linearSchemaEntry(
		'integrationTemplates.create',
	),
	'integrationTemplates.delete': linearSchemaEntry(
		'integrationTemplates.delete',
	),
	'integrationTemplates.get': linearSchemaEntry('integrationTemplates.get'),
	'integrationTemplates.list': linearSchemaEntry('integrationTemplates.list'),
	'integrations.archive': linearSchemaEntry('integrations.archive'),
	'integrations.connectAirbyte': linearSchemaEntry(
		'integrations.connectAirbyte',
	),
	'integrations.connectGitHubEnterpriseServer': linearSchemaEntry(
		'integrations.connectGitHubEnterpriseServer',
	),
	'integrations.connectGitlab': linearSchemaEntry('integrations.connectGitlab'),
	'integrations.connectJiraPersonal': linearSchemaEntry(
		'integrations.connectJiraPersonal',
	),
	'integrations.connectZendesk': linearSchemaEntry(
		'integrations.connectZendesk',
	),
	'integrations.delete': linearSchemaEntry('integrations.delete'),
	'integrations.get': linearSchemaEntry('integrations.get'),
	'integrations.githubCommitCreate': linearSchemaEntry(
		'integrations.githubCommitCreate',
	),
	'integrations.githubImportRefresh': linearSchemaEntry(
		'integrations.githubImportRefresh',
	),
	'integrations.githubRemoveCodeAccess': linearSchemaEntry(
		'integrations.githubRemoveCodeAccess',
	),
	'integrations.gitlabRotate': linearSchemaEntry('integrations.gitlabRotate'),
	'integrations.gitlabTestConnection': linearSchemaEntry(
		'integrations.gitlabTestConnection',
	),
	'integrations.gitlabUpdateRotationSettings': linearSchemaEntry(
		'integrations.gitlabUpdateRotationSettings',
	),
	'integrations.gitlabUpdateToken': linearSchemaEntry(
		'integrations.gitlabUpdateToken',
	),
	'integrations.hasScopes': linearSchemaEntry('integrations.hasScopes'),
	'integrations.intercomDelete': linearSchemaEntry(
		'integrations.intercomDelete',
	),
	'integrations.list': linearSchemaEntry('integrations.list'),
	'integrations.listArchived': linearSchemaEntry('integrations.listArchived'),
	'integrations.refreshGoogleSheetsData': linearSchemaEntry(
		'integrations.refreshGoogleSheetsData',
	),
	'integrations.request': linearSchemaEntry('integrations.request'),
	'integrations.slackOrAsksUpdateSlackTeamName': linearSchemaEntry(
		'integrations.slackOrAsksUpdateSlackTeamName',
	),
	'integrations.verifyGitHubEnterpriseServerInstallation': linearSchemaEntry(
		'integrations.verifyGitHubEnterpriseServerInstallation',
	),
	'integrationsSettings.create': linearSchemaEntry(
		'integrationsSettings.create',
	),
	'integrationsSettings.get': linearSchemaEntry('integrationsSettings.get'),
	'integrationsSettings.update': linearSchemaEntry(
		'integrationsSettings.update',
	),
	'issueImports.checkCsv': linearSchemaEntry('issueImports.checkCsv'),
	'issueImports.checkJql': linearSchemaEntry('issueImports.checkJql'),
	'issueImports.checkSync': linearSchemaEntry('issueImports.checkSync'),
	'issueImports.createAsana': linearSchemaEntry('issueImports.createAsana'),
	'issueImports.createClubhouse': linearSchemaEntry(
		'issueImports.createClubhouse',
	),
	'issueImports.createCsvJira': linearSchemaEntry('issueImports.createCsvJira'),
	'issueImports.createGithub': linearSchemaEntry('issueImports.createGithub'),
	'issueImports.createJira': linearSchemaEntry('issueImports.createJira'),
	'issueImports.delete': linearSchemaEntry('issueImports.delete'),
	'issueImports.process': linearSchemaEntry('issueImports.process'),
	'issueImports.update': linearSchemaEntry('issueImports.update'),
	'issueLabels.create': linearSchemaEntry('issueLabels.create'),
	'issueLabels.delete': linearSchemaEntry('issueLabels.delete'),
	'issueLabels.get': linearSchemaEntry('issueLabels.get'),
	'issueLabels.restore': linearSchemaEntry('issueLabels.restore'),
	'issueLabels.retire': linearSchemaEntry('issueLabels.retire'),
	'issueLabels.update': linearSchemaEntry('issueLabels.update'),
	'issueRelations.delete': linearSchemaEntry('issueRelations.delete'),
	'issueRelations.get': linearSchemaEntry('issueRelations.get'),
	'issueRelations.listAll': linearSchemaEntry('issueRelations.listAll'),
	'issueRelations.update': linearSchemaEntry('issueRelations.update'),
	'issueToReleases.create': linearSchemaEntry('issueToReleases.create'),
	'issueToReleases.delete': linearSchemaEntry('issueToReleases.delete'),
	'issueToReleases.deleteByIssueAndRelease': linearSchemaEntry(
		'issueToReleases.deleteByIssueAndRelease',
	),
	'issueToReleases.get': linearSchemaEntry('issueToReleases.get'),
	'issueToReleases.list': linearSchemaEntry('issueToReleases.list'),
	'issues.addLabel': linearSchemaEntry('issues.addLabel'),
	'issues.archive': linearSchemaEntry('issues.archive'),
	'issues.batchCreate': linearSchemaEntry('issues.batchCreate'),
	'issues.batchUpdate': linearSchemaEntry('issues.batchUpdate'),
	'issues.createCsvExport': linearSchemaEntry('issues.createCsvExport'),
	'issues.externalSyncDisable': linearSchemaEntry('issues.externalSyncDisable'),
	'issues.filterSuggestion': linearSchemaEntry('issues.filterSuggestion'),
	'issues.findByBranchName': linearSchemaEntry('issues.findByBranchName'),
	'issues.listByFigmaFileKey': linearSchemaEntry('issues.listByFigmaFileKey'),
	'issues.priorityValues': linearSchemaEntry('issues.priorityValues'),
	'issues.removeLabel': linearSchemaEntry('issues.removeLabel'),
	'issues.repositorySuggestions': linearSchemaEntry(
		'issues.repositorySuggestions',
	),
	'issues.search': linearSchemaEntry('issues.search'),
	'issues.setReminder': linearSchemaEntry('issues.setReminder'),
	'issues.share': linearSchemaEntry('issues.share'),
	'issues.subscribe': linearSchemaEntry('issues.subscribe'),
	'issues.titleSuggestionFromCustomerRequest': linearSchemaEntry(
		'issues.titleSuggestionFromCustomerRequest',
	),
	'issues.unarchive': linearSchemaEntry('issues.unarchive'),
	'issues.unshare': linearSchemaEntry('issues.unshare'),
	'issues.unsubscribe': linearSchemaEntry('issues.unsubscribe'),
	'jiraProjects.batchMigrate': linearSchemaEntry('jiraProjects.batchMigrate'),
	'jiraProjects.get': linearSchemaEntry('jiraProjects.get'),
	'jiraProjects.list': linearSchemaEntry('jiraProjects.list'),
	'notificationSubscriptions.create': linearSchemaEntry(
		'notificationSubscriptions.create',
	),
	'notificationSubscriptions.get': linearSchemaEntry(
		'notificationSubscriptions.get',
	),
	'notificationSubscriptions.list': linearSchemaEntry(
		'notificationSubscriptions.list',
	),
	'notificationSubscriptions.update': linearSchemaEntry(
		'notificationSubscriptions.update',
	),
	'notifications.archive': linearSchemaEntry('notifications.archive'),
	'notifications.archiveAll': linearSchemaEntry('notifications.archiveAll'),
	'notifications.get': linearSchemaEntry('notifications.get'),
	'notifications.list': linearSchemaEntry('notifications.list'),
	'notifications.listInbox': linearSchemaEntry('notifications.listInbox'),
	'notifications.markReadAll': linearSchemaEntry('notifications.markReadAll'),
	'notifications.markUnreadAll': linearSchemaEntry(
		'notifications.markUnreadAll',
	),
	'notifications.snoozeAll': linearSchemaEntry('notifications.snoozeAll'),
	'notifications.unarchive': linearSchemaEntry('notifications.unarchive'),
	'notifications.unsnoozeAll': linearSchemaEntry('notifications.unsnoozeAll'),
	'notifications.update': linearSchemaEntry('notifications.update'),
	'notifications.updateInbox': linearSchemaEntry('notifications.updateInbox'),
	'oauthApplications.archive': linearSchemaEntry('oauthApplications.archive'),
	'oauthApplications.codingSessionTrustedSource': linearSchemaEntry(
		'oauthApplications.codingSessionTrustedSource',
	),
	'oauthApplications.create': linearSchemaEntry('oauthApplications.create'),
	'oauthApplications.get': linearSchemaEntry('oauthApplications.get'),
	'oauthApplications.list': linearSchemaEntry('oauthApplications.list'),
	'oauthApplications.rotateSecret': linearSchemaEntry(
		'oauthApplications.rotateSecret',
	),
	'oauthApplications.rotateWebhookSecret': linearSchemaEntry(
		'oauthApplications.rotateWebhookSecret',
	),
	'oauthApplications.update': linearSchemaEntry('oauthApplications.update'),
	'organizationDomains.delete': linearSchemaEntry('organizationDomains.delete'),
	'organizationInvites.create': linearSchemaEntry('organizationInvites.create'),
	'organizationInvites.delete': linearSchemaEntry('organizationInvites.delete'),
	'organizationInvites.details': linearSchemaEntry(
		'organizationInvites.details',
	),
	'organizationInvites.get': linearSchemaEntry('organizationInvites.get'),
	'organizationInvites.list': linearSchemaEntry('organizationInvites.list'),
	'organizationInvites.resend': linearSchemaEntry('organizationInvites.resend'),
	'organizationInvites.resendByEmail': linearSchemaEntry(
		'organizationInvites.resendByEmail',
	),
	'organizationInvites.update': linearSchemaEntry('organizationInvites.update'),
	'organizations.exists': linearSchemaEntry('organizations.exists'),
	'organizations.get': linearSchemaEntry('organizations.get'),
	'organizations.quotas': linearSchemaEntry('organizations.quotas'),
	'organizations.startTrialForPlan': linearSchemaEntry(
		'organizations.startTrialForPlan',
	),
	'organizations.update': linearSchemaEntry('organizations.update'),
	'projectLabels.create': linearSchemaEntry('projectLabels.create'),
	'projectLabels.delete': linearSchemaEntry('projectLabels.delete'),
	'projectLabels.get': linearSchemaEntry('projectLabels.get'),
	'projectLabels.list': linearSchemaEntry('projectLabels.list'),
	'projectLabels.restore': linearSchemaEntry('projectLabels.restore'),
	'projectLabels.retire': linearSchemaEntry('projectLabels.retire'),
	'projectLabels.update': linearSchemaEntry('projectLabels.update'),
	'projectMilestones.create': linearSchemaEntry('projectMilestones.create'),
	'projectMilestones.delete': linearSchemaEntry('projectMilestones.delete'),
	'projectMilestones.get': linearSchemaEntry('projectMilestones.get'),
	'projectMilestones.list': linearSchemaEntry('projectMilestones.list'),
	'projectMilestones.move': linearSchemaEntry('projectMilestones.move'),
	'projectMilestones.update': linearSchemaEntry('projectMilestones.update'),
	'projectRelations.create': linearSchemaEntry('projectRelations.create'),
	'projectRelations.delete': linearSchemaEntry('projectRelations.delete'),
	'projectRelations.get': linearSchemaEntry('projectRelations.get'),
	'projectRelations.list': linearSchemaEntry('projectRelations.list'),
	'projectRelations.update': linearSchemaEntry('projectRelations.update'),
	'projectStatuses.archive': linearSchemaEntry('projectStatuses.archive'),
	'projectStatuses.create': linearSchemaEntry('projectStatuses.create'),
	'projectStatuses.get': linearSchemaEntry('projectStatuses.get'),
	'projectStatuses.list': linearSchemaEntry('projectStatuses.list'),
	'projectStatuses.unarchive': linearSchemaEntry('projectStatuses.unarchive'),
	'projectStatuses.update': linearSchemaEntry('projectStatuses.update'),
	'projectUpdates.archive': linearSchemaEntry('projectUpdates.archive'),
	'projectUpdates.create': linearSchemaEntry('projectUpdates.create'),
	'projectUpdates.get': linearSchemaEntry('projectUpdates.get'),
	'projectUpdates.list': linearSchemaEntry('projectUpdates.list'),
	'projectUpdates.unarchive': linearSchemaEntry('projectUpdates.unarchive'),
	'projectUpdates.update': linearSchemaEntry('projectUpdates.update'),
	'projects.addLabel': linearSchemaEntry('projects.addLabel'),
	'projects.createUpdateReminder': linearSchemaEntry(
		'projects.createUpdateReminder',
	),
	'projects.externalSyncDisable': linearSchemaEntry(
		'projects.externalSyncDisable',
	),
	'projects.filterSuggestion': linearSchemaEntry('projects.filterSuggestion'),
	'projects.removeLabel': linearSchemaEntry('projects.removeLabel'),
	'projects.search': linearSchemaEntry('projects.search'),
	'projects.unarchive': linearSchemaEntry('projects.unarchive'),
	'rateLimitStatus.get': linearSchemaEntry('rateLimitStatus.get'),
	'reactions.create': linearSchemaEntry('reactions.create'),
	'reactions.delete': linearSchemaEntry('reactions.delete'),
	'releaseNotes.create': linearSchemaEntry('releaseNotes.create'),
	'releaseNotes.delete': linearSchemaEntry('releaseNotes.delete'),
	'releaseNotes.get': linearSchemaEntry('releaseNotes.get'),
	'releaseNotes.list': linearSchemaEntry('releaseNotes.list'),
	'releaseNotes.update': linearSchemaEntry('releaseNotes.update'),
	'releasePipelines.archive': linearSchemaEntry('releasePipelines.archive'),
	'releasePipelines.create': linearSchemaEntry('releasePipelines.create'),
	'releasePipelines.delete': linearSchemaEntry('releasePipelines.delete'),
	'releasePipelines.get': linearSchemaEntry('releasePipelines.get'),
	'releasePipelines.list': linearSchemaEntry('releasePipelines.list'),
	'releasePipelines.unarchive': linearSchemaEntry('releasePipelines.unarchive'),
	'releasePipelines.update': linearSchemaEntry('releasePipelines.update'),
	'releaseStages.archive': linearSchemaEntry('releaseStages.archive'),
	'releaseStages.create': linearSchemaEntry('releaseStages.create'),
	'releaseStages.get': linearSchemaEntry('releaseStages.get'),
	'releaseStages.list': linearSchemaEntry('releaseStages.list'),
	'releaseStages.unarchive': linearSchemaEntry('releaseStages.unarchive'),
	'releaseStages.update': linearSchemaEntry('releaseStages.update'),
	'releases.archive': linearSchemaEntry('releases.archive'),
	'releases.complete': linearSchemaEntry('releases.complete'),
	'releases.create': linearSchemaEntry('releases.create'),
	'releases.delete': linearSchemaEntry('releases.delete'),
	'releases.get': linearSchemaEntry('releases.get'),
	'releases.list': linearSchemaEntry('releases.list'),
	'releases.search': linearSchemaEntry('releases.search'),
	'releases.sync': linearSchemaEntry('releases.sync'),
	'releases.unarchive': linearSchemaEntry('releases.unarchive'),
	'releases.update': linearSchemaEntry('releases.update'),
	'releases.updateByPipeline': linearSchemaEntry('releases.updateByPipeline'),
	'search.semantic': linearSchemaEntry('search.semantic'),
	'teamKeys.delete': linearSchemaEntry('teamKeys.delete'),
	'teamMemberships.create': linearSchemaEntry('teamMemberships.create'),
	'teamMemberships.delete': linearSchemaEntry('teamMemberships.delete'),
	'teamMemberships.get': linearSchemaEntry('teamMemberships.get'),
	'teamMemberships.list': linearSchemaEntry('teamMemberships.list'),
	'teamMemberships.update': linearSchemaEntry('teamMemberships.update'),
	'teams.create': linearSchemaEntry('teams.create'),
	'teams.delete': linearSchemaEntry('teams.delete'),
	'teams.deleteCycles': linearSchemaEntry('teams.deleteCycles'),
	'teams.listAdministrable': linearSchemaEntry('teams.listAdministrable'),
	'teams.slaConfigurations': linearSchemaEntry('teams.slaConfigurations'),
	'teams.unarchive': linearSchemaEntry('teams.unarchive'),
	'teams.update': linearSchemaEntry('teams.update'),
	'templates.create': linearSchemaEntry('templates.create'),
	'templates.delete': linearSchemaEntry('templates.delete'),
	'templates.get': linearSchemaEntry('templates.get'),
	'templates.list': linearSchemaEntry('templates.list'),
	'templates.listForIntegration': linearSchemaEntry(
		'templates.listForIntegration',
	),
	'templates.search': linearSchemaEntry('templates.search'),
	'templates.update': linearSchemaEntry('templates.update'),
	'timeSchedules.create': linearSchemaEntry('timeSchedules.create'),
	'timeSchedules.delete': linearSchemaEntry('timeSchedules.delete'),
	'timeSchedules.get': linearSchemaEntry('timeSchedules.get'),
	'timeSchedules.list': linearSchemaEntry('timeSchedules.list'),
	'timeSchedules.refreshIntegrationSchedule': linearSchemaEntry(
		'timeSchedules.refreshIntegrationSchedule',
	),
	'timeSchedules.update': linearSchemaEntry('timeSchedules.update'),
	'timeSchedules.upsertExternal': linearSchemaEntry(
		'timeSchedules.upsertExternal',
	),
	'triageResponsibilities.create': linearSchemaEntry(
		'triageResponsibilities.create',
	),
	'triageResponsibilities.delete': linearSchemaEntry(
		'triageResponsibilities.delete',
	),
	'triageResponsibilities.get': linearSchemaEntry('triageResponsibilities.get'),
	'triageResponsibilities.list': linearSchemaEntry(
		'triageResponsibilities.list',
	),
	'triageResponsibilities.update': linearSchemaEntry(
		'triageResponsibilities.update',
	),
	'usageAlerts.get': linearSchemaEntry('usageAlerts.get'),
	'usageAlerts.list': linearSchemaEntry('usageAlerts.list'),
	'userSettings.get': linearSchemaEntry('userSettings.get'),
	'userSettings.resetFlags': linearSchemaEntry('userSettings.resetFlags'),
	'userSettings.update': linearSchemaEntry('userSettings.update'),
	'userSettings.updateFlag': linearSchemaEntry('userSettings.updateFlag'),
	'userSettings.updateNotificationChannel': linearSchemaEntry(
		'userSettings.updateNotificationChannel',
	),
	'users.changeRole': linearSchemaEntry('users.changeRole'),
	'users.disconnectExternalUser': linearSchemaEntry(
		'users.disconnectExternalUser',
	),
	'users.listMySessions': linearSchemaEntry('users.listMySessions'),
	'users.listSessions': linearSchemaEntry('users.listSessions'),
	'users.me': linearSchemaEntry('users.me'),
	'users.revokeAllSessions': linearSchemaEntry('users.revokeAllSessions'),
	'users.revokeSession': linearSchemaEntry('users.revokeSession'),
	'users.suspend': linearSchemaEntry('users.suspend'),
	'users.unlinkFromIdentityProvider': linearSchemaEntry(
		'users.unlinkFromIdentityProvider',
	),
	'users.unsuspend': linearSchemaEntry('users.unsuspend'),
	'users.update': linearSchemaEntry('users.update'),
	'viewPreferences.create': linearSchemaEntry('viewPreferences.create'),
	'viewPreferences.delete': linearSchemaEntry('viewPreferences.delete'),
	'viewPreferences.getForUser': linearSchemaEntry('viewPreferences.getForUser'),
	'viewPreferences.update': linearSchemaEntry('viewPreferences.update'),
	'webhooks.create': linearSchemaEntry('webhooks.create'),
	'webhooks.delete': linearSchemaEntry('webhooks.delete'),
	'webhooks.get': linearSchemaEntry('webhooks.get'),
	'webhooks.list': linearSchemaEntry('webhooks.list'),
	'webhooks.rotateSecret': linearSchemaEntry('webhooks.rotateSecret'),
	'webhooks.update': linearSchemaEntry('webhooks.update'),
	'workflowStates.archive': linearSchemaEntry('workflowStates.archive'),
	'workflowStates.create': linearSchemaEntry('workflowStates.create'),
	'workflowStates.get': linearSchemaEntry('workflowStates.get'),
	'workflowStates.update': linearSchemaEntry('workflowStates.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof linearGeneratedEndpointsNested
>;

export const linearGeneratedEndpointMeta = {
	'agentActivities.create': {
		riskLevel: 'write',
		description:
			'Publishes an activity to your agent’s session and updates its lifecycle. Thoughts and actions report ongoing work; a response completes the turn unless it has the continue signal, an elicitation waits for user input, and an error records a failed turn.',
	},
	'agentActivities.get': {
		riskLevel: 'read',
		description: 'Retrieves an unarchived agent activity by UUID.',
	},
	'agentActivities.list': {
		riskLevel: 'read',
		description:
			'Accessible agent activities, with filters and cursor-based pagination. Returns { nodes, pageInfo }; page with first/after.',
	},
	'agentSessions.createOnComment': {
		riskLevel: 'write',
		description:
			'Starts an active session for your authenticated agent app on an existing issue comment thread. Supply the UUID of an unarchived root comment; replies and threads that already have a session are rejected. The caller must have access to the issue. Use the returned session ID when publishing activities.',
	},
	'agentSessions.createOnIssue': {
		riskLevel: 'write',
		description:
			'Starts an active session for your authenticated agent app and creates its comment thread on the issue. The issue must be accessible and writable. Supply its UUID or identifier, then use the returned session ID to publish progress and results with agentActivityCreate.',
	},
	'agentSessions.get': {
		riskLevel: 'read',
		description: 'Retrieves an unarchived agent session by UUID or URL slug.',
	},
	'agentSessions.list': {
		riskLevel: 'read',
		description:
			'Accessible agent sessions, with cursor-based pagination. Returns { nodes, pageInfo }; page with first/after.',
	},
	'agentSessions.update': {
		riskLevel: 'write',
		description:
			'Updates your agent’s session title, external links, or plan. Only the app user that owns the session can change these fields. Omitted fields remain unchanged, while each supplied plan or externalUrls list replaces that value.',
	},
	'agentSessions.updateExternalUrl': {
		riskLevel: 'write',
		description:
			'Updates external links on a session owned by the authenticated agent app. A pending or stale session becomes active.',
	},
	'agentSkills.create': {
		riskLevel: 'write',
		description:
			'Creates reusable Markdown instructions for the Linear Agent, owned by the authenticated user. Omit teamId for a personal skill, or provide a team UUID to share it with that team. Creating a team skill requires permission to manage the team’s agent skills.',
	},
	'agentSkills.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an agent skill and its inherited copies. Inherited skills must be deleted from the team that owns the source skill.',
	},
	'agentSkills.get': {
		riskLevel: 'read',
		description: 'Retrieves an accessible, unarchived agent skill by UUID.',
	},
	'agentSkills.list': {
		riskLevel: 'read',
		description:
			'Returns the skills the caller can access, including personal skills and shared team or workspace skills. Use filter to narrow the result and the connection arguments to paginate. Inherited team skills can appear as separate records; their inheritance fields identify the source. Returns { nodes, pageInfo }; page with first/after.',
	},
	'agentSkills.update': {
		riskLevel: 'write',
		description:
			'Updates a skill the caller can manage. Omitted fields remain unchanged, and a supplied body replaces the full instruction text. For a team skill, the caller needs agent skill management permission; moving it also requires that permission in the destination team.',
	},
	'applications.info': {
		riskLevel: 'read',
		description:
			"Looks up an OAuth application's name, developer, and branding using its OAuth clientId. Use this to identify an application before authorization. Private applications can be read only from their owning workspace; this lookup does not grant or install the application.",
	},
	'attachments.create': {
		riskLevel: 'write',
		description:
			'Creates an attachment, or updates the existing attachment with the same URL on the same issue. This is useful for links and metadata managed by your integration. Use attachmentLinkURL or a service-specific link mutation when you want Linear to fetch integration metadata and apply its supported link behavior.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the attachment record from its issue. This removes the link in Linear; it does not delete the external resource.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'An attachment by UUID or URL. A URL returns one matching attachment; use attachmentsForURL to retrieve all matches.',
	},
	'attachments.linkDiscord': {
		riskLevel: 'write',
		description:
			'Link a Discord message to an issue. Requires a connected Discord integration.',
	},
	'attachments.linkFront': {
		riskLevel: 'write',
		description:
			'Link a Front conversation to an issue. Requires a connected Front integration.',
	},
	'attachments.linkGitHubIssue': {
		riskLevel: 'write',
		description:
			'Link a GitHub issue to a Linear issue. Uses the matching GitHub integration and sync mapping when available; may fall back to a URL attachment.',
	},
	'attachments.linkGitHubPr': {
		riskLevel: 'write',
		description:
			'Link a GitHub pull request to an issue. Uses the matching GitHub integration when available; may fall back to a URL attachment.',
	},
	'attachments.linkGitLabMr': {
		riskLevel: 'write',
		description:
			'Links a GitLab merge request to an issue. Supply the merge-request URL, number, and full project path including any groups. Linear uses a matching integration when available and otherwise creates a basic URL attachment.',
	},
	'attachments.linkIntercom': {
		riskLevel: 'write',
		description:
			'Link an Intercom conversation to an issue. Requires a connected Intercom integration.',
	},
	'attachments.linkJiraIssue': {
		riskLevel: 'write',
		description:
			'Links a Jira issue to a Linear issue. The URL selects a connected Jira site; if it identifies no connected site, Linear uses the workspace’s sole Jira integration. With multiple Jira integrations, provide a URL for the intended site.',
	},
	'attachments.linkSalesforce': {
		riskLevel: 'write',
		description:
			'Link a Salesforce case to an issue. Requires a connected Salesforce integration and a valid case URL.',
	},
	'attachments.linkSlack': {
		riskLevel: 'write',
		description:
			"Link an existing Slack message to an issue. This creates a rich attachment using the workspace's Slack integration.",
	},
	'attachments.linkUrl': {
		riskLevel: 'write',
		description:
			'Links a URL to an issue and, when recognized, uses the workspace’s matching integration to fetch richer details. Supported integrations can add behaviors such as status updates. If no matching integration can enrich the link, Linear creates a basic URL attachment.',
	},
	'attachments.linkZendesk': {
		riskLevel: 'write',
		description:
			'Link a Zendesk ticket to an issue. Requires a connected Zendesk integration.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'Issue attachments the caller can access, with cursor pagination. Use attachmentsForURL to look up a resource URL. Returns { nodes, pageInfo }; page with first/after.',
	},
	'attachments.listForUrl': {
		riskLevel: 'read',
		description:
			'Finds the attachments for a resource URL across issues you can access. A URL can appear on several issues, so use this connection and select each attachment’s issue to find all linked issues. Returns { nodes, pageInfo }; page with first/after.',
	},
	'attachments.sources': {
		riskLevel: 'read',
		description:
			"Lists distinct sources on accessible, non-archived issue attachments. API and OAuth attachment sources are grouped by URL domain; other sources are grouped by type. Each group includes the oldest attachment's source metadata. Results may be cached for up to one hour.",
	},
	'attachments.syncToSlack': {
		riskLevel: 'write',
		description:
			'Sync an existing Slack attachment with an issue comment thread and import existing replies. Requires a connected Slack integration whose bot can post in the channel; the Slack thread cannot already be synced elsewhere.',
	},
	'attachments.update': {
		riskLevel: 'write',
		description:
			'Updates an existing attachment’s title, subtitle, metadata, or icon. title is required even when changing another field, and metadata replaces the full stored object. This mutation does not move the attachment or change its URL.',
	},
	'auditEntries.list': {
		riskLevel: 'read',
		description:
			'Lists recorded events from the workspace audit log, such as sign-ins, permission changes, and exports. Filter by action type, actor, request details, or time to find events of interest. Requires audit-log access; event metadata depends on the action and may outlive the user or resource it describes. Returns { nodes, pageInfo }; page with first/after.',
	},
	'auditEntries.listTypes': {
		riskLevel: 'read',
		description:
			'Lists supported audit action identifiers and a description of each action. Use the returned type values to interpret AuditEntry.type or filter auditEntries. Requires permission to view the workspace audit log.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'A comment by UUID or URL hash. Returns an error if no accessible comment matches.',
	},
	'comments.listAll': {
		riskLevel: 'read',
		description:
			"Lists comments across the workspace (filter by issue, project, user or date). For one issue's comments, comments.list takes the issue id. Returns { nodes, pageInfo }; page with first/after.",
	},
	'comments.resolve': {
		riskLevel: 'write',
		description:
			'Marks a root comment’s thread as resolved by you. You may select one of its replies as resolvingCommentId, or resolve the thread without a specific reply. Pass the root comment ID, even when the discussion ended in a reply.',
	},
	'comments.unresolve': {
		riskLevel: 'write',
		description:
			'Reopens a resolved thread and clears its resolution time, resolving user, and selected resolving reply. Pass the root comment ID. An already unresolved thread is returned unchanged.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Submits a message to Linear support on behalf of the authenticated user. Delivery happens after the request succeeds.',
	},
	'customViews.create': {
		riskLevel: 'write',
		description:
			'Creates a saved view owned by you. Choose an issue, project, initiative, or update filter and set shared if others in its scope should use it. Display settings can be saved separately with viewPreferencesCreate.',
	},
	'customViews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a saved view without deleting the items it displayed. Only workspace members can delete views shared with the whole workspace; deleting a view used in a pinned tab also requires permission to edit that tab. Use customViewHasSubscribers to check whether other people receive notifications from the view.',
	},
	'customViews.get': {
		riskLevel: 'read',
		description: 'One specific custom view, looked up by ID or slug.',
	},
	'customViews.hasSubscribers': {
		riskLevel: 'read',
		description:
			'Whether a custom view has active notification subscribers other than the current user. Useful for warning before deleting a shared view.',
	},
	'customViews.list': {
		riskLevel: 'read',
		description:
			'All custom views accessible to the user, including personal views and shared workspace views. Excludes views scoped to a specific project or initiative. Returns { nodes, pageInfo }; page with first/after.',
	},
	'customViews.update': {
		riskLevel: 'write',
		description:
			'Updates a saved view’s metadata, scope, or filter configuration. Omitted fields are unchanged. Only workspace members can change views shared with the whole workspace; editing a view used in a pinned tab also requires permission to edit that tab.',
	},
	'customerNeeds.archive': {
		riskLevel: 'write',
		description:
			'Archives a customer need so it can be removed from active request lists without permanently deleting it. Use customerNeedUnarchive to restore the saved need.',
	},
	'customerNeeds.create': {
		riskLevel: 'write',
		description:
			'Records customer feedback, optionally linked to an issue. Unlinked requests require Customer Signals to be enabled. You can identify the customer, add Markdown feedback, or link a source attachment. Multiple requests can be recorded for the same customer and issue.',
	},
	'customerNeeds.createFromAttachment': {
		riskLevel: 'write',
		description:
			'Creates a customer need from an existing issue attachment. If that attachment already has an archived need, the need is restored and follows the attachment’s current issue. An existing active need is not duplicated.',
	},
	'customerNeeds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a customer need. By default, its associated issue or project attachment is also deleted. Set keepAttachment to true to retain that source attachment; the linked issue or project is kept.',
	},
	'customerNeeds.get': {
		riskLevel: 'read',
		description: 'Retrieves a single customer need by ID or hash.',
	},
	'customerNeeds.list': {
		riskLevel: 'read',
		description:
			'All customer needs in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'customerNeeds.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived customer need. The need must currently be archived; its saved feedback and associations are kept.',
	},
	'customerNeeds.update': {
		riskLevel: 'write',
		description:
			'Updates a customer request, including its feedback, customer, priority, or issue association. Only manually added source attachments can be replaced or removed. Use clearAttachment to remove such a source; moving the request to another issue also moves its source attachment.',
	},
	'customerStatuses.create': {
		riskLevel: 'write',
		description:
			'Creates a workspace customer status. Requires permission to manage customer settings and rejects a name or display name already used by another active status.',
	},
	'customerStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a customer status. Cannot delete the last remaining status in a workspace, and the status must not be in use by any customers.',
	},
	'customerStatuses.get': {
		riskLevel: 'read',
		description: 'One specific customer status.',
	},
	'customerStatuses.list': {
		riskLevel: 'read',
		description:
			'All customer statuses defined in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'customerStatuses.update': {
		riskLevel: 'write',
		description:
			'Updates a workspace customer status. Requires permission to manage customer settings. Customers using the status retain their association with it.',
	},
	'customerTiers.create': {
		riskLevel: 'write',
		description:
			'Creates a workspace customer tier. Requires permission to manage customer settings and rejects a name or display name already used by another active tier.',
	},
	'customerTiers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a customer tier. The tier must not be in use by any customers.',
	},
	'customerTiers.get': {
		riskLevel: 'read',
		description: 'One specific customer tier.',
	},
	'customerTiers.list': {
		riskLevel: 'read',
		description:
			'All customer tiers defined in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'customerTiers.update': {
		riskLevel: 'write',
		description:
			'Updates a workspace customer tier. Requires permission to manage customer settings. Customers using the tier retain their association with it.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a customer when the Customers feature is available and enabled in the workspace. Business domains and external IDs must not belong to another customer, including archived customers. If no status is supplied, the first customer status by position is used.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a customer, including an archived customer. Use customerMerge when you want to preserve its requests by transferring them to another customer.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieves a single customer by ID or slug.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'All customers in the workspace, with optional filtering and sorting. Returns { nodes, pageInfo }; page with first/after.',
	},
	'customers.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merges two customers by transferring all needs from the source customer to the target customer. The source customer is archived after the merge. Domains, external IDs, and metadata are combined on the target customer.',
	},
	'customers.unsync': {
		riskLevel: 'write',
		description:
			'Disconnects a customer from its configured data source integration so the integration no longer updates it. External IDs belonging to that source are cleared. Requires permission to manage workspace customer settings.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Updates the supplied customer fields, leaving omitted fields unchanged. For a customer managed by an integration, only fields that are editable in Linear are applied; managed fields are ignored. The request fails if none of the supplied fields are editable.',
	},
	'customers.upsert': {
		riskLevel: 'write',
		description:
			'Finds a customer using the supplied UUID, external ID, Slack channel, or domains, and updates it; otherwise creates one. A name is required when no customer matches.',
	},
	'cycles.archive': {
		riskLevel: 'write',
		description:
			'Archives a cycle and removes its current issues from it. The issues themselves are not archived. An inherited cycle must be managed through its parent team. Requires permission to manage the team.',
	},
	'cycles.get': {
		riskLevel: 'read',
		description:
			'Finds a cycle by its UUID or team-and-number identifier, such as ENG°12, including archived cycles. Use cycles with a team filter to discover a team’s cycles.',
	},
	'cycles.shiftAll': {
		riskLevel: 'write',
		description:
			'Shifts an upcoming cycle and every later cycle in the team by the same number of days. Local times are preserved in the team’s time zone, and the team’s cycle start day is updated. Use this when moving the schedule as a whole; it requires permission to manage the team.',
	},
	'cycles.startUpcomingCycleToday': {
		riskLevel: 'write',
		description:
			'Starts the upcoming cycle as of midnight today. Completes the previous cycle if it has not yet ended. Only the next upcoming (not yet started) cycle for the team can be started. Requires permission to manage the team.',
	},
	'cycles.update': {
		riskLevel: 'write',
		description:
			'Updates a cycle’s name, description, or schedule and returns the resulting cycle. Date changes can shorten adjacent cycles to prevent overlap. You cannot change an active cycle’s start or a completed cycle’s dates, or edit inherited cycles directly. Requires permission to manage the team.',
	},
	'dependencyPackages.metadata': {
		riskLevel: 'read',
		description:
			'Looks up license, publication time, and package-wide weekly downloads for up to 500 exact package versions. Currently supports the public npm registry.',
	},
	'documents.contentHistory': {
		riskLevel: 'read',
		description:
			'Lists saved-version metadata for a DocumentContent UUID, newest first. Use the content record’s ID, such as Document.documentContentId, rather than the enclosing document’s UUID. The public result includes capture times and contributors, not historical body content.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			'Creates a document in a project, team, issue, or release, as a page under another document with parentDocumentId, or in your private documents with personalUserId, with optional initial Markdown content. The returned document includes its assigned UUID and metadata; select content to read the resulting body.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves a document to the trash and archives it, including the sub-documents covered by its archive cascade. It is not permanently removed by this mutation. You must be allowed to manage the document, or to edit it when it is a page of a private document; use documentUnarchive to restore it.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Finds a document by UUID or the short identifier used in its URL. Archived documents can also be returned if you still have access.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Lists documents you can access, with filters and cursor pagination. Archived documents are excluded unless includeArchived is true; access still follows each document’s location and sharing settings. Returns { nodes, pageInfo }; page with first/after.',
	},
	'documents.search': {
		riskLevel: 'read',
		description:
			'Searches accessible documents using text matching and meaning. Use teamId to narrow the search, and includeArchived to include archived documents. Results are ordered by relevance unless orderBy is supplied and use cursor pagination. Limited to 30 requests per minute. Returns { nodes, pageInfo }; page with first/after.',
	},
	'documents.share': {
		riskLevel: 'write',
		description:
			'Shares a document and its sub-documents with workspace members at a role. On a personal document only the owner can share it. On any other document the owner, an owner of one of its teams, or a workspace admin can, the people must be able to see the document, and the role must be above its general access.',
	},
	'documents.unarchive': {
		riskLevel: 'write',
		description:
			'Restores a trashed document and its eligible sub-documents. You must be allowed to manage the restored documents, or to edit them when they are pages of a private document. If the containing resource is archived, restore that resource first.',
	},
	'documents.unshare': {
		riskLevel: 'write',
		description:
			'Stops sharing a document and its sub-documents with users. Whoever can manage access to the document can remove anyone it is shared with; anyone else can only remove themselves.',
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Updates a document’s metadata or replaces its Markdown body. You must have edit access to the document. Supplying a different container moves the document there, which can affect access; omitted fields are left unchanged.',
	},
	'documents.updateGeneralAccess': {
		riskLevel: 'write',
		description:
			'Changes what users other than the owner can do with a document that is not personal: edit, comment, or view. Only the owner of the document, an owner of one of its teams, or a workspace admin can change it. Comment and view need an owner who can access the document.',
	},
	'documents.updateWorkspaceAccess': {
		riskLevel: 'write',
		description:
			"Changes what people outside a document's teams can do with a document in a public team or in a project with a public team: edit, comment, or view. It can't be above the document's general access. Only the owner of the document, an owner of one of its teams, or a workspace admin can change it.",
	},
	'emailIntakeAddresses.create': {
		riskLevel: 'write',
		description:
			'Creates an address that accepts email for one team or issue template. For team and template types, an existing active address for that destination is returned instead of creating another. Use the returned emailAddress as the forwarding destination in your mail provider.',
	},
	'emailIntakeAddresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an email intake address object.',
	},
	'emailIntakeAddresses.get': {
		riskLevel: 'read',
		description:
			'An accessible intake address by ID, including archived addresses.',
	},
	'emailIntakeAddresses.list': {
		riskLevel: 'read',
		description:
			'Email intake addresses accessible to the user in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'emailIntakeAddresses.refreshSesDomainStatus': {
		riskLevel: 'write',
		description:
			"Rechecks the DNS verification of the custom sending domain of an email intake address. The result is only success; emailIntakeAddresses.get then shows sesDomainIdentity.canSendFromCustomDomain. The plugin raises a `success: false` payload as a LinearGraphQLError (status 409) carrying Linear's `error` text.",
	},
	'emailIntakeAddresses.rotate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Generates a new email address for an existing team or template intake configuration. The old address no longer routes incoming mail, so update any forwarding rules or places where you published it. The intake record and its settings are retained.',
	},
	'emailIntakeAddresses.update': {
		riskLevel: 'write',
		description: 'Updates an existing email intake address.',
	},
	'emojis.create': {
		riskLevel: 'write',
		description:
			'Creates a custom emoji from an image already uploaded to Linear. Its name must be unique in the workspace. The current user is recorded as the creator, and the source is user.',
	},
	'emojis.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an emoji.',
	},
	'emojis.get': {
		riskLevel: 'read',
		description:
			'Finds a custom emoji by UUID or exact name. UUID lookup can return archived records, while name lookup returns an active emoji. Use emojis to list the workspace’s custom emoji.',
	},
	'emojis.list': {
		riskLevel: 'read',
		description:
			'All custom emojis in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'entityExternalLinks.create': {
		riskLevel: 'write',
		description:
			'Adds an external resource to an initiative, project, or release the caller can access and write to. Provide exactly one parent, a destination URL, and the label to show in Linear. Omit sortOrder to place the link last among the parent’s resources.',
	},
	'entityExternalLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a resource link from Linear and clears any team pins that refer to it. The external URL’s content is unchanged. The caller must have access to the link’s parent scope; archived links can also be deleted.',
	},
	'entityExternalLinks.get': {
		riskLevel: 'read',
		description: 'Retrieves a single entity external link by its identifier.',
	},
	'entityExternalLinks.update': {
		riskLevel: 'write',
		description:
			'Changes an unarchived resource link’s URL, display label, or position within its parent’s resources. Omitted fields remain unchanged, and the parent cannot be changed. The link must be writable and within the caller’s permitted scope.',
	},
	'externalUsers.get': {
		riskLevel: 'read',
		description:
			"Retrieves an external user by its Linear UUID, including archived records. Use the ExternalUser ID recorded on Linear content, not the person's ID in Slack, GitHub, or another external service.",
	},
	'externalUsers.list': {
		riskLevel: 'read',
		description:
			'External users and bots recorded by integrations in the workspace, with cursor-based pagination. Returns { nodes, pageInfo }; page with first/after.',
	},
	'favorites.create': {
		riskLevel: 'write',
		description:
			'Creates a sidebar favorite for the authenticated user. If it already exists, updates its position and supplied folder instead.',
	},
	'favorites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a favorite from your sidebar. Deleting a custom folder also removes the favorites inside it; the bookmarked entities are unaffected. The mutation succeeds if the favorite no longer exists.',
	},
	'favorites.get': {
		riskLevel: 'read',
		description: 'A specific favorite by ID.',
	},
	'favorites.list': {
		riskLevel: 'read',
		description:
			"The authenticated user's favorites. Returns all bookmarked items that appear in the user's sidebar. Returns { nodes, pageInfo }; page with first/after.",
	},
	'favorites.update': {
		riskLevel: 'write',
		description:
			'Changes the position, parent folder, or name of one of your favorites. Omitted fields stay unchanged. The target entity cannot be changed, and predefined live folders cannot be renamed.',
	},
	'files.dangerouslyDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete an uploaded file by asset URL. This should be used as a last resort and will break comments and documents that reference the asset.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Prepares a file upload and returns a signed destination. Upload the raw bytes with HTTP PUT to uploadFile.uploadUrl, using its headers and the supplied Content-Type; start the request within one minute and send exactly size bytes.',
	},
	'files.uploadImageFromUrl': {
		riskLevel: 'write',
		description:
			'Copies an image from an external URL into Linear’s private upload storage. The URL must let Linear download the image directly; an HTML page containing the image is not accepted. On success, the returned URL refers to the copied image and can be used in Linear content.',
	},
	'files.uploadImport': {
		riskLevel: 'write',
		description:
			'Prepares a file in Linear’s import storage. Upload the raw bytes with HTTP PUT to the returned uploadUrl, using all returned headers and the matching Content-Type. The upload must start within one minute and contain exactly the declared number of bytes.',
	},
	'gitAutomationStates.create': {
		riskLevel: 'write',
		description:
			'Creates a rule that maps a Git event to an issue status for a team. Requires permission to manage that team. Rules cannot be created for retired teams.',
	},
	'gitAutomationStates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a Git automation rule. Requires permission to manage its team. Removing a branch-specific rule allows the team’s default for that event to apply again.',
	},
	'gitAutomationStates.update': {
		riskLevel: 'write',
		description:
			'Updates the status, branch scope, or event of an existing rule. Requires permission to manage its team, and the team must not be retired. Omitted fields keep their values.',
	},
	'gitAutomationTargetBranches.create': {
		riskLevel: 'write',
		description:
			'Creates a team’s target-branch pattern for Git automation. Add automation rules that reference the returned definition to choose the status changes. Requires team-management permission and an active, non-retired team.',
	},
	'gitAutomationTargetBranches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a target-branch definition and its associated automation rules. Future matching events use any remaining applicable rules, including team defaults. Requires team-management permission.',
	},
	'gitAutomationTargetBranches.update': {
		riskLevel: 'write',
		description:
			'Changes the pattern or matching mode used by every automation rule linked to this definition. Omitted fields stay unchanged. Requires team-management permission; definitions in retired teams cannot be updated.',
	},
	'initiativeLabels.create': {
		riskLevel: 'write',
		description:
			'Creates a workspace label or label group for initiatives. Requires workspace label-management permission. Use parentId to place a label in a group.',
	},
	'initiativeLabels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an initiative label and its children, removing their assignments from initiatives.',
	},
	'initiativeLabels.get': {
		riskLevel: 'read',
		description: 'Returns a single initiative label by its identifier.',
	},
	'initiativeLabels.list': {
		riskLevel: 'read',
		description:
			'Returns all initiative labels in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'initiativeLabels.restore': {
		riskLevel: 'write',
		description:
			'Restores a previously retired initiative label, making it available for use on new initiatives.',
	},
	'initiativeLabels.retire': {
		riskLevel: 'write',
		description:
			'Retires an initiative label. Retired labels remain on existing initiatives but cannot be applied to new ones.',
	},
	'initiativeLabels.update': {
		riskLevel: 'write',
		description:
			'Changes the supplied label fields. Omitted fields stay unchanged. Requires workspace label-management permission.',
	},
	'initiativeRelations.create': {
		riskLevel: 'write',
		description:
			'Adds a child initiative to a parent. Both must be accessible and unarchived, and the workspace must support sub-initiatives. When the new parent overlaps the child’s existing hierarchy, the overlapping parent links are removed as part of the move. Cycles and excessive nesting are rejected.',
	},
	'initiativeRelations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a parent-child link without deleting either initiative. Deleting a link that no longer exists succeeds without making changes; an existing link still requires access to both initiatives.',
	},
	'initiativeRelations.get': {
		riskLevel: 'read',
		description: 'Returns a single initiative relation by its identifier.',
	},
	'initiativeRelations.list': {
		riskLevel: 'read',
		description:
			'Returns all initiative parent-child relations in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'initiativeRelations.update': {
		riskLevel: 'write',
		description:
			'Changes a child initiative’s ordering within its parent. The relation’s endpoints remain unchanged. Both initiatives must be visible to you.',
	},
	'initiativeToProjects.create': {
		riskLevel: 'write',
		description:
			'Links an accessible, active project to an accessible, active initiative. Neither may be read-only. The link is rejected if the project is already in that initiative or one of its ancestors or descendants. App users need initiative:write scope.',
	},
	'initiativeToProjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an active project-to-initiative link without deleting either entity. Requires access to the association; app users need initiative:write scope.',
	},
	'initiativeToProjects.get': {
		riskLevel: 'read',
		description:
			'Returns a single initiative-to-project association by its identifier.',
	},
	'initiativeToProjects.list': {
		riskLevel: 'read',
		description:
			'Returns all initiative-to-project associations in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'initiativeToProjects.update': {
		riskLevel: 'write',
		description:
			'Changes the project’s sort order within the initiative. The initiative and project endpoints cannot be changed through this mutation.',
	},
	'initiativeUpdates.archive': {
		riskLevel: 'write',
		description:
			'Archives an update and recalculates the initiative’s health from the remaining updates. You must be the author or have permission to manage workspace entities. Use initiativeUpdateUnarchive to restore it.',
	},
	'initiativeUpdates.create': {
		riskLevel: 'write',
		description:
			'Publishes an update, records the current user as author, captures the initiative’s projects, and refreshes its health. Provide the written message in input.body.',
	},
	'initiativeUpdates.get': {
		riskLevel: 'read',
		description: 'Returns a single initiative update by its identifier.',
	},
	'initiativeUpdates.list': {
		riskLevel: 'read',
		description:
			'Returns all initiative status updates in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'initiativeUpdates.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived update and recalculates the initiative’s health. You must be the author or have permission to manage workspace entities.',
	},
	'initiativeUpdates.update': {
		riskLevel: 'write',
		description:
			'Edits an update’s message or health. You must be the author or have permission to manage workspace entities. Editing the latest update while it is less than one hour old also refreshes its project snapshots.',
	},
	'initiatives.addLabel': {
		riskLevel: 'write',
		description:
			'Adds an initiative label while keeping the other labels. Label groups themselves cannot be applied, and the group’s selection rules still apply.',
	},
	'initiatives.archive': {
		riskLevel: 'write',
		description: 'Archives an initiative.',
	},
	'initiatives.create': {
		riskLevel: 'write',
		description:
			'Creates an initiative in a workspace where initiatives are enabled. You can assign an owner and lead team at creation. Add projects separately with initiativeToProjectCreate, and build a hierarchy with initiativeRelationCreate.',
	},
	'initiatives.createUpdateReminder': {
		riskLevel: 'write',
		description:
			'Create a notification to remind a user about an initiative update.',
	},
	'initiatives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves an initiative to the trash instead of immediately deleting it permanently. You can restore it with initiativeUnarchive while it remains available.',
	},
	'initiatives.filterSuggestion': {
		riskLevel: 'read',
		description:
			'Suggests filters for an initiative view based on a text prompt.',
	},
	'initiatives.get': {
		riskLevel: 'read',
		description:
			'Returns an initiative you can access by UUID, URL slug, or human-readable initiative identifier. Archived initiatives can also be retrieved.',
	},
	'initiatives.list': {
		riskLevel: 'read',
		description:
			'Returns initiatives visible to you in the workspace, with optional filtering and sorting. Initiative access follows its lead team when one is assigned. Returns { nodes, pageInfo }; page with first/after.',
	},
	'initiatives.removeLabel': {
		riskLevel: 'write',
		description:
			'Removes a label from the initiative while keeping its other labels. The label itself is not deleted.',
	},
	'initiatives.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived or trashed initiative. This makes the existing initiative available again with its saved properties and associations.',
	},
	'initiatives.update': {
		riskLevel: 'write',
		description:
			'Updates the supplied fields of an initiative you can access. Omitted fields keep their current values. Changing the lead team can change who can see the initiative, and the owner must be able to access the new team.',
	},
	'integrationTemplates.create': {
		riskLevel: 'write',
		description:
			'Makes an issue template available through Slack Asks, Slack, Intercom, Zendesk, or Salesforce. Slack Asks requires permission to manage Asks, a connected intake destination, and a team template; linking the template enables triage for that team.',
	},
	'integrationTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a template's link to an integration or intake destination. The template itself and the integration remain available. Requires permission to manage the Asks integration for Slack Asks, or integration-management permission for other services.",
	},
	'integrationTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single integration template connection by its identifier.',
	},
	'integrationTemplates.list': {
		riskLevel: 'read',
		description:
			'All integration template connections for the workspace, linking templates to integrations. Returns { nodes, pageInfo }; page with first/after.',
	},
	'integrations.archive': {
		riskLevel: 'destructive',
		description:
			'Disconnects an integration that supports archiving while retaining its record for a later reconnect. You can archive your own personal connection; workspace connections generally require integration-creation permission.',
	},
	'integrations.connectAirbyte': {
		riskLevel: 'write',
		description:
			'Registers an export key for Airbyte. Requires integration-creation and export permissions and a plan with data export. The key can read private-team data.',
	},
	'integrations.connectGitHubEnterpriseServer': {
		riskLevel: 'write',
		description:
			'Starts a GitHub Enterprise Server connection for a GitHub organization or personal account. Open setupUrl to register the app, configure it with webhookSecret, then use installUrl to install it. Call verifyGitHubEnterpriseServerInstallation to check that the app has connected.',
	},
	'integrations.connectGitlab': {
		riskLevel: 'write',
		description:
			"Connects a GitLab instance after checking its access token. Configure the GitLab webhook with the returned webhookSecret after a successful response. Only one GitLab connection is allowed per workspace. Token or connectivity failures return success=false and diagnostic error fields instead of creating a connection. The plugin raises a `success: false` payload as a LinearGraphQLError (status 409) carrying Linear's `error` text.",
	},
	'integrations.connectJiraPersonal': {
		riskLevel: 'write',
		description:
			'Links your Jira account to an existing workspace Jira integration. Supply either the OAuth authorization code for Jira Cloud or a personal access token for Jira Server. When the workspace has more than one possible Jira connection, supply workspaceIntegrationId to choose which one to link.',
	},
	'integrations.connectZendesk': {
		riskLevel: 'write',
		description:
			"Connects Zendesk using an OAuth grant and creates or selects the user that authors internal notes. Requires the workspace's support integration plan feature. Reconnecting the same subdomain refreshes credentials and keeps existing settings; an archived connection is restored.",
	},
	'integrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disconnects an integration that supports deletion and removes its connection record. You can remove your own personal connection; workspace connections require integration-creation permission, and team, project, or view connections follow the permissions for that resource.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description:
			'Retrieves an integration by UUID, including archived integrations.',
	},
	'integrations.githubCommitCreate': {
		riskLevel: 'write',
		description:
			"Creates the workspace's GitHub commit integration and returns its webhook secret. Use the secret when configuring the webhook in GitHub; creating this record alone does not configure GitHub to send events.",
	},
	'integrations.githubImportRefresh': {
		riskLevel: 'write',
		description:
			'Queues a refresh of repositories and labels available to a GitHub import integration. Success confirms scheduling.',
	},
	'integrations.githubRemoveCodeAccess': {
		riskLevel: 'destructive',
		description:
			'Removes repository code access from a GitHub connection. Check action in the response: Done means the change is complete, while InstallBasicApp means you need to finish installing the basic GitHub App before setup is complete.',
	},
	'integrations.gitlabRotate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rotates the GitLab token, revoking the previous token and saving its replacement.',
	},
	'integrations.gitlabTestConnection': {
		riskLevel: 'write',
		description:
			"Tests the stored access token against a self-hosted GitLab instance, using the validation project when one is configured. A successful check clears the connection's authentication and transient failure state. On failure, inspect success and the error fields for provider or proxy diagnostics. The plugin raises a `success: false` payload as a LinearGraphQLError (status 409) carrying Linear's `error` text.",
	},
	'integrations.gitlabUpdateRotationSettings': {
		riskLevel: 'write',
		description:
			'Enables or disables automatic self-rotation of the GitLab token.',
	},
	'integrations.gitlabUpdateToken': {
		riskLevel: 'write',
		description:
			"Replaces a GitLab integration's access token after validating the replacement against its existing host and validation project. The connection and webhook stay in place. Supply readonly and expiresAt when the instance cannot report that token information.",
	},
	'integrations.hasScopes': {
		riskLevel: 'read',
		description:
			'Checks whether an active integration has every requested OAuth scope recorded on its connection. Use missingScopes to decide whether to request another authorization grant. This does not contact the provider or verify that the current token still works.',
	},
	'integrations.intercomDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Uninstalls the Intercom connection and removes its Linear record. It also completes local cleanup when access was already revoked in Intercom. Calling this after the Linear connection has been removed returns an error.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'Integrations accessible to the caller, with cursor-based pagination. Returns { nodes, pageInfo }; page with first/after.',
	},
	'integrations.listArchived': {
		riskLevel: 'read',
		description:
			'GitHub connections archived within the last 30 days, newest first. Connections dismissed from the reconnect list are omitted.',
	},
	'integrations.refreshGoogleSheetsData': {
		riskLevel: 'write',
		description:
			'Queues a Google Sheets export refresh. Success confirms scheduling; the returned integration may still contain the previous export state.',
	},
	'integrations.request': {
		riskLevel: 'write',
		description:
			'Records interest in an integration that is not currently available. No authentication is required, and this does not create an integration or start an installation. Success means the request was accepted for analytics; it does not promise that the integration will be built.',
	},
	'integrations.slackOrAsksUpdateSlackTeamName': {
		riskLevel: 'write',
		description:
			"Fetches the current Slack workspace name and updates the name stored on an active Slack or Asks integration. This refreshes Linear's display name; it does not rename the workspace in Slack. A valid integration token is required.",
	},
	'integrations.verifyGitHubEnterpriseServerInstallation': {
		riskLevel: 'read',
		description:
			'Checks whether Linear has received the first connection from the GitHub Enterprise Server app during this setup attempt.',
	},
	'integrationsSettings.create': {
		riskLevel: 'write',
		description:
			'Creates notification preferences for a destination you can access, with edit permission required for custom views. Supply exactly one team, project, initiative, or view. Settings must not already exist for that destination and, for team settings, context view; use integrationsSettingsUpdate when they do.',
	},
	'integrationsSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieves a specific integration settings configuration by its identifier.',
	},
	'integrationsSettings.update': {
		riskLevel: 'write',
		description:
			'Updates the event preferences on an existing integration settings record. Only supplied booleans change, and the destination stays the same. Custom-view settings require permission to edit the view; apps changing initiative settings need initiative:write scope.',
	},
	'issueImports.checkCsv': {
		riskLevel: 'read',
		description:
			'Validate a Jira CSV uploaded to the workspace. Invalid files return an error.',
	},
	'issueImports.checkJql': {
		riskLevel: 'read',
		description:
			'Validate JQL within the specified Jira project and return an approximate match count.',
	},
	'issueImports.checkSync': {
		riskLevel: 'read',
		description:
			'Checks whether a GitHub or Jira import can continue syncing with its source after import. A false result includes an explanation when available; other services return canSync: false. This check does not enable sync.',
	},
	'issueImports.createAsana': {
		riskLevel: 'write',
		description:
			'Starts fetching Asana tasks into an asynchronous import job. Choose an existing destination team or a new team name. Configure the fetched data and call issueImportProcess to create Linear records.',
	},
	'issueImports.createClubhouse': {
		riskLevel: 'write',
		description:
			'Starts fetching stories from Shortcut, whose legacy API name is clubhouse, into an asynchronous import job. Choose an existing destination team or a new team name. Configure the fetched data and call issueImportProcess to create Linear records.',
	},
	'issueImports.createCsvJira': {
		riskLevel: 'write',
		description:
			'Creates an asynchronous import from a Jira CSV already uploaded to the workspace’s import storage. Choose an existing destination team or a new team name. The response accepts the job; it does not mean the imported records are ready.',
	},
	'issueImports.createGithub': {
		riskLevel: 'write',
		description:
			'Starts fetching GitHub issues into an asynchronous import job. Choose an existing destination team or provide a name for a new one, and repositories the workspace can import from. After fetching and configuration, use issueImportProcess to create the Linear records. Requires workspace import permission.',
	},
	'issueImports.createJira': {
		riskLevel: 'write',
		description:
			'Starts fetching Jira issues into an asynchronous import job. Choose an existing destination team or a new team name and the source Jira project. After fetching and configuration, use issueImportProcess to create the Linear records. Requires workspace import permission.',
	},
	'issueImports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Schedules deletion of an import and the data it created, then returns the job with status deleting. This is available within 14 days for eligible imports awaiting configuration, completed imports, or failed imports.',
	},
	'issueImports.process': {
		riskLevel: 'write',
		description:
			"Saves the supplied mappings and schedules creation of Linear records from the fetched source data. Fails without saving the mappings when an external-service import has not finished fetching its source data. The import must be inProgress; otherwise the mappings are saved but success is false. The plugin raises a `success: false` payload as a LinearGraphQLError (status 409) carrying Linear's `error` text.",
	},
	'issueImports.update': {
		riskLevel: 'write',
		description:
			'Saves mapping choices without starting the import. For external-service imports, supply the full replacement mapping, and wait until the import has fetched its source data. Requires workspace import permission; Linear-to-Linear migrations can only be managed from the Linear app.',
	},
	'issueLabels.create': {
		riskLevel: 'write',
		description:
			'Create a workspace or team label. Requires permission to manage labels in its scope.',
	},
	'issueLabels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a label and its inherited copies. Assignments to that label are removed from issues in the background, so they may remain visible briefly after the mutation succeeds. Retire a label instead if you want to preserve its existing assignments.',
	},
	'issueLabels.get': {
		riskLevel: 'read',
		description: 'A label by UUID, including archived labels.',
	},
	'issueLabels.restore': {
		riskLevel: 'write',
		description:
			'Makes a retired label available for new assignments again. Existing issue assignments are preserved. Restoring a group also restores its child labels.',
	},
	'issueLabels.retire': {
		riskLevel: 'write',
		description:
			'Retires a label so it cannot be newly assigned, while keeping it on issues that already use it. Retiring a group also retires its children. Use issueLabelRestore to make the label available again.',
	},
	'issueLabels.update': {
		riskLevel: 'write',
		description:
			'Update a label. Requires permission to manage labels in its scope; inherited labels must be edited at their source.',
	},
	'issueRelations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a relation by its UUID. Removing a duplicate relation also runs the unmerge behavior, including moving customer requests back to the original issue when applicable.',
	},
	'issueRelations.get': {
		riskLevel: 'read',
		description:
			'One specific issue relation, looked up by its unique identifier.',
	},
	'issueRelations.listAll': {
		riskLevel: 'read',
		description:
			"Lists every issue relation in the workspace. For one issue's relations, issueRelations.list takes the issue id and a direction. Returns { nodes, pageInfo }; page with first/after.",
	},
	'issueRelations.update': {
		riskLevel: 'write',
		description:
			'Changes a relation’s type or the issues it connects. Omitted fields are unchanged, and an issue cannot relate to itself. Changing to or from duplicate also applies the corresponding merge or unmerge behavior.',
	},
	'issueToReleases.create': {
		riskLevel: 'write',
		description:
			'Associates an issue with a release and returns the link. The issue must be editable and both resources accessible; release management must be available in the workspace. If the association already exists, the mutation returns an error rather than reusing it.',
	},
	'issueToReleases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an issue-to-release association by the link’s UUID, keeping the issue and release. The issue must be editable and the release accessible. Returns an error when the link does not exist.',
	},
	'issueToReleases.deleteByIssueAndRelease': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the association between the specified issue and release, keeping both resources. The issue must be editable and the release accessible. Returns an error when the association does not exist.',
	},
	'issueToReleases.get': {
		riskLevel: 'read',
		description: 'Get an active issue-to-release link by its UUID.',
	},
	'issueToReleases.list': {
		riskLevel: 'read',
		description:
			'A paginated list of accessible issue-to-release links. Returns { nodes, pageInfo }; page with first/after.',
	},
	'issues.addLabel': {
		riskLevel: 'write',
		description:
			'Add a label without replacing the issue’s existing labels. The label must be available to the issue’s team.',
	},
	'issues.archive': {
		riskLevel: 'write',
		description:
			'Archives an issue and its sub-issues, keeping their data available for later restoration. Archived issues are excluded from normal issue lists. Pass trash only when you want the deletion grace period to apply instead.',
	},
	'issues.batchCreate': {
		riskLevel: 'write',
		description:
			'Creates one to 50 issues in a single batch. If any creation fails, none of the issues in the batch are saved. Put parent inputs before their sub-issues and supply parent UUIDs to connect issues created in the same batch.',
	},
	'issues.batchUpdate': {
		riskLevel: 'write',
		description:
			'Applies the same update input to one to 50 issues. The batch runs as one transaction, so a failed update rolls back the other updates. Use the returned issues to read the resulting values.',
	},
	'issues.createCsvExport': {
		riskLevel: 'destructive',
		description:
			'Queues a workspace CSV export and emails the requesting user a download link when it is ready. Success confirms scheduling, not completion. Private and restricted teams are excluded unless explicitly selected by their UUIDs.',
	},
	'issues.externalSyncDisable': {
		riskLevel: 'write',
		description:
			'Stop syncing an issue with the Jira or GitHub integration identified by its sync attachment.',
	},
	'issues.filterSuggestion': {
		riskLevel: 'read',
		description: 'Suggests filters for an issue view based on a text prompt.',
	},
	'issues.findByBranchName': {
		riskLevel: 'read',
		description:
			'Find an accessible issue referenced by a version-control branch name. Null if no issue matches.',
	},
	'issues.listByFigmaFileKey': {
		riskLevel: 'read',
		description:
			'Find issues that are related to a given Figma file key. Returns { nodes, pageInfo }; page with first/after.',
	},
	'issues.priorityValues': {
		riskLevel: 'read',
		description: 'Issue priority values and corresponding labels.',
	},
	'issues.removeLabel': {
		riskLevel: 'write',
		description: 'Remove one label while keeping the issue’s other labels.',
	},
	'issues.repositorySuggestions': {
		riskLevel: 'read',
		description:
			'Returns code repositories that are most likely to be relevant for implementing an issue.',
	},
	'issues.search': {
		riskLevel: 'read',
		description:
			'Searches accessible issues using text matching and meaning. Results are ordered by relevance unless orderBy is supplied; use includeComments to search discussion text too. The issue filter narrows the retrieved candidates, so totalCount is not the final filtered count. Limited to 30 requests per minute. Returns { nodes, pageInfo }; page with first/after.',
	},
	'issues.setReminder': {
		riskLevel: 'write',
		description:
			'Creates a reminder notification for you at reminderAt. The time must be in the future, and existing reminders for this issue are replaced. The payload returns success without an issue object.',
	},
	'issues.share': {
		riskLevel: 'write',
		description:
			"Shares an issue with a user who would not otherwise be able to access it. The viewer must have native access to the issue's full sub-issue tree and permission to share issues in the issue's team. Issues that inherit sharing from a parent issue cannot be shared directly.",
	},
	'issues.subscribe': {
		riskLevel: 'write',
		description:
			'Subscribes a user to issue updates. Omit both userId and userEmail to subscribe yourself, or provide one of them to choose another workspace user. Subscribing an existing subscriber leaves the subscription in place.',
	},
	'issues.titleSuggestionFromCustomerRequest': {
		riskLevel: 'read',
		description:
			'Suggests an issue title based on a customer request message using AI summarization.',
	},
	'issues.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived issue and its sub-issues to normal issue lists. Automatic-archive markers are cleared, and a project association is removed if the project no longer includes the issue’s team.',
	},
	'issues.unshare': {
		riskLevel: 'write',
		description:
			"Stops sharing an issue with a user. The viewer must have native access to the issue's full sub-issue tree and permission to share issues in the issue's team. Issues that inherit sharing from a parent issue cannot be unshared directly.",
	},
	'issues.unsubscribe': {
		riskLevel: 'write',
		description:
			'Removes a user’s subscription to issue updates. Omit both userId and userEmail to unsubscribe yourself, or provide one of them to choose another workspace user.',
	},
	'jiraProjects.batchMigrate': {
		riskLevel: 'write',
		description:
			'Imports or syncs up to 50 projects from one connected Jira site. When both are requested, sync starts after import. Projects are checked independently; retry failed projects only. Repeating an unchanged, running migration returns its existing records. Imports into one team run sequentially.',
	},
	'jiraProjects.get': {
		riskLevel: 'read',
		description:
			"Retrieves an accessible Jira project record by its Linear UUID, including an archived record. This ID is distinct from the project's Jira externalId or key. Read importStatus, syncStatus, and latestImport to track migration progress; a successful migration request can return before this work finishes.",
	},
	'jiraProjects.list': {
		riskLevel: 'read',
		description:
			'Jira projects synced with teams the caller can administer, plus projects whose imports the caller can access. Supports filters and cursor-based pagination. Returns { nodes, pageInfo }; page with first/after.',
	},
	'notificationSubscriptions.create': {
		riskLevel: 'write',
		description:
			'Subscribes the authenticated user to one target and its requested notification types. Rejects an existing subscription to the same target and view.',
	},
	'notificationSubscriptions.get': {
		riskLevel: 'read',
		description: 'A specific notification subscription by ID.',
	},
	'notificationSubscriptions.list': {
		riskLevel: 'read',
		description:
			"The authenticated user's subscriptions to entity notifications. Returns { nodes, pageInfo }; page with first/after.",
	},
	'notificationSubscriptions.update': {
		riskLevel: 'write',
		description:
			'Updates a subscription owned by the authenticated user. Use active: false to pause it without deleting its configuration, or replace notificationSubscriptionTypes to change the events you follow. Subscriptions to read-only projects cannot be changed.',
	},
	'notifications.archive': {
		riskLevel: 'write',
		description:
			'Archives one of your notifications, removing it from the active inbox. Other notifications in the same group remain unchanged. Use notificationArchiveAll to archive the group.',
	},
	'notifications.archiveAll': {
		riskLevel: 'write',
		description:
			'Archives the authenticated user’s active notifications for the selected entity or notification group.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			'Returns one of the authenticated user’s notifications by UUID, including an archived notification.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'Returns individual notifications received by the authenticated user, with optional filters. Related activity can produce several notifications; use inboxNotifications for the grouped inbox view. Returns { nodes, pageInfo }; page with first/after.',
	},
	'notifications.listInbox': {
		riskLevel: 'read',
		description:
			'The authenticated user’s visible inbox, excluding archived and snoozed notifications. Returns one notification per group of related activity. Returns { nodes, pageInfo }; page with first/after.',
	},
	'notifications.markReadAll': {
		riskLevel: 'write',
		description:
			'Marks the authenticated user’s active notifications for the selected entity or notification group as read.',
	},
	'notifications.markUnreadAll': {
		riskLevel: 'write',
		description:
			'Marks the authenticated user’s active notifications for the selected entity or notification group as unread.',
	},
	'notifications.snoozeAll': {
		riskLevel: 'write',
		description:
			'Snoozes the authenticated user’s active notifications for the selected entity or notification group.',
	},
	'notifications.unarchive': {
		riskLevel: 'write',
		description:
			'Restores one of your archived notifications. Its read and snooze states are preserved, so a snoozed notification may still be absent from the visible inbox.',
	},
	'notifications.unsnoozeAll': {
		riskLevel: 'write',
		description:
			'Unsnoozes the authenticated user’s active notifications for the selected entity or notification group.',
	},
	'notifications.update': {
		riskLevel: 'write',
		description:
			'Updates one of the authenticated user’s notifications. Related notifications are unchanged.',
	},
	'notifications.updateInbox': {
		riskLevel: 'write',
		description:
			'Changes read or snooze state for the authenticated user’s group of related inbox notifications. Supply a notification UUID from the group and at least one state change. The response includes the requested notification and all notifications changed.',
	},
	'oauthApplications.archive': {
		riskLevel: 'write',
		description:
			'[ALPHA] Archives an OAuth application created by the calling OAuth application.',
	},
	'oauthApplications.codingSessionTrustedSource': {
		riskLevel: 'read',
		description:
			"Returns the authenticated OAuth application's trusted-source status for Coding Sessions in the workspace. Requires an OAuth access token with the `read` scope.",
	},
	'oauthApplications.create': {
		riskLevel: 'write',
		description:
			'[ALPHA] Creates an OAuth application private to the current workspace and managed by the calling OAuth application. The caller needs workspace API management permission. Save clientSecret and any webhookSecret from the first successful response.',
	},
	'oauthApplications.get': {
		riskLevel: 'read',
		description:
			'[ALPHA] A specific OAuth application created by the calling OAuth application through the public API.',
	},
	'oauthApplications.list': {
		riskLevel: 'read',
		description:
			'[ALPHA] Lists unarchived applications created by the calling OAuth application in the current workspace. This is not a list of every application installed in the workspace. Requires OAuth authentication and workspace API management permission.',
	},
	'oauthApplications.rotateSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'[ALPHA] Replaces the client secret for an application created by the caller and returns the new secret. Store it before discarding the response; it cannot be retrieved later. The old secret stops working at once, as does a previous secret that a planned rotation kept working.',
	},
	'oauthApplications.rotateWebhookSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'[ALPHA] Rotates the webhook signing secret for an OAuth application created by the calling OAuth application.',
	},
	'oauthApplications.update': {
		riskLevel: 'write',
		description:
			'[ALPHA] Updates an unarchived application created by the calling OAuth application in this workspace. Omitted fields keep their current values.',
	},
	'organizationDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a domain configuration from the workspace and its authentication settings. Requires workspace-settings permission. Other domain configurations for the workspace are unchanged.',
	},
	'organizationInvites.create': {
		riskLevel: 'destructive',
		description:
			'Invites an email address to the workspace and sends an invitation email. Your role and workspace invitation settings must allow the requested role and teams. Guest invitations require teams; an existing user or unexpired invitation for the address causes an error.',
	},
	'organizationInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes (archives) a workspace invite, preventing it from being accepted.',
	},
	'organizationInvites.details': {
		riskLevel: 'read',
		description:
			'Fetches public details of a specific workspace invite by its ID. This query does not require authentication and is used for invite acceptance flows.',
	},
	'organizationInvites.get': {
		riskLevel: 'read',
		description: 'Fetches a specific workspace invite by its ID.',
	},
	'organizationInvites.list': {
		riskLevel: 'read',
		description:
			'All pending and accepted invites for the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'organizationInvites.resend': {
		riskLevel: 'destructive',
		description:
			'Re-sends a workspace invitation email for the specified invite ID.',
	},
	'organizationInvites.resendByEmail': {
		riskLevel: 'destructive',
		description:
			'Re-sends a workspace invitation email to the specified email address, if an outstanding invite exists for that address.',
	},
	'organizationInvites.update': {
		riskLevel: 'write',
		description:
			'Replaces the teams an invitee will join on acceptance. Requires permission to manage invitations, and the selected teams must be valid for the invite’s role. This does not change the invitee’s email or role.',
	},
	'organizations.exists': {
		riskLevel: 'read',
		description: 'Checks whether a workspace with the given URL key exists.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Returns the workspace associated with the credentials used for this request. Its ID and URL key identify the workspace, and its fields expose shared settings and resources.',
	},
	'organizations.quotas': {
		riskLevel: 'read',
		description:
			'Public resource quotas for the authenticated workspace. These are not subscription limits. Returns { nodes, pageInfo }; page with first/after.',
	},
	'organizations.startTrialForPlan': {
		riskLevel: 'destructive',
		description:
			'Starts a trial for the workspace on the specified plan type. The workspace must not already be on a paid plan or in an active trial.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description:
			'Updates the workspace associated with your credentials. Omitted fields keep their current values. Most changes require workspace-settings permission; project and initiative reminder schedules require schedule-management permission. Some settings also depend on the workspace’s plan.',
	},
	'projectLabels.create': {
		riskLevel: 'write',
		description:
			'Creates a label or label group for projects. Workspace labels require workspace label-management permission; team labels require label-management permission in that team and a plan that supports team project labels. replaceTeamLabels can migrate matching labels into the new scope.',
	},
	'projectLabels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a project label, its children, and inherited copies, removing their assignments from projects.',
	},
	'projectLabels.get': {
		riskLevel: 'read',
		description: 'Returns a single project label by its identifier.',
	},
	'projectLabels.list': {
		riskLevel: 'read',
		description:
			'All project labels. Returns a paginated list of labels visible to the authenticated user, including both workspace-level and team-scoped labels, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projectLabels.restore': {
		riskLevel: 'write',
		description:
			'Restores a previously retired project label, making it available for use on new projects.',
	},
	'projectLabels.retire': {
		riskLevel: 'write',
		description:
			'Retires a project label. Retired labels remain on existing projects but cannot be applied to new ones.',
	},
	'projectLabels.update': {
		riskLevel: 'write',
		description:
			'Updates the supplied project-label fields and propagates changes to inherited copies. Requires label-management permission for the label’s workspace or team. Update the source label rather than an inherited copy.',
	},
	'projectMilestones.create': {
		riskLevel: 'write',
		description:
			'Creates a milestone in a project you can edit. Its name must be unique among the project’s active milestones. A milestone starts without issues; assign issues to it separately.',
	},
	'projectMilestones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a milestone from a project you can edit. The issues are kept in the project, but their milestone association is removed.',
	},
	'projectMilestones.get': {
		riskLevel: 'read',
		description: 'Fetches a milestone by UUID, including archived milestones.',
	},
	'projectMilestones.list': {
		riskLevel: 'read',
		description:
			'Returns all project milestones in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projectMilestones.move': {
		riskLevel: 'write',
		description:
			"Moves a milestone and its issues to another project, including archived issues. The caller must have access to every issue in the milestone, and the milestone and destination project must be writable. If an issue's team is not part of the destination project, provide newIssueTeamId or addIssueTeamToProject.",
	},
	'projectMilestones.update': {
		riskLevel: 'write',
		description:
			'Updates a milestone in a project you can edit, including an archived milestone. Omitted fields keep their current values. Changing projectId moves the milestone and clears its links from issue drafts in the previous project.',
	},
	'projectRelations.create': {
		riskLevel: 'write',
		description:
			'Creates a dependency between two different projects using date or milestone anchors.',
	},
	'projectRelations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the dependency without deleting either project or milestone.',
	},
	'projectRelations.get': {
		riskLevel: 'read',
		description: 'Returns a single project relation by its identifier.',
	},
	'projectRelations.list': {
		riskLevel: 'read',
		description:
			'Returns all project dependency relations in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projectRelations.update': {
		riskLevel: 'write',
		description:
			'Updates the supplied dependency fields and validates both project endpoints.',
	},
	'projectStatuses.archive': {
		riskLevel: 'write',
		description:
			'Archives a project status. The status must not have any active projects assigned to it and must not be the last status of its type.',
	},
	'projectStatuses.create': {
		riskLevel: 'write',
		description: 'Creates a new project status.',
	},
	'projectStatuses.get': {
		riskLevel: 'read',
		description: 'Returns a single project status by its identifier.',
	},
	'projectStatuses.list': {
		riskLevel: 'read',
		description:
			'Returns all project statuses in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projectStatuses.unarchive': {
		riskLevel: 'write',
		description: 'Unarchives a project status.',
	},
	'projectStatuses.update': {
		riskLevel: 'write',
		description: 'Updates a project status.',
	},
	'projectUpdates.archive': {
		riskLevel: 'write',
		description:
			'Archives an update and recalculates the project’s health from the remaining updates. You must be the author or have permission to manage workspace entities. Use projectUpdateUnarchive to restore it.',
	},
	'projectUpdates.create': {
		riskLevel: 'write',
		description:
			'Publishes a status update for a project you can edit. The update records the current user as author, captures project progress, and refreshes the project’s health. Provide the message in input.body.',
	},
	'projectUpdates.get': {
		riskLevel: 'read',
		description: 'Returns a single project update by its identifier.',
	},
	'projectUpdates.list': {
		riskLevel: 'read',
		description:
			'Returns all project status updates in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projectUpdates.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived update and recalculates the project’s health. The update must currently be archived, and you must be its author or have permission to manage workspace entities.',
	},
	'projectUpdates.update': {
		riskLevel: 'write',
		description:
			'Edits an update’s message or health. You must be its author or have permission to manage workspace entities. Editing the latest update while it is less than one hour old also refreshes its progress snapshot.',
	},
	'projects.addLabel': {
		riskLevel: 'write',
		description:
			'Adds a project label while keeping the project’s other labels. The label must be available to the project; label-group and team-scoping rules still apply.',
	},
	'projects.createUpdateReminder': {
		riskLevel: 'write',
		description:
			'Create a notification to remind a user about a project update.',
	},
	'projects.externalSyncDisable': {
		riskLevel: 'write',
		description: 'Disables external sync on a project.',
	},
	'projects.filterSuggestion': {
		riskLevel: 'read',
		description: 'Suggests filters for a project view based on a text prompt.',
	},
	'projects.removeLabel': {
		riskLevel: 'write',
		description:
			'Removes a project label while keeping the project’s other labels. The label itself is not deleted.',
	},
	'projects.search': {
		riskLevel: 'read',
		description:
			'Searches accessible projects using text matching and meaning. Use teamId to narrow the search, and includeArchived to include archived projects. Results are ordered by relevance unless orderBy is supplied and use cursor pagination. Limited to 30 requests per minute. Returns { nodes, pageInfo }; page with first/after.',
	},
	'projects.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived or trashed project. The operation checks the project quota of each associated team before restoring it.',
	},
	'rateLimitStatus.get': {
		riskLevel: 'read',
		description:
			'Returns the quota state recorded for this GraphQL request, including both request count and query complexity. This query also consumes quota. Use remainingAmount with period and allowedAmount to pace requests: quota refills gradually, and reset is not a single instant when an exhausted fixed window is cleared.',
	},
	'reactions.create': {
		riskLevel: 'write',
		description:
			'Adds an emoji reaction as you to one issue, comment, or update. If you already used that emoji on the same resource, the existing reaction is returned. You must be allowed to comment on the target.',
	},
	'reactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a reaction by its UUID and updates the target’s reaction summary. You must be its creator or have workspace permission to manage entities, and you must be allowed to comment on the target.',
	},
	'releaseNotes.create': {
		riskLevel: 'write',
		description:
			'Creates a note covering releases from one pipeline. Supply explicit release IDs or an inclusive range, plus an optional title and Markdown body. A scheduled pipeline’s note must cover exactly one release.',
	},
	'releaseNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a release note and its body. The covered releases remain.',
	},
	'releaseNotes.get': {
		riskLevel: 'read',
		description: 'Fetch a release note by its UUID or slug identifier.',
	},
	'releaseNotes.list': {
		riskLevel: 'read',
		description:
			'Release notes in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'releaseNotes.update': {
		riskLevel: 'write',
		description:
			'Updates a release note’s title, body, or covered releases. Omitted fields remain unchanged, and a new release selection replaces the old one. The note stays in its original pipeline.',
	},
	'releasePipelines.archive': {
		riskLevel: 'write',
		description:
			'Archives a pipeline and schedules archival of its releases. The release changes run in the background, so they may not be complete when this mutation returns. Requires workspace team-management permission or ownership of every associated team.',
	},
	'releasePipelines.create': {
		riskLevel: 'write',
		description:
			'Creates a release pipeline with default stages, subject to your workspace’s plan and quota. Requires workspace team-management permission or ownership of every team associated with the pipeline.',
	},
	'releasePipelines.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves a pipeline and its releases to the trash for permanent deletion after the retention period. Repeating the operation does not extend that period. Requires workspace team-management permission or ownership of every associated team.',
	},
	'releasePipelines.get': {
		riskLevel: 'read',
		description:
			'Fetch a single release pipeline by its UUID or slug identifier.',
	},
	'releasePipelines.list': {
		riskLevel: 'read',
		description:
			'All release pipelines in the workspace, with optional filtering and sorting. Returns { nodes, pageInfo }; page with first/after.',
	},
	'releasePipelines.unarchive': {
		riskLevel: 'write',
		description:
			'Restores a pipeline and schedules restoration of its archived releases. Individually trashed releases are left in the trash. The release changes run in the background, and the same pipeline administration permissions apply.',
	},
	'releasePipelines.update': {
		riskLevel: 'write',
		description:
			'Updates an existing release pipeline. Supports updating name, slug, type, production flag, path patterns, and team associations. Private teams that the current user cannot access are preserved in the team list.',
	},
	'releaseStages.archive': {
		riskLevel: 'write',
		description:
			'Archives a release stage. Only started-type stages can be archived, and only if they have no active releases and at least one other stage of the same type remains. Cannot archive the last non-frozen started stage.',
	},
	'releaseStages.create': {
		riskLevel: 'write',
		description:
			'Creates a new release stage in a pipeline. Non-started stages must use default names and colors and are unique by type; creating a canonical duplicate returns the existing stage. Started stages can optionally be frozen, but at least one non-frozen started stage must remain.',
	},
	'releaseStages.get': {
		riskLevel: 'read',
		description: 'Fetch a single release stage by its UUID.',
	},
	'releaseStages.list': {
		riskLevel: 'read',
		description:
			'All release stages in the workspace, with optional filtering. Returns { nodes, pageInfo }; page with first/after.',
	},
	'releaseStages.unarchive': {
		riskLevel: 'write',
		description: 'Unarchives a release stage.',
	},
	'releaseStages.update': {
		riskLevel: 'write',
		description:
			'Updates an existing release stage. Only started-type stages can be edited. Supports updating name, color, position, and frozen status.',
	},
	'releases.archive': {
		riskLevel: 'write',
		description: 'Archives a release.',
	},
	'releases.complete': {
		riskLevel: 'write',
		description:
			'Completes the release identified by pipeline and version, or the latest started release when version is omitted. Completing a scheduled release may move its open issues to the next release, according to the pipeline’s rollover setting.',
	},
	'releases.create': {
		riskLevel: 'write',
		description:
			'Creates a new release in a pipeline. If no stage is specified, defaults to the first completed stage for continuous pipelines or the first started stage for scheduled pipelines.',
	},
	'releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves a release to trash for permanent deletion after the retention period. Use releaseUnarchive to restore it before deletion.',
	},
	'releases.get': {
		riskLevel: 'read',
		description: 'Fetch a single release by its UUID or slug identifier.',
	},
	'releases.list': {
		riskLevel: 'read',
		description:
			'All releases in the workspace, with optional filtering and sorting. Returns { nodes, pageInfo }; page with first/after.',
	},
	'releases.search': {
		riskLevel: 'read',
		description:
			'Search releases with optional text matching against name, version, and pipeline name. When no search term is provided, returns releases ordered by stage priority (started > planned > completed > canceled).',
	},
	'releases.sync': {
		riskLevel: 'write',
		description:
			'Associates issues found in issue or pull request references with a release. Continuous pipelines create completed releases and reuse an existing version only when its commit SHA matches. Scheduled pipelines accumulate issues in an open release or use the supplied version.',
	},
	'releases.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived or trashed release before it is permanently deleted. The release keeps its pipeline and saved issue associations.',
	},
	'releases.update': {
		riskLevel: 'write',
		description:
			'Updates a release by ID. Omitted fields remain unchanged. A release cannot move to another pipeline.',
	},
	'releases.updateByPipeline': {
		riskLevel: 'write',
		description:
			'Updates a release by pipeline identifier. Finds the release by version, otherwise the latest started release or else the planned release with the earliest target date, and optionally transitions it to a new stage by name.',
	},
	'search.semantic': {
		riskLevel: 'read',
		description:
			'Searches accessible issues, projects, initiatives, and documents together using a natural-language query. Use types to choose resource types and filters to narrow each type separately.',
	},
	'teamKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a previously used team key. The active team key (the team's current key) cannot be deleted.",
	},
	'teamMemberships.create': {
		riskLevel: 'write',
		description:
			'Adds a user to an active team after checking permission and membership limits. Regular workspace members also join ancestor teams. The operation fails if the user is already a member or if the team is archived, retired, or managed through SCIM.',
	},
	'teamMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a user from a team after checking removal permissions and membership restrictions. Leaving cannot remove the user’s last active team, and SCIM-managed memberships must be managed through the identity provider. alsoLeaveParentTeams can extend the removal to parent teams.',
	},
	'teamMemberships.get': {
		riskLevel: 'read',
		description: 'Fetches a specific team membership by its ID.',
	},
	'teamMemberships.list': {
		riskLevel: 'read',
		description:
			'All team memberships in the workspace. Returns { nodes, pageInfo }; page with first/after.',
	},
	'teamMemberships.update': {
		riskLevel: 'write',
		description: 'Updates the team’s position in the member’s team list.',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'Creates a team with workflow states, labels, and other initial resources.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives a team and schedules permanent deletion after a 30-day grace period. You cannot delete the workspace’s final active team. Requires a workspace administrator or team owner; use teamUnarchive before deletion begins to restore it.',
	},
	'teams.deleteCycles': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes all cycles for a team. Cycles must be disabled on the team first. Issues are kept, but their cycle associations are removed. Requires permission to manage the team.',
	},
	'teams.listAdministrable': {
		riskLevel: 'read',
		description:
			'All teams whose settings the user can administer. This includes teams the user can change settings for, but whose issues they may not have direct access to. This differs from the `teams` query which returns teams based on issue access. Returns { nodes, pageInfo }; page with first/after.',
	},
	'teams.slaConfigurations': {
		riskLevel: 'read',
		description:
			'Lists enabled SLA rules from the workspace, the requested team, and its ancestor teams, in rule order. Only rules whose team and status filters could match the team are returned. Other issue conditions still need to be evaluated, so this list does not determine the SLA for a particular issue.',
	},
	'teams.unarchive': {
		riskLevel: 'write',
		description:
			'Restores an archived team and cancels its scheduled deletion while the grace period still permits cancellation. Requires workspace team-management permission, access to the team, and capacity for another active team on the workspace’s plan.',
	},
	'teams.update': {
		riskLevel: 'write',
		description:
			'Updates the supplied team fields. Changes require the relevant team-management permissions.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Create a template. Requires permission to manage templates in the workspace, team, or release pipeline that owns it.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a template and its inherited copies. Requires permission to manage templates in its scope; inherited copies must be deleted at their source. Resources already created from the template remain.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'A template by UUID, including archived templates.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'All accessible workspace and team templates, including archived templates. Use templateSearch for filters and a result limit.',
	},
	'templates.listForIntegration': {
		riskLevel: 'read',
		description:
			'Lists templates enabled for the specified integration service. The returned templateData also includes the body as Markdown for integrations that cannot read Linear’s rich-text format. Unsupported service types return an empty list.',
	},
	'templates.search': {
		riskLevel: 'read',
		description:
			'Finds templates matching a filter, ordered as they appear in Linear. Unlike templates, this excludes archived templates by default and supports a result limit. A null-team filter selects templates without a team, including pipeline-scoped release-note templates.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'Changes a template’s metadata, saved defaults, or team scope. Update an inherited template at its source, and supply the full templateData when replacing its configuration. Changing a template does not rewrite resources already created from it.',
	},
	'timeSchedules.create': {
		riskLevel: 'write',
		description:
			'Creates an API-managed on-call schedule in the workspace. Provide a name and the complete list of shifts, then reference the returned schedule ID from a triage responsibility to use it for a team. An OAuth-created schedule is owned by that application for later updates and deletion.',
	},
	'timeSchedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an API-managed schedule and replaces linked triage responsibilities with available fallback users. The same ownership and team-management requirements as timeScheduleUpdate apply. Integration-synced schedules cannot be deleted here.',
	},
	'timeSchedules.get': {
		riskLevel: 'read',
		description:
			'Retrieves an accessible time schedule by UUID, including archived schedules.',
	},
	'timeSchedules.list': {
		riskLevel: 'read',
		description:
			'Returns the on-call schedules the caller can access, including API-managed and integration-managed schedules. Use the connection arguments to paginate. The integration and externalId fields identify where a schedule comes from. Returns { nodes, pageInfo }; page with first/after.',
	},
	'timeSchedules.refreshIntegrationSchedule': {
		riskLevel: 'write',
		description:
			'Requests a refresh of a schedule managed by an integration. The schedule must have an associated integration. Success means the refresh was queued; the returned timeSchedule may still contain its previous shifts. Query the schedule again to read the refreshed entries.',
	},
	'timeSchedules.update': {
		riskLevel: 'write',
		description:
			'Updates an unarchived, API-managed schedule. Omitted fields remain unchanged; entries replaces every existing shift. OAuth callers can update only schedules created by the same application.',
	},
	'timeSchedules.upsertExternal': {
		riskLevel: 'write',
		description:
			'Finds an unarchived schedule by its workspace-unique externalId and updates it, or creates one if none exists. For a new schedule, include name and the same externalId inside input; the lookup argument is not copied into input automatically. A supplied entries list replaces the old shifts.',
	},
	'triageResponsibilities.create': {
		riskLevel: 'write',
		description:
			'Creates the team’s triage responsibility using a manual user selection or an on-call schedule. The team must be writable, the workspace plan must support triage responsibility, and the caller needs team management permission. A team can have only one rule.',
	},
	'triageResponsibilities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a triage responsibility.',
	},
	'triageResponsibilities.get': {
		riskLevel: 'read',
		description: 'A specific triage responsibility.',
	},
	'triageResponsibilities.list': {
		riskLevel: 'read',
		description:
			'All triage responsibilities. Returns { nodes, pageInfo }; page with first/after.',
	},
	'triageResponsibilities.update': {
		riskLevel: 'write',
		description:
			'Updates the action or responsible users for a writable team’s existing rule. Changing to a manual selection clears its schedule, and changing to a schedule clears its manual selection. Omitted fields remain unchanged.',
	},
	'usageAlerts.get': {
		riskLevel: 'read',
		description:
			'Retrieves a usage-based billing alert by UUID, including archived alerts. Requires workspace billing permission.',
	},
	'usageAlerts.list': {
		riskLevel: 'read',
		description:
			"The workspace's usage-based billing alerts, such as a low or exhausted usage credit balance. Alerts for expired promotional credits are archived and excluded unless archived resources are requested. Use resolvedAt to tell an open alert from one whose condition has since cleared. Requires workspace billing permission. Returns { nodes, pageInfo }; page with first/after.",
	},
	'userSettings.get': {
		riskLevel: 'read',
		description: "The authenticated user's notification and UI settings.",
	},
	'userSettings.resetFlags': {
		riskLevel: 'write',
		description:
			"Resets one or more of the user's setting flags. If no specific flags are provided, all flags are reset.",
	},
	'userSettings.update': {
		riskLevel: 'write',
		description:
			'Updates the settings record identified by id. You must own that record or have permission to manage workspace entities. General settings and notification category or channel preferences merge with existing values. See notificationDeliveryPreferences for its schedule replacement and mobile-channel effects.',
	},
	'userSettings.updateFlag': {
		riskLevel: 'write',
		description:
			'Updates a specific user settings flag by performing an operation (e.g., increment or clear) on it.',
	},
	'userSettings.updateNotificationChannel': {
		riskLevel: 'write',
		description:
			'Subscribes to or unsubscribes from one notification category on one channel, such as `assignments` by `email`.',
	},
	'users.changeRole': {
		riskLevel: 'destructive',
		description:
			'Changes the workspace role of a user. The requesting user must have a role equal to or higher than the target role. Requires workspace admin permissions.',
	},
	'users.disconnectExternalUser': {
		riskLevel: 'destructive',
		description: 'Disconnects the external user from this Linear account.',
	},
	'users.listMySessions': {
		riskLevel: 'read',
		description:
			'Lists active browser, desktop, and mobile sign-in sessions for the authenticated account. isCurrentSession identifies the session making this request. Use a returned session ID with logoutSession to revoke a specific session.',
	},
	'users.listSessions': {
		riskLevel: 'read',
		description:
			'Lists all active authentication sessions for a user. Can only be called by a workspace admin or owner.',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'The user the API key or OAuth token belongs to.',
	},
	'users.revokeAllSessions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revokes all active sessions for a user, forcing them to re-authenticate. Can only be called by a workspace admin or owner.',
	},
	'users.revokeSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revokes a specific authentication session for a user. The admin cannot revoke their own sessions with this mutation. Can only be called by a workspace admin or owner.',
	},
	'users.suspend': {
		riskLevel: 'destructive',
		description:
			"Suspends a user, deactivating their account and revoking access to the workspace. The suspended user's sessions are invalidated. Can only be called by a workspace admin or owner.",
	},
	'users.unlinkFromIdentityProvider': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unlinks a guest user from their identity provider. Can only be called by an admin when SCIM is enabled.',
	},
	'users.unsuspend': {
		riskLevel: 'write',
		description:
			'Re-activates a suspended user, restoring their access to the workspace. Can only be called by a workspace admin or owner.',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			'Updates a user’s profile. Use the user UUID or me for your own account. Updating another user requires member-management permission; identity-provider rules may block name changes, and application accounts only accept name and displayName.',
	},
	'viewPreferences.create': {
		riskLevel: 'write',
		description:
			'Saves display settings for a view and scope. Existing records that conflict with the supplied type, view type, and scope are deleted and replaced, so supply the settings you want to retain. Personal preferences are owned by the current user.',
	},
	'viewPreferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a saved preferences record, allowing the view to use its fallback defaults. You can delete only your own user-type preferences. If the record is already absent, the mutation still succeeds.',
	},
	'viewPreferences.getForUser': {
		riskLevel: 'read',
		description:
			"The authenticated user's workspace-level view display preferences for a view type. Returns the user-type preferences that are not scoped to a team, project, or other entity. Null if the user has not customized the view.",
	},
	'viewPreferences.update': {
		riskLevel: 'write',
		description:
			'Replaces the supplied settings objects on a saved preferences record. You can update only your own user-type preferences; changing workspace defaults for a custom view also requires permission to edit that view.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Creates a webhook subscription and returns its configuration, including the signing secret. Choose one team or all public teams, and provide a public HTTPS destination with the resource types you want to receive. The destination must not already be registered for the same team scope.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a webhook subscription and stops future deliveries.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieves a single webhook by its identifier.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Webhook subscriptions in the workspace, with cursor-based pagination. Requires permission to manage the workspace API. Returns { nodes, pageInfo }; page with first/after.',
	},
	'webhooks.rotateSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Generates and returns a new HMAC-SHA256 signing secret for the webhook. Update your receiver to verify later deliveries with the returned key; the previous key is replaced rather than kept as a second active key. This changes webhook signatures, not the endpoint or subscribed event streams.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Updates an existing webhook without changing its team scope. Omitted properties remain unchanged, and resourceTypes replaces the complete list of event streams. Setting enabled to false pauses delivery while retaining the subscription. Changing secret changes the key your receiver must use for later deliveries.',
	},
	'workflowStates.archive': {
		riskLevel: 'write',
		description:
			'Archives an unused status so it is no longer available for new issues. First move or archive every active issue in that status. You must be able to manage the team, and cannot archive reserved or inherited statuses or the last active status of a type.',
	},
	'workflowStates.create': {
		riskLevel: 'write',
		description:
			'Add an issue status to a team. Requires permission to manage the team; inherited workflows cannot be edited directly.',
	},
	'workflowStates.get': {
		riskLevel: 'read',
		description: 'An issue status by UUID, including archived statuses.',
	},
	'workflowStates.update': {
		riskLevel: 'write',
		description:
			'Update a status’s name, color, description, or position. Requires permission to manage the team. Reserved and inherited statuses cannot be changed.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof linearGeneratedEndpointsNested
>;
