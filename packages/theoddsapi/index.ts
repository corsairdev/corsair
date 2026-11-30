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
import type { TheOddsApiContext } from './context';
import {
	eventsList,
	eventsMarkets,
	eventsOdds,
	oddsGet,
	oddsLegacy,
	participantsList,
	scoresGet,
	sportsList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TheOddsApiSchema } from './schema';
export type { TheOddsApiContext };
const theOddsApiEndpointsNested = {
	sports: {
		list: sportsList,
	},
	odds: {
		get: oddsGet,
		legacy: oddsLegacy,
	},
	scores: {
		get: scoresGet,
	},
	events: {
		list: eventsList,
		odds: eventsOdds,
		markets: eventsMarkets,
	},
	participants: {
		list: participantsList,
	},
} as const;
const theOddsApiWebhooksNested = {} as const;
export const theOddsApiEndpointSchemas = {
	'sports.list': {
		input: EndpointInputSchemas['sports.list'],
		output: EndpointOutputSchemas['sports.list'],
	},
	'odds.get': {
		input: EndpointInputSchemas['odds.get'],
		output: EndpointOutputSchemas['odds.get'],
	},
	'scores.get': {
		input: EndpointInputSchemas['scores.get'],
		output: EndpointOutputSchemas['scores.get'],
	},
	'events.list': {
		input: EndpointInputSchemas['events.list'],
		output: EndpointOutputSchemas['events.list'],
	},
	'events.odds': {
		input: EndpointInputSchemas['events.odds'],
		output: EndpointOutputSchemas['events.odds'],
	},
	'events.markets': {
		input: EndpointInputSchemas['events.markets'],
		output: EndpointOutputSchemas['events.markets'],
	},
	'participants.list': {
		input: EndpointInputSchemas['participants.list'],
		output: EndpointOutputSchemas['participants.list'],
	},
	'odds.legacy': {
		input: EndpointInputSchemas['odds.legacy'],
		output: EndpointOutputSchemas['odds.legacy'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof theOddsApiEndpointsNested
>;
const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const theOddsApiEndpointMeta = {
	'sports.list': read(
		'List in-season sports. Bookmaker prices are not returned or stored.',
	),
	'odds.get': read(
		'Get upcoming odds for one sport. Bookmaker prices are not returned or stored.',
	),
	'scores.get': read(
		'Get scores for one sport. Bookmaker prices are not returned or stored.',
	),
	'events.list': read(
		'List upcoming events for one sport. Bookmaker prices are not returned or stored.',
	),
	'events.odds': read(
		'Get odds for one event. Bookmaker prices are not returned or stored.',
	),
	'events.markets': read(
		'Get markets for one event. Bookmaker prices are not returned or stored.',
	),
	'participants.list': read(
		'List participants for one sport. Bookmaker prices are not returned or stored.',
	),
	'odds.legacy': read(
		'Get odds from the v3 endpoint. Bookmaker prices are not returned or stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof theOddsApiEndpointsNested
>;
const defaultAuthType = 'api_key' as const satisfies AuthTypes;
export const theOddsApiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type TheOddsApiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalTheOddsApiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof theOddsApiEndpointsNested>;
};
export type TheOddsApiKeyBuilderContext =
	KeyBuilderContext<TheOddsApiPluginOptions>;
export type BaseTheOddsApiPlugin<T extends TheOddsApiPluginOptions> =
	CorsairPlugin<
		'theoddsapi',
		typeof TheOddsApiSchema,
		typeof theOddsApiEndpointsNested,
		typeof theOddsApiWebhooksNested,
		T,
		typeof defaultAuthType
	>;
export type InternalTheOddsApiPlugin =
	BaseTheOddsApiPlugin<TheOddsApiPluginOptions>;
export type ExternalTheOddsApiPlugin<T extends TheOddsApiPluginOptions> =
	BaseTheOddsApiPlugin<T>;
export function theoddsapi<const T extends TheOddsApiPluginOptions>(
	incomingOptions: TheOddsApiPluginOptions & T = {} as TheOddsApiPluginOptions &
		T,
): ExternalTheOddsApiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'theoddsapi',
		authConfig: theOddsApiAuthConfig,
		schema: TheOddsApiSchema,
		options,
		hooks: options.hooks,
		endpoints: theOddsApiEndpointsNested,
		webhooks: theOddsApiWebhooksNested,
		endpointMeta: theOddsApiEndpointMeta,
		endpointSchemas: theOddsApiEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: TheOddsApiKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('theoddsapi', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('theoddsapi', 'api_key');
			return '';
		},
	} satisfies InternalTheOddsApiPlugin;
}
