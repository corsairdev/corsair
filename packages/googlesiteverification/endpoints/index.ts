// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	webResource: {
		delete: createEndpoint('webResource.delete'),
		get: createEndpoint('webResource.get'),
		getToken: createEndpoint('webResource.getToken'),
		insert: createEndpoint('webResource.insert'),
		list: createEndpoint('webResource.list'),
		patch: createEndpoint('webResource.patch'),
		update: createEndpoint('webResource.update'),
	},
} as const;

export const endpointMeta = {
	'webResource.delete': metaFor('webResource.delete'),
	'webResource.get': metaFor('webResource.get'),
	'webResource.getToken': metaFor('webResource.getToken'),
	'webResource.insert': metaFor('webResource.insert'),
	'webResource.list': metaFor('webResource.list'),
	'webResource.patch': metaFor('webResource.patch'),
	'webResource.update': metaFor('webResource.update'),
} as const;
