import { idOf, idsOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, keep } from './call';
import type {
	AlbumsGetManyResponse,
	AlbumsGetNewReleasesResponse,
	AlbumsGetResponse,
	AlbumsGetTracksResponse,
	AlbumsSearchResponse,
} from './types';

export const get: SpotifyEndpoints['albumsGet'] = async (ctx, input) =>
	keep(
		ctx.db.albums,
		await call<AlbumsGetResponse>(
			ctx,
			'albums.get',
			input,
			`albums/${idOf(input.id)}`,
			{ query: { market: input.market } },
		),
	);

export const getMany: SpotifyEndpoints['albumsGetMany'] = (ctx, input) =>
	call<AlbumsGetManyResponse>(ctx, 'albums.getMany', input, 'albums', {
		query: { ids: idsOf(input.ids), market: input.market },
	});

export const getNewReleases: SpotifyEndpoints['albumsGetNewReleases'] = (
	ctx,
	input,
) =>
	call<AlbumsGetNewReleasesResponse>(
		ctx,
		'albums.getNewReleases',
		input,
		'browse/new-releases',
		{ query: { ...input }, business: true },
	);

export const getTracks: SpotifyEndpoints['albumsGetTracks'] = (
	ctx,
	{ id, ...query },
) =>
	call<AlbumsGetTracksResponse>(
		ctx,
		'albums.getTracks',
		{ id, ...query },
		`albums/${idOf(id)}/tracks`,
		{ query },
	);

export const search: SpotifyEndpoints['albumsSearch'] = (ctx, input) =>
	call<AlbumsSearchResponse>(ctx, 'albums.search', input, 'search', {
		query: { ...input, type: input.type || 'album' },
	});
