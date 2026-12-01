import { logEventFromContext } from 'corsair/core';
import type { SmugMugEndpoints } from '..';
import type { SmugMugEndpointOutputs } from './types';
import { makeSmugMugRequest } from '../client';

export const get: SmugMugEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeSmugMugRequest<SmugMugEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'smugmug.example.get', { ...input }, 'completed');
	return response;
};
