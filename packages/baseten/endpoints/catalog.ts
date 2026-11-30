// Generated with endpoints/operation-types.ts from Baseten's OpenAPI spec:
// one entry per operation in baseten-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { basetenSchemaEntry } from './openapi-schema';
import { createBasetenOperation as op } from './operations';

export const basetenEndpointsNested = {
	access: {
		assignments: {
			create: op('access.assignments.create'),
			delete: op('access.assignments.delete'),
			get: op('access.assignments.get'),
			list: op('access.assignments.list'),
		},
		check: op('access.check'),
		identityProviders: {
			create: op('access.identityProviders.create'),
			delete: op('access.identityProviders.delete'),
			get: op('access.identityProviders.get'),
			list: op('access.identityProviders.list'),
			listPredefined: op('access.identityProviders.listPredefined'),
			update: op('access.identityProviders.update'),
			verify: op('access.identityProviders.verify'),
		},
		permissions: {
			list: op('access.permissions.list'),
		},
		roles: {
			create: op('access.roles.create'),
			delete: op('access.roles.delete'),
			get: op('access.roles.get'),
			list: op('access.roles.list'),
			update: op('access.roles.update'),
		},
		trustRules: {
			create: op('access.trustRules.create'),
			delete: op('access.trustRules.delete'),
			get: op('access.trustRules.get'),
			list: op('access.trustRules.list'),
			update: op('access.trustRules.update'),
			verify: op('access.trustRules.verify'),
		},
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		list: op('apiKeys.list'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	billing: {
		getModelApiCosts: op('billing.getModelApiCosts'),
		getToolCallUsage: op('billing.getToolCallUsage'),
		getUsageSummary: op('billing.getUsageSummary'),
	},
	blobs: {
		getModelCredentials: op('blobs.getModelCredentials'),
		getTrainingCredentials: op('blobs.getTrainingCredentials'),
	},
	chains: {
		delete: op('chains.delete'),
		deployments: {
			deactivate: op('chains.deployments.deactivate'),
			delete: op('chains.deployments.delete'),
			get: op('chains.deployments.get'),
			getChainletLogs: op('chains.deployments.getChainletLogs'),
			list: op('chains.deployments.list'),
		},
		environments: {
			create: op('chains.environments.create'),
			get: op('chains.environments.get'),
			list: op('chains.environments.list'),
			promote: op('chains.environments.promote'),
			update: op('chains.environments.update'),
			updateChainletAutoscaling: op(
				'chains.environments.updateChainletAutoscaling',
			),
			updateChainletInstanceTypes: op(
				'chains.environments.updateChainletInstanceTypes',
			),
		},
		get: op('chains.get'),
		getAuditLogs: op('chains.getAuditLogs'),
		list: op('chains.list'),
	},
	deployments: {
		activate: op('deployments.activate'),
		create: op('deployments.create'),
		deactivate: op('deployments.deactivate'),
		delete: op('deployments.delete'),
		development: {
			activate: op('deployments.development.activate'),
			deactivate: op('deployments.development.deactivate'),
			get: op('deployments.development.get'),
			promote: op('deployments.development.promote'),
			retry: op('deployments.development.retry'),
			updateAutoscaling: op('deployments.development.updateAutoscaling'),
		},
		get: op('deployments.get'),
		getConfig: op('deployments.getConfig'),
		getDownloadUrl: op('deployments.getDownloadUrl'),
		getHotLoad: op('deployments.getHotLoad'),
		getLogs: op('deployments.getLogs'),
		getMetrics: op('deployments.getMetrics'),
		getPatchState: op('deployments.getPatchState'),
		list: op('deployments.list'),
		production: {
			activate: op('deployments.production.activate'),
			deactivate: op('deployments.production.deactivate'),
			get: op('deployments.production.get'),
			retry: op('deployments.production.retry'),
			updateAutoscaling: op('deployments.production.updateAutoscaling'),
		},
		promote: op('deployments.promote'),
		replicas: {
			get: op('deployments.replicas.get'),
			list: op('deployments.replicas.list'),
			terminate: op('deployments.replicas.terminate'),
		},
		retry: op('deployments.retry'),
		setHotLoad: op('deployments.setHotLoad'),
		signSshCertificate: op('deployments.signSshCertificate'),
		stagePatch: op('deployments.stagePatch'),
		startups: {
			getSummary: op('deployments.startups.getSummary'),
			list: op('deployments.startups.list'),
		},
		syncPatches: op('deployments.syncPatches'),
		update: op('deployments.update'),
		updateAutoscaling: op('deployments.updateAutoscaling'),
		updateBackpressure: op('deployments.updateBackpressure'),
	},
	environmentGroups: {
		get: op('environmentGroups.get'),
		list: op('environmentGroups.list'),
		update: op('environmentGroups.update'),
	},
	environments: {
		activate: op('environments.activate'),
		cancelPromotion: op('environments.cancelPromotion'),
		create: op('environments.create'),
		deactivate: op('environments.deactivate'),
		delete: op('environments.delete'),
		forceCancelPromotion: op('environments.forceCancelPromotion'),
		forceRollForwardPromotion: op('environments.forceRollForwardPromotion'),
		get: op('environments.get'),
		getLogs: op('environments.getLogs'),
		getMetrics: op('environments.getMetrics'),
		list: op('environments.list'),
		pausePromotion: op('environments.pausePromotion'),
		promote: op('environments.promote'),
		replicas: {
			get: op('environments.replicas.get'),
			list: op('environments.replicas.list'),
			terminate: op('environments.replicas.terminate'),
		},
		resumePromotion: op('environments.resumePromotion'),
		startups: {
			getSummary: op('environments.startups.getSummary'),
			list: op('environments.startups.list'),
		},
		update: op('environments.update'),
	},
	explore: {
		listModelMetadata: op('explore.listModelMetadata'),
	},
	gateway: {
		endpoints: {
			create: op('gateway.endpoints.create'),
			delete: op('gateway.endpoints.delete'),
			get: op('gateway.endpoints.get'),
			list: op('gateway.endpoints.list'),
			update: op('gateway.endpoints.update'),
		},
		events: {
			list: op('gateway.events.list'),
		},
		groups: {
			apiKeys: {
				create: op('gateway.groups.apiKeys.create'),
				get: op('gateway.groups.apiKeys.get'),
				list: op('gateway.groups.apiKeys.list'),
				register: op('gateway.groups.apiKeys.register'),
			},
			create: op('gateway.groups.create'),
			get: op('gateway.groups.get'),
			list: op('gateway.groups.list'),
			update: op('gateway.groups.update'),
		},
	},
	grid: {
		connections: {
			create: op('grid.connections.create'),
			delete: op('grid.connections.delete'),
			get: op('grid.connections.get'),
			list: op('grid.connections.list'),
			update: op('grid.connections.update'),
		},
		createToken: op('grid.createToken'),
		machineUsers: {
			apiKeys: {
				create: op('grid.machineUsers.apiKeys.create'),
				list: op('grid.machineUsers.apiKeys.list'),
				revoke: op('grid.machineUsers.apiKeys.revoke'),
			},
			create: op('grid.machineUsers.create'),
			delete: op('grid.machineUsers.delete'),
			get: op('grid.machineUsers.get'),
			list: op('grid.machineUsers.list'),
			update: op('grid.machineUsers.update'),
		},
		routeClassifiers: {
			get: op('grid.routeClassifiers.get'),
			list: op('grid.routeClassifiers.list'),
		},
		routes: {
			create: op('grid.routes.create'),
			delete: op('grid.routes.delete'),
			get: op('grid.routes.get'),
			getUsage: op('grid.routes.getUsage'),
			list: op('grid.routes.list'),
			update: op('grid.routes.update'),
		},
		teamSettings: {
			get: op('grid.teamSettings.get'),
			update: op('grid.teamSettings.update'),
			users: {
				get: op('grid.teamSettings.users.get'),
				list: op('grid.teamSettings.users.list'),
				update: op('grid.teamSettings.users.update'),
			},
		},
	},
	inference: {
		chatCompletions: op('inference.chatCompletions'),
		messages: op('inference.messages'),
		responses: op('inference.responses'),
	},
	instanceTypes: {
		list: op('instanceTypes.list'),
		listPrices: op('instanceTypes.listPrices'),
	},
	libraryListings: {
		create: op('libraryListings.create'),
		delete: op('libraryListings.delete'),
		get: op('libraryListings.get'),
		list: op('libraryListings.list'),
		update: op('libraryListings.update'),
		versions: {
			create: op('libraryListings.versions.create'),
			delete: op('libraryListings.versions.delete'),
			get: op('libraryListings.versions.get'),
			list: op('libraryListings.versions.list'),
			update: op('libraryListings.versions.update'),
		},
	},
	llmModels: {
		create: op('llmModels.create'),
		createDeployment: op('llmModels.createDeployment'),
	},
	loops: {
		checkpoints: {
			delete: op('loops.checkpoints.delete'),
			deploy: op('loops.checkpoints.deploy'),
			getFiles: op('loops.checkpoints.getFiles'),
			getSource: op('loops.checkpoints.getSource'),
			list: op('loops.checkpoints.list'),
			setTtl: op('loops.checkpoints.setTtl'),
			validate: op('loops.checkpoints.validate'),
		},
		deployments: {
			deactivate: op('loops.deployments.deactivate'),
			get: op('loops.deployments.get'),
			getDebugArchiveFiles: op('loops.deployments.getDebugArchiveFiles'),
			getLogs: op('loops.deployments.getLogs'),
			getMetrics: op('loops.deployments.getMetrics'),
			list: op('loops.deployments.list'),
		},
		getCapabilities: op('loops.getCapabilities'),
		runs: {
			create: op('loops.runs.create'),
			deactivate: op('loops.runs.deactivate'),
			delete: op('loops.runs.delete'),
			get: op('loops.runs.get'),
			list: op('loops.runs.list'),
		},
		samplers: {
			create: op('loops.samplers.create'),
			deactivate: op('loops.samplers.deactivate'),
			get: op('loops.samplers.get'),
			list: op('loops.samplers.list'),
		},
		sessions: {
			create: op('loops.sessions.create'),
			get: op('loops.sessions.get'),
		},
		trainers: {
			create: op('loops.trainers.create'),
		},
		userConfig: {
			get: op('loops.userConfig.get'),
			update: op('loops.userConfig.update'),
		},
	},
	modelApis: {
		get: op('modelApis.get'),
		getMetrics: op('modelApis.getMetrics'),
		getUsage: op('modelApis.getUsage'),
		list: op('modelApis.list'),
	},
	models: {
		create: op('models.create'),
		delete: op('models.delete'),
		get: op('models.get'),
		getAuditLogs: op('models.getAuditLogs'),
		list: op('models.list'),
		prepareUpload: op('models.prepareUpload'),
		update: op('models.update'),
	},
	organization: {
		get: op('organization.get'),
		update: op('organization.update'),
	},
	regions: {
		list: op('regions.list'),
	},
	sandboxes: {
		create: op('sandboxes.create'),
		createAccessToken: op('sandboxes.createAccessToken'),
		delete: op('sandboxes.delete'),
		get: op('sandboxes.get'),
		getConfiguration: op('sandboxes.getConfiguration'),
		getLogs: op('sandboxes.getLogs'),
		getMetrics: op('sandboxes.getMetrics'),
		images: {
			cleanup: op('sandboxes.images.cleanup'),
			delete: op('sandboxes.images.delete'),
			get: op('sandboxes.images.get'),
			getBuildLogs: op('sandboxes.images.getBuildLogs'),
			list: op('sandboxes.images.list'),
			listLibrary: op('sandboxes.images.listLibrary'),
			push: op('sandboxes.images.push'),
			tags: {
				delete: op('sandboxes.images.tags.delete'),
				list: op('sandboxes.images.tags.list'),
			},
		},
		list: op('sandboxes.list'),
		previews: {
			create: op('sandboxes.previews.create'),
			delete: op('sandboxes.previews.delete'),
			get: op('sandboxes.previews.get'),
			list: op('sandboxes.previews.list'),
			tokens: {
				create: op('sandboxes.previews.tokens.create'),
				delete: op('sandboxes.previews.tokens.delete'),
				list: op('sandboxes.previews.tokens.list'),
			},
			update: op('sandboxes.previews.update'),
		},
		update: op('sandboxes.update'),
		volumes: {
			create: op('sandboxes.volumes.create'),
			delete: op('sandboxes.volumes.delete'),
			get: op('sandboxes.volumes.get'),
			list: op('sandboxes.volumes.list'),
			update: op('sandboxes.volumes.update'),
		},
	},
	secrets: {
		delete: op('secrets.delete'),
		list: op('secrets.list'),
		upsert: op('secrets.upsert'),
	},
	serviceAccounts: {
		create: op('serviceAccounts.create'),
		delete: op('serviceAccounts.delete'),
		get: op('serviceAccounts.get'),
		getAccess: op('serviceAccounts.getAccess'),
		list: op('serviceAccounts.list'),
		update: op('serviceAccounts.update'),
	},
	teams: {
		createApiKey: op('teams.createApiKey'),
		environmentGroups: {
			get: op('teams.environmentGroups.get'),
			list: op('teams.environmentGroups.list'),
			update: op('teams.environmentGroups.update'),
		},
		get: op('teams.get'),
		list: op('teams.list'),
		llmModels: {
			create: op('teams.llmModels.create'),
		},
		loops: {
			runs: {
				create: op('teams.loops.runs.create'),
				list: op('teams.loops.runs.list'),
			},
			samplers: {
				create: op('teams.loops.samplers.create'),
				list: op('teams.loops.samplers.list'),
			},
			sessions: {
				create: op('teams.loops.sessions.create'),
			},
			trainers: {
				create: op('teams.loops.trainers.create'),
			},
		},
		models: {
			create: op('teams.models.create'),
			list: op('teams.models.list'),
		},
		regions: {
			list: op('teams.regions.list'),
		},
		secrets: {
			delete: op('teams.secrets.delete'),
			list: op('teams.secrets.list'),
			upsert: op('teams.secrets.upsert'),
		},
		trainingProjects: {
			upsert: op('teams.trainingProjects.upsert'),
		},
	},
	training: {
		getCapacity: op('training.getCapacity'),
		jobs: {
			create: op('training.jobs.create'),
			delete: op('training.jobs.delete'),
			get: op('training.jobs.get'),
			getAuthCodes: op('training.jobs.getAuthCodes'),
			getCheckpointFiles: op('training.jobs.getCheckpointFiles'),
			getDownloadUrls: op('training.jobs.getDownloadUrls'),
			getLogs: op('training.jobs.getLogs'),
			getMetrics: op('training.jobs.getMetrics'),
			getQueueContext: op('training.jobs.getQueueContext'),
			list: op('training.jobs.list'),
			listCheckpoints: op('training.jobs.listCheckpoints'),
			recreate: op('training.jobs.recreate'),
			search: op('training.jobs.search'),
			setCheckpointTtl: op('training.jobs.setCheckpointTtl'),
			signSshCertificate: op('training.jobs.signSshCertificate'),
			stop: op('training.jobs.stop'),
			update: op('training.jobs.update'),
			updateInteractiveSession: op('training.jobs.updateInteractiveSession'),
		},
		projects: {
			delete: op('training.projects.delete'),
			get: op('training.projects.get'),
			getCacheSummary: op('training.projects.getCacheSummary'),
			list: op('training.projects.list'),
			upsert: op('training.projects.upsert'),
		},
		setCapacity: op('training.setCapacity'),
	},
	users: {
		get: op('users.get'),
		getAccess: op('users.getAccess'),
		getMe: op('users.getMe'),
		getMyAccess: op('users.getMyAccess'),
		list: op('users.list'),
	},
	volumes: {
		createAccessToken: op('volumes.createAccessToken'),
		delete: op('volumes.delete'),
		get: op('volumes.get'),
		list: op('volumes.list'),
		listNamespaces: op('volumes.listNamespaces'),
		syncs: {
			cancel: op('volumes.syncs.cancel'),
			get: op('volumes.syncs.get'),
			list: op('volumes.syncs.list'),
			start: op('volumes.syncs.start'),
		},
		tags: {
			delete: op('volumes.tags.delete'),
			set: op('volumes.tags.set'),
		},
		update: op('volumes.update'),
		versions: {
			delete: op('volumes.versions.delete'),
			get: op('volumes.versions.get'),
			list: op('volumes.versions.list'),
			restore: op('volumes.versions.restore'),
		},
	},
} as const;

export const basetenEndpointSchemas = {
	'access.assignments.create': basetenSchemaEntry('access.assignments.create'),
	'access.assignments.delete': basetenSchemaEntry('access.assignments.delete'),
	'access.assignments.get': basetenSchemaEntry('access.assignments.get'),
	'access.assignments.list': basetenSchemaEntry('access.assignments.list'),
	'access.check': basetenSchemaEntry('access.check'),
	'access.identityProviders.create': basetenSchemaEntry(
		'access.identityProviders.create',
	),
	'access.identityProviders.delete': basetenSchemaEntry(
		'access.identityProviders.delete',
	),
	'access.identityProviders.get': basetenSchemaEntry(
		'access.identityProviders.get',
	),
	'access.identityProviders.list': basetenSchemaEntry(
		'access.identityProviders.list',
	),
	'access.identityProviders.listPredefined': basetenSchemaEntry(
		'access.identityProviders.listPredefined',
	),
	'access.identityProviders.update': basetenSchemaEntry(
		'access.identityProviders.update',
	),
	'access.identityProviders.verify': basetenSchemaEntry(
		'access.identityProviders.verify',
	),
	'access.permissions.list': basetenSchemaEntry('access.permissions.list'),
	'access.roles.create': basetenSchemaEntry('access.roles.create'),
	'access.roles.delete': basetenSchemaEntry('access.roles.delete'),
	'access.roles.get': basetenSchemaEntry('access.roles.get'),
	'access.roles.list': basetenSchemaEntry('access.roles.list'),
	'access.roles.update': basetenSchemaEntry('access.roles.update'),
	'access.trustRules.create': basetenSchemaEntry('access.trustRules.create'),
	'access.trustRules.delete': basetenSchemaEntry('access.trustRules.delete'),
	'access.trustRules.get': basetenSchemaEntry('access.trustRules.get'),
	'access.trustRules.list': basetenSchemaEntry('access.trustRules.list'),
	'access.trustRules.update': basetenSchemaEntry('access.trustRules.update'),
	'access.trustRules.verify': basetenSchemaEntry('access.trustRules.verify'),
	'apiKeys.create': basetenSchemaEntry('apiKeys.create'),
	'apiKeys.delete': basetenSchemaEntry('apiKeys.delete'),
	'apiKeys.list': basetenSchemaEntry('apiKeys.list'),
	'auditLogs.list': basetenSchemaEntry('auditLogs.list'),
	'billing.getModelApiCosts': basetenSchemaEntry('billing.getModelApiCosts'),
	'billing.getToolCallUsage': basetenSchemaEntry('billing.getToolCallUsage'),
	'billing.getUsageSummary': basetenSchemaEntry('billing.getUsageSummary'),
	'blobs.getModelCredentials': basetenSchemaEntry('blobs.getModelCredentials'),
	'blobs.getTrainingCredentials': basetenSchemaEntry(
		'blobs.getTrainingCredentials',
	),
	'chains.delete': basetenSchemaEntry('chains.delete'),
	'chains.deployments.deactivate': basetenSchemaEntry(
		'chains.deployments.deactivate',
	),
	'chains.deployments.delete': basetenSchemaEntry('chains.deployments.delete'),
	'chains.deployments.get': basetenSchemaEntry('chains.deployments.get'),
	'chains.deployments.getChainletLogs': basetenSchemaEntry(
		'chains.deployments.getChainletLogs',
	),
	'chains.deployments.list': basetenSchemaEntry('chains.deployments.list'),
	'chains.environments.create': basetenSchemaEntry(
		'chains.environments.create',
	),
	'chains.environments.get': basetenSchemaEntry('chains.environments.get'),
	'chains.environments.list': basetenSchemaEntry('chains.environments.list'),
	'chains.environments.promote': basetenSchemaEntry(
		'chains.environments.promote',
	),
	'chains.environments.update': basetenSchemaEntry(
		'chains.environments.update',
	),
	'chains.environments.updateChainletAutoscaling': basetenSchemaEntry(
		'chains.environments.updateChainletAutoscaling',
	),
	'chains.environments.updateChainletInstanceTypes': basetenSchemaEntry(
		'chains.environments.updateChainletInstanceTypes',
	),
	'chains.get': basetenSchemaEntry('chains.get'),
	'chains.getAuditLogs': basetenSchemaEntry('chains.getAuditLogs'),
	'chains.list': basetenSchemaEntry('chains.list'),
	'deployments.activate': basetenSchemaEntry('deployments.activate'),
	'deployments.create': basetenSchemaEntry('deployments.create'),
	'deployments.deactivate': basetenSchemaEntry('deployments.deactivate'),
	'deployments.delete': basetenSchemaEntry('deployments.delete'),
	'deployments.development.activate': basetenSchemaEntry(
		'deployments.development.activate',
	),
	'deployments.development.deactivate': basetenSchemaEntry(
		'deployments.development.deactivate',
	),
	'deployments.development.get': basetenSchemaEntry(
		'deployments.development.get',
	),
	'deployments.development.promote': basetenSchemaEntry(
		'deployments.development.promote',
	),
	'deployments.development.retry': basetenSchemaEntry(
		'deployments.development.retry',
	),
	'deployments.development.updateAutoscaling': basetenSchemaEntry(
		'deployments.development.updateAutoscaling',
	),
	'deployments.get': basetenSchemaEntry('deployments.get'),
	'deployments.getConfig': basetenSchemaEntry('deployments.getConfig'),
	'deployments.getDownloadUrl': basetenSchemaEntry(
		'deployments.getDownloadUrl',
	),
	'deployments.getHotLoad': basetenSchemaEntry('deployments.getHotLoad'),
	'deployments.getLogs': basetenSchemaEntry('deployments.getLogs'),
	'deployments.getMetrics': basetenSchemaEntry('deployments.getMetrics'),
	'deployments.getPatchState': basetenSchemaEntry('deployments.getPatchState'),
	'deployments.list': basetenSchemaEntry('deployments.list'),
	'deployments.production.activate': basetenSchemaEntry(
		'deployments.production.activate',
	),
	'deployments.production.deactivate': basetenSchemaEntry(
		'deployments.production.deactivate',
	),
	'deployments.production.get': basetenSchemaEntry(
		'deployments.production.get',
	),
	'deployments.production.retry': basetenSchemaEntry(
		'deployments.production.retry',
	),
	'deployments.production.updateAutoscaling': basetenSchemaEntry(
		'deployments.production.updateAutoscaling',
	),
	'deployments.promote': basetenSchemaEntry('deployments.promote'),
	'deployments.replicas.get': basetenSchemaEntry('deployments.replicas.get'),
	'deployments.replicas.list': basetenSchemaEntry('deployments.replicas.list'),
	'deployments.replicas.terminate': basetenSchemaEntry(
		'deployments.replicas.terminate',
	),
	'deployments.retry': basetenSchemaEntry('deployments.retry'),
	'deployments.setHotLoad': basetenSchemaEntry('deployments.setHotLoad'),
	'deployments.signSshCertificate': basetenSchemaEntry(
		'deployments.signSshCertificate',
	),
	'deployments.stagePatch': basetenSchemaEntry('deployments.stagePatch'),
	'deployments.startups.getSummary': basetenSchemaEntry(
		'deployments.startups.getSummary',
	),
	'deployments.startups.list': basetenSchemaEntry('deployments.startups.list'),
	'deployments.syncPatches': basetenSchemaEntry('deployments.syncPatches'),
	'deployments.update': basetenSchemaEntry('deployments.update'),
	'deployments.updateAutoscaling': basetenSchemaEntry(
		'deployments.updateAutoscaling',
	),
	'deployments.updateBackpressure': basetenSchemaEntry(
		'deployments.updateBackpressure',
	),
	'environmentGroups.get': basetenSchemaEntry('environmentGroups.get'),
	'environmentGroups.list': basetenSchemaEntry('environmentGroups.list'),
	'environmentGroups.update': basetenSchemaEntry('environmentGroups.update'),
	'environments.activate': basetenSchemaEntry('environments.activate'),
	'environments.cancelPromotion': basetenSchemaEntry(
		'environments.cancelPromotion',
	),
	'environments.create': basetenSchemaEntry('environments.create'),
	'environments.deactivate': basetenSchemaEntry('environments.deactivate'),
	'environments.delete': basetenSchemaEntry('environments.delete'),
	'environments.forceCancelPromotion': basetenSchemaEntry(
		'environments.forceCancelPromotion',
	),
	'environments.forceRollForwardPromotion': basetenSchemaEntry(
		'environments.forceRollForwardPromotion',
	),
	'environments.get': basetenSchemaEntry('environments.get'),
	'environments.getLogs': basetenSchemaEntry('environments.getLogs'),
	'environments.getMetrics': basetenSchemaEntry('environments.getMetrics'),
	'environments.list': basetenSchemaEntry('environments.list'),
	'environments.pausePromotion': basetenSchemaEntry(
		'environments.pausePromotion',
	),
	'environments.promote': basetenSchemaEntry('environments.promote'),
	'environments.replicas.get': basetenSchemaEntry('environments.replicas.get'),
	'environments.replicas.list': basetenSchemaEntry(
		'environments.replicas.list',
	),
	'environments.replicas.terminate': basetenSchemaEntry(
		'environments.replicas.terminate',
	),
	'environments.resumePromotion': basetenSchemaEntry(
		'environments.resumePromotion',
	),
	'environments.startups.getSummary': basetenSchemaEntry(
		'environments.startups.getSummary',
	),
	'environments.startups.list': basetenSchemaEntry(
		'environments.startups.list',
	),
	'environments.update': basetenSchemaEntry('environments.update'),
	'explore.listModelMetadata': basetenSchemaEntry('explore.listModelMetadata'),
	'gateway.endpoints.create': basetenSchemaEntry('gateway.endpoints.create'),
	'gateway.endpoints.delete': basetenSchemaEntry('gateway.endpoints.delete'),
	'gateway.endpoints.get': basetenSchemaEntry('gateway.endpoints.get'),
	'gateway.endpoints.list': basetenSchemaEntry('gateway.endpoints.list'),
	'gateway.endpoints.update': basetenSchemaEntry('gateway.endpoints.update'),
	'gateway.events.list': basetenSchemaEntry('gateway.events.list'),
	'gateway.groups.apiKeys.create': basetenSchemaEntry(
		'gateway.groups.apiKeys.create',
	),
	'gateway.groups.apiKeys.get': basetenSchemaEntry(
		'gateway.groups.apiKeys.get',
	),
	'gateway.groups.apiKeys.list': basetenSchemaEntry(
		'gateway.groups.apiKeys.list',
	),
	'gateway.groups.apiKeys.register': basetenSchemaEntry(
		'gateway.groups.apiKeys.register',
	),
	'gateway.groups.create': basetenSchemaEntry('gateway.groups.create'),
	'gateway.groups.get': basetenSchemaEntry('gateway.groups.get'),
	'gateway.groups.list': basetenSchemaEntry('gateway.groups.list'),
	'gateway.groups.update': basetenSchemaEntry('gateway.groups.update'),
	'grid.connections.create': basetenSchemaEntry('grid.connections.create'),
	'grid.connections.delete': basetenSchemaEntry('grid.connections.delete'),
	'grid.connections.get': basetenSchemaEntry('grid.connections.get'),
	'grid.connections.list': basetenSchemaEntry('grid.connections.list'),
	'grid.connections.update': basetenSchemaEntry('grid.connections.update'),
	'grid.createToken': basetenSchemaEntry('grid.createToken'),
	'grid.machineUsers.apiKeys.create': basetenSchemaEntry(
		'grid.machineUsers.apiKeys.create',
	),
	'grid.machineUsers.apiKeys.list': basetenSchemaEntry(
		'grid.machineUsers.apiKeys.list',
	),
	'grid.machineUsers.apiKeys.revoke': basetenSchemaEntry(
		'grid.machineUsers.apiKeys.revoke',
	),
	'grid.machineUsers.create': basetenSchemaEntry('grid.machineUsers.create'),
	'grid.machineUsers.delete': basetenSchemaEntry('grid.machineUsers.delete'),
	'grid.machineUsers.get': basetenSchemaEntry('grid.machineUsers.get'),
	'grid.machineUsers.list': basetenSchemaEntry('grid.machineUsers.list'),
	'grid.machineUsers.update': basetenSchemaEntry('grid.machineUsers.update'),
	'grid.routeClassifiers.get': basetenSchemaEntry('grid.routeClassifiers.get'),
	'grid.routeClassifiers.list': basetenSchemaEntry(
		'grid.routeClassifiers.list',
	),
	'grid.routes.create': basetenSchemaEntry('grid.routes.create'),
	'grid.routes.delete': basetenSchemaEntry('grid.routes.delete'),
	'grid.routes.get': basetenSchemaEntry('grid.routes.get'),
	'grid.routes.getUsage': basetenSchemaEntry('grid.routes.getUsage'),
	'grid.routes.list': basetenSchemaEntry('grid.routes.list'),
	'grid.routes.update': basetenSchemaEntry('grid.routes.update'),
	'grid.teamSettings.get': basetenSchemaEntry('grid.teamSettings.get'),
	'grid.teamSettings.update': basetenSchemaEntry('grid.teamSettings.update'),
	'grid.teamSettings.users.get': basetenSchemaEntry(
		'grid.teamSettings.users.get',
	),
	'grid.teamSettings.users.list': basetenSchemaEntry(
		'grid.teamSettings.users.list',
	),
	'grid.teamSettings.users.update': basetenSchemaEntry(
		'grid.teamSettings.users.update',
	),
	'inference.chatCompletions': basetenSchemaEntry('inference.chatCompletions'),
	'inference.messages': basetenSchemaEntry('inference.messages'),
	'inference.responses': basetenSchemaEntry('inference.responses'),
	'instanceTypes.list': basetenSchemaEntry('instanceTypes.list'),
	'instanceTypes.listPrices': basetenSchemaEntry('instanceTypes.listPrices'),
	'libraryListings.create': basetenSchemaEntry('libraryListings.create'),
	'libraryListings.delete': basetenSchemaEntry('libraryListings.delete'),
	'libraryListings.get': basetenSchemaEntry('libraryListings.get'),
	'libraryListings.list': basetenSchemaEntry('libraryListings.list'),
	'libraryListings.update': basetenSchemaEntry('libraryListings.update'),
	'libraryListings.versions.create': basetenSchemaEntry(
		'libraryListings.versions.create',
	),
	'libraryListings.versions.delete': basetenSchemaEntry(
		'libraryListings.versions.delete',
	),
	'libraryListings.versions.get': basetenSchemaEntry(
		'libraryListings.versions.get',
	),
	'libraryListings.versions.list': basetenSchemaEntry(
		'libraryListings.versions.list',
	),
	'libraryListings.versions.update': basetenSchemaEntry(
		'libraryListings.versions.update',
	),
	'llmModels.create': basetenSchemaEntry('llmModels.create'),
	'llmModels.createDeployment': basetenSchemaEntry(
		'llmModels.createDeployment',
	),
	'loops.checkpoints.delete': basetenSchemaEntry('loops.checkpoints.delete'),
	'loops.checkpoints.deploy': basetenSchemaEntry('loops.checkpoints.deploy'),
	'loops.checkpoints.getFiles': basetenSchemaEntry(
		'loops.checkpoints.getFiles',
	),
	'loops.checkpoints.getSource': basetenSchemaEntry(
		'loops.checkpoints.getSource',
	),
	'loops.checkpoints.list': basetenSchemaEntry('loops.checkpoints.list'),
	'loops.checkpoints.setTtl': basetenSchemaEntry('loops.checkpoints.setTtl'),
	'loops.checkpoints.validate': basetenSchemaEntry(
		'loops.checkpoints.validate',
	),
	'loops.deployments.deactivate': basetenSchemaEntry(
		'loops.deployments.deactivate',
	),
	'loops.deployments.get': basetenSchemaEntry('loops.deployments.get'),
	'loops.deployments.getDebugArchiveFiles': basetenSchemaEntry(
		'loops.deployments.getDebugArchiveFiles',
	),
	'loops.deployments.getLogs': basetenSchemaEntry('loops.deployments.getLogs'),
	'loops.deployments.getMetrics': basetenSchemaEntry(
		'loops.deployments.getMetrics',
	),
	'loops.deployments.list': basetenSchemaEntry('loops.deployments.list'),
	'loops.getCapabilities': basetenSchemaEntry('loops.getCapabilities'),
	'loops.runs.create': basetenSchemaEntry('loops.runs.create'),
	'loops.runs.deactivate': basetenSchemaEntry('loops.runs.deactivate'),
	'loops.runs.delete': basetenSchemaEntry('loops.runs.delete'),
	'loops.runs.get': basetenSchemaEntry('loops.runs.get'),
	'loops.runs.list': basetenSchemaEntry('loops.runs.list'),
	'loops.samplers.create': basetenSchemaEntry('loops.samplers.create'),
	'loops.samplers.deactivate': basetenSchemaEntry('loops.samplers.deactivate'),
	'loops.samplers.get': basetenSchemaEntry('loops.samplers.get'),
	'loops.samplers.list': basetenSchemaEntry('loops.samplers.list'),
	'loops.sessions.create': basetenSchemaEntry('loops.sessions.create'),
	'loops.sessions.get': basetenSchemaEntry('loops.sessions.get'),
	'loops.trainers.create': basetenSchemaEntry('loops.trainers.create'),
	'loops.userConfig.get': basetenSchemaEntry('loops.userConfig.get'),
	'loops.userConfig.update': basetenSchemaEntry('loops.userConfig.update'),
	'modelApis.get': basetenSchemaEntry('modelApis.get'),
	'modelApis.getMetrics': basetenSchemaEntry('modelApis.getMetrics'),
	'modelApis.getUsage': basetenSchemaEntry('modelApis.getUsage'),
	'modelApis.list': basetenSchemaEntry('modelApis.list'),
	'models.create': basetenSchemaEntry('models.create'),
	'models.delete': basetenSchemaEntry('models.delete'),
	'models.get': basetenSchemaEntry('models.get'),
	'models.getAuditLogs': basetenSchemaEntry('models.getAuditLogs'),
	'models.list': basetenSchemaEntry('models.list'),
	'models.prepareUpload': basetenSchemaEntry('models.prepareUpload'),
	'models.update': basetenSchemaEntry('models.update'),
	'organization.get': basetenSchemaEntry('organization.get'),
	'organization.update': basetenSchemaEntry('organization.update'),
	'regions.list': basetenSchemaEntry('regions.list'),
	'sandboxes.create': basetenSchemaEntry('sandboxes.create'),
	'sandboxes.createAccessToken': basetenSchemaEntry(
		'sandboxes.createAccessToken',
	),
	'sandboxes.delete': basetenSchemaEntry('sandboxes.delete'),
	'sandboxes.get': basetenSchemaEntry('sandboxes.get'),
	'sandboxes.getConfiguration': basetenSchemaEntry(
		'sandboxes.getConfiguration',
	),
	'sandboxes.getLogs': basetenSchemaEntry('sandboxes.getLogs'),
	'sandboxes.getMetrics': basetenSchemaEntry('sandboxes.getMetrics'),
	'sandboxes.images.cleanup': basetenSchemaEntry('sandboxes.images.cleanup'),
	'sandboxes.images.delete': basetenSchemaEntry('sandboxes.images.delete'),
	'sandboxes.images.get': basetenSchemaEntry('sandboxes.images.get'),
	'sandboxes.images.getBuildLogs': basetenSchemaEntry(
		'sandboxes.images.getBuildLogs',
	),
	'sandboxes.images.list': basetenSchemaEntry('sandboxes.images.list'),
	'sandboxes.images.listLibrary': basetenSchemaEntry(
		'sandboxes.images.listLibrary',
	),
	'sandboxes.images.push': basetenSchemaEntry('sandboxes.images.push'),
	'sandboxes.images.tags.delete': basetenSchemaEntry(
		'sandboxes.images.tags.delete',
	),
	'sandboxes.images.tags.list': basetenSchemaEntry(
		'sandboxes.images.tags.list',
	),
	'sandboxes.list': basetenSchemaEntry('sandboxes.list'),
	'sandboxes.previews.create': basetenSchemaEntry('sandboxes.previews.create'),
	'sandboxes.previews.delete': basetenSchemaEntry('sandboxes.previews.delete'),
	'sandboxes.previews.get': basetenSchemaEntry('sandboxes.previews.get'),
	'sandboxes.previews.list': basetenSchemaEntry('sandboxes.previews.list'),
	'sandboxes.previews.tokens.create': basetenSchemaEntry(
		'sandboxes.previews.tokens.create',
	),
	'sandboxes.previews.tokens.delete': basetenSchemaEntry(
		'sandboxes.previews.tokens.delete',
	),
	'sandboxes.previews.tokens.list': basetenSchemaEntry(
		'sandboxes.previews.tokens.list',
	),
	'sandboxes.previews.update': basetenSchemaEntry('sandboxes.previews.update'),
	'sandboxes.update': basetenSchemaEntry('sandboxes.update'),
	'sandboxes.volumes.create': basetenSchemaEntry('sandboxes.volumes.create'),
	'sandboxes.volumes.delete': basetenSchemaEntry('sandboxes.volumes.delete'),
	'sandboxes.volumes.get': basetenSchemaEntry('sandboxes.volumes.get'),
	'sandboxes.volumes.list': basetenSchemaEntry('sandboxes.volumes.list'),
	'sandboxes.volumes.update': basetenSchemaEntry('sandboxes.volumes.update'),
	'secrets.delete': basetenSchemaEntry('secrets.delete'),
	'secrets.list': basetenSchemaEntry('secrets.list'),
	'secrets.upsert': basetenSchemaEntry('secrets.upsert'),
	'serviceAccounts.create': basetenSchemaEntry('serviceAccounts.create'),
	'serviceAccounts.delete': basetenSchemaEntry('serviceAccounts.delete'),
	'serviceAccounts.get': basetenSchemaEntry('serviceAccounts.get'),
	'serviceAccounts.getAccess': basetenSchemaEntry('serviceAccounts.getAccess'),
	'serviceAccounts.list': basetenSchemaEntry('serviceAccounts.list'),
	'serviceAccounts.update': basetenSchemaEntry('serviceAccounts.update'),
	'teams.createApiKey': basetenSchemaEntry('teams.createApiKey'),
	'teams.environmentGroups.get': basetenSchemaEntry(
		'teams.environmentGroups.get',
	),
	'teams.environmentGroups.list': basetenSchemaEntry(
		'teams.environmentGroups.list',
	),
	'teams.environmentGroups.update': basetenSchemaEntry(
		'teams.environmentGroups.update',
	),
	'teams.get': basetenSchemaEntry('teams.get'),
	'teams.list': basetenSchemaEntry('teams.list'),
	'teams.llmModels.create': basetenSchemaEntry('teams.llmModels.create'),
	'teams.loops.runs.create': basetenSchemaEntry('teams.loops.runs.create'),
	'teams.loops.runs.list': basetenSchemaEntry('teams.loops.runs.list'),
	'teams.loops.samplers.create': basetenSchemaEntry(
		'teams.loops.samplers.create',
	),
	'teams.loops.samplers.list': basetenSchemaEntry('teams.loops.samplers.list'),
	'teams.loops.sessions.create': basetenSchemaEntry(
		'teams.loops.sessions.create',
	),
	'teams.loops.trainers.create': basetenSchemaEntry(
		'teams.loops.trainers.create',
	),
	'teams.models.create': basetenSchemaEntry('teams.models.create'),
	'teams.models.list': basetenSchemaEntry('teams.models.list'),
	'teams.regions.list': basetenSchemaEntry('teams.regions.list'),
	'teams.secrets.delete': basetenSchemaEntry('teams.secrets.delete'),
	'teams.secrets.list': basetenSchemaEntry('teams.secrets.list'),
	'teams.secrets.upsert': basetenSchemaEntry('teams.secrets.upsert'),
	'teams.trainingProjects.upsert': basetenSchemaEntry(
		'teams.trainingProjects.upsert',
	),
	'training.getCapacity': basetenSchemaEntry('training.getCapacity'),
	'training.jobs.create': basetenSchemaEntry('training.jobs.create'),
	'training.jobs.delete': basetenSchemaEntry('training.jobs.delete'),
	'training.jobs.get': basetenSchemaEntry('training.jobs.get'),
	'training.jobs.getAuthCodes': basetenSchemaEntry(
		'training.jobs.getAuthCodes',
	),
	'training.jobs.getCheckpointFiles': basetenSchemaEntry(
		'training.jobs.getCheckpointFiles',
	),
	'training.jobs.getDownloadUrls': basetenSchemaEntry(
		'training.jobs.getDownloadUrls',
	),
	'training.jobs.getLogs': basetenSchemaEntry('training.jobs.getLogs'),
	'training.jobs.getMetrics': basetenSchemaEntry('training.jobs.getMetrics'),
	'training.jobs.getQueueContext': basetenSchemaEntry(
		'training.jobs.getQueueContext',
	),
	'training.jobs.list': basetenSchemaEntry('training.jobs.list'),
	'training.jobs.listCheckpoints': basetenSchemaEntry(
		'training.jobs.listCheckpoints',
	),
	'training.jobs.recreate': basetenSchemaEntry('training.jobs.recreate'),
	'training.jobs.search': basetenSchemaEntry('training.jobs.search'),
	'training.jobs.setCheckpointTtl': basetenSchemaEntry(
		'training.jobs.setCheckpointTtl',
	),
	'training.jobs.signSshCertificate': basetenSchemaEntry(
		'training.jobs.signSshCertificate',
	),
	'training.jobs.stop': basetenSchemaEntry('training.jobs.stop'),
	'training.jobs.update': basetenSchemaEntry('training.jobs.update'),
	'training.jobs.updateInteractiveSession': basetenSchemaEntry(
		'training.jobs.updateInteractiveSession',
	),
	'training.projects.delete': basetenSchemaEntry('training.projects.delete'),
	'training.projects.get': basetenSchemaEntry('training.projects.get'),
	'training.projects.getCacheSummary': basetenSchemaEntry(
		'training.projects.getCacheSummary',
	),
	'training.projects.list': basetenSchemaEntry('training.projects.list'),
	'training.projects.upsert': basetenSchemaEntry('training.projects.upsert'),
	'training.setCapacity': basetenSchemaEntry('training.setCapacity'),
	'users.get': basetenSchemaEntry('users.get'),
	'users.getAccess': basetenSchemaEntry('users.getAccess'),
	'users.getMe': basetenSchemaEntry('users.getMe'),
	'users.getMyAccess': basetenSchemaEntry('users.getMyAccess'),
	'users.list': basetenSchemaEntry('users.list'),
	'volumes.createAccessToken': basetenSchemaEntry('volumes.createAccessToken'),
	'volumes.delete': basetenSchemaEntry('volumes.delete'),
	'volumes.get': basetenSchemaEntry('volumes.get'),
	'volumes.list': basetenSchemaEntry('volumes.list'),
	'volumes.listNamespaces': basetenSchemaEntry('volumes.listNamespaces'),
	'volumes.syncs.cancel': basetenSchemaEntry('volumes.syncs.cancel'),
	'volumes.syncs.get': basetenSchemaEntry('volumes.syncs.get'),
	'volumes.syncs.list': basetenSchemaEntry('volumes.syncs.list'),
	'volumes.syncs.start': basetenSchemaEntry('volumes.syncs.start'),
	'volumes.tags.delete': basetenSchemaEntry('volumes.tags.delete'),
	'volumes.tags.set': basetenSchemaEntry('volumes.tags.set'),
	'volumes.update': basetenSchemaEntry('volumes.update'),
	'volumes.versions.delete': basetenSchemaEntry('volumes.versions.delete'),
	'volumes.versions.get': basetenSchemaEntry('volumes.versions.get'),
	'volumes.versions.list': basetenSchemaEntry('volumes.versions.list'),
	'volumes.versions.restore': basetenSchemaEntry('volumes.versions.restore'),
} satisfies RequiredPluginEndpointSchemas<typeof basetenEndpointsNested>;

export const basetenEndpointMeta = {
	'access.assignments.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Assigns a role. Gives a user, service account, or directory group a role, for the organization or in a team. Needs access.member.write there, or access.group.write for a directory group. A service account's roles also need service_account.write where the account belongs.",
	},
	'access.assignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a role assignment. Needs access.member.delete where the role applies, or access.group.write for a directory group. A service account's roles also need service_account.write where the account belongs. Cannot be undone.",
	},
	'access.assignments.get': {
		riskLevel: 'read',
		description:
			'Gets a role assignment. Needs access.member.read where the role applies.',
	},
	'access.assignments.list': {
		riskLevel: 'read',
		description:
			"Lists role assignments. Needs access.member.read for the organization, or in the team you pass as team_id. Roles held through organization and team membership aren't listed.",
	},
	'access.check': {
		riskLevel: 'read',
		description:
			'Checks whether you hold permissions. Answers each check as fine-grained authorization decides it. Users and service accounts can call it, with the same access as GET /v1/users/me/access. Returns 503 while authorization is unavailable.',
	},
	'access.identityProviders.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds an identity provider. Adds a predefined or custom identity provider to the organization. For a predefined provider with a per-customer issuer, the issuer must match the provider's format. A custom provider needs a name and an issuer that no predefined provider uses.",
	},
	'access.identityProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an identity provider. Removes the identity provider from the organization. Returns 409 while a trust rule uses it. Only organization admins can call this endpoint. Cannot be undone.',
	},
	'access.identityProviders.get': {
		riskLevel: 'read',
		description:
			'Gets an identity provider. (GET /v1/access/identity_providers/{identity_provider_id})',
	},
	'access.identityProviders.list': {
		riskLevel: 'read',
		description:
			"Lists identity providers. Lists the organization's identity providers. Organization and team admins can list them.",
	},
	'access.identityProviders.listPredefined': {
		riskLevel: 'read',
		description:
			'Lists predefined identity providers. Lists the identity providers Baseten supports, with the issuer format for those where each account, tenant, or cluster has its own issuer.',
	},
	'access.identityProviders.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates an identity provider. Updates the fields you send. The provider and issuer can't change; a custom provider's jwks can, and new keys are read before they're saved. Only organization admins can call this endpoint.",
	},
	'access.identityProviders.verify': {
		riskLevel: 'read',
		description:
			"Checks an identity provider before adding it. Runs the checks that adding the identity provider runs, without adding it: the issuer's format, that the organization doesn't have it yet, and, for a provider with a per-customer issuer or a custom provider, that its signing keys can be read.",
	},
	'access.permissions.list': {
		riskLevel: 'read',
		description:
			'Lists permissions and their categories. Every caller gets the same permissions and categories; only available depends on your organization. Users and service accounts can call it, with the same access as GET /v1/users/me/access.',
	},
	'access.roles.create': {
		riskLevel: 'write',
		description:
			"Creates a custom role. Needs access.role.write for the organization, or in the role's team while your organization lets team admins manage roles. Unknown, reserved, or unavailable permissions return 400 with the reason in the error details.",
	},
	'access.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a custom role. Needs access.role.delete where the role applies; for a team's role, for the organization unless it lets team admins manage roles. While any assignment uses the role, it returns 409 with reason ROLE_IN_USE. Built-in roles return 400. Cannot be undone.",
	},
	'access.roles.get': {
		riskLevel: 'read',
		description:
			"Gets a role. Needs access.role.read, or access.role.write in the role's team. Pass team_id to get the role as that team's role list shows it: access.role.write in that team is then enough, and a role the list leaves out returns 404.",
	},
	'access.roles.list': {
		riskLevel: 'read',
		description:
			"Lists roles. Lists built-in roles and your organization's custom roles, sorted by name. Needs access.role.read, or access.role.write in the team you pass as team_id.",
	},
	'access.roles.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a custom role. Changes the fields you send. permissions and include_role_ids add to the role's lists, and the _to_delete fields remove from them. Needs access.role.write where the role applies; for a team's role, for the organization unless it lets team admins manage roles. Built-in roles return 400.",
	},
	'access.trustRules.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates a trust rule. Creates a rule that lets tokens from an identity provider act as a service account. Organization admins can create rules for any service account, team admins for their own team's. An organization API key manager key can't target organization accounts.",
	},
	'access.trustRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a trust rule. New exchanges through the rule fail at once; tokens already issued keep working until they expire. Cannot be undone.',
	},
	'access.trustRules.get': {
		riskLevel: 'read',
		description:
			'Gets a trust rule. (GET /v1/access/trust_rules/{trust_rule_id})',
	},
	'access.trustRules.list': {
		riskLevel: 'read',
		description:
			"Lists trust rules. Lists the trust rules you administer: every rule for an organization admin, and rules for your teams' service accounts for a team admin.",
	},
	'access.trustRules.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a trust rule. Updates the fields you send. Changes apply to new exchanges only. The identity provider can't change.",
	},
	'access.trustRules.verify': {
		riskLevel: 'read',
		description:
			"Checks a trust rule's condition and audience. Runs the checks that creating or updating a trust rule runs on its condition and audience, without saving anything: that the condition compiles and pins the claims the identity provider requires. A failed check returns 200 with valid false and the reason.",
	},
	'apiKeys.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates an API key. Creates an API key with the provided name and type. The API key is returned in the response. Returns the new key's secret once.",
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an API key by prefix. Deletes an API key by prefix and returns info about the API key. Cannot be undone.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			"Lists API keys (metadata only, no plain text keys). Returns metadata for your personal API keys and the workspace and team API keys you can manage. Organization admins also receive every member's personal API keys, each with an owner identifying the member it belongs to. Prefixes and metadata only: key secrets are never returned.",
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'Gets the audit log for the workspace. Returns audit-log entries across the workspace, newest first, covering models, chains, and workspace-level actions. Use the filters to narrow by event type, actor, resource, environment, source, or time window, and the cursor to page.',
	},
	'billing.getModelApiCosts': {
		riskLevel: 'read',
		description:
			'Gets daily Model APIs costs. Returns daily Model API costs in USD for the teams you can manage, with optional filtering and grouping by API key, user, model, service tier, and team.',
	},
	'billing.getToolCallUsage': {
		riskLevel: 'read',
		description:
			"Gets server-side tool call usage. Returns your organization's server-side tool call usage (web search and fetch tools Baseten executes on your behalf) as daily rows grouped by provider, charge unit (sku), and model. Defaults to teams you can manage; org admins include all organization history.",
	},
	'billing.getUsageSummary': {
		riskLevel: 'read',
		description:
			'Gets billing usage summary for a date range. Returns billing usage within [start_date, end_date): the start date is inclusive and the end date is exclusive. Both dates are normalized to midnight UTC. Includes dedicated model serving, training, and model APIs usage. For multi-team organizations, Model APIs usage is split by team.',
	},
	'blobs.getModelCredentials': {
		riskLevel: 'read',
		description:
			'Gets blob credentials for models. (GET /v1/blobs/credentials/model)',
	},
	'blobs.getTrainingCredentials': {
		riskLevel: 'read',
		description:
			'Gets blob credentials for training. (GET /v1/blobs/credentials/train)',
	},
	'chains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a chain by ID. Cannot be undone.',
	},
	'chains.deployments.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivates a chain deployment. Deactivates a chain deployment and returns the deactivation status.',
	},
	'chains.deployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a chain deployment by ID. Cannot be undone.',
	},
	'chains.deployments.get': {
		riskLevel: 'read',
		description:
			'Gets a chain deployment by ID. (GET /v1/chains/{chain_id}/deployments/{chain_deployment_id})',
	},
	'chains.deployments.getChainletLogs': {
		riskLevel: 'read',
		description:
			'Gets the logs for a chainlet within a chain deployment. Resolves the chainlet (by ID, scoped to the given chain deployment) to its underlying model deployment and returns its logs in the given time range.',
	},
	'chains.deployments.list': {
		riskLevel: 'read',
		description:
			'Gets all chain deployments. (GET /v1/chains/{chain_id}/deployments)',
	},
	'chains.environments.create': {
		riskLevel: 'write',
		description:
			'Creates a chain environment. Creates a chain environment. Returns the resulting environment.',
	},
	'chains.environments.get': {
		riskLevel: 'read',
		description:
			"Gets a chain environment's details. Gets a chain environment's details and returns the chain environment.",
	},
	'chains.environments.list': {
		riskLevel: 'read',
		description:
			'Gets all chain environments. Gets all chain environments for a given chain.',
	},
	'chains.environments.promote': {
		riskLevel: 'destructive',
		description:
			'Promotes a chain deployment to an environment. Promotes an existing chain deployment to an environment and returns the promoted chain deployment.',
	},
	'chains.environments.update': {
		riskLevel: 'write',
		description:
			"Updates a chain environment's settings. Updates a chain environment's settings and returns the chain environment.",
	},
	'chains.environments.updateChainletAutoscaling': {
		riskLevel: 'write',
		description:
			"Updates a chainlet environment's autoscaling settings. Updates a chainlet environment's autoscaling settings and returns the updated chainlet environment settings.",
	},
	'chains.environments.updateChainletInstanceTypes': {
		riskLevel: 'write',
		description:
			"Updates a chainlet environment's instance type settings. Updates a chainlet environment's instance type settings. The chainlet environment setting must exist. When updated, a new chain deployment is created and deployed. It is promoted to the chain environment according to promotion settings on the environment.",
	},
	'chains.get': {
		riskLevel: 'read',
		description: 'Gets a chain by ID. (GET /v1/chains/{chain_id})',
	},
	'chains.getAuditLogs': {
		riskLevel: 'read',
		description:
			'Gets the audit log for a chain. Returns audit-log entries for a single chain, newest first. Use the filters to narrow by event type, actor, chain deployment, environment, source, or time window, and the cursor to page.',
	},
	'chains.list': {
		riskLevel: 'read',
		description: 'Gets all chains. (GET /v1/chains)',
	},
	'deployments.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a deployment. Activates a deployment if not already activated. Starts replicas, which bill while they run.',
	},
	'deployments.create': {
		riskLevel: 'destructive',
		description:
			'Adds a new deployment to a model. (POST /v1/models/{model_id}/deployments)',
	},
	'deployments.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivates a deployment. Deactivates a deployment if not already deactivated. Scales the deployment to zero: it stops serving until activated again.',
	},
	'deployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a model's deployment by ID. Deletes a model's deployment by ID and returns the tombstone of the deployment. Cannot be undone.",
	},
	'deployments.development.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a development deployment. Activates a development deployment if not already activated. Starts replicas, which bill while they run.',
	},
	'deployments.development.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivates a development deployment. Deactivates a development deployment if not already deactivated. Scales the development deployment to zero: it stops serving until activated again.',
	},
	'deployments.development.get': {
		riskLevel: 'read',
		description:
			"Gets a model's development deployment. Gets a model's development deployment and returns the deployment.",
	},
	'deployments.development.promote': {
		riskLevel: 'destructive',
		description:
			'Promotes a development deployment to production. Creates a new production deployment from the development deployment and returns the deployment that is building.',
	},
	'deployments.development.retry': {
		riskLevel: 'destructive',
		description:
			'Retries a failed development deployment. Retries a failed development deployment and returns the retry status and updated deployment.',
	},
	'deployments.development.updateAutoscaling': {
		riskLevel: 'write',
		description:
			"Updates a development deployment's autoscaling settings. Updates a development deployment's autoscaling settings and returns the update status.",
	},
	'deployments.get': {
		riskLevel: 'read',
		description:
			"Gets a model's deployment by ID. Gets a model's deployment by ID and returns the deployment.",
	},
	'deployments.getConfig': {
		riskLevel: 'read',
		description:
			"Gets a deployment's config. Returns the deployment's config. output_format query param picks the shape: 'raw' (config.yaml text), 'parsed' (dict with defaults), or 'both' (default).",
	},
	'deployments.getDownloadUrl': {
		riskLevel: 'read',
		description:
			"Gets a presigned download URL for a deployment's truss. Gets a presigned URL to download the truss tar file for a deployment.",
	},
	'deployments.getHotLoad': {
		riskLevel: 'read',
		description:
			"Gets a deployment's RL weight-sync status. Lists each replica's lifecycle status and RL weight-sync state, with the revision of the deployment's newest target. A replica is done with a target when its hotload_stage is done and its revision equals the deployment's revision. loading_state is null for a replica that has not reported a state.",
	},
	'deployments.getLogs': {
		riskLevel: 'read',
		description:
			'Gets the logs for a model deployment. Gets all the logs for a model deployment in the given time range, which defaults to the last 30 minutes. A failed or older deployment may only have logs from before that window; pass start_epoch_millis to widen it back to the build/deploy time.',
	},
	'deployments.getMetrics': {
		riskLevel: 'read',
		description:
			'Gets the metrics for a model deployment. Gets the metrics for a model deployment in the given time range.',
	},
	'deployments.getPatchState': {
		riskLevel: 'read',
		description:
			"Gets a development deployment's patch state. Returns the patch point the deployment is recorded as running and the latest staged-but-unsynced point, if any. The watch client computes its next patch off the pending point when present, else the running point.",
	},
	'deployments.list': {
		riskLevel: 'read',
		description:
			'Gets all deployments of a model. (GET /v1/models/{model_id}/deployments)',
	},
	'deployments.production.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a production deployment. Activates a production deployment if not already activated. Starts replicas, which bill while they run.',
	},
	'deployments.production.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivates a production deployment. Deactivates a production deployment if not already deactivated. Scales the production deployment to zero: it stops serving until activated again.',
	},
	'deployments.production.get': {
		riskLevel: 'read',
		description:
			"Gets a model's production deployment. Gets a model's production deployment and returns the deployment.",
	},
	'deployments.production.retry': {
		riskLevel: 'destructive',
		description:
			'Retries a failed production deployment. Retries a failed production deployment and returns the retry status and updated deployment.',
	},
	'deployments.production.updateAutoscaling': {
		riskLevel: 'write',
		description:
			"Updates a production deployment's autoscaling settings. Updates a production deployment's autoscaling settings and returns the update status.",
	},
	'deployments.promote': {
		riskLevel: 'destructive',
		description:
			'Promotes a deployment to production. Promotes an existing deployment to production and returns the same deployment.',
	},
	'deployments.replicas.get': {
		riskLevel: 'read',
		description:
			'Gets a replica in a deployment. Returns lifecycle information without metrics, including for terminated replicas. Returns 404 if the replica does not exist in the specified deployment. Returns 400 if multiple replicas match the replica ID.',
	},
	'deployments.replicas.list': {
		riskLevel: 'read',
		description:
			'Lists replicas for a deployment. Includes terminated replicas and lifecycle information without metrics. Replicas are ordered by creation time, oldest first, with replica ID as a tie-breaker. For subsequent pages, pass pagination.cursor as cursor with unchanged filters. Cursors expire after one hour.',
	},
	'deployments.replicas.terminate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Terminates a replica in a deployment. Terminates a deployment replica and returns the termination status. Returns 404 if no replica matches the replica ID. Returns 400 without requesting termination if multiple replicas match the replica ID. Cannot be undone.',
	},
	'deployments.retry': {
		riskLevel: 'destructive',
		description:
			'Retries a failed deployment. Retries a failed deployment and returns the retry status and updated deployment.',
	},
	'deployments.setHotLoad': {
		riskLevel: 'write',
		description:
			"Sets the snapshot a deployment's replicas hot-load. Stores the request as the deployment's RL weight-sync target; every replica loads it, and the newest request wins. Returns 400 if the body is not a JSON object of at most 16384 bytes as compact JSON, or has an invalid identity or incremental_snapshot_metadata.",
	},
	'deployments.signSshCertificate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Signs an SSH certificate for an inference model. Signs a short-lived SSH certificate granting access to a running inference model pod. Returns the signed SSH certificate, a JWT token for SSH proxy authentication, the proxy address to connect through, and the certificate expiry time.',
	},
	'deployments.stagePatch': {
		riskLevel: 'write',
		description:
			'Stages a patch against a development deployment. Persists a patch durably without applying it; call the sync endpoint to apply staged patches to the running deployment. The target must be a development deployment (its archive created with is_development set to true); patching any other deployment is rejected.',
	},
	'deployments.startups.getSummary': {
		riskLevel: 'read',
		description:
			'Gets the startup summary for a model deployment. Gets the distribution of replica startup durations, in total and per phase, in the given time range.',
	},
	'deployments.startups.list': {
		riskLevel: 'read',
		description:
			'Lists the startups of a model deployment. Lists replica startups in the given time range, newest first by default. Pass the cursor from a response to fetch the next page.',
	},
	'deployments.syncPatches': {
		riskLevel: 'destructive',
		description:
			'Syncs staged patches to a development deployment. Applies any staged patches to the running deployment. A 2xx response means the sync reached a verdict: in sync, or a full push is required (needs_full_deploy_reason). A 503 means the sync was not attempted or failed recoverably and should be retried; any other error is terminal.',
	},
	'deployments.update': {
		riskLevel: 'write',
		description:
			"Updates a model's deployment by ID. Updates the mutable fields of a deployment and returns the updated deployment.",
	},
	'deployments.updateAutoscaling': {
		riskLevel: 'write',
		description:
			"Updates a deployment's autoscaling settings. Updates a deployment's autoscaling settings and returns the update status.",
	},
	'deployments.updateBackpressure': {
		riskLevel: 'write',
		description: "Updates a deployment's request backpressure settings.",
	},
	'environmentGroups.get': {
		riskLevel: 'read',
		description:
			"Gets an environment group by name. Gets a single environment group by name. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'environmentGroups.list': {
		riskLevel: 'read',
		description:
			"Lists environment groups. Lists environment groups. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'environmentGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates an environment group's restriction settings. Sets whether the environment is restricted and replaces the list of users granted manage access. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'environments.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a deployment associated with an environment. Activates a deployment associated with an environment if not already activated. Starts replicas, which bill while they run.',
	},
	'environments.cancelPromotion': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a promotion to an environment. Cancels an ongoing promotion to an environment and returns the cancellation status.',
	},
	'environments.create': {
		riskLevel: 'write',
		description:
			'Creates an environment. Creates an environment for the specified model and returns the environment.',
	},
	'environments.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deactivates a deployment associated with an environment. Deactivates a deployment associated with an environment if not already deactivated. Scales the environment's deployment to zero: it stops serving until activated again.",
	},
	'environments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an environment. Deletes an environment and returns its tombstone. Any in-progress promotion to the environment is canceled, and the deployment currently serving the environment is scaled down to zero replicas rather than deleted. The production environment cannot be deleted. Cannot be undone.',
	},
	'environments.forceCancelPromotion': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Force cancels a rolling promotion. Immediately cancels an in-progress rolling promotion and triggers rollback to the previous version.',
	},
	'environments.forceRollForwardPromotion': {
		riskLevel: 'destructive',
		description:
			'Force rolls forward a rolling promotion. Immediately completes the rolling promotion, shifting all traffic to the new version. This works even if the promotion is in the process of rolling back.',
	},
	'environments.get': {
		riskLevel: 'read',
		description:
			"Gets an environment's details. Gets an environment's details and returns the environment.",
	},
	'environments.getLogs': {
		riskLevel: 'read',
		description:
			"Gets the logs for a model environment. Gets logs across all deployments that were active on the environment in the given time range, which defaults to the last 30 minutes. Pass start_epoch_millis to widen the window back to an earlier deployment's build/deploy time.",
	},
	'environments.getMetrics': {
		riskLevel: 'read',
		description:
			'Gets the metrics for a model environment. Gets metrics aggregated across every deployment that was active on the environment in the given time range. In series mode the window is split at each promotion so that every point reflects the deployment(s) serving the environment at that time.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'Gets all environments. Gets all environments for a given model.',
	},
	'environments.pausePromotion': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Pauses a rolling promotion. Pauses an in-progress rolling promotion after the current step completes. No further scaling changes are made until resumed.',
	},
	'environments.promote': {
		riskLevel: 'destructive',
		description:
			'Promotes a deployment to an environment. Promotes an existing deployment to an environment and returns the promoted deployment.',
	},
	'environments.replicas.get': {
		riskLevel: 'read',
		description:
			'Gets a replica in an environment. Searches deployments active in the environment during the preceding hour. Includes retained terminated replicas. Returns 404 if the replica is outside this scope. Returns 400 if multiple replicas match the replica ID.',
	},
	'environments.replicas.list': {
		riskLevel: 'read',
		description:
			'Lists replicas for an environment. Includes retained terminated replicas from deployments active in the preceding hour. Orders replicas oldest first, with replica ID breaking ties. Pass pagination.cursor with unchanged filters for subsequent pages. Cursors pin deployment membership and expire after one hour.',
	},
	'environments.replicas.terminate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Terminates a replica in an environment. Requests replica termination in the environment's current deployment. Returns 404 if the environment has no current deployment or no replica matches the replica ID. Returns 400 without requesting termination if multiple replicas in the current deployment match the replica ID. Cannot be undone.",
	},
	'environments.resumePromotion': {
		riskLevel: 'destructive',
		description:
			'Resumes a paused rolling promotion. Resumes a paused rolling promotion, continuing from where it was paused.',
	},
	'environments.startups.getSummary': {
		riskLevel: 'read',
		description:
			'Gets the startup summary for a model environment. Gets the distribution of replica startup durations, in total and per phase, across every deployment that was active on the environment in the given time range.',
	},
	'environments.startups.list': {
		riskLevel: 'read',
		description:
			'Lists the startups of a model environment. Lists replica startups of every deployment that was active on the environment in the given time range, newest first by default. Pass the cursor from a response to fetch the next page.',
	},
	'environments.update': {
		riskLevel: 'write',
		description:
			"Updates an environment's settings. Asynchronously updates an environment's settings. Poll the GET endpoint for the applied state.",
	},
	'explore.listModelMetadata': {
		riskLevel: 'read',
		description:
			'Lists model metadata. Lists all live model metadata rows, e.g. for model pickers.',
	},
	'gateway.endpoints.create': {
		riskLevel: 'write',
		description:
			"Creates a Gateway endpoint. Provisions an endpoint for the given slug and its upstream target. Exactly one target is supported at this time. The slug's prefix must be one your organization owns.",
	},
	'gateway.endpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Gateway endpoint. Cannot be undone.',
	},
	'gateway.endpoints.get': {
		riskLevel: 'read',
		description:
			'Gets a Gateway endpoint. (GET /v1/gateway/endpoints/{endpoint_id})',
	},
	'gateway.endpoints.list': {
		riskLevel: 'read',
		description: 'Lists Gateway endpoints. (GET /v1/gateway/endpoints)',
	},
	'gateway.endpoints.update': {
		riskLevel: 'write',
		description:
			"Updates a Gateway endpoint. Updates the endpoint's provided mutable fields. If targets are provided, the full target list is replaced. Exactly one target is supported at this time.",
	},
	'gateway.events.list': {
		riskLevel: 'read',
		description: 'Lists gateway events. (GET /v1/gateway/events)',
	},
	'gateway.groups.apiKeys.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates an API key for a group. Creates a new API key for the given group.',
	},
	'gateway.groups.apiKeys.get': {
		riskLevel: 'read',
		description:
			'Gets an API key for a group. (GET /v1/gateway/groups/{group_id}/api_keys/{api_key_prefix})',
	},
	'gateway.groups.apiKeys.list': {
		riskLevel: 'read',
		description:
			'Lists API keys for a group. (GET /v1/gateway/groups/{group_id}/api_keys)',
	},
	'gateway.groups.apiKeys.register': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Registers an API key for a group. Registers a Gateway API key with the provided value and name.',
	},
	'gateway.groups.create': {
		riskLevel: 'write',
		description:
			'Creates a group. Creates a group and its endpoint configuration.',
	},
	'gateway.groups.get': {
		riskLevel: 'read',
		description: 'Gets a group. (GET /v1/gateway/groups/{group_id})',
	},
	'gateway.groups.list': {
		riskLevel: 'read',
		description: 'Lists groups. (GET /v1/gateway/groups)',
	},
	'gateway.groups.update': {
		riskLevel: 'write',
		description: "Updates a group. Updates the group's mutable fields.",
	},
	'grid.connections.create': {
		riskLevel: 'write',
		description:
			'Creates a connection. Creates a connection from the team to an upstream provider.',
	},
	'grid.connections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a connection. Deletes the connection. The team secret it points at is left in place. Cannot be undone.',
	},
	'grid.connections.get': {
		riskLevel: 'read',
		description:
			'Gets a connection. (GET /v1/grid/connections/{connection_id})',
	},
	'grid.connections.list': {
		riskLevel: 'read',
		description:
			"Lists connections. Lists connections, newest first: the team's with team_id, else those of every team where you can invoke routes.",
	},
	'grid.connections.update': {
		riskLevel: 'write',
		description:
			"Updates a connection. Updates the connection's fields. The provider and owning team are immutable; point the connection at a new team secret to change its API key, or rotate the key itself by updating the secret.",
	},
	'grid.createToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a Grid access token. Exchanges your Baseten credentials for a short-lived token that authenticates against the Grid gateway as you, in the given team. Tokens expire after four hours and cannot be renewed; request a new one when needed. Routes keys cannot create tokens.',
	},
	'grid.machineUsers.apiKeys.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates an API key for a machine user. The machine user's other API keys stay active. Requires team admin for the machine user's team.",
	},
	'grid.machineUsers.apiKeys.list': {
		riskLevel: 'read',
		description:
			"Lists a machine user's API keys. Lists the machine user's active API keys, newest first. Requires team admin for the machine user's team.",
	},
	'grid.machineUsers.apiKeys.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Revokes a machine user's API key. The machine user's other API keys stay active. Requires team admin for the machine user's team. Cannot be undone.",
	},
	'grid.machineUsers.create': {
		riskLevel: 'write',
		description:
			"Creates a machine user. Creates a team-owned identity for an application, with its own Grid budget. Set api_key to also create its first API key, which the response returns only once. Set the machine user's spend limit with the user settings endpoint, using its id as the user ID. Requires team admin.",
	},
	'grid.machineUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a machine user. Revokes the machine user's API keys and deletes it. Its usage history remains. Requires team admin for the machine user's team. Cannot be undone.",
	},
	'grid.machineUsers.get': {
		riskLevel: 'read',
		description:
			"Gets a machine user. Requires team admin for the machine user's team.",
	},
	'grid.machineUsers.list': {
		riskLevel: 'read',
		description:
			"Lists machine users. Lists machine users, newest first: the team's with team_id, which requires team admin for it, else those of every team you administer.",
	},
	'grid.machineUsers.update': {
		riskLevel: 'write',
		description:
			"Updates a machine user. Changes only the fields in the request. Requires team admin for the machine user's team.",
	},
	'grid.routeClassifiers.get': {
		riskLevel: 'read',
		description: 'Gets a route classifier available for intelligent routes.',
	},
	'grid.routeClassifiers.list': {
		riskLevel: 'read',
		description:
			'Lists route classifiers available for intelligent routes. Returns Baseten-managed route classifiers available to your organization, ordered by identifier. Route classifiers cannot be created or modified through this API.',
	},
	'grid.routes.create': {
		riskLevel: 'write',
		description:
			"Creates a route. Creates and derives a name for the provided route configuration. CONNECTION targets reference a connection owned by the route's team; create the connection first. INTELLIGENT targets reference a route classifier from GET /v1/grid/route_classifiers.",
	},
	'grid.routes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a route. Cannot be undone. (DELETE /v1/grid/routes/{route_id})',
	},
	'grid.routes.get': {
		riskLevel: 'read',
		description: 'Gets a route. (GET /v1/grid/routes/{route_id})',
	},
	'grid.routes.getUsage': {
		riskLevel: 'read',
		description:
			'Gets daily Grid usage and estimated costs. Buckets are UTC days, and days with no usage are included. Organization admins see all Grid usage in the organization. Team admins see usage in teams they manage.',
	},
	'grid.routes.list': {
		riskLevel: 'read',
		description:
			'Lists routes. Lists routes you can invoke, newest first, optionally filtered by exact name. Without team_id, routes from every team where you can invoke routes. With for_harnesses, exactly one team: team_id, else the team you belong to; when you belong to several and name none, the request fails with a 400.',
	},
	'grid.routes.update': {
		riskLevel: 'write',
		description:
			'Updates a route. The route name, target, and owning team are immutable.',
	},
	'grid.teamSettings.get': {
		riskLevel: 'read',
		description:
			"Gets a team's Grid settings by team ID or your only team. Returns the settings that apply to the team, including the default models for each coding harness and the team's spend limits. Any member who can invoke the team's routes can read them. The team comes from team_id instead of the path.",
	},
	'grid.teamSettings.update': {
		riskLevel: 'write',
		description:
			"Updates a team's Grid settings by team ID or your only team. Changes only the fields in the request, all or nothing. Requires team admin, and organization admin to change the team-wide spend limit. The team comes from team_id instead of the path. Omit it to use the team you belong to; when you belong to several, the request fails with a 400.",
	},
	'grid.teamSettings.users.get': {
		riskLevel: 'read',
		description:
			"Gets a user's Grid settings by team ID or your only team. Returns the user's spend limit for Baseten Grid in the team, their spend in the team this month, and whether that spend reached the limit. Members can read their own settings; team admins can read members' settings in teams they administer, and organization admins can read anyone's.",
	},
	'grid.teamSettings.users.list': {
		riskLevel: 'read',
		description:
			"Lists members' Grid settings. Returns each member's settings in each team, including organization admins and Grid service accounts, one row per team membership. With team_id, one team, which requires team admin for it or organization admin; without it, every team you administer, which is none for members.",
	},
	'grid.teamSettings.users.update': {
		riskLevel: 'write',
		description:
			"Updates a user's Grid settings by team ID or your only team. Changes only the fields in the request. Once the user's metered spend in the team in a month reaches the spend limit, requests with Routes keys they created in the team are rejected until the limit is raised or the next month starts.",
	},
	'inference.chatCompletions': {
		riskLevel: 'destructive',
		description:
			'Create a chat completion. Creates a chat completion for the provided conversation. This endpoint is fully compatible with the OpenAI Chat Completions API, allowing you to use standard OpenAI SDKs by changing only the base URL and API key. Runs a Model APIs model (OpenAI-compatible); billed per token. Returns one JSON reply (no streaming).',
	},
	'inference.messages': {
		riskLevel: 'destructive',
		description:
			'Create a message. Creates a response message for the provided conversation. Compatible with the Anthropic Messages API, so the Anthropic SDK works against this endpoint by changing base_url and overriding the default x-api-key header with Authorization. Runs a Model APIs model through the Anthropic-compatible Messages API; billed per token. Returns one JSON reply (no streaming).',
	},
	'inference.responses': {
		riskLevel: 'destructive',
		description:
			'Create a response. Creates a model response from an input string or a list of input items. Requests are stateless: Baseten stores no response, so send prior turns back as input rather than referring to an earlier response. Runs a Model APIs model through the Responses API; billed per token. Returns one JSON reply (no streaming).',
	},
	'instanceTypes.list': {
		riskLevel: 'read',
		description: 'Gets all available instance types. (GET /v1/instance_types)',
	},
	'instanceTypes.listPrices': {
		riskLevel: 'read',
		description: 'Gets prices for available instance types.',
	},
	'libraryListings.create': {
		riskLevel: 'write',
		description:
			"Creates a new library listing. Creates a new library listing for the authenticated user's organization.",
	},
	'libraryListings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a library listing. Deletes a library listing and all of its associated versions. Any versions that are currently live will also be removed. Cannot be undone.',
	},
	'libraryListings.get': {
		riskLevel: 'read',
		description:
			'Gets a library listing. Returns a specific library listing by its user-defined identifier.',
	},
	'libraryListings.list': {
		riskLevel: 'read',
		description:
			"Gets all library listings. Returns all library listings for the authenticated user's organization.",
	},
	'libraryListings.update': {
		riskLevel: 'write',
		description:
			'Updates a library listing. Updates a library listing. Supported fields are the display name, public visibility, listed status, trending status, and the model-level metadata. An unlisted listing is left out of catalogs but still deploys from its direct link. When metadata is provided, it replaces the stored metadata.',
	},
	'libraryListings.versions.create': {
		riskLevel: 'write',
		description:
			'Creates a new library listing version. Creates a new library listing version from an existing model version. The model version must be fully built (have an image_uri). If a listing with the given id already exists for the org, a new version is added. Otherwise, a new listing is created.',
	},
	'libraryListings.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a library listing version. Deletes a specific version of a library listing. Deleting a live version will fail with a 400 error; demote the version first by setting another version as live. Cannot be undone.',
	},
	'libraryListings.versions.get': {
		riskLevel: 'read',
		description:
			'Gets a library listing version. Returns a specific version of a library listing.',
	},
	'libraryListings.versions.list': {
		riskLevel: 'read',
		description:
			'Gets all versions for a library listing. Returns all versions for a specific library listing.',
	},
	'libraryListings.versions.update': {
		riskLevel: 'write',
		description:
			'Updates a library listing version. Updates a library listing version. Setting is_live to true will demote the current live version. When a benchmark is provided, it replaces the stored benchmark.',
	},
	'llmModels.create': {
		riskLevel: 'destructive',
		description: 'Creates a new BIS-LLM deployment. (POST /v1/llm_models)',
	},
	'llmModels.createDeployment': {
		riskLevel: 'destructive',
		description: 'Creates a new BIS-LLM deployment version.',
	},
	'loops.checkpoints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a Loops checkpoint. Deletes a Loops checkpoint by ID and returns its tombstone. The checkpoint disappears from listings and can't be loaded, sampled, or deployed. Deletion is permanent, and storage for some checkpoints is reclaimed later. Cannot be undone.",
	},
	'loops.checkpoints.deploy': {
		riskLevel: 'destructive',
		description:
			'Deploys Loops checkpoints. Creates an inference deployment from one or more Loops sampler checkpoints. Confirm the user intends to create billable resources before calling it. This operation is not idempotent; repeating the request can create another deployment.',
	},
	'loops.checkpoints.getFiles': {
		riskLevel: 'read',
		description:
			'Gets Loops checkpoint files. Gets presigned URLs for the files under a Loops checkpoint. Returns a paginated list.',
	},
	'loops.checkpoints.getSource': {
		riskLevel: 'read',
		description:
			"Gets where a Loops checkpoint's files come from. Reports how to fetch a checkpoint's files: s3 when the files endpoint serves presigned URLs for it, or volume with the ref to pull. Clients that download checkpoints should ask here first.",
	},
	'loops.checkpoints.list': {
		riskLevel: 'read',
		description:
			'Lists Loops checkpoints. Lists Loops checkpoints filtered by run id, base model, or bt:// URI. Provide exactly one filter.',
	},
	'loops.checkpoints.setTtl': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sets a Loops checkpoint's TTL. Sets when a Loops checkpoint expires, counted from now, or removes its TTL so it's kept until you delete it. An expired checkpoint is deleted within 24 hours. If it's in use when it expires, it's deleted within 24 hours after it stops being used.",
	},
	'loops.checkpoints.validate': {
		riskLevel: 'read',
		description:
			'Validates a Loops checkpoint bt:// URI. Returns whether the caller can manage and use this checkpoint.',
	},
	'loops.deployments.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deactivates a Loops deployment. Shuts down a Loops deployment by ID. Saved checkpoints remain accessible. Resolving the base model to a deployment ID is the caller's responsibility: list deployments and pick the active one.",
	},
	'loops.deployments.get': {
		riskLevel: 'read',
		description:
			'Gets a Loops deployment. Fetches a Loops deployment by ID, including its latest status.',
	},
	'loops.deployments.getDebugArchiveFiles': {
		riskLevel: 'read',
		description:
			"Gets Loops debug archive files. Gets presigned download URLs for a Loops deployment's debug archive.",
	},
	'loops.deployments.getLogs': {
		riskLevel: 'read',
		description:
			"Gets logs for a Loops trainer deployment. Fetches logs from the trainer pods of a Loops deployment. Visible to anyone with training access to the deployment's team.",
	},
	'loops.deployments.getMetrics': {
		riskLevel: 'read',
		description:
			'Gets metrics for a Loops trainer deployment. Returns per-node GPU/CPU/memory utilization and Knative queue-proxy request rate / concurrency / latency for the trainer pods. The sampler half of a Loops deployment is an OracleVersion and uses the existing model-metrics endpoint.',
	},
	'loops.deployments.list': {
		riskLevel: 'read',
		description:
			"Lists Loops deployments. Lists Loops deployments. Defaults to the caller's own; pass ?scope=org to list every deployment in the caller's organization. Returns every deployment regardless of status; clients filter terminal states.",
	},
	'loops.getCapabilities': {
		riskLevel: 'read',
		description:
			"Gets Loops server capabilities. Returns the list of models supported by the Loops server, including each model's maximum context length and whether it supports vision-language inputs. Each entry carries an 'enabled' flag saying whether this workspace can run it now, and 'enablement_details' explaining why when it cannot.",
	},
	'loops.runs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Loops run. Creates a Loops run with an associated sampler in the given session.',
	},
	'loops.runs.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivates a Loops run. Shuts down a Loops run by ID, tearing down both the run and its paired sampler. Succeeds if the run is already inactive. Saved checkpoints remain accessible.',
	},
	'loops.runs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Loops run. Deletes a Loops run by ID, deactivating it first if it is active, and deletes its checkpoints. Checkpoints still in use, such as deployed ones, are kept and listed in the response; they stay usable until that use stops. Deletion is permanent, and storage for some checkpoints is reclaimed later. Cannot be undone.',
	},
	'loops.runs.get': {
		riskLevel: 'read',
		description: 'Gets a Loops run. Fetches a Loops run by ID.',
	},
	'loops.runs.list': {
		riskLevel: 'read',
		description:
			"Lists Loops runs. Lists Loops runs visible to the requesting user, optionally filtered by run id, base model, and/or session. Defaults to the caller's own runs; pass ?scope=org to list every run in the caller's organization.",
	},
	'loops.samplers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Loops sampler. Creates a standalone Loops sampler not linked to a run.',
	},
	'loops.samplers.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deactivates a standalone Loops sampler. Shuts down a standalone Loops sampler by ID. Succeeds if it is already inactive. A sampler paired to a run always returns 409 with the run's ID, even if it is inactive.",
	},
	'loops.samplers.get': {
		riskLevel: 'read',
		description: 'Gets a Loops sampler. Fetches a Loops sampler by ID.',
	},
	'loops.samplers.list': {
		riskLevel: 'read',
		description:
			"Lists Loops samplers. Lists Loops samplers (paired and standalone), optionally filtered by session. Defaults to the caller's own; pass ?scope=org to list every sampler in the caller's organization.",
	},
	'loops.sessions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Loops session. Creates a Loops session scoped to the calling org.',
	},
	'loops.sessions.get': {
		riskLevel: 'read',
		description: 'Gets a Loops session. Fetches a Loops session by ID.',
	},
	'loops.trainers.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Loops trainer. Creates a trainer-only Loops run in the given session, without a sampler. To sample from it, create a sampler with POST /v1/loops/samplers and pass this run's ID as run_id to pair the two. List and read the trainer through the /v1/loops/runs endpoints.",
	},
	'loops.userConfig.get': {
		riskLevel: 'read',
		description:
			"Gets the caller's Loops user config. Returns the caller's Loops user config (per-user accelerator priorities). Null fields mean 'inherit the org-level allowlist'.",
	},
	'loops.userConfig.update': {
		riskLevel: 'write',
		description:
			"Patches the caller's Loops user config. Updates the caller's Loops user config using JSON Merge Patch (RFC 7396) semantics per field: omit a field to leave it unchanged, send null to clear (inherit the org-level allowlist), or send a list to set the allowlist. Empty lists are rejected.",
	},
	'modelApis.get': {
		riskLevel: 'read',
		description:
			'Gets a Model API. Returns model metadata with added-model details for teams where you can invoke Model APIs. Legacy Default Team fields remain deprecated but unchanged. Pass team_ids to narrow team details; unauthorized teams cause a 403.',
	},
	'modelApis.getMetrics': {
		riskLevel: 'read',
		description:
			'Gets the metrics for a Model API. Gets the metrics for a Model API in the given time range for the teams you can manage, with each series labeled by team_id. Organization admins receive organization-wide metrics by default.',
	},
	'modelApis.getUsage': {
		riskLevel: 'read',
		description:
			'Gets Model APIs token usage in time buckets. Returns Model APIs token usage for the teams you can manage as a series of contiguous time buckets, broken down by the dimensions you pass in group_by.',
	},
	'modelApis.list': {
		riskLevel: 'read',
		description:
			'Lists Model APIs. Lists model metadata with added-model details for teams where you can invoke Model APIs. Legacy Default Team fields remain deprecated but unchanged. Pass team_ids to narrow team details; unauthorized teams cause a 403. added_only=true returns models added by any team in scope.',
	},
	'models.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new model from a source. Creates a new model in the caller's organization. The source field selects how the model is constructed (currently library_listing, which forks an accessible listing from GET /v1/library_models). The deployment isn't instantly ready; poll the GET endpoint until status is ACTIVE.",
	},
	'models.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a model by ID. Cannot be undone.',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Gets a model by ID. (GET /v1/models/{model_id})',
	},
	'models.getAuditLogs': {
		riskLevel: 'read',
		description:
			'Gets the audit log for a model. Returns audit-log entries for a single model, newest first. Use the filters to narrow by event type, actor, deployment, environment, source, or time window, and the cursor to page.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Gets all models. (GET /v1/models)',
	},
	'models.prepareUpload': {
		riskLevel: 'read',
		description:
			'Validates a model push payload and issues upload credentials.',
	},
	'models.update': {
		riskLevel: 'write',
		description:
			'Updates a model by ID. Updates the mutable fields of a model and returns the updated model. Renaming does not change the model ID, endpoints, or deployments. Pushes that still use the old model_name create another model or target a model that now uses that name, so update config.yaml after renaming.',
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Gets the authenticated organization. Returns info about the organization of the user making the request.',
	},
	'organization.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the authenticated organization. Updates settings of the organization of the user making the request. Only organization admins can call it. Omitted fields are unchanged.',
	},
	'regions.list': {
		riskLevel: 'read',
		description:
			"Lists regions available to the organization. Lists the regions available for new deployments in the caller's organization. A workspace without region access answers 403 (live 12-01).",
	},
	'sandboxes.create': {
		riskLevel: 'destructive',
		description:
			'Create a sandbox. Create a sandbox with an optional client-provided name, generated by the server when omitted. The request waits briefly for deployment, then returns the created resource. Deployment may continue after the response; inspect status to determine readiness.',
	},
	'sandboxes.createAccessToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a sandbox access token. Exchanges your Baseten credentials for a short-lived token that authenticates against the sandbox API. The token carries every team you belong to. Tokens expire after two hours, or when the workload identity access token that requested them expires, whichever is sooner.',
	},
	'sandboxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a sandbox. Permanently delete the sandbox and its local data asynchronously. The returned resource has status DELETING. Cannot be undone.',
	},
	'sandboxes.get': {
		riskLevel: 'read',
		description: 'Get a sandbox. Return the sandbox configuration and status.',
	},
	'sandboxes.getConfiguration': {
		riskLevel: 'read',
		description:
			'Get sandbox configuration. Return available Carbon-compatible sandbox regions. Configuration is the same for every team, so no team is selected. Only enabled regions supporting Carbon are returned. This describes regional capability, not the runtime selected for a particular team or sandbox.',
	},
	'sandboxes.getLogs': {
		riskLevel: 'read',
		description:
			'Get sandbox logs. Returns sandbox runtime logs, newest first, within the half-open range [start_time, end_time). Ranges are limited to 7 days. Follow next_cursor until it is null to retrieve all pages, keeping the same range and limit. Logs before sandbox creation are excluded. Unavailable telemetry returns an error.',
	},
	'sandboxes.getMetrics': {
		riskLevel: 'read',
		description:
			'Get sandbox metrics. Returns every interval with labeled request counts, CPU cores, and RSS memory bytes. CURRENT returns one snapshot at now, with request counts over the preceding minute and latest gauges. SUMMARY returns one value set over the window.',
	},
	'sandboxes.images.cleanup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clean up unused images. Remove unused sandbox image versions. Versions referenced by active deployments are preserved. One call runs for a limited time; when has_more is true, only part of the unused versions were removed and the call should be repeated.',
	},
	'sandboxes.images.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a sandbox image. Delete the image repository and all its tags. Reject deletion if any version is referenced by an active deployment. Return the deleted image. Cannot be undone.',
	},
	'sandboxes.images.get': {
		riskLevel: 'read',
		description:
			'Get a sandbox image. Return the repository summary and processing status. Use the tag listing endpoint for image versions.',
	},
	'sandboxes.images.getBuildLogs': {
		riskLevel: 'read',
		description:
			'Get image build logs. Return one page of logs from the latest recorded build of this image, including failed builds, newest first. Logs may take a short time to appear. Defaults to the last 24 hours; the requested time range must not exceed 7 days. Keep start_time and end_time fixed when paging with offset.',
	},
	'sandboxes.images.list': {
		riskLevel: 'read',
		description:
			'List sandbox images. Return one cursor-paginated page of image repository summaries. Tags are listed separately. Pages can be empty when non-sandbox repositories are excluded; follow pagination.cursor while pagination.has_more is true. Prefix search forces ascending name order.',
	},
	'sandboxes.images.listLibrary': {
		riskLevel: 'read',
		description:
			'List built-in sandbox images. Return the built-in sandbox images, the same for every team, so no team is selected. Use the image field directly as the image of a sandbox, without building or pushing it. Hidden and upcoming images are excluded.',
	},
	'sandboxes.images.push': {
		riskLevel: 'destructive',
		description:
			'Push a sandbox image. With image supplied, import the registry image asynchronously. Otherwise return an upload URL for a ZIP source archive containing its Dockerfile and build context. The uploaded ZIP archive must not exceed 5 GB. Processing starts after upload. No sandbox is created.',
	},
	'sandboxes.images.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an image tag. Delete a specific image version. Reject deletion if the version is referenced by an active deployment. Return the updated repository summary. Use the tag listing endpoint for remaining image versions. Cannot be undone.',
	},
	'sandboxes.images.tags.list': {
		riskLevel: 'read',
		description:
			'List image tags. Return one cursor-paginated page of image versions.',
	},
	'sandboxes.list': {
		riskLevel: 'read',
		description:
			'List sandboxes. Return a cursor-paginated page of sandboxes. Terminated sandboxes are hidden by default.',
	},
	'sandboxes.previews.create': {
		riskLevel: 'write',
		description:
			'Create a sandbox preview. Expose a port of the sandbox on an HTTPS URL. A public preview is reachable by anyone with the URL.',
	},
	'sandboxes.previews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a sandbox preview. Delete the preview and revoke its tokens. The URL stops serving immediately. Return the deleted preview, with status TERMINATED, or DELETING while a preview with many tokens finishes in the background. Cannot be undone.',
	},
	'sandboxes.previews.get': {
		riskLevel: 'read',
		description:
			'Get a sandbox preview. Return the preview configuration, URL and status.',
	},
	'sandboxes.previews.list': {
		riskLevel: 'read',
		description:
			'List sandbox previews. Return the previews of the sandbox in the paginated list format. cursor and limit are accepted but not applied yet; all previews fit on one page, so has_more is false. Follow pagination.cursor while has_more is true to stay compatible when they are applied.',
	},
	'sandboxes.previews.tokens.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a preview token. Create a token granting access to a private preview until expires_at. Append it to the preview URL as ?preview_token=<token>.',
	},
	'sandboxes.previews.tokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a preview token. Revoke the token. Requests using it are rejected immediately. Cannot be undone.',
	},
	'sandboxes.previews.tokens.list': {
		riskLevel: 'read',
		description:
			'List preview tokens. Return the tokens of a private preview in the paginated list format, including expired tokens until they are removed. cursor and limit are accepted but not applied yet; all tokens fit on one page, so has_more is false.',
	},
	'sandboxes.previews.update': {
		riskLevel: 'write',
		description:
			'Update a sandbox preview. Partially update the preview. Omitted fields remain unchanged; supplied header maps replace their previous values. The URL does not change. Setting ttl or expires_at replaces any previous expiration and restarts it from now. The name and port are immutable; supplying either returns 400.',
	},
	'sandboxes.update': {
		riskLevel: 'write',
		description:
			'Update a sandbox. Partially update configuration. Omitted fields remain unchanged; supplied arrays and maps replace their previous values. Structured objects update only supplied fields. The name, memory, region, image, ports, filesystem, and volumes are immutable after creation.',
	},
	'sandboxes.volumes.create': {
		riskLevel: 'write',
		description:
			"Create a volume. Create a persistent volume that outlives the sandboxes it is mounted in. Mount it at sandbox creation with the volumes field; a volume is mounted in at most one sandbox at a time and must be in the same region. The name is generated when omitted. Volume size and count are limited by the team's plan.",
	},
	'sandboxes.volumes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a volume. Permanently delete the volume and its data asynchronously. The returned resource has status DELETING. A volume mounted in a sandbox cannot be deleted (409); delete the sandbox first. Repeating the call while it is deleting returns the same resource. Cannot be undone.',
	},
	'sandboxes.volumes.get': {
		riskLevel: 'read',
		description:
			'Get a volume. Return the volume, its status and the sandbox it is mounted in, if any.',
	},
	'sandboxes.volumes.list': {
		riskLevel: 'read',
		description:
			'List volumes. Return a cursor-paginated page of persistent volumes, newest first. Keep q and status unchanged when following a cursor.',
	},
	'sandboxes.volumes.update': {
		riskLevel: 'write',
		description:
			'Update a volume. Grow the volume or replace its labels. size can only increase. The name and region are immutable; supplying either returns 400.',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a secret by name. Deletes a secret by name in the specified team, or in the caller's organization default team when no team is specified. Cannot be undone.",
	},
	'secrets.list': {
		riskLevel: 'read',
		description:
			'Gets all secrets (metadata only, no plain text keys). Names and dates only: secret values are never returned.',
	},
	'secrets.upsert': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Upserts a secret. Creates or updates a secret by name. Scoped to the caller's primary team; use the team-scoped variant to target a specific team. Replaces the value of an existing secret with the same name: try it with a new name or on a test team.",
	},
	'serviceAccounts.create': {
		riskLevel: 'write',
		description:
			"Creates a service account. Creates a service account that workload identity federation tokens act as. It's enabled at once. Omit team_id for an organization account, which only an organization admin can create. A team admin can create accounts for their own team.",
	},
	'serviceAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a service account. Deletes a disabled service account that no trust rule uses. Disable the account and delete its trust rules first. Cannot be undone.',
	},
	'serviceAccounts.get': {
		riskLevel: 'read',
		description:
			'Gets a service account. (GET /v1/service_accounts/{service_account_id})',
	},
	'serviceAccounts.getAccess': {
		riskLevel: 'read',
		description:
			"Gets a service account's roles and the permissions they grant. Needs service_account.read where the account belongs.",
	},
	'serviceAccounts.list': {
		riskLevel: 'read',
		description:
			"Lists service accounts. Lists the service accounts you administer: every account for an organization admin, and your teams' accounts for a team admin. Workload identity federation tokens act as service accounts.",
	},
	'serviceAccounts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a service account. Updates the fields you send. Set disabled to true to stop the account being used, and back to false to restore it. preset_permissions replaces the account's access as a whole. The owning team can't change.",
	},
	'teams.createApiKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates a team API key. Creates a team API key with the provided name and type. The API key is returned in the response. Returns the new key's secret once.",
	},
	'teams.environmentGroups.get': {
		riskLevel: 'read',
		description:
			"Gets an environment group by name. Gets a single environment group by name. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'teams.environmentGroups.list': {
		riskLevel: 'read',
		description:
			"Lists environment groups. Lists environment groups. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'teams.environmentGroups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates an environment group's restriction settings. Sets whether the environment is restricted and replaces the list of users granted manage access. The team-scoped path targets the team in the path; the top-level path targets the caller's organization default team.",
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Gets a team by ID. Returns a team the authenticated user has access to.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Lists all teams. Returns a list of all teams the authenticated user has access to.',
	},
	'teams.llmModels.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new BIS-LLM deployment. (POST /v1/teams/{team_id}/llm_models)',
	},
	'teams.loops.runs.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Loops run in a team. Creates a Loops run with an associated sampler in the given session; the run's infrastructure belongs to the given team.",
	},
	'teams.loops.runs.list': {
		riskLevel: 'read',
		description:
			"Lists a team's Loops runs. Lists Loops runs in the given team, visible to the requesting user, optionally filtered by run id, base model, and/or session.",
	},
	'teams.loops.samplers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Loops sampler in a team. Creates a standalone Loops sampler not linked to a run; the sampler belongs to the given team.',
	},
	'teams.loops.samplers.list': {
		riskLevel: 'read',
		description:
			"Lists a team's Loops samplers. Lists Loops samplers (paired and standalone) in the given team, visible to the requesting user, optionally filtered by session. Defaults to the caller's own; pass ?scope=org to list every sampler in the team.",
	},
	'teams.loops.sessions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Loops session. Creates a Loops session scoped to the calling org.',
	},
	'teams.loops.trainers.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Loops trainer. Creates a trainer-only Loops run in the given session, without a sampler. To sample from it, create a sampler with POST /v1/loops/samplers and pass this run's ID as run_id to pair the two. List and read the trainer through the /v1/loops/runs endpoints.",
	},
	'teams.models.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new model from a source. Creates a new model in the caller's organization. The source field selects how the model is constructed (currently library_listing, which forks an accessible listing from GET /v1/library_models). The deployment isn't instantly ready; poll the GET endpoint until status is ACTIVE.",
	},
	'teams.models.list': {
		riskLevel: 'read',
		description: 'Gets all models. (GET /v1/teams/{team_id}/models)',
	},
	'teams.regions.list': {
		riskLevel: 'read',
		description:
			'Lists regions available to a team. Lists the regions the team specified in the path can place deployments in.',
	},
	'teams.secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a secret by name. Deletes a secret by name in the specified team, or in the caller's organization default team when no team is specified. Cannot be undone.",
	},
	'teams.secrets.list': {
		riskLevel: 'read',
		description:
			'Gets all secrets for a team (metadata only, no plain text keys).',
	},
	'teams.secrets.upsert': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Upserts a secret in a team. Creates a new secret or updates an existing secret if one with the provided name already exists. The name and creation date of the created or updated secret is returned. This secret belongs to the specified team. Replaces the value of an existing secret with the same name.',
	},
	'teams.trainingProjects.upsert': {
		riskLevel: 'write',
		description:
			'Upserts a training project in a specific team. Upserts a training project with the specified metadata for a team.',
	},
	'training.getCapacity': {
		riskLevel: 'read',
		description:
			'Gets training GPU capacity. Returns on-demand and spot GPU quotas and current usage for the teams you can view, plus organization-wide totals when you have organization-level access.',
	},
	'training.jobs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a training job. Creates a training job with the specified configuration.',
	},
	'training.jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a training job. Deletes a training job. Stops it first if still running. Cannot be undone.',
	},
	'training.jobs.get': {
		riskLevel: 'read',
		description:
			'Gets a training job. Gets the details of an existing training job.',
	},
	'training.jobs.getAuthCodes': {
		riskLevel: 'read',
		description:
			"Gets auth codes for a training job. Gets authentication codes for all nodes of a training job's interactive sessions.",
	},
	'training.jobs.getCheckpointFiles': {
		riskLevel: 'read',
		description:
			'Gets training job checkpoint files. Gets presigned URLs for all checkpoint files for a training job.',
	},
	'training.jobs.getDownloadUrls': {
		riskLevel: 'read',
		description:
			"Gets presigned URLs for a training job's artifacts. Returns presigned S3 URLs for the artifacts uploaded by a training job.",
	},
	'training.jobs.getLogs': {
		riskLevel: 'read',
		description:
			'Gets the logs for a training job. Gets the logs for a training job with the provided filters.',
	},
	'training.jobs.getMetrics': {
		riskLevel: 'read',
		description:
			'Gets the metrics for a training job. (GET /v1/training_projects/{training_project_id}/jobs/{training_job_id}/metrics)',
	},
	'training.jobs.getQueueContext': {
		riskLevel: 'read',
		description:
			'Reconstructs queue context for a training job. Returns the (org, gpu_type) capacity pool the job was gated by, jobs that were holding GPU capacity in that pool when this job was submitted, and every TrainingJobStatus event in [submitted_at, released_at] for those jobs, useful for understanding why a job sat in PENDING.',
	},
	'training.jobs.list': {
		riskLevel: 'read',
		description:
			"Lists training jobs. Lists the training project's jobs, newest first.",
	},
	'training.jobs.listCheckpoints': {
		riskLevel: 'read',
		description:
			'Gets training job checkpoints. Gets the checkpoints for a training job.',
	},
	'training.jobs.recreate': {
		riskLevel: 'destructive',
		description:
			'Recreates a training job. Creates a new training job with the same configuration as an existing training job.',
	},
	'training.jobs.search': {
		riskLevel: 'read',
		description:
			'Searches training jobs. Searches training jobs for the organization. Send the same filters with every page.',
	},
	'training.jobs.setCheckpointTtl': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sets a training job checkpoint's TTL. Sets when a training job checkpoint expires, counted from now, or removes its TTL so it never expires. Once a job stops, a TTL can be set only after its checkpoint upload is confirmed as finished, which usually takes a few minutes.",
	},
	'training.jobs.signSshCertificate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Signs an SSH certificate for a training job. Signs a short-lived SSH certificate granting access to a specific training job pod. Returns the signed SSH certificate, a JWT token for SSH proxy authentication, the proxy address to connect through, and the certificate expiry time.',
	},
	'training.jobs.stop': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stops a training job. (POST /v1/training_projects/{training_project_id}/jobs/{training_job_id}/stop)',
	},
	'training.jobs.update': {
		riskLevel: 'write',
		description:
			'Updates a training job. Updates mutable fields on a PENDING training job: the queue priority (higher priorities are dequeued first) and the availability model (standard or spot capacity). Changes take effect on the next queue evaluation, which is triggered immediately.',
	},
	'training.jobs.updateInteractiveSession': {
		riskLevel: 'write',
		description:
			"Patches an interactive session. Updates specific fields on a training job's interactive session. Only provided (non-null) fields are updated.",
	},
	'training.projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a training project. Deletes a training project and all associated training jobs. Cannot be undone.',
	},
	'training.projects.get': {
		riskLevel: 'read',
		description:
			'Gets a training project. Gets the details of an existing training project.',
	},
	'training.projects.getCacheSummary': {
		riskLevel: 'read',
		description:
			'Gets training project cache summary. Gets the cache summary for the most recent training job in the project.',
	},
	'training.projects.list': {
		riskLevel: 'read',
		description:
			"Lists training projects. Lists the organization's training projects, newest first.",
	},
	'training.projects.upsert': {
		riskLevel: 'write',
		description:
			'Upserts a training project. Upserts a training project with the specified metadata.',
	},
	'training.setCapacity': {
		riskLevel: 'destructive',
		description:
			"Sets a team's training GPU quota. Sets a team's GPU quota for a given type. It counts the team's on-demand jobs, plus its spot jobs when the organization has no separate on-demand quota, and on-demand jobs can borrow past it from the organization's shared pool when one exists.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Gets a user by ID. Returns info about a user in the caller's workspace.",
	},
	'users.getAccess': {
		riskLevel: 'read',
		description:
			"Gets a user's roles and the permissions they grant. Needs access.member.read for the organization.",
	},
	'users.getMe': {
		riskLevel: 'read',
		description:
			'Gets the authenticated user. Returns info about the user making the request.',
	},
	'users.getMyAccess': {
		riskLevel: 'read',
		description:
			"Gets your roles and the permissions they grant. Lists every role you hold: assigned to you or a directory group you're in, or held through organization and team membership. Users and service accounts can call it. Once fine-grained authorization decides your organization's requests, it needs access.self.read.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"Lists users in the workspace. Returns the workspace's members. Only actual joined members are returned; service accounts, invited users, and pending join requests are excluded.",
	},
	'volumes.createAccessToken': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a volume access token. Exchanges your API key for a short-lived token that authenticates against Baseten volume storage. A volume token is needed only to push and pull volume data; other volume operations use your API key directly.',
	},
	'volumes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a volume. Deletes every live version of the volume, after which the volume stops appearing in listings. The data is not erased: each version stays restorable until its recovery deadline passes, and the versions sub-resource still reports them when you pass include_tombstoned. Cannot be undone.',
	},
	'volumes.get': {
		riskLevel: 'read',
		description:
			'Gets a volume. Returns a volume with its tags, head version, version counts, and any scheduled expiry. Versions live on the versions sub-resource so they can be paged separately. A volume whose versions have all been deleted or have expired is still returned, with zero live versions.',
	},
	'volumes.list': {
		riskLevel: 'read',
		description:
			'Gets the volumes in a namespace. Returns one row per volume in the namespace, each with its tags, head version, version counts, and any scheduled expiry. Pass namespace to choose the namespace, which is required because the volume service has no cross-namespace inventory.',
	},
	'volumes.listNamespaces': {
		riskLevel: 'read',
		description:
			'Gets the volume namespaces in your workspace. Returns the namespaces that hold volumes your API key can read, in lowercase. Namespaces are not created directly: a namespace comes into existence when the first volume is pushed into it.',
	},
	'volumes.syncs.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a volume sync. Requests cancellation of a pending or running sync. Repeated cancellation and cancellation of terminal syncs return the existing state. Once cancellation is accepted, a later completion callback cannot replace the CANCELED state.',
	},
	'volumes.syncs.get': {
		riskLevel: 'read',
		description: 'Gets a volume sync. (GET /v1/volumes/syncs/{volume_sync_id})',
	},
	'volumes.syncs.list': {
		riskLevel: 'read',
		description:
			'Lists volume syncs. Lists volume syncs in the active workspace, newest first. Results may be narrowed by an exact destination ref.',
	},
	'volumes.syncs.start': {
		riskLevel: 'destructive',
		description:
			'Starts a volume sync. Starts one durable asynchronous transfer from a remote source into a BDN volume.',
	},
	'volumes.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a volume tag. The version remains available by digest and any other tags. If the tag is absent, the request succeeds with deleted set to false. Deleting head makes references without a tag or digest stop resolving until head is set again. Cannot be undone.',
	},
	'volumes.tags.set': {
		riskLevel: 'write',
		description:
			"Sets a volume tag. Setting an existing tag overwrites it. The previous version remains available by digest. Pass expires_at to set the tag's expiration time. Omit expires_at to clear any expiration time on the tag. Version or volume expiration still deletes the tag.",
	},
	'volumes.update': {
		riskLevel: 'write',
		description:
			"Updates a volume. Updates a volume's settings, such as its expiration time. Only the settings in the request change.",
	},
	'volumes.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one version of a volume. Deletes the version the address names, along with every tag pointing at it. Addressing the version by tag deletes the version the tag points at, not the tag. The data is not erased: the version stays restorable until the recovery deadline in the response passes. Cannot be undone.',
	},
	'volumes.versions.get': {
		riskLevel: 'read',
		description:
			'Gets one version of a volume. Returns a single version of the volume. Address it with :<tag> for a tag, @<digest> for a full content digest or a prefix of at least 12 hexadecimal characters, or head for the version a reference with no tag or digest resolves to.',
	},
	'volumes.versions.list': {
		riskLevel: 'read',
		description:
			'Gets the versions of a volume. Returns every live version of the volume, newest first, each with its digest, size, lifecycle, the tags pointing at it, and any scheduled expiry. Pass include_tombstoned to list deleted and expired versions alongside them.',
	},
	'volumes.versions.restore': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Restores a deleted or expired version of a volume. Returns a deleted or expired version to service, provided its recovery deadline has not passed. The tags the version carried are not restored with it, so re-tag it if anything depended on those, and a restored version never expires until something sets a new expiry.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof basetenEndpointsNested>;
