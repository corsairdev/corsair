// Generated with endpoints/operation-types.ts from Autodesk's OpenAPI spec:
// one entry per operation in autodesk-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { autodeskSchemaEntry } from './openapi-schema';
import { createAutodeskOperation as op } from './operations';

export const autodeskEndpointsNested = {
	folders: {
		create: op('folders.create'),
		get: op('folders.get'),
		getParent: op('folders.getParent'),
		listContents: op('folders.listContents'),
		listTopLevel: op('folders.listTopLevel'),
		rename: op('folders.rename'),
		searchContents: op('folders.searchContents'),
	},
	hubs: {
		get: op('hubs.get'),
		list: op('hubs.list'),
	},
	items: {
		get: op('items.get'),
		getParent: op('items.getParent'),
		rename: op('items.rename'),
	},
	projects: {
		get: op('projects.get'),
		getHub: op('projects.getHub'),
		list: op('projects.list'),
	},
	versions: {
		get: op('versions.get'),
		getItem: op('versions.getItem'),
		getTip: op('versions.getTip'),
		list: op('versions.list'),
	},
} as const;

export const autodeskEndpointSchemas = {
	'folders.create': autodeskSchemaEntry('folders.create'),
	'folders.get': autodeskSchemaEntry('folders.get'),
	'folders.getParent': autodeskSchemaEntry('folders.getParent'),
	'folders.listContents': autodeskSchemaEntry('folders.listContents'),
	'folders.listTopLevel': autodeskSchemaEntry('folders.listTopLevel'),
	'folders.rename': autodeskSchemaEntry('folders.rename'),
	'folders.searchContents': autodeskSchemaEntry('folders.searchContents'),
	'hubs.get': autodeskSchemaEntry('hubs.get'),
	'hubs.list': autodeskSchemaEntry('hubs.list'),
	'items.get': autodeskSchemaEntry('items.get'),
	'items.getParent': autodeskSchemaEntry('items.getParent'),
	'items.rename': autodeskSchemaEntry('items.rename'),
	'projects.get': autodeskSchemaEntry('projects.get'),
	'projects.getHub': autodeskSchemaEntry('projects.getHub'),
	'projects.list': autodeskSchemaEntry('projects.list'),
	'versions.get': autodeskSchemaEntry('versions.get'),
	'versions.getItem': autodeskSchemaEntry('versions.getItem'),
	'versions.getTip': autodeskSchemaEntry('versions.getTip'),
	'versions.list': autodeskSchemaEntry('versions.list'),
} satisfies RequiredPluginEndpointSchemas<typeof autodeskEndpointsNested>;

export const autodeskEndpointMeta = {
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create an APS folder under a specified parent. Supply the folder extension type for the hub.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Read the metadata and parent reference of an APS folder.',
	},
	'folders.getParent': {
		riskLevel: 'read',
		description: 'Read the immediate parent of an APS folder.',
	},
	'folders.listContents': {
		riskLevel: 'read',
		description:
			'List the folders and items in a folder with numbered pagination excluding hidden rows by default.',
	},
	'folders.listTopLevel': {
		riskLevel: 'read',
		description: 'List top-level folders visible in a project.',
	},
	'folders.rename': {
		riskLevel: 'write',
		description:
			'Rename an existing APS folder without changing its parent or visibility.',
	},
	'folders.searchContents': {
		riskLevel: 'read',
		description:
			'List item versions within the folder and its descendants, using the provider page number.',
	},
	'hubs.get': {
		riskLevel: 'read',
		description: 'Read one hub name, region and type.',
	},
	'hubs.list': {
		riskLevel: 'read',
		description: 'List APS hubs the connected user can access.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Read an APS item with references to its parent folder and tip version.',
	},
	'items.getParent': {
		riskLevel: 'read',
		description: 'Read the parent folder containing an item.',
	},
	'items.rename': {
		riskLevel: 'write',
		description:
			'Rename an item in a hub that supports updating display names, such as Fusion Team.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Read the project name and root folder reference in one hub.',
	},
	'projects.getHub': {
		riskLevel: 'read',
		description: 'Read the hub associated with an APS project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List accessible projects in one hub with numbered pagination.',
	},
	'versions.get': {
		riskLevel: 'read',
		description:
			'Get one version by version URN, including file type, size and modification time.',
	},
	'versions.getItem': {
		riskLevel: 'read',
		description: 'Read the item that owns a version.',
	},
	'versions.getTip': {
		riskLevel: 'read',
		description: 'Read the current version of an item.',
	},
	'versions.list': {
		riskLevel: 'read',
		description: 'List version metadata for an item with numbered pagination.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof autodeskEndpointsNested>;
