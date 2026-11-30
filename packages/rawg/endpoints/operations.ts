import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { rawgRequest, segment, toPublicResult } from '../client';
import type { RawgContext } from '../context';
import { RawgRecordEntity } from '../schema/database';
import type { RawgResult } from './types';
import {
	CreatorRolesListInputSchema,
	CreatorsGetInputSchema,
	CreatorsListInputSchema,
	DevelopersGetInputSchema,
	DevelopersListInputSchema,
	GamesAchievementsInputSchema,
	GamesAdditionsInputSchema,
	GamesDevelopmentTeamInputSchema,
	GamesGetInputSchema,
	GamesListInputSchema,
	GamesMoviesInputSchema,
	GamesParentGamesInputSchema,
	GamesRedditInputSchema,
	GamesScreenshotsInputSchema,
	GamesSeriesInputSchema,
	GamesStoresInputSchema,
	GenresGetInputSchema,
	GenresListInputSchema,
	PlatformsGetInputSchema,
	PlatformsListInputSchema,
	PlatformsParentsInputSchema,
	PublishersGetInputSchema,
	PublishersListInputSchema,
	RawgResultSchema,
	StoresGetInputSchema,
	StoresListInputSchema,
	TagsGetInputSchema,
	TagsListInputSchema,
} from './types';

async function saveRecords(
	ctx: RawgContext,
	rows: { id: string; name?: string; slug?: string }[],
) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of rows) {
		const parsed = RawgRecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save RAWG record');
		}
	}
}

export const gamesList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesListInputSchema.parse(input);
	let url = '/games';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	if (parsed['search'] !== undefined)
		query.set('search', String(parsed['search']));
	if (parsed['search_precise'] !== undefined)
		query.set('search_precise', String(parsed['search_precise']));
	if (parsed['search_exact'] !== undefined)
		query.set('search_exact', String(parsed['search_exact']));
	if (parsed['parent_platforms'] !== undefined)
		query.set('parent_platforms', String(parsed['parent_platforms']));
	if (parsed['platforms'] !== undefined)
		query.set('platforms', String(parsed['platforms']));
	if (parsed['stores'] !== undefined)
		query.set('stores', String(parsed['stores']));
	if (parsed['developers'] !== undefined)
		query.set('developers', String(parsed['developers']));
	if (parsed['publishers'] !== undefined)
		query.set('publishers', String(parsed['publishers']));
	if (parsed['genres'] !== undefined)
		query.set('genres', String(parsed['genres']));
	if (parsed['tags'] !== undefined) query.set('tags', String(parsed['tags']));
	if (parsed['creators'] !== undefined)
		query.set('creators', String(parsed['creators']));
	if (parsed['dates'] !== undefined)
		query.set('dates', String(parsed['dates']));
	if (parsed['updated'] !== undefined)
		query.set('updated', String(parsed['updated']));
	if (parsed['platforms_count'] !== undefined)
		query.set('platforms_count', String(parsed['platforms_count']));
	if (parsed['metacritic'] !== undefined)
		query.set('metacritic', String(parsed['metacritic']));
	if (parsed['exclude_collection'] !== undefined)
		query.set('exclude_collection', String(parsed['exclude_collection']));
	if (parsed['exclude_additions'] !== undefined)
		query.set('exclude_additions', String(parsed['exclude_additions']));
	if (parsed['exclude_parents'] !== undefined)
		query.set('exclude_parents', String(parsed['exclude_parents']));
	if (parsed['exclude_game_series'] !== undefined)
		query.set('exclude_game_series', String(parsed['exclude_game_series']));
	if (parsed['exclude_stores'] !== undefined)
		query.set('exclude_stores', String(parsed['exclude_stores']));
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesGetInputSchema.parse(input);
	let url = '/games/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesAchievements: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesAchievementsInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesAchievementsInputSchema.parse(input);
	let url = '/games/{id}/achievements';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.achievements',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesAdditions: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesAdditionsInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesAdditionsInputSchema.parse(input);
	let url = '/games/{game_pk}/additions';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.additions',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesDevelopmentTeam: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesDevelopmentTeamInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesDevelopmentTeamInputSchema.parse(input);
	let url = '/games/{game_pk}/development-team';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.developmentTeam',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesReddit: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesRedditInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesRedditInputSchema.parse(input);
	let url = '/games/{id}/reddit';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.reddit',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesScreenshots: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesScreenshotsInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesScreenshotsInputSchema.parse(input);
	let url = '/games/{game_pk}/screenshots';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.screenshots',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesSeries: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesSeriesInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesSeriesInputSchema.parse(input);
	let url = '/games/{game_pk}/game-series';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.series',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesStores: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesStoresInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesStoresInputSchema.parse(input);
	let url = '/games/{game_pk}/stores';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.stores',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesMovies: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesMoviesInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesMoviesInputSchema.parse(input);
	let url = '/games/{id}/movies';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.movies',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const gamesParentGames: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GamesParentGamesInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GamesParentGamesInputSchema.parse(input);
	let url = '/games/{game_pk}/parent-games';
	url = url.replace('{game_pk}', segment(String(parsed['game_pk'])));
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.games.parentGames',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const creatorsList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof CreatorsListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = CreatorsListInputSchema.parse(input);
	let url = '/creators';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.creators.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const creatorsGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof CreatorsGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = CreatorsGetInputSchema.parse(input);
	let url = '/creators/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.creators.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const creatorRolesList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof CreatorRolesListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = CreatorRolesListInputSchema.parse(input);
	let url = '/creator-roles';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.creatorRoles.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const developersList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof DevelopersListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = DevelopersListInputSchema.parse(input);
	let url = '/developers';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.developers.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const developersGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof DevelopersGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = DevelopersGetInputSchema.parse(input);
	let url = '/developers/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.developers.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const genresList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GenresListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GenresListInputSchema.parse(input);
	let url = '/genres';
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.genres.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const genresGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof GenresGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = GenresGetInputSchema.parse(input);
	let url = '/genres/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.genres.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const platformsList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof PlatformsListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = PlatformsListInputSchema.parse(input);
	let url = '/platforms';
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.platforms.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const platformsGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof PlatformsGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = PlatformsGetInputSchema.parse(input);
	let url = '/platforms/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.platforms.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const platformsParents: CorsairEndpoint<
	RawgContext,
	z.infer<typeof PlatformsParentsInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = PlatformsParentsInputSchema.parse(input);
	let url = '/platforms/lists/parents';
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.platforms.parents',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const publishersList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof PublishersListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = PublishersListInputSchema.parse(input);
	let url = '/publishers';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.publishers.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const publishersGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof PublishersGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = PublishersGetInputSchema.parse(input);
	let url = '/publishers/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.publishers.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const storesList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof StoresListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = StoresListInputSchema.parse(input);
	let url = '/stores';
	const query = new URLSearchParams();
	if (parsed['ordering'] !== undefined)
		query.set('ordering', String(parsed['ordering']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.stores.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const storesGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof StoresGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = StoresGetInputSchema.parse(input);
	let url = '/stores/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.stores.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const tagsList: CorsairEndpoint<
	RawgContext,
	z.infer<typeof TagsListInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = TagsListInputSchema.parse(input);
	let url = '/tags';
	const query = new URLSearchParams();
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['page_size'] !== undefined)
		query.set('page_size', String(parsed['page_size']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.tags.list',
		{ count: rows.length },
		'completed',
	);
	return result;
};

export const tagsGet: CorsairEndpoint<
	RawgContext,
	z.infer<typeof TagsGetInputSchema>,
	RawgResult
> = async (ctx, input) => {
	const parsed = TagsGetInputSchema.parse(input);
	let url = '/tags/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = RawgResultSchema.parse(
		toPublicResult(await rawgRequest(ctx.key, url)),
	);
	const rows = result.results ?? (result.item ? [result.item] : []);
	await saveRecords(ctx, rows);
	await logEventFromContext(
		ctx,
		'rawg.tags.get',
		{ count: rows.length },
		'completed',
	);
	return result;
};
