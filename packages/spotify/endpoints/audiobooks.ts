import { idOf, idsOf } from '../client';
import type { SpotifyEndpoints } from '../index';
import { call } from './call';
import type {
	AudiobooksGetChaptersResponse,
	AudiobooksGetManyResponse,
	AudiobooksGetResponse,
	AudiobooksSearchResponse,
	ChaptersGetManyResponse,
	ChaptersGetResponse,
} from './types';

export const getAudiobook: SpotifyEndpoints['audiobooksGet'] = (ctx, input) =>
	call<AudiobooksGetResponse>(
		ctx,
		'audiobooks.get',
		input,
		`audiobooks/${idOf(input.id)}`,
		{ query: { market: input.market } },
	);

export const getAudiobooks: SpotifyEndpoints['audiobooksGetMany'] = (
	ctx,
	input,
) =>
	call<AudiobooksGetManyResponse>(
		ctx,
		'audiobooks.getMany',
		input,
		'audiobooks',
		{ query: { ids: idsOf(input.ids), market: input.market } },
	);

export const getAudiobookChapters: SpotifyEndpoints['audiobooksGetChapters'] = (
	ctx,
	{ id, ...query },
) =>
	call<AudiobooksGetChaptersResponse>(
		ctx,
		'audiobooks.getChapters',
		{ id, ...query },
		`audiobooks/${idOf(id)}/chapters`,
		{ query },
	);

export const searchAudiobooks: SpotifyEndpoints['audiobooksSearch'] = (
	ctx,
	input,
) =>
	call<AudiobooksSearchResponse>(ctx, 'audiobooks.search', input, 'search', {
		query: { ...input, type: 'audiobook' },
	});

export const getChapter: SpotifyEndpoints['chaptersGet'] = (ctx, input) =>
	call<ChaptersGetResponse>(
		ctx,
		'chapters.get',
		input,
		`chapters/${idOf(input.id)}`,
		{ query: { market: input.market } },
	);

export const getChapters: SpotifyEndpoints['chaptersGetMany'] = (ctx, input) =>
	call<ChaptersGetManyResponse>(ctx, 'chapters.getMany', input, 'chapters', {
		query: { ids: idsOf(input.ids), market: input.market },
	});
