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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	pinataEndpointMeta as generatedEndpointMeta,
	pinataEndpointSchemas,
	pinataEndpointsNested,
} from './endpoints/catalog';
import type {
	PinataEndpointInputs,
	PinataEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PinataSchema } from './schema';
import {
	matchPinataTenantWebhook,
	matchPinataWebhook,
	pinataWebhookSchemas,
	pinataWebhooksNested,
} from './webhooks';

export type PinataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a scoped API key in the Pinata dashboard and use its JWT. */
	key?: string;
	/**
	 * Override the Pinata API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPinataPlugin['hooks'];
	webhookHooks?: InternalPinataPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pinataEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const pinataAuthConfig = {
	api_key: { account: ['workspace_id'] as const },
} as const satisfies PluginAuthConfig;

export type PinataContext = CorsairPluginContext<
	typeof PinataSchema,
	PinataPluginOptions,
	undefined,
	typeof pinataAuthConfig
>;

export type PinataKeyBuilderContext = KeyBuilderContext<
	PinataPluginOptions,
	typeof pinataAuthConfig
>;

export type PinataBoundEndpoints = BindEndpoints<typeof pinataEndpointsNested>;

export type PinataEndpoints = {
	[Id in keyof PinataEndpointOutputs]: CorsairEndpoint<
		PinataContext,
		PinataEndpointInputs[Id],
		PinataEndpointOutputs[Id]
	>;
};

export { pinataEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pinataEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pinataEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePinataPlugin<T extends PinataPluginOptions> = CorsairPlugin<
	'pinata',
	typeof PinataSchema,
	typeof pinataEndpointsNested,
	typeof pinataWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof pinataAuthConfig
>;

export type InternalPinataPlugin = BasePinataPlugin<PinataPluginOptions>;

export type ExternalPinataPlugin<T extends PinataPluginOptions> =
	BasePinataPlugin<T>;

export function pinata<const T extends PinataPluginOptions>(
	// Safe: every PinataPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PinataPluginOptions & T = {} as PinataPluginOptions & T,
): ExternalPinataPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pinata',
		schema: PinataSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pinataEndpointsNested,
		webhooks: pinataWebhooksNested,
		webhookSchemas: pinataWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: pinataAuthConfig,
		endpointMeta: pinataEndpointMeta,
		endpointSchemas: pinataEndpointSchemas,
		pluginWebhookMatcher: matchPinataWebhook,
		pluginTenantWebhookMatcher: matchPinataTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PinataKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('pinata', 'webhook_signature');
				}
				return secret;
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('pinata', 'api_key');
			return storedKey;
		},
	} satisfies InternalPinataPlugin;
}

export {
	createPinataOperation,
	getPinataInputSchema,
	getPinataOutputSchema,
	PINATA_OPERATION_IDS,
} from './endpoints';
export type {
	PinataEndpointInputs,
	PinataEndpointOutputs,
	PinataJsonValue,
	PinataOperationId,
} from './endpoints/types';
export {
	PinataEndpointInputSchemas,
	PinataEndpointOutputSchemas,
} from './endpoints/types';
export type { PinataWebhookPayload } from './webhooks';
