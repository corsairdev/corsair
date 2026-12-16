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
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError, getHeader } from 'corsair/core';
import {
	Brands,
	Cards,
	Collections,
	CommerceUserPaymentMethods,
	CurrentUser,
	OrderActivities,
	OrderBatches,
	Orders,
	PaymentMethods,
	Products,
	Workspaces,
} from './endpoints';
import type {
	GoodyEndpointInputs,
	GoodyEndpointKey,
	GoodyEndpointOutputs,
} from './endpoints/types';
import {
	GoodyEndpointInputSchemas,
	GoodyEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoodySchema } from './schema';
import type {
	GoodyWebhookOutputs,
	OrderBatchCompletedEvent,
	OrderBatchCreatedEvent,
	OrderCanceledEvent,
	OrderCreatedEvent,
	OrderDeliveredEvent,
	OrderGiftAcceptedEvent,
	OrderGiftOpenedEvent,
	OrderRefundedEvent,
	OrderShippedEvent,
	OrderThankYouNoteAddedEvent,
} from './webhooks';
import {
	GOODY_WEBHOOK_EVENT_TYPES,
	OrderBatchCompletedEventSchema,
	OrderBatchCreatedEventSchema,
	OrderBatchWebhooks,
	OrderCanceledEventSchema,
	OrderCreatedEventSchema,
	OrderDeliveredEventSchema,
	OrderGiftAcceptedEventSchema,
	OrderGiftOpenedEventSchema,
	OrderRefundedEventSchema,
	OrderShippedEventSchema,
	OrderThankYouNoteAddedEventSchema,
	OrderWebhooks,
	parseWebhookBody,
} from './webhooks';

export type GoodyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	sandbox?: boolean;
	hooks?: InternalGoodyPlugin['hooks'];
	webhookHooks?: InternalGoodyPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof goodyEndpointsNested>;
};

export type GoodyContext = CorsairPluginContext<
	typeof GoodySchema,
	GoodyPluginOptions
>;

export type GoodyKeyBuilderContext = KeyBuilderContext<GoodyPluginOptions>;

export type GoodyBoundEndpoints = BindEndpoints<typeof goodyEndpointsNested>;

type GoodyEndpoint<K extends keyof GoodyEndpointOutputs> = CorsairEndpoint<
	GoodyContext,
	GoodyEndpointInputs[K],
	GoodyEndpointOutputs[K]
>;

export type GoodyEndpoints = {
	[K in GoodyEndpointKey]: GoodyEndpoint<K>;
};

type GoodyWebhook<K extends keyof GoodyWebhookOutputs, TEvent> = CorsairWebhook<
	GoodyContext,
	TEvent,
	GoodyWebhookOutputs[K]
>;

export type GoodyWebhooks = {
	orderBatchesCreated: GoodyWebhook<
		'orderBatchesCreated',
		OrderBatchCreatedEvent
	>;
	orderBatchesCompleted: GoodyWebhook<
		'orderBatchesCompleted',
		OrderBatchCompletedEvent
	>;
	ordersCreated: GoodyWebhook<'ordersCreated', OrderCreatedEvent>;
	ordersGiftOpened: GoodyWebhook<'ordersGiftOpened', OrderGiftOpenedEvent>;
	ordersGiftAccepted: GoodyWebhook<
		'ordersGiftAccepted',
		OrderGiftAcceptedEvent
	>;
	ordersThankYouNoteAdded: GoodyWebhook<
		'ordersThankYouNoteAdded',
		OrderThankYouNoteAddedEvent
	>;
	ordersShipped: GoodyWebhook<'ordersShipped', OrderShippedEvent>;
	ordersDelivered: GoodyWebhook<'ordersDelivered', OrderDeliveredEvent>;
	ordersCanceled: GoodyWebhook<'ordersCanceled', OrderCanceledEvent>;
	ordersRefunded: GoodyWebhook<'ordersRefunded', OrderRefundedEvent>;
};

export type GoodyBoundWebhooks = BindWebhooks<GoodyWebhooks>;

const goodyEndpointsNested = {
	orderBatches: {
		list: OrderBatches.list,
		get: OrderBatches.get,
		create: OrderBatches.create,
		calculatePrice: OrderBatches.calculatePrice,
		getOrders: OrderBatches.getOrders,
		getRecipients: OrderBatches.getRecipients,
	},
	orders: {
		list: Orders.list,
		get: Orders.get,
		cancel: Orders.cancel,
		updateExpiration: Orders.updateExpiration,
	},
	brands: {
		list: Brands.list,
	},
	products: {
		list: Products.list,
		get: Products.get,
	},
	paymentMethods: {
		list: PaymentMethods.list,
	},
	commerceUserPaymentMethods: {
		create: CommerceUserPaymentMethods.create,
	},
	workspaces: {
		list: Workspaces.list,
	},
	cards: {
		list: Cards.list,
	},
	collections: {
		list: Collections.list,
		get: Collections.get,
	},
	orderActivities: {
		list: OrderActivities.list,
	},
	currentUser: {
		get: CurrentUser.get,
	},
} as const;

const goodyWebhooksNested = {
	orderBatches: {
		created: OrderBatchWebhooks.created,
		completed: OrderBatchWebhooks.completed,
	},
	orders: {
		created: OrderWebhooks.created,
		giftOpened: OrderWebhooks.giftOpened,
		giftAccepted: OrderWebhooks.giftAccepted,
		thankYouNoteAdded: OrderWebhooks.thankYouNoteAdded,
		shipped: OrderWebhooks.shipped,
		delivered: OrderWebhooks.delivered,
		canceled: OrderWebhooks.canceled,
		refunded: OrderWebhooks.refunded,
	},
} as const;

export const goodyEndpointSchemas = {
	// Order Batches (6)
	'orderBatches.list': {
		input: GoodyEndpointInputSchemas.orderBatchesList,
		output: GoodyEndpointOutputSchemas.orderBatchesList,
	},
	'orderBatches.get': {
		input: GoodyEndpointInputSchemas.orderBatchesGet,
		output: GoodyEndpointOutputSchemas.orderBatchesGet,
	},
	'orderBatches.create': {
		input: GoodyEndpointInputSchemas.orderBatchesCreate,
		output: GoodyEndpointOutputSchemas.orderBatchesCreate,
	},
	'orderBatches.calculatePrice': {
		input: GoodyEndpointInputSchemas.orderBatchesCalculatePrice,
		output: GoodyEndpointOutputSchemas.orderBatchesCalculatePrice,
	},
	'orderBatches.getOrders': {
		input: GoodyEndpointInputSchemas.orderBatchesGetOrders,
		output: GoodyEndpointOutputSchemas.orderBatchesGetOrders,
	},
	'orderBatches.getRecipients': {
		input: GoodyEndpointInputSchemas.orderBatchesGetRecipients,
		output: GoodyEndpointOutputSchemas.orderBatchesGetRecipients,
	},

	// Orders (4)
	'orders.list': {
		input: GoodyEndpointInputSchemas.ordersList,
		output: GoodyEndpointOutputSchemas.ordersList,
	},
	'orders.get': {
		input: GoodyEndpointInputSchemas.ordersGet,
		output: GoodyEndpointOutputSchemas.ordersGet,
	},
	'orders.cancel': {
		input: GoodyEndpointInputSchemas.ordersCancel,
		output: GoodyEndpointOutputSchemas.ordersCancel,
	},
	'orders.updateExpiration': {
		input: GoodyEndpointInputSchemas.ordersUpdateExpiration,
		output: GoodyEndpointOutputSchemas.ordersUpdateExpiration,
	},

	// Brands (1)
	'brands.list': {
		input: GoodyEndpointInputSchemas.brandsList,
		output: GoodyEndpointOutputSchemas.brandsList,
	},

	// Products (2)
	'products.list': {
		input: GoodyEndpointInputSchemas.productsList,
		output: GoodyEndpointOutputSchemas.productsList,
	},
	'products.get': {
		input: GoodyEndpointInputSchemas.productsGet,
		output: GoodyEndpointOutputSchemas.productsGet,
	},

	// Payment Methods (1)
	'paymentMethods.list': {
		input: GoodyEndpointInputSchemas.paymentMethodsList,
		output: GoodyEndpointOutputSchemas.paymentMethodsList,
	},

	// Commerce User Payment Methods (1)
	'commerceUserPaymentMethods.create': {
		input: GoodyEndpointInputSchemas.commerceUserPaymentMethodsCreate,
		output: GoodyEndpointOutputSchemas.commerceUserPaymentMethodsCreate,
	},

	// Workspaces (1)
	'workspaces.list': {
		input: GoodyEndpointInputSchemas.workspacesList,
		output: GoodyEndpointOutputSchemas.workspacesList,
	},

	// Cards (1)
	'cards.list': {
		input: GoodyEndpointInputSchemas.cardsList,
		output: GoodyEndpointOutputSchemas.cardsList,
	},

	// Collections (2)
	'collections.list': {
		input: GoodyEndpointInputSchemas.collectionsList,
		output: GoodyEndpointOutputSchemas.collectionsList,
	},
	'collections.get': {
		input: GoodyEndpointInputSchemas.collectionsGet,
		output: GoodyEndpointOutputSchemas.collectionsGet,
	},

	// Order Activities (1)
	'orderActivities.list': {
		input: GoodyEndpointInputSchemas.orderActivitiesList,
		output: GoodyEndpointOutputSchemas.orderActivitiesList,
	},

	// Current User (1)
	'currentUser.get': {
		input: GoodyEndpointInputSchemas.currentUserGet,
		output: GoodyEndpointOutputSchemas.currentUserGet,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof goodyEndpointsNested>;

export const goodyWebhookSchemas = {
	'orderBatches.created': {
		description:
			'Emitted when an order batch is created (immediately or scheduled)',
		payload: OrderBatchCreatedEventSchema,
		response: OrderBatchCreatedEventSchema,
	},
	'orderBatches.completed': {
		description:
			'Emitted when an order batch finishes processing and all orders have been created',
		payload: OrderBatchCompletedEventSchema,
		response: OrderBatchCompletedEventSchema,
	},
	'orders.created': {
		description: 'Emitted when an individual order is created and ready',
		payload: OrderCreatedEventSchema,
		response: OrderCreatedEventSchema,
	},
	'orders.giftOpened': {
		description: 'Emitted when a recipient opens a gift',
		payload: OrderGiftOpenedEventSchema,
		response: OrderGiftOpenedEventSchema,
	},
	'orders.giftAccepted': {
		description: 'Emitted when a recipient accepts a gift',
		payload: OrderGiftAcceptedEventSchema,
		response: OrderGiftAcceptedEventSchema,
	},
	'orders.thankYouNoteAdded': {
		description:
			'Emitted when a recipient adds a thank you note after accepting a gift',
		payload: OrderThankYouNoteAddedEventSchema,
		response: OrderThankYouNoteAddedEventSchema,
	},
	'orders.shipped': {
		description:
			'Emitted when an order starts shipping (first shipment for multi-shipment orders)',
		payload: OrderShippedEventSchema,
		response: OrderShippedEventSchema,
	},
	'orders.delivered': {
		description: 'Emitted when all shipments for an order have been delivered',
		payload: OrderDeliveredEventSchema,
		response: OrderDeliveredEventSchema,
	},
	'orders.canceled': {
		description: 'Emitted when an order has been canceled',
		payload: OrderCanceledEventSchema,
		response: OrderCanceledEventSchema,
	},
	'orders.refunded': {
		description: 'Emitted when an order has been refunded',
		payload: OrderRefundedEventSchema,
		response: OrderRefundedEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof goodyWebhooksNested>;

export const goodyEndpointMeta = {
	'orderBatches.list': {
		riskLevel: 'read',
		description:
			'List order batches with optional page, per_page, and customer_reference_id filter',
	},
	'orderBatches.get': {
		riskLevel: 'read',
		description: 'Retrieve a single order batch by ID',
	},
	'orderBatches.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create and pay for an order batch, dispatching gifts or direct-send orders [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'orderBatches.calculatePrice': {
		riskLevel: 'read',
		description:
			'Calculate estimated per-cart and total prices for an order batch before creating it',
	},
	'orderBatches.getOrders': {
		riskLevel: 'read',
		description: 'Paginate orders belonging to an order batch',
	},
	'orderBatches.getRecipients': {
		riskLevel: 'read',
		description: 'Paginate recipients belonging to an order batch',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List orders with optional pagination and created_at[after] / created_at[before] filters',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieve an individual order by ID with event_times',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel an unshipped order and transition it to canceled/failed status [DESTRUCTIVE · IRREVERSIBLE]',
	},
	'orders.updateExpiration': {
		riskLevel: 'write',
		description: 'Update the expiration timestamp (ISO 8601) for an order',
	},
	'brands.list': {
		riskLevel: 'read',
		description:
			'List active brands with brand sets and shipping pricing, optionally filtered by country_code',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List active products with optional pagination, country_code, and custom catalog filters',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Retrieve a single product by ID',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description: 'List all payment methods available on the Goody account',
	},
	'commerceUserPaymentMethods.create': {
		riskLevel: 'write',
		description:
			'Create a saved card payment method for a Commerce API end user from an interim card key',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List all workspaces accessible to the API key',
	},
	'cards.list': {
		riskLevel: 'read',
		description: 'List active digital greeting cards with pagination',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'List curated gift collections across accessible workspaces with optional published filter',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Retrieve a collection and its published categories and products by ID',
	},
	'orderActivities.list': {
		riskLevel: 'read',
		description:
			'List order status change activities with optional pagination, after/before timestamps, and statuses filters',
	},
	'currentUser.get': {
		riskLevel: 'read',
		description:
			'Retrieve the authenticated user email or Commerce API public_app_id',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof goodyEndpointsNested>;

const GOODY_WEBHOOK_EVENT_SET: ReadonlySet<string> = new Set(
	GOODY_WEBHOOK_EVENT_TYPES,
);

const defaultAuthType = 'api_key' satisfies AuthTypes;

export const goodyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseGoodyPlugin<T extends GoodyPluginOptions> = CorsairPlugin<
	'goody',
	typeof GoodySchema,
	typeof goodyEndpointsNested,
	typeof goodyWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalGoodyPlugin = BaseGoodyPlugin<GoodyPluginOptions>;

export type ExternalGoodyPlugin<T extends GoodyPluginOptions> =
	BaseGoodyPlugin<T>;

export function goody(): ExternalGoodyPlugin<GoodyPluginOptions>;
export function goody<const T extends GoodyPluginOptions>(
	incomingOptions: T,
): ExternalGoodyPlugin<T>;
export function goody(
	incomingOptions: GoodyPluginOptions = {},
): InternalGoodyPlugin {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'goody',
		authConfig: goodyAuthConfig,
		schema: GoodySchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: goodyEndpointsNested,
		webhooks: goodyWebhooksNested,
		endpointMeta: goodyEndpointMeta,
		endpointSchemas: goodyEndpointSchemas,
		webhookSchemas: goodyWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			if (getHeader(request.headers, 'svix-signature') === undefined) {
				return false;
			}
			const parsed = parseWebhookBody(request.body);
			return (
				typeof parsed?.event_type === 'string' &&
				GOODY_WEBHOOK_EVENT_SET.has(parsed.event_type)
			);
		},
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: GoodyKeyBuilderContext, source) => {
			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}
			if (source === 'webhook') {
				if (!ctx.keys) {
					throw new AuthMissingError('goody', 'webhook_signature');
				}
				try {
					const secret = await ctx.keys.get_webhook_signature();
					if (secret) return secret;
				} catch (error) {
					if (
						error instanceof AuthMissingError ||
						(error instanceof Error && /no dek found/i.test(error.message))
					) {
						throw new AuthMissingError('goody', 'webhook_signature');
					}
					throw error;
				}
				throw new AuthMissingError('goody', 'webhook_signature');
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}
			if (source === 'endpoint') {
				if (!ctx.keys) {
					throw new AuthMissingError('goody', 'api_key');
				}
				try {
					const key = await ctx.keys.get_api_key();
					if (key) return key;
				} catch (error) {
					if (
						error instanceof AuthMissingError ||
						(error instanceof Error && /no dek found/i.test(error.message))
					) {
						throw new AuthMissingError('goody', 'api_key');
					}
					throw error;
				}
			}
			throw new AuthMissingError('goody', 'api_key');
		},
	} satisfies InternalGoodyPlugin;
}

export type {
	GoodyEndpointInputs,
	GoodyEndpointOutputs,
} from './endpoints/types';
export { GoodySchema } from './schema';
export type {
	GoodyEventName,
	GoodyWebhookOutputs,
	GoodyWebhookPayload,
	OrderBatchCompletedEvent,
	OrderBatchCreatedEvent,
	OrderCanceledEvent,
	OrderCreatedEvent,
	OrderDeliveredEvent,
	OrderGiftAcceptedEvent,
	OrderGiftOpenedEvent,
	OrderRefundedEvent,
	OrderShippedEvent,
	OrderThankYouNoteAddedEvent,
} from './webhooks';
export {
	createGoodyEventMatch,
	verifyGoodyWebhookSignature,
} from './webhooks';
