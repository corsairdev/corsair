import { logEventFromContext } from 'corsair/core';
import type { MaintainxEndpoints } from '..';
import type { MaintainxEndpointOutputs } from './types';
import { makeMaintainxRequest } from '../client';

export const get: MaintainxEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeMaintainxRequest<MaintainxEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'maintainx.example.get', { ...input }, 'completed');
	return response;
};
