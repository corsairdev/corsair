// Generated with endpoints/operation-types.ts from Files.com's OpenAPI spec:
// one entry per operation in filescom-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { filescomSchemaEntry } from './openapi-schema';
import { createFilesComOperation as op } from './operations';

export const filescomEndpointsNested = {
	actionLogs: {
		list: op('actionLogs.list'),
	},
	actionNotificationExportResults: {
		list: op('actionNotificationExportResults.list'),
	},
	actionNotificationExports: {
		create: op('actionNotificationExports.create'),
		get: op('actionNotificationExports.get'),
	},
	aiAssistantPersonalities: {
		create: op('aiAssistantPersonalities.create'),
		delete: op('aiAssistantPersonalities.delete'),
		get: op('aiAssistantPersonalities.get'),
		list: op('aiAssistantPersonalities.list'),
		update: op('aiAssistantPersonalities.update'),
	},
	aiTasks: {
		create: op('aiTasks.create'),
		delete: op('aiTasks.delete'),
		get: op('aiTasks.get'),
		list: op('aiTasks.list'),
		manualRun: op('aiTasks.manualRun'),
		update: op('aiTasks.update'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		deleteCurrent: op('apiKeys.deleteCurrent'),
		get: op('apiKeys.get'),
		getCurrent: op('apiKeys.getCurrent'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
		updateCurrent: op('apiKeys.updateCurrent'),
	},
	apiRequestLogs: {
		list: op('apiRequestLogs.list'),
	},
	applicationConnections: {
		create: op('applicationConnections.create'),
		delete: op('applicationConnections.delete'),
		get: op('applicationConnections.get'),
		list: op('applicationConnections.list'),
		update: op('applicationConnections.update'),
	},
	apps: {
		list: op('apps.list'),
	},
	as2IncomingMessages: {
		get: op('as2IncomingMessages.get'),
		list: op('as2IncomingMessages.list'),
		replay: {
			create: op('as2IncomingMessages.replay.create'),
		},
	},
	as2OutgoingMessages: {
		list: op('as2OutgoingMessages.list'),
	},
	as2Partners: {
		create: op('as2Partners.create'),
		delete: op('as2Partners.delete'),
		get: op('as2Partners.get'),
		list: op('as2Partners.list'),
		update: op('as2Partners.update'),
	},
	as2Stations: {
		create: op('as2Stations.create'),
		delete: op('as2Stations.delete'),
		get: op('as2Stations.get'),
		list: op('as2Stations.list'),
		update: op('as2Stations.update'),
	},
	automationLogs: {
		list: op('automationLogs.list'),
	},
	automationRuns: {
		cancel: {
			create: op('automationRuns.cancel.create'),
		},
		get: op('automationRuns.get'),
		list: op('automationRuns.list'),
		node: {
			get: op('automationRuns.node.get'),
		},
		rerun: {
			create: op('automationRuns.rerun.create'),
		},
	},
	automationVersions: {
		get: op('automationVersions.get'),
		list: op('automationVersions.list'),
		restore: {
			create: op('automationVersions.restore.create'),
		},
	},
	automations: {
		applicationActions: {
			list: op('automations.applicationActions.list'),
		},
		applications: {
			list: op('automations.applications.list'),
		},
		authoringSchema: {
			get: op('automations.authoringSchema.get'),
		},
		create: op('automations.create'),
		delete: op('automations.delete'),
		get: op('automations.get'),
		list: op('automations.list'),
		manualRun: op('automations.manualRun'),
		update: op('automations.update'),
		upgrade: {
			create: op('automations.upgrade.create'),
		},
	},
	bandwidthSnapshots: {
		list: op('bandwidthSnapshots.list'),
	},
	behaviors: {
		create: op('behaviors.create'),
		delete: op('behaviors.delete'),
		folders: {
			list: op('behaviors.folders.list'),
		},
		get: op('behaviors.get'),
		list: op('behaviors.list'),
		update: op('behaviors.update'),
		webhookTest: {
			create: op('behaviors.webhookTest.create'),
		},
	},
	bundleActions: {
		list: op('bundleActions.list'),
	},
	bundleDownloads: {
		list: op('bundleDownloads.list'),
	},
	bundleNotifications: {
		create: op('bundleNotifications.create'),
		delete: op('bundleNotifications.delete'),
		get: op('bundleNotifications.get'),
		list: op('bundleNotifications.list'),
		update: op('bundleNotifications.update'),
	},
	bundleRecipients: {
		create: op('bundleRecipients.create'),
		list: op('bundleRecipients.list'),
	},
	bundleRegistrations: {
		list: op('bundleRegistrations.list'),
	},
	bundles: {
		create: op('bundles.create'),
		delete: op('bundles.delete'),
		get: op('bundles.get'),
		list: op('bundles.list'),
		paths: {
			update: op('bundles.paths.update'),
		},
		share: {
			create: op('bundles.share.create'),
		},
		update: op('bundles.update'),
	},
	certificates: {
		activate: {
			create: op('certificates.activate.create'),
		},
		create: op('certificates.create'),
		deactivate: {
			create: op('certificates.deactivate.create'),
		},
		delete: op('certificates.delete'),
		get: op('certificates.get'),
		list: op('certificates.list'),
		replaceWithFilesCertificate: {
			create: op('certificates.replaceWithFilesCertificate.create'),
		},
		update: op('certificates.update'),
	},
	chatSessions: {
		get: op('chatSessions.get'),
		list: op('chatSessions.list'),
	},
	childSiteManagementPolicies: {
		create: op('childSiteManagementPolicies.create'),
		delete: op('childSiteManagementPolicies.delete'),
		get: op('childSiteManagementPolicies.get'),
		list: op('childSiteManagementPolicies.list'),
		update: op('childSiteManagementPolicies.update'),
	},
	clickwraps: {
		create: op('clickwraps.create'),
		delete: op('clickwraps.delete'),
		get: op('clickwraps.get'),
		list: op('clickwraps.list'),
		update: op('clickwraps.update'),
	},
	customDomains: {
		allocateIps: {
			create: op('customDomains.allocateIps.create'),
		},
		create: op('customDomains.create'),
		delete: op('customDomains.delete'),
		get: op('customDomains.get'),
		list: op('customDomains.list'),
		update: op('customDomains.update'),
	},
	databaseDestinations: {
		create: op('databaseDestinations.create'),
		delete: op('databaseDestinations.delete'),
		get: op('databaseDestinations.get'),
		list: op('databaseDestinations.list'),
		update: op('databaseDestinations.update'),
	},
	desktopConfigurationProfiles: {
		create: op('desktopConfigurationProfiles.create'),
		delete: op('desktopConfigurationProfiles.delete'),
		get: op('desktopConfigurationProfiles.get'),
		list: op('desktopConfigurationProfiles.list'),
		update: op('desktopConfigurationProfiles.update'),
	},
	dnsRecords: {
		get: op('dnsRecords.get'),
	},
	emailIncomingMessages: {
		list: op('emailIncomingMessages.list'),
	},
	emailLogs: {
		list: op('emailLogs.list'),
	},
	eventChannels: {
		create: op('eventChannels.create'),
		delete: op('eventChannels.delete'),
		get: op('eventChannels.get'),
		list: op('eventChannels.list'),
		update: op('eventChannels.update'),
	},
	eventDeliveryAttempts: {
		get: op('eventDeliveryAttempts.get'),
		list: op('eventDeliveryAttempts.list'),
	},
	eventRecords: {
		get: op('eventRecords.get'),
		list: op('eventRecords.list'),
	},
	eventSubscriptions: {
		create: op('eventSubscriptions.create'),
		delete: op('eventSubscriptions.delete'),
		get: op('eventSubscriptions.get'),
		list: op('eventSubscriptions.list'),
		update: op('eventSubscriptions.update'),
	},
	eventTargets: {
		create: op('eventTargets.create'),
		delete: op('eventTargets.delete'),
		get: op('eventTargets.get'),
		list: op('eventTargets.list'),
		update: op('eventTargets.update'),
	},
	exavaultApiRequestLogs: {
		list: op('exavaultApiRequestLogs.list'),
	},
	expectationEvaluations: {
		get: op('expectationEvaluations.get'),
		list: op('expectationEvaluations.list'),
	},
	expectationIncidents: {
		acknowledge: {
			create: op('expectationIncidents.acknowledge.create'),
		},
		get: op('expectationIncidents.get'),
		list: op('expectationIncidents.list'),
		resolve: {
			create: op('expectationIncidents.resolve.create'),
		},
		snooze: {
			create: op('expectationIncidents.snooze.create'),
		},
	},
	expectations: {
		create: op('expectations.create'),
		delete: op('expectations.delete'),
		get: op('expectations.get'),
		list: op('expectations.list'),
		triggerEvaluation: op('expectations.triggerEvaluation'),
		update: op('expectations.update'),
	},
	externalEvents: {
		create: op('externalEvents.create'),
		get: op('externalEvents.get'),
		list: op('externalEvents.list'),
	},
	fileActions: {
		beginUpload: op('fileActions.beginUpload'),
		copy: {
			create: op('fileActions.copy.create'),
		},
		delete: {
			create: op('fileActions.delete.create'),
		},
		gpgDecrypt: {
			create: op('fileActions.gpgDecrypt.create'),
		},
		gpgEncrypt: {
			create: op('fileActions.gpgEncrypt.create'),
		},
		metadata: {
			get: op('fileActions.metadata.get'),
		},
		move: {
			create: op('fileActions.move.create'),
		},
		transform: {
			create: op('fileActions.transform.create'),
		},
		unzip: {
			create: op('fileActions.unzip.create'),
		},
		zip: {
			create: op('fileActions.zip.create'),
		},
		zipList: op('fileActions.zipList'),
	},
	fileCommentReactions: {
		create: op('fileCommentReactions.create'),
		delete: op('fileCommentReactions.delete'),
	},
	fileComments: {
		create: op('fileComments.create'),
		delete: op('fileComments.delete'),
		files: {
			list: op('fileComments.files.list'),
		},
		update: op('fileComments.update'),
	},
	fileMigrationLogs: {
		list: op('fileMigrationLogs.list'),
	},
	fileMigrations: {
		get: op('fileMigrations.get'),
	},
	files: {
		delete: op('files.delete'),
		getDownload: op('files.getDownload'),
		updateMetadata: op('files.updateMetadata'),
		upload: op('files.upload'),
	},
	folders: {
		create: op('folders.create'),
		list: op('folders.list'),
	},
	formFieldSets: {
		create: op('formFieldSets.create'),
		delete: op('formFieldSets.delete'),
		get: op('formFieldSets.get'),
		list: op('formFieldSets.list'),
		update: op('formFieldSets.update'),
	},
	ftpActionLogs: {
		list: op('ftpActionLogs.list'),
	},
	gpgKeys: {
		create: op('gpgKeys.create'),
		delete: op('gpgKeys.delete'),
		get: op('gpgKeys.get'),
		list: op('gpgKeys.list'),
		update: op('gpgKeys.update'),
	},
	groupUsers: {
		create: op('groupUsers.create'),
		delete: op('groupUsers.delete'),
		list: op('groupUsers.list'),
		update: op('groupUsers.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	history: {
		files: {
			list: op('history.files.list'),
		},
		folders: {
			list: op('history.folders.list'),
		},
		list: op('history.list'),
		login: {
			list: op('history.login.list'),
		},
		users: {
			list: op('history.users.list'),
		},
	},
	historyExportResults: {
		list: op('historyExportResults.list'),
	},
	historyExports: {
		create: op('historyExports.create'),
		get: op('historyExports.get'),
	},
	holidayCalendars: {
		create: op('holidayCalendars.create'),
		delete: op('holidayCalendars.delete'),
		get: op('holidayCalendars.get'),
		list: op('holidayCalendars.list'),
		update: op('holidayCalendars.update'),
	},
	holidayRegions: {
		supported: {
			list: op('holidayRegions.supported.list'),
		},
	},
	inboundS3Logs: {
		list: op('inboundS3Logs.list'),
	},
	inboxRecipients: {
		create: op('inboxRecipients.create'),
		list: op('inboxRecipients.list'),
	},
	inboxRegistrations: {
		list: op('inboxRegistrations.list'),
	},
	inboxUploads: {
		list: op('inboxUploads.list'),
	},
	integrationCentricProfiles: {
		create: op('integrationCentricProfiles.create'),
		delete: op('integrationCentricProfiles.delete'),
		get: op('integrationCentricProfiles.get'),
		list: op('integrationCentricProfiles.list'),
		update: op('integrationCentricProfiles.update'),
	},
	invoices: {
		get: op('invoices.get'),
		list: op('invoices.list'),
	},
	ipAddresses: {
		exavaultReserved: {
			list: op('ipAddresses.exavaultReserved.list'),
		},
		list: op('ipAddresses.list'),
		reserved: {
			list: op('ipAddresses.reserved.list'),
		},
		smartfileReserved: {
			list: op('ipAddresses.smartfileReserved.list'),
		},
	},
	keyLifecycleRules: {
		create: op('keyLifecycleRules.create'),
		delete: op('keyLifecycleRules.delete'),
		get: op('keyLifecycleRules.get'),
		list: op('keyLifecycleRules.list'),
		update: op('keyLifecycleRules.update'),
	},
	locks: {
		create: op('locks.create'),
		delete: op('locks.delete'),
		list: op('locks.list'),
	},
	metadataCategories: {
		create: op('metadataCategories.create'),
		delete: op('metadataCategories.delete'),
		get: op('metadataCategories.get'),
		list: op('metadataCategories.list'),
		listByPath: {
			list: op('metadataCategories.listByPath.list'),
		},
		update: op('metadataCategories.update'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		get: op('notifications.get'),
		list: op('notifications.list'),
		update: op('notifications.update'),
	},
	outboundConnectionLogs: {
		list: op('outboundConnectionLogs.list'),
	},
	partnerChannelTemplates: {
		create: op('partnerChannelTemplates.create'),
		delete: op('partnerChannelTemplates.delete'),
		get: op('partnerChannelTemplates.get'),
		list: op('partnerChannelTemplates.list'),
		update: op('partnerChannelTemplates.update'),
	},
	partnerChannels: {
		create: op('partnerChannels.create'),
		delete: op('partnerChannels.delete'),
		get: op('partnerChannels.get'),
		list: op('partnerChannels.list'),
		update: op('partnerChannels.update'),
	},
	partnerSiteRequests: {
		approve: {
			create: op('partnerSiteRequests.approve.create'),
		},
		create: op('partnerSiteRequests.create'),
		delete: op('partnerSiteRequests.delete'),
		findByPairingKey: {
			get: op('partnerSiteRequests.findByPairingKey.get'),
		},
		list: op('partnerSiteRequests.list'),
		reject: {
			create: op('partnerSiteRequests.reject.create'),
		},
	},
	partnerSites: {
		delete: op('partnerSites.delete'),
	},
	partners: {
		create: op('partners.create'),
		delete: op('partners.delete'),
		get: op('partners.get'),
		list: op('partners.list'),
		update: op('partners.update'),
	},
	payments: {
		get: op('payments.get'),
		list: op('payments.list'),
	},
	pendingWorkEvents: {
		get: op('pendingWorkEvents.get'),
		list: op('pendingWorkEvents.list'),
	},
	permissions: {
		create: op('permissions.create'),
		delete: op('permissions.delete'),
		list: op('permissions.list'),
	},
	publicHostingRequestLogs: {
		list: op('publicHostingRequestLogs.list'),
	},
	publicKeys: {
		create: op('publicKeys.create'),
		delete: op('publicKeys.delete'),
		get: op('publicKeys.get'),
		list: op('publicKeys.list'),
		update: op('publicKeys.update'),
	},
	remoteBandwidthSnapshots: {
		list: op('remoteBandwidthSnapshots.list'),
	},
	remoteMountBackends: {
		create: op('remoteMountBackends.create'),
		delete: op('remoteMountBackends.delete'),
		get: op('remoteMountBackends.get'),
		list: op('remoteMountBackends.list'),
		resetStatus: op('remoteMountBackends.resetStatus'),
		update: op('remoteMountBackends.update'),
	},
	remoteServerCredentials: {
		create: op('remoteServerCredentials.create'),
		delete: op('remoteServerCredentials.delete'),
		get: op('remoteServerCredentials.get'),
		list: op('remoteServerCredentials.list'),
		update: op('remoteServerCredentials.update'),
	},
	remoteServers: {
		agentNodes: {
			list: op('remoteServers.agentNodes.list'),
		},
		agentPushUpdate: {
			create: op('remoteServers.agentPushUpdate.create'),
		},
		configurationFile: {
			get: op('remoteServers.configurationFile.get'),
		},
		create: op('remoteServers.create'),
		delete: op('remoteServers.delete'),
		get: op('remoteServers.get'),
		list: op('remoteServers.list'),
		update: op('remoteServers.update'),
	},
	requests: {
		create: op('requests.create'),
		delete: op('requests.delete'),
		folders: {
			list: op('requests.folders.list'),
		},
		list: op('requests.list'),
	},
	restores: {
		create: op('restores.create'),
		list: op('restores.list'),
	},
	scheduledExports: {
		create: op('scheduledExports.create'),
		delete: op('scheduledExports.delete'),
		get: op('scheduledExports.get'),
		list: op('scheduledExports.list'),
		update: op('scheduledExports.update'),
	},
	schedules: {
		create: op('schedules.create'),
		delete: op('schedules.delete'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		update: op('schedules.update'),
	},
	scimLogs: {
		get: op('scimLogs.get'),
		list: op('scimLogs.list'),
	},
	secrets: {
		create: op('secrets.create'),
		delete: op('secrets.delete'),
		get: op('secrets.get'),
		list: op('secrets.list'),
		update: op('secrets.update'),
	},
	settingsChanges: {
		list: op('settingsChanges.list'),
	},
	sftpActionLogs: {
		list: op('sftpActionLogs.list'),
	},
	sftpHostKeys: {
		create: op('sftpHostKeys.create'),
		delete: op('sftpHostKeys.delete'),
		get: op('sftpHostKeys.get'),
		list: op('sftpHostKeys.list'),
		update: op('sftpHostKeys.update'),
	},
	shareGroups: {
		create: op('shareGroups.create'),
		delete: op('shareGroups.delete'),
		get: op('shareGroups.get'),
		list: op('shareGroups.list'),
		update: op('shareGroups.update'),
	},
	sharedWorkflows: {
		get: op('sharedWorkflows.get'),
		list: op('sharedWorkflows.list'),
		runWorkflow: {
			create: op('sharedWorkflows.runWorkflow.create'),
		},
		runs: {
			get: op('sharedWorkflows.runs.get'),
		},
	},
	siemHttpDestinationEvents: {
		get: op('siemHttpDestinationEvents.get'),
		list: op('siemHttpDestinationEvents.list'),
	},
	siemHttpDestinations: {
		create: op('siemHttpDestinations.create'),
		delete: op('siemHttpDestinations.delete'),
		get: op('siemHttpDestinations.get'),
		list: op('siemHttpDestinations.list'),
		sendTestEntry: op('siemHttpDestinations.sendTestEntry'),
		update: op('siemHttpDestinations.update'),
	},
	site: {
		extendAutomationMigrationWindow: {
			create: op('site.extendAutomationMigrationWindow.create'),
		},
		get: op('site.get'),
		update: op('site.update'),
		usage: {
			get: op('site.usage.get'),
		},
	},
	siteSubdomainRedirects: {
		delete: op('siteSubdomainRedirects.delete'),
		get: op('siteSubdomainRedirects.get'),
		list: op('siteSubdomainRedirects.list'),
	},
	snapshots: {
		create: op('snapshots.create'),
		delete: op('snapshots.delete'),
		finalize: {
			create: op('snapshots.finalize.create'),
		},
		get: op('snapshots.get'),
		list: op('snapshots.list'),
		update: op('snapshots.update'),
	},
	ssoEvents: {
		get: op('ssoEvents.get'),
		list: op('ssoEvents.list'),
	},
	ssoStrategies: {
		get: op('ssoStrategies.get'),
		list: op('ssoStrategies.list'),
		sync: {
			create: op('ssoStrategies.sync.create'),
		},
	},
	styles: {
		delete: op('styles.delete'),
		get: op('styles.get'),
		update: op('styles.update'),
	},
	syncLogs: {
		list: op('syncLogs.list'),
	},
	syncRuns: {
		get: op('syncRuns.get'),
		list: op('syncRuns.list'),
	},
	syncs: {
		create: op('syncs.create'),
		delete: op('syncs.delete'),
		dryRun: {
			create: op('syncs.dryRun.create'),
		},
		get: op('syncs.get'),
		list: op('syncs.list'),
		manualRun: op('syncs.manualRun'),
		update: op('syncs.update'),
	},
	usageDailySnapshots: {
		list: op('usageDailySnapshots.list'),
	},
	usageSnapshots: {
		list: op('usageSnapshots.list'),
	},
	userAdditionalEmailRecipients: {
		create: op('userAdditionalEmailRecipients.create'),
		delete: op('userAdditionalEmailRecipients.delete'),
		get: op('userAdditionalEmailRecipients.get'),
		list: op('userAdditionalEmailRecipients.list'),
		update: op('userAdditionalEmailRecipients.update'),
	},
	userCipherUses: {
		list: op('userCipherUses.list'),
	},
	userLifecycleRules: {
		create: op('userLifecycleRules.create'),
		delete: op('userLifecycleRules.delete'),
		get: op('userLifecycleRules.get'),
		list: op('userLifecycleRules.list'),
		update: op('userLifecycleRules.update'),
	},
	userRequests: {
		create: op('userRequests.create'),
		delete: op('userRequests.delete'),
		get: op('userRequests.get'),
		list: op('userRequests.list'),
	},
	userSecurityEvents: {
		get: op('userSecurityEvents.get'),
		list: op('userSecurityEvents.list'),
	},
	userSftpClientUses: {
		list: op('userSftpClientUses.list'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		resendWelcomeEmail: op('users.resendWelcomeEmail'),
		resetTwoFactor: op('users.resetTwoFactor'),
		unlock: {
			create: op('users.unlock.create'),
		},
		update: op('users.update'),
	},
	webDavActionLogs: {
		list: op('webDavActionLogs.list'),
	},
	webhookTests: {
		create: op('webhookTests.create'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const filescomEndpointSchemas = {
	'actionLogs.list': filescomSchemaEntry('actionLogs.list'),
	'actionNotificationExportResults.list': filescomSchemaEntry(
		'actionNotificationExportResults.list',
	),
	'actionNotificationExports.create': filescomSchemaEntry(
		'actionNotificationExports.create',
	),
	'actionNotificationExports.get': filescomSchemaEntry(
		'actionNotificationExports.get',
	),
	'aiAssistantPersonalities.create': filescomSchemaEntry(
		'aiAssistantPersonalities.create',
	),
	'aiAssistantPersonalities.delete': filescomSchemaEntry(
		'aiAssistantPersonalities.delete',
	),
	'aiAssistantPersonalities.get': filescomSchemaEntry(
		'aiAssistantPersonalities.get',
	),
	'aiAssistantPersonalities.list': filescomSchemaEntry(
		'aiAssistantPersonalities.list',
	),
	'aiAssistantPersonalities.update': filescomSchemaEntry(
		'aiAssistantPersonalities.update',
	),
	'aiTasks.create': filescomSchemaEntry('aiTasks.create'),
	'aiTasks.delete': filescomSchemaEntry('aiTasks.delete'),
	'aiTasks.get': filescomSchemaEntry('aiTasks.get'),
	'aiTasks.list': filescomSchemaEntry('aiTasks.list'),
	'aiTasks.manualRun': filescomSchemaEntry('aiTasks.manualRun'),
	'aiTasks.update': filescomSchemaEntry('aiTasks.update'),
	'apiKeys.create': filescomSchemaEntry('apiKeys.create'),
	'apiKeys.delete': filescomSchemaEntry('apiKeys.delete'),
	'apiKeys.deleteCurrent': filescomSchemaEntry('apiKeys.deleteCurrent'),
	'apiKeys.get': filescomSchemaEntry('apiKeys.get'),
	'apiKeys.getCurrent': filescomSchemaEntry('apiKeys.getCurrent'),
	'apiKeys.list': filescomSchemaEntry('apiKeys.list'),
	'apiKeys.update': filescomSchemaEntry('apiKeys.update'),
	'apiKeys.updateCurrent': filescomSchemaEntry('apiKeys.updateCurrent'),
	'apiRequestLogs.list': filescomSchemaEntry('apiRequestLogs.list'),
	'applicationConnections.create': filescomSchemaEntry(
		'applicationConnections.create',
	),
	'applicationConnections.delete': filescomSchemaEntry(
		'applicationConnections.delete',
	),
	'applicationConnections.get': filescomSchemaEntry(
		'applicationConnections.get',
	),
	'applicationConnections.list': filescomSchemaEntry(
		'applicationConnections.list',
	),
	'applicationConnections.update': filescomSchemaEntry(
		'applicationConnections.update',
	),
	'apps.list': filescomSchemaEntry('apps.list'),
	'as2IncomingMessages.get': filescomSchemaEntry('as2IncomingMessages.get'),
	'as2IncomingMessages.list': filescomSchemaEntry('as2IncomingMessages.list'),
	'as2IncomingMessages.replay.create': filescomSchemaEntry(
		'as2IncomingMessages.replay.create',
	),
	'as2OutgoingMessages.list': filescomSchemaEntry('as2OutgoingMessages.list'),
	'as2Partners.create': filescomSchemaEntry('as2Partners.create'),
	'as2Partners.delete': filescomSchemaEntry('as2Partners.delete'),
	'as2Partners.get': filescomSchemaEntry('as2Partners.get'),
	'as2Partners.list': filescomSchemaEntry('as2Partners.list'),
	'as2Partners.update': filescomSchemaEntry('as2Partners.update'),
	'as2Stations.create': filescomSchemaEntry('as2Stations.create'),
	'as2Stations.delete': filescomSchemaEntry('as2Stations.delete'),
	'as2Stations.get': filescomSchemaEntry('as2Stations.get'),
	'as2Stations.list': filescomSchemaEntry('as2Stations.list'),
	'as2Stations.update': filescomSchemaEntry('as2Stations.update'),
	'automationLogs.list': filescomSchemaEntry('automationLogs.list'),
	'automationRuns.cancel.create': filescomSchemaEntry(
		'automationRuns.cancel.create',
	),
	'automationRuns.get': filescomSchemaEntry('automationRuns.get'),
	'automationRuns.list': filescomSchemaEntry('automationRuns.list'),
	'automationRuns.node.get': filescomSchemaEntry('automationRuns.node.get'),
	'automationRuns.rerun.create': filescomSchemaEntry(
		'automationRuns.rerun.create',
	),
	'automationVersions.get': filescomSchemaEntry('automationVersions.get'),
	'automationVersions.list': filescomSchemaEntry('automationVersions.list'),
	'automationVersions.restore.create': filescomSchemaEntry(
		'automationVersions.restore.create',
	),
	'automations.applicationActions.list': filescomSchemaEntry(
		'automations.applicationActions.list',
	),
	'automations.applications.list': filescomSchemaEntry(
		'automations.applications.list',
	),
	'automations.authoringSchema.get': filescomSchemaEntry(
		'automations.authoringSchema.get',
	),
	'automations.create': filescomSchemaEntry('automations.create'),
	'automations.delete': filescomSchemaEntry('automations.delete'),
	'automations.get': filescomSchemaEntry('automations.get'),
	'automations.list': filescomSchemaEntry('automations.list'),
	'automations.manualRun': filescomSchemaEntry('automations.manualRun'),
	'automations.update': filescomSchemaEntry('automations.update'),
	'automations.upgrade.create': filescomSchemaEntry(
		'automations.upgrade.create',
	),
	'bandwidthSnapshots.list': filescomSchemaEntry('bandwidthSnapshots.list'),
	'behaviors.create': filescomSchemaEntry('behaviors.create'),
	'behaviors.delete': filescomSchemaEntry('behaviors.delete'),
	'behaviors.folders.list': filescomSchemaEntry('behaviors.folders.list'),
	'behaviors.get': filescomSchemaEntry('behaviors.get'),
	'behaviors.list': filescomSchemaEntry('behaviors.list'),
	'behaviors.update': filescomSchemaEntry('behaviors.update'),
	'behaviors.webhookTest.create': filescomSchemaEntry(
		'behaviors.webhookTest.create',
	),
	'bundleActions.list': filescomSchemaEntry('bundleActions.list'),
	'bundleDownloads.list': filescomSchemaEntry('bundleDownloads.list'),
	'bundleNotifications.create': filescomSchemaEntry(
		'bundleNotifications.create',
	),
	'bundleNotifications.delete': filescomSchemaEntry(
		'bundleNotifications.delete',
	),
	'bundleNotifications.get': filescomSchemaEntry('bundleNotifications.get'),
	'bundleNotifications.list': filescomSchemaEntry('bundleNotifications.list'),
	'bundleNotifications.update': filescomSchemaEntry(
		'bundleNotifications.update',
	),
	'bundleRecipients.create': filescomSchemaEntry('bundleRecipients.create'),
	'bundleRecipients.list': filescomSchemaEntry('bundleRecipients.list'),
	'bundleRegistrations.list': filescomSchemaEntry('bundleRegistrations.list'),
	'bundles.create': filescomSchemaEntry('bundles.create'),
	'bundles.delete': filescomSchemaEntry('bundles.delete'),
	'bundles.get': filescomSchemaEntry('bundles.get'),
	'bundles.list': filescomSchemaEntry('bundles.list'),
	'bundles.paths.update': filescomSchemaEntry('bundles.paths.update'),
	'bundles.share.create': filescomSchemaEntry('bundles.share.create'),
	'bundles.update': filescomSchemaEntry('bundles.update'),
	'certificates.activate.create': filescomSchemaEntry(
		'certificates.activate.create',
	),
	'certificates.create': filescomSchemaEntry('certificates.create'),
	'certificates.deactivate.create': filescomSchemaEntry(
		'certificates.deactivate.create',
	),
	'certificates.delete': filescomSchemaEntry('certificates.delete'),
	'certificates.get': filescomSchemaEntry('certificates.get'),
	'certificates.list': filescomSchemaEntry('certificates.list'),
	'certificates.replaceWithFilesCertificate.create': filescomSchemaEntry(
		'certificates.replaceWithFilesCertificate.create',
	),
	'certificates.update': filescomSchemaEntry('certificates.update'),
	'chatSessions.get': filescomSchemaEntry('chatSessions.get'),
	'chatSessions.list': filescomSchemaEntry('chatSessions.list'),
	'childSiteManagementPolicies.create': filescomSchemaEntry(
		'childSiteManagementPolicies.create',
	),
	'childSiteManagementPolicies.delete': filescomSchemaEntry(
		'childSiteManagementPolicies.delete',
	),
	'childSiteManagementPolicies.get': filescomSchemaEntry(
		'childSiteManagementPolicies.get',
	),
	'childSiteManagementPolicies.list': filescomSchemaEntry(
		'childSiteManagementPolicies.list',
	),
	'childSiteManagementPolicies.update': filescomSchemaEntry(
		'childSiteManagementPolicies.update',
	),
	'clickwraps.create': filescomSchemaEntry('clickwraps.create'),
	'clickwraps.delete': filescomSchemaEntry('clickwraps.delete'),
	'clickwraps.get': filescomSchemaEntry('clickwraps.get'),
	'clickwraps.list': filescomSchemaEntry('clickwraps.list'),
	'clickwraps.update': filescomSchemaEntry('clickwraps.update'),
	'customDomains.allocateIps.create': filescomSchemaEntry(
		'customDomains.allocateIps.create',
	),
	'customDomains.create': filescomSchemaEntry('customDomains.create'),
	'customDomains.delete': filescomSchemaEntry('customDomains.delete'),
	'customDomains.get': filescomSchemaEntry('customDomains.get'),
	'customDomains.list': filescomSchemaEntry('customDomains.list'),
	'customDomains.update': filescomSchemaEntry('customDomains.update'),
	'databaseDestinations.create': filescomSchemaEntry(
		'databaseDestinations.create',
	),
	'databaseDestinations.delete': filescomSchemaEntry(
		'databaseDestinations.delete',
	),
	'databaseDestinations.get': filescomSchemaEntry('databaseDestinations.get'),
	'databaseDestinations.list': filescomSchemaEntry('databaseDestinations.list'),
	'databaseDestinations.update': filescomSchemaEntry(
		'databaseDestinations.update',
	),
	'desktopConfigurationProfiles.create': filescomSchemaEntry(
		'desktopConfigurationProfiles.create',
	),
	'desktopConfigurationProfiles.delete': filescomSchemaEntry(
		'desktopConfigurationProfiles.delete',
	),
	'desktopConfigurationProfiles.get': filescomSchemaEntry(
		'desktopConfigurationProfiles.get',
	),
	'desktopConfigurationProfiles.list': filescomSchemaEntry(
		'desktopConfigurationProfiles.list',
	),
	'desktopConfigurationProfiles.update': filescomSchemaEntry(
		'desktopConfigurationProfiles.update',
	),
	'dnsRecords.get': filescomSchemaEntry('dnsRecords.get'),
	'emailIncomingMessages.list': filescomSchemaEntry(
		'emailIncomingMessages.list',
	),
	'emailLogs.list': filescomSchemaEntry('emailLogs.list'),
	'eventChannels.create': filescomSchemaEntry('eventChannels.create'),
	'eventChannels.delete': filescomSchemaEntry('eventChannels.delete'),
	'eventChannels.get': filescomSchemaEntry('eventChannels.get'),
	'eventChannels.list': filescomSchemaEntry('eventChannels.list'),
	'eventChannels.update': filescomSchemaEntry('eventChannels.update'),
	'eventDeliveryAttempts.get': filescomSchemaEntry('eventDeliveryAttempts.get'),
	'eventDeliveryAttempts.list': filescomSchemaEntry(
		'eventDeliveryAttempts.list',
	),
	'eventRecords.get': filescomSchemaEntry('eventRecords.get'),
	'eventRecords.list': filescomSchemaEntry('eventRecords.list'),
	'eventSubscriptions.create': filescomSchemaEntry('eventSubscriptions.create'),
	'eventSubscriptions.delete': filescomSchemaEntry('eventSubscriptions.delete'),
	'eventSubscriptions.get': filescomSchemaEntry('eventSubscriptions.get'),
	'eventSubscriptions.list': filescomSchemaEntry('eventSubscriptions.list'),
	'eventSubscriptions.update': filescomSchemaEntry('eventSubscriptions.update'),
	'eventTargets.create': filescomSchemaEntry('eventTargets.create'),
	'eventTargets.delete': filescomSchemaEntry('eventTargets.delete'),
	'eventTargets.get': filescomSchemaEntry('eventTargets.get'),
	'eventTargets.list': filescomSchemaEntry('eventTargets.list'),
	'eventTargets.update': filescomSchemaEntry('eventTargets.update'),
	'exavaultApiRequestLogs.list': filescomSchemaEntry(
		'exavaultApiRequestLogs.list',
	),
	'expectationEvaluations.get': filescomSchemaEntry(
		'expectationEvaluations.get',
	),
	'expectationEvaluations.list': filescomSchemaEntry(
		'expectationEvaluations.list',
	),
	'expectationIncidents.acknowledge.create': filescomSchemaEntry(
		'expectationIncidents.acknowledge.create',
	),
	'expectationIncidents.get': filescomSchemaEntry('expectationIncidents.get'),
	'expectationIncidents.list': filescomSchemaEntry('expectationIncidents.list'),
	'expectationIncidents.resolve.create': filescomSchemaEntry(
		'expectationIncidents.resolve.create',
	),
	'expectationIncidents.snooze.create': filescomSchemaEntry(
		'expectationIncidents.snooze.create',
	),
	'expectations.create': filescomSchemaEntry('expectations.create'),
	'expectations.delete': filescomSchemaEntry('expectations.delete'),
	'expectations.get': filescomSchemaEntry('expectations.get'),
	'expectations.list': filescomSchemaEntry('expectations.list'),
	'expectations.triggerEvaluation': filescomSchemaEntry(
		'expectations.triggerEvaluation',
	),
	'expectations.update': filescomSchemaEntry('expectations.update'),
	'externalEvents.create': filescomSchemaEntry('externalEvents.create'),
	'externalEvents.get': filescomSchemaEntry('externalEvents.get'),
	'externalEvents.list': filescomSchemaEntry('externalEvents.list'),
	'fileActions.beginUpload': filescomSchemaEntry('fileActions.beginUpload'),
	'fileActions.copy.create': filescomSchemaEntry('fileActions.copy.create'),
	'fileActions.delete.create': filescomSchemaEntry('fileActions.delete.create'),
	'fileActions.gpgDecrypt.create': filescomSchemaEntry(
		'fileActions.gpgDecrypt.create',
	),
	'fileActions.gpgEncrypt.create': filescomSchemaEntry(
		'fileActions.gpgEncrypt.create',
	),
	'fileActions.metadata.get': filescomSchemaEntry('fileActions.metadata.get'),
	'fileActions.move.create': filescomSchemaEntry('fileActions.move.create'),
	'fileActions.transform.create': filescomSchemaEntry(
		'fileActions.transform.create',
	),
	'fileActions.unzip.create': filescomSchemaEntry('fileActions.unzip.create'),
	'fileActions.zip.create': filescomSchemaEntry('fileActions.zip.create'),
	'fileActions.zipList': filescomSchemaEntry('fileActions.zipList'),
	'fileCommentReactions.create': filescomSchemaEntry(
		'fileCommentReactions.create',
	),
	'fileCommentReactions.delete': filescomSchemaEntry(
		'fileCommentReactions.delete',
	),
	'fileComments.create': filescomSchemaEntry('fileComments.create'),
	'fileComments.delete': filescomSchemaEntry('fileComments.delete'),
	'fileComments.files.list': filescomSchemaEntry('fileComments.files.list'),
	'fileComments.update': filescomSchemaEntry('fileComments.update'),
	'fileMigrationLogs.list': filescomSchemaEntry('fileMigrationLogs.list'),
	'fileMigrations.get': filescomSchemaEntry('fileMigrations.get'),
	'files.delete': filescomSchemaEntry('files.delete'),
	'files.getDownload': filescomSchemaEntry('files.getDownload'),
	'files.updateMetadata': filescomSchemaEntry('files.updateMetadata'),
	'files.upload': filescomSchemaEntry('files.upload'),
	'folders.create': filescomSchemaEntry('folders.create'),
	'folders.list': filescomSchemaEntry('folders.list'),
	'formFieldSets.create': filescomSchemaEntry('formFieldSets.create'),
	'formFieldSets.delete': filescomSchemaEntry('formFieldSets.delete'),
	'formFieldSets.get': filescomSchemaEntry('formFieldSets.get'),
	'formFieldSets.list': filescomSchemaEntry('formFieldSets.list'),
	'formFieldSets.update': filescomSchemaEntry('formFieldSets.update'),
	'ftpActionLogs.list': filescomSchemaEntry('ftpActionLogs.list'),
	'gpgKeys.create': filescomSchemaEntry('gpgKeys.create'),
	'gpgKeys.delete': filescomSchemaEntry('gpgKeys.delete'),
	'gpgKeys.get': filescomSchemaEntry('gpgKeys.get'),
	'gpgKeys.list': filescomSchemaEntry('gpgKeys.list'),
	'gpgKeys.update': filescomSchemaEntry('gpgKeys.update'),
	'groupUsers.create': filescomSchemaEntry('groupUsers.create'),
	'groupUsers.delete': filescomSchemaEntry('groupUsers.delete'),
	'groupUsers.list': filescomSchemaEntry('groupUsers.list'),
	'groupUsers.update': filescomSchemaEntry('groupUsers.update'),
	'groups.create': filescomSchemaEntry('groups.create'),
	'groups.delete': filescomSchemaEntry('groups.delete'),
	'groups.get': filescomSchemaEntry('groups.get'),
	'groups.list': filescomSchemaEntry('groups.list'),
	'groups.update': filescomSchemaEntry('groups.update'),
	'history.files.list': filescomSchemaEntry('history.files.list'),
	'history.folders.list': filescomSchemaEntry('history.folders.list'),
	'history.list': filescomSchemaEntry('history.list'),
	'history.login.list': filescomSchemaEntry('history.login.list'),
	'history.users.list': filescomSchemaEntry('history.users.list'),
	'historyExportResults.list': filescomSchemaEntry('historyExportResults.list'),
	'historyExports.create': filescomSchemaEntry('historyExports.create'),
	'historyExports.get': filescomSchemaEntry('historyExports.get'),
	'holidayCalendars.create': filescomSchemaEntry('holidayCalendars.create'),
	'holidayCalendars.delete': filescomSchemaEntry('holidayCalendars.delete'),
	'holidayCalendars.get': filescomSchemaEntry('holidayCalendars.get'),
	'holidayCalendars.list': filescomSchemaEntry('holidayCalendars.list'),
	'holidayCalendars.update': filescomSchemaEntry('holidayCalendars.update'),
	'holidayRegions.supported.list': filescomSchemaEntry(
		'holidayRegions.supported.list',
	),
	'inboundS3Logs.list': filescomSchemaEntry('inboundS3Logs.list'),
	'inboxRecipients.create': filescomSchemaEntry('inboxRecipients.create'),
	'inboxRecipients.list': filescomSchemaEntry('inboxRecipients.list'),
	'inboxRegistrations.list': filescomSchemaEntry('inboxRegistrations.list'),
	'inboxUploads.list': filescomSchemaEntry('inboxUploads.list'),
	'integrationCentricProfiles.create': filescomSchemaEntry(
		'integrationCentricProfiles.create',
	),
	'integrationCentricProfiles.delete': filescomSchemaEntry(
		'integrationCentricProfiles.delete',
	),
	'integrationCentricProfiles.get': filescomSchemaEntry(
		'integrationCentricProfiles.get',
	),
	'integrationCentricProfiles.list': filescomSchemaEntry(
		'integrationCentricProfiles.list',
	),
	'integrationCentricProfiles.update': filescomSchemaEntry(
		'integrationCentricProfiles.update',
	),
	'invoices.get': filescomSchemaEntry('invoices.get'),
	'invoices.list': filescomSchemaEntry('invoices.list'),
	'ipAddresses.exavaultReserved.list': filescomSchemaEntry(
		'ipAddresses.exavaultReserved.list',
	),
	'ipAddresses.list': filescomSchemaEntry('ipAddresses.list'),
	'ipAddresses.reserved.list': filescomSchemaEntry('ipAddresses.reserved.list'),
	'ipAddresses.smartfileReserved.list': filescomSchemaEntry(
		'ipAddresses.smartfileReserved.list',
	),
	'keyLifecycleRules.create': filescomSchemaEntry('keyLifecycleRules.create'),
	'keyLifecycleRules.delete': filescomSchemaEntry('keyLifecycleRules.delete'),
	'keyLifecycleRules.get': filescomSchemaEntry('keyLifecycleRules.get'),
	'keyLifecycleRules.list': filescomSchemaEntry('keyLifecycleRules.list'),
	'keyLifecycleRules.update': filescomSchemaEntry('keyLifecycleRules.update'),
	'locks.create': filescomSchemaEntry('locks.create'),
	'locks.delete': filescomSchemaEntry('locks.delete'),
	'locks.list': filescomSchemaEntry('locks.list'),
	'metadataCategories.create': filescomSchemaEntry('metadataCategories.create'),
	'metadataCategories.delete': filescomSchemaEntry('metadataCategories.delete'),
	'metadataCategories.get': filescomSchemaEntry('metadataCategories.get'),
	'metadataCategories.list': filescomSchemaEntry('metadataCategories.list'),
	'metadataCategories.listByPath.list': filescomSchemaEntry(
		'metadataCategories.listByPath.list',
	),
	'metadataCategories.update': filescomSchemaEntry('metadataCategories.update'),
	'notifications.create': filescomSchemaEntry('notifications.create'),
	'notifications.delete': filescomSchemaEntry('notifications.delete'),
	'notifications.get': filescomSchemaEntry('notifications.get'),
	'notifications.list': filescomSchemaEntry('notifications.list'),
	'notifications.update': filescomSchemaEntry('notifications.update'),
	'outboundConnectionLogs.list': filescomSchemaEntry(
		'outboundConnectionLogs.list',
	),
	'partnerChannelTemplates.create': filescomSchemaEntry(
		'partnerChannelTemplates.create',
	),
	'partnerChannelTemplates.delete': filescomSchemaEntry(
		'partnerChannelTemplates.delete',
	),
	'partnerChannelTemplates.get': filescomSchemaEntry(
		'partnerChannelTemplates.get',
	),
	'partnerChannelTemplates.list': filescomSchemaEntry(
		'partnerChannelTemplates.list',
	),
	'partnerChannelTemplates.update': filescomSchemaEntry(
		'partnerChannelTemplates.update',
	),
	'partnerChannels.create': filescomSchemaEntry('partnerChannels.create'),
	'partnerChannels.delete': filescomSchemaEntry('partnerChannels.delete'),
	'partnerChannels.get': filescomSchemaEntry('partnerChannels.get'),
	'partnerChannels.list': filescomSchemaEntry('partnerChannels.list'),
	'partnerChannels.update': filescomSchemaEntry('partnerChannels.update'),
	'partnerSiteRequests.approve.create': filescomSchemaEntry(
		'partnerSiteRequests.approve.create',
	),
	'partnerSiteRequests.create': filescomSchemaEntry(
		'partnerSiteRequests.create',
	),
	'partnerSiteRequests.delete': filescomSchemaEntry(
		'partnerSiteRequests.delete',
	),
	'partnerSiteRequests.findByPairingKey.get': filescomSchemaEntry(
		'partnerSiteRequests.findByPairingKey.get',
	),
	'partnerSiteRequests.list': filescomSchemaEntry('partnerSiteRequests.list'),
	'partnerSiteRequests.reject.create': filescomSchemaEntry(
		'partnerSiteRequests.reject.create',
	),
	'partnerSites.delete': filescomSchemaEntry('partnerSites.delete'),
	'partners.create': filescomSchemaEntry('partners.create'),
	'partners.delete': filescomSchemaEntry('partners.delete'),
	'partners.get': filescomSchemaEntry('partners.get'),
	'partners.list': filescomSchemaEntry('partners.list'),
	'partners.update': filescomSchemaEntry('partners.update'),
	'payments.get': filescomSchemaEntry('payments.get'),
	'payments.list': filescomSchemaEntry('payments.list'),
	'pendingWorkEvents.get': filescomSchemaEntry('pendingWorkEvents.get'),
	'pendingWorkEvents.list': filescomSchemaEntry('pendingWorkEvents.list'),
	'permissions.create': filescomSchemaEntry('permissions.create'),
	'permissions.delete': filescomSchemaEntry('permissions.delete'),
	'permissions.list': filescomSchemaEntry('permissions.list'),
	'publicHostingRequestLogs.list': filescomSchemaEntry(
		'publicHostingRequestLogs.list',
	),
	'publicKeys.create': filescomSchemaEntry('publicKeys.create'),
	'publicKeys.delete': filescomSchemaEntry('publicKeys.delete'),
	'publicKeys.get': filescomSchemaEntry('publicKeys.get'),
	'publicKeys.list': filescomSchemaEntry('publicKeys.list'),
	'publicKeys.update': filescomSchemaEntry('publicKeys.update'),
	'remoteBandwidthSnapshots.list': filescomSchemaEntry(
		'remoteBandwidthSnapshots.list',
	),
	'remoteMountBackends.create': filescomSchemaEntry(
		'remoteMountBackends.create',
	),
	'remoteMountBackends.delete': filescomSchemaEntry(
		'remoteMountBackends.delete',
	),
	'remoteMountBackends.get': filescomSchemaEntry('remoteMountBackends.get'),
	'remoteMountBackends.list': filescomSchemaEntry('remoteMountBackends.list'),
	'remoteMountBackends.resetStatus': filescomSchemaEntry(
		'remoteMountBackends.resetStatus',
	),
	'remoteMountBackends.update': filescomSchemaEntry(
		'remoteMountBackends.update',
	),
	'remoteServerCredentials.create': filescomSchemaEntry(
		'remoteServerCredentials.create',
	),
	'remoteServerCredentials.delete': filescomSchemaEntry(
		'remoteServerCredentials.delete',
	),
	'remoteServerCredentials.get': filescomSchemaEntry(
		'remoteServerCredentials.get',
	),
	'remoteServerCredentials.list': filescomSchemaEntry(
		'remoteServerCredentials.list',
	),
	'remoteServerCredentials.update': filescomSchemaEntry(
		'remoteServerCredentials.update',
	),
	'remoteServers.agentNodes.list': filescomSchemaEntry(
		'remoteServers.agentNodes.list',
	),
	'remoteServers.agentPushUpdate.create': filescomSchemaEntry(
		'remoteServers.agentPushUpdate.create',
	),
	'remoteServers.configurationFile.get': filescomSchemaEntry(
		'remoteServers.configurationFile.get',
	),
	'remoteServers.create': filescomSchemaEntry('remoteServers.create'),
	'remoteServers.delete': filescomSchemaEntry('remoteServers.delete'),
	'remoteServers.get': filescomSchemaEntry('remoteServers.get'),
	'remoteServers.list': filescomSchemaEntry('remoteServers.list'),
	'remoteServers.update': filescomSchemaEntry('remoteServers.update'),
	'requests.create': filescomSchemaEntry('requests.create'),
	'requests.delete': filescomSchemaEntry('requests.delete'),
	'requests.folders.list': filescomSchemaEntry('requests.folders.list'),
	'requests.list': filescomSchemaEntry('requests.list'),
	'restores.create': filescomSchemaEntry('restores.create'),
	'restores.list': filescomSchemaEntry('restores.list'),
	'scheduledExports.create': filescomSchemaEntry('scheduledExports.create'),
	'scheduledExports.delete': filescomSchemaEntry('scheduledExports.delete'),
	'scheduledExports.get': filescomSchemaEntry('scheduledExports.get'),
	'scheduledExports.list': filescomSchemaEntry('scheduledExports.list'),
	'scheduledExports.update': filescomSchemaEntry('scheduledExports.update'),
	'schedules.create': filescomSchemaEntry('schedules.create'),
	'schedules.delete': filescomSchemaEntry('schedules.delete'),
	'schedules.get': filescomSchemaEntry('schedules.get'),
	'schedules.list': filescomSchemaEntry('schedules.list'),
	'schedules.update': filescomSchemaEntry('schedules.update'),
	'scimLogs.get': filescomSchemaEntry('scimLogs.get'),
	'scimLogs.list': filescomSchemaEntry('scimLogs.list'),
	'secrets.create': filescomSchemaEntry('secrets.create'),
	'secrets.delete': filescomSchemaEntry('secrets.delete'),
	'secrets.get': filescomSchemaEntry('secrets.get'),
	'secrets.list': filescomSchemaEntry('secrets.list'),
	'secrets.update': filescomSchemaEntry('secrets.update'),
	'settingsChanges.list': filescomSchemaEntry('settingsChanges.list'),
	'sftpActionLogs.list': filescomSchemaEntry('sftpActionLogs.list'),
	'sftpHostKeys.create': filescomSchemaEntry('sftpHostKeys.create'),
	'sftpHostKeys.delete': filescomSchemaEntry('sftpHostKeys.delete'),
	'sftpHostKeys.get': filescomSchemaEntry('sftpHostKeys.get'),
	'sftpHostKeys.list': filescomSchemaEntry('sftpHostKeys.list'),
	'sftpHostKeys.update': filescomSchemaEntry('sftpHostKeys.update'),
	'shareGroups.create': filescomSchemaEntry('shareGroups.create'),
	'shareGroups.delete': filescomSchemaEntry('shareGroups.delete'),
	'shareGroups.get': filescomSchemaEntry('shareGroups.get'),
	'shareGroups.list': filescomSchemaEntry('shareGroups.list'),
	'shareGroups.update': filescomSchemaEntry('shareGroups.update'),
	'sharedWorkflows.get': filescomSchemaEntry('sharedWorkflows.get'),
	'sharedWorkflows.list': filescomSchemaEntry('sharedWorkflows.list'),
	'sharedWorkflows.runWorkflow.create': filescomSchemaEntry(
		'sharedWorkflows.runWorkflow.create',
	),
	'sharedWorkflows.runs.get': filescomSchemaEntry('sharedWorkflows.runs.get'),
	'siemHttpDestinationEvents.get': filescomSchemaEntry(
		'siemHttpDestinationEvents.get',
	),
	'siemHttpDestinationEvents.list': filescomSchemaEntry(
		'siemHttpDestinationEvents.list',
	),
	'siemHttpDestinations.create': filescomSchemaEntry(
		'siemHttpDestinations.create',
	),
	'siemHttpDestinations.delete': filescomSchemaEntry(
		'siemHttpDestinations.delete',
	),
	'siemHttpDestinations.get': filescomSchemaEntry('siemHttpDestinations.get'),
	'siemHttpDestinations.list': filescomSchemaEntry('siemHttpDestinations.list'),
	'siemHttpDestinations.sendTestEntry': filescomSchemaEntry(
		'siemHttpDestinations.sendTestEntry',
	),
	'siemHttpDestinations.update': filescomSchemaEntry(
		'siemHttpDestinations.update',
	),
	'site.extendAutomationMigrationWindow.create': filescomSchemaEntry(
		'site.extendAutomationMigrationWindow.create',
	),
	'site.get': filescomSchemaEntry('site.get'),
	'site.update': filescomSchemaEntry('site.update'),
	'site.usage.get': filescomSchemaEntry('site.usage.get'),
	'siteSubdomainRedirects.delete': filescomSchemaEntry(
		'siteSubdomainRedirects.delete',
	),
	'siteSubdomainRedirects.get': filescomSchemaEntry(
		'siteSubdomainRedirects.get',
	),
	'siteSubdomainRedirects.list': filescomSchemaEntry(
		'siteSubdomainRedirects.list',
	),
	'snapshots.create': filescomSchemaEntry('snapshots.create'),
	'snapshots.delete': filescomSchemaEntry('snapshots.delete'),
	'snapshots.finalize.create': filescomSchemaEntry('snapshots.finalize.create'),
	'snapshots.get': filescomSchemaEntry('snapshots.get'),
	'snapshots.list': filescomSchemaEntry('snapshots.list'),
	'snapshots.update': filescomSchemaEntry('snapshots.update'),
	'ssoEvents.get': filescomSchemaEntry('ssoEvents.get'),
	'ssoEvents.list': filescomSchemaEntry('ssoEvents.list'),
	'ssoStrategies.get': filescomSchemaEntry('ssoStrategies.get'),
	'ssoStrategies.list': filescomSchemaEntry('ssoStrategies.list'),
	'ssoStrategies.sync.create': filescomSchemaEntry('ssoStrategies.sync.create'),
	'styles.delete': filescomSchemaEntry('styles.delete'),
	'styles.get': filescomSchemaEntry('styles.get'),
	'styles.update': filescomSchemaEntry('styles.update'),
	'syncLogs.list': filescomSchemaEntry('syncLogs.list'),
	'syncRuns.get': filescomSchemaEntry('syncRuns.get'),
	'syncRuns.list': filescomSchemaEntry('syncRuns.list'),
	'syncs.create': filescomSchemaEntry('syncs.create'),
	'syncs.delete': filescomSchemaEntry('syncs.delete'),
	'syncs.dryRun.create': filescomSchemaEntry('syncs.dryRun.create'),
	'syncs.get': filescomSchemaEntry('syncs.get'),
	'syncs.list': filescomSchemaEntry('syncs.list'),
	'syncs.manualRun': filescomSchemaEntry('syncs.manualRun'),
	'syncs.update': filescomSchemaEntry('syncs.update'),
	'usageDailySnapshots.list': filescomSchemaEntry('usageDailySnapshots.list'),
	'usageSnapshots.list': filescomSchemaEntry('usageSnapshots.list'),
	'userAdditionalEmailRecipients.create': filescomSchemaEntry(
		'userAdditionalEmailRecipients.create',
	),
	'userAdditionalEmailRecipients.delete': filescomSchemaEntry(
		'userAdditionalEmailRecipients.delete',
	),
	'userAdditionalEmailRecipients.get': filescomSchemaEntry(
		'userAdditionalEmailRecipients.get',
	),
	'userAdditionalEmailRecipients.list': filescomSchemaEntry(
		'userAdditionalEmailRecipients.list',
	),
	'userAdditionalEmailRecipients.update': filescomSchemaEntry(
		'userAdditionalEmailRecipients.update',
	),
	'userCipherUses.list': filescomSchemaEntry('userCipherUses.list'),
	'userLifecycleRules.create': filescomSchemaEntry('userLifecycleRules.create'),
	'userLifecycleRules.delete': filescomSchemaEntry('userLifecycleRules.delete'),
	'userLifecycleRules.get': filescomSchemaEntry('userLifecycleRules.get'),
	'userLifecycleRules.list': filescomSchemaEntry('userLifecycleRules.list'),
	'userLifecycleRules.update': filescomSchemaEntry('userLifecycleRules.update'),
	'userRequests.create': filescomSchemaEntry('userRequests.create'),
	'userRequests.delete': filescomSchemaEntry('userRequests.delete'),
	'userRequests.get': filescomSchemaEntry('userRequests.get'),
	'userRequests.list': filescomSchemaEntry('userRequests.list'),
	'userSecurityEvents.get': filescomSchemaEntry('userSecurityEvents.get'),
	'userSecurityEvents.list': filescomSchemaEntry('userSecurityEvents.list'),
	'userSftpClientUses.list': filescomSchemaEntry('userSftpClientUses.list'),
	'users.create': filescomSchemaEntry('users.create'),
	'users.delete': filescomSchemaEntry('users.delete'),
	'users.get': filescomSchemaEntry('users.get'),
	'users.list': filescomSchemaEntry('users.list'),
	'users.resendWelcomeEmail': filescomSchemaEntry('users.resendWelcomeEmail'),
	'users.resetTwoFactor': filescomSchemaEntry('users.resetTwoFactor'),
	'users.unlock.create': filescomSchemaEntry('users.unlock.create'),
	'users.update': filescomSchemaEntry('users.update'),
	'webDavActionLogs.list': filescomSchemaEntry('webDavActionLogs.list'),
	'webhookTests.create': filescomSchemaEntry('webhookTests.create'),
	'workspaces.create': filescomSchemaEntry('workspaces.create'),
	'workspaces.delete': filescomSchemaEntry('workspaces.delete'),
	'workspaces.get': filescomSchemaEntry('workspaces.get'),
	'workspaces.list': filescomSchemaEntry('workspaces.list'),
	'workspaces.update': filescomSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof filescomEndpointsNested>;

export const filescomEndpointMeta = {
	'actionLogs.list': {
		riskLevel: 'read',
		description: 'List Action Logs (GET /api/rest/v1/action_logs).',
	},
	'actionNotificationExportResults.list': {
		riskLevel: 'read',
		description: 'List Action Notification Export Results.',
	},
	'actionNotificationExports.create': {
		riskLevel: 'write',
		description: 'Create Action Notification Export.',
	},
	'actionNotificationExports.get': {
		riskLevel: 'read',
		description: 'Show Action Notification Export.',
	},
	'aiAssistantPersonalities.create': {
		riskLevel: 'write',
		description: 'Create Ai Assistant Personality.',
	},
	'aiAssistantPersonalities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Ai Assistant Personality.',
	},
	'aiAssistantPersonalities.get': {
		riskLevel: 'read',
		description: 'Show Ai Assistant Personality.',
	},
	'aiAssistantPersonalities.list': {
		riskLevel: 'read',
		description: 'List Ai Assistant Personalities.',
	},
	'aiAssistantPersonalities.update': {
		riskLevel: 'write',
		description: 'Update Ai Assistant Personality.',
	},
	'aiTasks.create': {
		riskLevel: 'write',
		description: 'Create Ai Task (POST /api/rest/v1/ai_tasks).',
	},
	'aiTasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Ai Task (DELETE /api/rest/v1/ai_tasks/{id}).',
	},
	'aiTasks.get': {
		riskLevel: 'read',
		description: 'Show Ai Task (GET /api/rest/v1/ai_tasks/{id}).',
	},
	'aiTasks.list': {
		riskLevel: 'read',
		description: 'List Ai Tasks (GET /api/rest/v1/ai_tasks).',
	},
	'aiTasks.manualRun': {
		riskLevel: 'destructive',
		description: 'Manually Run AI Task.',
	},
	'aiTasks.update': {
		riskLevel: 'write',
		description: 'Update Ai Task (PATCH /api/rest/v1/ai_tasks/{id}).',
	},
	'apiKeys.create': {
		riskLevel: 'destructive',
		description: 'Create API Key (POST /api/rest/v1/api_keys).',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete API Key (DELETE /api/rest/v1/api_keys/{id}).',
	},
	'apiKeys.deleteCurrent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete current API key. (Requires current API connection to be using an API key.).',
	},
	'apiKeys.get': {
		riskLevel: 'destructive',
		description: 'Show API Key (GET /api/rest/v1/api_keys/{id}).',
	},
	'apiKeys.getCurrent': {
		riskLevel: 'destructive',
		description:
			'Show information about current API key. (Requires current API connection to be using an API key.).',
	},
	'apiKeys.list': {
		riskLevel: 'destructive',
		description: 'List API Keys (GET /api/rest/v1/api_keys).',
	},
	'apiKeys.update': {
		riskLevel: 'destructive',
		description: 'Update API Key (PATCH /api/rest/v1/api_keys/{id}).',
	},
	'apiKeys.updateCurrent': {
		riskLevel: 'destructive',
		description:
			'Update current API key. (Requires current API connection to be using an API key.).',
	},
	'apiRequestLogs.list': {
		riskLevel: 'read',
		description: 'List API Request Logs.',
	},
	'applicationConnections.create': {
		riskLevel: 'write',
		description: 'Create Application Connection.',
	},
	'applicationConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Application Connection.',
	},
	'applicationConnections.get': {
		riskLevel: 'read',
		description: 'Show Application Connection.',
	},
	'applicationConnections.list': {
		riskLevel: 'read',
		description: 'List Application Connections.',
	},
	'applicationConnections.update': {
		riskLevel: 'write',
		description: 'Update Application Connection.',
	},
	'apps.list': {
		riskLevel: 'read',
		description: 'List Apps (GET /api/rest/v1/apps).',
	},
	'as2IncomingMessages.get': {
		riskLevel: 'read',
		description: 'Show AS2 Incoming Message.',
	},
	'as2IncomingMessages.list': {
		riskLevel: 'read',
		description: 'List AS2 Incoming Messages.',
	},
	'as2IncomingMessages.replay.create': {
		riskLevel: 'write',
		description: 'Replay AS2 Incoming Message.',
	},
	'as2OutgoingMessages.list': {
		riskLevel: 'read',
		description: 'List AS2 Outgoing Messages.',
	},
	'as2Partners.create': {
		riskLevel: 'write',
		description: 'Create AS2 Partner (POST /api/rest/v1/as2_partners).',
	},
	'as2Partners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete AS2 Partner (DELETE /api/rest/v1/as2_partners/{id}).',
	},
	'as2Partners.get': {
		riskLevel: 'read',
		description: 'Show AS2 Partner (GET /api/rest/v1/as2_partners/{id}).',
	},
	'as2Partners.list': {
		riskLevel: 'read',
		description: 'List AS2 Partners (GET /api/rest/v1/as2_partners).',
	},
	'as2Partners.update': {
		riskLevel: 'write',
		description: 'Update AS2 Partner (PATCH /api/rest/v1/as2_partners/{id}).',
	},
	'as2Stations.create': {
		riskLevel: 'write',
		description: 'Create AS2 Station (POST /api/rest/v1/as2_stations).',
	},
	'as2Stations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete AS2 Station (DELETE /api/rest/v1/as2_stations/{id}).',
	},
	'as2Stations.get': {
		riskLevel: 'read',
		description: 'Show AS2 Station (GET /api/rest/v1/as2_stations/{id}).',
	},
	'as2Stations.list': {
		riskLevel: 'read',
		description: 'List AS2 Stations (GET /api/rest/v1/as2_stations).',
	},
	'as2Stations.update': {
		riskLevel: 'write',
		description: 'Update AS2 Station (PATCH /api/rest/v1/as2_stations/{id}).',
	},
	'automationLogs.list': {
		riskLevel: 'read',
		description: 'List Automation Logs.',
	},
	'automationRuns.cancel.create': {
		riskLevel: 'destructive',
		description: 'Cancel Automation Run.',
	},
	'automationRuns.get': {
		riskLevel: 'read',
		description: 'Show Automation Run.',
	},
	'automationRuns.list': {
		riskLevel: 'read',
		description: 'List Automation Runs.',
	},
	'automationRuns.node.get': {
		riskLevel: 'read',
		description: 'Show Automation Run Node.',
	},
	'automationRuns.rerun.create': {
		riskLevel: 'write',
		description: 'Re-run Automation from Node.',
	},
	'automationVersions.get': {
		riskLevel: 'read',
		description: 'Show Automation Version.',
	},
	'automationVersions.list': {
		riskLevel: 'read',
		description: 'List Automation Versions.',
	},
	'automationVersions.restore.create': {
		riskLevel: 'write',
		description:
			'Restore an Automation v2 definition as a new current version.',
	},
	'automations.applicationActions.list': {
		riskLevel: 'read',
		description: 'List actions available for an Automation application.',
	},
	'automations.applications.list': {
		riskLevel: 'read',
		description: 'List applications available in the Automation builder.',
	},
	'automations.authoringSchema.get': {
		riskLevel: 'read',
		description:
			'Show the Automation v2 authoring schema and active node catalog.',
	},
	'automations.create': {
		riskLevel: 'write',
		description: 'Create Automation (POST /api/rest/v1/automations).',
	},
	'automations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Automation (DELETE /api/rest/v1/automations/{id}).',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Show Automation (GET /api/rest/v1/automations/{id}).',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List Automations (GET /api/rest/v1/automations).',
	},
	'automations.manualRun': {
		riskLevel: 'destructive',
		description: 'Manually Run Automation.',
	},
	'automations.update': {
		riskLevel: 'write',
		description: 'Update Automation (PATCH /api/rest/v1/automations/{id}).',
	},
	'automations.upgrade.create': {
		riskLevel: 'write',
		description: 'Upgrade a legacy Automation to Automation v2.',
	},
	'bandwidthSnapshots.list': {
		riskLevel: 'read',
		description: 'List Bandwidth Snapshots.',
	},
	'behaviors.create': {
		riskLevel: 'write',
		description: 'Create Behavior (POST /api/rest/v1/behaviors).',
	},
	'behaviors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Behavior (DELETE /api/rest/v1/behaviors/{id}).',
	},
	'behaviors.folders.list': {
		riskLevel: 'read',
		description: 'List Behaviors by Path.',
	},
	'behaviors.get': {
		riskLevel: 'read',
		description: 'Show Behavior (GET /api/rest/v1/behaviors/{id}).',
	},
	'behaviors.list': {
		riskLevel: 'read',
		description: 'List Behaviors (GET /api/rest/v1/behaviors).',
	},
	'behaviors.update': {
		riskLevel: 'write',
		description: 'Update Behavior (PATCH /api/rest/v1/behaviors/{id}).',
	},
	'behaviors.webhookTest.create': {
		riskLevel: 'destructive',
		description: 'Test Webhook (POST /api/rest/v1/behaviors/webhook/test).',
	},
	'bundleActions.list': {
		riskLevel: 'read',
		description: 'List Bundle Actions.',
	},
	'bundleDownloads.list': {
		riskLevel: 'read',
		description: 'List Share Link Downloads.',
	},
	'bundleNotifications.create': {
		riskLevel: 'write',
		description: 'Create Share Link Notification.',
	},
	'bundleNotifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Share Link Notification.',
	},
	'bundleNotifications.get': {
		riskLevel: 'read',
		description: 'Show Share Link Notification.',
	},
	'bundleNotifications.list': {
		riskLevel: 'read',
		description: 'List Share Link Notifications.',
	},
	'bundleNotifications.update': {
		riskLevel: 'write',
		description: 'Update Share Link Notification.',
	},
	'bundleRecipients.create': {
		riskLevel: 'write',
		description: 'Create Share Link Recipient.',
	},
	'bundleRecipients.list': {
		riskLevel: 'read',
		description: 'List Share Link Recipients.',
	},
	'bundleRegistrations.list': {
		riskLevel: 'read',
		description: 'List Share Link Registrations.',
	},
	'bundles.create': {
		riskLevel: 'write',
		description: 'Create Share Link (POST /api/rest/v1/bundles).',
	},
	'bundles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Share Link (DELETE /api/rest/v1/bundles/{id}).',
	},
	'bundles.get': {
		riskLevel: 'read',
		description: 'Show Share Link (GET /api/rest/v1/bundles/{id}).',
	},
	'bundles.list': {
		riskLevel: 'read',
		description: 'List Share Links (GET /api/rest/v1/bundles).',
	},
	'bundles.paths.update': {
		riskLevel: 'write',
		description:
			'Update Bundle Path (PATCH /api/rest/v1/bundles/{id}/paths/{path}).',
	},
	'bundles.share.create': {
		riskLevel: 'destructive',
		description: 'Send email(s) with a link to bundle.',
	},
	'bundles.update': {
		riskLevel: 'write',
		description: 'Update Share Link (PATCH /api/rest/v1/bundles/{id}).',
	},
	'certificates.activate.create': {
		riskLevel: 'write',
		description: 'Activate SSL Certificate.',
	},
	'certificates.create': {
		riskLevel: 'write',
		description: 'Create CSR or import existing SSL Certificate.',
	},
	'certificates.deactivate.create': {
		riskLevel: 'write',
		description: 'Deactivate SSL Certificate.',
	},
	'certificates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Certificate (DELETE /api/rest/v1/certificates/{id}).',
	},
	'certificates.get': {
		riskLevel: 'read',
		description: 'Show Certificate (GET /api/rest/v1/certificates/{id}).',
	},
	'certificates.list': {
		riskLevel: 'read',
		description: 'List Certificates (GET /api/rest/v1/certificates).',
	},
	'certificates.replaceWithFilesCertificate.create': {
		riskLevel: 'write',
		description:
			"Replace this active custom SSL Certificate for the Primary Custom Domain with a Files.com SSL Certificate. The Primary Custom Domain's CNAME record must point at the Site's subdomain. The Files.com certificate is issued and activated in the background.",
	},
	'certificates.update': {
		riskLevel: 'write',
		description: 'Update Certificate (PATCH /api/rest/v1/certificates/{id}).',
	},
	'chatSessions.get': {
		riskLevel: 'read',
		description: 'Show Chat Session (GET /api/rest/v1/chat_sessions/{id}).',
	},
	'chatSessions.list': {
		riskLevel: 'read',
		description: 'List Chat Sessions (GET /api/rest/v1/chat_sessions).',
	},
	'childSiteManagementPolicies.create': {
		riskLevel: 'write',
		description: 'Create Child Site Management Policy.',
	},
	'childSiteManagementPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Child Site Management Policy.',
	},
	'childSiteManagementPolicies.get': {
		riskLevel: 'read',
		description: 'Show Child Site Management Policy.',
	},
	'childSiteManagementPolicies.list': {
		riskLevel: 'read',
		description:
			'List Child Site Management Policies. On a Child Site, returns only the policy covering that site. Its value contains managed setting names with null values.',
	},
	'childSiteManagementPolicies.update': {
		riskLevel: 'write',
		description: 'Update Child Site Management Policy.',
	},
	'clickwraps.create': {
		riskLevel: 'write',
		description: 'Create Clickwrap (POST /api/rest/v1/clickwraps).',
	},
	'clickwraps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Clickwrap (DELETE /api/rest/v1/clickwraps/{id}).',
	},
	'clickwraps.get': {
		riskLevel: 'read',
		description: 'Show Clickwrap (GET /api/rest/v1/clickwraps/{id}).',
	},
	'clickwraps.list': {
		riskLevel: 'read',
		description: 'List Clickwraps (GET /api/rest/v1/clickwraps).',
	},
	'clickwraps.update': {
		riskLevel: 'write',
		description: 'Update Clickwrap (PATCH /api/rest/v1/clickwraps/{id}).',
	},
	'customDomains.allocateIps.create': {
		riskLevel: 'write',
		description: 'Allocate dedicated IP addresses to this Custom Domain.',
	},
	'customDomains.create': {
		riskLevel: 'write',
		description: 'Create Custom Domain.',
	},
	'customDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Domain.',
	},
	'customDomains.get': {
		riskLevel: 'read',
		description: 'Show Custom Domain (GET /api/rest/v1/custom_domains/{id}).',
	},
	'customDomains.list': {
		riskLevel: 'read',
		description: 'List Custom Domains.',
	},
	'customDomains.update': {
		riskLevel: 'write',
		description: 'Update Custom Domain.',
	},
	'databaseDestinations.create': {
		riskLevel: 'write',
		description: 'Create Database Destination.',
	},
	'databaseDestinations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Database Destination.',
	},
	'databaseDestinations.get': {
		riskLevel: 'read',
		description: 'Show Database Destination.',
	},
	'databaseDestinations.list': {
		riskLevel: 'read',
		description: 'List Database Destinations.',
	},
	'databaseDestinations.update': {
		riskLevel: 'write',
		description: 'Update Database Destination.',
	},
	'desktopConfigurationProfiles.create': {
		riskLevel: 'write',
		description: 'Create Desktop Configuration Profile.',
	},
	'desktopConfigurationProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Desktop Configuration Profile.',
	},
	'desktopConfigurationProfiles.get': {
		riskLevel: 'read',
		description: 'Show Desktop Configuration Profile.',
	},
	'desktopConfigurationProfiles.list': {
		riskLevel: 'read',
		description: 'List Desktop Configuration Profiles.',
	},
	'desktopConfigurationProfiles.update': {
		riskLevel: 'write',
		description: 'Update Desktop Configuration Profile.',
	},
	'dnsRecords.get': {
		riskLevel: 'read',
		description: 'Show Site DNS Configuration.',
	},
	'emailIncomingMessages.list': {
		riskLevel: 'read',
		description: 'List Email Incoming Messages.',
	},
	'emailLogs.list': {
		riskLevel: 'read',
		description: 'List Email Logs (GET /api/rest/v1/email_logs).',
	},
	'eventChannels.create': {
		riskLevel: 'write',
		description: 'Create Event Channel.',
	},
	'eventChannels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Event Channel.',
	},
	'eventChannels.get': {
		riskLevel: 'read',
		description: 'Show Event Channel (GET /api/rest/v1/event_channels/{id}).',
	},
	'eventChannels.list': {
		riskLevel: 'read',
		description: 'List Event Channels.',
	},
	'eventChannels.update': {
		riskLevel: 'write',
		description: 'Update Event Channel.',
	},
	'eventDeliveryAttempts.get': {
		riskLevel: 'read',
		description: 'Show Event Delivery Attempt.',
	},
	'eventDeliveryAttempts.list': {
		riskLevel: 'read',
		description: 'List Event Delivery Attempts.',
	},
	'eventRecords.get': {
		riskLevel: 'read',
		description: 'Show Event Record (GET /api/rest/v1/event_records/{id}).',
	},
	'eventRecords.list': {
		riskLevel: 'read',
		description: 'List Event Records (GET /api/rest/v1/event_records).',
	},
	'eventSubscriptions.create': {
		riskLevel: 'write',
		description: 'Create Event Subscription.',
	},
	'eventSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Event Subscription.',
	},
	'eventSubscriptions.get': {
		riskLevel: 'read',
		description: 'Show Event Subscription.',
	},
	'eventSubscriptions.list': {
		riskLevel: 'read',
		description: 'List Event Subscriptions.',
	},
	'eventSubscriptions.update': {
		riskLevel: 'write',
		description: 'Update Event Subscription.',
	},
	'eventTargets.create': {
		riskLevel: 'write',
		description: 'Create Event Target.',
	},
	'eventTargets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Event Target.',
	},
	'eventTargets.get': {
		riskLevel: 'read',
		description: 'Show Event Target (GET /api/rest/v1/event_targets/{id}).',
	},
	'eventTargets.list': {
		riskLevel: 'read',
		description: 'List Event Targets (GET /api/rest/v1/event_targets).',
	},
	'eventTargets.update': {
		riskLevel: 'write',
		description: 'Update Event Target.',
	},
	'exavaultApiRequestLogs.list': {
		riskLevel: 'read',
		description: 'List Exavault API Request Logs.',
	},
	'expectationEvaluations.get': {
		riskLevel: 'read',
		description: 'Show Expectation Evaluation.',
	},
	'expectationEvaluations.list': {
		riskLevel: 'read',
		description: 'List Expectation Evaluations.',
	},
	'expectationIncidents.acknowledge.create': {
		riskLevel: 'write',
		description: 'Acknowledge an expectation incident.',
	},
	'expectationIncidents.get': {
		riskLevel: 'read',
		description: 'Show Expectation Incident.',
	},
	'expectationIncidents.list': {
		riskLevel: 'read',
		description: 'List Expectation Incidents.',
	},
	'expectationIncidents.resolve.create': {
		riskLevel: 'write',
		description: 'Resolve an expectation incident.',
	},
	'expectationIncidents.snooze.create': {
		riskLevel: 'write',
		description: 'Snooze an expectation incident until a specified time.',
	},
	'expectations.create': {
		riskLevel: 'write',
		description: 'Create Expectation (POST /api/rest/v1/expectations).',
	},
	'expectations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Expectation (DELETE /api/rest/v1/expectations/{id}).',
	},
	'expectations.get': {
		riskLevel: 'read',
		description: 'Show Expectation (GET /api/rest/v1/expectations/{id}).',
	},
	'expectations.list': {
		riskLevel: 'read',
		description: 'List Expectations (GET /api/rest/v1/expectations).',
	},
	'expectations.triggerEvaluation': {
		riskLevel: 'write',
		description: 'Manually open an Expectation window.',
	},
	'expectations.update': {
		riskLevel: 'write',
		description: 'Update Expectation (PATCH /api/rest/v1/expectations/{id}).',
	},
	'externalEvents.create': {
		riskLevel: 'write',
		description: 'Create External Event.',
	},
	'externalEvents.get': {
		riskLevel: 'read',
		description: 'Show External Event.',
	},
	'externalEvents.list': {
		riskLevel: 'read',
		description: 'List External Events.',
	},
	'fileActions.beginUpload': {
		riskLevel: 'write',
		description:
			'Begin File Upload (POST /api/rest/v1/file_actions/begin_upload/{path}).',
	},
	'fileActions.copy.create': {
		riskLevel: 'write',
		description:
			'Copy File/Folder (POST /api/rest/v1/file_actions/copy/{path}).',
	},
	'fileActions.delete.create': {
		riskLevel: 'destructive',
		description:
			'Delete File/Folder and return its File Action. A pending or processing deletion continues in the background after this returns; check its File Migration for completion. Waiting for the File Migration does not cancel the deletion.',
	},
	'fileActions.gpgDecrypt.create': {
		riskLevel: 'destructive',
		description:
			'Decrypt a GPG-encrypted file and save it to a destination path.',
	},
	'fileActions.gpgEncrypt.create': {
		riskLevel: 'destructive',
		description: 'Encrypt a file with GPG and save it to a destination path.',
	},
	'fileActions.metadata.get': {
		riskLevel: 'read',
		description: 'Find File/Folder by Path.',
	},
	'fileActions.move.create': {
		riskLevel: 'write',
		description:
			'Move File/Folder (POST /api/rest/v1/file_actions/move/{path}).',
	},
	'fileActions.transform.create': {
		riskLevel: 'write',
		description: 'Transform a file and save the output to a destination path.',
	},
	'fileActions.unzip.create': {
		riskLevel: 'write',
		description: 'Extract a ZIP file to a destination folder.',
	},
	'fileActions.zip.create': {
		riskLevel: 'write',
		description:
			'Create a ZIP from one or more paths and save it to a destination path.',
	},
	'fileActions.zipList': {
		riskLevel: 'read',
		description: 'List the contents of a ZIP file.',
	},
	'fileCommentReactions.create': {
		riskLevel: 'write',
		description: 'Create File Comment Reaction.',
	},
	'fileCommentReactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File Comment Reaction.',
	},
	'fileComments.create': {
		riskLevel: 'write',
		description: 'Create File Comment.',
	},
	'fileComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File Comment.',
	},
	'fileComments.files.list': {
		riskLevel: 'read',
		description: 'List File Comments by Path.',
	},
	'fileComments.update': {
		riskLevel: 'write',
		description: 'Update File Comment.',
	},
	'fileMigrationLogs.list': {
		riskLevel: 'read',
		description: 'List File Migration Logs.',
	},
	'fileMigrations.get': {
		riskLevel: 'read',
		description: 'Show File Migration.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File/Folder (DELETE /api/rest/v1/files/{path}).',
	},
	'files.getDownload': {
		riskLevel: 'read',
		description: 'Download File (GET /api/rest/v1/files/{path}).',
	},
	'files.updateMetadata': {
		riskLevel: 'write',
		description: 'Update File/Folder Metadata.',
	},
	'files.upload': {
		riskLevel: 'write',
		description: 'Upload File (POST /api/rest/v1/files/{path}).',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create Folder (POST /api/rest/v1/folders/{path}).',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List Folders by Path.',
	},
	'formFieldSets.create': {
		riskLevel: 'write',
		description: 'Create Form Field Set.',
	},
	'formFieldSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Form Field Set.',
	},
	'formFieldSets.get': {
		riskLevel: 'read',
		description: 'Show Form Field Set.',
	},
	'formFieldSets.list': {
		riskLevel: 'read',
		description: 'List Form Field Sets.',
	},
	'formFieldSets.update': {
		riskLevel: 'write',
		description: 'Update Form Field Set.',
	},
	'ftpActionLogs.list': {
		riskLevel: 'read',
		description: 'List FTP Action Logs.',
	},
	'gpgKeys.create': {
		riskLevel: 'destructive',
		description: 'Create GPG Key (POST /api/rest/v1/gpg_keys).',
	},
	'gpgKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete GPG Key (DELETE /api/rest/v1/gpg_keys/{id}).',
	},
	'gpgKeys.get': {
		riskLevel: 'destructive',
		description: 'Show GPG Key (GET /api/rest/v1/gpg_keys/{id}).',
	},
	'gpgKeys.list': {
		riskLevel: 'destructive',
		description: 'List GPG Keys (GET /api/rest/v1/gpg_keys).',
	},
	'gpgKeys.update': {
		riskLevel: 'destructive',
		description: 'Update GPG Key (PATCH /api/rest/v1/gpg_keys/{id}).',
	},
	'groupUsers.create': {
		riskLevel: 'write',
		description: 'Create Group User (POST /api/rest/v1/group_users).',
	},
	'groupUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group User (DELETE /api/rest/v1/group_users/{id}).',
	},
	'groupUsers.list': {
		riskLevel: 'read',
		description: 'List Group Users (GET /api/rest/v1/group_users).',
	},
	'groupUsers.update': {
		riskLevel: 'write',
		description: 'Update Group User (PATCH /api/rest/v1/group_users/{id}).',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create Group (POST /api/rest/v1/groups).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group (DELETE /api/rest/v1/groups/{id}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Show Group (GET /api/rest/v1/groups/{id}).',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List Groups (GET /api/rest/v1/groups).',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update Group (PATCH /api/rest/v1/groups/{id}).',
	},
	'history.files.list': {
		riskLevel: 'read',
		description: 'List history for specific file.',
	},
	'history.folders.list': {
		riskLevel: 'read',
		description: 'List history for specific folder.',
	},
	'history.list': {
		riskLevel: 'read',
		description: 'List site full action history.',
	},
	'history.login.list': {
		riskLevel: 'read',
		description: 'List site login history.',
	},
	'history.users.list': {
		riskLevel: 'read',
		description: 'List history for specific user.',
	},
	'historyExportResults.list': {
		riskLevel: 'read',
		description: 'List History Export Results.',
	},
	'historyExports.create': {
		riskLevel: 'write',
		description: 'Create History Export.',
	},
	'historyExports.get': {
		riskLevel: 'read',
		description: 'Show History Export.',
	},
	'holidayCalendars.create': {
		riskLevel: 'write',
		description: 'Create Holiday Calendar.',
	},
	'holidayCalendars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Holiday Calendar.',
	},
	'holidayCalendars.get': {
		riskLevel: 'read',
		description: 'Show Holiday Calendar.',
	},
	'holidayCalendars.list': {
		riskLevel: 'read',
		description: 'List Holiday Calendars.',
	},
	'holidayCalendars.update': {
		riskLevel: 'write',
		description: 'Update Holiday Calendar.',
	},
	'holidayRegions.supported.list': {
		riskLevel: 'read',
		description: 'List all possible holiday regions.',
	},
	'inboundS3Logs.list': {
		riskLevel: 'read',
		description: 'List Inbound S3 Logs.',
	},
	'inboxRecipients.create': {
		riskLevel: 'write',
		description: 'Create Inbox Recipient.',
	},
	'inboxRecipients.list': {
		riskLevel: 'read',
		description: 'List Inbox Recipients.',
	},
	'inboxRegistrations.list': {
		riskLevel: 'read',
		description: 'List Inbox Registrations.',
	},
	'inboxUploads.list': {
		riskLevel: 'read',
		description: 'List Inbox Uploads (GET /api/rest/v1/inbox_uploads).',
	},
	'integrationCentricProfiles.create': {
		riskLevel: 'write',
		description: 'Create Integration Centric Profile.',
	},
	'integrationCentricProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Integration Centric Profile.',
	},
	'integrationCentricProfiles.get': {
		riskLevel: 'read',
		description: 'Show Integration Centric Profile.',
	},
	'integrationCentricProfiles.list': {
		riskLevel: 'read',
		description: 'List Integration Centric Profiles.',
	},
	'integrationCentricProfiles.update': {
		riskLevel: 'write',
		description: 'Update Integration Centric Profile.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Show Invoice (GET /api/rest/v1/invoices/{id}).',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List Invoices (GET /api/rest/v1/invoices).',
	},
	'ipAddresses.exavaultReserved.list': {
		riskLevel: 'read',
		description: 'List all possible public ExaVault IP addresses.',
	},
	'ipAddresses.list': {
		riskLevel: 'read',
		description: 'List IP Addresses associated with the current site.',
	},
	'ipAddresses.reserved.list': {
		riskLevel: 'read',
		description: 'List all possible public IP addresses.',
	},
	'ipAddresses.smartfileReserved.list': {
		riskLevel: 'read',
		description: 'List all possible public SmartFile IP addresses.',
	},
	'keyLifecycleRules.create': {
		riskLevel: 'write',
		description: 'Create Key Lifecycle Rule.',
	},
	'keyLifecycleRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Key Lifecycle Rule.',
	},
	'keyLifecycleRules.get': {
		riskLevel: 'read',
		description: 'Show Key Lifecycle Rule.',
	},
	'keyLifecycleRules.list': {
		riskLevel: 'read',
		description: 'List Key Lifecycle Rules.',
	},
	'keyLifecycleRules.update': {
		riskLevel: 'write',
		description: 'Update Key Lifecycle Rule.',
	},
	'locks.create': {
		riskLevel: 'write',
		description: 'Create Lock (POST /api/rest/v1/locks/{path}).',
	},
	'locks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Lock (DELETE /api/rest/v1/locks/{path}).',
	},
	'locks.list': {
		riskLevel: 'read',
		description: 'List Locks by Path (GET /api/rest/v1/locks/{path}).',
	},
	'metadataCategories.create': {
		riskLevel: 'write',
		description: 'Create Metadata Category.',
	},
	'metadataCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Metadata Category.',
	},
	'metadataCategories.get': {
		riskLevel: 'read',
		description: 'Show Metadata Category.',
	},
	'metadataCategories.list': {
		riskLevel: 'read',
		description: 'List Metadata Categories.',
	},
	'metadataCategories.listByPath.list': {
		riskLevel: 'read',
		description: 'List Metadata Categories by Path.',
	},
	'metadataCategories.update': {
		riskLevel: 'write',
		description: 'Update Metadata Category.',
	},
	'notifications.create': {
		riskLevel: 'destructive',
		description: 'Create Notification.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Notification.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description: 'Show Notification (GET /api/rest/v1/notifications/{id}).',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'List Notifications (GET /api/rest/v1/notifications).',
	},
	'notifications.update': {
		riskLevel: 'destructive',
		description: 'Update Notification.',
	},
	'outboundConnectionLogs.list': {
		riskLevel: 'read',
		description: 'List Outbound Connection Logs.',
	},
	'partnerChannelTemplates.create': {
		riskLevel: 'write',
		description: 'Create Partner Channel Template.',
	},
	'partnerChannelTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Partner Channel Template.',
	},
	'partnerChannelTemplates.get': {
		riskLevel: 'read',
		description: 'Show Partner Channel Template.',
	},
	'partnerChannelTemplates.list': {
		riskLevel: 'read',
		description: 'List Partner Channel Templates.',
	},
	'partnerChannelTemplates.update': {
		riskLevel: 'write',
		description: 'Update Partner Channel Template.',
	},
	'partnerChannels.create': {
		riskLevel: 'write',
		description: 'Create Partner Channel.',
	},
	'partnerChannels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Partner Channel.',
	},
	'partnerChannels.get': {
		riskLevel: 'read',
		description: 'Show Partner Channel.',
	},
	'partnerChannels.list': {
		riskLevel: 'read',
		description: 'List Partner Channels.',
	},
	'partnerChannels.update': {
		riskLevel: 'write',
		description: 'Update Partner Channel.',
	},
	'partnerSiteRequests.approve.create': {
		riskLevel: 'write',
		description: 'Approve partner site request.',
	},
	'partnerSiteRequests.create': {
		riskLevel: 'write',
		description: 'Create Partner Site Request.',
	},
	'partnerSiteRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Partner Site Request.',
	},
	'partnerSiteRequests.findByPairingKey.get': {
		riskLevel: 'read',
		description: 'Find partner site request by pairing key.',
	},
	'partnerSiteRequests.list': {
		riskLevel: 'read',
		description: 'List Partner Site Requests.',
	},
	'partnerSiteRequests.reject.create': {
		riskLevel: 'write',
		description: 'Reject partner site request.',
	},
	'partnerSites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Partner Site.',
	},
	'partners.create': {
		riskLevel: 'write',
		description: 'Create Partner (POST /api/rest/v1/partners).',
	},
	'partners.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Partner (DELETE /api/rest/v1/partners/{id}).',
	},
	'partners.get': {
		riskLevel: 'read',
		description: 'Show Partner (GET /api/rest/v1/partners/{id}).',
	},
	'partners.list': {
		riskLevel: 'read',
		description: 'List Partners (GET /api/rest/v1/partners).',
	},
	'partners.update': {
		riskLevel: 'write',
		description: 'Update Partner (PATCH /api/rest/v1/partners/{id}).',
	},
	'payments.get': {
		riskLevel: 'read',
		description: 'Show Payment (GET /api/rest/v1/payments/{id}).',
	},
	'payments.list': {
		riskLevel: 'read',
		description: 'List Payments (GET /api/rest/v1/payments).',
	},
	'pendingWorkEvents.get': {
		riskLevel: 'read',
		description: 'Show Pending Work Event.',
	},
	'pendingWorkEvents.list': {
		riskLevel: 'read',
		description: 'List Pending Work Events.',
	},
	'permissions.create': {
		riskLevel: 'write',
		description: 'Create Permission (POST /api/rest/v1/permissions).',
	},
	'permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Permission (DELETE /api/rest/v1/permissions/{id}).',
	},
	'permissions.list': {
		riskLevel: 'read',
		description: 'List Permissions (GET /api/rest/v1/permissions).',
	},
	'publicHostingRequestLogs.list': {
		riskLevel: 'read',
		description: 'List Public Hosting Request Logs.',
	},
	'publicKeys.create': {
		riskLevel: 'destructive',
		description: 'Create Public Key (POST /api/rest/v1/public_keys).',
	},
	'publicKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Public Key (DELETE /api/rest/v1/public_keys/{id}).',
	},
	'publicKeys.get': {
		riskLevel: 'read',
		description: 'Show Public Key (GET /api/rest/v1/public_keys/{id}).',
	},
	'publicKeys.list': {
		riskLevel: 'read',
		description: 'List Public Keys (GET /api/rest/v1/public_keys).',
	},
	'publicKeys.update': {
		riskLevel: 'destructive',
		description: 'Update Public Key (PATCH /api/rest/v1/public_keys/{id}).',
	},
	'remoteBandwidthSnapshots.list': {
		riskLevel: 'read',
		description: 'List Remote Bandwidth Snapshots.',
	},
	'remoteMountBackends.create': {
		riskLevel: 'write',
		description: 'Create Remote Mount Backend.',
	},
	'remoteMountBackends.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Remote Mount Backend.',
	},
	'remoteMountBackends.get': {
		riskLevel: 'read',
		description: 'Show Remote Mount Backend.',
	},
	'remoteMountBackends.list': {
		riskLevel: 'read',
		description: 'List Remote Mount Backends.',
	},
	'remoteMountBackends.resetStatus': {
		riskLevel: 'destructive',
		description: 'Reset backend status to healthy.',
	},
	'remoteMountBackends.update': {
		riskLevel: 'write',
		description: 'Update Remote Mount Backend.',
	},
	'remoteServerCredentials.create': {
		riskLevel: 'write',
		description: 'Create Remote Server Credential.',
	},
	'remoteServerCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Remote Server Credential.',
	},
	'remoteServerCredentials.get': {
		riskLevel: 'destructive',
		description: 'Show Remote Server Credential.',
	},
	'remoteServerCredentials.list': {
		riskLevel: 'destructive',
		description: 'List Remote Server Credentials.',
	},
	'remoteServerCredentials.update': {
		riskLevel: 'write',
		description: 'Update Remote Server Credential.',
	},
	'remoteServers.agentNodes.list': {
		riskLevel: 'destructive',
		description: 'List Files.com Agent nodes.',
	},
	'remoteServers.agentPushUpdate.create': {
		riskLevel: 'write',
		description: 'Push update to Files Agent.',
	},
	'remoteServers.configurationFile.get': {
		riskLevel: 'destructive',
		description:
			'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent).',
	},
	'remoteServers.create': {
		riskLevel: 'write',
		description: 'Create Remote Server.',
	},
	'remoteServers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Remote Server.',
	},
	'remoteServers.get': {
		riskLevel: 'destructive',
		description: 'Show Remote Server (GET /api/rest/v1/remote_servers/{id}).',
	},
	'remoteServers.list': {
		riskLevel: 'destructive',
		description: 'List Remote Servers.',
	},
	'remoteServers.update': {
		riskLevel: 'write',
		description: 'Update Remote Server.',
	},
	'requests.create': {
		riskLevel: 'write',
		description: 'Create Request (POST /api/rest/v1/requests).',
	},
	'requests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Request (DELETE /api/rest/v1/requests/{id}).',
	},
	'requests.folders.list': {
		riskLevel: 'read',
		description: 'List Requests (GET /api/rest/v1/requests/folders/{path}).',
	},
	'requests.list': {
		riskLevel: 'read',
		description: 'List Requests (GET /api/rest/v1/requests).',
	},
	'restores.create': {
		riskLevel: 'write',
		description: 'Create Restore (POST /api/rest/v1/restores).',
	},
	'restores.list': {
		riskLevel: 'read',
		description: 'List Restores (GET /api/rest/v1/restores).',
	},
	'scheduledExports.create': {
		riskLevel: 'write',
		description: 'Create Scheduled Export.',
	},
	'scheduledExports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Scheduled Export.',
	},
	'scheduledExports.get': {
		riskLevel: 'read',
		description: 'Show Scheduled Export.',
	},
	'scheduledExports.list': {
		riskLevel: 'read',
		description: 'List Scheduled Exports.',
	},
	'scheduledExports.update': {
		riskLevel: 'write',
		description: 'Update Scheduled Export.',
	},
	'schedules.create': {
		riskLevel: 'write',
		description: 'Create Schedule (POST /api/rest/v1/schedules).',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Schedule (DELETE /api/rest/v1/schedules/{id}).',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Show Schedule (GET /api/rest/v1/schedules/{id}).',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List Schedules (GET /api/rest/v1/schedules).',
	},
	'schedules.update': {
		riskLevel: 'write',
		description: 'Update Schedule (PATCH /api/rest/v1/schedules/{id}).',
	},
	'scimLogs.get': {
		riskLevel: 'read',
		description: 'Show Scim Log (GET /api/rest/v1/scim_logs/{id}).',
	},
	'scimLogs.list': {
		riskLevel: 'read',
		description: 'List Scim Logs (GET /api/rest/v1/scim_logs).',
	},
	'secrets.create': {
		riskLevel: 'write',
		description: 'Create Secret (POST /api/rest/v1/secrets).',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Secret (DELETE /api/rest/v1/secrets/{id}).',
	},
	'secrets.get': {
		riskLevel: 'destructive',
		description: 'Show Secret (GET /api/rest/v1/secrets/{id}).',
	},
	'secrets.list': {
		riskLevel: 'destructive',
		description: 'List Secrets (GET /api/rest/v1/secrets).',
	},
	'secrets.update': {
		riskLevel: 'write',
		description: 'Update Secret (PATCH /api/rest/v1/secrets/{id}).',
	},
	'settingsChanges.list': {
		riskLevel: 'read',
		description: 'List Settings Changes.',
	},
	'sftpActionLogs.list': {
		riskLevel: 'read',
		description: 'List SFTP Action Logs.',
	},
	'sftpHostKeys.create': {
		riskLevel: 'write',
		description: 'Create SFTP Host Key.',
	},
	'sftpHostKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SFTP Host Key.',
	},
	'sftpHostKeys.get': {
		riskLevel: 'read',
		description: 'Show SFTP Host Key (GET /api/rest/v1/sftp_host_keys/{id}).',
	},
	'sftpHostKeys.list': {
		riskLevel: 'read',
		description: 'List SFTP Host Keys.',
	},
	'sftpHostKeys.update': {
		riskLevel: 'write',
		description: 'Update SFTP Host Key.',
	},
	'shareGroups.create': {
		riskLevel: 'write',
		description: 'Create Share Group (POST /api/rest/v1/share_groups).',
	},
	'shareGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Share Group (DELETE /api/rest/v1/share_groups/{id}).',
	},
	'shareGroups.get': {
		riskLevel: 'read',
		description: 'Show Share Group (GET /api/rest/v1/share_groups/{id}).',
	},
	'shareGroups.list': {
		riskLevel: 'read',
		description: 'List Share Groups (GET /api/rest/v1/share_groups).',
	},
	'shareGroups.update': {
		riskLevel: 'write',
		description: 'Update Share Group (PATCH /api/rest/v1/share_groups/{id}).',
	},
	'sharedWorkflows.get': {
		riskLevel: 'read',
		description: 'Show Shared Workflow.',
	},
	'sharedWorkflows.list': {
		riskLevel: 'read',
		description: 'List Shared Workflows.',
	},
	'sharedWorkflows.runWorkflow.create': {
		riskLevel: 'write',
		description: 'Run a Shared Workflow.',
	},
	'sharedWorkflows.runs.get': {
		riskLevel: 'read',
		description: 'Show a Shared Workflow run started by the recipient.',
	},
	'siemHttpDestinationEvents.get': {
		riskLevel: 'read',
		description: 'Show SIEM HTTP Destination Event.',
	},
	'siemHttpDestinationEvents.list': {
		riskLevel: 'read',
		description: 'List SIEM HTTP Destination Events.',
	},
	'siemHttpDestinations.create': {
		riskLevel: 'write',
		description: 'Create SIEM HTTP Destination.',
	},
	'siemHttpDestinations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SIEM HTTP Destination.',
	},
	'siemHttpDestinations.get': {
		riskLevel: 'read',
		description: 'Show SIEM HTTP Destination.',
	},
	'siemHttpDestinations.list': {
		riskLevel: 'read',
		description: 'List SIEM HTTP Destinations.',
	},
	'siemHttpDestinations.sendTestEntry': {
		riskLevel: 'destructive',
		description: 'send_test_entry SIEM HTTP Destination.',
	},
	'siemHttpDestinations.update': {
		riskLevel: 'write',
		description: 'Update SIEM HTTP Destination.',
	},
	'site.extendAutomationMigrationWindow.create': {
		riskLevel: 'write',
		description:
			'Extend the Automations conversion window by up to six weeks beyond its originally announced end date.',
	},
	'site.get': {
		riskLevel: 'read',
		description: 'Show Site Settings (GET /api/rest/v1/site).',
	},
	'site.update': {
		riskLevel: 'destructive',
		description: 'Update Site Settings.',
	},
	'site.usage.get': {
		riskLevel: 'read',
		description:
			'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
	},
	'siteSubdomainRedirects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Site Subdomain Redirect.',
	},
	'siteSubdomainRedirects.get': {
		riskLevel: 'read',
		description: 'Show Site Subdomain Redirect.',
	},
	'siteSubdomainRedirects.list': {
		riskLevel: 'read',
		description: 'List Site Subdomain Redirects.',
	},
	'snapshots.create': {
		riskLevel: 'write',
		description: 'Create Snapshot (POST /api/rest/v1/snapshots).',
	},
	'snapshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Snapshot (DELETE /api/rest/v1/snapshots/{id}).',
	},
	'snapshots.finalize.create': {
		riskLevel: 'write',
		description:
			'Finalize Snapshot (POST /api/rest/v1/snapshots/{id}/finalize).',
	},
	'snapshots.get': {
		riskLevel: 'read',
		description: 'Show Snapshot (GET /api/rest/v1/snapshots/{id}).',
	},
	'snapshots.list': {
		riskLevel: 'read',
		description: 'List Snapshots (GET /api/rest/v1/snapshots).',
	},
	'snapshots.update': {
		riskLevel: 'write',
		description: 'Update Snapshot (PATCH /api/rest/v1/snapshots/{id}).',
	},
	'ssoEvents.get': {
		riskLevel: 'read',
		description: 'Show SSO Event (GET /api/rest/v1/sso_events/{id}).',
	},
	'ssoEvents.list': {
		riskLevel: 'read',
		description: 'List SSO Events (GET /api/rest/v1/sso_events).',
	},
	'ssoStrategies.get': {
		riskLevel: 'read',
		description: 'Show SSO Strategy (GET /api/rest/v1/sso_strategies/{id}).',
	},
	'ssoStrategies.list': {
		riskLevel: 'read',
		description: 'List SSO Strategies.',
	},
	'ssoStrategies.sync.create': {
		riskLevel: 'write',
		description: 'Synchronize provisioning data with the SSO remote server.',
	},
	'styles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Style (DELETE /api/rest/v1/styles/{path}).',
	},
	'styles.get': {
		riskLevel: 'read',
		description: 'Show Style (GET /api/rest/v1/styles/{path}).',
	},
	'styles.update': {
		riskLevel: 'write',
		description: 'Update Style (PATCH /api/rest/v1/styles/{path}).',
	},
	'syncLogs.list': {
		riskLevel: 'read',
		description: 'List Sync Logs (GET /api/rest/v1/sync_logs).',
	},
	'syncRuns.get': {
		riskLevel: 'read',
		description: 'Show Sync Run (GET /api/rest/v1/sync_runs/{id}).',
	},
	'syncRuns.list': {
		riskLevel: 'read',
		description: 'List Sync Runs (GET /api/rest/v1/sync_runs).',
	},
	'syncs.create': {
		riskLevel: 'write',
		description: 'Create Sync (POST /api/rest/v1/syncs).',
	},
	'syncs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Sync (DELETE /api/rest/v1/syncs/{id}).',
	},
	'syncs.dryRun.create': {
		riskLevel: 'write',
		description: 'Dry Run Sync (POST /api/rest/v1/syncs/{id}/dry_run).',
	},
	'syncs.get': {
		riskLevel: 'read',
		description: 'Show Sync (GET /api/rest/v1/syncs/{id}).',
	},
	'syncs.list': {
		riskLevel: 'read',
		description: 'List Syncs (GET /api/rest/v1/syncs).',
	},
	'syncs.manualRun': {
		riskLevel: 'destructive',
		description: 'Manually Run Sync (POST /api/rest/v1/syncs/{id}/manual_run).',
	},
	'syncs.update': {
		riskLevel: 'write',
		description: 'Update Sync (PATCH /api/rest/v1/syncs/{id}).',
	},
	'usageDailySnapshots.list': {
		riskLevel: 'read',
		description: 'List Usage Daily Snapshots.',
	},
	'usageSnapshots.list': {
		riskLevel: 'read',
		description: 'List Usage Snapshots.',
	},
	'userAdditionalEmailRecipients.create': {
		riskLevel: 'write',
		description: 'Create User Additional Email Recipient.',
	},
	'userAdditionalEmailRecipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Additional Email Recipient.',
	},
	'userAdditionalEmailRecipients.get': {
		riskLevel: 'read',
		description: 'Show User Additional Email Recipient.',
	},
	'userAdditionalEmailRecipients.list': {
		riskLevel: 'read',
		description: 'List User Additional Email Recipients.',
	},
	'userAdditionalEmailRecipients.update': {
		riskLevel: 'write',
		description: 'Update User Additional Email Recipient.',
	},
	'userCipherUses.list': {
		riskLevel: 'read',
		description: 'List User Cipher Uses.',
	},
	'userLifecycleRules.create': {
		riskLevel: 'write',
		description: 'Create User Lifecycle Rule.',
	},
	'userLifecycleRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Lifecycle Rule.',
	},
	'userLifecycleRules.get': {
		riskLevel: 'read',
		description: 'Show User Lifecycle Rule.',
	},
	'userLifecycleRules.list': {
		riskLevel: 'read',
		description: 'List User Lifecycle Rules.',
	},
	'userLifecycleRules.update': {
		riskLevel: 'write',
		description: 'Update User Lifecycle Rule.',
	},
	'userRequests.create': {
		riskLevel: 'write',
		description: 'Create User Request.',
	},
	'userRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Request.',
	},
	'userRequests.get': {
		riskLevel: 'read',
		description: 'Show User Request (GET /api/rest/v1/user_requests/{id}).',
	},
	'userRequests.list': {
		riskLevel: 'read',
		description: 'List User Requests (GET /api/rest/v1/user_requests).',
	},
	'userSecurityEvents.get': {
		riskLevel: 'read',
		description: 'Show User Security Event.',
	},
	'userSecurityEvents.list': {
		riskLevel: 'read',
		description: 'List User Security Events.',
	},
	'userSftpClientUses.list': {
		riskLevel: 'read',
		description: 'List User SFTP Client Uses.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create User (POST /api/rest/v1/users).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User (DELETE /api/rest/v1/users/{id}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Show User (GET /api/rest/v1/users/{id}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users (GET /api/rest/v1/users).',
	},
	'users.resendWelcomeEmail': {
		riskLevel: 'destructive',
		description: 'Resend user welcome email.',
	},
	'users.resetTwoFactor': {
		riskLevel: 'destructive',
		description:
			'Trigger 2FA Reset process for user who has lost access to their existing 2FA methods.',
	},
	'users.unlock.create': {
		riskLevel: 'write',
		description: 'Unlock user who has been locked out due to failed logins.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update User (PATCH /api/rest/v1/users/{id}).',
	},
	'webDavActionLogs.list': {
		riskLevel: 'read',
		description: 'List WebDAV Action Logs.',
	},
	'webhookTests.create': {
		riskLevel: 'write',
		description: 'Create Webhook Test.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create Workspace (POST /api/rest/v1/workspaces).',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Workspace (DELETE /api/rest/v1/workspaces/{id}).',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Show Workspace (GET /api/rest/v1/workspaces/{id}).',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List Workspaces (GET /api/rest/v1/workspaces).',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Update Workspace (PATCH /api/rest/v1/workspaces/{id}).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof filescomEndpointsNested>;
