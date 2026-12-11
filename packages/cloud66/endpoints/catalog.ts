// Generated with endpoints/operation-types.ts from Cloud66's OpenAPI spec:
// one entry per operation in cloud66-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cloud66SchemaEntry } from './openapi-schema';
import { createCloud66Operation as op } from './operations';

export const cloud66EndpointsNested = {
	account: {
		get: op('account.get'),
		list: op('account.list'),
		verify: op('account.verify'),
	},
	backups: {
		create: op('backups.create'),
		get: op('backups.get'),
		list: op('backups.list'),
	},
	certificates: {
		list: op('certificates.list'),
	},
	clouds: {
		get: op('clouds.get'),
		list: op('clouds.list'),
	},
	clusters: {
		get: op('clusters.get'),
		list: op('clusters.list'),
	},
	deployments: {
		cancel: op('deployments.cancel'),
		get: op('deployments.get'),
		list: op('deployments.list'),
		start: op('deployments.start'),
	},
	jobs: {
		list: op('jobs.list'),
	},
	serverGroups: {
		list: op('serverGroups.list'),
	},
	servers: {
		get: op('servers.get'),
		list: op('servers.list'),
		reboot: op('servers.reboot'),
	},
	services: {
		list: op('services.list'),
	},
	stackActions: {
		get: op('stackActions.get'),
		list: op('stackActions.list'),
	},
	stacks: {
		get: op('stacks.get'),
		list: op('stacks.list'),
		reboot: op('stacks.reboot'),
	},
	tags: {
		deleteAll: op('tags.deleteAll'),
		list: op('tags.list'),
		replace: op('tags.replace'),
		update: op('tags.update'),
	},
	variants: {
		delete: op('variants.delete'),
		list: op('variants.list'),
	},
} as const;

export const cloud66EndpointSchemas = {
	'account.get': cloud66SchemaEntry('account.get'),
	'account.list': cloud66SchemaEntry('account.list'),
	'account.verify': cloud66SchemaEntry('account.verify'),
	'backups.create': cloud66SchemaEntry('backups.create'),
	'backups.get': cloud66SchemaEntry('backups.get'),
	'backups.list': cloud66SchemaEntry('backups.list'),
	'certificates.list': cloud66SchemaEntry('certificates.list'),
	'clouds.get': cloud66SchemaEntry('clouds.get'),
	'clouds.list': cloud66SchemaEntry('clouds.list'),
	'clusters.get': cloud66SchemaEntry('clusters.get'),
	'clusters.list': cloud66SchemaEntry('clusters.list'),
	'deployments.cancel': cloud66SchemaEntry('deployments.cancel'),
	'deployments.get': cloud66SchemaEntry('deployments.get'),
	'deployments.list': cloud66SchemaEntry('deployments.list'),
	'deployments.start': cloud66SchemaEntry('deployments.start'),
	'jobs.list': cloud66SchemaEntry('jobs.list'),
	'serverGroups.list': cloud66SchemaEntry('serverGroups.list'),
	'servers.get': cloud66SchemaEntry('servers.get'),
	'servers.list': cloud66SchemaEntry('servers.list'),
	'servers.reboot': cloud66SchemaEntry('servers.reboot'),
	'services.list': cloud66SchemaEntry('services.list'),
	'stackActions.get': cloud66SchemaEntry('stackActions.get'),
	'stackActions.list': cloud66SchemaEntry('stackActions.list'),
	'stacks.get': cloud66SchemaEntry('stacks.get'),
	'stacks.list': cloud66SchemaEntry('stacks.list'),
	'stacks.reboot': cloud66SchemaEntry('stacks.reboot'),
	'tags.deleteAll': cloud66SchemaEntry('tags.deleteAll'),
	'tags.list': cloud66SchemaEntry('tags.list'),
	'tags.replace': cloud66SchemaEntry('tags.replace'),
	'tags.update': cloud66SchemaEntry('tags.update'),
	'variants.delete': cloud66SchemaEntry('variants.delete'),
	'variants.list': cloud66SchemaEntry('variants.list'),
} satisfies RequiredPluginEndpointSchemas<typeof cloud66EndpointsNested>;

export const cloud66EndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get Account through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'account.list': {
		riskLevel: 'read',
		description:
			'List Accounts through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'account.verify': {
		riskLevel: 'read',
		description:
			'Test the bearer token and read the ID of its authenticated user and account.',
	},
	'backups.create': {
		riskLevel: 'destructive',
		description:
			'Schedule a database backup task. The schedule and retention settings affect ongoing storage usage.',
	},
	'backups.get': {
		riskLevel: 'read',
		description:
			'Get Backup through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'backups.list': {
		riskLevel: 'read',
		description:
			'List Backups through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'certificates.list': {
		riskLevel: 'read',
		description:
			'SSL Certificates through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'clouds.get': {
		riskLevel: 'read',
		description:
			'Get Cloud through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'clouds.list': {
		riskLevel: 'read',
		description:
			'List Clouds through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'clusters.get': {
		riskLevel: 'read',
		description:
			'Get Cluster through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'clusters.list': {
		riskLevel: 'read',
		description:
			'List Clusters through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'deployments.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an existing Cloud 66 deployment for one stack.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description:
			'Get Deployment through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'deployments.list': {
		riskLevel: 'read',
		description:
			'List Deployments through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'deployments.start': {
		riskLevel: 'destructive',
		description:
			'Schedule a deployment using a Git reference, deployment profile or service names. This can change the running application.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'List Jobs through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'serverGroups.list': {
		riskLevel: 'read',
		description:
			'List Server Groups through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'servers.get': {
		riskLevel: 'read',
		description:
			'Get Server through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'servers.list': {
		riskLevel: 'read',
		description:
			'List Servers through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'servers.reboot': {
		riskLevel: 'destructive',
		description:
			'Reboot one server and interrupt services running on it until it restarts.',
	},
	'services.list': {
		riskLevel: 'read',
		description:
			'List Services through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'stackActions.get': {
		riskLevel: 'read',
		description:
			'Get Stack Action through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'stackActions.list': {
		riskLevel: 'read',
		description:
			'Stack Actions List through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'stacks.get': {
		riskLevel: 'read',
		description:
			'Get Stack through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'stacks.list': {
		riskLevel: 'read',
		description:
			'List accessible stacks. Follow pagination.next with the page input to continue.',
	},
	'stacks.reboot': {
		riskLevel: 'destructive',
		description:
			'Reboot a stack’s servers in parallel or serial order. Use the group input to target a specific server group.',
	},
	'tags.deleteAll': {
		riskLevel: 'destructive',
		description:
			'Remove all tags attached to the specified server or load balancer.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List Tags through the authorised Cloud 66 account. The response includes pagination metadata.',
	},
	'tags.replace': {
		riskLevel: 'destructive',
		description:
			'Replace all tags on a server or load balancer with the supplied tag list.',
	},
	'tags.update': {
		riskLevel: 'destructive',
		description:
			'Apply tag deletions and additions to one server or load balancer.',
	},
	'variants.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Preview Variant through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
	'variants.list': {
		riskLevel: 'read',
		description:
			'List Application Variants through the authorised Cloud 66 account. The response carries the resource metadata.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cloud66EndpointsNested>;
