import { logEventFromContext } from 'corsair/core';
import type { NozbeTeamsEndpoints } from '..';
import type { NozbeTeamsEndpointOutputs } from './types';
import { makeNozbeTeamsRequest } from '../client';

export const get: NozbeTeamsEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeNozbeTeamsRequest<NozbeTeamsEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'nozbeteams.example.get', { ...input }, 'completed');
	return response;
};
