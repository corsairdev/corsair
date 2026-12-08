// Generated with endpoints/operation-types.ts from Pinata's OpenAPI spec:
// one entry per operation in pinata-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pinataSchemaEntry } from './openapi-schema';
import { createPinataOperation as op } from './operations';

export const pinataEndpointsNested = {
	files: {
		createDownloadUrl: op('files.createDownloadUrl'),
		createUploadUrl: op('files.createUploadUrl'),
		delete: op('files.delete'),
		get: op('files.get'),
		list: op('files.list'),
		update: op('files.update'),
		upload: op('files.upload'),
		getUploadLimits: op('files.getUploadLimits'),
	},
	gatewayAnalytics: {
		getTimeSeries: op('gatewayAnalytics.getTimeSeries'),
		listTop: op('gatewayAnalytics.listTop'),
	},
	gatewayDomains: {
		checkAvailability: op('gatewayDomains.checkAvailability'),
		create: op('gatewayDomains.create'),
		delete: op('gatewayDomains.delete'),
		get: op('gatewayDomains.get'),
	},
	gatewayKeys: {
		create: op('gatewayKeys.create'),
		revoke: op('gatewayKeys.revoke'),
	},
	gatewayPlugins: {
		getMarketplace: op('gatewayPlugins.getMarketplace'),
		install: op('gatewayPlugins.install'),
		list: op('gatewayPlugins.list'),
		listInstalled: op('gatewayPlugins.listInstalled'),
		listMarketplace: op('gatewayPlugins.listMarketplace'),
		uninstall: op('gatewayPlugins.uninstall'),
	},
	gatewayRestrictions: {
		addHost: op('gatewayRestrictions.addHost'),
		addIp: op('gatewayRestrictions.addIp'),
		removeHost: op('gatewayRestrictions.removeHost'),
		removeIp: op('gatewayRestrictions.removeIp'),
	},
	gateways: {
		create: op('gateways.create'),
		delete: op('gateways.delete'),
		get: op('gateways.get'),
		list: op('gateways.list'),
	},
	groups: {
		addFile: op('groups.addFile'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		removeFile: op('groups.removeFile'),
		update: op('groups.update'),
	},
	keys: {
		create: op('keys.create'),
		list: op('keys.list'),
		revoke: op('keys.revoke'),
	},
	pins: {
		cancel: op('pins.cancel'),
		create: op('pins.create'),
		list: op('pins.list'),
	},
	signatures: {
		create: op('signatures.create'),
		delete: op('signatures.delete'),
		get: op('signatures.get'),
	},
	swaps: {
		create: op('swaps.create'),
		delete: op('swaps.delete'),
		listHistory: op('swaps.listHistory'),
	},
	vectors: {
		create: op('vectors.create'),
		delete: op('vectors.delete'),
		search: op('vectors.search'),
	},
} as const;

export const pinataEndpointSchemas = {
	'files.createDownloadUrl': pinataSchemaEntry('files.createDownloadUrl'),
	'files.createUploadUrl': pinataSchemaEntry('files.createUploadUrl'),
	'files.delete': pinataSchemaEntry('files.delete'),
	'files.get': pinataSchemaEntry('files.get'),
	'files.list': pinataSchemaEntry('files.list'),
	'files.update': pinataSchemaEntry('files.update'),
	'files.upload': pinataSchemaEntry('files.upload'),
	'files.getUploadLimits': pinataSchemaEntry('files.getUploadLimits'),
	'gatewayAnalytics.getTimeSeries': pinataSchemaEntry(
		'gatewayAnalytics.getTimeSeries',
	),
	'gatewayAnalytics.listTop': pinataSchemaEntry('gatewayAnalytics.listTop'),
	'gatewayDomains.checkAvailability': pinataSchemaEntry(
		'gatewayDomains.checkAvailability',
	),
	'gatewayDomains.create': pinataSchemaEntry('gatewayDomains.create'),
	'gatewayDomains.delete': pinataSchemaEntry('gatewayDomains.delete'),
	'gatewayDomains.get': pinataSchemaEntry('gatewayDomains.get'),
	'gatewayKeys.create': pinataSchemaEntry('gatewayKeys.create'),
	'gatewayKeys.revoke': pinataSchemaEntry('gatewayKeys.revoke'),
	'gatewayPlugins.getMarketplace': pinataSchemaEntry(
		'gatewayPlugins.getMarketplace',
	),
	'gatewayPlugins.install': pinataSchemaEntry('gatewayPlugins.install'),
	'gatewayPlugins.list': pinataSchemaEntry('gatewayPlugins.list'),
	'gatewayPlugins.listInstalled': pinataSchemaEntry(
		'gatewayPlugins.listInstalled',
	),
	'gatewayPlugins.listMarketplace': pinataSchemaEntry(
		'gatewayPlugins.listMarketplace',
	),
	'gatewayPlugins.uninstall': pinataSchemaEntry('gatewayPlugins.uninstall'),
	'gatewayRestrictions.addHost': pinataSchemaEntry(
		'gatewayRestrictions.addHost',
	),
	'gatewayRestrictions.addIp': pinataSchemaEntry('gatewayRestrictions.addIp'),
	'gatewayRestrictions.removeHost': pinataSchemaEntry(
		'gatewayRestrictions.removeHost',
	),
	'gatewayRestrictions.removeIp': pinataSchemaEntry(
		'gatewayRestrictions.removeIp',
	),
	'gateways.create': pinataSchemaEntry('gateways.create'),
	'gateways.delete': pinataSchemaEntry('gateways.delete'),
	'gateways.get': pinataSchemaEntry('gateways.get'),
	'gateways.list': pinataSchemaEntry('gateways.list'),
	'groups.addFile': pinataSchemaEntry('groups.addFile'),
	'groups.create': pinataSchemaEntry('groups.create'),
	'groups.delete': pinataSchemaEntry('groups.delete'),
	'groups.get': pinataSchemaEntry('groups.get'),
	'groups.list': pinataSchemaEntry('groups.list'),
	'groups.removeFile': pinataSchemaEntry('groups.removeFile'),
	'groups.update': pinataSchemaEntry('groups.update'),
	'keys.create': pinataSchemaEntry('keys.create'),
	'keys.list': pinataSchemaEntry('keys.list'),
	'keys.revoke': pinataSchemaEntry('keys.revoke'),
	'pins.cancel': pinataSchemaEntry('pins.cancel'),
	'pins.create': pinataSchemaEntry('pins.create'),
	'pins.list': pinataSchemaEntry('pins.list'),
	'signatures.create': pinataSchemaEntry('signatures.create'),
	'signatures.delete': pinataSchemaEntry('signatures.delete'),
	'signatures.get': pinataSchemaEntry('signatures.get'),
	'swaps.create': pinataSchemaEntry('swaps.create'),
	'swaps.delete': pinataSchemaEntry('swaps.delete'),
	'swaps.listHistory': pinataSchemaEntry('swaps.listHistory'),
	'vectors.create': pinataSchemaEntry('vectors.create'),
	'vectors.delete': pinataSchemaEntry('vectors.delete'),
	'vectors.search': pinataSchemaEntry('vectors.search'),
} satisfies RequiredPluginEndpointSchemas<typeof pinataEndpointsNested>;

export const pinataEndpointMeta = {
	'files.createDownloadUrl': {
		riskLevel: 'destructive',
		description: 'Create Download Link.',
	},
	'files.createUploadUrl': {
		riskLevel: 'destructive',
		description: 'Create Signed Upload URL.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Delete File by ID from Pinata.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get File by ID from Pinata.',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List Files from Pinata.',
	},
	'files.update': {
		riskLevel: 'write',
		description: 'Update File from Pinata.',
	},
	'files.upload': {
		riskLevel: 'write',
		description: 'Upload a File from Pinata.',
	},
	'files.getUploadLimits': {
		riskLevel: 'read',
		description: 'Get file upload limits for the connected workspace.',
	},
	'gatewayAnalytics.getTimeSeries': {
		riskLevel: 'read',
		description: 'Time Interval Gateway Analytics.',
	},
	'gatewayAnalytics.listTop': {
		riskLevel: 'read',
		description: 'Top Gateway Analytics.',
	},
	'gatewayDomains.checkAvailability': {
		riskLevel: 'read',
		description: 'Gateway Domain Available.',
	},
	'gatewayDomains.create': {
		riskLevel: 'write',
		description: 'Create Custom Domain for Gateway.',
	},
	'gatewayDomains.delete': {
		riskLevel: 'destructive',
		description: 'Delete Gateway Custom Domain.',
	},
	'gatewayDomains.get': {
		riskLevel: 'read',
		description: 'Gateway Custom Domain Details.',
	},
	'gatewayKeys.create': {
		riskLevel: 'destructive',
		description: 'Create Gateway Key Restriction.',
	},
	'gatewayKeys.revoke': {
		riskLevel: 'destructive',
		description: '`org:gateways:write`.',
	},
	'gatewayPlugins.getMarketplace': {
		riskLevel: 'read',
		description: 'Get Marketplace Plugin Details.',
	},
	'gatewayPlugins.install': {
		riskLevel: 'destructive',
		description: 'Install Gateway Plugin.',
	},
	'gatewayPlugins.list': {
		riskLevel: 'read',
		description: 'List Gateway Plugins.',
	},
	'gatewayPlugins.listInstalled': {
		riskLevel: 'read',
		description: 'List Installed Plugins for Gateway.',
	},
	'gatewayPlugins.listMarketplace': {
		riskLevel: 'read',
		description: 'List Marketplace Plugins.',
	},
	'gatewayPlugins.uninstall': {
		riskLevel: 'destructive',
		description: 'Uninstall Gateway Plugin.',
	},
	'gatewayRestrictions.addHost': {
		riskLevel: 'write',
		description: 'Create Gateway Host Origin Restriction.',
	},
	'gatewayRestrictions.addIp': {
		riskLevel: 'write',
		description: 'Create Gateway IP Address Restriction.',
	},
	'gatewayRestrictions.removeHost': {
		riskLevel: 'destructive',
		description: 'Revoke Host Origin Restriction.',
	},
	'gatewayRestrictions.removeIp': {
		riskLevel: 'destructive',
		description: 'Revoke IP Address Restricton.',
	},
	'gateways.create': {
		riskLevel: 'destructive',
		description: '`org:gateways:write`.',
	},
	'gateways.delete': {
		riskLevel: 'destructive',
		description: '`org:gateways:write`.',
	},
	'gateways.get': {
		riskLevel: 'read',
		description: 'Gateway Details from Pinata.',
	},
	'gateways.list': {
		riskLevel: 'read',
		description: 'List Gateways from Pinata.',
	},
	'groups.addFile': {
		riskLevel: 'write',
		description: 'Add File To Group from Pinata.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create Group from Pinata.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Delete Group from Pinata.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get Group from Pinata.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List Groups from Pinata.',
	},
	'groups.removeFile': {
		riskLevel: 'destructive',
		description: 'Remove File From Group.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update Group from Pinata.',
	},
	'keys.create': {
		riskLevel: 'destructive',
		description: 'Create API Key from Pinata.',
	},
	'keys.list': {
		riskLevel: 'read',
		description: 'List API Keys from Pinata.',
	},
	'keys.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke API Key from Pinata.',
	},
	'pins.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Request from Pinata.',
	},
	'pins.create': {
		riskLevel: 'write',
		description: 'Pin by CID from Pinata.',
	},
	'pins.list': {
		riskLevel: 'read',
		description: 'Query Pin Requests from Pinata.',
	},
	'signatures.create': {
		riskLevel: 'write',
		description: 'Add Signature to CId.',
	},
	'signatures.delete': {
		riskLevel: 'destructive',
		description: 'Remove Signature from CID.',
	},
	'signatures.get': {
		riskLevel: 'read',
		description: 'Get Signature for a CID.',
	},
	'swaps.create': {
		riskLevel: 'destructive',
		description: 'Add Swap from Pinata.',
	},
	'swaps.delete': {
		riskLevel: 'destructive',
		description: 'Remove Swap from Pinata.',
	},
	'swaps.listHistory': {
		riskLevel: 'read',
		description: 'Get Swap History from Pinata.',
	},
	'vectors.create': {
		riskLevel: 'destructive',
		description: 'Vectorize a File from Pinata.',
	},
	'vectors.delete': {
		riskLevel: 'destructive',
		description: 'Delete File Vectors from Pinata.',
	},
	'vectors.search': {
		riskLevel: 'read',
		description: 'Query File Vectors from Pinata.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pinataEndpointsNested>;
