// Generated with endpoints/operation-types.ts from AppVeyor's OpenAPI spec:
// one entry per operation in appveyor-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { appveyorSchemaEntry } from './openapi-schema';
import { createAppVeyorOperation as op } from './operations';

export const appveyorEndpointsNested = {
	builds: {
		cancel: op('builds.cancel'),
		delete: op('builds.delete'),
		getByVersion: op('builds.getByVersion'),
		latestForBranch: op('builds.latestForBranch'),
		list: op('builds.list'),
		rerun: op('builds.rerun'),
		start: op('builds.start'),
	},
	deployments: {
		cancel: op('deployments.cancel'),
		get: op('deployments.get'),
		listForEnvironment: op('deployments.listForEnvironment'),
		listForProject: op('deployments.listForProject'),
	},
	environments: {
		list: op('environments.list'),
	},
	projects: {
		clearBuildCache: op('projects.clearBuildCache'),
		get: op('projects.get'),
		list: op('projects.list'),
		setNextBuildNumber: op('projects.setNextBuildNumber'),
	},
	roles: {
		list: op('roles.list'),
	},
} as const;

export const appveyorEndpointSchemas = {
	'builds.cancel': appveyorSchemaEntry('builds.cancel'),
	'builds.delete': appveyorSchemaEntry('builds.delete'),
	'builds.getByVersion': appveyorSchemaEntry('builds.getByVersion'),
	'builds.latestForBranch': appveyorSchemaEntry('builds.latestForBranch'),
	'builds.list': appveyorSchemaEntry('builds.list'),
	'builds.rerun': appveyorSchemaEntry('builds.rerun'),
	'builds.start': appveyorSchemaEntry('builds.start'),
	'deployments.cancel': appveyorSchemaEntry('deployments.cancel'),
	'deployments.get': appveyorSchemaEntry('deployments.get'),
	'deployments.listForEnvironment': appveyorSchemaEntry(
		'deployments.listForEnvironment',
	),
	'deployments.listForProject': appveyorSchemaEntry(
		'deployments.listForProject',
	),
	'environments.list': appveyorSchemaEntry('environments.list'),
	'projects.clearBuildCache': appveyorSchemaEntry('projects.clearBuildCache'),
	'projects.get': appveyorSchemaEntry('projects.get'),
	'projects.list': appveyorSchemaEntry('projects.list'),
	'projects.setNextBuildNumber': appveyorSchemaEntry(
		'projects.setNextBuildNumber',
	),
	'roles.list': appveyorSchemaEntry('roles.list'),
} satisfies RequiredPluginEndpointSchemas<typeof appveyorEndpointsNested>;

export const appveyorEndpointMeta = {
	'builds.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a queued or running build by project and build version.',
	},
	'builds.delete': {
		riskLevel: 'destructive',
		description:
			'Delete one build by numeric ID and remove its record from build history.',
	},
	'builds.getByVersion': {
		riskLevel: 'read',
		description: 'Read one build and its project by the build version.',
	},
	'builds.latestForBranch': {
		riskLevel: 'read',
		description: 'Read the most recent build for one project branch.',
	},
	'builds.list': {
		riskLevel: 'read',
		description:
			'List recent project builds. Provide startBuildId to continue before the last build in the previous page.',
	},
	'builds.rerun': {
		riskLevel: 'destructive',
		description:
			'Re-run an existing build. Set reRunIncomplete to true to retry only failed and cancelled jobs.',
	},
	'builds.start': {
		riskLevel: 'destructive',
		description:
			'Queue a build of the latest commit of an existing project branch. The project uses its configured build and deployment steps.',
	},
	'deployments.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an in-progress deployment by its deployment ID.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description: 'Read one deployment and its project by deployment ID.',
	},
	'deployments.listForEnvironment': {
		riskLevel: 'read',
		description:
			'Read deployments for one environment together with metadata for their projects.',
	},
	'deployments.listForProject': {
		riskLevel: 'read',
		description:
			'List recent deployments for a project. Pass the last deployment ID to read earlier entries.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'List deployment environments with their names, providers and timestamps.',
	},
	'projects.clearBuildCache': {
		riskLevel: 'destructive',
		description:
			'Delete cached build dependencies for one project. Future jobs must fetch or rebuild them.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Read one CI project and its most recent build.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List CI projects in the account with their repository and build metadata.',
	},
	'projects.setNextBuildNumber': {
		riskLevel: 'destructive',
		description:
			'Set the number AppVeyor will assign to the next build of an existing project.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'Read account role names and their system-role flags.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof appveyorEndpointsNested>;
