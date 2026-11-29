import { logEventFromContext } from 'corsair/core';
import type { MezmoEndpoints } from '..';
import type { MezmoEndpointOutputs } from './types';
import { makeMezmoRequest } from '../client';

export const get: MezmoEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeMezmoRequest<MezmoEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'mezmo.example.get', { ...input }, 'completed');
	return response;
};
