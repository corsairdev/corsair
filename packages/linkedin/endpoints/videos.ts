import { logEventFromContext } from 'corsair/core';
import { LinkedInAPIError, makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import { restliList } from '../restli';
import type { BatchGetResponse } from './images';
import { associatedAccountQuery, withBatchElements } from './images';
import type { LinkedInEndpointOutputs } from './types';

type Video = LinkedInEndpointOutputs['GetVideos']['elements'][number];

export const getVideos: LinkedInEndpoints['GetVideos'] = async (ctx, input) => {
	const urns = input.video_urn
		? [input.video_urn]
		: input.urns && input.urns.length > 0
			? input.urns
			: undefined;

	let result: LinkedInEndpointOutputs['GetVideos'];
	if (urns) {
		// BATCH_GET: /rest/videos?ids=List(urn%3Ali%3Avideo%3A...,...)
		const batch = await makeAuthenticatedLinkedInRequest<
			BatchGetResponse<Video>
		>('/rest/videos', ctx, {
			method: 'GET',
			query: { ids: restliList(urns) },
		});
		result = withBatchElements(urns, batch);
	} else {
		// LinkedIn has no finder by member or organization owner; the schema
		// refine catches this first, the check covers direct handler calls.
		if (!input.associated_account) {
			throw new LinkedInAPIError(
				'getVideos requires video_urn, a non-empty urns list, or associated_account (LinkedIn has no finder by owner)',
			);
		}
		result = await makeAuthenticatedLinkedInRequest<
			LinkedInEndpointOutputs['GetVideos']
		>('/rest/videos', ctx, {
			method: 'GET',
			query: associatedAccountQuery(input),
		});
	}

	await logEventFromContext(
		ctx,
		'linkedin.videos.list',
		{ ...input },
		'completed',
	);
	return result;
};
