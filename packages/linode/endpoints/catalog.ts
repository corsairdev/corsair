// Generated with endpoints/operation-types.ts from Linode's OpenAPI spec:
// one entry per operation in linode-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { linodeSchemaEntry } from './openapi-schema';
import { createLinodeOperation as op } from './operations';

export const linodeEndpointsNested = {
	disks: {
		get: op('disks.get'),
		list: op('disks.list'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	images: {
		get: op('images.get'),
		list: op('images.list'),
	},
	instances: {
		delete: op('instances.delete'),
		get: op('instances.get'),
		list: op('instances.list'),
		listVolumes: op('instances.listVolumes'),
		rename: op('instances.rename'),
	},
	plans: {
		get: op('plans.get'),
		list: op('plans.list'),
	},
	regions: {
		get: op('regions.get'),
		list: op('regions.list'),
	},
	tags: {
		delete: op('tags.delete'),
		list: op('tags.list'),
	},
	volumes: {
		attach: op('volumes.attach'),
		delete: op('volumes.delete'),
		detach: op('volumes.detach'),
		get: op('volumes.get'),
		list: op('volumes.list'),
		rename: op('volumes.rename'),
		resize: op('volumes.resize'),
	},
} as const;

export const linodeEndpointSchemas = {
	'disks.get': linodeSchemaEntry('disks.get'),
	'disks.list': linodeSchemaEntry('disks.list'),
	'events.get': linodeSchemaEntry('events.get'),
	'events.list': linodeSchemaEntry('events.list'),
	'images.get': linodeSchemaEntry('images.get'),
	'images.list': linodeSchemaEntry('images.list'),
	'instances.delete': linodeSchemaEntry('instances.delete'),
	'instances.get': linodeSchemaEntry('instances.get'),
	'instances.list': linodeSchemaEntry('instances.list'),
	'instances.listVolumes': linodeSchemaEntry('instances.listVolumes'),
	'instances.rename': linodeSchemaEntry('instances.rename'),
	'plans.get': linodeSchemaEntry('plans.get'),
	'plans.list': linodeSchemaEntry('plans.list'),
	'regions.get': linodeSchemaEntry('regions.get'),
	'regions.list': linodeSchemaEntry('regions.list'),
	'tags.delete': linodeSchemaEntry('tags.delete'),
	'tags.list': linodeSchemaEntry('tags.list'),
	'volumes.attach': linodeSchemaEntry('volumes.attach'),
	'volumes.delete': linodeSchemaEntry('volumes.delete'),
	'volumes.detach': linodeSchemaEntry('volumes.detach'),
	'volumes.get': linodeSchemaEntry('volumes.get'),
	'volumes.list': linodeSchemaEntry('volumes.list'),
	'volumes.rename': linodeSchemaEntry('volumes.rename'),
	'volumes.resize': linodeSchemaEntry('volumes.resize'),
} satisfies RequiredPluginEndpointSchemas<typeof linodeEndpointsNested>;

export const linodeEndpointMeta = {
	'disks.get': {
		riskLevel: 'read',
		description:
			'Read the capacity, filesystem and state of one instance disk.',
	},
	'disks.list': {
		riskLevel: 'read',
		description:
			'List an instance’s disks, including filesystem, status and capacity.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Read one account event by ID and check its current state.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List account event states and their resource identifiers. Page and page_size select additional records.',
	},
	'images.get': {
		riskLevel: 'read',
		description:
			'Read one image’s metadata, status and size using its namespaced ID.',
	},
	'images.list': {
		riskLevel: 'read',
		description:
			'List images available to this account. The result is paginated.',
	},
	'instances.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a compute instance and its attached disks and configurations.',
	},
	'instances.get': {
		riskLevel: 'read',
		description:
			'Get one compute instance and its status, region, plan and resource specifications.',
	},
	'instances.list': {
		riskLevel: 'read',
		description:
			'List compute instances in the account with plan, state and region. Fetch additional rows with page and page_size.',
	},
	'instances.listVolumes': {
		riskLevel: 'read',
		description: 'List Block Storage volumes attached to one instance.',
	},
	'instances.rename': {
		riskLevel: 'write',
		description: 'Change the display label of one compute instance.',
	},
	'plans.get': {
		riskLevel: 'read',
		description: 'Get a compute plan specification and its current prices.',
	},
	'plans.list': {
		riskLevel: 'read',
		description:
			'List plan specifications and current pricing. Use page and page_size for pagination.',
	},
	'regions.get': {
		riskLevel: 'read',
		description: 'Get one compute region and its supported cloud services.',
	},
	'regions.list': {
		riskLevel: 'read',
		description:
			'List compute regions and their available service capabilities.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Remove a tag from the account and all resources that use it.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List tag labels associated with resources in the current account.',
	},
	'volumes.attach': {
		riskLevel: 'destructive',
		description:
			'Attach a volume to a Linode. Choose a boot configuration or use the device’s last configuration.',
	},
	'volumes.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete an existing Block Storage volume and its contents.',
	},
	'volumes.detach': {
		riskLevel: 'destructive',
		description:
			'Detach a volume from its Linode. Applications using the volume can lose access.',
	},
	'volumes.get': {
		riskLevel: 'read',
		description: 'Read a volume’s size, region, label, attachment and status.',
	},
	'volumes.list': {
		riskLevel: 'read',
		description:
			'List Block Storage volumes with page and page_size pagination.',
	},
	'volumes.rename': {
		riskLevel: 'write',
		description:
			'Change the display label for an existing Block Storage volume.',
	},
	'volumes.resize': {
		riskLevel: 'destructive',
		description:
			'Grow a volume to the requested size in GiB. A larger volume changes storage charges.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof linodeEndpointsNested>;
