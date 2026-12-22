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
import { AuthMissingError } from 'corsair/core';
import {
	Carriers,
	OnDemand,
	Orders,
	Partners,
	PickupOrders,
} from './endpoints';
import type {
	ShipdayEndpointInputs,
	ShipdayEndpointKey,
	ShipdayEndpointOutputs,
} from './endpoints/types';
import {
	ShipdayEndpointInputSchemas,
	ShipdayEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ShipdaySchema } from './schema';
import type {
	DriverLocationUpdateWebhook,
	OrderStatusUpdateWebhook,
	ShipdayWebhookOutputs,
} from './webhooks';
import {
	createDriverLocationWebhook,
	createOrderStatusWebhook,
	DriverLocationUpdateWebhookSchema,
	isShipdayWebhook,
	matchShipdayTenantWebhook,
	OrderStatusUpdateWebhookSchema,
} from './webhooks';

export type ShipdayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/**
	 * Optional Shipday webhook validation token (max 32 characters) sent by
	 * Shipday in the `token` HTTP header. When configured here or stored via
	 * `keys.set_webhook_signature`, inbound webhook deliveries are verified in
	 * constant time.
	 */
	webhookSecret?: string;
	hooks?: InternalShipdayPlugin['hooks'];
	webhookHooks?: InternalShipdayPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof shipdayEndpointsNested>;
};

export type ShipdayContext = CorsairPluginContext<
	typeof ShipdaySchema,
	ShipdayPluginOptions,
	undefined,
	typeof shipdayAuthConfig
>;

export type ShipdayKeyBuilderContext = KeyBuilderContext<
	ShipdayPluginOptions,
	typeof shipdayAuthConfig
>;

export type ShipdayBoundEndpoints = BindEndpoints<
	typeof shipdayEndpointsNested
>;

type ShipdayEndpoint<K extends keyof ShipdayEndpointOutputs> = CorsairEndpoint<
	ShipdayContext,
	ShipdayEndpointInputs[K],
	ShipdayEndpointOutputs[K]
>;

export type ShipdayEndpoints = {
	[K in ShipdayEndpointKey]: ShipdayEndpoint<K>;
};

type ShipdayWebhook<
	K extends keyof ShipdayWebhookOutputs,
	TPayload,
> = CorsairWebhook<ShipdayContext, TPayload, ShipdayWebhookOutputs[K]>;

export type ShipdayWebhooks = {
	orders: {
		statusUpdated: ShipdayWebhook<
			'ordersStatusUpdated',
			OrderStatusUpdateWebhook
		>;
	};
	carriers: {
		locationUpdated: ShipdayWebhook<
			'carriersLocationUpdated',
			DriverLocationUpdateWebhook
		>;
	};
};

export type ShipdayBoundWebhooks = BindWebhooks<ShipdayWebhooks>;

const shipdayEndpointsNested = {
	orders: {
		setReadyToPickup: Orders.setReadyToPickup,
		setStatus: Orders.setStatus,
		delete: Orders.remove,
		assign: Orders.assign,
		query: Orders.query,
		get: Orders.get,
		list: Orders.list,
		create: Orders.create,
		update: Orders.update,
		progress: Orders.progress,
		unassign: Orders.unassign,
	},
	pickupOrders: {
		create: PickupOrders.create,
		get: PickupOrders.get,
		update: PickupOrders.update,
		delete: PickupOrders.remove,
	},
	carriers: {
		delete: Carriers.remove,
		list: Carriers.list,
		create: Carriers.create,
	},
	onDemand: {
		cancel: OnDemand.cancel,
		getDetails: OnDemand.getDetails,
		estimate: OnDemand.estimate,
		listServices: OnDemand.listServices,
		availability: OnDemand.availability,
		assign: OnDemand.assign,
	},
	partners: {
		listMemberOrders: Partners.listMemberOrders,
		listMembers: Partners.listMembers,
		queryOrders: Partners.queryOrders,
	},
} as const;

function shipdayWebhooksNestedFor() {
	return {
		orders: {
			statusUpdated: createOrderStatusWebhook(),
		},
		carriers: {
			locationUpdated: createDriverLocationWebhook(),
		},
	} as const;
}

const shipdayWebhooksNested = shipdayWebhooksNestedFor();

export const shipdayEndpointSchemas = {
	'orders.list': {
		input: ShipdayEndpointInputSchemas.ordersList,
		output: ShipdayEndpointOutputSchemas.ordersList,
	},
	'orders.create': {
		input: ShipdayEndpointInputSchemas.ordersCreate,
		output: ShipdayEndpointOutputSchemas.ordersCreate,
	},
	'orders.update': {
		input: ShipdayEndpointInputSchemas.ordersUpdate,
		output: ShipdayEndpointOutputSchemas.ordersUpdate,
	},
	'orders.progress': {
		input: ShipdayEndpointInputSchemas.ordersProgress,
		output: ShipdayEndpointOutputSchemas.ordersProgress,
	},
	'orders.unassign': {
		input: ShipdayEndpointInputSchemas.ordersUnassign,
		output: ShipdayEndpointOutputSchemas.ordersUnassign,
	},
	'pickupOrders.create': {
		input: ShipdayEndpointInputSchemas.pickupOrdersCreate,
		output: ShipdayEndpointOutputSchemas.pickupOrdersCreate,
	},
	'pickupOrders.get': {
		input: ShipdayEndpointInputSchemas.pickupOrdersGet,
		output: ShipdayEndpointOutputSchemas.pickupOrdersGet,
	},
	'pickupOrders.update': {
		input: ShipdayEndpointInputSchemas.pickupOrdersUpdate,
		output: ShipdayEndpointOutputSchemas.pickupOrdersUpdate,
	},
	'pickupOrders.delete': {
		input: ShipdayEndpointInputSchemas.pickupOrdersDelete,
		output: ShipdayEndpointOutputSchemas.pickupOrdersDelete,
	},
	'carriers.list': {
		input: ShipdayEndpointInputSchemas.carriersList,
		output: ShipdayEndpointOutputSchemas.carriersList,
	},
	'carriers.create': {
		input: ShipdayEndpointInputSchemas.carriersCreate,
		output: ShipdayEndpointOutputSchemas.carriersCreate,
	},
	'onDemand.availability': {
		input: ShipdayEndpointInputSchemas.onDemandAvailability,
		output: ShipdayEndpointOutputSchemas.onDemandAvailability,
	},
	'onDemand.assign': {
		input: ShipdayEndpointInputSchemas.onDemandAssign,
		output: ShipdayEndpointOutputSchemas.onDemandAssign,
	},
	'orders.get': {
		input: ShipdayEndpointInputSchemas.ordersGet,
		output: ShipdayEndpointOutputSchemas.ordersGet,
	},
	'orders.query': {
		input: ShipdayEndpointInputSchemas.ordersQuery,
		output: ShipdayEndpointOutputSchemas.ordersQuery,
	},
	'orders.assign': {
		input: ShipdayEndpointInputSchemas.ordersAssign,
		output: ShipdayEndpointOutputSchemas.ordersAssign,
	},
	'orders.delete': {
		input: ShipdayEndpointInputSchemas.ordersDelete,
		output: ShipdayEndpointOutputSchemas.ordersDelete,
	},
	'orders.setStatus': {
		input: ShipdayEndpointInputSchemas.ordersSetStatus,
		output: ShipdayEndpointOutputSchemas.ordersSetStatus,
	},
	'orders.setReadyToPickup': {
		input: ShipdayEndpointInputSchemas.ordersSetReadyToPickup,
		output: ShipdayEndpointOutputSchemas.ordersSetReadyToPickup,
	},
	'carriers.delete': {
		input: ShipdayEndpointInputSchemas.carriersDelete,
		output: ShipdayEndpointOutputSchemas.carriersDelete,
	},
	'onDemand.listServices': {
		input: ShipdayEndpointInputSchemas.onDemandListServices,
		output: ShipdayEndpointOutputSchemas.onDemandListServices,
	},
	'onDemand.estimate': {
		input: ShipdayEndpointInputSchemas.onDemandEstimate,
		output: ShipdayEndpointOutputSchemas.onDemandEstimate,
	},
	'onDemand.getDetails': {
		input: ShipdayEndpointInputSchemas.onDemandGetDetails,
		output: ShipdayEndpointOutputSchemas.onDemandGetDetails,
	},
	'onDemand.cancel': {
		input: ShipdayEndpointInputSchemas.onDemandCancel,
		output: ShipdayEndpointOutputSchemas.onDemandCancel,
	},
	'partners.queryOrders': {
		input: ShipdayEndpointInputSchemas.partnersQueryOrders,
		output: ShipdayEndpointOutputSchemas.partnersQueryOrders,
	},
	'partners.listMembers': {
		input: ShipdayEndpointInputSchemas.partnersListMembers,
		output: ShipdayEndpointOutputSchemas.partnersListMembers,
	},
	'partners.listMemberOrders': {
		input: ShipdayEndpointInputSchemas.partnersListMemberOrders,
		output: ShipdayEndpointOutputSchemas.partnersListMemberOrders,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof shipdayEndpointsNested
>;

export const shipdayWebhookSchemas = {
	'orders.statusUpdated': {
		description:
			'Shipday order lifecycle status update webhook (assigned, started, picked up, delivered, failed, POD upload)',
		payload: OrderStatusUpdateWebhookSchema,
		response: OrderStatusUpdateWebhookSchema,
	},
	'carriers.locationUpdated': {
		description:
			'Shipday real-time driver location update webhook (Beta) carrying latitude and longitude coordinates',
		payload: DriverLocationUpdateWebhookSchema,
		response: DriverLocationUpdateWebhookSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof shipdayWebhooksNested>;

const shipdayEndpointMeta = {
	'orders.list': {
		riskLevel: 'read',
		description:
			'Retrieve all active delivery orders that are not delivered, failed, or incomplete',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description: 'Insert a new delivery order in Shipday',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description: 'Edit an existing delivery order by order ID',
	},
	'orders.progress': {
		riskLevel: 'read',
		description:
			'Retrieve real-time delivery progress and ETA by tracking ID (rate-limited to 3 req/min per trackingId)',
	},
	'orders.unassign': {
		riskLevel: 'destructive',
		description: 'Unassign a delivery order from its currently assigned driver',
	},
	'pickupOrders.create': {
		riskLevel: 'destructive',
		description: 'Insert a new pickup (takeout) order in Shipday',
	},
	'pickupOrders.get': {
		riskLevel: 'read',
		description: 'Retrieve pickup (takeout) order details by order ID',
	},
	'pickupOrders.update': {
		riskLevel: 'destructive',
		description: 'Edit an existing pickup (takeout) order by order ID',
	},
	'pickupOrders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a pickup (takeout) order by order ID',
	},
	'carriers.list': {
		riskLevel: 'read',
		description: 'Retrieve all carriers (drivers) configured in the company',
	},
	'carriers.create': {
		riskLevel: 'destructive',
		description: 'Add a new carrier (driver) to the Shipday company',
	},
	'onDemand.availability': {
		riskLevel: 'read',
		description:
			'Check availability and delivery fee estimates from 3rd-party on-demand delivery providers',
	},
	'onDemand.assign': {
		riskLevel: 'destructive',
		description:
			'Assign an order to a specific 3rd-party on-demand delivery service provider',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieve delivery orders matching a merchant order number',
	},
	'orders.query': {
		riskLevel: 'read',
		description:
			'Query delivery orders by placement time, status, and row range',
	},
	'orders.assign': {
		riskLevel: 'destructive',
		description: 'Assign a delivery order to a driver',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a delivery order',
	},
	'orders.setStatus': {
		riskLevel: 'destructive',
		description: 'Change a delivery order status',
	},
	'orders.setReadyToPickup': {
		riskLevel: 'destructive',
		description: 'Set whether a delivery order is ready for pickup',
	},
	'carriers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a driver from the company',
	},
	'onDemand.listServices': {
		riskLevel: 'read',
		description: 'List on-demand delivery services',
	},
	'onDemand.estimate': {
		riskLevel: 'read',
		description: 'Get an on-demand delivery fee estimate for an order',
	},
	'onDemand.getDetails': {
		riskLevel: 'read',
		description: 'Retrieve the on-demand delivery details for an order',
	},
	'onDemand.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a third-party delivery assignment',
	},
	'partners.queryOrders': {
		riskLevel: 'read',
		description: 'Query orders for one or more partner member companies',
	},
	'partners.listMembers': {
		riskLevel: 'read',
		description:
			'List the companies registered under a Shipday partner account',
	},
	'partners.listMemberOrders': {
		riskLevel: 'read',
		description: 'List completed orders for a Shipday partner member company',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof shipdayEndpointsNested>;

const defaultAuthType = 'api_key' satisfies AuthTypes;

export const shipdayAuthConfig = {
	api_key: {
		account: ['company_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseShipdayPlugin<T extends ShipdayPluginOptions> = CorsairPlugin<
	'shipday',
	typeof ShipdaySchema,
	typeof shipdayEndpointsNested,
	typeof shipdayWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof shipdayAuthConfig
>;

export type InternalShipdayPlugin = BaseShipdayPlugin<ShipdayPluginOptions>;

export type ExternalShipdayPlugin<T extends ShipdayPluginOptions> =
	BaseShipdayPlugin<T>;

function isUninitialisedAccountError(error: unknown): boolean {
	return (
		error instanceof AuthMissingError ||
		(error instanceof Error && /no dek found/i.test(error.message))
	);
}

export function shipday(): ExternalShipdayPlugin<ShipdayPluginOptions>;
export function shipday<const T extends ShipdayPluginOptions>(
	incomingOptions: T,
): ExternalShipdayPlugin<T>;
export function shipday(
	incomingOptions: ShipdayPluginOptions = {},
): InternalShipdayPlugin {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'shipday',
		authConfig: shipdayAuthConfig,
		schema: ShipdaySchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: shipdayEndpointsNested,
		webhooks: shipdayWebhooksNestedFor(),
		endpointMeta: shipdayEndpointMeta,
		endpointSchemas: shipdayEndpointSchemas,
		webhookSchemas: shipdayWebhookSchemas,
		pluginWebhookMatcher: isShipdayWebhook,
		pluginTenantWebhookMatcher: matchShipdayTenantWebhook,
		oauthWebhookTenantLinkResolver: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ShipdayKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const webhookSecret = options.webhookSecret?.trim();
				if (webhookSecret) {
					return webhookSecret;
				}
				if (!ctx.keys) {
					return '';
				}
				try {
					return (await ctx.keys.get_webhook_signature()) ?? '';
				} catch (error) {
					if (isUninitialisedAccountError(error)) {
						return '';
					}
					throw error;
				}
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}
			if (source === 'endpoint') {
				if (!ctx.keys) {
					throw new AuthMissingError('shipday', 'api_key');
				}
				try {
					const key = await ctx.keys.get_api_key();
					if (key) return key;
				} catch (error) {
					if (isUninitialisedAccountError(error)) {
						throw new AuthMissingError('shipday', 'api_key');
					}
					throw error;
				}
			}
			throw new AuthMissingError('shipday', 'api_key');
		},
	} satisfies InternalShipdayPlugin;
}

export { ShipdayAPIError } from './client';
export { ShipdayValidationError } from './endpoints/helpers';
export type {
	Carrier,
	CarriersCreateInput,
	CarriersCreateOutput,
	CarriersListInput,
	CarriersListOutput,
	CreditCardType,
	DeliveryOrder,
	DeliveryOrderState,
	DeliveryPaymentMethod,
	OnDemandAssignInput,
	OnDemandAssignOutput,
	OnDemandAvailabilityInput,
	OnDemandAvailabilityItem,
	OnDemandAvailabilityOutput,
	OrderId,
	OrdersCreateInput,
	OrdersCreateOutput,
	OrdersListInput,
	OrdersListOutput,
	OrdersProgressInput,
	OrdersProgressOutput,
	OrdersUnassignInput,
	OrdersUnassignOutput,
	OrdersUpdateInput,
	OrdersUpdateOutput,
	PickupOrderDetails,
	PickupOrderStatus,
	PickupOrdersCreateInput,
	PickupOrdersCreateOutput,
	PickupOrdersDeleteInput,
	PickupOrdersDeleteOutput,
	PickupOrdersGetInput,
	PickupOrdersGetOutput,
	PickupOrdersUpdateInput,
	PickupOrdersUpdateOutput,
	PickupPaymentMethod,
	PodType,
	ShipdayAddressBreakdown,
	ShipdayEndpointInputs,
	ShipdayEndpointOutputs,
	ShipdayOrderItemInput,
	TrackingId,
} from './endpoints/types';
export { errorHandlers } from './error-handlers';
export { ShipdaySchema } from './schema';
export type {
	DriverLocationUpdateWebhook,
	OrderStatusUpdateWebhook,
	ShipdayOrderStatusEvent,
	ShipdayWebhookOrderStatus,
	ShipdayWebhookOutputs,
} from './webhooks';
export {
	isDriverLocationWebhook,
	isOrderStatusWebhook,
	isShipdayWebhook,
	SHIPDAY_ORDER_STATUS_EVENTS,
	verifyShipdayWebhookToken,
} from './webhooks';
