import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { cleanPage, rawgRequest, segment } from '../client';
import type { RawgContext } from '../context';
import { RawgCatalogEntity, RawgGameEntity } from '../schema/database';
import type {
	RawgEndpointInputs,
	RawgEndpointOutputs,
	RawgOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

type Table =
	| 'games'
	| 'genres'
	| 'platforms'
	| 'stores'
	| 'tags'
	| 'developers'
	| 'publishers'
	| 'creators';

type Route = {
	/** RAWG path; `{id}` is the `id` input. */
	path: string;
	/** Local table the returned records go to, if any. */
	table?: Table;
};

/** Every RAWG route (all GET), from https://api.rawg.io/docs/. */
export const RAWG_ROUTES = {
	'games.list': { path: '/games', table: 'games' },
	'games.get': { path: '/games/{id}', table: 'games' },
	'games.achievements': { path: '/games/{id}/achievements' },
	'games.additions': { path: '/games/{id}/additions', table: 'games' },
	'games.developmentTeam': {
		path: '/games/{id}/development-team',
		table: 'creators',
	},
	'games.reddit': { path: '/games/{id}/reddit' },
	'games.screenshots': { path: '/games/{id}/screenshots' },
	'games.series': { path: '/games/{id}/game-series', table: 'games' },
	'games.stores': { path: '/games/{id}/stores' },
	'games.movies': { path: '/games/{id}/movies' },
	'games.parentGames': { path: '/games/{id}/parent-games', table: 'games' },
	'games.suggested': { path: '/games/{id}/suggested', table: 'games' },
	'games.twitch': { path: '/games/{id}/twitch' },
	'games.youtube': { path: '/games/{id}/youtube' },
	'creators.list': { path: '/creators', table: 'creators' },
	'creators.get': { path: '/creators/{id}', table: 'creators' },
	'creatorRoles.list': { path: '/creator-roles' },
	'developers.list': { path: '/developers', table: 'developers' },
	'developers.get': { path: '/developers/{id}', table: 'developers' },
	'genres.list': { path: '/genres', table: 'genres' },
	'genres.get': { path: '/genres/{id}', table: 'genres' },
	'platforms.list': { path: '/platforms', table: 'platforms' },
	'platforms.get': { path: '/platforms/{id}', table: 'platforms' },
	'platforms.parents': { path: '/platforms/lists/parents' },
	'publishers.list': { path: '/publishers', table: 'publishers' },
	'publishers.get': { path: '/publishers/{id}', table: 'publishers' },
	'stores.list': { path: '/stores', table: 'stores' },
	'stores.get': { path: '/stores/{id}', table: 'stores' },
	'tags.list': { path: '/tags', table: 'tags' },
	'tags.get': { path: '/tags/{id}', table: 'tags' },
} as const satisfies Record<RawgOperationId, Route>;

/** The records in a page (`results`) or the one record a get returns. */
function recordsOf(body: unknown): Record<string, unknown>[] {
	if (!body || typeof body !== 'object') return [];
	// `unknown` values: each record is checked by the entity schema below.
	const object = body as Record<string, unknown>;
	const list = Array.isArray(object.results) ? object.results : [object];
	return list.filter(
		(item): item is Record<string, unknown> =>
			!!item && typeof item === 'object' && !Array.isArray(item),
	);
}

async function saveRecords(
	ctx: RawgContext,
	table: Table,
	body: unknown,
): Promise<void> {
	if (!ctx.database) return;
	const store = ctx.db[table];
	if (!store) return;
	const schema = table === 'games' ? RawgGameEntity : RawgCatalogEntity;
	for (const record of recordsOf(body)) {
		if (typeof record.id !== 'number' && typeof record.id !== 'string') {
			continue;
		}
		const parsed = schema.safeParse({ ...record, id: String(record.id) });
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[rawg] could not save a ${table} record`);
		}
	}
}

function rawgOperation<Id extends RawgOperationId>(
	id: Id,
): CorsairEndpoint<
	RawgContext,
	RawgEndpointInputs[Id],
	RawgEndpointOutputs[Id]
> {
	const route: Route = RAWG_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			string | number | boolean | undefined
		>;
		let path = route.path;
		const query: Record<string, string | number | boolean> = {};
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			if (name === 'id' && path.includes('{id}')) {
				path = path.replace('{id}', segment(value as string | number));
			} else {
				query[name] = value;
			}
		}
		const body = cleanPage(await rawgRequest(ctx.key, path, query));
		const result = EndpointOutputSchemas[id].parse(
			body,
		) as RawgEndpointOutputs[Id];
		if (route.table) await saveRecords(ctx, route.table, result);
		await logEventFromContext(
			ctx,
			`rawg.${id}`,
			{ count: recordsOf(result).length },
			'completed',
		);
		return result;
	};
}

export const gamesList = rawgOperation('games.list');
export const gamesGet = rawgOperation('games.get');
export const gamesAchievements = rawgOperation('games.achievements');
export const gamesAdditions = rawgOperation('games.additions');
export const gamesDevelopmentTeam = rawgOperation('games.developmentTeam');
export const gamesReddit = rawgOperation('games.reddit');
export const gamesScreenshots = rawgOperation('games.screenshots');
export const gamesSeries = rawgOperation('games.series');
export const gamesStores = rawgOperation('games.stores');
export const gamesMovies = rawgOperation('games.movies');
export const gamesParentGames = rawgOperation('games.parentGames');
export const gamesSuggested = rawgOperation('games.suggested');
export const gamesTwitch = rawgOperation('games.twitch');
export const gamesYoutube = rawgOperation('games.youtube');
export const creatorsList = rawgOperation('creators.list');
export const creatorsGet = rawgOperation('creators.get');
export const creatorRolesList = rawgOperation('creatorRoles.list');
export const developersList = rawgOperation('developers.list');
export const developersGet = rawgOperation('developers.get');
export const genresList = rawgOperation('genres.list');
export const genresGet = rawgOperation('genres.get');
export const platformsList = rawgOperation('platforms.list');
export const platformsGet = rawgOperation('platforms.get');
export const platformsParents = rawgOperation('platforms.parents');
export const publishersList = rawgOperation('publishers.list');
export const publishersGet = rawgOperation('publishers.get');
export const storesList = rawgOperation('stores.list');
export const storesGet = rawgOperation('stores.get');
export const tagsList = rawgOperation('tags.list');
export const tagsGet = rawgOperation('tags.get');
