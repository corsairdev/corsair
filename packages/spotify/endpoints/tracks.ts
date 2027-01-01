import { idOf, idsOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call, keep } from './call';
import type {
	TracksGetAudioFeaturesResponse,
	TracksGetManyResponse,
	TracksGetResponse,
	TracksSearchResponse,
} from './types';

export const get: SpotifyEndpoints['tracksGet'] = async (ctx, input) =>
	keep(
		ctx.db.tracks,
		await call<TracksGetResponse>(
			ctx,
			'tracks.get',
			input,
			`tracks/${idOf(input.id)}`,
			{ query: { market: input.market } },
		),
	);

export const getMany: SpotifyEndpoints['tracksGetMany'] = (ctx, input) =>
	call<TracksGetManyResponse>(ctx, 'tracks.getMany', input, 'tracks', {
		query: { ids: idsOf(input.ids), market: input.market },
	});

export const getAudioFeatures: SpotifyEndpoints['tracksGetAudioFeatures'] = (
	ctx,
	input,
) =>
	call<TracksGetAudioFeaturesResponse>(
		ctx,
		'tracks.getAudioFeatures',
		input,
		`audio-features/${idOf(input.id)}`,
		{ business: true },
	);

export const search: SpotifyEndpoints['tracksSearch'] = (ctx, input) =>
	call<TracksSearchResponse>(ctx, 'tracks.search', input, 'search', {
		query: { ...input, type: input.type || 'track' },
	});
