// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	activity: {
		query: createEndpoint('activity.query'),
	},
} as const;

export const endpointMeta = {
	'activity.query': metaFor('activity.query'),
} as const;
