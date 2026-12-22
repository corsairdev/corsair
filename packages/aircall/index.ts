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
	aircallEndpointSchemas,
	aircallEndpointsNested,
	aircallEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AircallEndpointInputs,
	AircallEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AircallSchema } from './schema';
import {
	aircallWebhookSchemas,
	aircallWebhooksNested,
	matchAircallWebhook,
} from './webhooks';

export type AircallPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Aircall API ID and token in id:token form. */
	key?: string;
	/**
	 * Aircall uses api.aircall.io.
	 */

	webhookSecret?: string;
	webhookHooks?: InternalAircallPlugin['webhookHooks'];
	hooks?: InternalAircallPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aircallEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const aircallAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AircallContext = CorsairPluginContext<
	typeof AircallSchema,
	AircallPluginOptions,
	undefined,
	typeof aircallAuthConfig
>;

export type AircallKeyBuilderContext = KeyBuilderContext<
	AircallPluginOptions,
	typeof aircallAuthConfig
>;

export type AircallBoundEndpoints = BindEndpoints<
	typeof aircallEndpointsNested
>;

export type AircallEndpoints = {
	[Id in keyof AircallEndpointOutputs]: CorsairEndpoint<
		AircallContext,
		AircallEndpointInputs[Id],
		AircallEndpointOutputs[Id]
	>;
};

export { aircallEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aircallEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aircallEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAircallPlugin<T extends AircallPluginOptions> = CorsairPlugin<
	'aircall',
	typeof AircallSchema,
	typeof aircallEndpointsNested,
	typeof aircallWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof aircallAuthConfig
>;

export type InternalAircallPlugin = BaseAircallPlugin<AircallPluginOptions>;

export type ExternalAircallPlugin<T extends AircallPluginOptions> =
	BaseAircallPlugin<T>;

export function aircall<const T extends AircallPluginOptions>(
	// Safe: every AircallPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AircallPluginOptions & T = {} as AircallPluginOptions & T,
): ExternalAircallPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aircall',
		schema: AircallSchema,
		options: options,
		hooks: options.hooks,
		endpoints: aircallEndpointsNested,
		webhooks: aircallWebhooksNested,
		webhookSchemas: aircallWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: aircallAuthConfig,
		endpointMeta: aircallEndpointMeta,
		endpointSchemas: aircallEndpointSchemas,
		pluginWebhookMatcher: matchAircallWebhook,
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
		keyBuilder: async (ctx: AircallKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook')
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('aircall', 'api_key');
			return storedKey;
		},
	} satisfies InternalAircallPlugin;
}

export {
	AIRCALL_OPERATION_IDS,
	createAircallOperation,
	getAircallInputSchema,
	getAircallOutputSchema,
} from './endpoints';
export type {
	AircallEndpointInputs,
	AircallEndpointOutputs,
	AircallJsonValue,
	AircallOperationId,
} from './endpoints/types';
export {
	AircallEndpointInputSchemas,
	AircallEndpointOutputSchemas,
} from './endpoints/types';
