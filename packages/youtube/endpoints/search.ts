import { logEventFromContext } from 'corsair/core';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpoints } from '../index';
import type { YoutubeEndpointInputs, YoutubeEndpointOutputs } from './types';

/** Filters YouTube takes only together with type=video. */
const VIDEO_FILTERS = [
	'forMine',
	'eventType',
	'videoCaption',
	'videoCategoryId',
	'videoDefinition',
	'videoDuration',
	'videoLicense',
] as const satisfies readonly (keyof YoutubeEndpointInputs['searchYouTube'])[];

export const youtube: YoutubeEndpoints['searchYouTube'] = async (
	ctx,
	input,
) => {
	const { part, type, ...filters } = input;
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['searchYouTube']
	>('/search', ctx.key, {
		method: 'GET',
		query: {
			...filters,
			part: part ?? 'snippet',
			type:
				type ??
				(VIDEO_FILTERS.some((name) => input[name] !== undefined)
					? 'video'
					: undefined),
		},
	});

	// Persist video-type search results to the videos store for later retrieval
	if (response.items && ctx.db.videos) {
		for (const item of response.items) {
			if (!item.id?.videoId) continue;
			try {
				await ctx.db.videos.upsertByEntityId(item.id.videoId, {
					...item.snippet,
					id: item.id.videoId,
				});
			} catch (error) {
				console.warn(
					'[youtube] Failed to save search result video to database:',
					error,
				);
			}
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.search.youtube',
		{ q: input.q },
		'completed',
	);
	return response;
};
