import { logEventFromContext } from 'corsair/core';
import type { L2sEndpoints } from '..';
import { makeL2sRequest } from '../client';
import type { L2sEndpointOutputs } from './types';

export const get: L2sEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeL2sRequest<L2sEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'l2s.example.get', { ...input }, 'completed');
	return response;
};
