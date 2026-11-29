import { logEventFromContext } from 'corsair/core';
import type { OutlineEndpoints } from '..';
import type { OutlineEndpointOutputs } from './types';
import { makeOutlineRequest } from '../client';

export const get: OutlineEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeOutlineRequest<OutlineEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'outline.example.get', { ...input }, 'completed');
	return response;
};
