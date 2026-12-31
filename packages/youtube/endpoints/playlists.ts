import { logEventFromContext } from 'corsair/core';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpoints } from '../index';
import { found } from './refusal';
import type { YoutubeEndpointOutputs } from './types';

export const list: YoutubeEndpoints['playlistsList'] = async (ctx, input) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['playlistsList']
	>('/playlists', ctx.key, {
		method: 'GET',
		query: {
			mine: 'true',
			part: input.part ?? 'snippet,status,contentDetails',
			...(input.pageToken && { pageToken: input.pageToken }),
			...(input.maxResults && { maxResults: input.maxResults }),
		},
	});

	if (response.items && ctx.db.playlists) {
		for (const item of response.items) {
			if (!item.id) continue;
			try {
				await ctx.db.playlists.upsertByEntityId(item.id, {
					...item.snippet,
					...item.status,
					...item.contentDetails,
					id: item.id,
				});
			} catch (error) {
				console.warn('[youtube] Failed to save playlist to database:', error);
			}
		}
	}

	await logEventFromContext(ctx, 'youtube.playlists.list', {}, 'completed');
	return response;
};

export const create: YoutubeEndpoints['playlistsCreate'] = async (
	ctx,
	input,
) => {
	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['playlistsCreate']
	>('/playlists', ctx.key, {
		method: 'POST',
		query: { part: 'snippet,status' },
		body: {
			snippet: { title: input.title, description: input.description },
			status: { privacyStatus: input.privacyStatus ?? 'private' },
		},
	});

	if (response.id && ctx.db.playlists) {
		try {
			await ctx.db.playlists.upsertByEntityId(response.id, {
				...response.snippet,
				...response.status,
				id: response.id,
			});
		} catch (error) {
			console.warn('[youtube] Failed to save playlist to database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.playlists.create',
		{ title: input.title },
		'completed',
	);
	return response;
};

export const update: YoutubeEndpoints['playlistsUpdate'] = async (
	ctx,
	input,
) => {
	const read = await makeYoutubeRequest<
		YoutubeEndpointOutputs['playlistsList']
	>('/playlists', ctx.key, {
		method: 'GET',
		query: { id: input.id, part: 'snippet,localizations' },
	});
	const current = found(read.items, `playlist ${input.id}`);
	// YouTube clears a description, language or translation left out, even when
	// part does not name localizations, so send the current ones.
	const snippet = {
		title: current.snippet?.title,
		description: current.snippet?.description,
		defaultLanguage: current.snippet?.defaultLanguage,
		...input.snippet,
	};
	const language = snippet.defaultLanguage;
	const localizations = language && { ...current.localizations };
	if (localizations && localizations[language]) {
		localizations[language] = {
			title: snippet.title,
			description: snippet.description,
		};
	}
	const translated = localizations && Object.keys(localizations).length > 0;
	const parts = new Set((input.part ?? 'snippet,status').split(','));
	if (translated) parts.add('localizations');

	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['playlistsUpdate']
	>('/playlists', ctx.key, {
		method: 'PUT',
		query: { part: [...parts].join(',') },
		body: {
			id: input.id,
			snippet,
			...(input.status && { status: input.status }),
			...(translated && { localizations }),
		},
	});

	if (response.id && ctx.db.playlists) {
		try {
			await ctx.db.playlists.upsertByEntityId(response.id, {
				...response.snippet,
				...response.status,
				id: response.id,
			});
		} catch (error) {
			console.warn('[youtube] Failed to update playlist in database:', error);
		}
	}

	await logEventFromContext(
		ctx,
		'youtube.playlists.update',
		{ id: input.id },
		'completed',
	);
	return response;
};

export const del: YoutubeEndpoints['playlistsDelete'] = async (ctx, input) => {
	await makeYoutubeRequest<void>('/playlists', ctx.key, {
		method: 'DELETE',
		query: { id: input.id },
	});

	await logEventFromContext(
		ctx,
		'youtube.playlists.delete',
		{ id: input.id },
		'completed',
	);
	return { deleted: true, playlist_id: input.id, http_status: 204 };
};
