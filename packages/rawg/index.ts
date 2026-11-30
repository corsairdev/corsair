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

const rawgEndpointMeta = {
	'games.list': read(
		'List games. Only id, name, and slug are returned or stored.',
	),
	'games.get': read(
		'Get one game. Only id, name, and slug are returned or stored.',
	),
	'games.achievements': read(
		"List a game's achievements. Only id, name, and slug are returned or stored.",
	),
	'games.additions': read(
		"List a game's additions. Only id, name, and slug are returned or stored.",
	),
	'games.developmentTeam': read(
		"List a game's development team. Only id, name, and slug are returned or stored.",
	),
	'games.reddit': read(
		"List a game's Reddit posts. Only id, name, and slug are returned or stored.",
	),
	'games.screenshots': read(
		"List a game's screenshots. Only id, name, and slug are returned or stored.",
	),
	'games.series': read(
		"List a game's series. Only id, name, and slug are returned or stored.",
	),
	'games.stores': read(
		"List a game's store links. Only id, name, and slug are returned or stored.",
	),
	'games.movies': read(
		"List a game's movies. Only id, name, and slug are returned or stored.",
	),
	'games.parentGames': read(
		"List a game's parent games. Only id, name, and slug are returned or stored.",
	),
	'creators.list': read(
		'List creators. Only id, name, and slug are returned or stored.',
	),
	'creators.get': read(
		'Get one creator. Only id, name, and slug are returned or stored.',
	),
	'creatorRoles.list': read(
		'List creator roles. Only id, name, and slug are returned or stored.',
	),
	'developers.list': read(
		'List developers. Only id, name, and slug are returned or stored.',
	),
	'developers.get': read(
		'Get one developer. Only id, name, and slug are returned or stored.',
	),
	'genres.list': read(
		'List genres. Only id, name, and slug are returned or stored.',
	),
	'genres.get': read(
		'Get one genre. Only id, name, and slug are returned or stored.',
	),
	'platforms.list': read(
		'List platforms. Only id, name, and slug are returned or stored.',
	),
	'platforms.get': read(
		'Get one platform. Only id, name, and slug are returned or stored.',
	),
	'platforms.parents': read(
		'List parent platforms. Only id, name, and slug are returned or stored.',
	),
	'publishers.list': read(
		'List publishers. Only id, name, and slug are returned or stored.',
	),
	'publishers.get': read(
		'Get one publisher. Only id, name, and slug are returned or stored.',
	),
	'stores.list': read(
		'List stores. Only id, name, and slug are returned or stored.',
	),
	'stores.get': read(
		'Get one store. Only id, name, and slug are returned or stored.',
	),
	'tags.list': read(
		'List tags. Only id, name, and slug are returned or stored.',
	),
	'tags.get': read(
		'Get one tag. Only id, name, and slug are returned or stored.',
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
