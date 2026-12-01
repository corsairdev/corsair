import { logEventFromContext } from 'corsair/core';
import type { NocoDBEndpoints } from '..';
import type { NocoDBEndpointOutputs } from './types';
import { makeNocoDBRequest } from '../client';

export const get: NocoDBEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeNocoDBRequest<NocoDBEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'nocodb.example.get', { ...input }, 'completed');
	return response;
};
