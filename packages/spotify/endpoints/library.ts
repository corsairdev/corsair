import { z } from 'zod';
import { uriOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, change } from './call';
import type {
	LibraryCheckResponse,
	LibraryGetLikedTracksResponse,
	LibraryGetSavedAlbumsResponse,
	LibraryGetSavedAudiobooksResponse,
	LibraryGetSavedEpisodesResponse,
	LibraryGetSavedShowsResponse,
} from './types';

const uris = (values: string[]) => ({ uris: values.map(uriOf).join(',') });

export const getLikedTracks: SpotifyEndpoints['libraryGetLikedTracks'] = (
	ctx,
	input,
) =>
	call<LibraryGetLikedTracksResponse>(
		ctx,
		'library.getLikedTracks',
		input,
		'me/tracks',
		{ query: { ...input } },
	);

export const getSavedAlbums: SpotifyEndpoints['libraryGetSavedAlbums'] = (
	ctx,
	input,
) =>
	call<LibraryGetSavedAlbumsResponse>(
		ctx,
		'library.getSavedAlbums',
		input,
		'me/albums',
		{ query: { ...input } },
	);

export const getSavedShows: SpotifyEndpoints['libraryGetSavedShows'] = (
	ctx,
	input,
) =>
	call<LibraryGetSavedShowsResponse>(
		ctx,
		'library.getSavedShows',
		input,
		'me/shows',
		{ query: { ...input } },
	);

export const getSavedEpisodes: SpotifyEndpoints['libraryGetSavedEpisodes'] = (
	ctx,
	input,
) =>
	call<LibraryGetSavedEpisodesResponse>(
		ctx,
		'library.getSavedEpisodes',
		input,
		'me/episodes',
		{ query: { ...input } },
	);

export const getSavedAudiobooks: SpotifyEndpoints['libraryGetSavedAudiobooks'] =
	(ctx, input) =>
		call<LibraryGetSavedAudiobooksResponse>(
			ctx,
			'library.getSavedAudiobooks',
			input,
			'me/audiobooks',
			{ query: { ...input } },
		);

export const check: SpotifyEndpoints['libraryCheck'] = async (ctx, input) => {
	const saved = await call<boolean[]>(
		ctx,
		'library.check',
		input,
		'me/library/contains',
		{
			query: uris(input.uris),
			reply: z.array(z.boolean()).length(input.uris.length),
		},
	);
	const items: LibraryCheckResponse['items'] = input.uris.map((uri, n) => ({
		uri: uriOf(uri),
		saved: saved[n] === true,
	}));
	return { items };
};

export const save: SpotifyEndpoints['librarySave'] = (ctx, input) =>
	change(ctx, 'library.save', input, 'me/library', {
		method: 'PUT',
		query: uris(input.uris),
	});

export const remove: SpotifyEndpoints['libraryRemove'] = (ctx, input) =>
	change(ctx, 'library.remove', input, 'me/library', {
		method: 'DELETE',
		query: uris(input.uris),
	});
