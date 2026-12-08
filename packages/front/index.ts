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
	frontEndpointSchemas,
	frontEndpointsNested,
	frontEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FrontEndpointInputs,
	FrontEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FrontSchema } from './schema';
import {
	frontWebhookSchemas,
	frontWebhooksNested,
	matchFrontTenant,
	matchFrontWebhook,
} from './webhooks';

export type FrontPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Front Core API token. */
	key?: string;
	/**
	 * Front Core uses api2.frontapp.com.
	 */

	webhookSecret?: string;
	webhookHooks?: InternalFrontPlugin['webhookHooks'];
	hooks?: InternalFrontPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof frontEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const frontAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FrontContext = CorsairPluginContext<
	typeof FrontSchema,
	FrontPluginOptions,
	undefined,
	typeof frontAuthConfig
>;

export type FrontKeyBuilderContext = KeyBuilderContext<
	FrontPluginOptions,
	typeof frontAuthConfig
>;

export type FrontBoundEndpoints = BindEndpoints<typeof frontEndpointsNested>;

export type FrontEndpoints = {
	[Id in keyof FrontEndpointOutputs]: CorsairEndpoint<
		FrontContext,
		FrontEndpointInputs[Id],
		FrontEndpointOutputs[Id]
	>;
};

export { frontEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const frontEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof frontEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFrontPlugin<T extends FrontPluginOptions> = CorsairPlugin<
	'front',
	typeof FrontSchema,
	typeof frontEndpointsNested,
	typeof frontWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof frontAuthConfig
>;

export type InternalFrontPlugin = BaseFrontPlugin<FrontPluginOptions>;

export type ExternalFrontPlugin<T extends FrontPluginOptions> =
	BaseFrontPlugin<T>;

export function front<const T extends FrontPluginOptions>(
	// Safe: every FrontPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FrontPluginOptions & T = {} as FrontPluginOptions & T,
): ExternalFrontPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'front',
		schema: FrontSchema,
		options: options,
		hooks: options.hooks,
		endpoints: frontEndpointsNested,
		webhooks: frontWebhooksNested,
		webhookSchemas: frontWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: frontAuthConfig,
		endpointMeta: frontEndpointMeta,
		endpointSchemas: frontEndpointSchemas,
		pluginWebhookMatcher: matchFrontWebhook,
		pluginTenantWebhookMatcher: matchFrontTenant,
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
		keyBuilder: async (ctx: FrontKeyBuilderContext, source) => {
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
			if (!storedKey) throw new AuthMissingError('front', 'api_key');
			return storedKey;
		},
	} satisfies InternalFrontPlugin;
}

export {
	createFrontOperation,
	FRONT_OPERATION_IDS,
	getFrontInputSchema,
	getFrontOutputSchema,
} from './endpoints';
export type {
	FrontEndpointInputs,
	FrontEndpointOutputs,
	FrontJsonValue,
	FrontOperationId,
} from './endpoints/types';
export {
	FrontEndpointInputSchemas,
	FrontEndpointOutputSchemas,
} from './endpoints/types';
