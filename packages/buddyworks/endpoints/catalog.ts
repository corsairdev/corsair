// Generated with endpoints/operation-types.ts from Buddyworks's OpenAPI spec:
// one entry per operation in buddyworks-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { buddyworksSchemaEntry } from './openapi-schema';
import { createBuddyworksOperation as op } from './operations';

export const buddyworksEndpointsNested = {
	actionRuns: {
		get: op('actionRuns.get'),
	},
	actions: {
		get: op('actions.get'),
		list: op('actions.list'),
	},
	branches: {
		get: op('branches.get'),
		list: op('branches.list'),
	},
	commits: {
		compare: op('commits.compare'),
		get: op('commits.get'),
		list: op('commits.list'),
	},
	pipelines: {
		create: op('pipelines.create'),
		delete: op('pipelines.delete'),
		get: op('pipelines.get'),
		list: op('pipelines.list'),
		update: op('pipelines.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	pullRequests: {
		get: op('pullRequests.get'),
		list: op('pullRequests.list'),
		listCommits: op('pullRequests.listCommits'),
		listFiles: op('pullRequests.listFiles'),
	},
	runs: {
		get: op('runs.get'),
		list: op('runs.list'),
		start: op('runs.start'),
		update: op('runs.update'),
	},
	tags: {
		get: op('tags.get'),
		list: op('tags.list'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
	workspaces: {
		get: op('workspaces.get'),
		list: op('workspaces.list'),
	},
} as const;

export const buddyworksEndpointSchemas = {
	'actionRuns.get': buddyworksSchemaEntry('actionRuns.get'),
	'actions.get': buddyworksSchemaEntry('actions.get'),
	'actions.list': buddyworksSchemaEntry('actions.list'),
	'branches.get': buddyworksSchemaEntry('branches.get'),
	'branches.list': buddyworksSchemaEntry('branches.list'),
	'commits.compare': buddyworksSchemaEntry('commits.compare'),
	'commits.get': buddyworksSchemaEntry('commits.get'),
	'commits.list': buddyworksSchemaEntry('commits.list'),
	'pipelines.create': buddyworksSchemaEntry('pipelines.create'),
	'pipelines.delete': buddyworksSchemaEntry('pipelines.delete'),
	'pipelines.get': buddyworksSchemaEntry('pipelines.get'),
	'pipelines.list': buddyworksSchemaEntry('pipelines.list'),
	'pipelines.update': buddyworksSchemaEntry('pipelines.update'),
	'projects.create': buddyworksSchemaEntry('projects.create'),
	'projects.delete': buddyworksSchemaEntry('projects.delete'),
	'projects.get': buddyworksSchemaEntry('projects.get'),
	'projects.list': buddyworksSchemaEntry('projects.list'),
	'projects.update': buddyworksSchemaEntry('projects.update'),
	'pullRequests.get': buddyworksSchemaEntry('pullRequests.get'),
	'pullRequests.list': buddyworksSchemaEntry('pullRequests.list'),
	'pullRequests.listCommits': buddyworksSchemaEntry('pullRequests.listCommits'),
	'pullRequests.listFiles': buddyworksSchemaEntry('pullRequests.listFiles'),
	'runs.get': buddyworksSchemaEntry('runs.get'),
	'runs.list': buddyworksSchemaEntry('runs.list'),
	'runs.start': buddyworksSchemaEntry('runs.start'),
	'runs.update': buddyworksSchemaEntry('runs.update'),
	'tags.get': buddyworksSchemaEntry('tags.get'),
	'tags.list': buddyworksSchemaEntry('tags.list'),
	'webhooks.delete': buddyworksSchemaEntry('webhooks.delete'),
	'webhooks.get': buddyworksSchemaEntry('webhooks.get'),
	'webhooks.list': buddyworksSchemaEntry('webhooks.list'),
	'workspaces.get': buddyworksSchemaEntry('workspaces.get'),
	'workspaces.list': buddyworksSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<typeof buddyworksEndpointsNested>;

export const buddyworksEndpointMeta = {
	'actionRuns.get': {
		riskLevel: 'read',
		description:
			'Read the state of a single action executed during a pipeline run.',
	},
	'actions.get': {
		riskLevel: 'read',
		description: 'Read a single configured action by numeric ID in a pipeline.',
	},
	'actions.list': {
		riskLevel: 'read',
		description:
			'List the actions configured on a pipeline, optionally filtered by trigger time.',
	},
	'branches.get': {
		riskLevel: 'read',
		description: 'Read one Git branch of the project repository by name.',
	},
	'branches.list': {
		riskLevel: 'read',
		description: 'List the Git branches of the project repository.',
	},
	'commits.compare': {
		riskLevel: 'read',
		description:
			'Compare two repository revisions and return the commits between the base and head.',
	},
	'commits.get': {
		riskLevel: 'read',
		description: 'Read a single repository revision and its commit metadata.',
	},
	'commits.list': {
		riskLevel: 'read',
		description:
			'List revisions in a project repository with their commit metadata.',
	},
	'pipelines.create': {
		riskLevel: 'destructive',
		description:
			'Create a pipeline with its event triggers and configured Git refs. Triggers can start runs automatically.',
	},
	'pipelines.delete': {
		riskLevel: 'destructive',
		description: 'Delete one pipeline from its project by numeric ID.',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description: 'Read a single pipeline by numeric ID in a project.',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description:
			'List the pipelines in a project, with their configured Git references and trigger settings.',
	},
	'pipelines.update': {
		riskLevel: 'destructive',
		description:
			'Update a pipeline’s trigger, execution or runtime settings. Configured events can start runs automatically.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			'Create a project in a workspace and configure its repository and connection settings.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove a project and its configuration from the workspace.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Read one project by its workspace and human-readable project name.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List projects in a workspace. Use page and per_page to request subsequent pages.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Change a project’s configuration. This can change project visibility or the repository used by its pipelines.',
	},
	'pullRequests.get': {
		riskLevel: 'read',
		description: 'Read a pull request by its number in the project repository.',
	},
	'pullRequests.list': {
		riskLevel: 'read',
		description: 'List pull requests in the project repository.',
	},
	'pullRequests.listCommits': {
		riskLevel: 'read',
		description: 'List commits included in one repository pull request.',
	},
	'pullRequests.listFiles': {
		riskLevel: 'read',
		description: 'List file changes included in one repository pull request.',
	},
	'runs.get': {
		riskLevel: 'read',
		description:
			'Read the status and revision metadata for one run of a pipeline.',
	},
	'runs.list': {
		riskLevel: 'read',
		description:
			'List runs of one pipeline. Pass the next page number and per_page to continue.',
	},
	'runs.start': {
		riskLevel: 'destructive',
		description:
			'Start a run of an existing pipeline. Its configured actions can deploy or consume build minutes.',
	},
	'runs.update': {
		riskLevel: 'destructive',
		description:
			'Cancel or retry an existing pipeline run. Retrying can deploy or consume build minutes.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Read a single tag by name in the project repository.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List the Git tags in the project repository.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a workspace webhook and stop subsequent deliveries for that subscription.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Read a single webhook subscription. Callback URLs, signing secrets and delivery logs are withheld.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Read the workspace’s webhook subscriptions. Callback URLs and signing secrets are withheld.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Read one Buddy workspace by its human-readable domain.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List the workspaces available to the bearer token. Workspace restrictions on the token limit the response.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof buddyworksEndpointsNested
>;
