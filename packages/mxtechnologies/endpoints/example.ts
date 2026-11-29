import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesEndpoints } from '..';
import type { MXTechnologiesEndpointOutputs } from './types';
import { makeMXTechnologiesRequest } from '../client';

export const get: MXTechnologiesEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeMXTechnologiesRequest<MXTechnologiesEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'mxtechnologies.example.get', { ...input }, 'completed');
	return response;
};
