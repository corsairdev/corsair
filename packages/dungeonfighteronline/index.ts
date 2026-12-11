import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	Auction,
	AvatarMarket,
	Characters,
	Items,
	Jobs,
	Servers,
	Sets,
	Skills,
} from './endpoints';
import type {
	DungeonFighterOnlineEndpointInputs,
	DungeonFighterOnlineEndpointOutputs,
} from './endpoints/types';
import {
	DungeonFighterOnlineEndpointInputSchemas,
	DungeonFighterOnlineEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DungeonFighterOnlineSchema } from './schema';

export type DungeonFighterOnlinePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: 'global' | 'korea';
	hooks?: InternalDungeonFighterOnlinePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof dungeonfighteronlineEndpointsNested
	>;
};

export type DungeonFighterOnlineContext = CorsairPluginContext<
	typeof DungeonFighterOnlineSchema,
	DungeonFighterOnlinePluginOptions
>;

export type DungeonFighterOnlineKeyBuilderContext =
	KeyBuilderContext<DungeonFighterOnlinePluginOptions>;
export type DungeonFighterOnlineBoundEndpoints = BindEndpoints<
	typeof dungeonfighteronlineEndpointsNested
>;

type DungeonFighterOnlineEndpoint<
	K extends keyof DungeonFighterOnlineEndpointOutputs,
> = CorsairEndpoint<
	DungeonFighterOnlineContext,
	DungeonFighterOnlineEndpointInputs[K],
	DungeonFighterOnlineEndpointOutputs[K]
>;

export type DungeonFighterOnlineEndpoints = {
	serversGet: DungeonFighterOnlineEndpoint<'serversGet'>;
	charactersSearch: DungeonFighterOnlineEndpoint<'charactersSearch'>;
	charactersGet: DungeonFighterOnlineEndpoint<'charactersGet'>;
	charactersTimeline: DungeonFighterOnlineEndpoint<'charactersTimeline'>;
	charactersStatus: DungeonFighterOnlineEndpoint<'charactersStatus'>;
	charactersEquipment: DungeonFighterOnlineEndpoint<'charactersEquipment'>;
	charactersAvatar: DungeonFighterOnlineEndpoint<'charactersAvatar'>;
	charactersCreature: DungeonFighterOnlineEndpoint<'charactersCreature'>;
	charactersOath: DungeonFighterOnlineEndpoint<'charactersOath'>;
	charactersMistAssimilation: DungeonFighterOnlineEndpoint<'charactersMistAssimilation'>;
	charactersSkillStyle: DungeonFighterOnlineEndpoint<'charactersSkillStyle'>;
	charactersBuffEquipment: DungeonFighterOnlineEndpoint<'charactersBuffEquipment'>;
	charactersBuffAvatar: DungeonFighterOnlineEndpoint<'charactersBuffAvatar'>;
	charactersBuffCreature: DungeonFighterOnlineEndpoint<'charactersBuffCreature'>;
	charactersFame: DungeonFighterOnlineEndpoint<'charactersFame'>;
	itemsSearch: DungeonFighterOnlineEndpoint<'itemsSearch'>;
	itemsGet: DungeonFighterOnlineEndpoint<'itemsGet'>;
	itemsShop: DungeonFighterOnlineEndpoint<'itemsShop'>;
	itemsObtain: DungeonFighterOnlineEndpoint<'itemsObtain'>;
	itemsMulti: DungeonFighterOnlineEndpoint<'itemsMulti'>;
	itemsHashtags: DungeonFighterOnlineEndpoint<'itemsHashtags'>;
	setsSearch: DungeonFighterOnlineEndpoint<'setsSearch'>;
	setsGet: DungeonFighterOnlineEndpoint<'setsGet'>;
	setsMulti: DungeonFighterOnlineEndpoint<'setsMulti'>;
	jobsList: DungeonFighterOnlineEndpoint<'jobsList'>;
	skillsList: DungeonFighterOnlineEndpoint<'skillsList'>;
	skillsGet: DungeonFighterOnlineEndpoint<'skillsGet'>;
	skillsMulti: DungeonFighterOnlineEndpoint<'skillsMulti'>;
	auctionSearch: DungeonFighterOnlineEndpoint<'auctionSearch'>;
	auctionGet: DungeonFighterOnlineEndpoint<'auctionGet'>;
	auctionSoldSearch: DungeonFighterOnlineEndpoint<'auctionSoldSearch'>;
	avatarMarketSearch: DungeonFighterOnlineEndpoint<'avatarMarketSearch'>;
	avatarMarketGet: DungeonFighterOnlineEndpoint<'avatarMarketGet'>;
	avatarMarketSoldSearch: DungeonFighterOnlineEndpoint<'avatarMarketSoldSearch'>;
	avatarMarketGetSold: DungeonFighterOnlineEndpoint<'avatarMarketGetSold'>;
	avatarMarketHashtags: DungeonFighterOnlineEndpoint<'avatarMarketHashtags'>;
};

const dungeonfighteronlineEndpointsNested = {
	servers: { get: Servers.get },
	characters: {
		search: Characters.search,
		get: Characters.get,
		timeline: Characters.timeline,
		status: Characters.status,
		equipment: Characters.equipment,
		avatar: Characters.avatar,
		creature: Characters.creature,
		oath: Characters.oath,
		mistAssimilation: Characters.mistAssimilation,
		skillStyle: Characters.skillStyle,
		buffEquipment: Characters.buffEquipment,
		buffAvatar: Characters.buffAvatar,
		buffCreature: Characters.buffCreature,
		fame: Characters.fame,
	},
	items: {
		search: Items.search,
		get: Items.get,
		shop: Items.shop,
		obtain: Items.obtain,
		multi: Items.multi,
		hashtags: Items.hashtags,
	},
	sets: { search: Sets.search, get: Sets.get, multi: Sets.multi },
	jobs: { list: Jobs.list },
	skills: { list: Skills.list, get: Skills.get, multi: Skills.multi },
	auction: {
		search: Auction.search,
		get: Auction.get,
		soldSearch: Auction.soldSearch,
	},
	avatarMarket: {
		search: AvatarMarket.search,
		get: AvatarMarket.get,
		soldSearch: AvatarMarket.soldSearch,
		getSold: AvatarMarket.getSold,
		hashtags: AvatarMarket.hashtags,
	},
} as const;

export const dungeonfighteronlineEndpointSchemas = {
	'servers.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.serversGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.serversGet,
	},
	'characters.search': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersSearch,
	},
	'characters.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersGet,
	},
	'characters.timeline': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersTimeline,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersTimeline,
	},
	'characters.status': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersStatus,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersStatus,
	},
	'characters.equipment': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersEquipment,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersEquipment,
	},
	'characters.avatar': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersAvatar,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersAvatar,
	},
	'characters.creature': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersCreature,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersCreature,
	},
	'characters.oath': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersOath,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersOath,
	},
	'characters.mistAssimilation': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersMistAssimilation,
		output:
			DungeonFighterOnlineEndpointOutputSchemas.charactersMistAssimilation,
	},
	'characters.skillStyle': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersSkillStyle,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersSkillStyle,
	},
	'characters.buffEquipment': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersBuffEquipment,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersBuffEquipment,
	},
	'characters.buffAvatar': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersBuffAvatar,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersBuffAvatar,
	},
	'characters.buffCreature': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersBuffCreature,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersBuffCreature,
	},
	'characters.fame': {
		input: DungeonFighterOnlineEndpointInputSchemas.charactersFame,
		output: DungeonFighterOnlineEndpointOutputSchemas.charactersFame,
	},
	'items.search': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsSearch,
	},
	'items.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsGet,
	},
	'items.shop': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsShop,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsShop,
	},
	'items.obtain': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsObtain,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsObtain,
	},
	'items.multi': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsMulti,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsMulti,
	},
	'items.hashtags': {
		input: DungeonFighterOnlineEndpointInputSchemas.itemsHashtags,
		output: DungeonFighterOnlineEndpointOutputSchemas.itemsHashtags,
	},
	'sets.search': {
		input: DungeonFighterOnlineEndpointInputSchemas.setsSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.setsSearch,
	},
	'sets.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.setsGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.setsGet,
	},
	'sets.multi': {
		input: DungeonFighterOnlineEndpointInputSchemas.setsMulti,
		output: DungeonFighterOnlineEndpointOutputSchemas.setsMulti,
	},
	'jobs.list': {
		input: DungeonFighterOnlineEndpointInputSchemas.jobsList,
		output: DungeonFighterOnlineEndpointOutputSchemas.jobsList,
	},
	'skills.list': {
		input: DungeonFighterOnlineEndpointInputSchemas.skillsList,
		output: DungeonFighterOnlineEndpointOutputSchemas.skillsList,
	},
	'skills.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.skillsGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.skillsGet,
	},
	'skills.multi': {
		input: DungeonFighterOnlineEndpointInputSchemas.skillsMulti,
		output: DungeonFighterOnlineEndpointOutputSchemas.skillsMulti,
	},
	'auction.search': {
		input: DungeonFighterOnlineEndpointInputSchemas.auctionSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.auctionSearch,
	},
	'auction.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.auctionGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.auctionGet,
	},
	'auction.soldSearch': {
		input: DungeonFighterOnlineEndpointInputSchemas.auctionSoldSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.auctionSoldSearch,
	},
	'avatarMarket.search': {
		input: DungeonFighterOnlineEndpointInputSchemas.avatarMarketSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.avatarMarketSearch,
	},
	'avatarMarket.get': {
		input: DungeonFighterOnlineEndpointInputSchemas.avatarMarketGet,
		output: DungeonFighterOnlineEndpointOutputSchemas.avatarMarketGet,
	},
	'avatarMarket.soldSearch': {
		input: DungeonFighterOnlineEndpointInputSchemas.avatarMarketSoldSearch,
		output: DungeonFighterOnlineEndpointOutputSchemas.avatarMarketSoldSearch,
	},
	'avatarMarket.getSold': {
		input: DungeonFighterOnlineEndpointInputSchemas.avatarMarketGetSold,
		output: DungeonFighterOnlineEndpointOutputSchemas.avatarMarketGetSold,
	},
	'avatarMarket.hashtags': {
		input: DungeonFighterOnlineEndpointInputSchemas.avatarMarketHashtags,
		output: DungeonFighterOnlineEndpointOutputSchemas.avatarMarketHashtags,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof dungeonfighteronlineEndpointsNested
>;

const dungeonfighteronlineEndpointMeta = {
	'servers.get': {
		riskLevel: 'read',
		description: 'List the DFO game servers',
	},
	'characters.search': {
		riskLevel: 'read',
		description: 'Search characters by name, server, and class',
	},
	'characters.get': {
		riskLevel: 'read',
		description: 'Get a character’s basic profile',
	},
	'characters.timeline': {
		riskLevel: 'read',
		description: 'Read a character’s dated game history on the Korean API',
	},
	'characters.status': {
		riskLevel: 'read',
		description: 'Get a character’s latest available combat statistics',
	},
	'characters.equipment': {
		riskLevel: 'read',
		description: 'Get currently equipped character equipment',
	},
	'characters.avatar': {
		riskLevel: 'read',
		description: 'Get the character’s equipped avatar items',
	},
	'characters.creature': {
		riskLevel: 'read',
		description: 'Get the character’s equipped creature',
	},
	'characters.oath': {
		riskLevel: 'read',
		description: 'Get the character’s equipped oath information',
	},
	'characters.mistAssimilation': {
		riskLevel: 'read',
		description: 'Get the character’s Mist Assimilation information',
	},
	'characters.skillStyle': {
		riskLevel: 'read',
		description: 'Get the character’s skill style configuration',
	},
	'characters.buffEquipment': {
		riskLevel: 'read',
		description: 'Get equipment used for the character’s buff skill',
	},
	'characters.buffAvatar': {
		riskLevel: 'read',
		description: 'Get avatars used for the character’s buff skill',
	},
	'characters.buffCreature': {
		riskLevel: 'read',
		description: 'Get the creature used for the character’s buff skill',
	},
	'characters.fame': {
		riskLevel: 'read',
		description: 'Search active level 110+ characters by fame range',
	},
	'items.search': {
		riskLevel: 'read',
		description: 'Search currently obtainable DFO items',
	},
	'items.get': {
		riskLevel: 'read',
		description: 'Get detailed information about one DFO item',
	},
	'items.shop': {
		riskLevel: 'read',
		description: 'Get documented in-game shop sell information for an item',
	},
	'items.obtain': {
		riskLevel: 'read',
		description: 'Get documented acquisition sources for one item',
	},
	'items.multi': {
		riskLevel: 'read',
		description: 'Get details for up to 15 DFO items',
	},
	'items.hashtags': {
		riskLevel: 'read',
		description: 'List item search hashtags',
	},
	'sets.search': {
		riskLevel: 'read',
		description: 'Search DFO set items by name',
	},
	'sets.get': {
		riskLevel: 'read',
		description: 'Get details about one DFO set item',
	},
	'sets.multi': {
		riskLevel: 'read',
		description: 'Get details for up to 15 set items on the Korean API',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List DFO character classes and advancements',
	},
	'skills.list': {
		riskLevel: 'read',
		description: 'List skills for a class advancement',
	},
	'skills.get': {
		riskLevel: 'read',
		description: 'Get detailed information about one class skill',
	},
	'skills.multi': {
		riskLevel: 'read',
		description: 'Get details for up to 10 skills in a class',
	},
	'auction.search': {
		riskLevel: 'read',
		description: 'Search current auction listings by item and filters',
	},
	'auction.get': {
		riskLevel: 'read',
		description: 'Get one current auction listing by auction number',
	},
	'auction.soldSearch': {
		riskLevel: 'read',
		description: 'Search recent DFO auction sale history',
	},
	'avatarMarket.search': {
		riskLevel: 'read',
		description: 'Search active DFO avatar-market listings',
	},
	'avatarMarket.get': {
		riskLevel: 'read',
		description: 'Get an active avatar-market listing by goods number',
	},
	'avatarMarket.soldSearch': {
		riskLevel: 'read',
		description: 'Search avatar-market sale history',
	},
	'avatarMarket.getSold': {
		riskLevel: 'read',
		description: 'Get one sold avatar-market listing by goods number',
	},
	'avatarMarket.hashtags': {
		riskLevel: 'read',
		description: 'List avatar-market hashtag values',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof dungeonfighteronlineEndpointsNested
>;

export const dungeonfighteronlineAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseDungeonFighterOnlinePlugin<
	T extends DungeonFighterOnlinePluginOptions,
> = CorsairPlugin<
	'dungeonfighteronline',
	typeof DungeonFighterOnlineSchema,
	typeof dungeonfighteronlineEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;

export type InternalDungeonFighterOnlinePlugin =
	BaseDungeonFighterOnlinePlugin<DungeonFighterOnlinePluginOptions>;
export type ExternalDungeonFighterOnlinePlugin<
	T extends DungeonFighterOnlinePluginOptions,
> = BaseDungeonFighterOnlinePlugin<T>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export function dungeonfighteronline<
	const T extends DungeonFighterOnlinePluginOptions,
>(
	incomingOptions: DungeonFighterOnlinePluginOptions &
		T = {} as DungeonFighterOnlinePluginOptions & T,
): ExternalDungeonFighterOnlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtInHandlers } = errorHandlers;
	const { DEFAULT: callerDefault, ...callerHandlers } =
		options.errorHandlers ?? {};

	return {
		id: 'dungeonfighteronline',
		authConfig: dungeonfighteronlineAuthConfig,
		schema: DungeonFighterOnlineSchema,
		options,
		hooks: options.hooks,
		endpoints: dungeonfighteronlineEndpointsNested,
		webhooks: {},
		endpointMeta: dungeonfighteronlineEndpointMeta,
		endpointSchemas: dungeonfighteronlineEndpointSchemas,
		errorHandlers: {
			...callerHandlers,
			...builtInHandlers,
			...callerHandlers,
			DEFAULT: callerDefault ?? builtInDefault,
		},
		keyBuilder: async (ctx: DungeonFighterOnlineKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (!ctx.keys)
				throw new AuthMissingError('dungeonfighteronline', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey)
				throw new AuthMissingError('dungeonfighteronline', 'api_key');
			return apiKey;
		},
	} satisfies InternalDungeonFighterOnlinePlugin;
}

export type {
	DungeonFighterOnlineEndpointInputs,
	DungeonFighterOnlineEndpointOutputs,
	DungeonFighterOnlineResponse,
} from './endpoints/types';
