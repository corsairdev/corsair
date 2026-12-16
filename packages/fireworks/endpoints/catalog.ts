// Generated with endpoints/operation-types.ts from Fireworks's OpenAPI spec:
// one entry per operation in fireworks-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fireworksSchemaEntry } from './openapi-schema';
import { createFireworksOperation as op } from './operations';

export const fireworksEndpointsNested = {
	accelerators: {
		getUsage: op('accelerators.getUsage'),
	},
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	batchInferenceJobs: {
		create: op('batchInferenceJobs.create'),
		delete: op('batchInferenceJobs.delete'),
		get: op('batchInferenceJobs.get'),
		list: op('batchInferenceJobs.list'),
	},
	billing: {
		getSummary: op('billing.getSummary'),
		getUsage: op('billing.getUsage'),
		queryCosts: op('billing.queryCosts'),
	},
	datasets: {
		delete: op('datasets.delete'),
		get: op('datasets.get'),
		list: op('datasets.list'),
	},
	deploymentShapes: {
		get: op('deploymentShapes.get'),
		versions: {
			get: op('deploymentShapes.versions.get'),
			list: op('deploymentShapes.versions.list'),
			match: op('deploymentShapes.versions.match'),
		},
	},
	deployments: {
		create: op('deployments.create'),
		delete: op('deployments.delete'),
		get: op('deployments.get'),
		list: op('deployments.list'),
		scale: op('deployments.scale'),
		undelete: op('deployments.undelete'),
		update: op('deployments.update'),
	},
	dpoJobs: {
		create: op('dpoJobs.create'),
		delete: op('dpoJobs.delete'),
		get: op('dpoJobs.get'),
		getMetricsUrl: op('dpoJobs.getMetricsUrl'),
		list: op('dpoJobs.list'),
		resume: op('dpoJobs.resume'),
	},
	embeddings: {
		create: op('embeddings.create'),
	},
	fineTuningJobs: {
		create: op('fineTuningJobs.create'),
		delete: op('fineTuningJobs.delete'),
		get: op('fineTuningJobs.get'),
		list: op('fineTuningJobs.list'),
		resume: op('fineTuningJobs.resume'),
	},
	inference: {
		generateChat: op('inference.generateChat'),
		generateMessage: op('inference.generateMessage'),
		generateText: op('inference.generateText'),
	},
	loraAdapters: {
		create: op('loraAdapters.create'),
		delete: op('loraAdapters.delete'),
		get: op('loraAdapters.get'),
		list: op('loraAdapters.list'),
		update: op('loraAdapters.update'),
	},
	models: {
		create: op('models.create'),
		delete: op('models.delete'),
		get: op('models.get'),
		getDownloadUrl: op('models.getDownloadUrl'),
		getUploadUrl: op('models.getUploadUrl'),
		list: op('models.list'),
		prepare: op('models.prepare'),
		update: op('models.update'),
		validateUpload: op('models.validateUpload'),
	},
	policy: {
		get: op('policy.get'),
		update: op('policy.update'),
	},
	quotas: {
		get: op('quotas.get'),
		list: op('quotas.list'),
		update: op('quotas.update'),
	},
	reinforcementJobs: {
		create: op('reinforcementJobs.create'),
		delete: op('reinforcementJobs.delete'),
		get: op('reinforcementJobs.get'),
		list: op('reinforcementJobs.list'),
		resume: op('reinforcementJobs.resume'),
	},
	reranking: {
		run: op('reranking.run'),
	},
	reservations: {
		get: op('reservations.get'),
		list: op('reservations.list'),
	},
	responses: {
		create: op('responses.create'),
		delete: op('responses.delete'),
		get: op('responses.get'),
		list: op('responses.list'),
	},
	routers: {
		create: op('routers.create'),
		delete: op('routers.delete'),
		get: op('routers.get'),
		list: op('routers.list'),
		update: op('routers.update'),
	},
	secrets: {
		create: op('secrets.create'),
		delete: op('secrets.delete'),
		get: op('secrets.get'),
		list: op('secrets.list'),
		update: op('secrets.update'),
	},
	users: {
		apiKeys: {
			create: op('users.apiKeys.create'),
			delete: op('users.apiKeys.delete'),
			list: op('users.apiKeys.list'),
		},
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const fireworksEndpointSchemas = {
	'accelerators.getUsage': fireworksSchemaEntry('accelerators.getUsage'),
	'accounts.get': fireworksSchemaEntry('accounts.get'),
	'accounts.list': fireworksSchemaEntry('accounts.list'),
	'auditLogs.list': fireworksSchemaEntry('auditLogs.list'),
	'batchInferenceJobs.create': fireworksSchemaEntry(
		'batchInferenceJobs.create',
	),
	'batchInferenceJobs.delete': fireworksSchemaEntry(
		'batchInferenceJobs.delete',
	),
	'batchInferenceJobs.get': fireworksSchemaEntry('batchInferenceJobs.get'),
	'batchInferenceJobs.list': fireworksSchemaEntry('batchInferenceJobs.list'),
	'billing.getSummary': fireworksSchemaEntry('billing.getSummary'),
	'billing.getUsage': fireworksSchemaEntry('billing.getUsage'),
	'billing.queryCosts': fireworksSchemaEntry('billing.queryCosts'),
	'datasets.delete': fireworksSchemaEntry('datasets.delete'),
	'datasets.get': fireworksSchemaEntry('datasets.get'),
	'datasets.list': fireworksSchemaEntry('datasets.list'),
	'deploymentShapes.get': fireworksSchemaEntry('deploymentShapes.get'),
	'deploymentShapes.versions.get': fireworksSchemaEntry(
		'deploymentShapes.versions.get',
	),
	'deploymentShapes.versions.list': fireworksSchemaEntry(
		'deploymentShapes.versions.list',
	),
	'deploymentShapes.versions.match': fireworksSchemaEntry(
		'deploymentShapes.versions.match',
	),
	'deployments.create': fireworksSchemaEntry('deployments.create'),
	'deployments.delete': fireworksSchemaEntry('deployments.delete'),
	'deployments.get': fireworksSchemaEntry('deployments.get'),
	'deployments.list': fireworksSchemaEntry('deployments.list'),
	'deployments.scale': fireworksSchemaEntry('deployments.scale'),
	'deployments.undelete': fireworksSchemaEntry('deployments.undelete'),
	'deployments.update': fireworksSchemaEntry('deployments.update'),
	'dpoJobs.create': fireworksSchemaEntry('dpoJobs.create'),
	'dpoJobs.delete': fireworksSchemaEntry('dpoJobs.delete'),
	'dpoJobs.get': fireworksSchemaEntry('dpoJobs.get'),
	'dpoJobs.getMetricsUrl': fireworksSchemaEntry('dpoJobs.getMetricsUrl'),
	'dpoJobs.list': fireworksSchemaEntry('dpoJobs.list'),
	'dpoJobs.resume': fireworksSchemaEntry('dpoJobs.resume'),
	'embeddings.create': fireworksSchemaEntry('embeddings.create'),
	'fineTuningJobs.create': fireworksSchemaEntry('fineTuningJobs.create'),
	'fineTuningJobs.delete': fireworksSchemaEntry('fineTuningJobs.delete'),
	'fineTuningJobs.get': fireworksSchemaEntry('fineTuningJobs.get'),
	'fineTuningJobs.list': fireworksSchemaEntry('fineTuningJobs.list'),
	'fineTuningJobs.resume': fireworksSchemaEntry('fineTuningJobs.resume'),
	'inference.generateChat': fireworksSchemaEntry('inference.generateChat'),
	'inference.generateMessage': fireworksSchemaEntry(
		'inference.generateMessage',
	),
	'inference.generateText': fireworksSchemaEntry('inference.generateText'),
	'loraAdapters.create': fireworksSchemaEntry('loraAdapters.create'),
	'loraAdapters.delete': fireworksSchemaEntry('loraAdapters.delete'),
	'loraAdapters.get': fireworksSchemaEntry('loraAdapters.get'),
	'loraAdapters.list': fireworksSchemaEntry('loraAdapters.list'),
	'loraAdapters.update': fireworksSchemaEntry('loraAdapters.update'),
	'models.create': fireworksSchemaEntry('models.create'),
	'models.delete': fireworksSchemaEntry('models.delete'),
	'models.get': fireworksSchemaEntry('models.get'),
	'models.getDownloadUrl': fireworksSchemaEntry('models.getDownloadUrl'),
	'models.getUploadUrl': fireworksSchemaEntry('models.getUploadUrl'),
	'models.list': fireworksSchemaEntry('models.list'),
	'models.prepare': fireworksSchemaEntry('models.prepare'),
	'models.update': fireworksSchemaEntry('models.update'),
	'models.validateUpload': fireworksSchemaEntry('models.validateUpload'),
	'policy.get': fireworksSchemaEntry('policy.get'),
	'policy.update': fireworksSchemaEntry('policy.update'),
	'quotas.get': fireworksSchemaEntry('quotas.get'),
	'quotas.list': fireworksSchemaEntry('quotas.list'),
	'quotas.update': fireworksSchemaEntry('quotas.update'),
	'reinforcementJobs.create': fireworksSchemaEntry('reinforcementJobs.create'),
	'reinforcementJobs.delete': fireworksSchemaEntry('reinforcementJobs.delete'),
	'reinforcementJobs.get': fireworksSchemaEntry('reinforcementJobs.get'),
	'reinforcementJobs.list': fireworksSchemaEntry('reinforcementJobs.list'),
	'reinforcementJobs.resume': fireworksSchemaEntry('reinforcementJobs.resume'),
	'reranking.run': fireworksSchemaEntry('reranking.run'),
	'reservations.get': fireworksSchemaEntry('reservations.get'),
	'reservations.list': fireworksSchemaEntry('reservations.list'),
	'responses.create': fireworksSchemaEntry('responses.create'),
	'responses.delete': fireworksSchemaEntry('responses.delete'),
	'responses.get': fireworksSchemaEntry('responses.get'),
	'responses.list': fireworksSchemaEntry('responses.list'),
	'routers.create': fireworksSchemaEntry('routers.create'),
	'routers.delete': fireworksSchemaEntry('routers.delete'),
	'routers.get': fireworksSchemaEntry('routers.get'),
	'routers.list': fireworksSchemaEntry('routers.list'),
	'routers.update': fireworksSchemaEntry('routers.update'),
	'secrets.create': fireworksSchemaEntry('secrets.create'),
	'secrets.delete': fireworksSchemaEntry('secrets.delete'),
	'secrets.get': fireworksSchemaEntry('secrets.get'),
	'secrets.list': fireworksSchemaEntry('secrets.list'),
	'secrets.update': fireworksSchemaEntry('secrets.update'),
	'users.apiKeys.create': fireworksSchemaEntry('users.apiKeys.create'),
	'users.apiKeys.delete': fireworksSchemaEntry('users.apiKeys.delete'),
	'users.apiKeys.list': fireworksSchemaEntry('users.apiKeys.list'),
	'users.create': fireworksSchemaEntry('users.create'),
	'users.get': fireworksSchemaEntry('users.get'),
	'users.list': fireworksSchemaEntry('users.list'),
	'users.update': fireworksSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fireworksEndpointsNested>;

export const fireworksEndpointMeta = {
	'accelerators.getUsage': {
		riskLevel: 'read',
		description: 'Get Accelerator Usage.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Get Account through the Fireworks API.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'List Accounts through the Fireworks API.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description: 'List User Audit Logs.',
	},
	'batchInferenceJobs.create': {
		riskLevel: 'destructive',
		description: 'Create Batch Inference Job.',
	},
	'batchInferenceJobs.delete': {
		riskLevel: 'destructive',
		description: 'Delete Batch Inference Job.',
	},
	'batchInferenceJobs.get': {
		riskLevel: 'read',
		description: 'Get Batch Inference Job.',
	},
	'batchInferenceJobs.list': {
		riskLevel: 'read',
		description: 'List Batch Inference Jobs.',
	},
	'billing.getSummary': {
		riskLevel: 'read',
		description: 'Get billing summary information for an account.',
	},
	'billing.getUsage': {
		riskLevel: 'read',
		description: 'Get Account Usage through the Fireworks API.',
	},
	'billing.queryCosts': {
		riskLevel: 'read',
		description: 'Query grouped usage cost subtotals for an account.',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		description: 'Delete Dataset through the Fireworks API.',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Get Dataset through the Fireworks API.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'List Datasets through the Fireworks API.',
	},
	'deploymentShapes.get': {
		riskLevel: 'read',
		description: 'Get Deployment Shape.',
	},
	'deploymentShapes.versions.get': {
		riskLevel: 'read',
		description: 'Get Deployment Shape Version.',
	},
	'deploymentShapes.versions.list': {
		riskLevel: 'read',
		description: 'List Deployment Shapes Versions.',
	},
	'deploymentShapes.versions.match': {
		riskLevel: 'read',
		description: 'Match Deployment Shape Versions.',
	},
	'deployments.create': {
		riskLevel: 'destructive',
		description: 'Create Deployment through the Fireworks API.',
	},
	'deployments.delete': {
		riskLevel: 'destructive',
		description: 'Delete Deployment through the Fireworks API.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description: 'Get Deployment through the Fireworks API.',
	},
	'deployments.list': {
		riskLevel: 'read',
		description: 'List Deployments through the Fireworks API.',
	},
	'deployments.scale': {
		riskLevel: 'destructive',
		description:
			'Scale Deployment to a specific number of replicas or to zero.',
	},
	'deployments.undelete': {
		riskLevel: 'destructive',
		description: 'Undelete Deployment through the Fireworks API.',
	},
	'deployments.update': {
		riskLevel: 'destructive',
		description: 'Update Deployment through the Fireworks API.',
	},
	'dpoJobs.create': {
		riskLevel: 'destructive',
		description: 'Start a direct preference optimization job.',
	},
	'dpoJobs.delete': {
		riskLevel: 'destructive',
		description: 'Delete a direct preference optimization job.',
	},
	'dpoJobs.get': {
		riskLevel: 'destructive',
		description:
			'Get a direct preference optimization job and its available signed log URL.',
	},
	'dpoJobs.getMetricsUrl': {
		riskLevel: 'destructive',
		description:
			'Get the signed metrics URL for a direct preference optimization job.',
	},
	'dpoJobs.list': {
		riskLevel: 'destructive',
		description:
			'List direct preference optimization jobs and their available signed log URLs.',
	},
	'dpoJobs.resume': {
		riskLevel: 'destructive',
		description: 'Resume Dpo Job through the Fireworks API.',
	},
	'embeddings.create': {
		riskLevel: 'destructive',
		description: 'Create embeddings through the Fireworks API.',
	},
	'fineTuningJobs.create': {
		riskLevel: 'destructive',
		description: 'Create Supervised Fine-tuning Job.',
	},
	'fineTuningJobs.delete': {
		riskLevel: 'destructive',
		description: 'Delete Supervised Fine-tuning Job.',
	},
	'fineTuningJobs.get': {
		riskLevel: 'destructive',
		description: 'Get Supervised Fine-tuning Job.',
	},
	'fineTuningJobs.list': {
		riskLevel: 'destructive',
		description: 'List Supervised Fine-tuning Jobs.',
	},
	'fineTuningJobs.resume': {
		riskLevel: 'destructive',
		description: 'Resume Supervised Fine-tuning Job.',
	},
	'inference.generateChat': {
		riskLevel: 'destructive',
		description: 'Create Chat Completion.',
	},
	'inference.generateMessage': {
		riskLevel: 'destructive',
		description: 'Create a Message through the Fireworks API.',
	},
	'inference.generateText': {
		riskLevel: 'destructive',
		description: 'Create Completion through the Fireworks API.',
	},
	'loraAdapters.create': {
		riskLevel: 'destructive',
		description: 'Load LoRA through the Fireworks API.',
	},
	'loraAdapters.delete': {
		riskLevel: 'destructive',
		description: 'Unload LoRA through the Fireworks API.',
	},
	'loraAdapters.get': {
		riskLevel: 'read',
		description: 'Get LoRA through the Fireworks API.',
	},
	'loraAdapters.list': {
		riskLevel: 'read',
		description: 'List LoRAs through the Fireworks API.',
	},
	'loraAdapters.update': {
		riskLevel: 'destructive',
		description: 'Update LoRA through the Fireworks API.',
	},
	'models.create': {
		riskLevel: 'write',
		description: 'Create Model through the Fireworks API.',
	},
	'models.delete': {
		riskLevel: 'destructive',
		description: 'Delete Model through the Fireworks API.',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Get Model through the Fireworks API.',
	},
	'models.getDownloadUrl': {
		riskLevel: 'destructive',
		description: 'Get Model Download Endpoint.',
	},
	'models.getUploadUrl': {
		riskLevel: 'destructive',
		description: 'Get Model Upload Endpoint.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'List Models through the Fireworks API.',
	},
	'models.prepare': {
		riskLevel: 'destructive',
		description: 'Prepare Model for different precisions.',
	},
	'models.update': {
		riskLevel: 'write',
		description: 'Update Model through the Fireworks API.',
	},
	'models.validateUpload': {
		riskLevel: 'write',
		description: 'Start server-side validation of an uploaded model.',
	},
	'policy.get': {
		riskLevel: 'read',
		description: 'Returns the singleton PolicySettings for the given account.',
	},
	'policy.update': {
		riskLevel: 'destructive',
		description: 'Updates the per-account PolicySettings singleton.',
	},
	'quotas.get': {
		riskLevel: 'read',
		description: 'Get Quota through the Fireworks API.',
	},
	'quotas.list': {
		riskLevel: 'read',
		description: 'List Quotas through the Fireworks API.',
	},
	'quotas.update': {
		riskLevel: 'destructive',
		description: 'Update Quota through the Fireworks API.',
	},
	'reinforcementJobs.create': {
		riskLevel: 'destructive',
		description: 'Create Reinforcement Fine-tuning Step.',
	},
	'reinforcementJobs.delete': {
		riskLevel: 'destructive',
		description: 'Delete Reinforcement Fine-tuning Step.',
	},
	'reinforcementJobs.get': {
		riskLevel: 'read',
		description: 'Get Reinforcement Fine-tuning Step.',
	},
	'reinforcementJobs.list': {
		riskLevel: 'read',
		description: 'List Reinforcement Fine-tuning Steps.',
	},
	'reinforcementJobs.resume': {
		riskLevel: 'destructive',
		description: 'Resume Rlor Trainer Job.',
	},
	'reranking.run': {
		riskLevel: 'destructive',
		description: 'Rerank documents through the Fireworks API.',
	},
	'reservations.get': {
		riskLevel: 'read',
		description: 'Get Reservation through the Fireworks API.',
	},
	'reservations.list': {
		riskLevel: 'read',
		description: 'List Reservations through the Fireworks API.',
	},
	'responses.create': {
		riskLevel: 'destructive',
		description: 'Create Response through the Fireworks API.',
	},
	'responses.delete': {
		riskLevel: 'destructive',
		description: 'Delete Response through the Fireworks API.',
	},
	'responses.get': {
		riskLevel: 'read',
		description: 'Get Response through the Fireworks API.',
	},
	'responses.list': {
		riskLevel: 'read',
		description: 'List Responses through the Fireworks API.',
	},
	'routers.create': {
		riskLevel: 'destructive',
		description: 'Create Router through the Fireworks API.',
	},
	'routers.delete': {
		riskLevel: 'destructive',
		description: 'Delete Router through the Fireworks API.',
	},
	'routers.get': {
		riskLevel: 'read',
		description: 'CRUD APIs for routers.\nGet Router.',
	},
	'routers.list': {
		riskLevel: 'read',
		description: 'List Routers through the Fireworks API.',
	},
	'routers.update': {
		riskLevel: 'destructive',
		description: 'Update Router through the Fireworks API.',
	},
	'secrets.create': {
		riskLevel: 'destructive',
		description: 'Create a Fireworks account secret.',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Fireworks account secret.',
	},
	'secrets.get': {
		riskLevel: 'destructive',
		description: 'Get Secret through the Fireworks API.',
	},
	'secrets.list': {
		riskLevel: 'read',
		description: 'List Secrets through the Fireworks API.',
	},
	'secrets.update': {
		riskLevel: 'destructive',
		description: 'Update a Fireworks account secret.',
	},
	'users.apiKeys.create': {
		riskLevel: 'destructive',
		description: 'Create API Key through the Fireworks API.',
	},
	'users.apiKeys.delete': {
		riskLevel: 'destructive',
		description: 'Delete API Key through the Fireworks API.',
	},
	'users.apiKeys.list': {
		riskLevel: 'read',
		description: 'List API Keys through the Fireworks API.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create User through the Fireworks API.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get User through the Fireworks API.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users through the Fireworks API.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update User through the Fireworks API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fireworksEndpointsNested
>;
