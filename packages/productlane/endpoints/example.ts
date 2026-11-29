import { logEventFromContext } from 'corsair/core';
import type { ProductlaneEndpoints } from '..';
import type { ProductlaneEndpointOutputs } from './types';
import { makeProductlaneRequest } from '../client';

export const get: ProductlaneEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeProductlaneRequest<ProductlaneEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'productlane.example.get', { ...input }, 'completed');
	return response;
};
