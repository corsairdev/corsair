import { logEventFromContext } from 'corsair/core';
import type { DialMyCallsEndpoints } from '..';
import type { DialMyCallsEndpointOutputs } from './types';
import { makeDialMyCallsRequest } from '../client';

export const get: DialMyCallsEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeDialMyCallsRequest<DialMyCallsEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'dialmycalls.example.get', { ...input }, 'completed');
	return response;
};
