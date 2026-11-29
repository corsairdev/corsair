import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const reactions = {
	list: createOutlineEndpoint({
		key: 'reactions.list',
		path: '/reactions.list',
		inputSchema: OutlineEndpointInputSchemas.reactionsList,
		outputSchema: OutlineEndpointOutputSchemas.reactionsList,
		hasRequestBody: true,
	}),
} as const;
