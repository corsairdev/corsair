import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const events = {
	list: createOutlineEndpoint({
		key: 'events.list',
		path: '/events.list',
		inputSchema: OutlineEndpointInputSchemas.eventsList,
		outputSchema: OutlineEndpointOutputSchemas.eventsList,
		hasRequestBody: true,
	}),
} as const;
