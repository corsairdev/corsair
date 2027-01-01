import { z } from 'zod';
import { idOf, uriOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, change, keep } from './call';
import type {
	PlaylistsAddItemResponse,
	PlaylistsCreateResponse,
	PlaylistsGetCoverImageResponse,
	PlaylistsGetResponse,
	PlaylistsGetTracksResponse,
	PlaylistsRemoveItemResponse,
	PlaylistsReorderItemsResponse,
	PlaylistsReplaceItemsResponse,
	PlaylistsSearchResponse,
} from './types';
import { SpotifyEndpointOutputSchemas } from './types';

// With `fields` Spotify sends only the parts asked for, so any of them may lack.
const partly = (fields?: string) => fields && { reply: z.object({}) };

// Spotify took `/playlists/{id}/tracks` and `/users/{id}/playlists` away from
// Personal apps in February 2026. `/items` and `/me/playlists` work for every app.

export const addItem: SpotifyEndpoints['playlistsAddItem'] = (ctx, input) =>
	call<PlaylistsAddItemResponse>(
		ctx,
		'playlists.addItem',
		input,
		`playlists/${idOf(input.playlist_id)}/items`,
		{
			method: 'POST',
			body: { uris: input.uris.map(uriOf), position: input.position },
		},
	);

export const create: SpotifyEndpoints['playlistsCreate'] = async (
	ctx,
	input,
) => {
	const { name, collaborative, description } = input;
	return keep(
		ctx.db.playlists,
		await call<PlaylistsCreateResponse>(
			ctx,
			'playlists.create',
			input,
			'me/playlists',
			{
				method: 'POST',
				body: {
					name,
					// A collaborative playlist has to be private.
					public: input.public ?? (collaborative ? false : undefined),
					collaborative,
					description,
				},
			},
		),
	);
};

export const get: SpotifyEndpoints['playlistsGet'] = async (
	ctx,
	{ playlist_id, ...query },
) => {
	const playlist = await call<PlaylistsGetResponse>(
		ctx,
		'playlists.get',
		{ playlist_id, ...query },
		`playlists/${idOf(playlist_id)}`,
		{ query, ...partly(query.fields) },
	);
	// With `fields` the answer is only a part, which must not replace a whole one.
	return query.fields ? playlist : keep(ctx.db.playlists, playlist);
};

export const getUserPlaylists: SpotifyEndpoints['playlistsGetUserPlaylists'] = (
	ctx,
	{ user_id, ...query },
) => {
	const someoneElse = Boolean(user_id && user_id !== 'me');
	return call(
		ctx,
		'playlists.getUserPlaylists',
		{ user_id, ...query },
		someoneElse ? `users/${idOf(user_id ?? '')}/playlists` : 'me/playlists',
		{ query, ...(someoneElse && { business: true }) },
	);
};

export const getTracks: SpotifyEndpoints['playlistsGetTracks'] = (
	ctx,
	{ playlist_id, ...query },
) =>
	call<PlaylistsGetTracksResponse>(
		ctx,
		'playlists.getTracks',
		{ playlist_id, ...query },
		`playlists/${idOf(playlist_id)}/items`,
		{ query, ...partly(query.fields) },
	);

export const removeItem: SpotifyEndpoints['playlistsRemoveItem'] = (
	ctx,
	input,
) =>
	call<PlaylistsRemoveItemResponse>(
		ctx,
		'playlists.removeItem',
		input,
		`playlists/${idOf(input.playlist_id)}/items`,
		{
			method: 'DELETE',
			body: {
				items: input.tracks.map(({ uri }) => ({ uri: uriOf(uri) })),
				snapshot_id: input.snapshot_id,
			},
		},
	);

export const reorderItems: SpotifyEndpoints['playlistsReorderItems'] = (
	ctx,
	{ playlist_id, ...body },
) =>
	call<PlaylistsReorderItemsResponse>(
		ctx,
		'playlists.reorderItems',
		{ playlist_id, ...body },
		`playlists/${idOf(playlist_id)}/items`,
		{ method: 'PUT', body },
	);

export const replaceItems: SpotifyEndpoints['playlistsReplaceItems'] = (
	ctx,
	input,
) =>
	call<PlaylistsReplaceItemsResponse>(
		ctx,
		'playlists.replaceItems',
		input,
		`playlists/${idOf(input.playlist_id)}/items`,
		{ method: 'PUT', body: { uris: input.uris.map(uriOf) } },
	);

export const update: SpotifyEndpoints['playlistsUpdate'] = (
	ctx,
	{ playlist_id, ...body },
) =>
	change(
		ctx,
		'playlists.update',
		{ playlist_id, ...body },
		`playlists/${idOf(playlist_id)}`,
		{ method: 'PUT', body },
	);

export const getCoverImage: SpotifyEndpoints['playlistsGetCoverImage'] = async (
	ctx,
	input,
) => ({
	images: await call<PlaylistsGetCoverImageResponse['images']>(
		ctx,
		'playlists.getCoverImage',
		input,
		`playlists/${idOf(input.playlist_id)}/images`,
		{ reply: SpotifyEndpointOutputSchemas.playlistsGetCoverImage.shape.images },
	),
});

export const setCoverImage: SpotifyEndpoints['playlistsSetCoverImage'] = (
	ctx,
	{ playlist_id, image_base64 },
) =>
	change(
		ctx,
		'playlists.setCoverImage',
		{ playlist_id },
		`playlists/${idOf(playlist_id)}/images`,
		{
			method: 'PUT',
			jpeg: image_base64.replace(/^data:image\/jpe?g;base64,/, ''),
		},
	);

export const search: SpotifyEndpoints['playlistsSearch'] = (ctx, input) =>
	call<PlaylistsSearchResponse>(ctx, 'playlists.search', input, 'search', {
		query: { ...input, type: input.type || 'playlist' },
	});
