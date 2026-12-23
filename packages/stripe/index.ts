import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	Balance,
	Charges,
	Coupons,
	Customers,
	PaymentIntents,
	Prices,
	Sources,
	Tokens,
} from './endpoints';
import {
	stripeGeneratedEndpointMeta,
	stripeGeneratedEndpointSchemas,
	stripeGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import type {
	StripeEndpointInputs,
	StripeEndpointOutputs,
} from './endpoints/types';
import {
	StripeEndpointInputSchemas,
	StripeEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { StripeSchema } from './schema';
import {
	ChargeWebhooks,
	CouponWebhooks,
	CustomerWebhooks,
	PaymentIntentWebhooks,
	PingWebhooks,
} from './webhooks';
import { stripeWebhookContract } from './webhooks/contract';
import { resolveStripeOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';
import { matchStripeTenantWebhook } from './webhooks/tenant-matcher';
import type {
	StripeChargeFailedEvent,
	StripeChargeRefundedEvent,
	StripeChargeSucceededEvent,
	StripeCouponCreatedEvent,
	StripeCouponDeletedEvent,
	StripeCustomerCreatedEvent,
	StripeCustomerDeletedEvent,
	StripeCustomerUpdatedEvent,
	StripePaymentIntentFailedEvent,
	StripePaymentIntentSucceededEvent,
	StripePingEvent,
	StripeWebhookOutputs,
} from './webhooks/types';
import {
	StripeChargeFailedEventSchema,
	StripeChargeRefundedEventSchema,
	StripeChargeSucceededEventSchema,
	StripeCouponCreatedEventSchema,
	StripeCouponDeletedEventSchema,
	StripeCustomerCreatedEventSchema,
	StripeCustomerDeletedEventSchema,
	StripeCustomerUpdatedEventSchema,
	StripePaymentIntentFailedEventSchema,
	StripePaymentIntentSucceededEventSchema,
	StripePingEventSchema,
} from './webhooks/types';

export type StripePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalStripePlugin['hooks'];
	webhookHooks?: InternalStripePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Stripe plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Stripe endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof stripeEndpointsNested>;
};

export type StripeContext = CorsairPluginContext<
	typeof StripeSchema,
	StripePluginOptions
>;

export type StripeKeyBuilderContext = KeyBuilderContext<StripePluginOptions>;

export type StripeBoundEndpoints = BindEndpoints<typeof stripeEndpointsNested>;

type StripeEndpoint<K extends keyof StripeEndpointOutputs> = CorsairEndpoint<
	StripeContext,
	StripeEndpointInputs[K],
	StripeEndpointOutputs[K]
>;

export type StripeEndpoints = {
	balanceGet: StripeEndpoint<'balanceGet'>;
	chargesCreate: StripeEndpoint<'chargesCreate'>;
	chargesGet: StripeEndpoint<'chargesGet'>;
	chargesList: StripeEndpoint<'chargesList'>;
	chargesUpdate: StripeEndpoint<'chargesUpdate'>;
	couponsCreate: StripeEndpoint<'couponsCreate'>;
	couponsList: StripeEndpoint<'couponsList'>;
	customersCreate: StripeEndpoint<'customersCreate'>;
	customersDelete: StripeEndpoint<'customersDelete'>;
	customersGet: StripeEndpoint<'customersGet'>;
	customersList: StripeEndpoint<'customersList'>;
	paymentIntentsCreate: StripeEndpoint<'paymentIntentsCreate'>;
	paymentIntentsGet: StripeEndpoint<'paymentIntentsGet'>;
	paymentIntentsList: StripeEndpoint<'paymentIntentsList'>;
	paymentIntentsUpdate: StripeEndpoint<'paymentIntentsUpdate'>;
	pricesCreate: StripeEndpoint<'pricesCreate'>;
	pricesList: StripeEndpoint<'pricesList'>;
	sourcesCreate: StripeEndpoint<'sourcesCreate'>;
	sourcesGet: StripeEndpoint<'sourcesGet'>;
	tokensCreate: StripeEndpoint<'tokensCreate'>;
};

type StripeWebhook<
	K extends keyof StripeWebhookOutputs,
	TEvent,
> = CorsairWebhook<StripeContext, TEvent, StripeWebhookOutputs[K]>;

export type StripeWebhooks = {
	chargeSucceeded: StripeWebhook<'chargeSucceeded', StripeChargeSucceededEvent>;
	chargeFailed: StripeWebhook<'chargeFailed', StripeChargeFailedEvent>;
	chargeRefunded: StripeWebhook<'chargeRefunded', StripeChargeRefundedEvent>;
	customerCreated: StripeWebhook<'customerCreated', StripeCustomerCreatedEvent>;
	customerDeleted: StripeWebhook<'customerDeleted', StripeCustomerDeletedEvent>;
	customerUpdated: StripeWebhook<'customerUpdated', StripeCustomerUpdatedEvent>;
	paymentIntentSucceeded: StripeWebhook<
		'paymentIntentSucceeded',
		StripePaymentIntentSucceededEvent
	>;
	paymentIntentFailed: StripeWebhook<
		'paymentIntentFailed',
		StripePaymentIntentFailedEvent
	>;
	couponCreated: StripeWebhook<'couponCreated', StripeCouponCreatedEvent>;
	couponDeleted: StripeWebhook<'couponDeleted', StripeCouponDeletedEvent>;
	ping: StripeWebhook<'ping', StripePingEvent>;
};

export type StripeBoundWebhooks = BindWebhooks<StripeWebhooks>;

// The plugin's first 22 operations, hand-written.
const stripeLegacyEndpointsNested = {
	balance: { get: Balance.get },
	charges: {
		create: Charges.create,
		get: Charges.get,
		list: Charges.list,
		update: Charges.update,
	},
	coupons: { create: Coupons.create, list: Coupons.list },
	customers: {
		create: Customers.create,
		delete: Customers.delete,
		get: Customers.get,
		list: Customers.list,
	},
	paymentIntents: {
		create: PaymentIntents.create,
		get: PaymentIntents.get,
		list: PaymentIntents.list,
		update: PaymentIntents.update,
	},
	prices: { create: Prices.create, list: Prices.list },
	sources: { create: Sources.create, get: Sources.get },
	tokens: { create: Tokens.create },
} as const;

// Every other route of Stripe's API, generated from its OpenAPI spec
// (endpoints/generated). A route the hand-written operations cover is not
// generated again.
const generated = stripeGeneratedEndpointsNested;
const legacy = stripeLegacyEndpointsNested;
const stripeEndpointsNested = {
	...generated,
	...legacy,
	charges: { ...generated.charges, ...legacy.charges },
	coupons: { ...generated.coupons, ...legacy.coupons },
	customers: { ...generated.customers, ...legacy.customers },
	paymentIntents: { ...generated.paymentIntents, ...legacy.paymentIntents },
	prices: { ...generated.prices, ...legacy.prices },
	sources: { ...generated.sources, ...legacy.sources },
	tokens: { ...generated.tokens, ...legacy.tokens },
} as const;

const stripeWebhooksNested = {
	charge: {
		succeeded: ChargeWebhooks.succeeded,
		failed: ChargeWebhooks.failed,
		refunded: ChargeWebhooks.refunded,
	},
	customer: {
		created: CustomerWebhooks.created,
		deleted: CustomerWebhooks.deleted,
		updated: CustomerWebhooks.updated,
	},
	paymentIntent: {
		succeeded: PaymentIntentWebhooks.succeeded,
		failed: PaymentIntentWebhooks.failed,
	},
	coupon: { created: CouponWebhooks.created, deleted: CouponWebhooks.deleted },
	ping: { ping: PingWebhooks.ping },
} as const;

const stripeLegacyEndpointSchemas = {
	'balance.get': {
		input: StripeEndpointInputSchemas.balanceGet,
		output: StripeEndpointOutputSchemas.balanceGet,
	},
	'charges.create': {
		input: StripeEndpointInputSchemas.chargesCreate,
		output: StripeEndpointOutputSchemas.chargesCreate,
	},
	'charges.get': {
		input: StripeEndpointInputSchemas.chargesGet,
		output: StripeEndpointOutputSchemas.chargesGet,
	},
	'charges.list': {
		input: StripeEndpointInputSchemas.chargesList,
		output: StripeEndpointOutputSchemas.chargesList,
	},
	'charges.update': {
		input: StripeEndpointInputSchemas.chargesUpdate,
		output: StripeEndpointOutputSchemas.chargesUpdate,
	},
	'coupons.create': {
		input: StripeEndpointInputSchemas.couponsCreate,
		output: StripeEndpointOutputSchemas.couponsCreate,
	},
	'coupons.list': {
		input: StripeEndpointInputSchemas.couponsList,
		output: StripeEndpointOutputSchemas.couponsList,
	},
	'customers.create': {
		input: StripeEndpointInputSchemas.customersCreate,
		output: StripeEndpointOutputSchemas.customersCreate,
	},
	'customers.delete': {
		input: StripeEndpointInputSchemas.customersDelete,
		output: StripeEndpointOutputSchemas.customersDelete,
	},
	'customers.get': {
		input: StripeEndpointInputSchemas.customersGet,
		output: StripeEndpointOutputSchemas.customersGet,
	},
	'customers.list': {
		input: StripeEndpointInputSchemas.customersList,
		output: StripeEndpointOutputSchemas.customersList,
	},
	'paymentIntents.create': {
		input: StripeEndpointInputSchemas.paymentIntentsCreate,
		output: StripeEndpointOutputSchemas.paymentIntentsCreate,
	},
	'paymentIntents.get': {
		input: StripeEndpointInputSchemas.paymentIntentsGet,
		output: StripeEndpointOutputSchemas.paymentIntentsGet,
	},
	'paymentIntents.list': {
		input: StripeEndpointInputSchemas.paymentIntentsList,
		output: StripeEndpointOutputSchemas.paymentIntentsList,
	},
	'paymentIntents.update': {
		input: StripeEndpointInputSchemas.paymentIntentsUpdate,
		output: StripeEndpointOutputSchemas.paymentIntentsUpdate,
	},
	'prices.create': {
		input: StripeEndpointInputSchemas.pricesCreate,
		output: StripeEndpointOutputSchemas.pricesCreate,
	},
	'prices.list': {
		input: StripeEndpointInputSchemas.pricesList,
		output: StripeEndpointOutputSchemas.pricesList,
	},
	'sources.create': {
		input: StripeEndpointInputSchemas.sourcesCreate,
		output: StripeEndpointOutputSchemas.sourcesCreate,
	},
	'sources.get': {
		input: StripeEndpointInputSchemas.sourcesGet,
		output: StripeEndpointOutputSchemas.sourcesGet,
	},
	'tokens.create': {
		input: StripeEndpointInputSchemas.tokensCreate,
		output: StripeEndpointOutputSchemas.tokensCreate,
	},
} as const;

export const stripeEndpointSchemas = {
	...stripeGeneratedEndpointSchemas,
	...stripeLegacyEndpointSchemas,
} satisfies RequiredPluginEndpointSchemas<typeof stripeEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const stripeLegacyEndpointMeta = {
	'balance.get': {
		riskLevel: 'read',
		description: 'Retrieve the current account balance',
	},
	'charges.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe charge',
	},
	'charges.get': {
		riskLevel: 'read',
		description: 'Retrieve a Stripe charge by ID',
	},
	'charges.list': {
		riskLevel: 'read',
		description: 'List Stripe charges with optional filters',
	},
	'charges.update': {
		riskLevel: 'write',
		description: 'Update a Stripe charge',
	},
	'coupons.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe coupon',
	},
	'coupons.list': {
		riskLevel: 'read',
		description: 'List Stripe coupons',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe customer',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Stripe customer',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieve a Stripe customer by ID',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List Stripe customers with optional filters',
	},
	'paymentIntents.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe payment intent',
	},
	'paymentIntents.get': {
		riskLevel: 'read',
		description: 'Retrieve a Stripe payment intent by ID',
	},
	'paymentIntents.list': {
		riskLevel: 'read',
		description: 'List Stripe payment intents with optional filters',
	},
	'paymentIntents.update': {
		riskLevel: 'write',
		description: 'Update a Stripe payment intent',
	},
	'prices.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe price',
	},
	'prices.list': {
		riskLevel: 'read',
		description: 'List Stripe prices',
	},
	'sources.create': {
		riskLevel: 'write',
		description: 'Create a new Stripe source',
	},
	'sources.get': {
		riskLevel: 'read',
		description: 'Retrieve a Stripe source by ID',
	},
	'tokens.create': {
		riskLevel: 'write',
		description: 'Create a Stripe token',
	},
} as const;

const stripeEndpointMeta = {
	...stripeGeneratedEndpointMeta,
	...stripeLegacyEndpointMeta,
} satisfies RequiredPluginEndpointMeta<typeof stripeEndpointsNested>;

const stripeWebhookSchemas = {
	'charge.succeeded': {
		description: 'A charge was successfully completed',
		payload: StripeChargeSucceededEventSchema,
		response: StripeChargeSucceededEventSchema,
	},
	'charge.failed': {
		description: 'A charge attempt failed',
		payload: StripeChargeFailedEventSchema,
		response: StripeChargeFailedEventSchema,
	},
	'charge.refunded': {
		description: 'A charge was refunded',
		payload: StripeChargeRefundedEventSchema,
		response: StripeChargeRefundedEventSchema,
	},
	'customer.created': {
		description: 'A new customer was created',
		payload: StripeCustomerCreatedEventSchema,
		response: StripeCustomerCreatedEventSchema,
	},
	'customer.deleted': {
		description: 'A customer was deleted',
		payload: StripeCustomerDeletedEventSchema,
		response: StripeCustomerDeletedEventSchema,
	},
	'customer.updated': {
		description: 'A customer was updated',
		payload: StripeCustomerUpdatedEventSchema,
		response: StripeCustomerUpdatedEventSchema,
	},
	'paymentIntent.succeeded': {
		description: 'A payment intent succeeded',
		payload: StripePaymentIntentSucceededEventSchema,
		response: StripePaymentIntentSucceededEventSchema,
	},
	'paymentIntent.failed': {
		description: 'A payment intent payment failed',
		payload: StripePaymentIntentFailedEventSchema,
		response: StripePaymentIntentFailedEventSchema,
	},
	'coupon.created': {
		description: 'A coupon was created',
		payload: StripeCouponCreatedEventSchema,
		response: StripeCouponCreatedEventSchema,
	},
	'coupon.deleted': {
		description: 'A coupon was deleted',
		payload: StripeCouponDeletedEventSchema,
		response: StripeCouponDeletedEventSchema,
	},
	'ping.ping': {
		description: 'Stripe webhook endpoint connectivity test',
		payload: StripePingEventSchema,
		response: StripePingEventSchema,
	},
} as const;

export const stripeAuthConfig = {
	api_key: {
		account: ['account_id'] as const,
	},
	oauth_2: {
		account: ['account_id'] as const,
	},
	managed: {
		account: ['account_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseStripePlugin<T extends StripePluginOptions> = CorsairPlugin<
	'stripe',
	typeof StripeSchema,
	typeof stripeEndpointsNested,
	typeof stripeWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalStripePlugin = BaseStripePlugin<StripePluginOptions>;

export type ExternalStripePlugin<T extends StripePluginOptions> =
	BaseStripePlugin<T>;

export function stripe<const T extends StripePluginOptions>(
	// Type assertion: empty object is a safe default because all StripePluginOptions fields are optional
	incomingOptions: StripePluginOptions & T = {} as StripePluginOptions & T,
): ExternalStripePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'stripe',
		authConfig: stripeAuthConfig,
		schema: StripeSchema,
		options: options,
		oauthConfig: {
			providerName: 'Stripe',
			authUrl: 'https://marketplace.stripe.com/oauth/v2/authorize',
			tokenUrl: 'https://api.stripe.com/v1/oauth/token',
			scopes: ['stripe_apps'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: stripeEndpointsNested,
		webhooks: stripeWebhooksNested,
		webhookContract: stripeWebhookContract,
		endpointMeta: stripeEndpointMeta,
		endpointSchemas: stripeEndpointSchemas,
		webhookSchemas: stripeWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			return 'stripe-signature' in request.headers;
		},
		pluginTenantWebhookMatcher: matchStripeTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveStripeOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: StripeKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					// Managed connections get their events through Hub, which checks
					// the signature with the Stripe App's secret, so core never asks
					// for a key. Only an endpoint the user set up needs one here.
					throw new Error(
						ctx.authType === 'managed'
							? '[auth-missing:stripe:webhook_signature]: Stripe webhook signature is missing. Managed Stripe events arrive through Corsair Hub, which checks the signature; store a signing secret only for a webhook endpoint you created yourself.'
							: '[auth-missing:stripe:webhook_signature]: Stripe webhook signature is missing',
					);
				}

				return res;
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();

				if (!res) {
					throw new AuthMissingError('stripe', 'api_key');
				}

				return res;
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				// Stripe sends the secret key as HTTP Basic username with an empty
				// password (no client_id in the exchange).
				return getOAuthAccessToken(ctx, {
					plugin: 'stripe',
					tokenUrl: 'https://api.stripe.com/v1/oauth/token',
					tokenAuthMethod: 'basic_secret_only',
				});
			}

			// Managed: a Stripe Apps OAuth token from Corsair's own Stripe App,
			// sent as a Bearer token like the oauth_2 one. Hub mints and refreshes
			// it (access tokens last an hour, refresh tokens rotate).
			if (source === 'endpoint' && ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'stripe');
			}

			throw new AuthMissingError('stripe', 'oauth_2');
		},
	} satisfies InternalStripePlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	StripeChargeFailedEvent,
	StripeChargeRefundedEvent,
	StripeChargeSucceededEvent,
	StripeCouponCreatedEvent,
	StripeCouponDeletedEvent,
	StripeCustomerCreatedEvent,
	StripeCustomerDeletedEvent,
	StripeCustomerUpdatedEvent,
	StripePaymentIntentFailedEvent,
	StripePaymentIntentSucceededEvent,
	StripePingEvent,
	StripeWebhookOutputs,
} from './webhooks/types';

export { createStripeEventMatch } from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	BalanceGetInput,
	BalanceGetResponse,
	ChargesCreateInput,
	ChargesCreateResponse,
	ChargesGetInput,
	ChargesGetResponse,
	ChargesListInput,
	ChargesListResponse,
	ChargesUpdateInput,
	ChargesUpdateResponse,
	CouponsCreateInput,
	CouponsCreateResponse,
	CouponsListInput,
	CouponsListResponse,
	CustomersCreateInput,
	CustomersCreateResponse,
	CustomersDeleteInput,
	CustomersDeleteResponse,
	CustomersGetInput,
	CustomersGetResponse,
	CustomersListInput,
	CustomersListResponse,
	PaymentIntentsCreateInput,
	PaymentIntentsCreateResponse,
	PaymentIntentsGetInput,
	PaymentIntentsGetResponse,
	PaymentIntentsListInput,
	PaymentIntentsListResponse,
	PaymentIntentsUpdateInput,
	PaymentIntentsUpdateResponse,
	PricesCreateInput,
	PricesCreateResponse,
	PricesListInput,
	PricesListResponse,
	SourcesCreateInput,
	SourcesCreateResponse,
	SourcesGetInput,
	SourcesGetResponse,
	StripeEndpointInputs,
	StripeEndpointOutputs,
	TokensCreateInput,
	TokensCreateResponse,
} from './endpoints/types';
