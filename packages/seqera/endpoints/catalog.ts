// Generated with endpoints/operation-types.ts from Seqera's OpenAPI spec:
// one entry per operation in seqera-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { seqeraSchemaEntry } from './openapi-schema';
import { createSeqeraOperation as op } from './operations';

export const seqeraEndpointsNested = {
	datasets: {
		get: op('datasets.get'),
		list: op('datasets.list'),
		listLatestVersions: op('datasets.listLatestVersions'),
		listVersions: op('datasets.listVersions'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	organizations: {
		get: op('organizations.get'),
		getQuotas: op('organizations.getQuotas'),
		list: op('organizations.list'),
	},
	pipelines: {
		get: op('pipelines.get'),
		list: op('pipelines.list'),
		listVersions: op('pipelines.listVersions'),
	},
	runs: {
		cancel: op('runs.cancel'),
		delete: op('runs.delete'),
		get: op('runs.get'),
		getMetrics: op('runs.getMetrics'),
		getProgress: op('runs.getProgress'),
		getStar: op('runs.getStar'),
		list: op('runs.list'),
		listTasks: op('runs.listTasks'),
		star: op('runs.star'),
		summarizeTasks: op('runs.summarizeTasks'),
		unstar: op('runs.unstar'),
	},
	service: {
		getInfo: op('service.getInfo'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
		validateName: op('workspaces.validateName'),
	},
} as const;

export const seqeraEndpointSchemas = {
	'datasets.get': seqeraSchemaEntry('datasets.get'),
	'datasets.list': seqeraSchemaEntry('datasets.list'),
	'datasets.listLatestVersions': seqeraSchemaEntry(
		'datasets.listLatestVersions',
	),
	'datasets.listVersions': seqeraSchemaEntry('datasets.listVersions'),
	'labels.create': seqeraSchemaEntry('labels.create'),
	'labels.delete': seqeraSchemaEntry('labels.delete'),
	'labels.list': seqeraSchemaEntry('labels.list'),
	'labels.update': seqeraSchemaEntry('labels.update'),
	'organizations.get': seqeraSchemaEntry('organizations.get'),
	'organizations.getQuotas': seqeraSchemaEntry('organizations.getQuotas'),
	'organizations.list': seqeraSchemaEntry('organizations.list'),
	'pipelines.get': seqeraSchemaEntry('pipelines.get'),
	'pipelines.list': seqeraSchemaEntry('pipelines.list'),
	'pipelines.listVersions': seqeraSchemaEntry('pipelines.listVersions'),
	'runs.cancel': seqeraSchemaEntry('runs.cancel'),
	'runs.delete': seqeraSchemaEntry('runs.delete'),
	'runs.get': seqeraSchemaEntry('runs.get'),
	'runs.getMetrics': seqeraSchemaEntry('runs.getMetrics'),
	'runs.getProgress': seqeraSchemaEntry('runs.getProgress'),
	'runs.getStar': seqeraSchemaEntry('runs.getStar'),
	'runs.list': seqeraSchemaEntry('runs.list'),
	'runs.listTasks': seqeraSchemaEntry('runs.listTasks'),
	'runs.star': seqeraSchemaEntry('runs.star'),
	'runs.summarizeTasks': seqeraSchemaEntry('runs.summarizeTasks'),
	'runs.unstar': seqeraSchemaEntry('runs.unstar'),
	'service.getInfo': seqeraSchemaEntry('service.getInfo'),
	'teams.get': seqeraSchemaEntry('teams.get'),
	'teams.list': seqeraSchemaEntry('teams.list'),
	'workspaces.create': seqeraSchemaEntry('workspaces.create'),
	'workspaces.delete': seqeraSchemaEntry('workspaces.delete'),
	'workspaces.get': seqeraSchemaEntry('workspaces.get'),
	'workspaces.list': seqeraSchemaEntry('workspaces.list'),
	'workspaces.update': seqeraSchemaEntry('workspaces.update'),
	'workspaces.validateName': seqeraSchemaEntry('workspaces.validateName'),
} satisfies RequiredPluginEndpointSchemas<typeof seqeraEndpointsNested>;

export const seqeraEndpointMeta = {
	'datasets.get': {
		riskLevel: 'read',
		description: 'Read metadata for an existing dataset by ID.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description:
			'List dataset metadata scoped to the selected workspace using offset pagination.',
	},
	'datasets.listLatestVersions': {
		riskLevel: 'read',
		description:
			'List the newest version of each visible dataset using offset pagination.',
	},
	'datasets.listVersions': {
		riskLevel: 'read',
		description:
			'List the version history for a single dataset, optionally filtered by media type.',
	},
	'labels.create': {
		riskLevel: 'destructive',
		description:
			'Create a label. Resource labels can tag cloud resources and affect cost allocation.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		description: 'Remove a workspace label by numeric ID.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'List workspace labels by type, search term, and default status.',
	},
	'labels.update': {
		riskLevel: 'destructive',
		description:
			'Update a label’s name, value, or default status. This can affect resource classification.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Read organization metadata by numeric ID.',
	},
	'organizations.getQuotas': {
		riskLevel: 'read',
		description: 'Read configured quota limits and their current utilization.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'List organizations visible to the token holder, optionally filtered by the holder’s role.',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description:
			'Read pipeline metadata by numeric ID and optional workspace. Launch settings that can carry credentials are excluded.',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description:
			'List registered pipelines with filters and offset pagination. Pass workspaceId to inspect an organization workspace.',
	},
	'pipelines.listVersions': {
		riskLevel: 'read',
		description:
			'Read published and unpublished version metadata subject to the caller’s permissions.',
	},
	'runs.cancel': {
		riskLevel: 'destructive',
		description:
			'Request cancellation of an active workflow run. With force enabled, Seqera can mark the run cancelled even if its compute provider could not stop it.',
	},
	'runs.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a workflow run record. Force can bypass the normal status checks.',
	},
	'runs.get': {
		riskLevel: 'read',
		description:
			'Read a workflow run’s status, timing, and execution metadata. Command lines, configuration text, parameters and error payloads are excluded.',
	},
	'runs.getMetrics': {
		riskLevel: 'read',
		description:
			'Read compute resource and execution metrics for a workflow run.',
	},
	'runs.getProgress': {
		riskLevel: 'read',
		description: 'Read task-state counts and progress from a workflow run.',
	},
	'runs.getStar': {
		riskLevel: 'read',
		description:
			'Check whether the token holder starred the specified workflow run.',
	},
	'runs.list': {
		riskLevel: 'read',
		description:
			'List workflow runs with offset pagination. Pass workspaceId for an organization workspace. The default scope is the token holder’s personal workspace.',
	},
	'runs.listTasks': {
		riskLevel: 'read',
		description:
			'List a run’s tasks by process and search filter. Task scripts, configuration, and execution messages are excluded.',
	},
	'runs.star': {
		riskLevel: 'destructive',
		description:
			'Add the specified workflow run to the token holder’s starred runs.',
	},
	'runs.summarizeTasks': {
		riskLevel: 'read',
		description:
			'Read task counts grouped by process name for the run, filtered by the supplied search.',
	},
	'runs.unstar': {
		riskLevel: 'destructive',
		description:
			'Remove the specified workflow run from the token holder’s starred runs.',
	},
	'service.getInfo': {
		riskLevel: 'read',
		description:
			'Get the API version and the features offered by Seqera Platform Cloud.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Read team metadata by organization and team numeric IDs.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'List teams in the organization using offset pagination and an optional search.',
	},
	'workspaces.create': {
		riskLevel: 'destructive',
		description:
			'Create a workspace with a slug, display name, and visibility. Shared workspaces can be visible to other members of the organization.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a workspace from its organization. This can remove workspace resources and access.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Read a workspace by organization and workspace numeric IDs.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List workspaces the token holder can access in an organization.',
	},
	'workspaces.update': {
		riskLevel: 'destructive',
		description:
			'Update workspace metadata or visibility. Changing visibility can affect who can access it.',
	},
	'workspaces.validateName': {
		riskLevel: 'read',
		description:
			'Check whether a workspace slug is available in the organization. A successful response has no body.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof seqeraEndpointsNested>;
