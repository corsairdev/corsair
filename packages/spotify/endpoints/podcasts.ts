import { idOf, idsOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call } from './call';
import type {
	EpisodesGetManyResponse,
	EpisodesGetResponse,
	EpisodesSearchResponse,
	ShowsGetEpisodesResponse,
	ShowsGetManyResponse,
	ShowsGetResponse,
	ShowsSearchResponse,
} from './types';

export const getShow: SpotifyEndpoints['showsGet'] = (ctx, input) =>
	call<ShowsGetResponse>(ctx, 'shows.get', input, `shows/${idOf(input.id)}`, {
		query: { market: input.market },
	});

export const getShows: SpotifyEndpoints['showsGetMany'] = (ctx, input) =>
	call<ShowsGetManyResponse>(ctx, 'shows.getMany', input, 'shows', {
		query: { ids: idsOf(input.ids), market: input.market },
	});

export const getShowEpisodes: SpotifyEndpoints['showsGetEpisodes'] = (
	ctx,
	{ id, ...query },
) =>
	call<ShowsGetEpisodesResponse>(
		ctx,
		'shows.getEpisodes',
		{ id, ...query },
		`shows/${idOf(id)}/episodes`,
		{ query },
	);

export const searchShows: SpotifyEndpoints['showsSearch'] = (ctx, input) =>
	call<ShowsSearchResponse>(ctx, 'shows.search', input, 'search', {
		query: { ...input, type: 'show' },
	});

export const getEpisode: SpotifyEndpoints['episodesGet'] = (ctx, input) =>
	call<EpisodesGetResponse>(
		ctx,
		'episodes.get',
		input,
		`episodes/${idOf(input.id)}`,
		{ query: { market: input.market } },
	);

export const getEpisodes: SpotifyEndpoints['episodesGetMany'] = (ctx, input) =>
	call<EpisodesGetManyResponse>(ctx, 'episodes.getMany', input, 'episodes', {
		query: { ids: idsOf(input.ids), market: input.market },
	});

export const searchEpisodes: SpotifyEndpoints['episodesSearch'] = (
	ctx,
	input,
) =>
	call<EpisodesSearchResponse>(ctx, 'episodes.search', input, 'search', {
		query: { ...input, type: 'episode' },
	});
