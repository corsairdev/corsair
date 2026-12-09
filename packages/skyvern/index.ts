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
	skyvernEndpointMeta as generatedEndpointMeta,
	skyvernEndpointSchemas,
	skyvernEndpointsNested,
} from './endpoints/catalog';
import type {
	SkyvernEndpointInputs,
	SkyvernEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SkyvernSchema } from './schema';
import {
	matchSkyvernWebhook,
	protectSkyvernWebhookHooks,
	skyvernWebhookSchemas,
	skyvernWebhooks,
} from './webhooks';

export type SkyvernPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the Skyvern API key from the organization Settings page. */
	key?: string;
	/** Extra Skyvern API keys used to sign webhooks for the default tenant. */
	webhookKeys?: readonly string[];
	/**
	 * Override the Skyvern API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalSkyvernPlugin['hooks'];
	webhookHooks?: InternalSkyvernPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof skyvernEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const skyvernAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SkyvernContext = CorsairPluginContext<
	typeof SkyvernSchema,
	SkyvernPluginOptions,
	undefined,
	typeof skyvernAuthConfig
>;

export type SkyvernKeyBuilderContext = KeyBuilderContext<
	SkyvernPluginOptions,
	typeof skyvernAuthConfig
>;

export type SkyvernBoundEndpoints = BindEndpoints<
	typeof skyvernEndpointsNested
>;

export type SkyvernEndpoints = {
	[Id in keyof SkyvernEndpointOutputs]: CorsairEndpoint<
		SkyvernContext,
		SkyvernEndpointInputs[Id],
		SkyvernEndpointOutputs[Id]
	>;
};

export { skyvernEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const skyvernEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof skyvernEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSkyvernPlugin<T extends SkyvernPluginOptions> = CorsairPlugin<
	'skyvern',
	typeof SkyvernSchema,
	typeof skyvernEndpointsNested,
	typeof skyvernWebhooks,
	T,
	typeof defaultAuthType,
	typeof skyvernAuthConfig
>;

export type InternalSkyvernPlugin = BaseSkyvernPlugin<SkyvernPluginOptions>;

export type ExternalSkyvernPlugin<T extends SkyvernPluginOptions> =
	BaseSkyvernPlugin<T>;

export function skyvern<const T extends SkyvernPluginOptions>(
	// Safe: every SkyvernPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SkyvernPluginOptions & T = {} as SkyvernPluginOptions & T,
): ExternalSkyvernPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'skyvern',
		schema: SkyvernSchema,
		options: options,
		hooks: options.hooks,
		endpoints: skyvernEndpointsNested,
		webhooks: skyvernWebhooks,
		webhookSchemas: skyvernWebhookSchemas,
		webhookHooks: protectSkyvernWebhookHooks(options.webhookHooks),
		authConfig: skyvernAuthConfig,
		endpointMeta: skyvernEndpointMeta,
		endpointSchemas: skyvernEndpointSchemas,
		pluginWebhookMatcher: matchSkyvernWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SkyvernKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (
					ctx.tenantId === 'default' &&
					(options.key || options.webhookKeys?.length)
				) {
					return [options.key, ...(options.webhookKeys ?? [])]
						.filter(Boolean)
						.join(' ');
				}
				const keys = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_api_key()),
					tryGetStoredKey(() => ctx.keys?.get_webhook_signature()),
				]);
				return keys.filter(Boolean).join(' ');
			}
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('skyvern', 'api_key');
			return storedKey;
		},
	} satisfies InternalSkyvernPlugin;
}

export {
	createSkyvernOperation,
	getSkyvernInputSchema,
	getSkyvernOutputSchema,
	SKYVERN_OPERATION_IDS,
} from './endpoints';
export type {
	SkyvernEndpointInputs,
	SkyvernEndpointOutputs,
	SkyvernJsonValue,
	SkyvernOperationId,
} from './endpoints/types';
export {
	SkyvernEndpointInputSchemas,
	SkyvernEndpointOutputSchemas,
} from './endpoints/types';
