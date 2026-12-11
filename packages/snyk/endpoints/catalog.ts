// Generated with endpoints/operation-types.ts from Snyk's OpenAPI spec:
// one entry per operation in snyk-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { snykSchemaEntry } from './openapi-schema';
import { createSnykOperation as op } from './operations';

export const snykEndpointsNested = {
	aiBoms: {
		create: op('aiBoms.create'),
		get: op('aiBoms.get'),
		getJob: op('aiBoms.getJob'),
		upload: op('aiBoms.upload'),
	},
	appInstalls: {
		create: op('appInstalls.create'),
		delete: op('appInstalls.delete'),
		list: op('appInstalls.list'),
		manageSecret: op('appInstalls.manageSecret'),
	},
	apps: {
		create: op('apps.create'),
		delete: op('apps.delete'),
		get: op('apps.get'),
		list: op('apps.list'),
		manageSecret: op('apps.manageSecret'),
		update: op('apps.update'),
	},
	auditLogs: {
		search: op('auditLogs.search'),
	},
	brokerConnections: {
		list: op('brokerConnections.list'),
	},
	cloud: {
		environments: {
			create: op('cloud.environments.create'),
			delete: op('cloud.environments.delete'),
			list: op('cloud.environments.list'),
			update: op('cloud.environments.update'),
		},
		permissions: {
			generate: op('cloud.permissions.generate'),
		},
		resources: {
			list: op('cloud.resources.list'),
		},
		scans: {
			create: op('cloud.scans.create'),
			get: op('cloud.scans.get'),
			list: op('cloud.scans.list'),
		},
	},
	collections: {
		addProjects: op('collections.addProjects'),
		create: op('collections.create'),
		delete: op('collections.delete'),
		get: op('collections.get'),
		list: op('collections.list'),
		listProjects: op('collections.listProjects'),
		removeProjects: op('collections.removeProjects'),
		update: op('collections.update'),
	},
	containerImages: {
		get: op('containerImages.get'),
		list: op('containerImages.list'),
		listTargetRefs: op('containerImages.listTargetRefs'),
	},
	containerImportPolicies: {
		create: op('containerImportPolicies.create'),
		delete: op('containerImportPolicies.delete'),
		dryRun: op('containerImportPolicies.dryRun'),
		get: op('containerImportPolicies.get'),
		getDryRun: op('containerImportPolicies.getDryRun'),
		update: op('containerImportPolicies.update'),
	},
	customBaseImages: {
		create: op('customBaseImages.create'),
		delete: op('customBaseImages.delete'),
		get: op('customBaseImages.get'),
		list: op('customBaseImages.list'),
		update: op('customBaseImages.update'),
	},
	depGraphs: {
		monitor: op('depGraphs.monitor'),
		test: op('depGraphs.test'),
	},
	dependencies: {
		list: op('dependencies.list'),
	},
	ecosystemPackages: {
		get: op('ecosystemPackages.get'),
		getVersion: op('ecosystemPackages.getVersion'),
	},
	entitlements: {
		get: op('entitlements.get'),
		list: op('entitlements.list'),
	},
	exports: {
		create: op('exports.create'),
		getResult: op('exports.getResult'),
		getStatus: op('exports.getStatus'),
	},
	findingsDocuments: {
		create: op('findingsDocuments.create'),
		get: op('findingsDocuments.get'),
		getJob: op('findingsDocuments.getJob'),
	},
	groups: {
		appInstalls: {
			create: op('groups.appInstalls.create'),
			delete: op('groups.appInstalls.delete'),
			list: op('groups.appInstalls.list'),
			manageSecret: op('groups.appInstalls.manageSecret'),
		},
		assets: {
			get: op('groups.assets.get'),
			listProjects: op('groups.assets.listProjects'),
			listRelatedAssets: op('groups.assets.listRelatedAssets'),
			search: op('groups.assets.search'),
			update: op('groups.assets.update'),
		},
		auditLogs: {
			search: op('groups.auditLogs.search'),
		},
		brokerSettings: {
			create: op('groups.brokerSettings.create'),
			delete: op('groups.brokerSettings.delete'),
			get: op('groups.brokerSettings.get'),
		},
		exports: {
			create: op('groups.exports.create'),
			getResult: op('groups.exports.getResult'),
			getStatus: op('groups.exports.getStatus'),
		},
		get: op('groups.get'),
		iacSettings: {
			get: op('groups.iacSettings.get'),
			update: op('groups.iacSettings.update'),
		},
		inventoryAssets: {
			createSearch: op('groups.inventoryAssets.createSearch'),
			get: op('groups.inventoryAssets.get'),
			getId: op('groups.inventoryAssets.getId'),
			list: op('groups.inventoryAssets.list'),
			listFilterValues: op('groups.inventoryAssets.listFilterValues'),
			listFilters: op('groups.inventoryAssets.listFilters'),
			listGroupingValues: op('groups.inventoryAssets.listGroupingValues'),
			listGroupings: op('groups.inventoryAssets.listGroupings'),
			listProjects: op('groups.inventoryAssets.listProjects'),
			listSearchResults: op('groups.inventoryAssets.listSearchResults'),
			listTargets: op('groups.inventoryAssets.listTargets'),
			lookup: op('groups.inventoryAssets.lookup'),
			update: op('groups.inventoryAssets.update'),
			updateMany: op('groups.inventoryAssets.updateMany'),
		},
		issues: {
			get: op('groups.issues.get'),
			list: op('groups.issues.list'),
		},
		list: op('groups.list'),
		memberships: {
			create: op('groups.memberships.create'),
			delete: op('groups.memberships.delete'),
			list: op('groups.memberships.list'),
			update: op('groups.memberships.update'),
		},
		orgMemberships: {
			list: op('groups.orgMemberships.list'),
		},
		orgs: {
			list: op('groups.orgs.list'),
		},
		policies: {
			create: op('groups.policies.create'),
			delete: op('groups.policies.delete'),
			list: op('groups.policies.list'),
			update: op('groups.policies.update'),
		},
		pullRequestTemplate: {
			create: op('groups.pullRequestTemplate.create'),
			delete: op('groups.pullRequestTemplate.delete'),
			get: op('groups.pullRequestTemplate.get'),
		},
		repositoryAliases: {
			create: op('groups.repositoryAliases.create'),
			deleteMany: op('groups.repositoryAliases.deleteMany'),
			list: op('groups.repositoryAliases.list'),
		},
		roles: {
			list: op('groups.roles.list'),
		},
		ruleExtensionAssignments: {
			create: op('groups.ruleExtensionAssignments.create'),
			deleteMany: op('groups.ruleExtensionAssignments.deleteMany'),
			list: op('groups.ruleExtensionAssignments.list'),
		},
		sastRuleExtensions: {
			create: op('groups.sastRuleExtensions.create'),
			delete: op('groups.sastRuleExtensions.delete'),
			get: op('groups.sastRuleExtensions.get'),
			getTest: op('groups.sastRuleExtensions.getTest'),
			list: op('groups.sastRuleExtensions.list'),
			listTestResults: op('groups.sastRuleExtensions.listTestResults'),
			runTest: op('groups.sastRuleExtensions.runTest'),
			update: op('groups.sastRuleExtensions.update'),
		},
		secretsRuleExtensions: {
			create: op('groups.secretsRuleExtensions.create'),
			delete: op('groups.secretsRuleExtensions.delete'),
			get: op('groups.secretsRuleExtensions.get'),
			list: op('groups.secretsRuleExtensions.list'),
			update: op('groups.secretsRuleExtensions.update'),
		},
		serviceAccounts: {
			create: op('groups.serviceAccounts.create'),
			delete: op('groups.serviceAccounts.delete'),
			get: op('groups.serviceAccounts.get'),
			list: op('groups.serviceAccounts.list'),
			manageSecret: op('groups.serviceAccounts.manageSecret'),
			update: op('groups.serviceAccounts.update'),
		},
		settings: {
			get: op('groups.settings.get'),
			update: op('groups.settings.update'),
		},
		ssoConnections: {
			deleteUser: op('groups.ssoConnections.deleteUser'),
			list: op('groups.ssoConnections.list'),
			listUsers: op('groups.ssoConnections.listUsers'),
		},
		tags: {
			delete: op('groups.tags.delete'),
			list: op('groups.tags.list'),
		},
		users: {
			update: op('groups.users.update'),
		},
	},
	ignores: {
		create: op('ignores.create'),
		delete: op('ignores.delete'),
		get: op('ignores.get'),
		list: op('ignores.list'),
		replace: op('ignores.replace'),
	},
	integrations: {
		clone: op('integrations.clone'),
		create: op('integrations.create'),
		deleteCredentials: op('integrations.deleteCredentials'),
		getByType: op('integrations.getByType'),
		getImportJob: op('integrations.getImportJob'),
		getSettings: op('integrations.getSettings'),
		importTargets: op('integrations.importTargets'),
		list: op('integrations.list'),
		provisionBrokerToken: op('integrations.provisionBrokerToken'),
		switchBrokerToken: op('integrations.switchBrokerToken'),
		update: op('integrations.update'),
		updateSettings: op('integrations.updateSettings'),
	},
	inventoryAssets: {
		createSearch: op('inventoryAssets.createSearch'),
		get: op('inventoryAssets.get'),
		getId: op('inventoryAssets.getId'),
		list: op('inventoryAssets.list'),
		listFilterValues: op('inventoryAssets.listFilterValues'),
		listFilters: op('inventoryAssets.listFilters'),
		listGroupingValues: op('inventoryAssets.listGroupingValues'),
		listGroupings: op('inventoryAssets.listGroupings'),
		listProjects: op('inventoryAssets.listProjects'),
		listSearchResults: op('inventoryAssets.listSearchResults'),
		listTargets: op('inventoryAssets.listTargets'),
		lookup: op('inventoryAssets.lookup'),
		update: op('inventoryAssets.update'),
		updateMany: op('inventoryAssets.updateMany'),
	},
	invites: {
		create: op('invites.create'),
		delete: op('invites.delete'),
		list: op('invites.list'),
	},
	issues: {
		get: op('issues.get'),
		list: op('issues.list'),
	},
	licenses: {
		list: op('licenses.list'),
	},
	memberships: {
		create: op('memberships.create'),
		delete: op('memberships.delete'),
		list: op('memberships.list'),
		update: op('memberships.update'),
	},
	openapi: {
		get: op('openapi.get'),
		listVersions: op('openapi.listVersions'),
	},
	orgs: {
		create: op('orgs.create'),
		delete: op('orgs.delete'),
		get: op('orgs.get'),
		getNotificationSettings: op('orgs.getNotificationSettings'),
		getSettings: op('orgs.getSettings'),
		list: op('orgs.list'),
		update: op('orgs.update'),
		updateNotificationSettings: op('orgs.updateNotificationSettings'),
		updateSettings: op('orgs.updateSettings'),
	},
	packageTests: {
		runComposerFile: op('packageTests.runComposerFile'),
		runGolangdepFile: op('packageTests.runGolangdepFile'),
		runGovendorFile: op('packageTests.runGovendorFile'),
		runGradle: op('packageTests.runGradle'),
		runGradleFile: op('packageTests.runGradleFile'),
		runMaven: op('packageTests.runMaven'),
		runMavenFile: op('packageTests.runMavenFile'),
		runNpm: op('packageTests.runNpm'),
		runNpmFile: op('packageTests.runNpmFile'),
		runPip: op('packageTests.runPip'),
		runPipFile: op('packageTests.runPipFile'),
		runRubygems: op('packageTests.runRubygems'),
		runRubygemsFile: op('packageTests.runRubygemsFile'),
		runSbt: op('packageTests.runSbt'),
		runSbtFile: op('packageTests.runSbtFile'),
		runYarnFile: op('packageTests.runYarnFile'),
	},
	packages: {
		listIssues: op('packages.listIssues'),
		listIssuesForMany: op('packages.listIssuesForMany'),
	},
	policies: {
		create: op('policies.create'),
		delete: op('policies.delete'),
		get: op('policies.get'),
		list: op('policies.list'),
		listEvents: op('policies.listEvents'),
		update: op('policies.update'),
	},
	projects: {
		activate: op('projects.activate'),
		addTag: op('projects.addTag'),
		applyAttributes: op('projects.applyAttributes'),
		createJiraIssue: op('projects.createJiraIssue'),
		deactivate: op('projects.deactivate'),
		delete: op('projects.delete'),
		deleteMany: op('projects.deleteMany'),
		deleteSettings: op('projects.deleteSettings'),
		get: op('projects.get'),
		getDepGraph: op('projects.getDepGraph'),
		getSbom: op('projects.getSbom'),
		getSettings: op('projects.getSettings'),
		list: op('projects.list'),
		listAggregatedIssues: op('projects.listAggregatedIssues'),
		listIssuePaths: op('projects.listIssuePaths'),
		listJiraIssues: op('projects.listJiraIssues'),
		listSnapshotAggregatedIssues: op('projects.listSnapshotAggregatedIssues'),
		listSnapshotIssuePaths: op('projects.listSnapshotIssuePaths'),
		listSnapshots: op('projects.listSnapshots'),
		move: op('projects.move'),
		removeTag: op('projects.removeTag'),
		update: op('projects.update'),
		updateSettings: op('projects.updateSettings'),
	},
	provisions: {
		create: op('provisions.create'),
		delete: op('provisions.delete'),
		list: op('provisions.list'),
	},
	reporting: {
		countIssues: op('reporting.countIssues'),
		countLatestIssues: op('reporting.countLatestIssues'),
		countLatestProjects: op('reporting.countLatestProjects'),
		countProjects: op('reporting.countProjects'),
		countTests: op('reporting.countTests'),
		listIssues: op('reporting.listIssues'),
		listLatestIssues: op('reporting.listLatestIssues'),
	},
	repositoryAliases: {
		create: op('repositoryAliases.create'),
		deleteMany: op('repositoryAliases.deleteMany'),
		list: op('repositoryAliases.list'),
	},
	sbomTests: {
		create: op('sbomTests.create'),
		get: op('sbomTests.get'),
		listResults: op('sbomTests.listResults'),
	},
	self: {
		appInstalls: {
			list: op('self.appInstalls.list'),
			revoke: op('self.appInstalls.revoke'),
		},
		appSessions: {
			list: op('self.appSessions.list'),
			revoke: op('self.appSessions.revoke'),
		},
		apps: {
			list: op('self.apps.list'),
			revoke: op('self.apps.revoke'),
		},
		get: op('self.get'),
		getOrgNotificationSettings: op('self.getOrgNotificationSettings'),
		getProjectNotificationSettings: op('self.getProjectNotificationSettings'),
		listAccessRequests: op('self.listAccessRequests'),
		personalAccessTokens: {
			list: op('self.personalAccessTokens.list'),
			revoke: op('self.personalAccessTokens.revoke'),
		},
		updateOrgNotificationSettings: op('self.updateOrgNotificationSettings'),
		updateProjectNotificationSettings: op(
			'self.updateProjectNotificationSettings',
		),
	},
	serviceAccounts: {
		create: op('serviceAccounts.create'),
		delete: op('serviceAccounts.delete'),
		get: op('serviceAccounts.get'),
		list: op('serviceAccounts.list'),
		manageSecret: op('serviceAccounts.manageSecret'),
		update: op('serviceAccounts.update'),
	},
	settings: {
		broker: {
			create: op('settings.broker.create'),
			delete: op('settings.broker.delete'),
			get: op('settings.broker.get'),
		},
		ecosystemBroker: {
			get: op('settings.ecosystemBroker.get'),
			update: op('settings.ecosystemBroker.update'),
		},
		iac: {
			get: op('settings.iac.get'),
			update: op('settings.iac.update'),
		},
		openSource: {
			get: op('settings.openSource.get'),
		},
		openSourceLanguages: {
			list: op('settings.openSourceLanguages.list'),
			update: op('settings.openSourceLanguages.update'),
		},
		privateRegistries: {
			get: op('settings.privateRegistries.get'),
			update: op('settings.privateRegistries.update'),
		},
		sast: {
			get: op('settings.sast.get'),
			update: op('settings.sast.update'),
		},
		secrets: {
			get: op('settings.secrets.get'),
			update: op('settings.secrets.update'),
		},
	},
	slack: {
		createDefaultSettings: op('slack.createDefaultSettings'),
		createProjectSettings: op('slack.createProjectSettings'),
		deleteDefaultSettings: op('slack.deleteDefaultSettings'),
		deleteProjectSettings: op('slack.deleteProjectSettings'),
		getChannel: op('slack.getChannel'),
		getDefaultSettings: op('slack.getDefaultSettings'),
		listChannels: op('slack.listChannels'),
		listProjectSettings: op('slack.listProjectSettings'),
		updateProjectSettings: op('slack.updateProjectSettings'),
	},
	targets: {
		delete: op('targets.delete'),
		get: op('targets.get'),
		list: op('targets.list'),
	},
	tenants: {
		appInstalls: {
			create: op('tenants.appInstalls.create'),
			delete: op('tenants.appInstalls.delete'),
			list: op('tenants.appInstalls.list'),
			manageSecret: op('tenants.appInstalls.manageSecret'),
		},
		brokerConnections: {
			create: op('tenants.brokerConnections.create'),
			createIntegration: op('tenants.brokerConnections.createIntegration'),
			delete: op('tenants.brokerConnections.delete'),
			deleteAll: op('tenants.brokerConnections.deleteAll'),
			deleteIntegration: op('tenants.brokerConnections.deleteIntegration'),
			get: op('tenants.brokerConnections.get'),
			list: op('tenants.brokerConnections.list'),
			listIntegrations: op('tenants.brokerConnections.listIntegrations'),
			listMigrationOrgs: op('tenants.brokerConnections.listMigrationOrgs'),
			migrate: op('tenants.brokerConnections.migrate'),
			update: op('tenants.brokerConnections.update'),
		},
		brokerContexts: {
			create: op('tenants.brokerContexts.create'),
			delete: op('tenants.brokerContexts.delete'),
			deleteIntegration: op('tenants.brokerContexts.deleteIntegration'),
			get: op('tenants.brokerContexts.get'),
			list: op('tenants.brokerContexts.list'),
			listForConnection: op('tenants.brokerContexts.listForConnection'),
			update: op('tenants.brokerContexts.update'),
			updateIntegration: op('tenants.brokerContexts.updateIntegration'),
		},
		brokerCredentials: {
			create: op('tenants.brokerCredentials.create'),
			delete: op('tenants.brokerCredentials.delete'),
			get: op('tenants.brokerCredentials.get'),
			list: op('tenants.brokerCredentials.list'),
			update: op('tenants.brokerCredentials.update'),
		},
		brokerDeployments: {
			create: op('tenants.brokerDeployments.create'),
			delete: op('tenants.brokerDeployments.delete'),
			list: op('tenants.brokerDeployments.list'),
			listForInstall: op('tenants.brokerDeployments.listForInstall'),
			update: op('tenants.brokerDeployments.update'),
		},
		get: op('tenants.get'),
		inventoryAssets: {
			createSearch: op('tenants.inventoryAssets.createSearch'),
			get: op('tenants.inventoryAssets.get'),
			getId: op('tenants.inventoryAssets.getId'),
			list: op('tenants.inventoryAssets.list'),
			listFilterValues: op('tenants.inventoryAssets.listFilterValues'),
			listFilters: op('tenants.inventoryAssets.listFilters'),
			listGroupingValues: op('tenants.inventoryAssets.listGroupingValues'),
			listGroupings: op('tenants.inventoryAssets.listGroupings'),
			listProjects: op('tenants.inventoryAssets.listProjects'),
			listSearchResults: op('tenants.inventoryAssets.listSearchResults'),
			listTargets: op('tenants.inventoryAssets.listTargets'),
			lookup: op('tenants.inventoryAssets.lookup'),
			update: op('tenants.inventoryAssets.update'),
			updateMany: op('tenants.inventoryAssets.updateMany'),
		},
		list: op('tenants.list'),
		memberships: {
			delete: op('tenants.memberships.delete'),
			list: op('tenants.memberships.list'),
			update: op('tenants.memberships.update'),
		},
		riskModels: {
			get: op('tenants.riskModels.get'),
			list: op('tenants.riskModels.list'),
		},
		roles: {
			create: op('tenants.roles.create'),
			delete: op('tenants.roles.delete'),
			get: op('tenants.roles.get'),
			list: op('tenants.roles.list'),
			update: op('tenants.roles.update'),
		},
		update: op('tenants.update'),
	},
	tests: {
		create: op('tests.create'),
		get: op('tests.get'),
		getJob: op('tests.getJob'),
		listComponentFindings: op('tests.listComponentFindings'),
		listFindings: op('tests.listFindings'),
	},
	uploadRevisions: {
		create: op('uploadRevisions.create'),
		seal: op('uploadRevisions.seal'),
		uploadFiles: op('uploadRevisions.uploadFiles'),
	},
	users: {
		get: op('users.get'),
		getDetails: op('users.getDetails'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		ping: op('webhooks.ping'),
	},
} as const;

export const snykEndpointSchemas = {
	'aiBoms.create': snykSchemaEntry('aiBoms.create'),
	'aiBoms.get': snykSchemaEntry('aiBoms.get'),
	'aiBoms.getJob': snykSchemaEntry('aiBoms.getJob'),
	'aiBoms.upload': snykSchemaEntry('aiBoms.upload'),
	'appInstalls.create': snykSchemaEntry('appInstalls.create'),
	'appInstalls.delete': snykSchemaEntry('appInstalls.delete'),
	'appInstalls.list': snykSchemaEntry('appInstalls.list'),
	'appInstalls.manageSecret': snykSchemaEntry('appInstalls.manageSecret'),
	'apps.create': snykSchemaEntry('apps.create'),
	'apps.delete': snykSchemaEntry('apps.delete'),
	'apps.get': snykSchemaEntry('apps.get'),
	'apps.list': snykSchemaEntry('apps.list'),
	'apps.manageSecret': snykSchemaEntry('apps.manageSecret'),
	'apps.update': snykSchemaEntry('apps.update'),
	'auditLogs.search': snykSchemaEntry('auditLogs.search'),
	'brokerConnections.list': snykSchemaEntry('brokerConnections.list'),
	'cloud.environments.create': snykSchemaEntry('cloud.environments.create'),
	'cloud.environments.delete': snykSchemaEntry('cloud.environments.delete'),
	'cloud.environments.list': snykSchemaEntry('cloud.environments.list'),
	'cloud.environments.update': snykSchemaEntry('cloud.environments.update'),
	'cloud.permissions.generate': snykSchemaEntry('cloud.permissions.generate'),
	'cloud.resources.list': snykSchemaEntry('cloud.resources.list'),
	'cloud.scans.create': snykSchemaEntry('cloud.scans.create'),
	'cloud.scans.get': snykSchemaEntry('cloud.scans.get'),
	'cloud.scans.list': snykSchemaEntry('cloud.scans.list'),
	'collections.addProjects': snykSchemaEntry('collections.addProjects'),
	'collections.create': snykSchemaEntry('collections.create'),
	'collections.delete': snykSchemaEntry('collections.delete'),
	'collections.get': snykSchemaEntry('collections.get'),
	'collections.list': snykSchemaEntry('collections.list'),
	'collections.listProjects': snykSchemaEntry('collections.listProjects'),
	'collections.removeProjects': snykSchemaEntry('collections.removeProjects'),
	'collections.update': snykSchemaEntry('collections.update'),
	'containerImages.get': snykSchemaEntry('containerImages.get'),
	'containerImages.list': snykSchemaEntry('containerImages.list'),
	'containerImages.listTargetRefs': snykSchemaEntry(
		'containerImages.listTargetRefs',
	),
	'containerImportPolicies.create': snykSchemaEntry(
		'containerImportPolicies.create',
	),
	'containerImportPolicies.delete': snykSchemaEntry(
		'containerImportPolicies.delete',
	),
	'containerImportPolicies.dryRun': snykSchemaEntry(
		'containerImportPolicies.dryRun',
	),
	'containerImportPolicies.get': snykSchemaEntry('containerImportPolicies.get'),
	'containerImportPolicies.getDryRun': snykSchemaEntry(
		'containerImportPolicies.getDryRun',
	),
	'containerImportPolicies.update': snykSchemaEntry(
		'containerImportPolicies.update',
	),
	'customBaseImages.create': snykSchemaEntry('customBaseImages.create'),
	'customBaseImages.delete': snykSchemaEntry('customBaseImages.delete'),
	'customBaseImages.get': snykSchemaEntry('customBaseImages.get'),
	'customBaseImages.list': snykSchemaEntry('customBaseImages.list'),
	'customBaseImages.update': snykSchemaEntry('customBaseImages.update'),
	'depGraphs.monitor': snykSchemaEntry('depGraphs.monitor'),
	'depGraphs.test': snykSchemaEntry('depGraphs.test'),
	'dependencies.list': snykSchemaEntry('dependencies.list'),
	'ecosystemPackages.get': snykSchemaEntry('ecosystemPackages.get'),
	'ecosystemPackages.getVersion': snykSchemaEntry(
		'ecosystemPackages.getVersion',
	),
	'entitlements.get': snykSchemaEntry('entitlements.get'),
	'entitlements.list': snykSchemaEntry('entitlements.list'),
	'exports.create': snykSchemaEntry('exports.create'),
	'exports.getResult': snykSchemaEntry('exports.getResult'),
	'exports.getStatus': snykSchemaEntry('exports.getStatus'),
	'findingsDocuments.create': snykSchemaEntry('findingsDocuments.create'),
	'findingsDocuments.get': snykSchemaEntry('findingsDocuments.get'),
	'findingsDocuments.getJob': snykSchemaEntry('findingsDocuments.getJob'),
	'groups.appInstalls.create': snykSchemaEntry('groups.appInstalls.create'),
	'groups.appInstalls.delete': snykSchemaEntry('groups.appInstalls.delete'),
	'groups.appInstalls.list': snykSchemaEntry('groups.appInstalls.list'),
	'groups.appInstalls.manageSecret': snykSchemaEntry(
		'groups.appInstalls.manageSecret',
	),
	'groups.assets.get': snykSchemaEntry('groups.assets.get'),
	'groups.assets.listProjects': snykSchemaEntry('groups.assets.listProjects'),
	'groups.assets.listRelatedAssets': snykSchemaEntry(
		'groups.assets.listRelatedAssets',
	),
	'groups.assets.search': snykSchemaEntry('groups.assets.search'),
	'groups.assets.update': snykSchemaEntry('groups.assets.update'),
	'groups.auditLogs.search': snykSchemaEntry('groups.auditLogs.search'),
	'groups.brokerSettings.create': snykSchemaEntry(
		'groups.brokerSettings.create',
	),
	'groups.brokerSettings.delete': snykSchemaEntry(
		'groups.brokerSettings.delete',
	),
	'groups.brokerSettings.get': snykSchemaEntry('groups.brokerSettings.get'),
	'groups.exports.create': snykSchemaEntry('groups.exports.create'),
	'groups.exports.getResult': snykSchemaEntry('groups.exports.getResult'),
	'groups.exports.getStatus': snykSchemaEntry('groups.exports.getStatus'),
	'groups.get': snykSchemaEntry('groups.get'),
	'groups.iacSettings.get': snykSchemaEntry('groups.iacSettings.get'),
	'groups.iacSettings.update': snykSchemaEntry('groups.iacSettings.update'),
	'groups.inventoryAssets.createSearch': snykSchemaEntry(
		'groups.inventoryAssets.createSearch',
	),
	'groups.inventoryAssets.get': snykSchemaEntry('groups.inventoryAssets.get'),
	'groups.inventoryAssets.getId': snykSchemaEntry(
		'groups.inventoryAssets.getId',
	),
	'groups.inventoryAssets.list': snykSchemaEntry('groups.inventoryAssets.list'),
	'groups.inventoryAssets.listFilterValues': snykSchemaEntry(
		'groups.inventoryAssets.listFilterValues',
	),
	'groups.inventoryAssets.listFilters': snykSchemaEntry(
		'groups.inventoryAssets.listFilters',
	),
	'groups.inventoryAssets.listGroupingValues': snykSchemaEntry(
		'groups.inventoryAssets.listGroupingValues',
	),
	'groups.inventoryAssets.listGroupings': snykSchemaEntry(
		'groups.inventoryAssets.listGroupings',
	),
	'groups.inventoryAssets.listProjects': snykSchemaEntry(
		'groups.inventoryAssets.listProjects',
	),
	'groups.inventoryAssets.listSearchResults': snykSchemaEntry(
		'groups.inventoryAssets.listSearchResults',
	),
	'groups.inventoryAssets.listTargets': snykSchemaEntry(
		'groups.inventoryAssets.listTargets',
	),
	'groups.inventoryAssets.lookup': snykSchemaEntry(
		'groups.inventoryAssets.lookup',
	),
	'groups.inventoryAssets.update': snykSchemaEntry(
		'groups.inventoryAssets.update',
	),
	'groups.inventoryAssets.updateMany': snykSchemaEntry(
		'groups.inventoryAssets.updateMany',
	),
	'groups.issues.get': snykSchemaEntry('groups.issues.get'),
	'groups.issues.list': snykSchemaEntry('groups.issues.list'),
	'groups.list': snykSchemaEntry('groups.list'),
	'groups.memberships.create': snykSchemaEntry('groups.memberships.create'),
	'groups.memberships.delete': snykSchemaEntry('groups.memberships.delete'),
	'groups.memberships.list': snykSchemaEntry('groups.memberships.list'),
	'groups.memberships.update': snykSchemaEntry('groups.memberships.update'),
	'groups.orgMemberships.list': snykSchemaEntry('groups.orgMemberships.list'),
	'groups.orgs.list': snykSchemaEntry('groups.orgs.list'),
	'groups.policies.create': snykSchemaEntry('groups.policies.create'),
	'groups.policies.delete': snykSchemaEntry('groups.policies.delete'),
	'groups.policies.list': snykSchemaEntry('groups.policies.list'),
	'groups.policies.update': snykSchemaEntry('groups.policies.update'),
	'groups.pullRequestTemplate.create': snykSchemaEntry(
		'groups.pullRequestTemplate.create',
	),
	'groups.pullRequestTemplate.delete': snykSchemaEntry(
		'groups.pullRequestTemplate.delete',
	),
	'groups.pullRequestTemplate.get': snykSchemaEntry(
		'groups.pullRequestTemplate.get',
	),
	'groups.repositoryAliases.create': snykSchemaEntry(
		'groups.repositoryAliases.create',
	),
	'groups.repositoryAliases.deleteMany': snykSchemaEntry(
		'groups.repositoryAliases.deleteMany',
	),
	'groups.repositoryAliases.list': snykSchemaEntry(
		'groups.repositoryAliases.list',
	),
	'groups.roles.list': snykSchemaEntry('groups.roles.list'),
	'groups.ruleExtensionAssignments.create': snykSchemaEntry(
		'groups.ruleExtensionAssignments.create',
	),
	'groups.ruleExtensionAssignments.deleteMany': snykSchemaEntry(
		'groups.ruleExtensionAssignments.deleteMany',
	),
	'groups.ruleExtensionAssignments.list': snykSchemaEntry(
		'groups.ruleExtensionAssignments.list',
	),
	'groups.sastRuleExtensions.create': snykSchemaEntry(
		'groups.sastRuleExtensions.create',
	),
	'groups.sastRuleExtensions.delete': snykSchemaEntry(
		'groups.sastRuleExtensions.delete',
	),
	'groups.sastRuleExtensions.get': snykSchemaEntry(
		'groups.sastRuleExtensions.get',
	),
	'groups.sastRuleExtensions.getTest': snykSchemaEntry(
		'groups.sastRuleExtensions.getTest',
	),
	'groups.sastRuleExtensions.list': snykSchemaEntry(
		'groups.sastRuleExtensions.list',
	),
	'groups.sastRuleExtensions.listTestResults': snykSchemaEntry(
		'groups.sastRuleExtensions.listTestResults',
	),
	'groups.sastRuleExtensions.runTest': snykSchemaEntry(
		'groups.sastRuleExtensions.runTest',
	),
	'groups.sastRuleExtensions.update': snykSchemaEntry(
		'groups.sastRuleExtensions.update',
	),
	'groups.secretsRuleExtensions.create': snykSchemaEntry(
		'groups.secretsRuleExtensions.create',
	),
	'groups.secretsRuleExtensions.delete': snykSchemaEntry(
		'groups.secretsRuleExtensions.delete',
	),
	'groups.secretsRuleExtensions.get': snykSchemaEntry(
		'groups.secretsRuleExtensions.get',
	),
	'groups.secretsRuleExtensions.list': snykSchemaEntry(
		'groups.secretsRuleExtensions.list',
	),
	'groups.secretsRuleExtensions.update': snykSchemaEntry(
		'groups.secretsRuleExtensions.update',
	),
	'groups.serviceAccounts.create': snykSchemaEntry(
		'groups.serviceAccounts.create',
	),
	'groups.serviceAccounts.delete': snykSchemaEntry(
		'groups.serviceAccounts.delete',
	),
	'groups.serviceAccounts.get': snykSchemaEntry('groups.serviceAccounts.get'),
	'groups.serviceAccounts.list': snykSchemaEntry('groups.serviceAccounts.list'),
	'groups.serviceAccounts.manageSecret': snykSchemaEntry(
		'groups.serviceAccounts.manageSecret',
	),
	'groups.serviceAccounts.update': snykSchemaEntry(
		'groups.serviceAccounts.update',
	),
	'groups.settings.get': snykSchemaEntry('groups.settings.get'),
	'groups.settings.update': snykSchemaEntry('groups.settings.update'),
	'groups.ssoConnections.deleteUser': snykSchemaEntry(
		'groups.ssoConnections.deleteUser',
	),
	'groups.ssoConnections.list': snykSchemaEntry('groups.ssoConnections.list'),
	'groups.ssoConnections.listUsers': snykSchemaEntry(
		'groups.ssoConnections.listUsers',
	),
	'groups.tags.delete': snykSchemaEntry('groups.tags.delete'),
	'groups.tags.list': snykSchemaEntry('groups.tags.list'),
	'groups.users.update': snykSchemaEntry('groups.users.update'),
	'ignores.create': snykSchemaEntry('ignores.create'),
	'ignores.delete': snykSchemaEntry('ignores.delete'),
	'ignores.get': snykSchemaEntry('ignores.get'),
	'ignores.list': snykSchemaEntry('ignores.list'),
	'ignores.replace': snykSchemaEntry('ignores.replace'),
	'integrations.clone': snykSchemaEntry('integrations.clone'),
	'integrations.create': snykSchemaEntry('integrations.create'),
	'integrations.deleteCredentials': snykSchemaEntry(
		'integrations.deleteCredentials',
	),
	'integrations.getByType': snykSchemaEntry('integrations.getByType'),
	'integrations.getImportJob': snykSchemaEntry('integrations.getImportJob'),
	'integrations.getSettings': snykSchemaEntry('integrations.getSettings'),
	'integrations.importTargets': snykSchemaEntry('integrations.importTargets'),
	'integrations.list': snykSchemaEntry('integrations.list'),
	'integrations.provisionBrokerToken': snykSchemaEntry(
		'integrations.provisionBrokerToken',
	),
	'integrations.switchBrokerToken': snykSchemaEntry(
		'integrations.switchBrokerToken',
	),
	'integrations.update': snykSchemaEntry('integrations.update'),
	'integrations.updateSettings': snykSchemaEntry('integrations.updateSettings'),
	'inventoryAssets.createSearch': snykSchemaEntry(
		'inventoryAssets.createSearch',
	),
	'inventoryAssets.get': snykSchemaEntry('inventoryAssets.get'),
	'inventoryAssets.getId': snykSchemaEntry('inventoryAssets.getId'),
	'inventoryAssets.list': snykSchemaEntry('inventoryAssets.list'),
	'inventoryAssets.listFilterValues': snykSchemaEntry(
		'inventoryAssets.listFilterValues',
	),
	'inventoryAssets.listFilters': snykSchemaEntry('inventoryAssets.listFilters'),
	'inventoryAssets.listGroupingValues': snykSchemaEntry(
		'inventoryAssets.listGroupingValues',
	),
	'inventoryAssets.listGroupings': snykSchemaEntry(
		'inventoryAssets.listGroupings',
	),
	'inventoryAssets.listProjects': snykSchemaEntry(
		'inventoryAssets.listProjects',
	),
	'inventoryAssets.listSearchResults': snykSchemaEntry(
		'inventoryAssets.listSearchResults',
	),
	'inventoryAssets.listTargets': snykSchemaEntry('inventoryAssets.listTargets'),
	'inventoryAssets.lookup': snykSchemaEntry('inventoryAssets.lookup'),
	'inventoryAssets.update': snykSchemaEntry('inventoryAssets.update'),
	'inventoryAssets.updateMany': snykSchemaEntry('inventoryAssets.updateMany'),
	'invites.create': snykSchemaEntry('invites.create'),
	'invites.delete': snykSchemaEntry('invites.delete'),
	'invites.list': snykSchemaEntry('invites.list'),
	'issues.get': snykSchemaEntry('issues.get'),
	'issues.list': snykSchemaEntry('issues.list'),
	'licenses.list': snykSchemaEntry('licenses.list'),
	'memberships.create': snykSchemaEntry('memberships.create'),
	'memberships.delete': snykSchemaEntry('memberships.delete'),
	'memberships.list': snykSchemaEntry('memberships.list'),
	'memberships.update': snykSchemaEntry('memberships.update'),
	'openapi.get': snykSchemaEntry('openapi.get'),
	'openapi.listVersions': snykSchemaEntry('openapi.listVersions'),
	'orgs.create': snykSchemaEntry('orgs.create'),
	'orgs.delete': snykSchemaEntry('orgs.delete'),
	'orgs.get': snykSchemaEntry('orgs.get'),
	'orgs.getNotificationSettings': snykSchemaEntry(
		'orgs.getNotificationSettings',
	),
	'orgs.getSettings': snykSchemaEntry('orgs.getSettings'),
	'orgs.list': snykSchemaEntry('orgs.list'),
	'orgs.update': snykSchemaEntry('orgs.update'),
	'orgs.updateNotificationSettings': snykSchemaEntry(
		'orgs.updateNotificationSettings',
	),
	'orgs.updateSettings': snykSchemaEntry('orgs.updateSettings'),
	'packageTests.runComposerFile': snykSchemaEntry(
		'packageTests.runComposerFile',
	),
	'packageTests.runGolangdepFile': snykSchemaEntry(
		'packageTests.runGolangdepFile',
	),
	'packageTests.runGovendorFile': snykSchemaEntry(
		'packageTests.runGovendorFile',
	),
	'packageTests.runGradle': snykSchemaEntry('packageTests.runGradle'),
	'packageTests.runGradleFile': snykSchemaEntry('packageTests.runGradleFile'),
	'packageTests.runMaven': snykSchemaEntry('packageTests.runMaven'),
	'packageTests.runMavenFile': snykSchemaEntry('packageTests.runMavenFile'),
	'packageTests.runNpm': snykSchemaEntry('packageTests.runNpm'),
	'packageTests.runNpmFile': snykSchemaEntry('packageTests.runNpmFile'),
	'packageTests.runPip': snykSchemaEntry('packageTests.runPip'),
	'packageTests.runPipFile': snykSchemaEntry('packageTests.runPipFile'),
	'packageTests.runRubygems': snykSchemaEntry('packageTests.runRubygems'),
	'packageTests.runRubygemsFile': snykSchemaEntry(
		'packageTests.runRubygemsFile',
	),
	'packageTests.runSbt': snykSchemaEntry('packageTests.runSbt'),
	'packageTests.runSbtFile': snykSchemaEntry('packageTests.runSbtFile'),
	'packageTests.runYarnFile': snykSchemaEntry('packageTests.runYarnFile'),
	'packages.listIssues': snykSchemaEntry('packages.listIssues'),
	'packages.listIssuesForMany': snykSchemaEntry('packages.listIssuesForMany'),
	'policies.create': snykSchemaEntry('policies.create'),
	'policies.delete': snykSchemaEntry('policies.delete'),
	'policies.get': snykSchemaEntry('policies.get'),
	'policies.list': snykSchemaEntry('policies.list'),
	'policies.listEvents': snykSchemaEntry('policies.listEvents'),
	'policies.update': snykSchemaEntry('policies.update'),
	'projects.activate': snykSchemaEntry('projects.activate'),
	'projects.addTag': snykSchemaEntry('projects.addTag'),
	'projects.applyAttributes': snykSchemaEntry('projects.applyAttributes'),
	'projects.createJiraIssue': snykSchemaEntry('projects.createJiraIssue'),
	'projects.deactivate': snykSchemaEntry('projects.deactivate'),
	'projects.delete': snykSchemaEntry('projects.delete'),
	'projects.deleteMany': snykSchemaEntry('projects.deleteMany'),
	'projects.deleteSettings': snykSchemaEntry('projects.deleteSettings'),
	'projects.get': snykSchemaEntry('projects.get'),
	'projects.getDepGraph': snykSchemaEntry('projects.getDepGraph'),
	'projects.getSbom': snykSchemaEntry('projects.getSbom'),
	'projects.getSettings': snykSchemaEntry('projects.getSettings'),
	'projects.list': snykSchemaEntry('projects.list'),
	'projects.listAggregatedIssues': snykSchemaEntry(
		'projects.listAggregatedIssues',
	),
	'projects.listIssuePaths': snykSchemaEntry('projects.listIssuePaths'),
	'projects.listJiraIssues': snykSchemaEntry('projects.listJiraIssues'),
	'projects.listSnapshotAggregatedIssues': snykSchemaEntry(
		'projects.listSnapshotAggregatedIssues',
	),
	'projects.listSnapshotIssuePaths': snykSchemaEntry(
		'projects.listSnapshotIssuePaths',
	),
	'projects.listSnapshots': snykSchemaEntry('projects.listSnapshots'),
	'projects.move': snykSchemaEntry('projects.move'),
	'projects.removeTag': snykSchemaEntry('projects.removeTag'),
	'projects.update': snykSchemaEntry('projects.update'),
	'projects.updateSettings': snykSchemaEntry('projects.updateSettings'),
	'provisions.create': snykSchemaEntry('provisions.create'),
	'provisions.delete': snykSchemaEntry('provisions.delete'),
	'provisions.list': snykSchemaEntry('provisions.list'),
	'reporting.countIssues': snykSchemaEntry('reporting.countIssues'),
	'reporting.countLatestIssues': snykSchemaEntry('reporting.countLatestIssues'),
	'reporting.countLatestProjects': snykSchemaEntry(
		'reporting.countLatestProjects',
	),
	'reporting.countProjects': snykSchemaEntry('reporting.countProjects'),
	'reporting.countTests': snykSchemaEntry('reporting.countTests'),
	'reporting.listIssues': snykSchemaEntry('reporting.listIssues'),
	'reporting.listLatestIssues': snykSchemaEntry('reporting.listLatestIssues'),
	'repositoryAliases.create': snykSchemaEntry('repositoryAliases.create'),
	'repositoryAliases.deleteMany': snykSchemaEntry(
		'repositoryAliases.deleteMany',
	),
	'repositoryAliases.list': snykSchemaEntry('repositoryAliases.list'),
	'sbomTests.create': snykSchemaEntry('sbomTests.create'),
	'sbomTests.get': snykSchemaEntry('sbomTests.get'),
	'sbomTests.listResults': snykSchemaEntry('sbomTests.listResults'),
	'self.appInstalls.list': snykSchemaEntry('self.appInstalls.list'),
	'self.appInstalls.revoke': snykSchemaEntry('self.appInstalls.revoke'),
	'self.appSessions.list': snykSchemaEntry('self.appSessions.list'),
	'self.appSessions.revoke': snykSchemaEntry('self.appSessions.revoke'),
	'self.apps.list': snykSchemaEntry('self.apps.list'),
	'self.apps.revoke': snykSchemaEntry('self.apps.revoke'),
	'self.get': snykSchemaEntry('self.get'),
	'self.getOrgNotificationSettings': snykSchemaEntry(
		'self.getOrgNotificationSettings',
	),
	'self.getProjectNotificationSettings': snykSchemaEntry(
		'self.getProjectNotificationSettings',
	),
	'self.listAccessRequests': snykSchemaEntry('self.listAccessRequests'),
	'self.personalAccessTokens.list': snykSchemaEntry(
		'self.personalAccessTokens.list',
	),
	'self.personalAccessTokens.revoke': snykSchemaEntry(
		'self.personalAccessTokens.revoke',
	),
	'self.updateOrgNotificationSettings': snykSchemaEntry(
		'self.updateOrgNotificationSettings',
	),
	'self.updateProjectNotificationSettings': snykSchemaEntry(
		'self.updateProjectNotificationSettings',
	),
	'serviceAccounts.create': snykSchemaEntry('serviceAccounts.create'),
	'serviceAccounts.delete': snykSchemaEntry('serviceAccounts.delete'),
	'serviceAccounts.get': snykSchemaEntry('serviceAccounts.get'),
	'serviceAccounts.list': snykSchemaEntry('serviceAccounts.list'),
	'serviceAccounts.manageSecret': snykSchemaEntry(
		'serviceAccounts.manageSecret',
	),
	'serviceAccounts.update': snykSchemaEntry('serviceAccounts.update'),
	'settings.broker.create': snykSchemaEntry('settings.broker.create'),
	'settings.broker.delete': snykSchemaEntry('settings.broker.delete'),
	'settings.broker.get': snykSchemaEntry('settings.broker.get'),
	'settings.ecosystemBroker.get': snykSchemaEntry(
		'settings.ecosystemBroker.get',
	),
	'settings.ecosystemBroker.update': snykSchemaEntry(
		'settings.ecosystemBroker.update',
	),
	'settings.iac.get': snykSchemaEntry('settings.iac.get'),
	'settings.iac.update': snykSchemaEntry('settings.iac.update'),
	'settings.openSource.get': snykSchemaEntry('settings.openSource.get'),
	'settings.openSourceLanguages.list': snykSchemaEntry(
		'settings.openSourceLanguages.list',
	),
	'settings.openSourceLanguages.update': snykSchemaEntry(
		'settings.openSourceLanguages.update',
	),
	'settings.privateRegistries.get': snykSchemaEntry(
		'settings.privateRegistries.get',
	),
	'settings.privateRegistries.update': snykSchemaEntry(
		'settings.privateRegistries.update',
	),
	'settings.sast.get': snykSchemaEntry('settings.sast.get'),
	'settings.sast.update': snykSchemaEntry('settings.sast.update'),
	'settings.secrets.get': snykSchemaEntry('settings.secrets.get'),
	'settings.secrets.update': snykSchemaEntry('settings.secrets.update'),
	'slack.createDefaultSettings': snykSchemaEntry('slack.createDefaultSettings'),
	'slack.createProjectSettings': snykSchemaEntry('slack.createProjectSettings'),
	'slack.deleteDefaultSettings': snykSchemaEntry('slack.deleteDefaultSettings'),
	'slack.deleteProjectSettings': snykSchemaEntry('slack.deleteProjectSettings'),
	'slack.getChannel': snykSchemaEntry('slack.getChannel'),
	'slack.getDefaultSettings': snykSchemaEntry('slack.getDefaultSettings'),
	'slack.listChannels': snykSchemaEntry('slack.listChannels'),
	'slack.listProjectSettings': snykSchemaEntry('slack.listProjectSettings'),
	'slack.updateProjectSettings': snykSchemaEntry('slack.updateProjectSettings'),
	'targets.delete': snykSchemaEntry('targets.delete'),
	'targets.get': snykSchemaEntry('targets.get'),
	'targets.list': snykSchemaEntry('targets.list'),
	'tenants.appInstalls.create': snykSchemaEntry('tenants.appInstalls.create'),
	'tenants.appInstalls.delete': snykSchemaEntry('tenants.appInstalls.delete'),
	'tenants.appInstalls.list': snykSchemaEntry('tenants.appInstalls.list'),
	'tenants.appInstalls.manageSecret': snykSchemaEntry(
		'tenants.appInstalls.manageSecret',
	),
	'tenants.brokerConnections.create': snykSchemaEntry(
		'tenants.brokerConnections.create',
	),
	'tenants.brokerConnections.createIntegration': snykSchemaEntry(
		'tenants.brokerConnections.createIntegration',
	),
	'tenants.brokerConnections.delete': snykSchemaEntry(
		'tenants.brokerConnections.delete',
	),
	'tenants.brokerConnections.deleteAll': snykSchemaEntry(
		'tenants.brokerConnections.deleteAll',
	),
	'tenants.brokerConnections.deleteIntegration': snykSchemaEntry(
		'tenants.brokerConnections.deleteIntegration',
	),
	'tenants.brokerConnections.get': snykSchemaEntry(
		'tenants.brokerConnections.get',
	),
	'tenants.brokerConnections.list': snykSchemaEntry(
		'tenants.brokerConnections.list',
	),
	'tenants.brokerConnections.listIntegrations': snykSchemaEntry(
		'tenants.brokerConnections.listIntegrations',
	),
	'tenants.brokerConnections.listMigrationOrgs': snykSchemaEntry(
		'tenants.brokerConnections.listMigrationOrgs',
	),
	'tenants.brokerConnections.migrate': snykSchemaEntry(
		'tenants.brokerConnections.migrate',
	),
	'tenants.brokerConnections.update': snykSchemaEntry(
		'tenants.brokerConnections.update',
	),
	'tenants.brokerContexts.create': snykSchemaEntry(
		'tenants.brokerContexts.create',
	),
	'tenants.brokerContexts.delete': snykSchemaEntry(
		'tenants.brokerContexts.delete',
	),
	'tenants.brokerContexts.deleteIntegration': snykSchemaEntry(
		'tenants.brokerContexts.deleteIntegration',
	),
	'tenants.brokerContexts.get': snykSchemaEntry('tenants.brokerContexts.get'),
	'tenants.brokerContexts.list': snykSchemaEntry('tenants.brokerContexts.list'),
	'tenants.brokerContexts.listForConnection': snykSchemaEntry(
		'tenants.brokerContexts.listForConnection',
	),
	'tenants.brokerContexts.update': snykSchemaEntry(
		'tenants.brokerContexts.update',
	),
	'tenants.brokerContexts.updateIntegration': snykSchemaEntry(
		'tenants.brokerContexts.updateIntegration',
	),
	'tenants.brokerCredentials.create': snykSchemaEntry(
		'tenants.brokerCredentials.create',
	),
	'tenants.brokerCredentials.delete': snykSchemaEntry(
		'tenants.brokerCredentials.delete',
	),
	'tenants.brokerCredentials.get': snykSchemaEntry(
		'tenants.brokerCredentials.get',
	),
	'tenants.brokerCredentials.list': snykSchemaEntry(
		'tenants.brokerCredentials.list',
	),
	'tenants.brokerCredentials.update': snykSchemaEntry(
		'tenants.brokerCredentials.update',
	),
	'tenants.brokerDeployments.create': snykSchemaEntry(
		'tenants.brokerDeployments.create',
	),
	'tenants.brokerDeployments.delete': snykSchemaEntry(
		'tenants.brokerDeployments.delete',
	),
	'tenants.brokerDeployments.list': snykSchemaEntry(
		'tenants.brokerDeployments.list',
	),
	'tenants.brokerDeployments.listForInstall': snykSchemaEntry(
		'tenants.brokerDeployments.listForInstall',
	),
	'tenants.brokerDeployments.update': snykSchemaEntry(
		'tenants.brokerDeployments.update',
	),
	'tenants.get': snykSchemaEntry('tenants.get'),
	'tenants.inventoryAssets.createSearch': snykSchemaEntry(
		'tenants.inventoryAssets.createSearch',
	),
	'tenants.inventoryAssets.get': snykSchemaEntry('tenants.inventoryAssets.get'),
	'tenants.inventoryAssets.getId': snykSchemaEntry(
		'tenants.inventoryAssets.getId',
	),
	'tenants.inventoryAssets.list': snykSchemaEntry(
		'tenants.inventoryAssets.list',
	),
	'tenants.inventoryAssets.listFilterValues': snykSchemaEntry(
		'tenants.inventoryAssets.listFilterValues',
	),
	'tenants.inventoryAssets.listFilters': snykSchemaEntry(
		'tenants.inventoryAssets.listFilters',
	),
	'tenants.inventoryAssets.listGroupingValues': snykSchemaEntry(
		'tenants.inventoryAssets.listGroupingValues',
	),
	'tenants.inventoryAssets.listGroupings': snykSchemaEntry(
		'tenants.inventoryAssets.listGroupings',
	),
	'tenants.inventoryAssets.listProjects': snykSchemaEntry(
		'tenants.inventoryAssets.listProjects',
	),
	'tenants.inventoryAssets.listSearchResults': snykSchemaEntry(
		'tenants.inventoryAssets.listSearchResults',
	),
	'tenants.inventoryAssets.listTargets': snykSchemaEntry(
		'tenants.inventoryAssets.listTargets',
	),
	'tenants.inventoryAssets.lookup': snykSchemaEntry(
		'tenants.inventoryAssets.lookup',
	),
	'tenants.inventoryAssets.update': snykSchemaEntry(
		'tenants.inventoryAssets.update',
	),
	'tenants.inventoryAssets.updateMany': snykSchemaEntry(
		'tenants.inventoryAssets.updateMany',
	),
	'tenants.list': snykSchemaEntry('tenants.list'),
	'tenants.memberships.delete': snykSchemaEntry('tenants.memberships.delete'),
	'tenants.memberships.list': snykSchemaEntry('tenants.memberships.list'),
	'tenants.memberships.update': snykSchemaEntry('tenants.memberships.update'),
	'tenants.riskModels.get': snykSchemaEntry('tenants.riskModels.get'),
	'tenants.riskModels.list': snykSchemaEntry('tenants.riskModels.list'),
	'tenants.roles.create': snykSchemaEntry('tenants.roles.create'),
	'tenants.roles.delete': snykSchemaEntry('tenants.roles.delete'),
	'tenants.roles.get': snykSchemaEntry('tenants.roles.get'),
	'tenants.roles.list': snykSchemaEntry('tenants.roles.list'),
	'tenants.roles.update': snykSchemaEntry('tenants.roles.update'),
	'tenants.update': snykSchemaEntry('tenants.update'),
	'tests.create': snykSchemaEntry('tests.create'),
	'tests.get': snykSchemaEntry('tests.get'),
	'tests.getJob': snykSchemaEntry('tests.getJob'),
	'tests.listComponentFindings': snykSchemaEntry('tests.listComponentFindings'),
	'tests.listFindings': snykSchemaEntry('tests.listFindings'),
	'uploadRevisions.create': snykSchemaEntry('uploadRevisions.create'),
	'uploadRevisions.seal': snykSchemaEntry('uploadRevisions.seal'),
	'uploadRevisions.uploadFiles': snykSchemaEntry('uploadRevisions.uploadFiles'),
	'users.get': snykSchemaEntry('users.get'),
	'users.getDetails': snykSchemaEntry('users.getDetails'),
	'webhooks.create': snykSchemaEntry('webhooks.create'),
	'webhooks.delete': snykSchemaEntry('webhooks.delete'),
	'webhooks.get': snykSchemaEntry('webhooks.get'),
	'webhooks.list': snykSchemaEntry('webhooks.list'),
	'webhooks.ping': snykSchemaEntry('webhooks.ping'),
} satisfies RequiredPluginEndpointSchemas<typeof snykEndpointsNested>;

export const snykEndpointMeta = {
	'aiBoms.create': {
		riskLevel: 'write',
		description:
			"Triggers the creation of a new AI-BOM. The AI-BOM will be created in a background job. Users should query the background job status by using the getAiBomJob endpoint (/orgs/{org_id}/ai_bom_jobs/{job_id}). (Beta: Snyk may change it without a new version.) The answer's `data.id` is the job id: poll it with aiBoms.getJob.",
	},
	'aiBoms.get': {
		riskLevel: 'read',
		description:
			"Get an AI-BOM. (Early Access). Get a AI-BOM once it's job has finished. (Beta: Snyk may change it without a new version.)",
	},
	'aiBoms.getJob': {
		riskLevel: 'read',
		description:
			'Returns the status of an AI-BOM job. The job status is returned in the response body. If the job is completed the response status code will be 303, redirecting to the getAiBom endpoint. (Beta: Snyk may change it without a new version.)',
	},
	'aiBoms.upload': {
		riskLevel: 'write',
		description:
			"Creates an AI-BOM from a file bundle and persists it to the database. Unlike the standard createAiBom endpoint, this endpoint requires a repo_name and will store the AI-BOM for later retrieval and testing. The AI-BOM will be created in a background job. Users should query the background job status by using the getAiBomJob endpoint. (Beta: Snyk may change it without a new version.) The answer's `data.id` is the job id: poll it with aiBoms.getJob.",
	},
	'appInstalls.create': {
		riskLevel: 'destructive',
		description:
			'Install a Snyk App to this organization, the Snyk App must use unattended authentication e.g. client credentials. Needs approval: Grants a Snyk App access to the organization and can return its client secret.',
	},
	'appInstalls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke app authorization for a Snyk organization with install ID.',
	},
	'appInstalls.list': {
		riskLevel: 'read',
		description: 'Get a list of Snyk Apps installed for an Organization.',
	},
	'appInstalls.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage client secret for non-interactive Snyk App installations. Needs approval: Creates, replaces or deletes the installation's client secret.",
	},
	'apps.create': {
		riskLevel: 'destructive',
		description:
			"Create a new Snyk App for an organization. Needs approval: Returns the new app's client secret.",
	},
	'apps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Snyk App by app ID.',
	},
	'apps.get': {
		riskLevel: 'read',
		description: 'Get a Snyk App by app ID.',
	},
	'apps.list': {
		riskLevel: 'read',
		description: 'Get a list of Snyk Apps created by an Organization.',
	},
	'apps.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage client secret for a Snyk App. Needs approval: Creates, replaces or deletes the app's client secret and returns a new one.",
	},
	'apps.update': {
		riskLevel: 'destructive',
		description:
			"Update app creation attributes such as name, redirect URIs, and access token time to live using the App ID. Update app creation attributes with App ID. Needs approval: Can change the app's redirect URIs, which decide where its authorization codes go.",
	},
	'auditLogs.search': {
		riskLevel: 'read',
		description:
			'Search audit logs for an Organization. "api.access" events are omitted from results unless explicitly requested using the events parameter.',
	},
	'brokerConnections.list': {
		riskLevel: 'read',
		description:
			'List Broker connections for a given organization. List all Broker connections integrated with a given org.',
	},
	'cloud.environments.create': {
		riskLevel: 'write',
		description:
			'Create New Environment (Early Access). Create a new environment and run a scan. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Environment (Early Access). Delete an environment. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.environments.list': {
		riskLevel: 'read',
		description:
			'List Environments (Early Access). List environments for an organization. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.environments.update': {
		riskLevel: 'write',
		description:
			'Update Environment (Early Access). Update an environment. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.permissions.generate': {
		riskLevel: 'read',
		description:
			'Generate Cloud Provider Permissions (Early Access). Generate IAC template for Snyk to access your cloud resources. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.resources.list': {
		riskLevel: 'read',
		description:
			'List Resources (Early Access). List resources for an organization. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.scans.create': {
		riskLevel: 'write',
		description:
			'Create Scan (Early Access). Create and trigger a new scan for an environment. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.scans.get': {
		riskLevel: 'read',
		description:
			'Get scan (Early Access). Get a single scan for an organization. (Beta: Snyk may change it without a new version.)',
	},
	'cloud.scans.list': {
		riskLevel: 'read',
		description:
			'List Scans (Early Access). List scans for an organization. (Beta: Snyk may change it without a new version.)',
	},
	'collections.addProjects': {
		riskLevel: 'write',
		description:
			'Add projects to a collection by specifying an array of project ids.',
	},
	'collections.create': {
		riskLevel: 'write',
		description:
			'Create a collection in an organization: a named set of projects (add projects with collections.addProjects).',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a collection from an organization. The projects in it stay.',
	},
	'collections.get': {
		riskLevel: 'read',
		description: 'Get one collection of an organization by its id.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			"Return a list of organization's collections with issues counts and projects count.",
	},
	'collections.listProjects': {
		riskLevel: 'read',
		description:
			"Return a list of organization's projects that are from the specified collection.",
	},
	'collections.removeProjects': {
		riskLevel: 'destructive',
		description:
			'Remove projects from a collection by specifying an array of project ids.',
	},
	'collections.update': {
		riskLevel: 'write',
		description: 'Change a collection of an organization (its name).',
	},
	'containerImages.get': {
		riskLevel: 'read',
		description: 'Get instance of container image.',
	},
	'containerImages.list': {
		riskLevel: 'read',
		description: 'List instances of container image.',
	},
	'containerImages.listTargetRefs': {
		riskLevel: 'read',
		description:
			'List instances of image target references for a container image.',
	},
	'containerImportPolicies.create': {
		riskLevel: 'destructive',
		description:
			"Create a container registry import policy. Needs approval: With `delete_images`, deletes imported images that no longer match the policy, again on every scheduled run. Snyk's public docs do not list the component policy types (`import_policy.type`); copy them from a policy the organization already has (containerImportPolicies.get).",
	},
	'containerImportPolicies.delete': {
		riskLevel: 'destructive',
		description: 'Delete a container registry import policy.',
	},
	'containerImportPolicies.dryRun': {
		riskLevel: 'read',
		description:
			"Create a dry run job for a container registry import policy. Creates an asynchronous dry run job to test a container registry import policy. Snyk's public docs do not list the component policy types (`import_policy.type`); copy them from a policy the organization already has (containerImportPolicies.get). The answer's `data.id` is the job id: poll it with containerImportPolicies.getDryRun.",
	},
	'containerImportPolicies.get': {
		riskLevel: 'read',
		description: 'Get a container registry import policy.',
	},
	'containerImportPolicies.getDryRun': {
		riskLevel: 'read',
		description:
			'Get a dry run job. Retrieves the status and results of a dry run job.',
	},
	'containerImportPolicies.update': {
		riskLevel: 'destructive',
		description:
			"Update a container registry import policy. Needs approval: Can turn on `delete_images`, which deletes imported images that no longer match the policy on every scheduled run. Snyk's public docs do not list the component policy types (`import_policy.type`); copy them from a policy the organization already has (containerImportPolicies.get).",
	},
	'customBaseImages.create': {
		riskLevel: 'write',
		description:
			'In order to create a custom base image, you first need to import your base images into Snyk. You can do this through the CLI, UI, or API. This endpoint marks an image as a custom base image. This means that the image will get added to the pool of images from which Snyk can recommend base image upgrades. Note, after the first image in a repository gets added, a versioning schema cannot be passed in this endpoint. To update the versioning schema, the PATCH endpoint must be used.',
	},
	'customBaseImages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom base image resource. (the related container project is unaffected)',
	},
	'customBaseImages.get': {
		riskLevel: 'read',
		description: 'Get a custom base image.',
	},
	'customBaseImages.list': {
		riskLevel: 'read',
		description:
			'Get a list of custom base images with support for ordering and filtering. Either the org_id or group_id parameters must be set to authorize successfully. If sorting by version, the repository filter is required.',
	},
	'customBaseImages.update': {
		riskLevel: 'write',
		description:
			"Update a custom base image. Updates a custom base image's attributes.",
	},
	'depGraphs.monitor': {
		riskLevel: 'write',
		description:
			"Experimental: it may change, and Snyk turns it on per account (ask support@snyk.io). The following package managers are supported: deb, gomodules, gradle, maven, nuget, paket, pip, rpm, rubygems, cocoapods, npm, yarn. The name of the root node in the dep-graph is used as the project name when creating a project. This should be unique for your organization. In the example given below 'my-maven-app' will be the project name. To inform Snyk that some dependencies in your project have changed ensure subsequent requests use the same root node name. Use this endpoint to monitor a DepGraph data object.",
	},
	'depGraphs.test': {
		riskLevel: 'read',
		description:
			'Test for issues in a Snyk dependency graph. Experimental: it may change, and Snyk turns it on per account (ask support@snyk.io). The following package managers are supported: deb, gomodules, gradle, maven, nuget, paket, pip, rpm, rubygems, cocoapods, npm, yarn. Use this endpoint to find issues in a DepGraph data object.',
	},
	'dependencies.list': {
		riskLevel: 'read',
		description:
			'Dependencies are packages/modules that your projects depend on. Current rate limit is up to 150 requests per minute, per user.',
	},
	'ecosystemPackages.get': {
		riskLevel: 'read',
		description:
			"Get package metadata for a specific package from an ecosystem. Important: The security section of `package_health` refers to the `latest_version` of the package, not all versions. Since the `overall_rating` is computed from all health sections (including security), it is also influenced by the latest version's security data. Supported Ecosystems: npm, pypi, maven, nuget, golang. (Beta: Snyk may change it without a new version.)",
	},
	'ecosystemPackages.getVersion': {
		riskLevel: 'read',
		description:
			"Get package version metadata for a specific version of a package from an ecosystem. Important: The security section of `package_health` refers to the specific version in the request, not the latest version. Since the `overall_rating` is computed from all health sections (including security), it is also influenced by this version's security data. Supported Ecosystems: npm, pypi, maven, nuget, golang Version Format: Accepts standard semantic versioning formats (e.g., `1.2.3`, `v1.2.3`). Note: Golang commit hashes are NOT supported as version identifiers. Use tagged versions only. (Beta: Snyk may change it without a new version.)",
	},
	'entitlements.get': {
		riskLevel: 'read',
		description:
			'It is possible to query an organization for a specific entitlement, getting its value.',
	},
	'entitlements.list': {
		riskLevel: 'read',
		description: 'List all entitlements.',
	},
	'exports.create': {
		riskLevel: 'write',
		description: 'Create and start an export for an org.',
	},
	'exports.getResult': {
		riskLevel: 'destructive',
		description:
			'Get export results. Get an export results. Needs approval: Returns signed download URLs that anyone holding them can open until they expire.',
	},
	'exports.getStatus': {
		riskLevel: 'read',
		description: 'Get export status. Get an export job status.',
	},
	'findingsDocuments.create': {
		riskLevel: 'read',
		description:
			"Create a new findings document using a TestID and non-required ComponentID. Provide a test ID to start the process for converting this test's findings (or a component's findings with an additional component ID)into a document of a given format (SARIF or CycloneDX). A Job ID is returned that can be used to poll for the completion of the document conversion via GetFindingsDocumentJob. (Beta: Snyk may change it without a new version.) The answer's `data.id` is the job id: poll it with findingsDocuments.getJob.",
	},
	'findingsDocuments.get': {
		riskLevel: 'read',
		description:
			"Get a completed findings document. A Document returned through this endpoint is intended to be findings converted to a specified document type using the Document ID returned from the getFindingsDocumentJob endpoint. The document's raw bytes are streamed back directly in the response body. (Beta: Snyk may change it without a new version.)",
	},
	'findingsDocuments.getJob': {
		riskLevel: 'read',
		description:
			'Get a Document Conversion job. The Findings API is Asynchronous, and Document conversions begun through the API are assigned a Job ID which references the in-progress document conversion. The Job ID is provided in a successful response from the CreateTestFindingsDoc or CreateComponentFindingsDoc endpoint. This endpoint is used to poll for the status of a document conversion using its associated Job ID. When the Job is Finished and the Document is ready for consumption, a Related link will be populated in the response with a link to the finished document along with its id that can be used to call the getDocument endpoint. (Beta: Snyk may change it without a new version.)',
	},
	'groups.appInstalls.create': {
		riskLevel: 'destructive',
		description:
			'Install a Snyk App to this group, the Snyk App must use unattended authentication e.g. client credentials. Needs approval: Grants a Snyk App access to the group and can return its client secret.',
	},
	'groups.appInstalls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke app authorization for a Snyk group with install ID.',
	},
	'groups.appInstalls.list': {
		riskLevel: 'read',
		description: 'Get a list of Snyk Apps installed for a Group.',
	},
	'groups.appInstalls.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage client secret for non-interactive Snyk App installations. Needs approval: Creates, replaces or deletes the installation's client secret.",
	},
	'groups.assets.get': {
		riskLevel: 'read',
		description:
			'Get an Asset by its ID (Early Access). Get an Asset by its ID. (Beta: Snyk may change it without a new version.)',
	},
	'groups.assets.listProjects': {
		riskLevel: 'read',
		description:
			'List asset projects with pagination (Early Access). List asset projects with pagination. (Beta: Snyk may change it without a new version.)',
	},
	'groups.assets.listRelatedAssets': {
		riskLevel: 'read',
		description:
			'List related assets with pagination (Early Access). List related assets with pagination. (Beta: Snyk may change it without a new version.)',
	},
	'groups.assets.search': {
		riskLevel: 'read',
		description:
			'List Assets with filters (Early Access). List Assets with filters. (Beta: Snyk may change it without a new version.)',
	},
	'groups.assets.update': {
		riskLevel: 'write',
		description:
			"Update asset attributes (Early Access). The endpoint allows for partial updates to an asset's attributes. (Beta: Snyk may change it without a new version.)",
	},
	'groups.auditLogs.search': {
		riskLevel: 'read',
		description:
			'Search audit logs for a Group. "api.access" events are omitted from results unless explicitly requested using the events parameter.',
	},
	'groups.brokerSettings.create': {
		riskLevel: 'destructive',
		description:
			'Enable opensource broker for group. Enables the opensource broker setting for a group by installing the Snyk App. Needs approval: Turns on Snyk Broker for open source by installing the Snyk App on the group.',
	},
	'groups.brokerSettings.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the opensource broker setting for the group by uninstalling the Snyk App.',
	},
	'groups.brokerSettings.get': {
		riskLevel: 'read',
		description:
			'Get opensource broker setting for group. Returns whether the opensource broker setting is enabled for the group.',
	},
	'groups.exports.create': {
		riskLevel: 'write',
		description: 'Create and start an export for a group.',
	},
	'groups.exports.getResult': {
		riskLevel: 'destructive',
		description:
			'Get export results. Get an export results. Needs approval: Returns signed download URLs that anyone holding them can open until they expire.',
	},
	'groups.exports.getStatus': {
		riskLevel: 'read',
		description: 'Get export status. Get an export job status.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Get Group (Early Access). (Beta: Snyk may change it without a new version.)',
	},
	'groups.iacSettings.get': {
		riskLevel: 'read',
		description: 'Get the Infrastructure as Code Settings for a group.',
	},
	'groups.iacSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update the Infrastructure as Code Settings for a group. Needs approval: Can turn off custom IaC rules or point them at another OCI registry for every organization in the group.',
	},
	'groups.inventoryAssets.createSearch': {
		riskLevel: 'read',
		description:
			'Create an asset search (asynchronous) - Group scope (Early Access). Initiates an asynchronous search for assets within a group context. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.get': {
		riskLevel: 'read',
		description:
			'Get a single asset by ID - Group scope (Early Access). Retrieves a single asset by its unique identifier within a group context. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.getId': {
		riskLevel: 'read',
		description:
			'Resolves a single asset id within the group and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. An asset is visible only when it has a discovery source in the group. The response is a JSON:API resource identifier and does not include attributes. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a polymorphic list of all asset types for a given group. The tenant is resolved from the group_id. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listFilterValues': {
		riskLevel: 'read',
		description:
			'Returns a list of distinct values for a specific filter field. Useful for building autocomplete functionality in filter UIs. Use the UUID from the filter fields list endpoint to identify which field to query. For object filter values, both the keys and values are returned. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listFilters': {
		riskLevel: 'read',
		description:
			'Returns a list of valid field names that can be used for filtering assets using RSQL. Each field includes its name, data type, and which asset types it applies to. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listGroupingValues': {
		riskLevel: 'read',
		description:
			'Returns aggregated values for a specific group field id, showing the count of assets for each distinct value. Use the UUID from the group fields list endpoint to identify which field to query. Grouping by `org_id` buckets assets by the Snyk organization that discovered them: one bucket per organization at group or tenant scope, and a single bucket at org scope. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listGroupings': {
		riskLevel: 'read',
		description:
			'Returns a list of valid group field names that can be used for grouping assets within a group context. Common fields such as `class` and `org_id` (the Snyk organization that discovered the asset) apply to every asset type; grouping by `org_id` returns one bucket per organization in the group. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listProjects': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk projects linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related project. Scoped to the specified group. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listSearchResults': {
		riskLevel: 'read',
		description:
			'Gets paginated results for a previously initiated asset search within a group context. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.listTargets': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk targets linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related target. Scoped to the specified group. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.lookup': {
		riskLevel: 'read',
		description:
			'Resolves a single asset within the group and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. (Beta: Snyk may change it without a new version.)',
	},
	'groups.inventoryAssets.update': {
		riskLevel: 'write',
		description:
			"Partially updates an asset's attributes within a group context. Supports updating class, labels (add/remove), and tags (add/remove). (Beta: Snyk may change it without a new version.)",
	},
	'groups.inventoryAssets.updateMany': {
		riskLevel: 'write',
		description:
			'Partially updates multiple assets within a group context. Maximum of 100 assets can be updated per request. The operation is transactional - all updates succeed or all fail. (Beta: Snyk may change it without a new version.)',
	},
	'groups.issues.get': {
		riskLevel: 'read',
		description:
			'Get one issue of a group by its id: its type, title, status, severity and where it was found.',
	},
	'groups.issues.list': {
		riskLevel: 'read',
		description: "Get issues by group ID. Get a list of a group's issues.",
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Get all groups (Early Access). Returns a list of groups which a user is a member of. (Beta: Snyk may change it without a new version.)',
	},
	'groups.memberships.create': {
		riskLevel: 'destructive',
		description:
			'Create a group membership for a user with role. Needs approval: Gives a user a role in the group.',
	},
	'groups.memberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a membership from a group. Deletes a membership from a group.',
	},
	'groups.memberships.list': {
		riskLevel: 'read',
		description:
			'Get all memberships of the group. Returns all memberships of the group.',
	},
	'groups.memberships.update': {
		riskLevel: 'destructive',
		description:
			"Update a role from a group membership. Needs approval: Changes a user's role in the group.",
	},
	'groups.orgMemberships.list': {
		riskLevel: 'read',
		description: 'Get list of org memberships of a group user.',
	},
	'groups.orgs.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of all the organizations belonging to the group. By default, this endpoint returns the organizations in alphabetical order of their name.',
	},
	'groups.policies.create': {
		riskLevel: 'destructive',
		description:
			'Create one new group level policy. Needs the "use-group-policy-apis" feature flag, which Snyk turns on per account (403 without it). (Beta: Snyk may change it without a new version.) Needs approval: Creates a policy that hides matching findings in every organization of the group.',
	},
	'groups.policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing group-level policy. Needs the "use-group-policy-apis" feature flag, which Snyk turns on per account (403 without it). (Beta: Snyk may change it without a new version.)',
	},
	'groups.policies.list': {
		riskLevel: 'read',
		description:
			'Get all policies for the requested group. Needs the "use-group-policy-apis" feature flag, which Snyk turns on per account (403 without it). (Beta: Snyk may change it without a new version.)',
	},
	'groups.policies.update': {
		riskLevel: 'destructive',
		description:
			'Update the group-level policy. Needs the "use-group-policy-apis" feature flag, which Snyk turns on per account (403 without it). (Beta: Snyk may change it without a new version.) Needs approval: Changes which findings the group policy hides in every organization of the group.',
	},
	'groups.pullRequestTemplate.create': {
		riskLevel: 'destructive',
		description:
			'Configures a group level pull request template that will be used on any org or project within that group. Needs approval: Replaces the title, description and commit message of every future Snyk pull request in every organization of the group.',
	},
	'groups.pullRequestTemplate.delete': {
		riskLevel: 'destructive',
		description:
			'Delete your groups pull request template. This means Snyk pull requests will start to use the default template for this group.',
	},
	'groups.pullRequestTemplate.get': {
		riskLevel: 'read',
		description:
			'Get pull request template for group. Get your groups pull request template.',
	},
	'groups.repositoryAliases.create': {
		riskLevel: 'write',
		description:
			'Link one or more alternate repository URLs to a canonical repository asset within a group, enabling alias-aware asset lookup. (Beta: Snyk may change it without a new version.)',
	},
	'groups.repositoryAliases.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Detach one or more aliased URLs from their canonical repository assets within a group. Each removed URL gets a new standalone asset document. (Beta: Snyk may change it without a new version.)',
	},
	'groups.repositoryAliases.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of alias URL entries for repository assets within a group. Use the optional url filter to restrict results to a specific canonical document. (Beta: Snyk may change it without a new version.)',
	},
	'groups.roles.list': {
		riskLevel: 'read',
		description:
			'List the roles defined in the group, with their names, descriptions and ids.',
	},
	'groups.ruleExtensionAssignments.create': {
		riskLevel: 'destructive',
		description:
			'Create bulk assignments for Rule Extensions. Assign published Rule Extensions with Group or Organization scope. Needs approval: Applies published rule extensions (suppressions, sanitizers) to the whole group or an organization, which hides their findings in every scan there.',
	},
	'groups.ruleExtensionAssignments.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete assignments for Rule Extensions with Group or Organization scope.',
	},
	'groups.ruleExtensionAssignments.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all Rule Extension assignments for the requested group. Pagination: The `starting_after` and `ending_before` query parameters are mutually exclusive. Providing both will result in a 400 Bad Request response. Filtering: The `org_id` and `group_id` query parameters are mutually exclusive. Providing both will result in a 400 Bad Request response.',
	},
	'groups.sastRuleExtensions.create': {
		riskLevel: 'destructive',
		description:
			'SAST Rule Extensions adapt Snyk Code analysis, making Snyk Code Rules more suitable for your code. You must associate SAST Rule Extensions with particular Snyk Code Rule Keys. Only published SAST Rule Extensions with assignment would be applied to Snyk Code scans. Needs approval: A sanitizer extension tells Snyk Code that data passing through the named function is safe, which hides findings in every scan it is assigned to.',
	},
	'groups.sastRuleExtensions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the SAST Rule Extension for the requested SAST Rule Extension ID. Draft Rule Extensions can be deleted unconditionally. Published Rule Extensions can only be deleted if they have no assignments. All assignments must be removed before a published Rule Extension can be deleted.',
	},
	'groups.sastRuleExtensions.get': {
		riskLevel: 'read',
		description:
			'Get a SAST Rule Extension by SAST Rule Extension ID. Get the SAST Rule Extension for the requested SAST Rule Extension ID.',
	},
	'groups.sastRuleExtensions.getTest': {
		riskLevel: 'read',
		description:
			'Retrieve the SAST Rule Extension impact test status. Get the SAST Rule Extension test status for a requested Snyk Code project.',
	},
	'groups.sastRuleExtensions.list': {
		riskLevel: 'read',
		description:
			'Get a list of all the SAST Rule Extensions for the requested Group ID and its child Org(s).',
	},
	'groups.sastRuleExtensions.listTestResults': {
		riskLevel: 'read',
		description:
			'Get the test result of a Snyk Code project to understand the impact of the input SAST Rule Extension.',
	},
	'groups.sastRuleExtensions.runTest': {
		riskLevel: 'read',
		description:
			'Create a test on a Snyk Code project to understand the impact of the input SAST Rule Extension.',
	},
	'groups.sastRuleExtensions.update': {
		riskLevel: 'destructive',
		description:
			'Update a SAST Rule Extension by SAST Rule Extension ID. Update the SAST Rule Extension for the requested SAST Rule Extension ID. Needs approval: Changes a sanitizer extension, which hides Snyk Code findings in every scan it is assigned to.',
	},
	'groups.secretsRuleExtensions.create': {
		riskLevel: 'destructive',
		description:
			'Secrets Rule Extensions adapt Snyk Secrets analysis, making Snyk Secrets Rules more suitable for your code. Only published Secrets Rule Extensions with assignment would be applied to Snyk Secrets scans. Needs approval: A `suppression` extension hides matching secrets findings in every scan it is assigned to.',
	},
	'groups.secretsRuleExtensions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the Secrets Rule Extension for the requested Rule Extension ID. Draft Rule Extensions can be deleted unconditionally. Published Rule Extensions can only be deleted if they have no assignments.',
	},
	'groups.secretsRuleExtensions.get': {
		riskLevel: 'read',
		description:
			'Get a Secrets Rule Extension by Rule Extension ID. Get the Secrets Rule Extension for the requested Rule Extension ID.',
	},
	'groups.secretsRuleExtensions.list': {
		riskLevel: 'read',
		description:
			'Get a list of all Secrets Rule Extensions for the requested Group ID and its child Org(s).',
	},
	'groups.secretsRuleExtensions.update': {
		riskLevel: 'destructive',
		description:
			'Update a Secrets Rule Extension by Rule Extension ID. Update the Secrets Rule Extension for the requested Rule Extension ID. Needs approval: Can make the extension a `suppression`, which hides matching secrets findings in every scan it is assigned to.',
	},
	'groups.serviceAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a service account for a group. The service account can be used to access the Snyk API. Needs approval: Creates API access with a role and returns its API key, client secret or access token.',
	},
	'groups.serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group service account. Permanently delete a group-level service account by its ID.',
	},
	'groups.serviceAccounts.get': {
		riskLevel: 'read',
		description:
			'Get a group service account. Get a group-level service account by its ID. Credential fields (api_key, client_secret, access_token) are removed from the answer.',
	},
	'groups.serviceAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of group service accounts. Get all service accounts for a group. Credential fields (api_key, client_secret, access_token) are removed from the answer.',
	},
	'groups.serviceAccounts.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage a group service account's client secret. Manage the client secret of a group service account by the service account ID. Needs approval: Creates, replaces or deletes the service account's client secret.",
	},
	'groups.serviceAccounts.update': {
		riskLevel: 'write',
		description:
			"Update a group service account. Update the name of a group's service account by its ID. Credential fields (api_key, client_secret, access_token) are removed from the answer.",
	},
	'groups.settings.get': {
		riskLevel: 'read',
		description:
			"Get the group's settings: whether users can request access to its organizations and how long sign-in sessions last.",
	},
	'groups.settings.update': {
		riskLevel: 'destructive',
		description:
			"Update the group's settings: whether users can request access to its organizations (`requestAccess`) and the sign-in session length in minutes (`sessionLength`). Needs approval: Changes who can request access and how long sign-in sessions last for the whole group.",
	},
	'groups.ssoConnections.deleteUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a user from a Group SSO connection (Early Access). Deletes a user from a Group SSO connection. (Beta: Snyk may change it without a new version.)',
	},
	'groups.ssoConnections.list': {
		riskLevel: 'read',
		description:
			'Get all SSO connections for a group (Early Access). Returns a list of SSO connections for a group. (Beta: Snyk may change it without a new version.)',
	},
	'groups.ssoConnections.listUsers': {
		riskLevel: 'read',
		description:
			'Get all users using a given SSO connection (Early Access). Returns a list of users for a SSO connection. (Beta: Snyk may change it without a new version.)',
	},
	'groups.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tag (`key` and `value`) from the group. With `force: true` it is removed from every project that has it; without it, Snyk refuses a tag that is still in use. Needs approval: Deletes the tag; with `force` it is removed from every project first.',
	},
	'groups.tags.list': {
		riskLevel: 'read',
		description:
			"List the tags used on the group's projects, with `perPage` and `page` paging. `paging.next` and `paging.last` give the next and last page numbers; no `next` means this is the last page.",
	},
	'groups.users.update': {
		riskLevel: 'destructive',
		description:
			"Update a user's membership of the group. To remove a user's membership, provide 'null' as the membership parameter (see example). At present, only removing memberships is supported by this endpoint. To update a user's group membership, please use the UI or legacy API. (Beta: Snyk may change it without a new version.) Needs approval: Changes a user's membership role in the group.",
	},
	'ignores.create': {
		riskLevel: 'destructive',
		description:
			"Ignore an issue in a project: Snyk stops reporting it in tests, reports and pull request checks for the paths given, until `expires` when one is set. Ignores in `.snyk` files are not changed. Needs approval: Hides the issue from the project's test results, reports and pull request checks.",
	},
	'ignores.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the ignore rules on one issue of a project, so Snyk reports it again. Ignores in `.snyk` files are not changed.',
	},
	'ignores.get': {
		riskLevel: 'read',
		description:
			'Get the ignore rules on one issue of a project. Ignores from `.snyk` files are not included.',
	},
	'ignores.list': {
		riskLevel: 'read',
		description:
			'List the ignored issues of a project, by issue id. Temporary ignores have an `expires` date. Ignores from `.snyk` files and from policies are not included.',
	},
	'ignores.replace': {
		riskLevel: 'destructive',
		description:
			'Replace the ignore rules on one issue of a project with the rules sent. Ignores in `.snyk` files are not changed. Needs approval: Replaces every ignore rule on the issue; rules not sent are removed.',
	},
	'integrations.clone': {
		riskLevel: 'destructive',
		description:
			'Clone an integration, including all of its settings and credentials from one organization to another organization in the same group. This API supports both brokered and non-brokered integrations. Use this API for when you want to share a Broker token between several Snyk organizations (integrations). Needs approval: Copies the integration with its stored credentials into another organization.',
	},
	'integrations.create': {
		riskLevel: 'destructive',
		description:
			'Add new integration for given organization. Needs approval: Stores SCM or registry credentials on the organization.',
	},
	'integrations.deleteCredentials': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
	},
	'integrations.getByType': {
		riskLevel: 'read',
		description: 'Get existing integration by type.',
	},
	'integrations.getImportJob': {
		riskLevel: 'read',
		description: 'Get import job details.',
	},
	'integrations.getSettings': {
		riskLevel: 'read',
		description: 'Get Integration Settings.',
	},
	'integrations.importTargets': {
		riskLevel: 'write',
		description:
			'Request a target to be analyzed for supported Snyk projects via a configured integration. See the Integrations API to configure a new integration.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'List the integrations configured for an organization (GitHub, GitLab, container registries and more), by type and id.',
	},
	'integrations.provisionBrokerToken': {
		riskLevel: 'destructive',
		description:
			'Issue a new and unique provisional broker token for the brokered integration. Used for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration. The new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned. Needs approval: Returns a new broker token.',
	},
	'integrations.switchBrokerToken': {
		riskLevel: 'destructive',
		description:
			'Switch the existing broker token with the provisioned token for this integration and any other in the same group. Only perform this action when you have a Broker client running with the provisioned token. This action will fail if there is no token provisioned for this integration or any integration in the same group. Needs approval: Switches the integration to its provisioned broker token.',
	},
	'integrations.update': {
		riskLevel: 'destructive',
		description:
			"Update an integration of the organization: its credentials (only when the integration is not brokered), or turn its broker on or off (turning it off needs the credentials). Needs approval: Replaces the integration's stored credentials or broker settings.",
	},
	'integrations.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Update Integration Settings. Needs approval: Can turn on automatic dependency-upgrade and fix pull requests in every repository of the integration.',
	},
	'inventoryAssets.createSearch': {
		riskLevel: 'read',
		description:
			'Create an asset search (asynchronous) - Org scope (Early Access). Initiates an asynchronous search for assets within an org context. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.get': {
		riskLevel: 'read',
		description:
			'Get a single asset by ID - Org scope (Early Access). Retrieves a single asset by its unique identifier within an org context. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.getId': {
		riskLevel: 'read',
		description:
			'Resolves a single asset id within the org and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. An asset is visible only when it has a discovery source in the org. The response is a JSON:API resource identifier and does not include attributes. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a polymorphic list of all asset types for a given organization. The group and tenant are resolved from the org_id. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listFilterValues': {
		riskLevel: 'read',
		description:
			'Returns a list of distinct values for a specific filter field. Useful for building autocomplete functionality in filter UIs. Use the UUID from the filter fields list endpoint to identify which field to query. For object filter values, both the keys and values are returned. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listFilters': {
		riskLevel: 'read',
		description:
			'Returns a list of valid field names that can be used for filtering assets using RSQL. Each field includes its name, data type, and which asset types it applies to. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listGroupingValues': {
		riskLevel: 'read',
		description:
			'Returns aggregated values for a specific group field id, showing the count of assets for each distinct value. Use the UUID from the group fields list endpoint to identify which field to query. Grouping by `org_id` buckets assets by the Snyk organization that discovered them: one bucket per organization at group or tenant scope, and a single bucket at org scope. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listGroupings': {
		riskLevel: 'read',
		description:
			'Returns a list of valid group field names that can be used for grouping assets within an org context. Common fields such as `class` and `org_id` (the Snyk organization that discovered the asset) apply to every asset type; within a single org, grouping by `org_id` returns a single bucket. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listProjects': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk projects linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related project. Scoped to the specified organization. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listSearchResults': {
		riskLevel: 'read',
		description:
			'Gets paginated results for a previously initiated asset search within an org context. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.listTargets': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk targets linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related target. Scoped to the specified organization. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.lookup': {
		riskLevel: 'read',
		description:
			'Resolves a single asset within the org and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. (Beta: Snyk may change it without a new version.)',
	},
	'inventoryAssets.update': {
		riskLevel: 'write',
		description:
			"Partially updates an asset's attributes within an org context. Supports updating class, labels (add/remove), and tags (add/remove). (Beta: Snyk may change it without a new version.)",
	},
	'inventoryAssets.updateMany': {
		riskLevel: 'write',
		description:
			'Partially updates multiple assets within an org context. Maximum of 100 assets can be updated per request. The operation is transactional - all updates succeed or all fail. (Beta: Snyk may change it without a new version.)',
	},
	'invites.create': {
		riskLevel: 'destructive',
		description:
			'Invite a user to an organization with a role. Needs approval: Emails an invitation to join the organization.',
	},
	'invites.delete': {
		riskLevel: 'destructive',
		description: 'Cancel a pending user invitations to an organization.',
	},
	'invites.list': {
		riskLevel: 'read',
		description: 'List pending user invitations to an organization.',
	},
	'issues.get': {
		riskLevel: 'read',
		description:
			'Get one issue of an organization by its id: its type, title, status, severity and where it was found.',
	},
	'issues.list': {
		riskLevel: 'read',
		description:
			"Get issues by org ID. Get a list of an organization's issues.",
	},
	'licenses.list': {
		riskLevel: 'read',
		description:
			"List the open source licenses found in an organization's projects, with the dependencies and projects that use each.",
	},
	'memberships.create': {
		riskLevel: 'destructive',
		description:
			'Create a org membership for a user with role. Needs approval: Gives a user a role in the organization.',
	},
	'memberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove a user's membership of the organization.",
	},
	'memberships.list': {
		riskLevel: 'read',
		description:
			'Get all memberships of the org. Returns all memberships of the org.',
	},
	'memberships.update': {
		riskLevel: 'destructive',
		description:
			"Update a org membership for a user with role. Needs approval: Changes a user's role in the organization.",
	},
	'openapi.get': {
		riskLevel: 'read',
		description:
			"Get the REST API's OpenAPI document for one version (for example `2026-09-09` or `2026-09-09~beta`).",
	},
	'openapi.listVersions': {
		riskLevel: 'read',
		description:
			'List the REST API versions Snyk serves: dates, some with a `~beta` or `~experimental` suffix.',
	},
	'orgs.create': {
		riskLevel: 'destructive',
		description:
			"An organization can be created as part of a group, or independently. If the groupId is not provided, a Personal Org will be created independent of a group. Needs approval: With `sourceOrgId`, copies that organization's integrations (with their stored credentials), policies and ignore settings into the new one.",
	},
	'orgs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an organization, with its settings and integrations. Needs approval: Deletes the organization with its settings and integrations (Snyk deletes only an organization with no projects).',
	},
	'orgs.get': {
		riskLevel: 'read',
		description: 'Get organization. Get the full details of an organization.',
	},
	'orgs.getNotificationSettings': {
		riskLevel: 'read',
		description:
			'Manage the default settings for organization notifications. These will be used as defaults, but can be re-defined by organization members.',
	},
	'orgs.getSettings': {
		riskLevel: 'read',
		description: 'View organization settings.',
	},
	'orgs.list': {
		riskLevel: 'read',
		description:
			'List accessible organizations. Get a paginated list of organizations you have access to.',
	},
	'orgs.update': {
		riskLevel: 'write',
		description: 'Update organization. Update the details of an organization.',
	},
	'orgs.updateNotificationSettings': {
		riskLevel: 'destructive',
		description:
			'Manage the default settings for organization notifications. These will be used as defaults, but can be re-defined by organization members. Needs approval: Changes which Snyk emails every member of the organization gets by default.',
	},
	'orgs.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Update organization settings. Settings that are not provided will not be modified. Needs approval: Can turn on auto-approval of pending ignores, turn off the ignore approval workflow, or let users request access to the organization.',
	},
	'packageTests.runComposerFile': {
		riskLevel: 'read',
		description:
			'Test for issues in PHP composer.json and composer.lock files. You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `composer.json` and a `composer.lock`.',
	},
	'packageTests.runGolangdepFile': {
		riskLevel: 'read',
		description:
			'Test for issues in Go dep files. You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `Gopkg.toml` and a `Gopkg.lock`.',
	},
	'packageTests.runGovendorFile': {
		riskLevel: 'read',
		description:
			'Test for issues in Go vendor files. You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a "target" `vendor.json`.',
	},
	'packageTests.runGradle': {
		riskLevel: 'read',
		description:
			'Test for issues in Gradle files. You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository.',
	},
	'packageTests.runGradleFile': {
		riskLevel: 'read',
		description:
			'Test for issues in Gradle files. You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the "target" `build.gradle`.',
	},
	'packageTests.runMaven': {
		riskLevel: 'read',
		description:
			'Test for issues in Maven files. You can test `maven` packages for issues according to their coordinates: group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).',
	},
	'packageTests.runMavenFile': {
		riskLevel: 'read',
		description:
			'Test for issues in Maven files. You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `pom.xml`. Additional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.',
	},
	'packageTests.runNpm': {
		riskLevel: 'read',
		description:
			'Test for issues in npm files. You can test `npm` packages for issues according to their name and version.',
	},
	'packageTests.runNpmFile': {
		riskLevel: 'read',
		description:
			'Test for issues in npm files. You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a "target" `package.json` and optionally a `package-lock.json`.',
	},
	'packageTests.runPip': {
		riskLevel: 'read',
		description:
			'Test for issues in pip files. You can test `pip` packages for issues according to their name and version.',
	},
	'packageTests.runPipFile': {
		riskLevel: 'read',
		description:
			'Test for issues in pip files. You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `requirements.txt`.',
	},
	'packageTests.runRubygems': {
		riskLevel: 'read',
		description:
			'Test for issues in rubygems packages and applications. You can test `rubygems` packages for issues according to their name and version.',
	},
	'packageTests.runRubygemsFile': {
		riskLevel: 'read',
		description:
			'Test for issues in rubygems packages and applications. You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the "target" `Gemfile.lock`.',
	},
	'packageTests.runSbt': {
		riskLevel: 'read',
		description:
			'Test for issues in sbt files. You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository.',
	},
	'packageTests.runSbtFile': {
		riskLevel: 'read',
		description:
			'Test for issues in sbt files. You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `build.sbt`.',
	},
	'packageTests.runYarnFile': {
		riskLevel: 'read',
		description:
			'Test for issues in yarn files. You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `package.json` and a `yarn.lock`.',
	},
	'packages.listIssues': {
		riskLevel: 'read',
		description:
			"Query issues for a specific package version identified by Package URL (purl). Snyk returns only direct vulnerabilities. Transitive vulnerabilities (from dependencies) are not returned because they can vary depending on context. For Maven packages, you can optionally include a checksum qualifier in the PURL to request checksum validation. The response will include metadata indicating whether the provided checksum matches Snyk's records. Vulnerabilities are always returned regardless of checksum match status; the validation metadata allows clients to interpret results appropriately.",
	},
	'packages.listIssuesForMany': {
		riskLevel: 'read',
		description:
			'This endpoint is currently restricted and is not available to all customers. Query issues for a batch of packages identified by Package URL (purl). Only direct vulnerabilities are returned; transitive vulnerabilities (from dependencies) are not included as they can vary depending on the context.',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description:
			'Create a new org-level policy. Needs Snyk Code consistent ignores on the organization (docs.snyk.io: "Consistent Ignores for Snyk Code"). Needs approval: Creates an ignore policy that hides every matching finding in the organization.',
	},
	'policies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing org-level policy. Needs Snyk Code consistent ignores on the organization (docs.snyk.io: "Consistent Ignores for Snyk Code").',
	},
	'policies.get': {
		riskLevel: 'read',
		description:
			'Get a specific org-level policy based on its ID. Needs Snyk Code consistent ignores on the organization (docs.snyk.io: "Consistent Ignores for Snyk Code").',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			'Get all policies for the requested organisation. Needs Snyk Code consistent ignores on the organization (docs.snyk.io: "Consistent Ignores for Snyk Code").',
	},
	'policies.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the event history for the given policy. Needs Snyk Code or Snyk Open Source consistent ignores on the organization (403 without them). (Beta: Snyk may change it without a new version.)',
	},
	'policies.update': {
		riskLevel: 'destructive',
		description:
			'Update the org-level policy. Needs Snyk Code consistent ignores on the organization (docs.snyk.io: "Consistent Ignores for Snyk Code"). Needs approval: Changes which findings the ignore policy hides.',
	},
	'projects.activate': {
		riskLevel: 'destructive',
		description:
			"Activating a project will: add a repository webhook for supported integrations; enable pull request tests for new vulnerabilities; open Fix pull request for newly disclosed vulnerabilities; enable recurring tests, sending email alerts about newly disclosed vulnerabilities. Needs approval: Turns the project's recurring tests, pull request checks and alerts back on.",
	},
	'projects.addTag': {
		riskLevel: 'write',
		description: 'Add a tag to a project. Needs the Group Admin role.',
	},
	'projects.applyAttributes': {
		riskLevel: 'write',
		description:
			'Attributes are static and non-configurable fields which allow to add additional metadata to a project. Attributes have a pre-defined list of values that a user can select from. | Business criticality | Environment | Lifecycle stage | |:--------------------:|:-----------:|:---------------:| | critical | frontend | production | | high | backend | development | | medium | internal | sandbox | | low | external | | | | mobile | | | | saas | | | | onprem | | | | hosted | | | | distributed | | Applies an attribute to the provided project.',
	},
	'projects.createJiraIssue': {
		riskLevel: 'destructive',
		description:
			'If you have configured an integration with Jira, it is possible to create Jira issues for project vulnerabilities or license issues directly from the Snyk API. The Jira integration is available to customers on the pro or enterprise plan. At the moment, the usage of the Jira integration via the API is not supported for Snyk Infrastructure as Code. Needs approval: Creates an issue in the connected Jira project (Jira notifies its watchers).',
	},
	'projects.deactivate': {
		riskLevel: 'destructive',
		description:
			"Deactivating a project will: disable pull request tests for new vulnerabilities; disable Fix pull request from being opened for newly disclosed vulnerabilities; disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off; if the repository has no other active projects, then remove any webhooks related to the project. Needs approval: Stops the project's recurring tests, pull request checks and alerts, and removes its webhooks when the repository has no other active project.",
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete project by project ID. Delete one project in the organization by project ID.',
	},
	'projects.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete up to 100 projects in one request. Each project is reported in `meta.deleted` or `meta.failed`, so a partially successful request is still a 200. A project that does not exist in the org is ignored, and appears in neither list. Needs approval: Deletes every project listed, with its history.',
	},
	'projects.deleteSettings': {
		riskLevel: 'destructive',
		description:
			'Deleting project settings will set the project to inherit default settings from its integration.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get project by project ID. Get one project of the organization by project ID.',
	},
	'projects.getDepGraph': {
		riskLevel: 'read',
		description: 'Get Project dependency graph.',
	},
	'projects.getSbom': {
		riskLevel: 'read',
		description:
			'This endpoint lets you retrieve the SBOM document of a software project. It supports the following formats: CycloneDX version 1.6 in JSON (set `format` to `cyclonedx1.6+json`); CycloneDX version 1.6 in XML (set `format` to `cyclonedx1.6+xml`); CycloneDX version 1.5 in JSON (set `format` to `cyclonedx1.5+json`); CycloneDX version 1.5 in XML (set `format` to `cyclonedx1.5+xml`); CycloneDX version 1.4 in JSON (set `format` to `cyclonedx1.4+json`); CycloneDX version 1.4 in XML (set `format` to `cyclonedx1.4+xml`); SPDX version 2.3 in JSON (set `format` to `spdx2.3+json`). By default it will respond with an empty JSON:API response.',
	},
	'projects.getSettings': {
		riskLevel: 'read',
		description: 'List project settings.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List all Projects for an Org with the given Org ID. List all Projects for an Org.',
	},
	'projects.listAggregatedIssues': {
		riskLevel: 'read',
		description: 'List all Aggregated issues.',
	},
	'projects.listIssuePaths': {
		riskLevel: 'read',
		description: 'List all project issue paths.',
	},
	'projects.listJiraIssues': {
		riskLevel: 'read',
		description:
			'If you have configured an integration with Jira, it is possible to create Jira issues for project vulnerabilities or license issues directly from the Snyk API. The Jira integration is available to customers on the pro or enterprise plan. At the moment, the usage of the Jira integration via the API is not supported for Snyk Infrastructure as Code.',
	},
	'projects.listSnapshotAggregatedIssues': {
		riskLevel: 'read',
		description: 'List all project snapshot aggregated issues.',
	},
	'projects.listSnapshotIssuePaths': {
		riskLevel: 'read',
		description: 'List all project snapshot issue paths.',
	},
	'projects.listSnapshots': {
		riskLevel: 'read',
		description: 'List all project snapshots.',
	},
	'projects.move': {
		riskLevel: 'destructive',
		description:
			'Note: when moving a project to a new organization, the historical data used for reporting does not move with it. Needs approval: Moves the project and its data to another organization (its members can then see it).',
	},
	'projects.removeTag': {
		riskLevel: 'write',
		description: 'Remove a tag from a project. Needs the Group Admin role.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			"Updates project by project ID. Updates one project of the organization by project ID. Needs approval: Can set `test_frequency` to `never`, which stops the project's recurring tests and automatic pull requests.",
	},
	'projects.updateSettings': {
		riskLevel: 'destructive',
		description:
			"Update project settings. Needs approval: Can turn on automatic dependency-upgrade pull requests in the project's repository.",
	},
	'provisions.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows Snyk Admins to provision user access to Snyk Orgs prior to the user login to the Snyk platform, and does not send out invitation emails to the Snyk platform. When the provisioned user logs into Snyk for the first time, the user will automatically be granted the appropriate Snyk org access and role permissions specified in the API call. This endpoint can be called multiple times to provision a user to multiple Snyk orgs. The API token used requires Org Admin permisisons, and must be part of a Snyk group with a valid SSO connection. Service accounts are restricted from invoking this API. Needs approval: Provisions a user into the organization with a role before they first sign in.',
	},
	'provisions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a pending provision of a user to the organization (made with provisions.create): the user no longer gets that access when they first sign in.',
	},
	'provisions.list': {
		riskLevel: 'read',
		description:
			'This endpoint allows Snyk Admins to provision user access to Snyk Orgs prior to the user login to the Snyk platform, and does not send out invitation emails to the Snyk platform. When the provisioned user logs into Snyk for the first time, the user will automatically be granted the appropriate Snyk org access and role permissions specified in the API call. This endpoint can be called multiple times to provision a user to multiple Snyk orgs. The API token used requires Org Admin permisisons, and must be part of a Snyk group with a valid SSO connection. Service accounts are restricted from invoking this API.',
	},
	'reporting.countIssues': {
		riskLevel: 'read',
		description:
			'Returns issue counts within a time frame. This data can take up to 9 hours to refresh.',
	},
	'reporting.countLatestIssues': {
		riskLevel: 'read',
		description:
			'Returns the number of issues currently in existence. This data can take up to 9 hours to refresh.',
	},
	'reporting.countLatestProjects': {
		riskLevel: 'read',
		description:
			'Returns the number of projects currently in existence. This data can take up to 9 hours to refresh. + Params.',
	},
	'reporting.countProjects': {
		riskLevel: 'read',
		description:
			'Returns project counts within a time frame. This data can take up to 9 hours to refresh.',
	},
	'reporting.countTests': {
		riskLevel: 'read',
		description:
			'Returns the number of tests conducted within a time frame. This data is updated in real time.',
	},
	'reporting.listIssues': {
		riskLevel: 'read',
		description:
			'Returns any issues that are present during the specified timeframe. For example, if an issue from 2018 is still considered a vulnerable today, it will show up in all reports from its inception to the current day. This data can take up to 9 hours to refresh. Note: A vulnerability that was introduced and then resolved on the same day will not show up in the response.',
	},
	'reporting.listLatestIssues': {
		riskLevel: 'read',
		description:
			'Returns issues currently in existence. This data can take up to 9 hours to refresh.',
	},
	'repositoryAliases.create': {
		riskLevel: 'write',
		description:
			'Link one or more alternate repository URLs to a canonical repository asset within an organisation, enabling alias-aware asset lookup. (Beta: Snyk may change it without a new version.)',
	},
	'repositoryAliases.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Detach one or more aliased URLs from their canonical repository assets within an organisation. Each removed URL gets a new standalone asset document. (Beta: Snyk may change it without a new version.)',
	},
	'repositoryAliases.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of alias URL entries for repository assets within an organisation. Use the optional url filter to restrict results to a specific canonical document. (Beta: Snyk may change it without a new version.)',
	},
	'sbomTests.create': {
		riskLevel: 'read',
		description:
			'Create an SBOM test run by supplying an SBOM document. The components contained in the given document will get analyzed for known vulnerabilities. In order for component identification to be successful, they must have a PackageURL (purl) of a supported purl type assigned. Analysis will be skipped for any component that does not fulfill this requirement. Supported SBOM formats: CycloneDX 1.4 JSON, CycloneDX 1.5 JSON, CycloneDX 1.6 JSON, SPDX 2.3 JSON Supported purl types: apk, cargo, cocoapods, composer, conan, deb, gem, generic, golang, hex, maven, npm, nuget, pub, pypi, rpm, swift. (Beta: Snyk may change it without a new version.)',
	},
	'sbomTests.get': {
		riskLevel: 'read',
		description:
			'Gets an SBOM test run status (Early Access). Get an SBOM test run status. (Beta: Snyk may change it without a new version.)',
	},
	'sbomTests.listResults': {
		riskLevel: 'read',
		description:
			'Gets an SBOM test run result (Early Access). Get an SBOM test run result. (Beta: Snyk may change it without a new version.)',
	},
	'self.appInstalls.list': {
		riskLevel: 'read',
		description: 'Get a list of Snyk Apps installed for a user.',
	},
	'self.appInstalls.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a Snyk App by install ID.',
	},
	'self.appSessions.list': {
		riskLevel: 'read',
		description: 'Get a list of active OAuth sessions by app ID.',
	},
	'self.appSessions.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke the Snyk App session of an active user.',
	},
	'self.apps.list': {
		riskLevel: 'read',
		description: 'Get a list of Snyk Apps that can act on your behalf.',
	},
	'self.apps.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a Snyk App by app ID. Revoke access for an app by app id.',
	},
	'self.get': {
		riskLevel: 'read',
		description:
			'My User Details. Retrieves information about the the user making the request.',
	},
	'self.getOrgNotificationSettings': {
		riskLevel: 'read',
		description:
			'The organization notification settings for the user that will determine which emails are sent.',
	},
	'self.getProjectNotificationSettings': {
		riskLevel: 'read',
		description:
			'The project notification settings for the user that will determine which emails are sent.',
	},
	'self.listAccessRequests': {
		riskLevel: 'read',
		description:
			"Get access requests (Early Access). Get a list of user's access requests. (Beta: Snyk may change it without a new version.)",
	},
	'self.personalAccessTokens.list': {
		riskLevel: 'read',
		description: 'List personal access tokens.',
	},
	'self.personalAccessTokens.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a personal access token. Delete a personal access token.',
	},
	'self.updateOrgNotificationSettings': {
		riskLevel: 'write',
		description:
			'The organization notification settings for the user that will determine which emails are sent.',
	},
	'self.updateProjectNotificationSettings': {
		riskLevel: 'write',
		description:
			'The project notification settings for the user that will determine which emails are sent.',
	},
	'serviceAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a service account for an organization. The service account can be used to access the Snyk API. Needs approval: Creates API access with a role and returns its API key, client secret or access token.',
	},
	'serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a service account in an organization.',
	},
	'serviceAccounts.get': {
		riskLevel: 'read',
		description:
			'Get an organization service account. Get an organization-level service account by its ID. Credential fields (api_key, client_secret, access_token) are removed from the answer.',
	},
	'serviceAccounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of organization service accounts. Get all service accounts for an organization. Credential fields (api_key, client_secret, access_token) are removed from the answer.',
	},
	'serviceAccounts.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage the client secret of an organization service account by the service account ID. Needs approval: Creates, replaces or deletes the service account's client secret.",
	},
	'serviceAccounts.update': {
		riskLevel: 'write',
		description:
			'Update an organization service account. Update the name of an organization-level service account by its ID. Credential fields (api_key, client_secret, access_token) are removed from the answer.',
	},
	'settings.broker.create': {
		riskLevel: 'destructive',
		description:
			'Enables the opensource broker setting for an organization by installing the Snyk App. Needs approval: Turns on Snyk Broker for open source by installing the Snyk App on the organization.',
	},
	'settings.broker.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the opensource broker setting for the organization by uninstalling the Snyk App.',
	},
	'settings.broker.get': {
		riskLevel: 'read',
		description:
			'Get opensource broker setting for organization. Returns whether the opensource broker setting is enabled for the organization.',
	},
	'settings.ecosystemBroker.get': {
		riskLevel: 'read',
		description:
			'Retrieves all Broker settings of a specific Open Source Ecosystem for an Organization.',
	},
	'settings.ecosystemBroker.update': {
		riskLevel: 'destructive',
		description:
			'Updates all Broker settings of a specific Open Source Ecosystem for an Organization. This endpoint has JSON-PATCH semantics: only provided Broker integrations are updated. Provide an empty value for `urls` to remove a Broker integration. Needs approval: An empty `urls` value removes that Broker integration.',
	},
	'settings.iac.get': {
		riskLevel: 'read',
		description: 'Get the Infrastructure as Code Settings for an org.',
	},
	'settings.iac.update': {
		riskLevel: 'destructive',
		description:
			'Update the Infrastructure as Code Settings for an org. Needs approval: Can turn off custom IaC rules or point them at another OCI registry for every project in the organization.',
	},
	'settings.openSource.get': {
		riskLevel: 'read',
		description:
			'Get the Open Source Settings for an Org. (Early Access). Returns settings for your Org which may also be controlled at the Group level. (Beta: Snyk may change it without a new version.)',
	},
	'settings.openSourceLanguages.list': {
		riskLevel: 'read',
		description:
			'Get language settings for an organization (Early Access). Retrieves the language settings for a specific organization. (Beta: Snyk may change it without a new version.)',
	},
	'settings.openSourceLanguages.update': {
		riskLevel: 'destructive',
		description:
			'Update language settings for an organization (Early Access). Updates one or more language settings for a specific organization. (Beta: Snyk may change it without a new version.) Needs approval: Can change the npm, Yarn and pnpm registries and whether dev dependencies are tested for every project in the organization.',
	},
	'settings.privateRegistries.get': {
		riskLevel: 'read',
		description:
			'Retrieves the publicly-accessible private registry settings of a specific Open Source Ecosystem for an Organization. These are registries (e.g. JFrog Artifactory, Sonatype Nexus) hosted on a public URL and reached directly with credentials, without the Snyk Broker.',
	},
	'settings.privateRegistries.update': {
		riskLevel: 'destructive',
		description:
			'Updates the publicly-accessible private registry settings of a specific Open Source Ecosystem for an Organization. This endpoint has JSON-PATCH semantics: only provided integrations are updated. Provide an empty value for `urls` to remove an integration. Needs approval: An empty `urls` value removes that private registry integration.',
	},
	'settings.sast.get': {
		riskLevel: 'read',
		description: 'Retrieves the SAST settings for an org.',
	},
	'settings.sast.update': {
		riskLevel: 'destructive',
		description:
			'Update one or both Snyk Code settings for an org. Omitted settings keep their current values. Needs approval: Can turn off Snyk Code scanning for every project in the organization.',
	},
	'settings.secrets.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Secrets settings for an org (Early Access). Retrieves the Secrets settings for an org. (Beta: Snyk may change it without a new version.)',
	},
	'settings.secrets.update': {
		riskLevel: 'destructive',
		description:
			'Update the Secrets settings for an org (Early Access). Update the Secrets settings for an org. (Beta: Snyk may change it without a new version.) Needs approval: Can turn off secrets scanning for the organization.',
	},
	'slack.createDefaultSettings': {
		riskLevel: 'destructive',
		description:
			'Create new Slack notification default settings for a given tenant. Needs approval: Starts posting new-issue notifications to a Slack channel.',
	},
	'slack.createProjectSettings': {
		riskLevel: 'destructive',
		description:
			"Create a new Slack settings override for a given project. Create Slack settings override for a project. Needs approval: Starts posting a project's new-issue notifications to a Slack channel.",
	},
	'slack.deleteDefaultSettings': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the given Slack App integration.',
	},
	'slack.deleteProjectSettings': {
		riskLevel: 'destructive',
		description: 'Remove Slack settings override for a project.',
	},
	'slack.getChannel': {
		riskLevel: 'read',
		description:
			'Requires the Snyk Slack App to be set up for this org. It will return the Slack channel name for the provided Slack channel ID.',
	},
	'slack.getDefaultSettings': {
		riskLevel: 'read',
		description:
			'Get Slack integration default notification settings for the provided tenant ID and bot ID.',
	},
	'slack.listChannels': {
		riskLevel: 'read',
		description:
			'Requires the Snyk Slack App to be set up for this org, will retrieve a list of channels the Snyk Slack App can access. Note that it is currently only possible to page forwards through this collection, no prev links will be generated and the ending_before parameter will not function.',
	},
	'slack.listProjectSettings': {
		riskLevel: 'read',
		description:
			'Slack notification settings overrides for projects. These settings overrides the default settings configured for the tenant.',
	},
	'slack.updateProjectSettings': {
		riskLevel: 'destructive',
		description:
			"Update Slack notification settings for a project. Needs approval: Changes which Slack channel gets a project's notifications.",
	},
	'targets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete target by target ID. Delete the specified target.',
	},
	'targets.get': {
		riskLevel: 'read',
		description:
			'Get target by target ID. Get a specified target for an organization.',
	},
	'targets.list': {
		riskLevel: 'read',
		description:
			"Get targets by org ID. Get a list of an organization's targets.",
	},
	'tenants.appInstalls.create': {
		riskLevel: 'destructive',
		description:
			'Install a Snyk App to this tenant, the Snyk App must use unattended authentication e.g. client credentials. Only the tenant.read and tenant.app.read scopes of the app are granted, and the app is installed once per tenant. (Beta: Snyk may change it without a new version.) Needs approval: Grants a Snyk App access to the tenant and can return its client secret.',
	},
	'tenants.appInstalls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke app authorization for a Snyk tenant with install ID (Early Access). Revoke app authorization for a Snyk tenant with install ID. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.appInstalls.list': {
		riskLevel: 'read',
		description:
			'Get a list of Snyk Apps installed for a Tenant (Early Access). Get a list of Snyk Apps installed for a Tenant. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.appInstalls.manageSecret': {
		riskLevel: 'destructive',
		description:
			"Manage client secret for non-interactive Snyk App installations (Early Access). Manage client secret for non-interactive Snyk App installations. (Beta: Snyk may change it without a new version.) Needs approval: Creates, replaces or deletes the installation's client secret.",
	},
	'tenants.brokerConnections.create': {
		riskLevel: 'destructive',
		description:
			'Creates Broker connection. Creates a new Broker connection for an deployment. Needs approval: Stores broker connection secrets. The encrypted connection secrets are removed from the answer; their expiry dates stay.',
	},
	'tenants.brokerConnections.createIntegration': {
		riskLevel: 'destructive',
		description:
			"Creates Broker connection Integration Configuration. Configures integrations to use the Broker connection for an deployment. Needs approval: Routes an organization's integration through this Universal Broker connection and its credentials.",
	},
	'tenants.brokerConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes Broker connection. Deletes an existing Broker connection for an deployment.',
	},
	'tenants.brokerConnections.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes Broker connections. Deletes all existing Broker connections for an deployment.',
	},
	'tenants.brokerConnections.deleteIntegration': {
		riskLevel: 'destructive',
		description:
			"Disconnect an organization's integration from a Universal Broker connection. The connection itself stays.",
	},
	'tenants.brokerConnections.get': {
		riskLevel: 'read',
		description:
			'Get Broker connection. Get all Broker connection data for an deployment. The encrypted connection secrets are removed from the answer; their expiry dates stay.',
	},
	'tenants.brokerConnections.list': {
		riskLevel: 'read',
		description:
			'List Broker connections. List all Broker connections for a given deployment. The encrypted connection secrets are removed from the answer; their expiry dates stay.',
	},
	'tenants.brokerConnections.listIntegrations': {
		riskLevel: 'read',
		description:
			'Get Integrations using the current Broker connection. Get all integrations using the Broker connection.',
	},
	'tenants.brokerConnections.listMigrationOrgs': {
		riskLevel: 'read',
		description:
			'Lists organization IDs associated with a connection type to be bulk migrated to universal broker.',
	},
	'tenants.brokerConnections.migrate': {
		riskLevel: 'destructive',
		description:
			'Performs bulk migration integrations to universal broker. Performs bulk migration for integrations from legacy to universal broker. Needs approval: Moves every matching integration onto this Universal Broker connection in bulk.',
	},
	'tenants.brokerConnections.update': {
		riskLevel: 'destructive',
		description:
			'Updates Broker connection. Updates a Broker connection for an deployment. Needs approval: Replaces broker connection secrets. The encrypted connection secrets are removed from the answer; their expiry dates stay.',
	},
	'tenants.brokerContexts.create': {
		riskLevel: 'destructive',
		description:
			"Create broker Context. Creates a new Broker Context. Needs approval: Overrides a connection's endpoints or credential references for the integrations it is applied to.",
	},
	'tenants.brokerContexts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes broker context. Deletes an existing broker context.',
	},
	'tenants.brokerContexts.deleteIntegration': {
		riskLevel: 'destructive',
		description:
			'Deletes the Broker context association with an Integration. Deletes an existing Broker context association for an integration.',
	},
	'tenants.brokerContexts.get': {
		riskLevel: 'read',
		description:
			'List Connection context. List Broker context for a given broker context ID.',
	},
	'tenants.brokerContexts.list': {
		riskLevel: 'read',
		description: 'List Deployment contexts for a given deployment ID.',
	},
	'tenants.brokerContexts.listForConnection': {
		riskLevel: 'read',
		description:
			'List Connection contexts. List Broker contexts for a given broker connection ID.',
	},
	'tenants.brokerContexts.update': {
		riskLevel: 'destructive',
		description:
			'Updates Broker Context. Updates a Broker Context for an deployment. Needs approval: Changes the endpoints or credential references a context overrides for every integration using it.',
	},
	'tenants.brokerContexts.updateIntegration': {
		riskLevel: 'destructive',
		description:
			'Updates an integration to be associated with a Broker context. Needs approval: Switches an integration to the endpoints and credentials of a context.',
	},
	'tenants.brokerCredentials.create': {
		riskLevel: 'destructive',
		description:
			'Create deployment credential. Creates a new Deployment credential. Needs approval: Adds a deployment credential reference used to reach your systems.',
	},
	'tenants.brokerCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes Deployment credential. Deletes an existing Deployment credential for an deployment.',
	},
	'tenants.brokerCredentials.get': {
		riskLevel: 'read',
		description:
			'Get Deployment credential. Get all Deployment credential data for an deployment.',
	},
	'tenants.brokerCredentials.list': {
		riskLevel: 'read',
		description: 'List Deployment credentials for a given deployment ID.',
	},
	'tenants.brokerCredentials.update': {
		riskLevel: 'destructive',
		description:
			'Updates Deployment credential. Updates a Deployment credential for an deployment. Needs approval: Changes a deployment credential reference used to reach your systems.',
	},
	'tenants.brokerDeployments.create': {
		riskLevel: 'write',
		description:
			'Creates Broker Deployment. Creates a new Broker Deployment for an installation.',
	},
	'tenants.brokerDeployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes Broker deployment. Delete a Broker deployment for a given install ID.',
	},
	'tenants.brokerDeployments.list': {
		riskLevel: 'read',
		description:
			'List Broker deployments for tenant. List Broker deployments for the tenant.',
	},
	'tenants.brokerDeployments.listForInstall': {
		riskLevel: 'read',
		description: 'List Broker deployments for a given install ID.',
	},
	'tenants.brokerDeployments.update': {
		riskLevel: 'write',
		description:
			'Updates Broker deployment. Updates a Broker deployment for a given install ID.',
	},
	'tenants.get': {
		riskLevel: 'read',
		description: 'Get a single Tenant by ID. Get the full details of a Tenant.',
	},
	'tenants.inventoryAssets.createSearch': {
		riskLevel: 'read',
		description:
			'Initiates an asynchronous search for assets and returns a redirect to the search results endpoint. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.get': {
		riskLevel: 'read',
		description:
			"Retrieves a single asset by its unique identifier. The response includes the asset's details in JSON:API format. The asset type is determined from the database and the appropriate details are returned polymorphically. (Beta: Snyk may change it without a new version.)",
	},
	'tenants.inventoryAssets.getId': {
		riskLevel: 'read',
		description:
			'Resolves a single asset id within the tenant and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. The response is a JSON:API resource identifier and does not include attributes. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a polymorphic list of all asset types for a given tenant. The response includes different asset types (containers, container images, etc.) in a single unified response following the JSON:API specification. This endpoint supports both simple listing and synchronous search with filtering, sorting, and cursor-based pagination through query parameters. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listFilterValues': {
		riskLevel: 'read',
		description:
			'Returns a list of distinct values for a specific filter field. Useful for building autocomplete functionality in filter UIs. Use the UUID from the filter fields list endpoint to identify which field to query. For object filter values, both the keys and values are returned. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listFilters': {
		riskLevel: 'read',
		description:
			'Returns a list of valid field names that can be used for filtering assets using RSQL. Each field includes its name, data type, and which asset types it applies to. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listGroupingValues': {
		riskLevel: 'read',
		description:
			'Returns aggregated values for a specific group field id, showing the count of assets for each distinct value. Use the UUID from the group fields list endpoint to identify which field to query. Grouping by `org_id` buckets assets by the Snyk organization that discovered them: one bucket per organization at group or tenant scope, and a single bucket at org scope. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listGroupings': {
		riskLevel: 'read',
		description:
			'Returns a list of valid group field names that can be used for grouping assets. Each field includes its name, data type, and which asset types it applies to. Common fields such as `class` and `org_id` (the Snyk organization that discovered the asset) apply to every asset type. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listProjects': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk projects linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related project. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listSearchResults': {
		riskLevel: 'read',
		description:
			'Retrieve asset search results (asynchronous) (Early Access). Gets paginated results for a previously initiated asset search. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.listTargets': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of Snyk targets linked to this asset with full attributes. Returns the `id`, `type`, and `attributes` of each related target. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.lookup': {
		riskLevel: 'read',
		description:
			'Resolves a single asset within the tenant and asset type. The key is matched against the asset natural key first, then against aliases. When both match different assets, the natural key match is returned. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.inventoryAssets.update': {
		riskLevel: 'write',
		description:
			"Partially updates an asset's attributes. Supports updating class, labels (add/remove), and tags (add/remove). At least one attribute must be provided in the request. (Beta: Snyk may change it without a new version.)",
	},
	'tenants.inventoryAssets.updateMany': {
		riskLevel: 'write',
		description:
			'Partially updates multiple assets in a single request. Maximum of 100 assets can be updated per request. The operation is transactional - all updates succeed or all fail. Supports updating class, labels (add/remove), and tags (add/remove). (Beta: Snyk may change it without a new version.)',
	},
	'tenants.list': {
		riskLevel: 'read',
		description:
			'Get a list of all accessible Tenants. Get a list of all Tenants which the calling user is a member of.',
	},
	'tenants.memberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an individual tenant membership for a single user. (Early Access). Delete an individual tenant membership for a single user. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.memberships.list': {
		riskLevel: 'read',
		description:
			'Get all memberships of the tenant (Early Access). Returns all memberships of the tenant. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.memberships.update': {
		riskLevel: 'destructive',
		description:
			"Update tenant membership (Early Access). Update the tenant membership with the new role. (Beta: Snyk may change it without a new version.) Needs approval: Changes a user's role in the tenant.",
	},
	'tenants.riskModels.get': {
		riskLevel: 'read',
		description:
			"Get a single AI model from Snyk's Risk Database by ID, with its metadata and risk scores. To look a model up by name, list models with the `model_name` filter. Risk scores, capability scores, licensing, and country of origin are returned only if your tenant is entitled to Evo Risk Intelligence. Otherwise, these fields are empty or omitted. (Beta: Snyk may change it without a new version.)",
	},
	'tenants.riskModels.list': {
		riskLevel: 'read',
		description:
			"List AI models in Snyk's Risk Database, with their metadata and risk scores. Results are sorted by `last_updated`, most recent first. Risk scores, capability scores, licensing, and country of origin are returned only if your tenant is entitled to Evo Risk Intelligence. Otherwise, these fields are empty or omitted. (Beta: Snyk may change it without a new version.)",
	},
	'tenants.roles.create': {
		riskLevel: 'destructive',
		description:
			'Create a custom tenant role for a given tenant (Early Access). Create a custom tenant role for a given tenant. (Beta: Snyk may change it without a new version.) Needs approval: Creates a role with the permissions you list.',
	},
	'tenants.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific tenant role by its id and its tenant id. (Early Access). Delete a custom tenant role in a given tenant. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.roles.get': {
		riskLevel: 'read',
		description:
			'Return a role from a tenant by the tenant and role id with its details and permissions. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.roles.list': {
		riskLevel: 'read',
		description:
			'List all available roles for a given tenant (Early Access). List all available roles for a given tenant. (Beta: Snyk may change it without a new version.)',
	},
	'tenants.roles.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific tenant role by its id and its tenant id. (Early Access). Update attributes of a custom tenant role in a given tenant. (Beta: Snyk may change it without a new version.) Needs approval: Changes the permissions of everyone with this role.',
	},
	'tenants.update': {
		riskLevel: 'write',
		description: 'Update tenant. Update the details of a tenant.',
	},
	'tests.create': {
		riskLevel: 'read',
		description:
			"Create a new test. Provide the items to be tested by Snyk as well as any configuration parameters for the test to be run. Currently, scans on SCM repositories using the Open Source (SCA); code Analysis (SAST); secrets. scanners can be run using the Test API. Tests begun through the Test API yield lists of Findings when finished. These Findings can be retrieved using the Findings API, which provides the option to either paginate through the Findings or export all of them as a document. Successfully creating a new Test will yield a Job ID that can be used to poll for the Test's completion via the GetJob endpoint. (Beta: Snyk may change it without a new version.) The answer's `data.id` is the job id: poll it with tests.getJob.",
	},
	'tests.get': {
		riskLevel: 'read',
		description:
			'Get a test. A Test returned through this endpoint is intended to be a completed Test with results. The data returned through this endpoint does not contain the Findings for the Test, but a description of the Test that was run and its status. Tests that completed successfully are marked with an appropriate outcome according to the configured Thresholds. Facts about the Test (e.g. how many dependencies were present in a Tested SBOM) are attached to this response as well as a summary of the Findings uncovered during the Test. Any Errors or Warnings that occurred during the Test will be present in the response from this endpoint. (Beta: Snyk may change it without a new version.)',
	},
	'tests.getJob': {
		riskLevel: 'read',
		description:
			'Get a test job. The Test API is Asynchronous, and Tests begun through the API are assigned a Job ID which references the in-progress Test. The Job ID is provided in a successful response from the CreateTest endpoint. This endpoint is used to poll for the status of a Test using its associated Job ID. When the Job is Finished and the Test is ready for consumption, the Related link will be populated in the response with a link to the finished Test entity. (Beta: Snyk may change it without a new version.)',
	},
	'tests.listComponentFindings': {
		riskLevel: 'read',
		description:
			'List findings for a Component. Test Findings are scanner-agnostic representations of vulnerabilities and organization-level policy breaches. When Snyk runs a Test, the results of that Test are formatted into Findings. This endpoint returns pages of Findings associated with a given Component ID. Findings are returned in sorted order by ID, with page size equal to the provided Limit query parameter. Page size is 10 Findings by default if no parameter is provided. Note that the Findings returned from this endpoint are only the Findings that are _not_ suppressed by policy and are _not_ in violation of a set Test threshold (like Severity or Risk Score). (Beta: Snyk may change it without a new version.)',
	},
	'tests.listFindings': {
		riskLevel: 'read',
		description:
			'List findings for a test. Test Findings are scanner-agnostic representations of vulnerabilities and organization-level policy breaches. When Snyk runs a Test, the results of that Test are formatted into Findings. This endpoint returns pages of Findings associated with a given Test ID. Findings are returned in sorted order by ID, with page size equal to the provided Limit query parameter. Page size is 10 Findings by default if no parameter is provided. Note that the Findings returned from this endpoint are only the Findings that are _not_ suppressed by policy and are _not_ in violation of a set Test threshold (like Severity or Risk Score). (Beta: Snyk may change it without a new version.)',
	},
	'uploadRevisions.create': {
		riskLevel: 'write',
		description:
			'Create an empty upload revision. An upload revision represents a collection of uploaded files. API interaction pattern: 1. Create an upload revision using the current endpoint 2. Upload and associate files with an upload revision using the `Populate an upload revision` endpoint 3. After you have uploaded all the files, seal the upload revision using the `Update an upload revision` endpoint, so that Snyk can process the files.',
	},
	'uploadRevisions.seal': {
		riskLevel: 'write',
		description:
			'Mark an upload revision as completed. Update the revision with `sealed: true` so Snyk can process the files. The revision becomes immutable when sealed and any further uploads will fail.',
	},
	'uploadRevisions.uploadFiles': {
		riskLevel: 'write',
		description:
			'Upload files to an upload revision using `multipart/form-data` requests. Each request can contain one or more files, with each passed as individual parts. Provide the file path in the `name` parameter of the `Content-Disposition` header. Snyk ignores the `filename` parameter. Do not use carriage return, newline, or literal " characters in file paths. Inconsistent encoding across HTTP clients prevents reliable interpretation of these characters. Use Unix-style directory separators (`/`). Backslashes (`\\`) are not supported as directory separators. Snyk treats them as literal characters in filepaths. You can upload up to 50 MB of files per request. The maximum size of a single file is 50MB.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a summary of user. Note that Service Accounts are not returned by this endpoint. The serviceAccounts operations list those. (Beta: Snyk may change it without a new version.)',
	},
	'users.getDetails': {
		riskLevel: 'read',
		description: 'Get User Details. Retrieves information about a user.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Snyk sends a `ping` event to the newly configured webhook so you can check you're able to receive the transports. Needs approval: Sends this organization's project events to the URL you give, signed with the account's stored webhook secret. The plugin fills `secret` from the webhook secret stored on the account (webhook_signature), so the secret never passes through the agent; every webhook of the account shares it. Only deliveries for the organization stored as the account's `org_id` are routed to it; a webhook on another organization needs its own account.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook from an organization. Snyk stops sending it events.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get one webhook of an organization: its id and URL.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: "List the organization's webhooks: each one's id and URL.",
	},
	'webhooks.ping': {
		riskLevel: 'write',
		description:
			'Send a ping event to a webhook, to check that its URL receives Snyk deliveries.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof snykEndpointsNested>;
