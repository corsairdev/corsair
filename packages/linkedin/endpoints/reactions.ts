import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import { encodeRestliValue, restli } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

export const listReactions: LinkedInEndpoints['ListReactions'] = async (
	ctx,
	input,
) => {
	// The Reactions API replaces socialActions likes. The entity is a
	// Rest.li key in the path: /rest/reactions/(entity:{encoded URN}).
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['ListReactions']
	>(`/rest/reactions/(entity:${encodeRestliValue(input.entity_urn)})`, ctx, {
		method: 'GET',
		query: {
			q: 'entity',
			sort: restli({ value: input.sort ?? 'REVERSE_CHRONOLOGICAL' }),
			start: input.start,
			count: input.count,
		},
	});

	await logEventFromContext(
		ctx,
		'linkedin.reactions.list',
		{ ...input },
		'completed',
	);
	return result;
};
