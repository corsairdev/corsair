import { logEventFromContext } from 'corsair/core';
import type { HydraDbEndpoints } from '..';
import { makeHydraDbRequest } from '../client';
import type { HydraDbEndpointOutputs } from './types';

export const get: HydraDbEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeHydraDbRequest<
		HydraDbEndpointOutputs['exampleGet']
	>(`example/${input.id}`, ctx.key, { method: 'GET' });

	await logEventFromContext(
		ctx,
		'hydradb.example.get',
		{ ...input },
		'completed',
	);
	return response;
};
