import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const views = {
	list: createOutlineEndpoint({
		key: 'views.list',
		path: '/views.list',
		inputSchema: OutlineEndpointInputSchemas.viewsList,
		outputSchema: OutlineEndpointOutputSchemas.viewsList,
		hasRequestBody: true,
	}),
} as const;
