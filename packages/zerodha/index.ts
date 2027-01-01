import type {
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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { zerodhaEndpointsNested } from './endpoints';
import type {
	ZerodhaEndpointInputs,
	ZerodhaEndpointOutputs,
	ZerodhaOperation,
} from './endpoints/types';
import {
	ZerodhaEndpointInputSchemas,
	ZerodhaEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZerodhaSchema } from './schema';

export { ZerodhaUnconfirmedError } from './client';
export type {
	ZerodhaEndpointInputs,
	ZerodhaEndpointOutputs,
	ZerodhaOperation,
} from './endpoints/types';

export type ZerodhaPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** An access token of Kite's MCP server, for the default tenant. */
	key?: string;
	hooks?: InternalZerodhaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zerodhaEndpointsNested>;
};

export type ZerodhaContext = CorsairPluginContext<
	typeof ZerodhaSchema,
	ZerodhaPluginOptions
>;
export type ZerodhaKeyBuilderContext = KeyBuilderContext<ZerodhaPluginOptions>;
export type ZerodhaBoundEndpoints = BindEndpoints<
	typeof zerodhaEndpointsNested
>;
export type ZerodhaEndpoints = {
	[K in ZerodhaOperation]: CorsairEndpoint<
		ZerodhaContext,
		ZerodhaEndpointInputs[K],
		ZerodhaEndpointOutputs[K]
	>;
};

const schemas = <K extends ZerodhaOperation>(operation: K) =>
	({
		input: ZerodhaEndpointInputSchemas[operation],
		output: ZerodhaEndpointOutputSchemas[operation],
	}) as const;

export const zerodhaEndpointSchemas = {
	'account.profile': schemas('account.profile'),
	'account.margins': schemas('account.margins'),
	'account.session': schemas('account.session'),
	'portfolio.holdings': schemas('portfolio.holdings'),
	'portfolio.holdingsSummary': schemas('portfolio.holdingsSummary'),
	'portfolio.positions': schemas('portfolio.positions'),
	'portfolio.mutualFunds': schemas('portfolio.mutualFunds'),
	'orders.list': schemas('orders.list'),
	'orders.history': schemas('orders.history'),
	'orders.trades': schemas('orders.trades'),
	'orders.allTrades': schemas('orders.allTrades'),
	'orders.place': schemas('orders.place'),
	'orders.modify': schemas('orders.modify'),
	'orders.cancel': schemas('orders.cancel'),
	'orders.approvalStatus': schemas('orders.approvalStatus'),
	'orders.permissions': schemas('orders.permissions'),
	'gtt.list': schemas('gtt.list'),
	'gtt.place': schemas('gtt.place'),
	'gtt.placeTwoLeg': schemas('gtt.placeTwoLeg'),
	'gtt.modify': schemas('gtt.modify'),
	'gtt.modifyTwoLeg': schemas('gtt.modifyTwoLeg'),
	'gtt.delete': schemas('gtt.delete'),
	'alerts.list': schemas('alerts.list'),
	'alerts.get': schemas('alerts.get'),
	'alerts.create': schemas('alerts.create'),
	'alerts.createWithOrders': schemas('alerts.createWithOrders'),
	'alerts.modify': schemas('alerts.modify'),
	'alerts.modifyWithOrders': schemas('alerts.modifyWithOrders'),
	'alerts.delete': schemas('alerts.delete'),
	'market.quote': schemas('market.quote'),
	'market.lastPrice': schemas('market.lastPrice'),
	'market.ohlc': schemas('market.ohlc'),
	'market.historical': schemas('market.historical'),
	'market.search': schemas('market.search'),
	'market.optionChain': schemas('market.optionChain'),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof zerodhaEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
// Real money: an order, or something that sends one later without asking.
const trade = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const ON_KITE =
	'Nothing is sent by this call: it returns approval_url, and the owner approves on Kite within 5 minutes, unless they told Kite to stop asking this connection.';
const NO_SECOND_CHECK =
	'Kite does not ask the owner again before it sends an order.';
// The price is read just before the change, so it can still move in between.
const NOT_TRUE_YET =
	'Refused when the condition is already true just before Kite saves it, or cannot be checked.';

export const zerodhaEndpointMeta = {
	'account.profile': read(
		'Who is signed in: name, email, client ID, and the exchanges and products the account may use.',
	),
	'account.margins': read(
		'Cash and margin that can be used for trading, for shares and for commodities.',
	),
	'account.session': read(
		'Whether the Kite sign-in still works, and when it ends. It lasts 7 days at most.',
	),
	'portfolio.holdings': read(
		'Shares and ETFs in the demat account, with average price, current price and profit or loss. The owned quantity is quantity + t1_quantity + collateral_quantity.',
	),
	'portfolio.holdingsSummary': read(
		'Totals of the holdings: amount invested, value now, profit or loss in all and today.',
	),
	'portfolio.positions': read(
		'Open intraday, futures and options positions. Each can appear twice: view "net" is what is open now, "day" is what was traded today.',
	),
	'portfolio.mutualFunds': read('Mutual fund units held on Coin by Zerodha.'),
	'orders.list': read("Today's orders, also the rejected and cancelled ones."),
	'orders.history': read(
		'Each step one order went through, the newest last, with the reason if it was rejected.',
	),
	'orders.trades': read('The trades that filled one order.'),
	'orders.allTrades': read("All of today's trades."),
	'orders.place': trade(
		`Buy or sell on the exchange with real money. ${ON_KITE}`,
	),
	'orders.modify': trade(
		`Change the price, quantity or type of an open order. ${ON_KITE} Kite may refuse a change to MARKET or SL-M, since its server takes no market protection here: cancel and place a new order then.`,
	),
	'orders.cancel': trade(
		`Cancel an open order. What is filled already stays. ${ON_KITE}`,
	),
	'orders.approvalStatus': read(
		'What became of an order that waited for approval on Kite: still waiting, declined, expired, or sent, with its order ID. Look once after the owner says they are done, not in a loop.',
	),
	'orders.permissions': read(
		'Whether the owner let this connection trade without asking on Kite each time, and the page where they can take that back.',
	),
	'gtt.list': read(
		'GTT triggers: orders that Kite sends when a price is reached, within a year.',
	),
	'gtt.place': trade(
		`Have Kite send one limit order when the price reaches a trigger, on any day within a year. ${NO_SECOND_CHECK}`,
	),
	'gtt.placeTwoLeg': trade(
		`Have Kite send one of two limit orders, a target above the price or a stop-loss below it, whichever is reached first. ${NO_SECOND_CHECK}`,
	),
	'gtt.modify': trade(
		`Replace a single GTT trigger with the values given here. ${NO_SECOND_CHECK}`,
	),
	'gtt.modifyTwoLeg': trade(
		`Replace a two-leg GTT trigger with the values given here. ${NO_SECOND_CHECK}`,
	),
	'gtt.delete': trade(
		'Delete a GTT trigger, such as a stop-loss. The position is then no longer protected by it.',
	),
	'alerts.list': read('Price alerts, also the ones that place orders (ato).'),
	'alerts.get': read('One alert, and when it was triggered if asked for.'),
	'alerts.create': write(
		'Create an alert that notifies the owner when a price or another value is reached. It places no order.',
	),
	'alerts.createWithOrders': trade(
		`Create an alert that places up to 20 orders when its condition is met. ${NO_SECOND_CHECK} ${NOT_TRUE_YET}`,
	),
	'alerts.modify': write(
		'Replace the condition of an alert that places no orders. Send all of it. A disabled alert may be on again afterwards.',
	),
	'alerts.modifyWithOrders': trade(
		`Replace the condition and all orders of an alert. An alert without orders gets them. ${NO_SECOND_CHECK} A disabled alert may be on again afterwards. ${NOT_TRUE_YET}`,
	),
	'alerts.delete': trade(
		'Delete alerts for good. Orders that they would have placed are no longer placed.',
	),
	'market.quote': read(
		'Live price, volume, day range, circuit limits, open interest and the five best bids and offers, for up to 500 instruments.',
	),
	'market.lastPrice': read(
		'Only the last traded price, for up to 500 instruments.',
	),
	'market.ohlc': read(
		"Last price with today's open, high, low and the previous close, for up to 500 instruments.",
	),
	'market.historical': read(
		'Past candles from one minute to one day, for one instrument_token.',
	),
	'market.search': read(
		'Find shares, indices, futures and options by symbol, name or ISIN. Gives the instrument_token and lot_size that other operations need.',
	),
	'market.optionChain': read(
		'All strikes of an option chain for one expiry, with the call and put at each. Prices come from market.quote.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof zerodhaEndpointsNested>;

const defaultAuthType = 'oauth_2' as const;

export const zerodhaAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseZerodhaPlugin<T extends ZerodhaPluginOptions> = CorsairPlugin<
	'zerodha',
	typeof ZerodhaSchema,
	typeof zerodhaEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalZerodhaPlugin = BaseZerodhaPlugin<ZerodhaPluginOptions>;
export type ExternalZerodhaPlugin<T extends ZerodhaPluginOptions> =
	BaseZerodhaPlugin<T>;

const AUTHORIZE_URL = 'https://mcp.kite.trade/authorize';
const TOKEN_URL = 'https://mcp.kite.trade/token';
const RESOURCE = 'https://mcp.kite.trade/mcp';

export function zerodha<const T extends ZerodhaPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: ZerodhaPluginOptions & T = {} as ZerodhaPluginOptions & T,
): ExternalZerodhaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zerodha',
		authConfig: zerodhaAuthConfig,
		// Clients register themselves at https://mcp.kite.trade/register with their
		// redirect addresses and get no secret. Kite's server renews the sign-in itself
		// for up to 7 days and gives us no refresh token.
		oauthConfig: {
			providerName: 'Zerodha Kite',
			authUrl: AUTHORIZE_URL,
			tokenUrl: TOKEN_URL,
			scopes: ['default'],
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { resource: RESOURCE },
		},
		schema: ZerodhaSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: zerodhaEndpointsNested,
		webhooks: {} as const,
		endpointMeta: zerodhaEndpointMeta,
		endpointSchemas: zerodhaEndpointSchemas,
		webhookSchemas: {} as const,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
			DEFAULT: options.errorHandlers?.DEFAULT ?? errorHandlers.DEFAULT,
		},
		keyBuilder: async (ctx: ZerodhaKeyBuilderContext, source) => {
			if (source !== 'endpoint')
				throw new AuthMissingError('zerodha', 'oauth_2');
			if (
				options.key &&
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false
			)
				return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'zerodha',
					tokenUrl: TOKEN_URL,
				});
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'zerodha');
			throw new AuthMissingError('zerodha', 'oauth_2');
		},
	} satisfies InternalZerodhaPlugin;
}
