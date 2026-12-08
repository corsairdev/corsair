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
	theirstackEndpointMeta as generatedEndpointMeta,
	theirstackEndpointSchemas,
	theirstackEndpointsNested,
} from './endpoints/catalog';
import type {
	TheirstackEndpointInputs,
	TheirstackEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TheirstackSchema } from './schema';
import {
	matchTheirstackTenantWebhook,
	matchTheirstackWebhook,
	theirstackWebhookSchemas,
	theirstackWebhooksNested,
} from './webhooks';

export type TheirstackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the TheirStack dashboard. */
	key?: string;
	/**
	 * Override the TheirStack API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalTheirstackPlugin['hooks'];
	webhookHooks?: InternalTheirstackPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof theirstackEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const theirstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TheirstackContext = CorsairPluginContext<
	typeof TheirstackSchema,
	TheirstackPluginOptions,
	undefined,
	typeof theirstackAuthConfig
>;

export type TheirstackKeyBuilderContext = KeyBuilderContext<
	TheirstackPluginOptions,
	typeof theirstackAuthConfig
>;

export type TheirstackBoundEndpoints = BindEndpoints<
	typeof theirstackEndpointsNested
>;

export type TheirstackEndpoints = {
	[Id in keyof TheirstackEndpointOutputs]: CorsairEndpoint<
		TheirstackContext,
		TheirstackEndpointInputs[Id],
		TheirstackEndpointOutputs[Id]
	>;
};

export { theirstackEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const theirstackEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof theirstackEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTheirstackPlugin<T extends TheirstackPluginOptions> =
	CorsairPlugin<
		'theirstack',
		typeof TheirstackSchema,
		typeof theirstackEndpointsNested,
		typeof theirstackWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof theirstackAuthConfig
	>;

export type InternalTheirstackPlugin =
	BaseTheirstackPlugin<TheirstackPluginOptions>;

export type ExternalTheirstackPlugin<T extends TheirstackPluginOptions> =
	BaseTheirstackPlugin<T>;

export function theirstack<const T extends TheirstackPluginOptions>(
	// Safe: every TheirstackPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TheirstackPluginOptions & T = {} as TheirstackPluginOptions &
		T,
): ExternalTheirstackPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'theirstack',
		schema: TheirstackSchema,
		options: options,
		hooks: options.hooks,
		endpoints: theirstackEndpointsNested,
		webhooks: theirstackWebhooksNested,
		webhookSchemas: theirstackWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: theirstackAuthConfig,
		endpointMeta: theirstackEndpointMeta,
		endpointSchemas: theirstackEndpointSchemas,
		pluginWebhookMatcher: matchTheirstackWebhook,
		pluginTenantWebhookMatcher: matchTheirstackTenantWebhook,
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
		keyBuilder: async (ctx: TheirstackKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				if (local?.webhookSecret) return local.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('theirstack', 'webhook_signature');
				}
				return secret;
			}
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('theirstack', 'api_key');
			return storedKey;
		},
	} satisfies InternalTheirstackPlugin;
}

export {
	createTheirstackOperation,
	getTheirstackInputSchema,
	getTheirstackOutputSchema,
	THEIRSTACK_OPERATION_IDS,
} from './endpoints';
export type {
	TheirstackEndpointInputs,
	TheirstackEndpointOutputs,
	TheirstackJsonValue,
	TheirstackOperationId,
} from './endpoints/types';
export {
	TheirstackEndpointInputSchemas,
	TheirstackEndpointOutputSchemas,
} from './endpoints/types';
export type { TheirstackWebhookPayload } from './webhooks';
