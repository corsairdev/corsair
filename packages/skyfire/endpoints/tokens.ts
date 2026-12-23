import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint, safePathSegment } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const create: SkyfireEndpoints['tokensCreate'] = createSkyfireEndpoint({
	operation: 'skyfire.tokens.create',
	method: 'POST',
	path: '/api/v1/tokens',
	inputSchema: SkyfireEndpointInputSchemas.tokensCreate,
	outputSchema: SkyfireEndpointOutputSchemas.tokensCreate,
	body: (parsed) => parsed,
});

export const charge: SkyfireEndpoints['tokensCharge'] = createSkyfireEndpoint({
	operation: 'skyfire.tokens.charge',
	method: 'POST',
	path: '/api/v1/tokens/charge',
	inputSchema: SkyfireEndpointInputSchemas.tokensCharge,
	outputSchema: SkyfireEndpointOutputSchemas.tokensCharge,
	body: (parsed) => parsed,
});

export const introspect: SkyfireEndpoints['tokensIntrospect'] =
	createSkyfireEndpoint({
		operation: 'skyfire.tokens.introspect',
		method: 'POST',
		path: '/api/v1/tokens/introspect',
		inputSchema: SkyfireEndpointInputSchemas.tokensIntrospect,
		outputSchema: SkyfireEndpointOutputSchemas.tokensIntrospect,
		body: (parsed) => parsed,
	});

export const getCharges: SkyfireEndpoints['tokensGetCharges'] =
	createSkyfireEndpoint({
		operation: 'skyfire.tokens.getCharges',
		method: 'GET',
		path: (parsed) =>
			`/api/v1/tokens/${safePathSegment(parsed.tokenId)}/charges`,
		inputSchema: SkyfireEndpointInputSchemas.tokensGetCharges,
		outputSchema: SkyfireEndpointOutputSchemas.tokensGetCharges,
		query: ({ size, pageCursor }) => ({ size, pageCursor }),
	});
