import { logEventFromContext } from 'corsair/core';
import type { NusiiProposalsEndpoints } from '..';
import type { NusiiProposalsEndpointOutputs } from './types';
import { makeNusiiProposalsRequest } from '../client';

export const get: NusiiProposalsEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeNusiiProposalsRequest<NusiiProposalsEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'nusiiproposals.example.get', { ...input }, 'completed');
	return response;
};
