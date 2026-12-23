// Generated with endpoints/operation-types.ts from Langfuse's OpenAPI spec:
// one entry per operation in langfuse-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { langfuseSchemaEntry } from './openapi-schema';
import { createLangfuseOperation as op } from './operations';

export const langfuseEndpointsNested = {
	annotationQueues: {
		assignments: {
			create: op('annotationQueues.assignments.create'),
			deleteMany: op('annotationQueues.assignments.deleteMany'),
		},
		create: op('annotationQueues.create'),
		get: op('annotationQueues.get'),
		items: {
			create: op('annotationQueues.items.create'),
			delete: op('annotationQueues.items.delete'),
			get: op('annotationQueues.items.get'),
			list: op('annotationQueues.items.list'),
			update: op('annotationQueues.items.update'),
		},
		list: op('annotationQueues.list'),
	},
	comments: {
		create: op('comments.create'),
		get: op('comments.get'),
		list: op('comments.list'),
	},
	datasetItems: {
		create: op('datasetItems.create'),
		delete: op('datasetItems.delete'),
		get: op('datasetItems.get'),
		list: op('datasetItems.list'),
	},
	datasets: {
		create: op('datasets.create'),
		get: op('datasets.get'),
		list: op('datasets.list'),
	},
	evaluationRules: {
		create: op('evaluationRules.create'),
		delete: op('evaluationRules.delete'),
		get: op('evaluationRules.get'),
		list: op('evaluationRules.list'),
		update: op('evaluationRules.update'),
	},
	evaluators: {
		create: op('evaluators.create'),
		delete: op('evaluators.delete'),
		get: op('evaluators.get'),
		list: op('evaluators.list'),
		update: op('evaluators.update'),
		versions: {
			list: op('evaluators.versions.list'),
		},
	},
	experimentItems: {
		list: op('experimentItems.list'),
	},
	experiments: {
		list: op('experiments.list'),
	},
	feedback: {
		create: op('feedback.create'),
	},
	health: {
		list: op('health.list'),
	},
	integrations: {
		blobStorage: {
			delete: op('integrations.blobStorage.delete'),
			get: op('integrations.blobStorage.get'),
			list: op('integrations.blobStorage.list'),
			replace: op('integrations.blobStorage.replace'),
		},
	},
	llmConnections: {
		delete: op('llmConnections.delete'),
		list: op('llmConnections.list'),
		replace: op('llmConnections.replace'),
	},
	media: {
		create: op('media.create'),
		get: op('media.get'),
		update: op('media.update'),
	},
	metrics: {
		list: op('metrics.list'),
	},
	models: {
		create: op('models.create'),
		delete: op('models.delete'),
		get: op('models.get'),
		list: op('models.list'),
		replace: op('models.replace'),
	},
	observations: {
		list: op('observations.list'),
	},
	organizations: {
		apiKeys: {
			list: op('organizations.apiKeys.list'),
		},
		llmConnections: {
			delete: op('organizations.llmConnections.delete'),
			list: op('organizations.llmConnections.list'),
			replace: op('organizations.llmConnections.replace'),
		},
		memberships: {
			deleteMany: op('organizations.memberships.deleteMany'),
			list: op('organizations.memberships.list'),
			replace: op('organizations.memberships.replace'),
		},
		models: {
			delete: op('organizations.models.delete'),
			get: op('organizations.models.get'),
			list: op('organizations.models.list'),
			replace: op('organizations.models.replace'),
		},
		projects: {
			list: op('organizations.projects.list'),
		},
	},
	otel: {
		traces: {
			create: op('otel.traces.create'),
		},
	},
	projects: {
		apiKeys: {
			create: op('projects.apiKeys.create'),
			delete: op('projects.apiKeys.delete'),
			list: op('projects.apiKeys.list'),
		},
		create: op('projects.create'),
		delete: op('projects.delete'),
		list: op('projects.list'),
		memberships: {
			deleteMany: op('projects.memberships.deleteMany'),
			list: op('projects.memberships.list'),
			replace: op('projects.memberships.replace'),
		},
		replace: op('projects.replace'),
	},
	prompts: {
		create: op('prompts.create'),
		delete: op('prompts.delete'),
		get: op('prompts.get'),
		list: op('prompts.list'),
		versions: {
			update: op('prompts.versions.update'),
		},
	},
	scim: {
		groups: {
			create: op('scim.groups.create'),
			delete: op('scim.groups.delete'),
			get: op('scim.groups.get'),
			list: op('scim.groups.list'),
			replace: op('scim.groups.replace'),
			update: op('scim.groups.update'),
		},
		resourceTypes: {
			get: op('scim.resourceTypes.get'),
		},
		schemas: {
			get: op('scim.schemas.get'),
		},
		serviceProviderConfig: {
			get: op('scim.serviceProviderConfig.get'),
		},
		users: {
			create: op('scim.users.create'),
			delete: op('scim.users.delete'),
			get: op('scim.users.get'),
			list: op('scim.users.list'),
			replace: op('scim.users.replace'),
			update: op('scim.users.update'),
		},
	},
	scoreConfigs: {
		create: op('scoreConfigs.create'),
		get: op('scoreConfigs.get'),
		list: op('scoreConfigs.list'),
		update: op('scoreConfigs.update'),
	},
	scores: {
		create: op('scores.create'),
		delete: op('scores.delete'),
		list: op('scores.list'),
	},
	skills: {
		create: op('skills.create'),
		filesContent: {
			get: op('skills.filesContent.get'),
		},
		get: op('skills.get'),
		list: op('skills.list'),
		update: op('skills.update'),
		versions: {
			delete: op('skills.versions.delete'),
			update: op('skills.versions.update'),
		},
	},
	traces: {
		delete: op('traces.delete'),
		deleteMany: op('traces.deleteMany'),
	},
} as const;

export const langfuseEndpointSchemas = {
	'annotationQueues.assignments.create': langfuseSchemaEntry(
		'annotationQueues.assignments.create',
	),
	'annotationQueues.assignments.deleteMany': langfuseSchemaEntry(
		'annotationQueues.assignments.deleteMany',
	),
	'annotationQueues.create': langfuseSchemaEntry('annotationQueues.create'),
	'annotationQueues.get': langfuseSchemaEntry('annotationQueues.get'),
	'annotationQueues.items.create': langfuseSchemaEntry(
		'annotationQueues.items.create',
	),
	'annotationQueues.items.delete': langfuseSchemaEntry(
		'annotationQueues.items.delete',
	),
	'annotationQueues.items.get': langfuseSchemaEntry(
		'annotationQueues.items.get',
	),
	'annotationQueues.items.list': langfuseSchemaEntry(
		'annotationQueues.items.list',
	),
	'annotationQueues.items.update': langfuseSchemaEntry(
		'annotationQueues.items.update',
	),
	'annotationQueues.list': langfuseSchemaEntry('annotationQueues.list'),
	'comments.create': langfuseSchemaEntry('comments.create'),
	'comments.get': langfuseSchemaEntry('comments.get'),
	'comments.list': langfuseSchemaEntry('comments.list'),
	'datasetItems.create': langfuseSchemaEntry('datasetItems.create'),
	'datasetItems.delete': langfuseSchemaEntry('datasetItems.delete'),
	'datasetItems.get': langfuseSchemaEntry('datasetItems.get'),
	'datasetItems.list': langfuseSchemaEntry('datasetItems.list'),
	'datasets.create': langfuseSchemaEntry('datasets.create'),
	'datasets.get': langfuseSchemaEntry('datasets.get'),
	'datasets.list': langfuseSchemaEntry('datasets.list'),
	'evaluationRules.create': langfuseSchemaEntry('evaluationRules.create'),
	'evaluationRules.delete': langfuseSchemaEntry('evaluationRules.delete'),
	'evaluationRules.get': langfuseSchemaEntry('evaluationRules.get'),
	'evaluationRules.list': langfuseSchemaEntry('evaluationRules.list'),
	'evaluationRules.update': langfuseSchemaEntry('evaluationRules.update'),
	'evaluators.create': langfuseSchemaEntry('evaluators.create'),
	'evaluators.delete': langfuseSchemaEntry('evaluators.delete'),
	'evaluators.get': langfuseSchemaEntry('evaluators.get'),
	'evaluators.list': langfuseSchemaEntry('evaluators.list'),
	'evaluators.update': langfuseSchemaEntry('evaluators.update'),
	'evaluators.versions.list': langfuseSchemaEntry('evaluators.versions.list'),
	'experimentItems.list': langfuseSchemaEntry('experimentItems.list'),
	'experiments.list': langfuseSchemaEntry('experiments.list'),
	'feedback.create': langfuseSchemaEntry('feedback.create'),
	'health.list': langfuseSchemaEntry('health.list'),
	'integrations.blobStorage.delete': langfuseSchemaEntry(
		'integrations.blobStorage.delete',
	),
	'integrations.blobStorage.get': langfuseSchemaEntry(
		'integrations.blobStorage.get',
	),
	'integrations.blobStorage.list': langfuseSchemaEntry(
		'integrations.blobStorage.list',
	),
	'integrations.blobStorage.replace': langfuseSchemaEntry(
		'integrations.blobStorage.replace',
	),
	'llmConnections.delete': langfuseSchemaEntry('llmConnections.delete'),
	'llmConnections.list': langfuseSchemaEntry('llmConnections.list'),
	'llmConnections.replace': langfuseSchemaEntry('llmConnections.replace'),
	'media.create': langfuseSchemaEntry('media.create'),
	'media.get': langfuseSchemaEntry('media.get'),
	'media.update': langfuseSchemaEntry('media.update'),
	'metrics.list': langfuseSchemaEntry('metrics.list'),
	'models.create': langfuseSchemaEntry('models.create'),
	'models.delete': langfuseSchemaEntry('models.delete'),
	'models.get': langfuseSchemaEntry('models.get'),
	'models.list': langfuseSchemaEntry('models.list'),
	'models.replace': langfuseSchemaEntry('models.replace'),
	'observations.list': langfuseSchemaEntry('observations.list'),
	'organizations.apiKeys.list': langfuseSchemaEntry(
		'organizations.apiKeys.list',
	),
	'organizations.llmConnections.delete': langfuseSchemaEntry(
		'organizations.llmConnections.delete',
	),
	'organizations.llmConnections.list': langfuseSchemaEntry(
		'organizations.llmConnections.list',
	),
	'organizations.llmConnections.replace': langfuseSchemaEntry(
		'organizations.llmConnections.replace',
	),
	'organizations.memberships.deleteMany': langfuseSchemaEntry(
		'organizations.memberships.deleteMany',
	),
	'organizations.memberships.list': langfuseSchemaEntry(
		'organizations.memberships.list',
	),
	'organizations.memberships.replace': langfuseSchemaEntry(
		'organizations.memberships.replace',
	),
	'organizations.models.delete': langfuseSchemaEntry(
		'organizations.models.delete',
	),
	'organizations.models.get': langfuseSchemaEntry('organizations.models.get'),
	'organizations.models.list': langfuseSchemaEntry('organizations.models.list'),
	'organizations.models.replace': langfuseSchemaEntry(
		'organizations.models.replace',
	),
	'organizations.projects.list': langfuseSchemaEntry(
		'organizations.projects.list',
	),
	'otel.traces.create': langfuseSchemaEntry('otel.traces.create'),
	'projects.apiKeys.create': langfuseSchemaEntry('projects.apiKeys.create'),
	'projects.apiKeys.delete': langfuseSchemaEntry('projects.apiKeys.delete'),
	'projects.apiKeys.list': langfuseSchemaEntry('projects.apiKeys.list'),
	'projects.create': langfuseSchemaEntry('projects.create'),
	'projects.delete': langfuseSchemaEntry('projects.delete'),
	'projects.list': langfuseSchemaEntry('projects.list'),
	'projects.memberships.deleteMany': langfuseSchemaEntry(
		'projects.memberships.deleteMany',
	),
	'projects.memberships.list': langfuseSchemaEntry('projects.memberships.list'),
	'projects.memberships.replace': langfuseSchemaEntry(
		'projects.memberships.replace',
	),
	'projects.replace': langfuseSchemaEntry('projects.replace'),
	'prompts.create': langfuseSchemaEntry('prompts.create'),
	'prompts.delete': langfuseSchemaEntry('prompts.delete'),
	'prompts.get': langfuseSchemaEntry('prompts.get'),
	'prompts.list': langfuseSchemaEntry('prompts.list'),
	'prompts.versions.update': langfuseSchemaEntry('prompts.versions.update'),
	'scim.groups.create': langfuseSchemaEntry('scim.groups.create'),
	'scim.groups.delete': langfuseSchemaEntry('scim.groups.delete'),
	'scim.groups.get': langfuseSchemaEntry('scim.groups.get'),
	'scim.groups.list': langfuseSchemaEntry('scim.groups.list'),
	'scim.groups.replace': langfuseSchemaEntry('scim.groups.replace'),
	'scim.groups.update': langfuseSchemaEntry('scim.groups.update'),
	'scim.resourceTypes.get': langfuseSchemaEntry('scim.resourceTypes.get'),
	'scim.schemas.get': langfuseSchemaEntry('scim.schemas.get'),
	'scim.serviceProviderConfig.get': langfuseSchemaEntry(
		'scim.serviceProviderConfig.get',
	),
	'scim.users.create': langfuseSchemaEntry('scim.users.create'),
	'scim.users.delete': langfuseSchemaEntry('scim.users.delete'),
	'scim.users.get': langfuseSchemaEntry('scim.users.get'),
	'scim.users.list': langfuseSchemaEntry('scim.users.list'),
	'scim.users.replace': langfuseSchemaEntry('scim.users.replace'),
	'scim.users.update': langfuseSchemaEntry('scim.users.update'),
	'scoreConfigs.create': langfuseSchemaEntry('scoreConfigs.create'),
	'scoreConfigs.get': langfuseSchemaEntry('scoreConfigs.get'),
	'scoreConfigs.list': langfuseSchemaEntry('scoreConfigs.list'),
	'scoreConfigs.update': langfuseSchemaEntry('scoreConfigs.update'),
	'scores.create': langfuseSchemaEntry('scores.create'),
	'scores.delete': langfuseSchemaEntry('scores.delete'),
	'scores.list': langfuseSchemaEntry('scores.list'),
	'skills.create': langfuseSchemaEntry('skills.create'),
	'skills.filesContent.get': langfuseSchemaEntry('skills.filesContent.get'),
	'skills.get': langfuseSchemaEntry('skills.get'),
	'skills.list': langfuseSchemaEntry('skills.list'),
	'skills.update': langfuseSchemaEntry('skills.update'),
	'skills.versions.delete': langfuseSchemaEntry('skills.versions.delete'),
	'skills.versions.update': langfuseSchemaEntry('skills.versions.update'),
	'traces.delete': langfuseSchemaEntry('traces.delete'),
	'traces.deleteMany': langfuseSchemaEntry('traces.deleteMany'),
} satisfies RequiredPluginEndpointSchemas<typeof langfuseEndpointsNested>;

export const langfuseEndpointMeta = {
	'annotationQueues.assignments.create': {
		riskLevel: 'write',
		description: 'Create an assignment for a user to an annotation queue.',
	},
	'annotationQueues.assignments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an assignment for a user to an annotation queue.',
	},
	'annotationQueues.create': {
		riskLevel: 'write',
		description: 'Create an annotation queue.',
	},
	'annotationQueues.get': {
		riskLevel: 'read',
		description: 'Get an annotation queue by ID.',
	},
	'annotationQueues.items.create': {
		riskLevel: 'write',
		description: 'Add an item to an annotation queue.',
	},
	'annotationQueues.items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an item from an annotation queue.',
	},
	'annotationQueues.items.get': {
		riskLevel: 'read',
		description: 'Get a specific item from an annotation queue.',
	},
	'annotationQueues.items.list': {
		riskLevel: 'read',
		description: 'Get items for a specific annotation queue.',
	},
	'annotationQueues.items.update': {
		riskLevel: 'write',
		description: 'Update an annotation queue item.',
	},
	'annotationQueues.list': {
		riskLevel: 'read',
		description: 'Get all annotation queues.',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Create a comment (POST /api/public/comments).',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get a comment by id (GET /api/public/comments/{commentId}).',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'Get all comments (GET /api/public/comments).',
	},
	'datasetItems.create': {
		riskLevel: 'write',
		description: 'Create a dataset item.',
	},
	'datasetItems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a dataset item and all its run items.',
	},
	'datasetItems.get': {
		riskLevel: 'read',
		description: 'Get a dataset item (GET /api/public/dataset-items/{id}).',
	},
	'datasetItems.list': {
		riskLevel: 'read',
		description: 'Get dataset items (GET /api/public/dataset-items).',
	},
	'datasets.create': {
		riskLevel: 'write',
		description: 'Create a dataset (POST /api/public/v2/datasets).',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Get a dataset (GET /api/public/v2/datasets/{datasetName}).',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Get all datasets (GET /api/public/v2/datasets).',
	},
	'evaluationRules.create': {
		riskLevel: 'write',
		description:
			'Create an evaluation rule using stable evaluator identifiers.',
	},
	'evaluationRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an evaluation rule.',
	},
	'evaluationRules.get': {
		riskLevel: 'read',
		description:
			'Get one evaluation rule, including a legacy trace or dataset rule, by its stable identifier.',
	},
	'evaluationRules.list': {
		riskLevel: 'read',
		description: 'List evaluation rules in newest-first creation order.',
	},
	'evaluationRules.update': {
		riskLevel: 'write',
		description: 'Update an evaluation rule by its stable identifier.',
	},
	'evaluators.create': {
		riskLevel: 'write',
		description: 'Create an evaluator in the authenticated project.',
	},
	'evaluators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an evaluator and all of its stored versions.',
	},
	'evaluators.get': {
		riskLevel: 'read',
		description: 'Get one evaluator by its stable identifier.',
	},
	'evaluators.list': {
		riskLevel: 'read',
		description: 'List evaluators in newest-first creation order.',
	},
	'evaluators.update': {
		riskLevel: 'write',
		description: 'Update an evaluator by its stable identifier.',
	},
	'evaluators.versions.list': {
		riskLevel: 'read',
		description: "List an evaluator's version history in newest-first order.",
	},
	'experimentItems.list': {
		riskLevel: 'read',
		description: 'List experiment items with cursor-based pagination.',
	},
	'experiments.list': {
		riskLevel: 'read',
		description: 'List experiments with cursor-based pagination.',
	},
	'feedback.create': {
		riskLevel: 'destructive',
		description:
			'Submit explicit user-approved feedback about Langfuse skills, MCP tools, CLI, docs, or public API.',
	},
	'health.list': {
		riskLevel: 'read',
		description: 'Check health of API and database.',
	},
	'integrations.blobStorage.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a blob storage integration by ID (requires organization-scoped API key).',
	},
	'integrations.blobStorage.get': {
		riskLevel: 'read',
		description:
			'Get the sync status of a blob storage integration by integration ID (requires organization-scoped API key).',
	},
	'integrations.blobStorage.list': {
		riskLevel: 'read',
		description:
			'Get all blob storage integrations for the organization (requires organization-scoped API key).',
	},
	'integrations.blobStorage.replace': {
		riskLevel: 'destructive',
		description:
			'Create or update a blob storage integration for a specific project (requires organization-scoped API key).',
	},
	'llmConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an LLM connection by id.',
	},
	'llmConnections.list': {
		riskLevel: 'read',
		description: 'Get all LLM connections in a project.',
	},
	'llmConnections.replace': {
		riskLevel: 'write',
		description: 'Create or update an LLM connection.',
	},
	'media.create': {
		riskLevel: 'write',
		description: 'Get a presigned upload URL for a media record.',
	},
	'media.get': {
		riskLevel: 'read',
		description: 'Get a media record (GET /api/public/media/{mediaId}).',
	},
	'media.update': {
		riskLevel: 'write',
		description: 'Patch a media record.',
	},
	'metrics.list': {
		riskLevel: 'read',
		description: 'Get metrics from the Langfuse project using a query object.',
	},
	'models.create': {
		riskLevel: 'write',
		description: 'Create a model (POST /api/public/models).',
	},
	'models.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project-owned model.',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Get a model (GET /api/public/models/{id}).',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Get all models (GET /api/public/models).',
	},
	'models.replace': {
		riskLevel: 'write',
		description: 'Create or replace a project-owned model using its id.',
	},
	'observations.list': {
		riskLevel: 'read',
		description:
			'Get a list of observations with cursor-based pagination and flexible field selection.',
	},
	'organizations.apiKeys.list': {
		riskLevel: 'read',
		description:
			'Get all API keys for the organization associated with the API key (requires organization-scoped API key).',
	},
	'organizations.llmConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization-level LLM connection by id.',
	},
	'organizations.llmConnections.list': {
		riskLevel: 'read',
		description: 'Get all organization-level LLM connections.',
	},
	'organizations.llmConnections.replace': {
		riskLevel: 'write',
		description: 'Create or update an organization-level LLM connection.',
	},
	'organizations.memberships.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a membership from the organization associated with the API key (requires organization-scoped API key).',
	},
	'organizations.memberships.list': {
		riskLevel: 'read',
		description:
			'Get all memberships for the organization associated with the API key (requires organization-scoped API key).',
	},
	'organizations.memberships.replace': {
		riskLevel: 'write',
		description:
			'Create or update a membership for the organization associated with the API key (requires organization-scoped API key).',
	},
	'organizations.models.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a model definition of the organization.',
	},
	'organizations.models.get': {
		riskLevel: 'read',
		description:
			'Get one model definition of the organization, or one maintained by Langfuse.',
	},
	'organizations.models.list': {
		riskLevel: 'read',
		description: 'List the model definitions of the organization.',
	},
	'organizations.models.replace': {
		riskLevel: 'write',
		description:
			"Create the organization's model with this `modelName`, or fully replace it.",
	},
	'organizations.projects.list': {
		riskLevel: 'read',
		description:
			'Get all projects for the organization associated with the API key (requires organization-scoped API key).',
	},
	'otel.traces.create': {
		riskLevel: 'destructive',
		description: '**OpenTelemetry Traces Ingestion Endpoint**.',
	},
	'projects.apiKeys.create': {
		riskLevel: 'write',
		description:
			'Create a new API key for a project (requires organization-scoped API key).',
	},
	'projects.apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an API key for a project (requires organization-scoped API key).',
	},
	'projects.apiKeys.list': {
		riskLevel: 'read',
		description:
			'Get all API keys for a project (requires organization-scoped API key).',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new project (requires organization-scoped API key).',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project by ID (requires organization-scoped API key).',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Get Project associated with API key (requires project-scoped API key).',
	},
	'projects.memberships.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a membership from a specific project (requires organization-scoped API key).',
	},
	'projects.memberships.list': {
		riskLevel: 'read',
		description:
			'Get all memberships for a specific project (requires organization-scoped API key).',
	},
	'projects.memberships.replace': {
		riskLevel: 'write',
		description:
			'Create or update a membership for a specific project (requires organization-scoped API key).',
	},
	'projects.replace': {
		riskLevel: 'write',
		description:
			'Update a project by ID (requires organization-scoped API key).',
	},
	'prompts.create': {
		riskLevel: 'destructive',
		description: 'Create a new version for the prompt with the given `name`.',
	},
	'prompts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete prompt versions.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description: 'Get a prompt (GET /api/public/v2/prompts/{promptName}).',
	},
	'prompts.list': {
		riskLevel: 'read',
		description:
			'Get a list of prompts with their latest version, production version and shared tags.',
	},
	'prompts.versions.update': {
		riskLevel: 'write',
		description: 'Update labels for a specific prompt version.',
	},
	'scim.groups.create': {
		riskLevel: 'write',
		description:
			'Create a group in the organization (requires organization-scoped API key).',
	},
	'scim.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group from the organization (requires organization-scoped API key).',
	},
	'scim.groups.get': {
		riskLevel: 'read',
		description:
			'Get a specific group by ID (requires organization-scoped API key).',
	},
	'scim.groups.list': {
		riskLevel: 'read',
		description:
			'List groups in the organization (requires organization-scoped API key).',
	},
	'scim.groups.replace': {
		riskLevel: 'write',
		description:
			"Replace a group's display name, external ID and members (requires organization-scoped API key).",
	},
	'scim.groups.update': {
		riskLevel: 'write',
		description:
			'Update a group with a SCIM PatchOp (requires organization-scoped API key).',
	},
	'scim.resourceTypes.get': {
		riskLevel: 'read',
		description:
			'Get SCIM Resource Types (requires organization-scoped API key).',
	},
	'scim.schemas.get': {
		riskLevel: 'read',
		description: 'Get SCIM Schemas (requires organization-scoped API key).',
	},
	'scim.serviceProviderConfig.get': {
		riskLevel: 'read',
		description:
			'Get SCIM Service Provider Configuration (requires organization-scoped API key).',
	},
	'scim.users.create': {
		riskLevel: 'write',
		description:
			'Create a new user in the organization (requires organization-scoped API key).',
	},
	'scim.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a user from the organization (requires organization-scoped API key).',
	},
	'scim.users.get': {
		riskLevel: 'read',
		description:
			'Get a specific user by ID (requires organization-scoped API key).',
	},
	'scim.users.list': {
		riskLevel: 'read',
		description:
			'List users in the organization (requires organization-scoped API key).',
	},
	'scim.users.replace': {
		riskLevel: 'write',
		description:
			"Replace a user's organization membership (requires organization-scoped API key).",
	},
	'scim.users.update': {
		riskLevel: 'write',
		description:
			"Update a user's organization membership with a SCIM PatchOp (requires organization-scoped API key).",
	},
	'scoreConfigs.create': {
		riskLevel: 'write',
		description: 'Create a score configuration (config).',
	},
	'scoreConfigs.get': {
		riskLevel: 'read',
		description:
			'Get a score config (GET /api/public/score-configs/{configId}).',
	},
	'scoreConfigs.list': {
		riskLevel: 'read',
		description: 'Get all score configs.',
	},
	'scoreConfigs.update': {
		riskLevel: 'write',
		description: 'Update a score config.',
	},
	'scores.create': {
		riskLevel: 'write',
		description: 'Create scores asynchronously from a list of scores.',
	},
	'scores.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a score (supports both trace and session scores).',
	},
	'scores.list': {
		riskLevel: 'read',
		description: 'Get a list of scores with a polymorphic `value` field (v3).',
	},
	'skills.create': {
		riskLevel: 'write',
		description: 'Create skill version.',
	},
	'skills.filesContent.get': {
		riskLevel: 'read',
		description:
			'Read a batch of text contents by canonical base64-encoded SHA-256 hashes.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			"Resolve a skill's metadata and file manifest by version or label.",
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			'List skills with metadata and timestamps from their latest version, shared tags, and the version assigned to production when present.',
	},
	'skills.update': {
		riskLevel: 'write',
		description: 'Replace the shared tags across all versions of a skill.',
	},
	'skills.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one immutable skill version.',
	},
	'skills.versions.update': {
		riskLevel: 'write',
		description:
			'Replace the labels on a skill version and atomically move them from other versions.',
	},
	'traces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific trace.',
	},
	'traces.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple traces.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof langfuseEndpointsNested>;
