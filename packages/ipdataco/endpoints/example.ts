import { logEventFromContext } from 'corsair/core';
import type { IpdataCoEndpoints } from '..';
import type { IpdataCoEndpointOutputs } from './types';
import { makeIpdataCoRequest } from '../client';

export const get: IpdataCoEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeIpdataCoRequest<IpdataCoEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'ipdataco.example.get', { ...input }, 'completed');
	return response;
};
