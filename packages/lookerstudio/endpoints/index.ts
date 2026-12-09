// Generated from the Google REST reference.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	assets: {
		delete: createEndpoint('assets.delete'),
		previewPurge: createEndpoint('assets.previewPurge'),
		purge: createEndpoint('assets.purge'),
		search: createEndpoint('assets.search'),
		undelete: createEndpoint('assets.undelete'),
	},
	permissions: {
		addMembers: createEndpoint('permissions.addMembers'),
		get: createEndpoint('permissions.get'),
		patch: createEndpoint('permissions.patch'),
		revokeMembers: createEndpoint('permissions.revokeMembers'),
	},
} as const;

export const endpointMeta = {
	'assets.delete': metaFor('assets.delete'),
	'assets.previewPurge': metaFor('assets.previewPurge'),
	'assets.purge': metaFor('assets.purge'),
	'assets.search': metaFor('assets.search'),
	'assets.undelete': metaFor('assets.undelete'),
	'permissions.addMembers': metaFor('permissions.addMembers'),
	'permissions.get': metaFor('permissions.get'),
	'permissions.patch': metaFor('permissions.patch'),
	'permissions.revokeMembers': metaFor('permissions.revokeMembers'),
} as const;
