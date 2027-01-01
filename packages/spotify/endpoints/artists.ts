import { idOf, idsOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, keep } from './call';
import type {
	ArtistsGetAlbumsResponse,
	ArtistsGetManyResponse,
	ArtistsGetRelatedArtistsResponse,
	ArtistsGetResponse,
	ArtistsGetTopTracksResponse,
	ArtistsSearchResponse,
} from './types';

export const get: SpotifyEndpoints['artistsGet'] = async (ctx, input) =>
	keep(
		ctx.db.artists,
		await call<ArtistsGetResponse>(
			ctx,
			'artists.get',
			input,
			`artists/${idOf(input.id)}`,
		),
	);

export const getMany: SpotifyEndpoints['artistsGetMany'] = (ctx, input) =>
	call<ArtistsGetManyResponse>(ctx, 'artists.getMany', input, 'artists', {
		query: { ids: idsOf(input.ids) },
	});

export const getAlbums: SpotifyEndpoints['artistsGetAlbums'] = (
	ctx,
	{ id, ...query },
) =>
	call<ArtistsGetAlbumsResponse>(
		ctx,
		'artists.getAlbums',
		{ id, ...query },
		`artists/${idOf(id)}/albums`,
		{ query },
	);

export const getRelatedArtists: SpotifyEndpoints['artistsGetRelatedArtists'] = (
	ctx,
	input,
) =>
	call<ArtistsGetRelatedArtistsResponse>(
		ctx,
		'artists.getRelatedArtists',
		input,
		`artists/${idOf(input.id)}/related-artists`,
		{ business: true },
	);

export const getTopTracks: SpotifyEndpoints['artistsGetTopTracks'] = (
	ctx,
	{ id, ...query },
) =>
	call<ArtistsGetTopTracksResponse>(
		ctx,
		'artists.getTopTracks',
		{ id, ...query },
		`artists/${idOf(id)}/top-tracks`,
		{ query, business: true },
	);

export const search: SpotifyEndpoints['artistsSearch'] = (ctx, input) =>
	call<ArtistsSearchResponse>(ctx, 'artists.search', input, 'search', {
		query: { ...input, type: input.type || 'artist' },
	});
