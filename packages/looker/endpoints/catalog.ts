// Generated with endpoints/operation-types.ts from Looker's OpenAPI spec:
// one entry per operation in looker-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lookerSchemaEntry } from './openapi-schema';
import { createLookerOperation as op } from './operations';

export const lookerEndpointsNested = {
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		lookml: {
			get: op('agents.lookml.get'),
		},
		search: op('agents.search'),
		update: op('agents.update'),
	},
	alertNotifications: {
		list: op('alertNotifications.list'),
		update: op('alertNotifications.update'),
	},
	alerts: {
		create: op('alerts.create'),
		delete: op('alerts.delete'),
		enqueue: op('alerts.enqueue'),
		follow: op('alerts.follow'),
		get: op('alerts.get'),
		search: op('alerts.search'),
		unfollow: op('alerts.unfollow'),
		updateAlert: op('alerts.updateAlert'),
		updateAlertField: op('alerts.updateAlertField'),
	},
	apiSpec: {
		get: op('apiSpec.get'),
	},
	artifact: {
		delete: op('artifact.delete'),
		list: op('artifact.list'),
		namespaces: {
			list: op('artifact.namespaces.list'),
		},
		purge: {
			deleteAll: op('artifact.purge.deleteAll'),
		},
		search: op('artifact.search'),
		usage: {
			get: op('artifact.usage.get'),
		},
		value: {
			get: op('artifact.value.get'),
		},
	},
	artifacts: {
		update: op('artifacts.update'),
	},
	boardItems: {
		create: op('boardItems.create'),
		delete: op('boardItems.delete'),
		get: op('boardItems.get'),
		list: op('boardItems.list'),
		update: op('boardItems.update'),
	},
	boardSections: {
		create: op('boardSections.create'),
		delete: op('boardSections.delete'),
		get: op('boardSections.get'),
		list: op('boardSections.list'),
		update: op('boardSections.update'),
	},
	boards: {
		create: op('boards.create'),
		delete: op('boards.delete'),
		get: op('boards.get'),
		list: op('boards.list'),
		search: op('boards.search'),
		update: op('boards.update'),
	},
	cloudStorage: {
		get: op('cloudStorage.get'),
		update: op('cloudStorage.update'),
	},
	colorCollections: {
		active: {
			get: op('colorCollections.active.get'),
		},
		create: op('colorCollections.create'),
		custom: {
			list: op('colorCollections.custom.list'),
		},
		default: {
			get: op('colorCollections.default.get'),
			update: op('colorCollections.default.update'),
		},
		delete: op('colorCollections.delete'),
		get: op('colorCollections.get'),
		list: op('colorCollections.list'),
		standard: {
			list: op('colorCollections.standard.list'),
		},
		update: op('colorCollections.update'),
	},
	connections: {
		columns: {
			list: op('connections.columns.list'),
		},
		connectionOverride: {
			delete: op('connections.connectionOverride.delete'),
		},
		costEstimate: {
			create: op('connections.costEstimate.create'),
		},
		create: op('connections.create'),
		databases: {
			list: op('connections.databases.list'),
		},
		delete: op('connections.delete'),
		features: {
			get: op('connections.features.get'),
		},
		get: op('connections.get'),
		list: op('connections.list'),
		schemas: {
			list: op('connections.schemas.list'),
		},
		searchColumns: {
			list: op('connections.searchColumns.list'),
		},
		tables: {
			list: op('connections.tables.list'),
		},
		test: {
			updateTestConnection: op('connections.test.updateTestConnection'),
			updateTestConnectionConfig: op(
				'connections.test.updateTestConnectionConfig',
			),
		},
		update: op('connections.update'),
	},
	content: {
		search: op('content.search'),
	},
	contentFavorite: {
		create: op('contentFavorite.create'),
		delete: op('contentFavorite.delete'),
		get: op('contentFavorite.get'),
		search: op('contentFavorite.search'),
	},
	contentMetadata: {
		get: op('contentMetadata.get'),
		list: op('contentMetadata.list'),
		update: op('contentMetadata.update'),
	},
	contentMetadataAccess: {
		create: op('contentMetadataAccess.create'),
		delete: op('contentMetadataAccess.delete'),
		list: op('contentMetadataAccess.list'),
		update: op('contentMetadataAccess.update'),
	},
	contentSummary: {
		list: op('contentSummary.list'),
	},
	contentThumbnail: {
		get: op('contentThumbnail.get'),
	},
	contentValidation: {
		get: op('contentValidation.get'),
	},
	contentView: {
		search: op('contentView.search'),
	},
	conversationalAnalytics: {
		chat: {
			create: op('conversationalAnalytics.chat.create'),
		},
	},
	conversations: {
		create: op('conversations.create'),
		delete: op('conversations.delete'),
		get: op('conversations.get'),
		messages: {
			create: op('conversations.messages.create'),
			delete: op('conversations.messages.delete'),
			get: op('conversations.messages.get'),
			list: op('conversations.messages.list'),
			update: op('conversations.messages.update'),
		},
		messagesResponses: {
			list: op('conversations.messagesResponses.list'),
		},
		search: op('conversations.search'),
		update: op('conversations.update'),
	},
	credentialsEmail: {
		search: op('credentialsEmail.search'),
	},
	customWelcomeEmailTest: {
		update: op('customWelcomeEmailTest.update'),
	},
	dashboardElements: {
		create: op('dashboardElements.create'),
		delete: op('dashboardElements.delete'),
		get: op('dashboardElements.get'),
		search: op('dashboardElements.search'),
		update: op('dashboardElements.update'),
	},
	dashboardFilterState: {
		bookmark: {
			delete: op('dashboardFilterState.bookmark.delete'),
		},
		create: op('dashboardFilterState.create'),
		get: op('dashboardFilterState.get'),
	},
	dashboardFilters: {
		create: op('dashboardFilters.create'),
		delete: op('dashboardFilters.delete'),
		get: op('dashboardFilters.get'),
		update: op('dashboardFilters.update'),
	},
	dashboardLayoutComponents: {
		get: op('dashboardLayoutComponents.get'),
		update: op('dashboardLayoutComponents.update'),
	},
	dashboardLayouts: {
		create: op('dashboardLayouts.create'),
		dashboardLayoutComponents: {
			list: op('dashboardLayouts.dashboardLayoutComponents.list'),
		},
		delete: op('dashboardLayouts.delete'),
		get: op('dashboardLayouts.get'),
		update: op('dashboardLayouts.update'),
	},
	dashboards: {
		aggregateTableLookml: {
			get: op('dashboards.aggregateTableLookml.get'),
		},
		certification: {
			update: op('dashboards.certification.update'),
		},
		copy: op('dashboards.copy'),
		create: op('dashboards.create'),
		dashboardElements: {
			list: op('dashboards.dashboardElements.list'),
		},
		dashboardFilters: {
			list: op('dashboards.dashboardFilters.list'),
		},
		dashboardLayouts: {
			list: op('dashboards.dashboardLayouts.list'),
		},
		delete: op('dashboards.delete'),
		fromLookml: {
			create: op('dashboards.fromLookml.create'),
		},
		get: op('dashboards.get'),
		images: {
			get: op('dashboards.images.get'),
		},
		import: op('dashboards.import'),
		list: op('dashboards.list'),
		lookml: {
			get: op('dashboards.lookml.get'),
			import: op('dashboards.lookml.import'),
			search: op('dashboards.lookml.search'),
		},
		lookmlCertification: {
			update: op('dashboards.lookmlCertification.update'),
		},
		move: op('dashboards.move'),
		search: op('dashboards.search'),
		sync: {
			update: op('dashboards.sync.update'),
		},
		update: op('dashboards.update'),
	},
	dataActions: {
		create: op('dataActions.create'),
		form: {
			create: op('dataActions.form.create'),
		},
	},
	datagroups: {
		get: op('datagroups.get'),
		list: op('datagroups.list'),
		update: op('datagroups.update'),
	},
	derivedTable: {
		graphModel: {
			get: op('derivedTable.graphModel.get'),
		},
		graphView: {
			get: op('derivedTable.graphView.get'),
		},
		start: {
			get: op('derivedTable.start.get'),
		},
		status: {
			get: op('derivedTable.status.get'),
		},
		stop: {
			get: op('derivedTable.stop.get'),
		},
	},
	dialectInfo: {
		list: op('dialectInfo.list'),
	},
	digestEmailSend: {
		create: op('digestEmailSend.create'),
	},
	digestEmailsEnabled: {
		get: op('digestEmailsEnabled.get'),
		update: op('digestEmailsEnabled.update'),
	},
	embed: {
		cookielessSession: {
			delete: op('embed.cookielessSession.delete'),
		},
		cookielessSessionAcquire: {
			create: op('embed.cookielessSessionAcquire.create'),
		},
		cookielessSessionGenerateTokens: {
			update: op('embed.cookielessSessionGenerateTokens.update'),
		},
		sso: {
			validate: op('embed.sso.validate'),
		},
		ssoUrl: {
			create: op('embed.ssoUrl.create'),
		},
		tokenUrlMe: {
			create: op('embed.tokenUrlMe.create'),
		},
	},
	embedConfig: {
		secrets: {
			create: op('embedConfig.secrets.create'),
			delete: op('embedConfig.secrets.delete'),
		},
	},
	externalOauthApplications: {
		create: op('externalOauthApplications.create'),
		delete: op('externalOauthApplications.delete'),
		list: op('externalOauthApplications.list'),
		update: op('externalOauthApplications.update'),
		userState: {
			create: op('externalOauthApplications.userState.create'),
		},
	},
	fetchAndParseSamlIdpMetadata: {
		create: op('fetchAndParseSamlIdpMetadata.create'),
	},
	folders: {
		ancestors: {
			list: op('folders.ancestors.list'),
		},
		children: {
			list: op('folders.children.list'),
			search: op('folders.children.search'),
		},
		create: op('folders.create'),
		dashboards: {
			list: op('folders.dashboards.list'),
		},
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		looks: {
			list: op('folders.looks.list'),
		},
		parent: {
			get: op('folders.parent.get'),
		},
		search: op('folders.search'),
		update: op('folders.update'),
	},
	goldenQueries: {
		create: op('goldenQueries.create'),
		delete: op('goldenQueries.delete'),
		update: op('goldenQueries.update'),
	},
	groups: {
		attributeValues: {
			delete: op('groups.attributeValues.delete'),
			update: op('groups.attributeValues.update'),
		},
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		groups: {
			create: op('groups.groups.create'),
			delete: op('groups.groups.delete'),
			list: op('groups.groups.list'),
		},
		list: op('groups.list'),
		search: op('groups.search'),
		searchWithHierarchy: {
			search: op('groups.searchWithHierarchy.search'),
		},
		searchWithRoles: {
			search: op('groups.searchWithRoles.search'),
		},
		update: op('groups.update'),
		users: {
			create: op('groups.users.create'),
			delete: op('groups.users.delete'),
			list: op('groups.users.list'),
		},
	},
	integrationHubs: {
		acceptLegalAgreement: {
			create: op('integrationHubs.acceptLegalAgreement.create'),
		},
		create: op('integrationHubs.create'),
		delete: op('integrationHubs.delete'),
		get: op('integrationHubs.get'),
		health: {
			get: op('integrationHubs.health.get'),
		},
		list: op('integrationHubs.list'),
		update: op('integrationHubs.update'),
	},
	integrations: {
		form: {
			create: op('integrations.form.create'),
		},
		get: op('integrations.get'),
		list: op('integrations.list'),
		test: {
			create: op('integrations.test.create'),
		},
		update: op('integrations.update'),
	},
	internal: {
		kdaAnalyze: {
			run: op('internal.kdaAnalyze.run'),
		},
	},
	internalHelpResources: {
		update: op('internalHelpResources.update'),
	},
	internalHelpResourcesContent: {
		get: op('internalHelpResourcesContent.get'),
		update: op('internalHelpResourcesContent.update'),
	},
	internalHelpResourcesEnabled: {
		get: op('internalHelpResourcesEnabled.get'),
	},
	ldapConfig: {
		get: op('ldapConfig.get'),
		testAuth: {
			update: op('ldapConfig.testAuth.update'),
		},
		testConnection: {
			update: op('ldapConfig.testConnection.update'),
		},
		testUserAuth: {
			update: op('ldapConfig.testUserAuth.update'),
		},
		testUserInfo: {
			update: op('ldapConfig.testUserInfo.update'),
		},
		update: op('ldapConfig.update'),
	},
	legacyFeatures: {
		get: op('legacyFeatures.get'),
		list: op('legacyFeatures.list'),
		update: op('legacyFeatures.update'),
	},
	locales: {
		list: op('locales.list'),
	},
	login: {
		create: op('login.create'),
	},
	lookmlModels: {
		create: op('lookmlModels.create'),
		delete: op('lookmlModels.delete'),
		explores: {
			get: op('lookmlModels.explores.get'),
		},
		get: op('lookmlModels.get'),
		list: op('lookmlModels.list'),
		update: op('lookmlModels.update'),
	},
	looks: {
		certification: {
			update: op('looks.certification.update'),
		},
		copy: op('looks.copy'),
		create: op('looks.create'),
		delete: op('looks.delete'),
		get: op('looks.get'),
		list: op('looks.list'),
		move: op('looks.move'),
		run: op('looks.run'),
		search: op('looks.search'),
		update: op('looks.update'),
	},
	mergeQueries: {
		create: op('mergeQueries.create'),
		get: op('mergeQueries.get'),
	},
	mobile: {
		device: {
			create: op('mobile.device.create'),
			delete: op('mobile.device.delete'),
			update: op('mobile.device.update'),
		},
		settings: {
			get: op('mobile.settings.get'),
		},
	},
	modelSets: {
		create: op('modelSets.create'),
		delete: op('modelSets.delete'),
		get: op('modelSets.get'),
		list: op('modelSets.list'),
		search: op('modelSets.search'),
		update: op('modelSets.update'),
	},
	models: {
		get: op('models.get'),
		viewsFieldsSuggestions: {
			get: op('models.viewsFieldsSuggestions.get'),
		},
	},
	oauthClientApps: {
		create: op('oauthClientApps.create'),
		delete: op('oauthClientApps.delete'),
		get: op('oauthClientApps.get'),
		list: op('oauthClientApps.list'),
		tokens: {
			delete: op('oauthClientApps.tokens.delete'),
		},
		update: op('oauthClientApps.update'),
		users: {
			create: op('oauthClientApps.users.create'),
			delete: op('oauthClientApps.users.delete'),
		},
	},
	oidcConfig: {
		get: op('oidcConfig.get'),
		update: op('oidcConfig.update'),
	},
	oidcTestConfigs: {
		create: op('oidcTestConfigs.create'),
		delete: op('oidcTestConfigs.delete'),
		get: op('oidcTestConfigs.get'),
	},
	parseSamlIdpMetadata: {
		create: op('parseSamlIdpMetadata.create'),
	},
	passwordConfig: {
		forcePasswordResetAtNextLoginForAllUsers: {
			update: op(
				'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update',
			),
		},
		get: op('passwordConfig.get'),
		update: op('passwordConfig.update'),
	},
	permissionSets: {
		create: op('permissionSets.create'),
		delete: op('permissionSets.delete'),
		get: op('permissionSets.get'),
		list: op('permissionSets.list'),
		search: op('permissionSets.search'),
		update: op('permissionSets.update'),
	},
	permissions: {
		list: op('permissions.list'),
	},
	primaryHomepageSections: {
		list: op('primaryHomepageSections.list'),
	},
	projects: {
		asyncDeployRefToProduction: {
			create: op('projects.asyncDeployRefToProduction.create'),
		},
		continuousIntegrationRuns: {
			cancel: op('projects.continuousIntegrationRuns.cancel'),
			create: op('projects.continuousIntegrationRuns.create'),
			get: op('projects.continuousIntegrationRuns.get'),
			search: op('projects.continuousIntegrationRuns.search'),
		},
		continuousIntegrationRunsDuplicate: {
			create: op('projects.continuousIntegrationRunsDuplicate.create'),
		},
		continuousIntegrationSuites: {
			create: op('projects.continuousIntegrationSuites.create'),
			delete: op('projects.continuousIntegrationSuites.delete'),
			get: op('projects.continuousIntegrationSuites.get'),
			list: op('projects.continuousIntegrationSuites.list'),
			update: op('projects.continuousIntegrationSuites.update'),
		},
		create: op('projects.create'),
		credential: {
			delete: op('projects.credential.delete'),
			update: op('projects.credential.update'),
		},
		credentials: {
			list: op('projects.credentials.list'),
		},
		currentWorkspace: {
			get: op('projects.currentWorkspace.get'),
		},
		deployRefToProduction: {
			deploy: op('projects.deployRefToProduction.deploy'),
		},
		deployStatus: {
			get: op('projects.deployStatus.get'),
		},
		deployToProduction: {
			deploy: op('projects.deployToProduction.deploy'),
		},
		files: {
			list: op('projects.files.list'),
		},
		filesFile: {
			get: op('projects.filesFile.get'),
		},
		get: op('projects.get'),
		getValidation: op('projects.getValidation'),
		gitBranch: {
			create: op('projects.gitBranch.create'),
			delete: op('projects.gitBranch.delete'),
			getFindGitBranch: op('projects.gitBranch.getFindGitBranch'),
			getGitBranch: op('projects.gitBranch.getGitBranch'),
			update: op('projects.gitBranch.update'),
		},
		gitBranches: {
			list: op('projects.gitBranches.list'),
		},
		gitConnectionTests: {
			list: op('projects.gitConnectionTests.list'),
			run: op('projects.gitConnectionTests.run'),
		},
		gitDeployKey: {
			create: op('projects.gitDeployKey.create'),
			get: op('projects.gitDeployKey.get'),
		},
		list: op('projects.list'),
		lookmlTests: {
			list: op('projects.lookmlTests.list'),
			run: op('projects.lookmlTests.run'),
		},
		manifest: {
			get: op('projects.manifest.get'),
		},
		manifestLockAll: {
			create: op('projects.manifestLockAll.create'),
		},
		pullFromProduction: {
			create: op('projects.pullFromProduction.create'),
		},
		pullFromRemote: {
			create: op('projects.pullFromRemote.create'),
		},
		resetToProduction: {
			reset: op('projects.resetToProduction.reset'),
		},
		resetToRemote: {
			reset: op('projects.resetToRemote.reset'),
		},
		tag: {
			create: op('projects.tag.create'),
		},
		update: op('projects.update'),
		validate: op('projects.validate'),
	},
	publicEgressIpAddresses: {
		get: op('publicEgressIpAddresses.get'),
	},
	queries: {
		create: op('queries.create'),
		get: op('queries.get'),
		modelsViews: {
			run: op('queries.modelsViews.run'),
		},
		runInlineQuery: op('queries.runInlineQuery'),
		runQuery: op('queries.runQuery'),
		slug: {
			get: op('queries.slug.get'),
		},
	},
	queryTasks: {
		create: op('queryTasks.create'),
		get: op('queryTasks.get'),
		multiResults: {
			get: op('queryTasks.multiResults.get'),
		},
		results: {
			get: op('queryTasks.results.get'),
		},
	},
	renderTasks: {
		dashboardElements: {
			create: op('renderTasks.dashboardElements.create'),
		},
		dashboards: {
			create: op('renderTasks.dashboards.create'),
		},
		get: op('renderTasks.get'),
		looks: {
			create: op('renderTasks.looks.create'),
		},
		queries: {
			create: op('renderTasks.queries.create'),
		},
		results: {
			get: op('renderTasks.results.get'),
		},
	},
	reports: {
		search: op('reports.search'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		groups: {
			list: op('roles.groups.list'),
			update: op('roles.groups.update'),
		},
		list: op('roles.list'),
		search: op('roles.search'),
		searchWithUserCount: {
			search: op('roles.searchWithUserCount.search'),
		},
		update: op('roles.update'),
		users: {
			list: op('roles.users.list'),
			update: op('roles.users.update'),
		},
	},
	runningQueries: {
		delete: op('runningQueries.delete'),
		list: op('runningQueries.list'),
	},
	samlConfig: {
		get: op('samlConfig.get'),
		update: op('samlConfig.update'),
	},
	samlTestConfigs: {
		create: op('samlTestConfigs.create'),
		delete: op('samlTestConfigs.delete'),
		get: op('samlTestConfigs.get'),
	},
	scheduledPlans: {
		create: op('scheduledPlans.create'),
		dashboard: {
			get: op('scheduledPlans.dashboard.get'),
		},
		delete: op('scheduledPlans.delete'),
		get: op('scheduledPlans.get'),
		list: op('scheduledPlans.list'),
		look: {
			get: op('scheduledPlans.look.get'),
		},
		lookmlDashboard: {
			get: op('scheduledPlans.lookmlDashboard.get'),
		},
		runOnce: {
			createScheduledPlanRunOnce: op(
				'scheduledPlans.runOnce.createScheduledPlanRunOnce',
			),
			createScheduledPlanRunOnceById: op(
				'scheduledPlans.runOnce.createScheduledPlanRunOnceById',
			),
		},
		search: op('scheduledPlans.search'),
		space: {
			get: op('scheduledPlans.space.get'),
		},
		update: op('scheduledPlans.update'),
	},
	selfServiceModels: {
		allowedConnections: {
			list: op('selfServiceModels.allowedConnections.list'),
		},
		certification: {
			update: op('selfServiceModels.certification.update'),
		},
		lookml: {
			get: op('selfServiceModels.lookml.get'),
		},
		upload: {
			create: op('selfServiceModels.upload.create'),
		},
	},
	session: {
		get: op('session.get'),
		update: op('session.update'),
	},
	sessionConfig: {
		get: op('sessionConfig.get'),
		update: op('sessionConfig.update'),
	},
	setting: {
		get: op('setting.get'),
		update: op('setting.update'),
	},
	smtpSettings: {
		create: op('smtpSettings.create'),
	},
	smtpStatus: {
		get: op('smtpStatus.get'),
	},
	sqlInterfaceQueries: {
		create: op('sqlInterfaceQueries.create'),
		metadata: {
			get: op('sqlInterfaceQueries.metadata.get'),
		},
		run: op('sqlInterfaceQueries.run'),
	},
	sqlQueries: {
		create: op('sqlQueries.create'),
		get: op('sqlQueries.get'),
		run: op('sqlQueries.run'),
	},
	sshPublicKey: {
		get: op('sshPublicKey.get'),
	},
	sshServer: {
		delete: op('sshServer.delete'),
		get: op('sshServer.get'),
		test: {
			get: op('sshServer.test.get'),
		},
		update: op('sshServer.update'),
	},
	sshServers: {
		create: op('sshServers.create'),
		list: op('sshServers.list'),
	},
	sshTunnel: {
		delete: op('sshTunnel.delete'),
		get: op('sshTunnel.get'),
		test: {
			get: op('sshTunnel.test.get'),
		},
		update: op('sshTunnel.update'),
	},
	sshTunnels: {
		create: op('sshTunnels.create'),
		list: op('sshTunnels.list'),
	},
	supportAccess: {
		allowlist: {
			create: op('supportAccess.allowlist.create'),
			delete: op('supportAccess.allowlist.delete'),
			list: op('supportAccess.allowlist.list'),
		},
		disable: {
			update: op('supportAccess.disable.update'),
		},
		enable: {
			update: op('supportAccess.enable.update'),
		},
		status: {
			get: op('supportAccess.status.get'),
		},
	},
	themes: {
		active: {
			list: op('themes.active.list'),
		},
		create: op('themes.create'),
		defaultTheme: {
			get: op('themes.defaultTheme.get'),
			update: op('themes.defaultTheme.update'),
		},
		delete: op('themes.delete'),
		get: op('themes.get'),
		list: op('themes.list'),
		search: op('themes.search'),
		themeOrDefault: {
			get: op('themes.themeOrDefault.get'),
		},
		update: op('themes.update'),
		validate: op('themes.validate'),
	},
	timezones: {
		list: op('timezones.list'),
	},
	userAttributes: {
		create: op('userAttributes.create'),
		delete: op('userAttributes.delete'),
		get: op('userAttributes.get'),
		groupValues: {
			create: op('userAttributes.groupValues.create'),
			list: op('userAttributes.groupValues.list'),
		},
		list: op('userAttributes.list'),
		update: op('userAttributes.update'),
	},
	userDbConnections: {
		delete: op('userDbConnections.delete'),
		list: op('userDbConnections.list'),
		update: op('userDbConnections.update'),
	},
	userLoginLockout: {
		delete: op('userLoginLockout.delete'),
	},
	userLoginLockouts: {
		list: op('userLoginLockouts.list'),
		search: op('userLoginLockouts.search'),
	},
	users: {
		attributeValues: {
			delete: op('users.attributeValues.delete'),
			list: op('users.attributeValues.list'),
			update: op('users.attributeValues.update'),
		},
		create: op('users.create'),
		credential: {
			get: op('users.credential.get'),
		},
		credentialsApi3: {
			create: op('users.credentialsApi3.create'),
			delete: op('users.credentialsApi3.delete'),
			get: op('users.credentialsApi3.get'),
			list: op('users.credentialsApi3.list'),
			update: op('users.credentialsApi3.update'),
		},
		credentialsEmail: {
			create: op('users.credentialsEmail.create'),
			delete: op('users.credentialsEmail.delete'),
			get: op('users.credentialsEmail.get'),
			update: op('users.credentialsEmail.update'),
		},
		credentialsEmailPasswordReset: {
			create: op('users.credentialsEmailPasswordReset.create'),
		},
		credentialsEmailSendPasswordReset: {
			create: op('users.credentialsEmailSendPasswordReset.create'),
		},
		credentialsEmbed: {
			delete: op('users.credentialsEmbed.delete'),
			get: op('users.credentialsEmbed.get'),
			list: op('users.credentialsEmbed.list'),
		},
		credentialsGoogle: {
			delete: op('users.credentialsGoogle.delete'),
			get: op('users.credentialsGoogle.get'),
		},
		credentialsLdap: {
			delete: op('users.credentialsLdap.delete'),
			get: op('users.credentialsLdap.get'),
		},
		credentialsLookerOpenid: {
			delete: op('users.credentialsLookerOpenid.delete'),
			get: op('users.credentialsLookerOpenid.get'),
		},
		credentialsOidc: {
			delete: op('users.credentialsOidc.delete'),
			get: op('users.credentialsOidc.get'),
		},
		credentialsSaml: {
			delete: op('users.credentialsSaml.delete'),
			get: op('users.credentialsSaml.get'),
		},
		credentialsTotp: {
			create: op('users.credentialsTotp.create'),
			delete: op('users.credentialsTotp.delete'),
			get: op('users.credentialsTotp.get'),
		},
		delete: op('users.delete'),
		embedUser: {
			create: op('users.embedUser.create'),
		},
		get: op('users.get'),
		list: op('users.list'),
		me: op('users.me'),
		roles: {
			list: op('users.roles.list'),
			update: op('users.roles.update'),
		},
		search: op('users.search'),
		searchNames: {
			search: op('users.searchNames.search'),
		},
		serviceAccounts: {
			create: op('users.serviceAccounts.create'),
			delete: op('users.serviceAccounts.delete'),
			update: op('users.serviceAccounts.update'),
		},
		sessions: {
			delete: op('users.sessions.delete'),
			get: op('users.sessions.get'),
			list: op('users.sessions.list'),
		},
		update: op('users.update'),
		updateEmails: {
			create: op('users.updateEmails.create'),
		},
	},
	versions: {
		get: op('versions.get'),
	},
	workforceConfig: {
		get: op('workforceConfig.get'),
		update: op('workforceConfig.update'),
	},
	workforceTestConfigs: {
		create: op('workforceTestConfigs.create'),
		delete: op('workforceTestConfigs.delete'),
		get: op('workforceTestConfigs.get'),
	},
	workspaces: {
		get: op('workspaces.get'),
		list: op('workspaces.list'),
	},
} as const;

export const lookerEndpointSchemas = {
	'agents.create': lookerSchemaEntry('agents.create'),
	'agents.delete': lookerSchemaEntry('agents.delete'),
	'agents.get': lookerSchemaEntry('agents.get'),
	'agents.lookml.get': lookerSchemaEntry('agents.lookml.get'),
	'agents.search': lookerSchemaEntry('agents.search'),
	'agents.update': lookerSchemaEntry('agents.update'),
	'alertNotifications.list': lookerSchemaEntry('alertNotifications.list'),
	'alertNotifications.update': lookerSchemaEntry('alertNotifications.update'),
	'alerts.create': lookerSchemaEntry('alerts.create'),
	'alerts.delete': lookerSchemaEntry('alerts.delete'),
	'alerts.enqueue': lookerSchemaEntry('alerts.enqueue'),
	'alerts.follow': lookerSchemaEntry('alerts.follow'),
	'alerts.get': lookerSchemaEntry('alerts.get'),
	'alerts.search': lookerSchemaEntry('alerts.search'),
	'alerts.unfollow': lookerSchemaEntry('alerts.unfollow'),
	'alerts.updateAlert': lookerSchemaEntry('alerts.updateAlert'),
	'alerts.updateAlertField': lookerSchemaEntry('alerts.updateAlertField'),
	'apiSpec.get': lookerSchemaEntry('apiSpec.get'),
	'artifact.delete': lookerSchemaEntry('artifact.delete'),
	'artifact.list': lookerSchemaEntry('artifact.list'),
	'artifact.namespaces.list': lookerSchemaEntry('artifact.namespaces.list'),
	'artifact.purge.deleteAll': lookerSchemaEntry('artifact.purge.deleteAll'),
	'artifact.search': lookerSchemaEntry('artifact.search'),
	'artifact.usage.get': lookerSchemaEntry('artifact.usage.get'),
	'artifact.value.get': lookerSchemaEntry('artifact.value.get'),
	'artifacts.update': lookerSchemaEntry('artifacts.update'),
	'boardItems.create': lookerSchemaEntry('boardItems.create'),
	'boardItems.delete': lookerSchemaEntry('boardItems.delete'),
	'boardItems.get': lookerSchemaEntry('boardItems.get'),
	'boardItems.list': lookerSchemaEntry('boardItems.list'),
	'boardItems.update': lookerSchemaEntry('boardItems.update'),
	'boardSections.create': lookerSchemaEntry('boardSections.create'),
	'boardSections.delete': lookerSchemaEntry('boardSections.delete'),
	'boardSections.get': lookerSchemaEntry('boardSections.get'),
	'boardSections.list': lookerSchemaEntry('boardSections.list'),
	'boardSections.update': lookerSchemaEntry('boardSections.update'),
	'boards.create': lookerSchemaEntry('boards.create'),
	'boards.delete': lookerSchemaEntry('boards.delete'),
	'boards.get': lookerSchemaEntry('boards.get'),
	'boards.list': lookerSchemaEntry('boards.list'),
	'boards.search': lookerSchemaEntry('boards.search'),
	'boards.update': lookerSchemaEntry('boards.update'),
	'cloudStorage.get': lookerSchemaEntry('cloudStorage.get'),
	'cloudStorage.update': lookerSchemaEntry('cloudStorage.update'),
	'colorCollections.active.get': lookerSchemaEntry(
		'colorCollections.active.get',
	),
	'colorCollections.create': lookerSchemaEntry('colorCollections.create'),
	'colorCollections.custom.list': lookerSchemaEntry(
		'colorCollections.custom.list',
	),
	'colorCollections.default.get': lookerSchemaEntry(
		'colorCollections.default.get',
	),
	'colorCollections.default.update': lookerSchemaEntry(
		'colorCollections.default.update',
	),
	'colorCollections.delete': lookerSchemaEntry('colorCollections.delete'),
	'colorCollections.get': lookerSchemaEntry('colorCollections.get'),
	'colorCollections.list': lookerSchemaEntry('colorCollections.list'),
	'colorCollections.standard.list': lookerSchemaEntry(
		'colorCollections.standard.list',
	),
	'colorCollections.update': lookerSchemaEntry('colorCollections.update'),
	'connections.columns.list': lookerSchemaEntry('connections.columns.list'),
	'connections.connectionOverride.delete': lookerSchemaEntry(
		'connections.connectionOverride.delete',
	),
	'connections.costEstimate.create': lookerSchemaEntry(
		'connections.costEstimate.create',
	),
	'connections.create': lookerSchemaEntry('connections.create'),
	'connections.databases.list': lookerSchemaEntry('connections.databases.list'),
	'connections.delete': lookerSchemaEntry('connections.delete'),
	'connections.features.get': lookerSchemaEntry('connections.features.get'),
	'connections.get': lookerSchemaEntry('connections.get'),
	'connections.list': lookerSchemaEntry('connections.list'),
	'connections.schemas.list': lookerSchemaEntry('connections.schemas.list'),
	'connections.searchColumns.list': lookerSchemaEntry(
		'connections.searchColumns.list',
	),
	'connections.tables.list': lookerSchemaEntry('connections.tables.list'),
	'connections.test.updateTestConnection': lookerSchemaEntry(
		'connections.test.updateTestConnection',
	),
	'connections.test.updateTestConnectionConfig': lookerSchemaEntry(
		'connections.test.updateTestConnectionConfig',
	),
	'connections.update': lookerSchemaEntry('connections.update'),
	'content.search': lookerSchemaEntry('content.search'),
	'contentFavorite.create': lookerSchemaEntry('contentFavorite.create'),
	'contentFavorite.delete': lookerSchemaEntry('contentFavorite.delete'),
	'contentFavorite.get': lookerSchemaEntry('contentFavorite.get'),
	'contentFavorite.search': lookerSchemaEntry('contentFavorite.search'),
	'contentMetadata.get': lookerSchemaEntry('contentMetadata.get'),
	'contentMetadata.list': lookerSchemaEntry('contentMetadata.list'),
	'contentMetadata.update': lookerSchemaEntry('contentMetadata.update'),
	'contentMetadataAccess.create': lookerSchemaEntry(
		'contentMetadataAccess.create',
	),
	'contentMetadataAccess.delete': lookerSchemaEntry(
		'contentMetadataAccess.delete',
	),
	'contentMetadataAccess.list': lookerSchemaEntry('contentMetadataAccess.list'),
	'contentMetadataAccess.update': lookerSchemaEntry(
		'contentMetadataAccess.update',
	),
	'contentSummary.list': lookerSchemaEntry('contentSummary.list'),
	'contentThumbnail.get': lookerSchemaEntry('contentThumbnail.get'),
	'contentValidation.get': lookerSchemaEntry('contentValidation.get'),
	'contentView.search': lookerSchemaEntry('contentView.search'),
	'conversationalAnalytics.chat.create': lookerSchemaEntry(
		'conversationalAnalytics.chat.create',
	),
	'conversations.create': lookerSchemaEntry('conversations.create'),
	'conversations.delete': lookerSchemaEntry('conversations.delete'),
	'conversations.get': lookerSchemaEntry('conversations.get'),
	'conversations.messages.create': lookerSchemaEntry(
		'conversations.messages.create',
	),
	'conversations.messages.delete': lookerSchemaEntry(
		'conversations.messages.delete',
	),
	'conversations.messages.get': lookerSchemaEntry('conversations.messages.get'),
	'conversations.messages.list': lookerSchemaEntry(
		'conversations.messages.list',
	),
	'conversations.messages.update': lookerSchemaEntry(
		'conversations.messages.update',
	),
	'conversations.messagesResponses.list': lookerSchemaEntry(
		'conversations.messagesResponses.list',
	),
	'conversations.search': lookerSchemaEntry('conversations.search'),
	'conversations.update': lookerSchemaEntry('conversations.update'),
	'credentialsEmail.search': lookerSchemaEntry('credentialsEmail.search'),
	'customWelcomeEmailTest.update': lookerSchemaEntry(
		'customWelcomeEmailTest.update',
	),
	'dashboardElements.create': lookerSchemaEntry('dashboardElements.create'),
	'dashboardElements.delete': lookerSchemaEntry('dashboardElements.delete'),
	'dashboardElements.get': lookerSchemaEntry('dashboardElements.get'),
	'dashboardElements.search': lookerSchemaEntry('dashboardElements.search'),
	'dashboardElements.update': lookerSchemaEntry('dashboardElements.update'),
	'dashboardFilterState.bookmark.delete': lookerSchemaEntry(
		'dashboardFilterState.bookmark.delete',
	),
	'dashboardFilterState.create': lookerSchemaEntry(
		'dashboardFilterState.create',
	),
	'dashboardFilterState.get': lookerSchemaEntry('dashboardFilterState.get'),
	'dashboardFilters.create': lookerSchemaEntry('dashboardFilters.create'),
	'dashboardFilters.delete': lookerSchemaEntry('dashboardFilters.delete'),
	'dashboardFilters.get': lookerSchemaEntry('dashboardFilters.get'),
	'dashboardFilters.update': lookerSchemaEntry('dashboardFilters.update'),
	'dashboardLayoutComponents.get': lookerSchemaEntry(
		'dashboardLayoutComponents.get',
	),
	'dashboardLayoutComponents.update': lookerSchemaEntry(
		'dashboardLayoutComponents.update',
	),
	'dashboardLayouts.create': lookerSchemaEntry('dashboardLayouts.create'),
	'dashboardLayouts.dashboardLayoutComponents.list': lookerSchemaEntry(
		'dashboardLayouts.dashboardLayoutComponents.list',
	),
	'dashboardLayouts.delete': lookerSchemaEntry('dashboardLayouts.delete'),
	'dashboardLayouts.get': lookerSchemaEntry('dashboardLayouts.get'),
	'dashboardLayouts.update': lookerSchemaEntry('dashboardLayouts.update'),
	'dashboards.aggregateTableLookml.get': lookerSchemaEntry(
		'dashboards.aggregateTableLookml.get',
	),
	'dashboards.certification.update': lookerSchemaEntry(
		'dashboards.certification.update',
	),
	'dashboards.copy': lookerSchemaEntry('dashboards.copy'),
	'dashboards.create': lookerSchemaEntry('dashboards.create'),
	'dashboards.dashboardElements.list': lookerSchemaEntry(
		'dashboards.dashboardElements.list',
	),
	'dashboards.dashboardFilters.list': lookerSchemaEntry(
		'dashboards.dashboardFilters.list',
	),
	'dashboards.dashboardLayouts.list': lookerSchemaEntry(
		'dashboards.dashboardLayouts.list',
	),
	'dashboards.delete': lookerSchemaEntry('dashboards.delete'),
	'dashboards.fromLookml.create': lookerSchemaEntry(
		'dashboards.fromLookml.create',
	),
	'dashboards.get': lookerSchemaEntry('dashboards.get'),
	'dashboards.images.get': lookerSchemaEntry('dashboards.images.get'),
	'dashboards.import': lookerSchemaEntry('dashboards.import'),
	'dashboards.list': lookerSchemaEntry('dashboards.list'),
	'dashboards.lookml.get': lookerSchemaEntry('dashboards.lookml.get'),
	'dashboards.lookml.import': lookerSchemaEntry('dashboards.lookml.import'),
	'dashboards.lookml.search': lookerSchemaEntry('dashboards.lookml.search'),
	'dashboards.lookmlCertification.update': lookerSchemaEntry(
		'dashboards.lookmlCertification.update',
	),
	'dashboards.move': lookerSchemaEntry('dashboards.move'),
	'dashboards.search': lookerSchemaEntry('dashboards.search'),
	'dashboards.sync.update': lookerSchemaEntry('dashboards.sync.update'),
	'dashboards.update': lookerSchemaEntry('dashboards.update'),
	'dataActions.create': lookerSchemaEntry('dataActions.create'),
	'dataActions.form.create': lookerSchemaEntry('dataActions.form.create'),
	'datagroups.get': lookerSchemaEntry('datagroups.get'),
	'datagroups.list': lookerSchemaEntry('datagroups.list'),
	'datagroups.update': lookerSchemaEntry('datagroups.update'),
	'derivedTable.graphModel.get': lookerSchemaEntry(
		'derivedTable.graphModel.get',
	),
	'derivedTable.graphView.get': lookerSchemaEntry('derivedTable.graphView.get'),
	'derivedTable.start.get': lookerSchemaEntry('derivedTable.start.get'),
	'derivedTable.status.get': lookerSchemaEntry('derivedTable.status.get'),
	'derivedTable.stop.get': lookerSchemaEntry('derivedTable.stop.get'),
	'dialectInfo.list': lookerSchemaEntry('dialectInfo.list'),
	'digestEmailSend.create': lookerSchemaEntry('digestEmailSend.create'),
	'digestEmailsEnabled.get': lookerSchemaEntry('digestEmailsEnabled.get'),
	'digestEmailsEnabled.update': lookerSchemaEntry('digestEmailsEnabled.update'),
	'embed.cookielessSession.delete': lookerSchemaEntry(
		'embed.cookielessSession.delete',
	),
	'embed.cookielessSessionAcquire.create': lookerSchemaEntry(
		'embed.cookielessSessionAcquire.create',
	),
	'embed.cookielessSessionGenerateTokens.update': lookerSchemaEntry(
		'embed.cookielessSessionGenerateTokens.update',
	),
	'embed.sso.validate': lookerSchemaEntry('embed.sso.validate'),
	'embed.ssoUrl.create': lookerSchemaEntry('embed.ssoUrl.create'),
	'embed.tokenUrlMe.create': lookerSchemaEntry('embed.tokenUrlMe.create'),
	'embedConfig.secrets.create': lookerSchemaEntry('embedConfig.secrets.create'),
	'embedConfig.secrets.delete': lookerSchemaEntry('embedConfig.secrets.delete'),
	'externalOauthApplications.create': lookerSchemaEntry(
		'externalOauthApplications.create',
	),
	'externalOauthApplications.delete': lookerSchemaEntry(
		'externalOauthApplications.delete',
	),
	'externalOauthApplications.list': lookerSchemaEntry(
		'externalOauthApplications.list',
	),
	'externalOauthApplications.update': lookerSchemaEntry(
		'externalOauthApplications.update',
	),
	'externalOauthApplications.userState.create': lookerSchemaEntry(
		'externalOauthApplications.userState.create',
	),
	'fetchAndParseSamlIdpMetadata.create': lookerSchemaEntry(
		'fetchAndParseSamlIdpMetadata.create',
	),
	'folders.ancestors.list': lookerSchemaEntry('folders.ancestors.list'),
	'folders.children.list': lookerSchemaEntry('folders.children.list'),
	'folders.children.search': lookerSchemaEntry('folders.children.search'),
	'folders.create': lookerSchemaEntry('folders.create'),
	'folders.dashboards.list': lookerSchemaEntry('folders.dashboards.list'),
	'folders.delete': lookerSchemaEntry('folders.delete'),
	'folders.get': lookerSchemaEntry('folders.get'),
	'folders.list': lookerSchemaEntry('folders.list'),
	'folders.looks.list': lookerSchemaEntry('folders.looks.list'),
	'folders.parent.get': lookerSchemaEntry('folders.parent.get'),
	'folders.search': lookerSchemaEntry('folders.search'),
	'folders.update': lookerSchemaEntry('folders.update'),
	'goldenQueries.create': lookerSchemaEntry('goldenQueries.create'),
	'goldenQueries.delete': lookerSchemaEntry('goldenQueries.delete'),
	'goldenQueries.update': lookerSchemaEntry('goldenQueries.update'),
	'groups.attributeValues.delete': lookerSchemaEntry(
		'groups.attributeValues.delete',
	),
	'groups.attributeValues.update': lookerSchemaEntry(
		'groups.attributeValues.update',
	),
	'groups.create': lookerSchemaEntry('groups.create'),
	'groups.delete': lookerSchemaEntry('groups.delete'),
	'groups.get': lookerSchemaEntry('groups.get'),
	'groups.groups.create': lookerSchemaEntry('groups.groups.create'),
	'groups.groups.delete': lookerSchemaEntry('groups.groups.delete'),
	'groups.groups.list': lookerSchemaEntry('groups.groups.list'),
	'groups.list': lookerSchemaEntry('groups.list'),
	'groups.search': lookerSchemaEntry('groups.search'),
	'groups.searchWithHierarchy.search': lookerSchemaEntry(
		'groups.searchWithHierarchy.search',
	),
	'groups.searchWithRoles.search': lookerSchemaEntry(
		'groups.searchWithRoles.search',
	),
	'groups.update': lookerSchemaEntry('groups.update'),
	'groups.users.create': lookerSchemaEntry('groups.users.create'),
	'groups.users.delete': lookerSchemaEntry('groups.users.delete'),
	'groups.users.list': lookerSchemaEntry('groups.users.list'),
	'integrationHubs.acceptLegalAgreement.create': lookerSchemaEntry(
		'integrationHubs.acceptLegalAgreement.create',
	),
	'integrationHubs.create': lookerSchemaEntry('integrationHubs.create'),
	'integrationHubs.delete': lookerSchemaEntry('integrationHubs.delete'),
	'integrationHubs.get': lookerSchemaEntry('integrationHubs.get'),
	'integrationHubs.health.get': lookerSchemaEntry('integrationHubs.health.get'),
	'integrationHubs.list': lookerSchemaEntry('integrationHubs.list'),
	'integrationHubs.update': lookerSchemaEntry('integrationHubs.update'),
	'integrations.form.create': lookerSchemaEntry('integrations.form.create'),
	'integrations.get': lookerSchemaEntry('integrations.get'),
	'integrations.list': lookerSchemaEntry('integrations.list'),
	'integrations.test.create': lookerSchemaEntry('integrations.test.create'),
	'integrations.update': lookerSchemaEntry('integrations.update'),
	'internal.kdaAnalyze.run': lookerSchemaEntry('internal.kdaAnalyze.run'),
	'internalHelpResources.update': lookerSchemaEntry(
		'internalHelpResources.update',
	),
	'internalHelpResourcesContent.get': lookerSchemaEntry(
		'internalHelpResourcesContent.get',
	),
	'internalHelpResourcesContent.update': lookerSchemaEntry(
		'internalHelpResourcesContent.update',
	),
	'internalHelpResourcesEnabled.get': lookerSchemaEntry(
		'internalHelpResourcesEnabled.get',
	),
	'ldapConfig.get': lookerSchemaEntry('ldapConfig.get'),
	'ldapConfig.testAuth.update': lookerSchemaEntry('ldapConfig.testAuth.update'),
	'ldapConfig.testConnection.update': lookerSchemaEntry(
		'ldapConfig.testConnection.update',
	),
	'ldapConfig.testUserAuth.update': lookerSchemaEntry(
		'ldapConfig.testUserAuth.update',
	),
	'ldapConfig.testUserInfo.update': lookerSchemaEntry(
		'ldapConfig.testUserInfo.update',
	),
	'ldapConfig.update': lookerSchemaEntry('ldapConfig.update'),
	'legacyFeatures.get': lookerSchemaEntry('legacyFeatures.get'),
	'legacyFeatures.list': lookerSchemaEntry('legacyFeatures.list'),
	'legacyFeatures.update': lookerSchemaEntry('legacyFeatures.update'),
	'locales.list': lookerSchemaEntry('locales.list'),
	'login.create': lookerSchemaEntry('login.create'),
	'lookmlModels.create': lookerSchemaEntry('lookmlModels.create'),
	'lookmlModels.delete': lookerSchemaEntry('lookmlModels.delete'),
	'lookmlModels.explores.get': lookerSchemaEntry('lookmlModels.explores.get'),
	'lookmlModels.get': lookerSchemaEntry('lookmlModels.get'),
	'lookmlModels.list': lookerSchemaEntry('lookmlModels.list'),
	'lookmlModels.update': lookerSchemaEntry('lookmlModels.update'),
	'looks.certification.update': lookerSchemaEntry('looks.certification.update'),
	'looks.copy': lookerSchemaEntry('looks.copy'),
	'looks.create': lookerSchemaEntry('looks.create'),
	'looks.delete': lookerSchemaEntry('looks.delete'),
	'looks.get': lookerSchemaEntry('looks.get'),
	'looks.list': lookerSchemaEntry('looks.list'),
	'looks.move': lookerSchemaEntry('looks.move'),
	'looks.run': lookerSchemaEntry('looks.run'),
	'looks.search': lookerSchemaEntry('looks.search'),
	'looks.update': lookerSchemaEntry('looks.update'),
	'mergeQueries.create': lookerSchemaEntry('mergeQueries.create'),
	'mergeQueries.get': lookerSchemaEntry('mergeQueries.get'),
	'mobile.device.create': lookerSchemaEntry('mobile.device.create'),
	'mobile.device.delete': lookerSchemaEntry('mobile.device.delete'),
	'mobile.device.update': lookerSchemaEntry('mobile.device.update'),
	'mobile.settings.get': lookerSchemaEntry('mobile.settings.get'),
	'modelSets.create': lookerSchemaEntry('modelSets.create'),
	'modelSets.delete': lookerSchemaEntry('modelSets.delete'),
	'modelSets.get': lookerSchemaEntry('modelSets.get'),
	'modelSets.list': lookerSchemaEntry('modelSets.list'),
	'modelSets.search': lookerSchemaEntry('modelSets.search'),
	'modelSets.update': lookerSchemaEntry('modelSets.update'),
	'models.get': lookerSchemaEntry('models.get'),
	'models.viewsFieldsSuggestions.get': lookerSchemaEntry(
		'models.viewsFieldsSuggestions.get',
	),
	'oauthClientApps.create': lookerSchemaEntry('oauthClientApps.create'),
	'oauthClientApps.delete': lookerSchemaEntry('oauthClientApps.delete'),
	'oauthClientApps.get': lookerSchemaEntry('oauthClientApps.get'),
	'oauthClientApps.list': lookerSchemaEntry('oauthClientApps.list'),
	'oauthClientApps.tokens.delete': lookerSchemaEntry(
		'oauthClientApps.tokens.delete',
	),
	'oauthClientApps.update': lookerSchemaEntry('oauthClientApps.update'),
	'oauthClientApps.users.create': lookerSchemaEntry(
		'oauthClientApps.users.create',
	),
	'oauthClientApps.users.delete': lookerSchemaEntry(
		'oauthClientApps.users.delete',
	),
	'oidcConfig.get': lookerSchemaEntry('oidcConfig.get'),
	'oidcConfig.update': lookerSchemaEntry('oidcConfig.update'),
	'oidcTestConfigs.create': lookerSchemaEntry('oidcTestConfigs.create'),
	'oidcTestConfigs.delete': lookerSchemaEntry('oidcTestConfigs.delete'),
	'oidcTestConfigs.get': lookerSchemaEntry('oidcTestConfigs.get'),
	'parseSamlIdpMetadata.create': lookerSchemaEntry(
		'parseSamlIdpMetadata.create',
	),
	'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update':
		lookerSchemaEntry(
			'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update',
		),
	'passwordConfig.get': lookerSchemaEntry('passwordConfig.get'),
	'passwordConfig.update': lookerSchemaEntry('passwordConfig.update'),
	'permissionSets.create': lookerSchemaEntry('permissionSets.create'),
	'permissionSets.delete': lookerSchemaEntry('permissionSets.delete'),
	'permissionSets.get': lookerSchemaEntry('permissionSets.get'),
	'permissionSets.list': lookerSchemaEntry('permissionSets.list'),
	'permissionSets.search': lookerSchemaEntry('permissionSets.search'),
	'permissionSets.update': lookerSchemaEntry('permissionSets.update'),
	'permissions.list': lookerSchemaEntry('permissions.list'),
	'primaryHomepageSections.list': lookerSchemaEntry(
		'primaryHomepageSections.list',
	),
	'projects.asyncDeployRefToProduction.create': lookerSchemaEntry(
		'projects.asyncDeployRefToProduction.create',
	),
	'projects.continuousIntegrationRuns.cancel': lookerSchemaEntry(
		'projects.continuousIntegrationRuns.cancel',
	),
	'projects.continuousIntegrationRuns.create': lookerSchemaEntry(
		'projects.continuousIntegrationRuns.create',
	),
	'projects.continuousIntegrationRuns.get': lookerSchemaEntry(
		'projects.continuousIntegrationRuns.get',
	),
	'projects.continuousIntegrationRuns.search': lookerSchemaEntry(
		'projects.continuousIntegrationRuns.search',
	),
	'projects.continuousIntegrationRunsDuplicate.create': lookerSchemaEntry(
		'projects.continuousIntegrationRunsDuplicate.create',
	),
	'projects.continuousIntegrationSuites.create': lookerSchemaEntry(
		'projects.continuousIntegrationSuites.create',
	),
	'projects.continuousIntegrationSuites.delete': lookerSchemaEntry(
		'projects.continuousIntegrationSuites.delete',
	),
	'projects.continuousIntegrationSuites.get': lookerSchemaEntry(
		'projects.continuousIntegrationSuites.get',
	),
	'projects.continuousIntegrationSuites.list': lookerSchemaEntry(
		'projects.continuousIntegrationSuites.list',
	),
	'projects.continuousIntegrationSuites.update': lookerSchemaEntry(
		'projects.continuousIntegrationSuites.update',
	),
	'projects.create': lookerSchemaEntry('projects.create'),
	'projects.credential.delete': lookerSchemaEntry('projects.credential.delete'),
	'projects.credential.update': lookerSchemaEntry('projects.credential.update'),
	'projects.credentials.list': lookerSchemaEntry('projects.credentials.list'),
	'projects.currentWorkspace.get': lookerSchemaEntry(
		'projects.currentWorkspace.get',
	),
	'projects.deployRefToProduction.deploy': lookerSchemaEntry(
		'projects.deployRefToProduction.deploy',
	),
	'projects.deployStatus.get': lookerSchemaEntry('projects.deployStatus.get'),
	'projects.deployToProduction.deploy': lookerSchemaEntry(
		'projects.deployToProduction.deploy',
	),
	'projects.files.list': lookerSchemaEntry('projects.files.list'),
	'projects.filesFile.get': lookerSchemaEntry('projects.filesFile.get'),
	'projects.get': lookerSchemaEntry('projects.get'),
	'projects.getValidation': lookerSchemaEntry('projects.getValidation'),
	'projects.gitBranch.create': lookerSchemaEntry('projects.gitBranch.create'),
	'projects.gitBranch.delete': lookerSchemaEntry('projects.gitBranch.delete'),
	'projects.gitBranch.getFindGitBranch': lookerSchemaEntry(
		'projects.gitBranch.getFindGitBranch',
	),
	'projects.gitBranch.getGitBranch': lookerSchemaEntry(
		'projects.gitBranch.getGitBranch',
	),
	'projects.gitBranch.update': lookerSchemaEntry('projects.gitBranch.update'),
	'projects.gitBranches.list': lookerSchemaEntry('projects.gitBranches.list'),
	'projects.gitConnectionTests.list': lookerSchemaEntry(
		'projects.gitConnectionTests.list',
	),
	'projects.gitConnectionTests.run': lookerSchemaEntry(
		'projects.gitConnectionTests.run',
	),
	'projects.gitDeployKey.create': lookerSchemaEntry(
		'projects.gitDeployKey.create',
	),
	'projects.gitDeployKey.get': lookerSchemaEntry('projects.gitDeployKey.get'),
	'projects.list': lookerSchemaEntry('projects.list'),
	'projects.lookmlTests.list': lookerSchemaEntry('projects.lookmlTests.list'),
	'projects.lookmlTests.run': lookerSchemaEntry('projects.lookmlTests.run'),
	'projects.manifest.get': lookerSchemaEntry('projects.manifest.get'),
	'projects.manifestLockAll.create': lookerSchemaEntry(
		'projects.manifestLockAll.create',
	),
	'projects.pullFromProduction.create': lookerSchemaEntry(
		'projects.pullFromProduction.create',
	),
	'projects.pullFromRemote.create': lookerSchemaEntry(
		'projects.pullFromRemote.create',
	),
	'projects.resetToProduction.reset': lookerSchemaEntry(
		'projects.resetToProduction.reset',
	),
	'projects.resetToRemote.reset': lookerSchemaEntry(
		'projects.resetToRemote.reset',
	),
	'projects.tag.create': lookerSchemaEntry('projects.tag.create'),
	'projects.update': lookerSchemaEntry('projects.update'),
	'projects.validate': lookerSchemaEntry('projects.validate'),
	'publicEgressIpAddresses.get': lookerSchemaEntry(
		'publicEgressIpAddresses.get',
	),
	'queries.create': lookerSchemaEntry('queries.create'),
	'queries.get': lookerSchemaEntry('queries.get'),
	'queries.modelsViews.run': lookerSchemaEntry('queries.modelsViews.run'),
	'queries.runInlineQuery': lookerSchemaEntry('queries.runInlineQuery'),
	'queries.runQuery': lookerSchemaEntry('queries.runQuery'),
	'queries.slug.get': lookerSchemaEntry('queries.slug.get'),
	'queryTasks.create': lookerSchemaEntry('queryTasks.create'),
	'queryTasks.get': lookerSchemaEntry('queryTasks.get'),
	'queryTasks.multiResults.get': lookerSchemaEntry(
		'queryTasks.multiResults.get',
	),
	'queryTasks.results.get': lookerSchemaEntry('queryTasks.results.get'),
	'renderTasks.dashboardElements.create': lookerSchemaEntry(
		'renderTasks.dashboardElements.create',
	),
	'renderTasks.dashboards.create': lookerSchemaEntry(
		'renderTasks.dashboards.create',
	),
	'renderTasks.get': lookerSchemaEntry('renderTasks.get'),
	'renderTasks.looks.create': lookerSchemaEntry('renderTasks.looks.create'),
	'renderTasks.queries.create': lookerSchemaEntry('renderTasks.queries.create'),
	'renderTasks.results.get': lookerSchemaEntry('renderTasks.results.get'),
	'reports.search': lookerSchemaEntry('reports.search'),
	'roles.create': lookerSchemaEntry('roles.create'),
	'roles.delete': lookerSchemaEntry('roles.delete'),
	'roles.get': lookerSchemaEntry('roles.get'),
	'roles.groups.list': lookerSchemaEntry('roles.groups.list'),
	'roles.groups.update': lookerSchemaEntry('roles.groups.update'),
	'roles.list': lookerSchemaEntry('roles.list'),
	'roles.search': lookerSchemaEntry('roles.search'),
	'roles.searchWithUserCount.search': lookerSchemaEntry(
		'roles.searchWithUserCount.search',
	),
	'roles.update': lookerSchemaEntry('roles.update'),
	'roles.users.list': lookerSchemaEntry('roles.users.list'),
	'roles.users.update': lookerSchemaEntry('roles.users.update'),
	'runningQueries.delete': lookerSchemaEntry('runningQueries.delete'),
	'runningQueries.list': lookerSchemaEntry('runningQueries.list'),
	'samlConfig.get': lookerSchemaEntry('samlConfig.get'),
	'samlConfig.update': lookerSchemaEntry('samlConfig.update'),
	'samlTestConfigs.create': lookerSchemaEntry('samlTestConfigs.create'),
	'samlTestConfigs.delete': lookerSchemaEntry('samlTestConfigs.delete'),
	'samlTestConfigs.get': lookerSchemaEntry('samlTestConfigs.get'),
	'scheduledPlans.create': lookerSchemaEntry('scheduledPlans.create'),
	'scheduledPlans.dashboard.get': lookerSchemaEntry(
		'scheduledPlans.dashboard.get',
	),
	'scheduledPlans.delete': lookerSchemaEntry('scheduledPlans.delete'),
	'scheduledPlans.get': lookerSchemaEntry('scheduledPlans.get'),
	'scheduledPlans.list': lookerSchemaEntry('scheduledPlans.list'),
	'scheduledPlans.look.get': lookerSchemaEntry('scheduledPlans.look.get'),
	'scheduledPlans.lookmlDashboard.get': lookerSchemaEntry(
		'scheduledPlans.lookmlDashboard.get',
	),
	'scheduledPlans.runOnce.createScheduledPlanRunOnce': lookerSchemaEntry(
		'scheduledPlans.runOnce.createScheduledPlanRunOnce',
	),
	'scheduledPlans.runOnce.createScheduledPlanRunOnceById': lookerSchemaEntry(
		'scheduledPlans.runOnce.createScheduledPlanRunOnceById',
	),
	'scheduledPlans.search': lookerSchemaEntry('scheduledPlans.search'),
	'scheduledPlans.space.get': lookerSchemaEntry('scheduledPlans.space.get'),
	'scheduledPlans.update': lookerSchemaEntry('scheduledPlans.update'),
	'selfServiceModels.allowedConnections.list': lookerSchemaEntry(
		'selfServiceModels.allowedConnections.list',
	),
	'selfServiceModels.certification.update': lookerSchemaEntry(
		'selfServiceModels.certification.update',
	),
	'selfServiceModels.lookml.get': lookerSchemaEntry(
		'selfServiceModels.lookml.get',
	),
	'selfServiceModels.upload.create': lookerSchemaEntry(
		'selfServiceModels.upload.create',
	),
	'session.get': lookerSchemaEntry('session.get'),
	'session.update': lookerSchemaEntry('session.update'),
	'sessionConfig.get': lookerSchemaEntry('sessionConfig.get'),
	'sessionConfig.update': lookerSchemaEntry('sessionConfig.update'),
	'setting.get': lookerSchemaEntry('setting.get'),
	'setting.update': lookerSchemaEntry('setting.update'),
	'smtpSettings.create': lookerSchemaEntry('smtpSettings.create'),
	'smtpStatus.get': lookerSchemaEntry('smtpStatus.get'),
	'sqlInterfaceQueries.create': lookerSchemaEntry('sqlInterfaceQueries.create'),
	'sqlInterfaceQueries.metadata.get': lookerSchemaEntry(
		'sqlInterfaceQueries.metadata.get',
	),
	'sqlInterfaceQueries.run': lookerSchemaEntry('sqlInterfaceQueries.run'),
	'sqlQueries.create': lookerSchemaEntry('sqlQueries.create'),
	'sqlQueries.get': lookerSchemaEntry('sqlQueries.get'),
	'sqlQueries.run': lookerSchemaEntry('sqlQueries.run'),
	'sshPublicKey.get': lookerSchemaEntry('sshPublicKey.get'),
	'sshServer.delete': lookerSchemaEntry('sshServer.delete'),
	'sshServer.get': lookerSchemaEntry('sshServer.get'),
	'sshServer.test.get': lookerSchemaEntry('sshServer.test.get'),
	'sshServer.update': lookerSchemaEntry('sshServer.update'),
	'sshServers.create': lookerSchemaEntry('sshServers.create'),
	'sshServers.list': lookerSchemaEntry('sshServers.list'),
	'sshTunnel.delete': lookerSchemaEntry('sshTunnel.delete'),
	'sshTunnel.get': lookerSchemaEntry('sshTunnel.get'),
	'sshTunnel.test.get': lookerSchemaEntry('sshTunnel.test.get'),
	'sshTunnel.update': lookerSchemaEntry('sshTunnel.update'),
	'sshTunnels.create': lookerSchemaEntry('sshTunnels.create'),
	'sshTunnels.list': lookerSchemaEntry('sshTunnels.list'),
	'supportAccess.allowlist.create': lookerSchemaEntry(
		'supportAccess.allowlist.create',
	),
	'supportAccess.allowlist.delete': lookerSchemaEntry(
		'supportAccess.allowlist.delete',
	),
	'supportAccess.allowlist.list': lookerSchemaEntry(
		'supportAccess.allowlist.list',
	),
	'supportAccess.disable.update': lookerSchemaEntry(
		'supportAccess.disable.update',
	),
	'supportAccess.enable.update': lookerSchemaEntry(
		'supportAccess.enable.update',
	),
	'supportAccess.status.get': lookerSchemaEntry('supportAccess.status.get'),
	'themes.active.list': lookerSchemaEntry('themes.active.list'),
	'themes.create': lookerSchemaEntry('themes.create'),
	'themes.defaultTheme.get': lookerSchemaEntry('themes.defaultTheme.get'),
	'themes.defaultTheme.update': lookerSchemaEntry('themes.defaultTheme.update'),
	'themes.delete': lookerSchemaEntry('themes.delete'),
	'themes.get': lookerSchemaEntry('themes.get'),
	'themes.list': lookerSchemaEntry('themes.list'),
	'themes.search': lookerSchemaEntry('themes.search'),
	'themes.themeOrDefault.get': lookerSchemaEntry('themes.themeOrDefault.get'),
	'themes.update': lookerSchemaEntry('themes.update'),
	'themes.validate': lookerSchemaEntry('themes.validate'),
	'timezones.list': lookerSchemaEntry('timezones.list'),
	'userAttributes.create': lookerSchemaEntry('userAttributes.create'),
	'userAttributes.delete': lookerSchemaEntry('userAttributes.delete'),
	'userAttributes.get': lookerSchemaEntry('userAttributes.get'),
	'userAttributes.groupValues.create': lookerSchemaEntry(
		'userAttributes.groupValues.create',
	),
	'userAttributes.groupValues.list': lookerSchemaEntry(
		'userAttributes.groupValues.list',
	),
	'userAttributes.list': lookerSchemaEntry('userAttributes.list'),
	'userAttributes.update': lookerSchemaEntry('userAttributes.update'),
	'userDbConnections.delete': lookerSchemaEntry('userDbConnections.delete'),
	'userDbConnections.list': lookerSchemaEntry('userDbConnections.list'),
	'userDbConnections.update': lookerSchemaEntry('userDbConnections.update'),
	'userLoginLockout.delete': lookerSchemaEntry('userLoginLockout.delete'),
	'userLoginLockouts.list': lookerSchemaEntry('userLoginLockouts.list'),
	'userLoginLockouts.search': lookerSchemaEntry('userLoginLockouts.search'),
	'users.attributeValues.delete': lookerSchemaEntry(
		'users.attributeValues.delete',
	),
	'users.attributeValues.list': lookerSchemaEntry('users.attributeValues.list'),
	'users.attributeValues.update': lookerSchemaEntry(
		'users.attributeValues.update',
	),
	'users.create': lookerSchemaEntry('users.create'),
	'users.credential.get': lookerSchemaEntry('users.credential.get'),
	'users.credentialsApi3.create': lookerSchemaEntry(
		'users.credentialsApi3.create',
	),
	'users.credentialsApi3.delete': lookerSchemaEntry(
		'users.credentialsApi3.delete',
	),
	'users.credentialsApi3.get': lookerSchemaEntry('users.credentialsApi3.get'),
	'users.credentialsApi3.list': lookerSchemaEntry('users.credentialsApi3.list'),
	'users.credentialsApi3.update': lookerSchemaEntry(
		'users.credentialsApi3.update',
	),
	'users.credentialsEmail.create': lookerSchemaEntry(
		'users.credentialsEmail.create',
	),
	'users.credentialsEmail.delete': lookerSchemaEntry(
		'users.credentialsEmail.delete',
	),
	'users.credentialsEmail.get': lookerSchemaEntry('users.credentialsEmail.get'),
	'users.credentialsEmail.update': lookerSchemaEntry(
		'users.credentialsEmail.update',
	),
	'users.credentialsEmailPasswordReset.create': lookerSchemaEntry(
		'users.credentialsEmailPasswordReset.create',
	),
	'users.credentialsEmailSendPasswordReset.create': lookerSchemaEntry(
		'users.credentialsEmailSendPasswordReset.create',
	),
	'users.credentialsEmbed.delete': lookerSchemaEntry(
		'users.credentialsEmbed.delete',
	),
	'users.credentialsEmbed.get': lookerSchemaEntry('users.credentialsEmbed.get'),
	'users.credentialsEmbed.list': lookerSchemaEntry(
		'users.credentialsEmbed.list',
	),
	'users.credentialsGoogle.delete': lookerSchemaEntry(
		'users.credentialsGoogle.delete',
	),
	'users.credentialsGoogle.get': lookerSchemaEntry(
		'users.credentialsGoogle.get',
	),
	'users.credentialsLdap.delete': lookerSchemaEntry(
		'users.credentialsLdap.delete',
	),
	'users.credentialsLdap.get': lookerSchemaEntry('users.credentialsLdap.get'),
	'users.credentialsLookerOpenid.delete': lookerSchemaEntry(
		'users.credentialsLookerOpenid.delete',
	),
	'users.credentialsLookerOpenid.get': lookerSchemaEntry(
		'users.credentialsLookerOpenid.get',
	),
	'users.credentialsOidc.delete': lookerSchemaEntry(
		'users.credentialsOidc.delete',
	),
	'users.credentialsOidc.get': lookerSchemaEntry('users.credentialsOidc.get'),
	'users.credentialsSaml.delete': lookerSchemaEntry(
		'users.credentialsSaml.delete',
	),
	'users.credentialsSaml.get': lookerSchemaEntry('users.credentialsSaml.get'),
	'users.credentialsTotp.create': lookerSchemaEntry(
		'users.credentialsTotp.create',
	),
	'users.credentialsTotp.delete': lookerSchemaEntry(
		'users.credentialsTotp.delete',
	),
	'users.credentialsTotp.get': lookerSchemaEntry('users.credentialsTotp.get'),
	'users.delete': lookerSchemaEntry('users.delete'),
	'users.embedUser.create': lookerSchemaEntry('users.embedUser.create'),
	'users.get': lookerSchemaEntry('users.get'),
	'users.list': lookerSchemaEntry('users.list'),
	'users.me': lookerSchemaEntry('users.me'),
	'users.roles.list': lookerSchemaEntry('users.roles.list'),
	'users.roles.update': lookerSchemaEntry('users.roles.update'),
	'users.search': lookerSchemaEntry('users.search'),
	'users.searchNames.search': lookerSchemaEntry('users.searchNames.search'),
	'users.serviceAccounts.create': lookerSchemaEntry(
		'users.serviceAccounts.create',
	),
	'users.serviceAccounts.delete': lookerSchemaEntry(
		'users.serviceAccounts.delete',
	),
	'users.serviceAccounts.update': lookerSchemaEntry(
		'users.serviceAccounts.update',
	),
	'users.sessions.delete': lookerSchemaEntry('users.sessions.delete'),
	'users.sessions.get': lookerSchemaEntry('users.sessions.get'),
	'users.sessions.list': lookerSchemaEntry('users.sessions.list'),
	'users.update': lookerSchemaEntry('users.update'),
	'users.updateEmails.create': lookerSchemaEntry('users.updateEmails.create'),
	'versions.get': lookerSchemaEntry('versions.get'),
	'workforceConfig.get': lookerSchemaEntry('workforceConfig.get'),
	'workforceConfig.update': lookerSchemaEntry('workforceConfig.update'),
	'workforceTestConfigs.create': lookerSchemaEntry(
		'workforceTestConfigs.create',
	),
	'workforceTestConfigs.delete': lookerSchemaEntry(
		'workforceTestConfigs.delete',
	),
	'workforceTestConfigs.get': lookerSchemaEntry('workforceTestConfigs.get'),
	'workspaces.get': lookerSchemaEntry('workspaces.get'),
	'workspaces.list': lookerSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof lookerEndpointsNested>;

export const lookerEndpointMeta = {
	'agents.create': {
		riskLevel: 'write',
		description: 'Create Agent (POST /agents).',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Agent (DELETE /agents).',
	},
	'agents.get': {
		riskLevel: 'read',
		description: 'Get Agent (GET /agents/{agent_id}).',
	},
	'agents.lookml.get': {
		riskLevel: 'read',
		description: 'Get LookML of a UDD Agent.',
	},
	'agents.search': {
		riskLevel: 'read',
		description: 'Search Agents (GET /agents/search).',
	},
	'agents.update': {
		riskLevel: 'write',
		description: 'Update Agent (PATCH /agents/{agent_id}).',
	},
	'alertNotifications.list': {
		riskLevel: 'read',
		description: 'Alert Notifications (GET /alert_notifications).',
	},
	'alertNotifications.update': {
		riskLevel: 'destructive',
		description:
			'Read a Notification (PATCH /alert_notifications/{alert_notification_id}).',
	},
	'alerts.create': {
		riskLevel: 'destructive',
		description: 'Create an alert (POST /alerts).',
	},
	'alerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an alert (DELETE /alerts/{alert_id}).',
	},
	'alerts.enqueue': {
		riskLevel: 'destructive',
		description: 'Enqueue an alert (POST /alerts/{alert_id}/enqueue).',
	},
	'alerts.follow': {
		riskLevel: 'destructive',
		description: 'Follow an alert (POST /alerts/{alert_id}/follow).',
	},
	'alerts.get': {
		riskLevel: 'read',
		description: 'Get an alert (GET /alerts/{alert_id}).',
	},
	'alerts.search': {
		riskLevel: 'read',
		description: 'Search Alerts (GET /alerts/search).',
	},
	'alerts.unfollow': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unfollow an alert (DELETE /alerts/{alert_id}/follow).',
	},
	'alerts.updateAlert': {
		riskLevel: 'destructive',
		description: 'Update an alert (PUT /alerts/{alert_id}).',
	},
	'alerts.updateAlertField': {
		riskLevel: 'destructive',
		description: 'Update select fields on an alert.',
	},
	'apiSpec.get': {
		riskLevel: 'read',
		description: 'Get an API specification.',
	},
	'artifact.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one or more artifacts.',
	},
	'artifact.list': {
		riskLevel: 'read',
		description: 'Get one or more artifacts.',
	},
	'artifact.namespaces.list': {
		riskLevel: 'read',
		description: 'Get namespaces and counts.',
	},
	'artifact.purge.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Purge artifacts (DELETE /artifact/{namespace}/purge).',
	},
	'artifact.search': {
		riskLevel: 'read',
		description: 'Search artifacts (GET /artifact/{namespace}/search).',
	},
	'artifact.usage.get': {
		riskLevel: 'read',
		description: 'Artifact store usage.',
	},
	'artifact.value.get': {
		riskLevel: 'read',
		description: 'Get an artifact value.',
	},
	'artifacts.update': {
		riskLevel: 'write',
		description: 'Create or update artifacts.',
	},
	'boardItems.create': {
		riskLevel: 'write',
		description: 'Create Board Item (POST /board_items).',
	},
	'boardItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Board Item (DELETE /board_items/{board_item_id}).',
	},
	'boardItems.get': {
		riskLevel: 'read',
		description: 'Get Board Item (GET /board_items/{board_item_id}).',
	},
	'boardItems.list': {
		riskLevel: 'read',
		description: 'Get All Board Items (GET /board_items).',
	},
	'boardItems.update': {
		riskLevel: 'write',
		description: 'Update Board Item (PATCH /board_items/{board_item_id}).',
	},
	'boardSections.create': {
		riskLevel: 'write',
		description: 'Create Board section.',
	},
	'boardSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Board section.',
	},
	'boardSections.get': {
		riskLevel: 'read',
		description: 'Get Board section (GET /board_sections/{board_section_id}).',
	},
	'boardSections.list': {
		riskLevel: 'read',
		description: 'Get All Board sections.',
	},
	'boardSections.update': {
		riskLevel: 'write',
		description: 'Update Board section.',
	},
	'boards.create': {
		riskLevel: 'write',
		description: 'Create Board (POST /boards).',
	},
	'boards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Board (DELETE /boards/{board_id}).',
	},
	'boards.get': {
		riskLevel: 'read',
		description: 'Get Board (GET /boards/{board_id}).',
	},
	'boards.list': {
		riskLevel: 'read',
		description: 'Get All Boards (GET /boards).',
	},
	'boards.search': {
		riskLevel: 'read',
		description: 'Search Boards (GET /boards/search).',
	},
	'boards.update': {
		riskLevel: 'write',
		description: 'Update Board (PATCH /boards/{board_id}).',
	},
	'cloudStorage.get': {
		riskLevel: 'read',
		description: 'Get Cloud Storage (GET /cloud_storage).',
	},
	'cloudStorage.update': {
		riskLevel: 'write',
		description: 'Update Cloud Storage.',
	},
	'colorCollections.active.get': {
		riskLevel: 'read',
		description: 'Get Active Color Collections.',
	},
	'colorCollections.create': {
		riskLevel: 'write',
		description: 'Create ColorCollection.',
	},
	'colorCollections.custom.list': {
		riskLevel: 'read',
		description: 'Get all Custom Color Collections.',
	},
	'colorCollections.default.get': {
		riskLevel: 'read',
		description: 'Get Default Color Collection.',
	},
	'colorCollections.default.update': {
		riskLevel: 'write',
		description: 'Set Default Color Collection.',
	},
	'colorCollections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete ColorCollection.',
	},
	'colorCollections.get': {
		riskLevel: 'read',
		description: 'Get Color Collection by ID.',
	},
	'colorCollections.list': {
		riskLevel: 'read',
		description: 'Get all Color Collections.',
	},
	'colorCollections.standard.list': {
		riskLevel: 'read',
		description: 'Get all Standard Color Collections.',
	},
	'colorCollections.update': {
		riskLevel: 'write',
		description: 'Update Custom Color collection.',
	},
	'connections.columns.list': {
		riskLevel: 'read',
		description: 'Get columns for a connection.',
	},
	'connections.connectionOverride.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Connection Override.',
	},
	'connections.costEstimate.create': {
		riskLevel: 'read',
		description: 'Estimate costs for a connection.',
	},
	'connections.create': {
		riskLevel: 'write',
		description: 'Create Connection (POST /connections).',
	},
	'connections.databases.list': {
		riskLevel: 'read',
		description: 'List accessible databases to this connection.',
	},
	'connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Connection (DELETE /connections/{connection_name}).',
	},
	'connections.features.get': {
		riskLevel: 'read',
		description: 'Metadata features supported by this connection.',
	},
	'connections.get': {
		riskLevel: 'read',
		description: 'Get Connection (GET /connections/{connection_name}).',
	},
	'connections.list': {
		riskLevel: 'read',
		description: 'Get All Connections (GET /connections).',
	},
	'connections.schemas.list': {
		riskLevel: 'read',
		description: 'Get schemas for a connection.',
	},
	'connections.searchColumns.list': {
		riskLevel: 'read',
		description: 'Search a connection for columns.',
	},
	'connections.tables.list': {
		riskLevel: 'read',
		description: 'Get tables for a connection.',
	},
	'connections.test.updateTestConnection': {
		riskLevel: 'write',
		description: 'Test Connection (PUT /connections/{connection_name}/test).',
	},
	'connections.test.updateTestConnectionConfig': {
		riskLevel: 'write',
		description: 'Test Connection Configuration.',
	},
	'connections.update': {
		riskLevel: 'write',
		description: 'Update Connection (PATCH /connections/{connection_name}).',
	},
	'content.search': {
		riskLevel: 'read',
		description: 'Search Content (GET /content/{terms}).',
	},
	'contentFavorite.create': {
		riskLevel: 'write',
		description: 'Create Favorite Content.',
	},
	'contentFavorite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Favorite Content.',
	},
	'contentFavorite.get': {
		riskLevel: 'read',
		description: 'Get Favorite Content.',
	},
	'contentFavorite.search': {
		riskLevel: 'read',
		description: 'Search Favorite Contents.',
	},
	'contentMetadata.get': {
		riskLevel: 'read',
		description: 'Get Content Metadata.',
	},
	'contentMetadata.list': {
		riskLevel: 'read',
		description: 'Get All Content Metadatas.',
	},
	'contentMetadata.update': {
		riskLevel: 'write',
		description: 'Update Content Metadata.',
	},
	'contentMetadataAccess.create': {
		riskLevel: 'write',
		description: 'Create Content Metadata Access.',
	},
	'contentMetadataAccess.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Content Metadata Access.',
	},
	'contentMetadataAccess.list': {
		riskLevel: 'read',
		description: 'Get All Content Metadata Accesses.',
	},
	'contentMetadataAccess.update': {
		riskLevel: 'write',
		description: 'Update Content Metadata Access.',
	},
	'contentSummary.list': {
		riskLevel: 'read',
		description: 'Search Content Summaries.',
	},
	'contentThumbnail.get': {
		riskLevel: 'read',
		description: 'Get Content Thumbnail.',
	},
	'contentValidation.get': {
		riskLevel: 'read',
		description: 'Validate Content (GET /content_validation).',
	},
	'contentView.search': {
		riskLevel: 'read',
		description: 'Search Content Views.',
	},
	'conversationalAnalytics.chat.create': {
		riskLevel: 'write',
		description: 'Chat (POST /conversational_analytics/chat).',
	},
	'conversations.create': {
		riskLevel: 'write',
		description: 'Create Conversation (POST /conversations).',
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Conversation (DELETE /conversations).',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get Conversation (GET /conversations/{conversation_id}).',
	},
	'conversations.messages.create': {
		riskLevel: 'write',
		description: 'Create Conversation Message.',
	},
	'conversations.messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Conversation Message.',
	},
	'conversations.messages.get': {
		riskLevel: 'read',
		description: 'Get Conversation Message.',
	},
	'conversations.messages.list': {
		riskLevel: 'read',
		description: 'Get All Conversation Messages.',
	},
	'conversations.messages.update': {
		riskLevel: 'write',
		description: 'Update Conversation Message.',
	},
	'conversations.messagesResponses.list': {
		riskLevel: 'read',
		description: 'Get Agent Responses for User Message.',
	},
	'conversations.search': {
		riskLevel: 'read',
		description: 'Search Conversations.',
	},
	'conversations.update': {
		riskLevel: 'write',
		description:
			'Update Conversation (PATCH /conversations/{conversation_id}).',
	},
	'credentialsEmail.search': {
		riskLevel: 'destructive',
		description: 'Search CredentialsEmail.',
	},
	'customWelcomeEmailTest.update': {
		riskLevel: 'destructive',
		description:
			'Send a test welcome email to the currently logged in user with the supplied content.',
	},
	'dashboardElements.create': {
		riskLevel: 'write',
		description: 'Create DashboardElement.',
	},
	'dashboardElements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete DashboardElement.',
	},
	'dashboardElements.get': {
		riskLevel: 'read',
		description: 'Get DashboardElement.',
	},
	'dashboardElements.search': {
		riskLevel: 'read',
		description: 'Search Dashboard Elements.',
	},
	'dashboardElements.update': {
		riskLevel: 'write',
		description: 'Update DashboardElement.',
	},
	'dashboardFilterState.bookmark.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dashboard Filter State Bookmark.',
	},
	'dashboardFilterState.create': {
		riskLevel: 'write',
		description: 'Create Dashboard Filter State.',
	},
	'dashboardFilterState.get': {
		riskLevel: 'read',
		description: 'Get Dashboard Filter State.',
	},
	'dashboardFilters.create': {
		riskLevel: 'write',
		description: 'Create Dashboard Filter.',
	},
	'dashboardFilters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dashboard Filter.',
	},
	'dashboardFilters.get': {
		riskLevel: 'read',
		description: 'Get Dashboard Filter.',
	},
	'dashboardFilters.update': {
		riskLevel: 'write',
		description: 'Update Dashboard Filter.',
	},
	'dashboardLayoutComponents.get': {
		riskLevel: 'read',
		description: 'Get DashboardLayoutComponent.',
	},
	'dashboardLayoutComponents.update': {
		riskLevel: 'write',
		description: 'Update DashboardLayoutComponent.',
	},
	'dashboardLayouts.create': {
		riskLevel: 'write',
		description: 'Create DashboardLayout.',
	},
	'dashboardLayouts.dashboardLayoutComponents.list': {
		riskLevel: 'read',
		description: 'Get All DashboardLayoutComponents.',
	},
	'dashboardLayouts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete DashboardLayout.',
	},
	'dashboardLayouts.get': {
		riskLevel: 'read',
		description:
			'Get DashboardLayout (GET /dashboard_layouts/{dashboard_layout_id}).',
	},
	'dashboardLayouts.update': {
		riskLevel: 'write',
		description: 'Update DashboardLayout.',
	},
	'dashboards.aggregateTableLookml.get': {
		riskLevel: 'read',
		description: 'Get Aggregate Table LookML for a dashboard.',
	},
	'dashboards.certification.update': {
		riskLevel: 'write',
		description: 'Update Dashboard Certification.',
	},
	'dashboards.copy': {
		riskLevel: 'write',
		description: 'Copy Dashboard (POST /dashboards/{dashboard_id}/copy).',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create Dashboard (POST /dashboards).',
	},
	'dashboards.dashboardElements.list': {
		riskLevel: 'read',
		description: 'Get All DashboardElements.',
	},
	'dashboards.dashboardFilters.list': {
		riskLevel: 'read',
		description: 'Get All Dashboard Filters.',
	},
	'dashboards.dashboardLayouts.list': {
		riskLevel: 'read',
		description: 'Get All DashboardLayouts.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Dashboard (DELETE /dashboards/{dashboard_id}).',
	},
	'dashboards.fromLookml.create': {
		riskLevel: 'write',
		description: 'Create Dashboard from LookML.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Get Dashboard (GET /dashboards/{dashboard_id}).',
	},
	'dashboards.images.get': {
		riskLevel: 'read',
		description:
			'Get Dashboard Image (GET /dashboards/{dashboard_id}/images/{image_slug}).',
	},
	'dashboards.import': {
		riskLevel: 'write',
		description: 'Import LookML Dashboard.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description: 'Get All Dashboards (GET /dashboards).',
	},
	'dashboards.lookml.get': {
		riskLevel: 'read',
		description: 'Get lookml of a UDD (GET /dashboards/lookml/{dashboard_id}).',
	},
	'dashboards.lookml.import': {
		riskLevel: 'write',
		description: 'Import Dashboard from LookML.',
	},
	'dashboards.lookml.search': {
		riskLevel: 'read',
		description: 'Search LookML Dashboards.',
	},
	'dashboards.lookmlCertification.update': {
		riskLevel: 'write',
		description: 'Update LookML Dashboard Certification.',
	},
	'dashboards.move': {
		riskLevel: 'write',
		description: 'Move Dashboard (PATCH /dashboards/{dashboard_id}/move).',
	},
	'dashboards.search': {
		riskLevel: 'read',
		description: 'Search Dashboards (GET /dashboards/search).',
	},
	'dashboards.sync.update': {
		riskLevel: 'write',
		description: 'Sync LookML Dashboard.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update Dashboard (PATCH /dashboards/{dashboard_id}).',
	},
	'dataActions.create': {
		riskLevel: 'write',
		description: 'Send a Data Action (POST /data_actions).',
	},
	'dataActions.form.create': {
		riskLevel: 'write',
		description: 'Fetch Remote Data Action Form.',
	},
	'datagroups.get': {
		riskLevel: 'read',
		description: 'Get Datagroup (GET /datagroups/{datagroup_id}).',
	},
	'datagroups.list': {
		riskLevel: 'read',
		description: 'Get All Datagroups (GET /datagroups).',
	},
	'datagroups.update': {
		riskLevel: 'write',
		description: 'Update Datagroup (PATCH /datagroups/{datagroup_id}).',
	},
	'derivedTable.graphModel.get': {
		riskLevel: 'read',
		description: 'Get Derived Table graph for model.',
	},
	'derivedTable.graphView.get': {
		riskLevel: 'read',
		description: 'Get subgraph of derived table and dependencies.',
	},
	'derivedTable.start.get': {
		riskLevel: 'read',
		description: 'Start a PDT materialization.',
	},
	'derivedTable.status.get': {
		riskLevel: 'read',
		description: 'Check status of a PDT materialization.',
	},
	'derivedTable.stop.get': {
		riskLevel: 'read',
		description: 'Stop a PDT materialization.',
	},
	'dialectInfo.list': {
		riskLevel: 'read',
		description: 'Get All Dialect Infos.',
	},
	'digestEmailSend.create': {
		riskLevel: 'destructive',
		description: 'Deliver digest email contents.',
	},
	'digestEmailsEnabled.get': {
		riskLevel: 'read',
		description: 'Get Digest_emails (GET /digest_emails_enabled).',
	},
	'digestEmailsEnabled.update': {
		riskLevel: 'write',
		description: 'Update Digest_emails.',
	},
	'embed.cookielessSession.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete cookieless embed session.',
	},
	'embed.cookielessSessionAcquire.create': {
		riskLevel: 'write',
		description: 'Create Acquire cookieless embed session.',
	},
	'embed.cookielessSessionGenerateTokens.update': {
		riskLevel: 'destructive',
		description: 'Generate tokens for cookieless embed session.',
	},
	'embed.sso.validate': {
		riskLevel: 'read',
		description: 'Get Embed URL Validation.',
	},
	'embed.ssoUrl.create': {
		riskLevel: 'write',
		description: 'Create Signed Embed Url.',
	},
	'embed.tokenUrlMe.create': {
		riskLevel: 'destructive',
		description: 'Create Embed URL (POST /embed/token_url/me).',
	},
	'embedConfig.secrets.create': {
		riskLevel: 'destructive',
		description: 'Create Embed Secret (POST /embed_config/secrets).',
	},
	'embedConfig.secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Embed Secret (DELETE /embed_config/secrets/{embed_secret_id}).',
	},
	'externalOauthApplications.create': {
		riskLevel: 'write',
		description: 'Create External OAuth Application.',
	},
	'externalOauthApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete External OAuth Application.',
	},
	'externalOauthApplications.list': {
		riskLevel: 'read',
		description: 'Get All External OAuth Applications.',
	},
	'externalOauthApplications.update': {
		riskLevel: 'write',
		description: 'Update External OAuth Application.',
	},
	'externalOauthApplications.userState.create': {
		riskLevel: 'write',
		description: 'Create Create OAuth user state.',
	},
	'fetchAndParseSamlIdpMetadata.create': {
		riskLevel: 'write',
		description:
			'Parse SAML IdP Url (POST /fetch_and_parse_saml_idp_metadata).',
	},
	'folders.ancestors.list': {
		riskLevel: 'read',
		description: 'Get Folder Ancestors.',
	},
	'folders.children.list': {
		riskLevel: 'read',
		description: 'Get Folder Children (GET /folders/{folder_id}/children).',
	},
	'folders.children.search': {
		riskLevel: 'read',
		description: 'Search Folder Children.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create Folder (POST /folders).',
	},
	'folders.dashboards.list': {
		riskLevel: 'read',
		description: 'Get Folder Dashboards.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder (DELETE /folders/{folder_id}).',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get Folder (GET /folders/{folder_id}).',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Get All Folders (GET /folders).',
	},
	'folders.looks.list': {
		riskLevel: 'read',
		description: 'Get Folder Looks (GET /folders/{folder_id}/looks).',
	},
	'folders.parent.get': {
		riskLevel: 'read',
		description: 'Get Folder Parent (GET /folders/{folder_id}/parent).',
	},
	'folders.search': {
		riskLevel: 'read',
		description: 'Search Folders (GET /folders/search).',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update Folder (PATCH /folders/{folder_id}).',
	},
	'goldenQueries.create': {
		riskLevel: 'write',
		description: 'Create Golden Query (POST /golden_queries).',
	},
	'goldenQueries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Golden Query (DELETE /golden_queries/{golden_query_id}).',
	},
	'goldenQueries.update': {
		riskLevel: 'write',
		description:
			'Update Golden Query (PATCH /golden_queries/{golden_query_id}).',
	},
	'groups.attributeValues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Attribute Group Value.',
	},
	'groups.attributeValues.update': {
		riskLevel: 'write',
		description: 'Set User Attribute Group Value.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create Group (POST /groups).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group (DELETE /groups/{group_id}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get Group (GET /groups/{group_id}).',
	},
	'groups.groups.create': {
		riskLevel: 'write',
		description: 'Add a Group to Group.',
	},
	'groups.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Group from Group.',
	},
	'groups.groups.list': {
		riskLevel: 'read',
		description: 'Get All Groups in Group.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get All Groups (GET /groups).',
	},
	'groups.search': {
		riskLevel: 'read',
		description: 'Search Groups (GET /groups/search).',
	},
	'groups.searchWithHierarchy.search': {
		riskLevel: 'read',
		description: 'Search Groups with Hierarchy.',
	},
	'groups.searchWithRoles.search': {
		riskLevel: 'read',
		description: 'Search Groups with Roles.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update Group (PATCH /groups/{group_id}).',
	},
	'groups.users.create': {
		riskLevel: 'write',
		description: 'Add a User to Group (POST /groups/{group_id}/users).',
	},
	'groups.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a User from Group.',
	},
	'groups.users.list': {
		riskLevel: 'read',
		description: 'Get All Users in Group.',
	},
	'integrationHubs.acceptLegalAgreement.create': {
		riskLevel: 'write',
		description: 'Accept Integration Hub Legal Agreement.',
	},
	'integrationHubs.create': {
		riskLevel: 'write',
		description: 'Create Integration Hub.',
	},
	'integrationHubs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Integration Hub.',
	},
	'integrationHubs.get': {
		riskLevel: 'read',
		description:
			'Get Integration Hub (GET /integration_hubs/{integration_hub_id}).',
	},
	'integrationHubs.health.get': {
		riskLevel: 'read',
		description: 'Check the health of Integration Hub.',
	},
	'integrationHubs.list': {
		riskLevel: 'read',
		description: 'Get All Integration Hubs.',
	},
	'integrationHubs.update': {
		riskLevel: 'write',
		description: 'Update Integration Hub.',
	},
	'integrations.form.create': {
		riskLevel: 'write',
		description: 'Fetch Remote Integration Form.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description: 'Get Integration (GET /integrations/{integration_id}).',
	},
	'integrations.list': {
		riskLevel: 'read',
		description: 'Get All Integrations.',
	},
	'integrations.test.create': {
		riskLevel: 'write',
		description: 'Test integration (POST /integrations/{integration_id}/test).',
	},
	'integrations.update': {
		riskLevel: 'write',
		description: 'Update Integration (PATCH /integrations/{integration_id}).',
	},
	'internal.kdaAnalyze.run': {
		riskLevel: 'write',
		description: 'Analyze Key Drivers (POST /internal/kda/analyze).',
	},
	'internalHelpResources.update': {
		riskLevel: 'write',
		description: 'Update internal help resources configuration.',
	},
	'internalHelpResourcesContent.get': {
		riskLevel: 'read',
		description: 'Get Internal Help Resources Content.',
	},
	'internalHelpResourcesContent.update': {
		riskLevel: 'write',
		description: 'Update internal help resources content.',
	},
	'internalHelpResourcesEnabled.get': {
		riskLevel: 'read',
		description: 'Get Internal Help Resources.',
	},
	'ldapConfig.get': {
		riskLevel: 'read',
		description: 'Get LDAP Configuration.',
	},
	'ldapConfig.testAuth.update': {
		riskLevel: 'write',
		description: 'Test LDAP Auth (PUT /ldap_config/test_auth).',
	},
	'ldapConfig.testConnection.update': {
		riskLevel: 'write',
		description: 'Test LDAP Connection.',
	},
	'ldapConfig.testUserAuth.update': {
		riskLevel: 'write',
		description: 'Test LDAP User Auth (PUT /ldap_config/test_user_auth).',
	},
	'ldapConfig.testUserInfo.update': {
		riskLevel: 'write',
		description: 'Test LDAP User Info (PUT /ldap_config/test_user_info).',
	},
	'ldapConfig.update': {
		riskLevel: 'write',
		description: 'Update LDAP Configuration.',
	},
	'legacyFeatures.get': {
		riskLevel: 'read',
		description:
			'Get Legacy Feature (GET /legacy_features/{legacy_feature_id}).',
	},
	'legacyFeatures.list': {
		riskLevel: 'read',
		description: 'Get All Legacy Features.',
	},
	'legacyFeatures.update': {
		riskLevel: 'write',
		description: 'Update Legacy Feature.',
	},
	'locales.list': {
		riskLevel: 'read',
		description: 'Get All Locales (GET /locales).',
	},
	'login.create': {
		riskLevel: 'destructive',
		description: 'Login user (POST /login/{user_id}).',
	},
	'lookmlModels.create': {
		riskLevel: 'write',
		description: 'Create LookML Model (POST /lookml_models).',
	},
	'lookmlModels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete LookML Model (DELETE /lookml_models/{lookml_model_name}).',
	},
	'lookmlModels.explores.get': {
		riskLevel: 'read',
		description: 'Get LookML Model Explore.',
	},
	'lookmlModels.get': {
		riskLevel: 'read',
		description: 'Get LookML Model (GET /lookml_models/{lookml_model_name}).',
	},
	'lookmlModels.list': {
		riskLevel: 'read',
		description: 'Get All LookML Models.',
	},
	'lookmlModels.update': {
		riskLevel: 'write',
		description:
			'Update LookML Model (PATCH /lookml_models/{lookml_model_name}).',
	},
	'looks.certification.update': {
		riskLevel: 'write',
		description: 'Update Look Certification.',
	},
	'looks.copy': {
		riskLevel: 'write',
		description: 'Copy Look (POST /looks/{look_id}/copy).',
	},
	'looks.create': {
		riskLevel: 'write',
		description: 'Create Look (POST /looks).',
	},
	'looks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Look (DELETE /looks/{look_id}).',
	},
	'looks.get': {
		riskLevel: 'read',
		description: 'Get Look (GET /looks/{look_id}).',
	},
	'looks.list': {
		riskLevel: 'read',
		description: 'Get All Looks (GET /looks).',
	},
	'looks.move': {
		riskLevel: 'write',
		description: 'Move Look (PATCH /looks/{look_id}/move).',
	},
	'looks.run': {
		riskLevel: 'read',
		description: 'Run Look (GET /looks/{look_id}/run/{result_format}).',
	},
	'looks.search': {
		riskLevel: 'read',
		description: 'Search Looks (GET /looks/search).',
	},
	'looks.update': {
		riskLevel: 'write',
		description: 'Update Look (PATCH /looks/{look_id}).',
	},
	'mergeQueries.create': {
		riskLevel: 'write',
		description: 'Create Merge Query (POST /merge_queries).',
	},
	'mergeQueries.get': {
		riskLevel: 'read',
		description: 'Get Merge Query (GET /merge_queries/{merge_query_id}).',
	},
	'mobile.device.create': {
		riskLevel: 'write',
		description: 'Register Mobile Device.',
	},
	'mobile.device.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deregister Mobile Device.',
	},
	'mobile.device.update': {
		riskLevel: 'write',
		description: 'Update Mobile Device Registration.',
	},
	'mobile.settings.get': {
		riskLevel: 'read',
		description: 'Get Mobile_Settings (GET /mobile/settings).',
	},
	'modelSets.create': {
		riskLevel: 'write',
		description: 'Create Model Set (POST /model_sets).',
	},
	'modelSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Model Set (DELETE /model_sets/{model_set_id}).',
	},
	'modelSets.get': {
		riskLevel: 'read',
		description: 'Get Model Set (GET /model_sets/{model_set_id}).',
	},
	'modelSets.list': {
		riskLevel: 'read',
		description: 'Get All Model Sets (GET /model_sets).',
	},
	'modelSets.search': {
		riskLevel: 'read',
		description: 'Search Model Sets (GET /model_sets/search).',
	},
	'modelSets.update': {
		riskLevel: 'write',
		description: 'Update Model Set (PATCH /model_sets/{model_set_id}).',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Get a single model (GET /models/{model_name}).',
	},
	'models.viewsFieldsSuggestions.get': {
		riskLevel: 'read',
		description: 'Model field name suggestions.',
	},
	'oauthClientApps.create': {
		riskLevel: 'write',
		description: 'Register OAuth App (POST /oauth_client_apps/{client_guid}).',
	},
	'oauthClientApps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete OAuth Client App.',
	},
	'oauthClientApps.get': {
		riskLevel: 'read',
		description: 'Get OAuth Client App.',
	},
	'oauthClientApps.list': {
		riskLevel: 'read',
		description: 'Get All OAuth Client Apps.',
	},
	'oauthClientApps.tokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Invalidate Tokens (DELETE /oauth_client_apps/{client_guid}/tokens).',
	},
	'oauthClientApps.update': {
		riskLevel: 'write',
		description: 'Update OAuth App (PATCH /oauth_client_apps/{client_guid}).',
	},
	'oauthClientApps.users.create': {
		riskLevel: 'write',
		description: 'Activate OAuth App User.',
	},
	'oauthClientApps.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deactivate OAuth App User.',
	},
	'oidcConfig.get': {
		riskLevel: 'read',
		description: 'Get OIDC Configuration.',
	},
	'oidcConfig.update': {
		riskLevel: 'write',
		description: 'Update OIDC Configuration.',
	},
	'oidcTestConfigs.create': {
		riskLevel: 'write',
		description: 'Create OIDC Test Configuration.',
	},
	'oidcTestConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete OIDC Test Configuration.',
	},
	'oidcTestConfigs.get': {
		riskLevel: 'read',
		description: 'Get OIDC Test Configuration.',
	},
	'parseSamlIdpMetadata.create': {
		riskLevel: 'write',
		description: 'Parse SAML IdP XML (POST /parse_saml_idp_metadata).',
	},
	'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update': {
		riskLevel: 'destructive',
		description: 'Force password reset.',
	},
	'passwordConfig.get': {
		riskLevel: 'read',
		description: 'Get Password Config (GET /password_config).',
	},
	'passwordConfig.update': {
		riskLevel: 'write',
		description: 'Update Password Config.',
	},
	'permissionSets.create': {
		riskLevel: 'write',
		description: 'Create Permission Set.',
	},
	'permissionSets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Permission Set.',
	},
	'permissionSets.get': {
		riskLevel: 'read',
		description:
			'Get Permission Set (GET /permission_sets/{permission_set_id}).',
	},
	'permissionSets.list': {
		riskLevel: 'read',
		description: 'Get All Permission Sets.',
	},
	'permissionSets.search': {
		riskLevel: 'read',
		description: 'Search Permission Sets.',
	},
	'permissionSets.update': {
		riskLevel: 'write',
		description: 'Update Permission Set.',
	},
	'permissions.list': {
		riskLevel: 'read',
		description: 'Get All Permissions (GET /permissions).',
	},
	'primaryHomepageSections.list': {
		riskLevel: 'read',
		description: 'Get All Primary homepage sections.',
	},
	'projects.asyncDeployRefToProduction.create': {
		riskLevel: 'destructive',
		description: 'Asynchronously Deploy Remote Branch or Ref to Production.',
	},
	'projects.continuousIntegrationRuns.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a Continuous Integration run.',
	},
	'projects.continuousIntegrationRuns.create': {
		riskLevel: 'write',
		description: 'Create and queue a Continuous Integration run.',
	},
	'projects.continuousIntegrationRuns.get': {
		riskLevel: 'read',
		description: 'Get a Continuous Integration run.',
	},
	'projects.continuousIntegrationRuns.search': {
		riskLevel: 'read',
		description: 'Search Continuous Integration runs.',
	},
	'projects.continuousIntegrationRunsDuplicate.create': {
		riskLevel: 'write',
		description: 'Duplicate and queue a Continuous Integration run.',
	},
	'projects.continuousIntegrationSuites.create': {
		riskLevel: 'write',
		description: 'Create a Continuous Integration Suite for Project.',
	},
	'projects.continuousIntegrationSuites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Continuous Integration suite.',
	},
	'projects.continuousIntegrationSuites.get': {
		riskLevel: 'read',
		description: 'Fetch Continuous Integration Suite for Project.',
	},
	'projects.continuousIntegrationSuites.list': {
		riskLevel: 'read',
		description: 'Fetch Multiple Continuous Integration Suites for Project.',
	},
	'projects.continuousIntegrationSuites.update': {
		riskLevel: 'write',
		description: 'Update a Continuous Integration suite.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create Project (POST /projects).',
	},
	'projects.credential.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Repository Credential.',
	},
	'projects.credential.update': {
		riskLevel: 'destructive',
		description: 'Create Repository Credential.',
	},
	'projects.credentials.list': {
		riskLevel: 'destructive',
		description: 'Get All Repository Credentials.',
	},
	'projects.currentWorkspace.get': {
		riskLevel: 'read',
		description: 'Get Project Workspace.',
	},
	'projects.deployRefToProduction.deploy': {
		riskLevel: 'destructive',
		description: 'Deploy Remote Branch or Ref to Production.',
	},
	'projects.deployStatus.get': {
		riskLevel: 'read',
		description: 'Check Async Deploy Status.',
	},
	'projects.deployToProduction.deploy': {
		riskLevel: 'destructive',
		description: 'Deploy To Production.',
	},
	'projects.files.list': {
		riskLevel: 'read',
		description: 'Get All Project Files.',
	},
	'projects.filesFile.get': {
		riskLevel: 'read',
		description: 'Get Project File (GET /projects/{project_id}/files/file).',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get Project (GET /projects/{project_id}).',
	},
	'projects.getValidation': {
		riskLevel: 'read',
		description: 'Cached Project Validation Results.',
	},
	'projects.gitBranch.create': {
		riskLevel: 'destructive',
		description: 'Checkout New Git Branch.',
	},
	'projects.gitBranch.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Git Branch (DELETE /projects/{project_id}/git_branch/{branch_name}).',
	},
	'projects.gitBranch.getFindGitBranch': {
		riskLevel: 'read',
		description:
			'Find a Git Branch (GET /projects/{project_id}/git_branch/{branch_name}).',
	},
	'projects.gitBranch.getGitBranch': {
		riskLevel: 'read',
		description: 'Get Active Git Branch.',
	},
	'projects.gitBranch.update': {
		riskLevel: 'destructive',
		description: 'Update Project Git Branch.',
	},
	'projects.gitBranches.list': {
		riskLevel: 'read',
		description: 'Get All Git Branches.',
	},
	'projects.gitConnectionTests.list': {
		riskLevel: 'read',
		description: 'Get All Git Connection Tests.',
	},
	'projects.gitConnectionTests.run': {
		riskLevel: 'read',
		description: 'Run Git Connection Test.',
	},
	'projects.gitDeployKey.create': {
		riskLevel: 'destructive',
		description:
			'Create Deploy Key (POST /projects/{project_id}/git/deploy_key).',
	},
	'projects.gitDeployKey.get': {
		riskLevel: 'read',
		description: 'Git Deploy Key (GET /projects/{project_id}/git/deploy_key).',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'Get All Projects (GET /projects).',
	},
	'projects.lookmlTests.list': {
		riskLevel: 'read',
		description: 'Get All LookML Tests.',
	},
	'projects.lookmlTests.run': {
		riskLevel: 'read',
		description:
			'Run LookML Test (GET /projects/{project_id}/lookml_tests/run).',
	},
	'projects.manifest.get': {
		riskLevel: 'read',
		description: 'Get Manifest (GET /projects/{project_id}/manifest).',
	},
	'projects.manifestLockAll.create': {
		riskLevel: 'write',
		description: 'Lock All (POST /projects/{project_id}/manifest/lock_all).',
	},
	'projects.pullFromProduction.create': {
		riskLevel: 'write',
		description: 'Pull from Production.',
	},
	'projects.pullFromRemote.create': {
		riskLevel: 'write',
		description:
			'Pull from Remote (POST /projects/{project_id}/pull_from_remote).',
	},
	'projects.resetToProduction.reset': {
		riskLevel: 'destructive',
		description:
			'Reset To Production (POST /projects/{project_id}/reset_to_production).',
	},
	'projects.resetToRemote.reset': {
		riskLevel: 'destructive',
		description:
			'Reset To Remote (POST /projects/{project_id}/reset_to_remote).',
	},
	'projects.tag.create': {
		riskLevel: 'write',
		description: 'Tag Ref (POST /projects/{project_id}/tag).',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update Project (PATCH /projects/{project_id}).',
	},
	'projects.validate': {
		riskLevel: 'write',
		description: 'Validate Project (POST /projects/{project_id}/validate).',
	},
	'publicEgressIpAddresses.get': {
		riskLevel: 'read',
		description: 'Public Egress IP Addresses.',
	},
	'queries.create': {
		riskLevel: 'write',
		description: 'Create Query (POST /queries).',
	},
	'queries.get': {
		riskLevel: 'read',
		description: 'Get Query (GET /queries/{query_id}).',
	},
	'queries.modelsViews.run': {
		riskLevel: 'read',
		description: 'Run Url Encoded Query.',
	},
	'queries.runInlineQuery': {
		riskLevel: 'write',
		description: 'Run Inline Query (POST /queries/run/{result_format}).',
	},
	'queries.runQuery': {
		riskLevel: 'read',
		description: 'Run Query (GET /queries/{query_id}/run/{result_format}).',
	},
	'queries.slug.get': {
		riskLevel: 'read',
		description: 'Get Query for Slug (GET /queries/slug/{slug}).',
	},
	'queryTasks.create': {
		riskLevel: 'write',
		description: 'Run Query Async (POST /query_tasks).',
	},
	'queryTasks.get': {
		riskLevel: 'read',
		description: 'Get Async Query Info.',
	},
	'queryTasks.multiResults.get': {
		riskLevel: 'read',
		description: 'Get Multiple Async Query Results.',
	},
	'queryTasks.results.get': {
		riskLevel: 'read',
		description: 'Get Async Query Results.',
	},
	'renderTasks.dashboardElements.create': {
		riskLevel: 'write',
		description: 'Create Dashboard Element Render Task.',
	},
	'renderTasks.dashboards.create': {
		riskLevel: 'write',
		description: 'Create Dashboard Render Task.',
	},
	'renderTasks.get': {
		riskLevel: 'read',
		description: 'Get Render Task (GET /render_tasks/{render_task_id}).',
	},
	'renderTasks.looks.create': {
		riskLevel: 'write',
		description: 'Create Look Render Task.',
	},
	'renderTasks.queries.create': {
		riskLevel: 'write',
		description: 'Create Query Render Task.',
	},
	'renderTasks.results.get': {
		riskLevel: 'read',
		description:
			'Render Task Results (GET /render_tasks/{render_task_id}/results).',
	},
	'reports.search': {
		riskLevel: 'read',
		description: 'Search Reports (GET /reports/search).',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create Role (POST /roles).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Role (DELETE /roles/{role_id}).',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Get Role (GET /roles/{role_id}).',
	},
	'roles.groups.list': {
		riskLevel: 'read',
		description: 'Get Role Groups (GET /roles/{role_id}/groups).',
	},
	'roles.groups.update': {
		riskLevel: 'write',
		description: 'Update Role Groups (PUT /roles/{role_id}/groups).',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Get All Roles (GET /roles).',
	},
	'roles.search': {
		riskLevel: 'read',
		description: 'Search Roles (GET /roles/search).',
	},
	'roles.searchWithUserCount.search': {
		riskLevel: 'read',
		description: 'Search Roles with User Count.',
	},
	'roles.update': {
		riskLevel: 'write',
		description: 'Update Role (PATCH /roles/{role_id}).',
	},
	'roles.users.list': {
		riskLevel: 'read',
		description: 'Get Role Users (GET /roles/{role_id}/users).',
	},
	'roles.users.update': {
		riskLevel: 'write',
		description: 'Update Role Users (PUT /roles/{role_id}/users).',
	},
	'runningQueries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Kill Running Query (DELETE /running_queries/{query_task_id}).',
	},
	'runningQueries.list': {
		riskLevel: 'read',
		description: 'Get All Running Queries.',
	},
	'samlConfig.get': {
		riskLevel: 'read',
		description: 'Get SAML Configuration.',
	},
	'samlConfig.update': {
		riskLevel: 'write',
		description: 'Update SAML Configuration.',
	},
	'samlTestConfigs.create': {
		riskLevel: 'write',
		description: 'Create SAML Test Configuration.',
	},
	'samlTestConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SAML Test Configuration.',
	},
	'samlTestConfigs.get': {
		riskLevel: 'read',
		description: 'Get SAML Test Configuration.',
	},
	'scheduledPlans.create': {
		riskLevel: 'destructive',
		description: 'Create Scheduled Plan.',
	},
	'scheduledPlans.dashboard.get': {
		riskLevel: 'read',
		description: 'Scheduled Plans for Dashboard.',
	},
	'scheduledPlans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Scheduled Plan.',
	},
	'scheduledPlans.get': {
		riskLevel: 'read',
		description:
			'Get Scheduled Plan (GET /scheduled_plans/{scheduled_plan_id}).',
	},
	'scheduledPlans.list': {
		riskLevel: 'read',
		description: 'Get All Scheduled Plans.',
	},
	'scheduledPlans.look.get': {
		riskLevel: 'read',
		description: 'Scheduled Plans for Look.',
	},
	'scheduledPlans.lookmlDashboard.get': {
		riskLevel: 'read',
		description: 'Scheduled Plans for LookML Dashboard.',
	},
	'scheduledPlans.runOnce.createScheduledPlanRunOnce': {
		riskLevel: 'destructive',
		description: 'Run Scheduled Plan Once.',
	},
	'scheduledPlans.runOnce.createScheduledPlanRunOnceById': {
		riskLevel: 'destructive',
		description: 'Run Scheduled Plan Once by Id.',
	},
	'scheduledPlans.search': {
		riskLevel: 'read',
		description: 'Search Scheduled Plans.',
	},
	'scheduledPlans.space.get': {
		riskLevel: 'read',
		description: 'Scheduled Plans for Space.',
	},
	'scheduledPlans.update': {
		riskLevel: 'destructive',
		description: 'Update Scheduled Plan.',
	},
	'selfServiceModels.allowedConnections.list': {
		riskLevel: 'read',
		description: 'Get self service allowed connections.',
	},
	'selfServiceModels.certification.update': {
		riskLevel: 'write',
		description: 'Update certification for a Self Service Explore.',
	},
	'selfServiceModels.lookml.get': {
		riskLevel: 'read',
		description: 'Get Self Service LookML.',
	},
	'selfServiceModels.upload.create': {
		riskLevel: 'write',
		description: 'Upload self serve model data.',
	},
	'session.get': {
		riskLevel: 'read',
		description: 'Get Auth (GET /session).',
	},
	'session.update': {
		riskLevel: 'write',
		description: 'Update Auth (PATCH /session).',
	},
	'sessionConfig.get': {
		riskLevel: 'read',
		description: 'Get Session Config (GET /session_config).',
	},
	'sessionConfig.update': {
		riskLevel: 'write',
		description: 'Update Session Config.',
	},
	'setting.get': {
		riskLevel: 'read',
		description: 'Get Setting (GET /setting).',
	},
	'setting.update': {
		riskLevel: 'destructive',
		description: 'Set Setting (PATCH /setting).',
	},
	'smtpSettings.create': {
		riskLevel: 'write',
		description: 'Set SMTP Setting (POST /smtp_settings).',
	},
	'smtpStatus.get': {
		riskLevel: 'read',
		description: 'Get SMTP Status (GET /smtp_status).',
	},
	'sqlInterfaceQueries.create': {
		riskLevel: 'write',
		description: 'Create SQL Interface Query.',
	},
	'sqlInterfaceQueries.metadata.get': {
		riskLevel: 'read',
		description: 'Get SQL Interface Query Metadata.',
	},
	'sqlInterfaceQueries.run': {
		riskLevel: 'destructive',
		description: 'Run SQL Interface Query.',
	},
	'sqlQueries.create': {
		riskLevel: 'write',
		description: 'Create SQL Runner Query.',
	},
	'sqlQueries.get': {
		riskLevel: 'read',
		description: 'Get SQL Runner Query.',
	},
	'sqlQueries.run': {
		riskLevel: 'destructive',
		description: 'Run SQL Runner Query.',
	},
	'sshPublicKey.get': {
		riskLevel: 'read',
		description: 'Get SSH Public Key (GET /ssh_public_key).',
	},
	'sshServer.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SSH Server (DELETE /ssh_server/{ssh_server_id}).',
	},
	'sshServer.get': {
		riskLevel: 'read',
		description: 'Get SSH Server (GET /ssh_server/{ssh_server_id}).',
	},
	'sshServer.test.get': {
		riskLevel: 'read',
		description: 'Test SSH Server (GET /ssh_server/{ssh_server_id}/test).',
	},
	'sshServer.update': {
		riskLevel: 'destructive',
		description: 'Update SSH Server (PATCH /ssh_server/{ssh_server_id}).',
	},
	'sshServers.create': {
		riskLevel: 'destructive',
		description: 'Create SSH Server (POST /ssh_servers).',
	},
	'sshServers.list': {
		riskLevel: 'read',
		description: 'Get All SSH Servers (GET /ssh_servers).',
	},
	'sshTunnel.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete SSH Tunnel (DELETE /ssh_tunnel/{ssh_tunnel_id}).',
	},
	'sshTunnel.get': {
		riskLevel: 'read',
		description: 'Get SSH Tunnel (GET /ssh_tunnel/{ssh_tunnel_id}).',
	},
	'sshTunnel.test.get': {
		riskLevel: 'read',
		description: 'Test SSH Tunnel (GET /ssh_tunnel/{ssh_tunnel_id}/test).',
	},
	'sshTunnel.update': {
		riskLevel: 'destructive',
		description: 'Update SSH Tunnel (PATCH /ssh_tunnel/{ssh_tunnel_id}).',
	},
	'sshTunnels.create': {
		riskLevel: 'destructive',
		description: 'Create SSH Tunnel (POST /ssh_tunnels).',
	},
	'sshTunnels.list': {
		riskLevel: 'read',
		description: 'Get All SSH Tunnels (GET /ssh_tunnels).',
	},
	'supportAccess.allowlist.create': {
		riskLevel: 'write',
		description: 'Add Support Access Allowlist Users.',
	},
	'supportAccess.allowlist.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Support Access Allowlist Entry.',
	},
	'supportAccess.allowlist.list': {
		riskLevel: 'read',
		description: 'Get Support Access Allowlist Users.',
	},
	'supportAccess.disable.update': {
		riskLevel: 'write',
		description: 'Disable Support Access.',
	},
	'supportAccess.enable.update': {
		riskLevel: 'write',
		description: 'Enable Support Access.',
	},
	'supportAccess.status.get': {
		riskLevel: 'read',
		description: 'Support Access Status.',
	},
	'themes.active.list': {
		riskLevel: 'read',
		description: 'Get Active Themes (GET /themes/active).',
	},
	'themes.create': {
		riskLevel: 'write',
		description: 'Create Theme (POST /themes).',
	},
	'themes.defaultTheme.get': {
		riskLevel: 'read',
		description: 'Get Default Theme (with type).',
	},
	'themes.defaultTheme.update': {
		riskLevel: 'write',
		description: 'Set Default Theme (with type).',
	},
	'themes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Theme (DELETE /themes/{theme_id}).',
	},
	'themes.get': {
		riskLevel: 'read',
		description: 'Get Theme (GET /themes/{theme_id}).',
	},
	'themes.list': {
		riskLevel: 'read',
		description: 'Get All Themes (GET /themes).',
	},
	'themes.search': {
		riskLevel: 'read',
		description: 'Search Themes (GET /themes/search).',
	},
	'themes.themeOrDefault.get': {
		riskLevel: 'read',
		description: 'Get Theme or Default.',
	},
	'themes.update': {
		riskLevel: 'write',
		description: 'Update Theme (PATCH /themes/{theme_id}).',
	},
	'themes.validate': {
		riskLevel: 'write',
		description: 'Validate Theme (POST /themes/validate).',
	},
	'timezones.list': {
		riskLevel: 'read',
		description: 'Get All Timezones (GET /timezones).',
	},
	'userAttributes.create': {
		riskLevel: 'write',
		description: 'Create User Attribute.',
	},
	'userAttributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Attribute.',
	},
	'userAttributes.get': {
		riskLevel: 'read',
		description:
			'Get User Attribute (GET /user_attributes/{user_attribute_id}).',
	},
	'userAttributes.groupValues.create': {
		riskLevel: 'write',
		description: 'Set User Attribute Group Values.',
	},
	'userAttributes.groupValues.list': {
		riskLevel: 'read',
		description: 'Get User Attribute Group Values.',
	},
	'userAttributes.list': {
		riskLevel: 'read',
		description: 'Get All User Attributes.',
	},
	'userAttributes.update': {
		riskLevel: 'write',
		description: 'Update User Attribute.',
	},
	'userDbConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User DB Connection.',
	},
	'userDbConnections.list': {
		riskLevel: 'read',
		description: 'Get All User DB Connections.',
	},
	'userDbConnections.update': {
		riskLevel: 'write',
		description: 'Update User DB Connection.',
	},
	'userLoginLockout.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Login Lockout.',
	},
	'userLoginLockouts.list': {
		riskLevel: 'read',
		description: 'Get All User Login Lockouts.',
	},
	'userLoginLockouts.search': {
		riskLevel: 'read',
		description: 'Search User Login Lockouts.',
	},
	'users.attributeValues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Attribute User Value.',
	},
	'users.attributeValues.list': {
		riskLevel: 'read',
		description: 'Get User Attribute Values.',
	},
	'users.attributeValues.update': {
		riskLevel: 'write',
		description: 'Set User Attribute User Value.',
	},
	'users.create': {
		riskLevel: 'write',
		description: 'Create User (POST /users).',
	},
	'users.credential.get': {
		riskLevel: 'read',
		description: 'Get User by Credential Id.',
	},
	'users.credentialsApi3.create': {
		riskLevel: 'destructive',
		description: 'Create API Credential.',
	},
	'users.credentialsApi3.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete API Credential.',
	},
	'users.credentialsApi3.get': {
		riskLevel: 'destructive',
		description:
			'Get API Credential (GET /users/{user_id}/credentials_api3/{credentials_api3_id}).',
	},
	'users.credentialsApi3.list': {
		riskLevel: 'destructive',
		description: 'Get All API Credentials.',
	},
	'users.credentialsApi3.update': {
		riskLevel: 'destructive',
		description: 'Update API Credential.',
	},
	'users.credentialsEmail.create': {
		riskLevel: 'destructive',
		description: 'Create Email/Password Credential.',
	},
	'users.credentialsEmail.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Email/Password Credential.',
	},
	'users.credentialsEmail.get': {
		riskLevel: 'destructive',
		description: 'Get Email/Password Credential.',
	},
	'users.credentialsEmail.update': {
		riskLevel: 'destructive',
		description: 'Update Email/Password Credential.',
	},
	'users.credentialsEmailPasswordReset.create': {
		riskLevel: 'destructive',
		description: 'Create Password Reset Token.',
	},
	'users.credentialsEmailSendPasswordReset.create': {
		riskLevel: 'destructive',
		description: 'Send Password Reset Token.',
	},
	'users.credentialsEmbed.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Embedding Credential.',
	},
	'users.credentialsEmbed.get': {
		riskLevel: 'destructive',
		description: 'Get Embedding Credential.',
	},
	'users.credentialsEmbed.list': {
		riskLevel: 'destructive',
		description: 'Get All Embedding Credentials.',
	},
	'users.credentialsGoogle.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Google Auth Credential.',
	},
	'users.credentialsGoogle.get': {
		riskLevel: 'destructive',
		description: 'Get Google Auth Credential.',
	},
	'users.credentialsLdap.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete LDAP Credential.',
	},
	'users.credentialsLdap.get': {
		riskLevel: 'destructive',
		description: 'Get LDAP Credential (GET /users/{user_id}/credentials_ldap).',
	},
	'users.credentialsLookerOpenid.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Looker OpenId Credential.',
	},
	'users.credentialsLookerOpenid.get': {
		riskLevel: 'destructive',
		description: 'Get Looker OpenId Credential.',
	},
	'users.credentialsOidc.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete OIDC Auth Credential.',
	},
	'users.credentialsOidc.get': {
		riskLevel: 'destructive',
		description: 'Get OIDC Auth Credential.',
	},
	'users.credentialsSaml.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Saml Auth Credential.',
	},
	'users.credentialsSaml.get': {
		riskLevel: 'destructive',
		description: 'Get Saml Auth Credential.',
	},
	'users.credentialsTotp.create': {
		riskLevel: 'destructive',
		description: 'Create Two-Factor Credential.',
	},
	'users.credentialsTotp.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Two-Factor Credential.',
	},
	'users.credentialsTotp.get': {
		riskLevel: 'destructive',
		description: 'Get Two-Factor Credential.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User (DELETE /users/{user_id}).',
	},
	'users.embedUser.create': {
		riskLevel: 'write',
		description: 'Create an embed user from an external user ID.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get User by Id (GET /users/{user_id}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get All Users (GET /users).',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'Get Current User (GET /user).',
	},
	'users.roles.list': {
		riskLevel: 'read',
		description: 'Get User Roles (GET /users/{user_id}/roles).',
	},
	'users.roles.update': {
		riskLevel: 'write',
		description: 'Set User Roles (PUT /users/{user_id}/roles).',
	},
	'users.search': {
		riskLevel: 'read',
		description: 'Search Users (GET /users/search).',
	},
	'users.searchNames.search': {
		riskLevel: 'read',
		description: 'Search User Names (GET /users/search/names/{pattern}).',
	},
	'users.serviceAccounts.create': {
		riskLevel: 'write',
		description: 'Create Service Account.',
	},
	'users.serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Service Account.',
	},
	'users.serviceAccounts.update': {
		riskLevel: 'write',
		description: 'Update Service Account.',
	},
	'users.sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Web Login Session.',
	},
	'users.sessions.get': {
		riskLevel: 'read',
		description: 'Get Web Login Session.',
	},
	'users.sessions.list': {
		riskLevel: 'read',
		description: 'Get All Web Login Sessions.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update User (PATCH /users/{user_id}).',
	},
	'users.updateEmails.create': {
		riskLevel: 'write',
		description: 'Wipeout User Emails (POST /users/{user_id}/update_emails).',
	},
	'versions.get': {
		riskLevel: 'read',
		description: 'Get ApiVersion (GET /versions).',
	},
	'workforceConfig.get': {
		riskLevel: 'read',
		description: 'Get Workforce Configuration.',
	},
	'workforceConfig.update': {
		riskLevel: 'write',
		description: 'Update Workforce Configuration.',
	},
	'workforceTestConfigs.create': {
		riskLevel: 'write',
		description: 'Create Workforce Test Configuration.',
	},
	'workforceTestConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Workforce Test Configuration.',
	},
	'workforceTestConfigs.get': {
		riskLevel: 'read',
		description: 'Get Workforce Test Configuration.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Get Workspace (GET /workspaces/{workspace_id}).',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'Get All Workspaces (GET /workspaces).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof lookerEndpointsNested>;
