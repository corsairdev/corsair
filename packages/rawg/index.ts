import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { RawgContext } from './context';
import {
	creatorRolesList,
	creatorsGet,
	creatorsList,
	developersGet,
	developersList,
	gamesAchievements,
	gamesAdditions,
	gamesDevelopmentTeam,
	gamesGet,
	gamesList,
	gamesMovies,
	gamesParentGames,
	gamesReddit,
	gamesScreenshots,
	gamesSeries,
	gamesStores,
	gamesSuggested,
	gamesTwitch,
	gamesYoutube,
	genresGet,
	genresList,
	platformsGet,
	platformsList,
	platformsParents,
	publishersGet,
	publishersList,
	storesGet,
	storesList,
	tagsGet,
	tagsList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RawgSchema } from './schema';

export type { RawgContext };
export type {
	RawgEndpointInputs,
	RawgEndpointOutputs,
	RawgOperationId,
} from './endpoints/types';
export { RawgSchema } from './schema';

const rawgEndpointsNested = {
	games: {
		list: gamesList,
		get: gamesGet,
		achievements: gamesAchievements,
		additions: gamesAdditions,
		developmentTeam: gamesDevelopmentTeam,
		reddit: gamesReddit,
		screenshots: gamesScreenshots,
		series: gamesSeries,
		stores: gamesStores,
		movies: gamesMovies,
		parentGames: gamesParentGames,
		suggested: gamesSuggested,
		twitch: gamesTwitch,
		youtube: gamesYoutube,
	},
	creators: {
		list: creatorsList,
		get: creatorsGet,
	},
	creatorRoles: {
		list: creatorRolesList,
	},
	developers: {
		list: developersList,
		get: developersGet,
	},
	genres: {
		list: genresList,
		get: genresGet,
	},
	platforms: {
		list: platformsList,
		get: platformsGet,
		parents: platformsParents,
	},
	publishers: {
		list: publishersList,
		get: publishersGet,
	},
	stores: {
		list: storesList,
		get: storesGet,
	},
	tags: {
		list: tagsList,
		get: tagsGet,
	},
} as const;

const rawgWebhooksNested = {} as const;

export const rawgEndpointSchemas = {
	'games.list': {
		input: EndpointInputSchemas['games.list'],
		output: EndpointOutputSchemas['games.list'],
	},
	'games.get': {
		input: EndpointInputSchemas['games.get'],
		output: EndpointOutputSchemas['games.get'],
	},
	'games.achievements': {
		input: EndpointInputSchemas['games.achievements'],
		output: EndpointOutputSchemas['games.achievements'],
	},
	'games.additions': {
		input: EndpointInputSchemas['games.additions'],
		output: EndpointOutputSchemas['games.additions'],
	},
	'games.developmentTeam': {
		input: EndpointInputSchemas['games.developmentTeam'],
		output: EndpointOutputSchemas['games.developmentTeam'],
	},
	'games.reddit': {
		input: EndpointInputSchemas['games.reddit'],
		output: EndpointOutputSchemas['games.reddit'],
	},
	'games.screenshots': {
		input: EndpointInputSchemas['games.screenshots'],
		output: EndpointOutputSchemas['games.screenshots'],
	},
	'games.series': {
		input: EndpointInputSchemas['games.series'],
		output: EndpointOutputSchemas['games.series'],
	},
	'games.stores': {
		input: EndpointInputSchemas['games.stores'],
		output: EndpointOutputSchemas['games.stores'],
	},
	'games.movies': {
		input: EndpointInputSchemas['games.movies'],
		output: EndpointOutputSchemas['games.movies'],
	},
	'games.parentGames': {
		input: EndpointInputSchemas['games.parentGames'],
		output: EndpointOutputSchemas['games.parentGames'],
	},
	'games.suggested': {
		input: EndpointInputSchemas['games.suggested'],
		output: EndpointOutputSchemas['games.suggested'],
	},
	'games.twitch': {
		input: EndpointInputSchemas['games.twitch'],
		output: EndpointOutputSchemas['games.twitch'],
	},
	'games.youtube': {
		input: EndpointInputSchemas['games.youtube'],
		output: EndpointOutputSchemas['games.youtube'],
	},
	'creators.list': {
		input: EndpointInputSchemas['creators.list'],
		output: EndpointOutputSchemas['creators.list'],
	},
	'creators.get': {
		input: EndpointInputSchemas['creators.get'],
		output: EndpointOutputSchemas['creators.get'],
	},
	'creatorRoles.list': {
		input: EndpointInputSchemas['creatorRoles.list'],
		output: EndpointOutputSchemas['creatorRoles.list'],
	},
	'developers.list': {
		input: EndpointInputSchemas['developers.list'],
		output: EndpointOutputSchemas['developers.list'],
	},
	'developers.get': {
		input: EndpointInputSchemas['developers.get'],
		output: EndpointOutputSchemas['developers.get'],
	},
	'genres.list': {
		input: EndpointInputSchemas['genres.list'],
		output: EndpointOutputSchemas['genres.list'],
	},
	'genres.get': {
		input: EndpointInputSchemas['genres.get'],
		output: EndpointOutputSchemas['genres.get'],
	},
	'platforms.list': {
		input: EndpointInputSchemas['platforms.list'],
		output: EndpointOutputSchemas['platforms.list'],
	},
	'platforms.get': {
		input: EndpointInputSchemas['platforms.get'],
		output: EndpointOutputSchemas['platforms.get'],
	},
	'platforms.parents': {
		input: EndpointInputSchemas['platforms.parents'],
		output: EndpointOutputSchemas['platforms.parents'],
	},
	'publishers.list': {
		input: EndpointInputSchemas['publishers.list'],
		output: EndpointOutputSchemas['publishers.list'],
	},
	'publishers.get': {
		input: EndpointInputSchemas['publishers.get'],
		output: EndpointOutputSchemas['publishers.get'],
	},
	'stores.list': {
		input: EndpointInputSchemas['stores.list'],
		output: EndpointOutputSchemas['stores.list'],
	},
	'stores.get': {
		input: EndpointInputSchemas['stores.get'],
		output: EndpointOutputSchemas['stores.get'],
	},
	'tags.list': {
		input: EndpointInputSchemas['tags.list'],
		output: EndpointOutputSchemas['tags.list'],
	},
	'tags.get': {
		input: EndpointInputSchemas['tags.get'],
		output: EndpointOutputSchemas['tags.get'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof rawgEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

/** Every RAWG route is a read; each call counts against the key's monthly request quota. */
const rawgEndpointMeta = {
	'games.list': read(
		'Search and filter the game catalog (by name, platform, store, genre, tag, developer, publisher, creator, release date, Metacritic score), one page at a time. Returns each game with rating, release date, platforms, genres, tags and stores.',
	),
	'games.get': read(
		'Get one game by id or slug: description, release date, ratings, Metacritic score and URL, website, platforms with requirements, developers, publishers, genres, tags and counts of screenshots, trailers and achievements.',
	),
	'games.achievements': read(
		"List a game's achievements with name, description, image and the percent of players who earned each.",
	),
	'games.additions': read(
		"List a game's DLCs, GOTY and other editions, and companion apps.",
	),
	'games.developmentTeam': read(
		"List the people credited on a game's development team, with their positions.",
	),
	'games.reddit': read("List the newest posts from the game's subreddit."),
	'games.screenshots': read(
		"List a game's screenshots (image URL, width, height).",
	),
	'games.series': read('List the other games in the same series.'),
	'games.stores': read(
		'List links to the stores that sell the game (store id and URL).',
	),
	'games.movies': read(
		"List a game's trailers with preview image and video URLs.",
	),
	'games.parentGames': read('List the parent games of a DLC or edition.'),
	'games.suggested': read(
		'List games that look like this one. RAWG serves this to business and enterprise API plans only; other keys get an error.',
	),
	'games.twitch': read(
		'List Twitch streams linked to the game. RAWG serves this to business and enterprise API plans only; other keys get an error.',
	),
	'games.youtube': read(
		'List YouTube videos linked to the game. RAWG serves this to business and enterprise API plans only; other keys get an error.',
	),
	'creators.list': read(
		'List game creators (people) with their positions and best-known games.',
	),
	'creators.get': read(
		'Get one creator by id or slug, with description, rating and game count.',
	),
	'creatorRoles.list': read(
		'List the creator positions RAWG uses (writer, composer, director...).',
	),
	'developers.list': read('List game developers with game counts.'),
	'developers.get': read(
		'Get one developer by id or slug, with description and game count.',
	),
	'genres.list': read('List genres with game counts and a few top games each.'),
	'genres.get': read(
		'Get one genre by id or slug, with description and game count.',
	),
	'platforms.list': read(
		'List platforms (PC, PlayStation 5, Nintendo Switch...) with game counts and release years.',
	),
	'platforms.get': read(
		'Get one platform by id or slug, with description, game count and release years.',
	),
	'platforms.parents': read(
		'List parent platforms (PlayStation, Xbox, Nintendo...) with the platforms under each.',
	),
	'publishers.list': read('List game publishers with game counts.'),
	'publishers.get': read(
		'Get one publisher by id or slug, with description and game count.',
	),
	'stores.list': read(
		'List storefronts (Steam, PlayStation Store, GOG...) with domains and game counts.',
	),
	'stores.get': read(
		'Get one store by id or slug, with description, domain and game count.',
	),
	'tags.list': read(
		'List tags (singleplayer, open world...) with game counts.',
	),
	'tags.get': read(
		'Get one tag by id or slug, with description and game count.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof rawgEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const rawgAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RawgPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalRawgPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rawgEndpointsNested>;
};

export type RawgKeyBuilderContext = KeyBuilderContext<RawgPluginOptions>;

export type BaseRawgPlugin<T extends RawgPluginOptions> = CorsairPlugin<
	'rawg',
	typeof RawgSchema,
	typeof rawgEndpointsNested,
	typeof rawgWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalRawgPlugin = BaseRawgPlugin<RawgPluginOptions>;
export type ExternalRawgPlugin<T extends RawgPluginOptions> = BaseRawgPlugin<T>;

export function rawg<const T extends RawgPluginOptions>(
	incomingOptions: RawgPluginOptions & T = {} as RawgPluginOptions & T,
): ExternalRawgPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'rawg',
		authConfig: rawgAuthConfig,
		schema: RawgSchema,
		options,
		hooks: options.hooks,
		endpoints: rawgEndpointsNested,
		webhooks: rawgWebhooksNested,
		endpointMeta: rawgEndpointMeta,
		endpointSchemas: rawgEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: RawgKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('rawg', 'api_key');
				return key;
			}
			if (source === 'endpoint') throw new AuthMissingError('rawg', 'api_key');
			return '';
		},
	} satisfies InternalRawgPlugin;
}
