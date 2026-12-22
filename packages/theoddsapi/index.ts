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
	historicalEventMarkets,
	historicalEventOdds,
	historicalEvents,
	historicalOdds,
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
export type {
	TheOddsApiEndpointInputs,
	TheOddsApiEndpointOutputs,
	TheOddsApiOperationId,
} from './endpoints/types';
export { TheOddsApiSchema } from './schema';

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
	historical: {
		odds: historicalOdds,
		events: historicalEvents,
		eventOdds: historicalEventOdds,
		eventMarkets: historicalEventMarkets,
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
	'historical.odds': {
		input: EndpointInputSchemas['historical.odds'],
		output: EndpointOutputSchemas['historical.odds'],
	},
	'historical.events': {
		input: EndpointInputSchemas['historical.events'],
		output: EndpointOutputSchemas['historical.events'],
	},
	'historical.eventOdds': {
		input: EndpointInputSchemas['historical.eventOdds'],
		output: EndpointOutputSchemas['historical.eventOdds'],
	},
	'historical.eventMarkets': {
		input: EndpointInputSchemas['historical.eventMarkets'],
		output: EndpointOutputSchemas['historical.eventMarkets'],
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

/**
 * Every route only reads. Most spend usage credits from the plan's monthly
 * quota (a metered read, PLUGIN_PR_RULES R8); each description gives the cost.
 */
const theOddsApiEndpointMeta = {
	'sports.list': read(
		'List sports and leagues with their keys (in season only unless all is true). Free: costs no usage credits.',
	),
	'odds.get': read(
		"Get live and upcoming games for a sport with each bookmaker's prices for the chosen markets (h2h, spreads, totals, outrights) and regions. Costs 1 credit per market per region; an empty result costs nothing.",
	),
	'scores.get': read(
		'Get live, upcoming and (with daysFrom 1-3) recently completed games for a sport with their scores. Costs 1 credit, or 2 with daysFrom.',
	),
	'events.list': read(
		'List live and upcoming events for a sport (id, teams, start time) without odds. Free: costs no usage credits.',
	),
	'events.odds': read(
		"Get one event's odds for any market, including player props and alternate lines. Costs 1 credit per market returned per region.",
	),
	'events.markets': read(
		'List the market keys each bookmaker currently offers for one event. Costs 1 credit.',
	),
	'participants.list': read(
		'List the teams or players of a sport (id and full name). Costs 1 credit.',
	),
	'historical.odds': read(
		"Get a sport's odds as they were at a past time (snapshots every 5-10 minutes since June 2020), with the previous and next snapshot times. Paid plans only; costs 10 credits per market per region.",
	),
	'historical.events': read(
		"List a sport's events as they were at a past time, without odds, with the previous and next snapshot times. Costs 1 credit (nothing when empty); answered on a free key in our 12-02 test.",
	),
	'historical.eventOdds': read(
		"Get one event's odds for any market as they were at a past time (take the event id from historical.events). Paid plans only; costs 10 credits per market returned per region.",
	),
	'historical.eventMarkets': read(
		'List the market keys each bookmaker offered for one event at a past time (the event must have existed then; take its id from historical.events). Costs 1 credit; answered on a free key in our 12-02 test.',
	),
	'odds.legacy': read(
		'Get odds from the legacy v3 API (`/v3/odds`, one region and market). Prefer odds.get; kept for callers still on v3. Costs 1 credit.',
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
