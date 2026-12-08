// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	webResource: {
		create: createEndpoint('webResource.create'),
		delete: createEndpoint('webResource.delete'),
		get: createEndpoint('webResource.get'),
		getToken: createEndpoint('webResource.getToken'),
		list: createEndpoint('webResource.list'),
		patch: createEndpoint('webResource.patch'),
		update: createEndpoint('webResource.update'),
	},
} as const;

export const endpointMeta = {
	'webResource.create': metaFor('webResource.create'),
	'webResource.delete': metaFor('webResource.delete'),
	'webResource.get': metaFor('webResource.get'),
	'webResource.getToken': metaFor('webResource.getToken'),
	'webResource.list': metaFor('webResource.list'),
	'webResource.patch': metaFor('webResource.patch'),
	'webResource.update': metaFor('webResource.update'),
} as const;
