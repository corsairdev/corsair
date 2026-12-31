import { logEventFromContext } from 'corsair/core';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpoints } from '../index';
import { found, refusal } from './refusal';
import type { YoutubeEndpointInputs, YoutubeEndpointOutputs } from './types';
import { AUDIT_DETAILS_REFUSED, requestsAuditDetails } from './types';

const readChannels = async (
	event: string,
	ctx: Parameters<YoutubeEndpoints['channelsGetStatistics']>[0],
	input: YoutubeEndpointInputs['channelsGetStatistics'],
): ReturnType<YoutubeEndpoints['channelsGetStatistics']> => {
	// Also checked here: a direct SDK call doesn't go through the input schema.
	if (requestsAuditDetails(input.part)) {
		throw new Error(AUDIT_DETAILS_REFUSED);
	}
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelsGetStatistics']
	>('/channels', ctx.key, {
		method: 'GET',
		query: {
			part: input.part ?? 'snippet,statistics,contentDetails',
			...(input.id && { id: input.id }),
			// With no channel named, YouTube refuses the call: read the caller's own.
			...((input.mine ||
				!(input.id || input.forHandle || input.forUsername)) && {
				mine: 'true',
			}),
			...(input.forHandle && { forHandle: input.forHandle }),
			...(input.forUsername && { forUsername: input.forUsername }),
		},
	});

	if (response.items && ctx.db.channels) {
		for (const item of response.items) {
			if (!item.id) continue;
			try {
				await ctx.db.channels.upsertByEntityId(item.id, {
					...item.snippet,
					...item.statistics,
					id: item.id,
				});
			} catch (error) {
				console.warn('[youtube] Failed to save channel to database:', error);
			}
		}
	}

	await logEventFromContext(ctx, event, { id: input.id }, 'completed');
	return response;
};

export const list: YoutubeEndpoints['channelsList'] = (ctx, input) =>
	readChannels('youtube.channels.list', ctx, input);

/** The older name of channels.list. */
export const getStatistics: YoutubeEndpoints['channelsGetStatistics'] = (
	ctx,
	input,
) => readChannels('youtube.channels.getStatistics', ctx, input);

export const getIdByHandle: YoutubeEndpoints['channelsGetIdByHandle'] = async (
	ctx,
	input,
) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelsGetIdByHandle']
	>('/channels', ctx.key, {
		method: 'GET',
		query: {
			part: 'snippet,statistics',
			forHandle: input.channel_handle,
		},
	});

	if (response.items && ctx.db.channels) {
		for (const item of response.items) {
			if (!item.id) continue;
			try {
				await ctx.db.channels.upsertByEntityId(item.id, {
					...item.snippet,
					...item.statistics,
					id: item.id,
				});
			} catch (error) {
				console.warn('[youtube] Failed to save channel to database:', error);
			}
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.channels.getIdByHandle',
		{ channel_handle: input.channel_handle },
		'completed',
	);
	return response;
};

export const getActivities: YoutubeEndpoints['channelsGetActivities'] = async (
	ctx,
	input,
) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelsGetActivities']
	>('/activities', ctx.key, {
		method: 'GET',
		query: {
			channelId: input.channelId,
			part: input.part ?? 'snippet,contentDetails',
			...(input.pageToken && { pageToken: input.pageToken }),
			...(input.maxResults && { maxResults: input.maxResults }),
			...(input.publishedAfter && { publishedAfter: input.publishedAfter }),
			...(input.publishedBefore && { publishedBefore: input.publishedBefore }),
		},
	});

	if (response.items && ctx.db.activities) {
		for (const item of response.items) {
			if (!item.id) continue;
			try {
				await ctx.db.activities.upsertByEntityId(item.id, {
					...item.snippet,
					id: item.id,
				});
			} catch (error) {
				console.warn('[youtube] Failed to save activity to database:', error);
			}
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.channels.getActivities',
		{ channelId: input.channelId },
		'completed',
	);
	return response;
};

export const channelUpdate: YoutubeEndpoints['channelsUpdate'] = async (
	ctx,
	input,
) => {
	const branding = input.brandingSettings?.channel;
	if (branding && input.localizations) {
		throw refusal(
			'YouTube changes brandingSettings and localizations only in separate calls.',
		);
	}
	if (!branding && !input.localizations) {
		throw refusal('Give brandingSettings.channel or localizations to change.');
	}
	const read = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelsGetStatistics']
	>('/channels', ctx.key, {
		method: 'GET',
		query: { id: input.id, part: 'snippet,statistics,brandingSettings' },
	});
	const current = found(read.items, `channel ${input.id}`);
	const now = current.brandingSettings?.channel;
	// YouTube clears the settings a request leaves out, so send the current ones.
	const channel = branding && {
		title: now?.title,
		description: now?.description,
		keywords: now?.keywords,
		country: now?.country,
		defaultLanguage: now?.defaultLanguage,
		trackingAnalyticsAccountId: now?.trackingAnalyticsAccountId,
		unsubscribedTrailer: now?.unsubscribedTrailer,
		...branding,
	};

	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelsUpdate']
	>('/channels', ctx.key, {
		method: 'PUT',
		query: {
			part: input.part ?? (channel ? 'brandingSettings' : 'localizations'),
		},
		body: {
			id: input.id,
			...(channel && { brandingSettings: { channel } }),
			...(input.localizations && { localizations: input.localizations }),
		},
	});

	if (response.id && ctx.db.channels) {
		try {
			// The answer has only the changed part, and this replaces the row.
			await ctx.db.channels.upsertByEntityId(response.id, {
				...current.snippet,
				...current.statistics,
				...response.snippet,
				...response.statistics,
				...(channel && {
					description: channel.description,
					country: channel.country,
				}),
				id: response.id,
			});
		} catch (error) {
			console.warn('[youtube] Failed to update channel in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.channels.update',
		{ id: input.id },
		'completed',
	);
	return response;
};

export const sectionsList: YoutubeEndpoints['channelSectionsList'] = async (
	ctx,
	input,
) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelSectionsList']
	>('/channelSections', ctx.key, {
		method: 'GET',
		query: {
			part: input.part,
			...(input.hl && { hl: input.hl }),
			...(input.id && { id: input.id }),
			...(input.mine && { mine: 'true' }),
			...(input.channelId && { channelId: input.channelId }),
			...(input.onBehalfOfContentOwner && {
				onBehalfOfContentOwner: input.onBehalfOfContentOwner,
			}),
		},
	});

	await logEventFromContext(
		ctx,
		'youtube.channelSections.list',
		{},
		'completed',
	);
	return response;
};

export const sectionsCreate: YoutubeEndpoints['channelSectionsCreate'] = async (
	ctx,
	input,
) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelSectionsCreate']
	>('/channelSections', ctx.key, {
		method: 'POST',
		query: { part: 'snippet,contentDetails' },
		body: {
			snippet: input.snippet,
			...(input.contentDetails && { contentDetails: input.contentDetails }),
		},
	});

	await logEventFromContext(
		ctx,
		'youtube.channelSections.create',
		{ type: input.snippet.type },
		'completed',
	);
	return response;
};

export const sectionsUpdate: YoutubeEndpoints['channelSectionsUpdate'] = async (
	ctx,
	input,
) => {
	if (!input.snippet && !input.contentDetails) {
		throw refusal('Give snippet or contentDetails to change.');
	}
	const read = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelSectionsList']
	>('/channelSections', ctx.key, {
		method: 'GET',
		query: { id: input.id, part: 'snippet,contentDetails' },
	});
	const current = found(read.items, `channel section ${input.id}`);
	const type = input.snippet?.type ?? current.snippet?.type;
	// YouTube clears a title or contents left out. A section of another type
	// starts without them; the position stays when it is not sent.
	const kept = type === current.snippet?.type ? current : undefined;
	const contentDetails = { ...kept?.contentDetails, ...input.contentDetails };
	const hasContents = Object.keys(contentDetails).length > 0;

	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['channelSectionsUpdate']
	>('/channelSections', ctx.key, {
		method: 'PUT',
		query: { part: hasContents ? 'snippet,contentDetails' : 'snippet' },
		body: {
			id: input.id,
			snippet: {
				type,
				title: input.snippet?.title ?? kept?.snippet?.title,
				position: input.snippet?.position,
			},
			...(hasContents && { contentDetails }),
		},
	});

	await logEventFromContext(
		ctx,
		'youtube.channelSections.update',
		{ id: input.id },
		'completed',
	);
	return response;
};

export const sectionsDelete: YoutubeEndpoints['channelSectionsDelete'] = async (
	ctx,
	input,
) => {
	await makeYoutubeRequest<void>('/channelSections', ctx.key, {
		method: 'DELETE',
		query: {
			id: input.id,
			...(input.onBehalfOfContentOwner && {
				onBehalfOfContentOwner: input.onBehalfOfContentOwner,
			}),
		},
	});

	await logEventFromContext(
		ctx,
		'youtube.channelSections.delete',
		{ id: input.id },
		'completed',
	);
	return { deleted: true, channel_section_id: input.id, http_status: 204 };
};
