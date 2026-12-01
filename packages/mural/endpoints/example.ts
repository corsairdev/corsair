import { logEventFromContext } from 'corsair/core';
import type { MuralEndpoints } from '..';
import type { MuralEndpointOutputs } from './types';
import { makeMuralRequest } from '../client';

export const get: MuralEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeMuralRequest<MuralEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'mural.example.get', { ...input }, 'completed');
	return response;
};
