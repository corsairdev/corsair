// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	forms: {
		batchUpdate: createEndpoint('forms.batchUpdate'),
		create: createEndpoint('forms.create'),
		get: createEndpoint('forms.get'),
		setPublishSettings: createEndpoint('forms.setPublishSettings'),
	},
	responses: {
		get: createEndpoint('responses.get'),
		list: createEndpoint('responses.list'),
	},
	watches: {
		create: createEndpoint('watches.create'),
		delete: createEndpoint('watches.delete'),
		list: createEndpoint('watches.list'),
		renew: createEndpoint('watches.renew'),
	},
} as const;

export const endpointMeta = {
	'forms.batchUpdate': metaFor('forms.batchUpdate'),
	'forms.create': metaFor('forms.create'),
	'forms.get': metaFor('forms.get'),
	'forms.setPublishSettings': metaFor('forms.setPublishSettings'),
	'responses.get': metaFor('responses.get'),
	'responses.list': metaFor('responses.list'),
	'watches.create': metaFor('watches.create'),
	'watches.delete': metaFor('watches.delete'),
	'watches.list': metaFor('watches.list'),
	'watches.renew': metaFor('watches.renew'),
} as const;
