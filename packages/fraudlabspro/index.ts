import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Orders, Payments, Users, Verification } from './endpoints';
import type {
	FraudLabsProEndpointInputs,
	FraudLabsProEndpointOutputs,
} from './endpoints/types';
import {
	FraudLabsProEndpointInputSchemas,
	FraudLabsProEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { FraudLabsProSchema } from './schema';
import {
	isOrderStatusChanged,
	OrderStatusChangedSchema,
	orderStatusChanged,
} from './webhooks/order-status';

export type FraudLabsProPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalFraudLabsProPlugin['webhookHooks'];
	hooks?: InternalFraudLabsProPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fraudLabsProEndpointsNested>;
};

export type FraudLabsProContext = CorsairPluginContext<
	typeof FraudLabsProSchema,
	FraudLabsProPluginOptions
>;

export type FraudLabsProKeyBuilderContext =
	KeyBuilderContext<FraudLabsProPluginOptions>;

export type FraudLabsProBoundEndpoints = BindEndpoints<
	typeof fraudLabsProEndpointsNested
>;

type FraudLabsProEndpoint<K extends keyof FraudLabsProEndpointOutputs> =
	CorsairEndpoint<
		FraudLabsProContext,
		FraudLabsProEndpointInputs[K],
		FraudLabsProEndpointOutputs[K]
	>;

export type FraudLabsProEndpoints = {
	ordersScreen: FraudLabsProEndpoint<'ordersScreen'>;
	ordersGetResult: FraudLabsProEndpoint<'ordersGetResult'>;
	ordersFeedback: FraudLabsProEndpoint<'ordersFeedback'>;
	paymentsFeedback: FraudLabsProEndpoint<'paymentsFeedback'>;
	usersScreen: FraudLabsProEndpoint<'usersScreen'>;
	usersGetResult: FraudLabsProEndpoint<'usersGetResult'>;
	usersFeedback: FraudLabsProEndpoint<'usersFeedback'>;
	verificationSend: FraudLabsProEndpoint<'verificationSend'>;
	verificationGetResult: FraudLabsProEndpoint<'verificationGetResult'>;
};

const fraudLabsProEndpointsNested = {
	orders: {
		screen: Orders.screen,
		getResult: Orders.getResult,
		feedback: Orders.feedback,
	},
	payments: {
		feedback: Payments.feedback,
	},
	users: {
		screen: Users.screen,
		getResult: Users.getResult,
		feedback: Users.feedback,
	},
	verification: {
		send: Verification.send,
		getResult: Verification.getResult,
	},
} as const;

const fraudLabsProWebhooks = {
	orders: { statusChanged: orderStatusChanged },
} as const;

export const fraudLabsProWebhookSchemas = {
	'orders.statusChanged': {
		description:
			'FraudLabs Pro changed an existing order screening decision to approve or reject.',
		payload: OrderStatusChangedSchema,
		response: OrderStatusChangedSchema,
	},
} as const;

export const fraudLabsProEndpointSchemas = {
	'orders.screen': {
		input: FraudLabsProEndpointInputSchemas.ordersScreen,
		output: FraudLabsProEndpointOutputSchemas.ordersScreen,
	},
	'orders.getResult': {
		input: FraudLabsProEndpointInputSchemas.ordersGetResult,
		output: FraudLabsProEndpointOutputSchemas.ordersGetResult,
	},
	'orders.feedback': {
		input: FraudLabsProEndpointInputSchemas.ordersFeedback,
		output: FraudLabsProEndpointOutputSchemas.ordersFeedback,
	},
	'payments.feedback': {
		input: FraudLabsProEndpointInputSchemas.paymentsFeedback,
		output: FraudLabsProEndpointOutputSchemas.paymentsFeedback,
	},
	'users.screen': {
		input: FraudLabsProEndpointInputSchemas.usersScreen,
		output: FraudLabsProEndpointOutputSchemas.usersScreen,
	},
	'users.getResult': {
		input: FraudLabsProEndpointInputSchemas.usersGetResult,
		output: FraudLabsProEndpointOutputSchemas.usersGetResult,
	},
	'users.feedback': {
		input: FraudLabsProEndpointInputSchemas.usersFeedback,
		output: FraudLabsProEndpointOutputSchemas.usersFeedback,
	},
	'verification.send': {
		input: FraudLabsProEndpointInputSchemas.verificationSend,
		output: FraudLabsProEndpointOutputSchemas.verificationSend,
	},
	'verification.getResult': {
		input: FraudLabsProEndpointInputSchemas.verificationGetResult,
		output: FraudLabsProEndpointOutputSchemas.verificationGetResult,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof fraudLabsProEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export const fraudLabsProEndpointMeta = {
	'orders.screen': {
		riskLevel: 'write',
		description:
			'Screen an order transaction for payment fraud and create a scored FraudLabs Pro transaction record',
	},
	'orders.getResult': {
		riskLevel: 'read',
		description:
			'Retrieve an existing order screening transaction result by FraudLabs Pro transaction ID or merchant order ID',
	},
	'orders.feedback': {
		riskLevel: 'destructive',
		description:
			'Update an order transaction review status to APPROVE, REJECT, REJECT_BLACKLIST, or IGNORE',
	},
	'payments.feedback': {
		riskLevel: 'write',
		description:
			'Report the final payment gateway status and message for an order to improve fraud scoring',
	},
	'users.screen': {
		riskLevel: 'write',
		description:
			'Screen a user account event for account takeover fraud and create a scored user transaction record (Medium plan and above)',
	},
	'users.getResult': {
		riskLevel: 'read',
		description:
			'Retrieve an existing user screening transaction result by user transaction ID (Medium plan and above)',
	},
	'users.feedback': {
		riskLevel: 'destructive',
		description:
			'Update a user screening transaction status to APPROVE, REJECT, or REJECT_BLACKLIST with a reason (Medium plan and above)',
	},
	'verification.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an SMS one-time passcode verification message to a recipient phone number and consume SMS credits',
	},
	'verification.getResult': {
		riskLevel: 'read',
		description:
			'Verify whether a submitted OTP matches an active SMS verification transaction',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fraudLabsProEndpointsNested
>;

export type BaseFraudLabsProPlugin<T extends FraudLabsProPluginOptions> =
	CorsairPlugin<
		'fraudlabspro',
		typeof FraudLabsProSchema,
		typeof fraudLabsProEndpointsNested,
		typeof fraudLabsProWebhooks,
		T,
		typeof defaultAuthType
	>;

export type InternalFraudLabsProPlugin =
	BaseFraudLabsProPlugin<FraudLabsProPluginOptions>;

export type ExternalFraudLabsProPlugin<T extends FraudLabsProPluginOptions> =
	BaseFraudLabsProPlugin<T>;

export function fraudlabspro<const T extends FraudLabsProPluginOptions>(
	incomingOptions: FraudLabsProPluginOptions &
		T = {} as FraudLabsProPluginOptions & T,
): ExternalFraudLabsProPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fraudlabspro',
		schema: FraudLabsProSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fraudLabsProEndpointsNested,
		webhooks: fraudLabsProWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: fraudLabsProWebhookSchemas,
		endpointMeta: fraudLabsProEndpointMeta,
		endpointSchemas: fraudLabsProEndpointSchemas,
		pluginWebhookMatcher: isOrderStatusChanged,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: FraudLabsProKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				if (!ctx.keys) return '';
				try {
					return (await ctx.keys.get_webhook_signature()) ?? '';
				} catch (error) {
					if (error instanceof AuthMissingError) return '';
					throw error;
				}
			}
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('fraudlabspro', ctx.authType ?? 'api_key');
		},
	} satisfies InternalFraudLabsProPlugin;
}

export { FraudLabsProAPIError } from './client';

export type {
	FraudLabsProEndpointInputs,
	FraudLabsProEndpointOutputs,
	OrderItemInput,
	OrdersFeedbackInput,
	OrdersFeedbackResponse,
	OrdersGetResultInput,
	OrdersGetResultResponse,
	OrdersScreenInput,
	OrdersScreenResponse,
	PaymentsFeedbackInput,
	PaymentsFeedbackResponse,
	UsersFeedbackInput,
	UsersFeedbackResponse,
	UsersGetResultInput,
	UsersGetResultResponse,
	UsersScreenInput,
	UsersScreenResponse,
	VerificationGetResultInput,
	VerificationGetResultResponse,
	VerificationSendInput,
	VerificationSendResponse,
} from './endpoints/types';

export type { OrderStatusChanged } from './webhooks/order-status';
