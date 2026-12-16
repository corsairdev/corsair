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
import type { ConfigCatAuthOptions } from './auth';
import { configcatAccountFields, resolveConfigCatTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	configcatEndpointSchemas,
	configcatEndpointsNested,
	configcatEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ConfigCatEndpointInputs,
	ConfigCatEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ConfigCatSchema } from './schema';
import {
	configcatWebhookSchemas,
	configcatWebhooks,
	matchConfigCatTenantWebhook,
	matchConfigCatWebhook,
} from './webhooks';

export type ConfigCatPluginOptions = ConfigCatAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Public API credentials as "username:password" (My account > Public API credentials). */
	key?: string;
	/**
	 * A webhook signing key (key1 or key2 from webhooks.getSigningKeys), tried
	 * first. Optional: without it the plugin reads the signing keys of the
	 * delivery's config and environment with the API key.
	 */
	webhookSecret?: string;
	hooks?: InternalConfigCatPlugin['hooks'];
	webhookHooks?: InternalConfigCatPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof configcatEndpointsNested>;
};

/**
 * One API key per connected account: the Public API user name and password
 * joined with a colon. Webhook requests are verified with the signing keys
 * of the named config and environment's webhooks, read with that key; the
 * account can also store one signing key (webhook_signature), tried first,
 * and its organization_id, which routes deliveries to it.
 */
export const configcatAuthConfig = {
	api_key: {
		account: configcatAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type ConfigCatContext = CorsairPluginContext<
	typeof ConfigCatSchema,
	ConfigCatPluginOptions,
	undefined,
	typeof configcatAuthConfig
>;

export type ConfigCatKeyBuilderContext = KeyBuilderContext<
	ConfigCatPluginOptions,
	typeof configcatAuthConfig
>;

export type ConfigCatBoundEndpoints = BindEndpoints<
	typeof configcatEndpointsNested
>;

export type ConfigCatEndpoints = {
	[Id in keyof ConfigCatEndpointOutputs]: CorsairEndpoint<
		ConfigCatContext,
		ConfigCatEndpointInputs[Id],
		ConfigCatEndpointOutputs[Id]
	>;
};

export { configcatEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const configcatEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof configcatEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseConfigCatPlugin<T extends ConfigCatPluginOptions> =
	CorsairPlugin<
		'configcat',
		typeof ConfigCatSchema,
		typeof configcatEndpointsNested,
		typeof configcatWebhooks,
		T,
		typeof defaultAuthType,
		typeof configcatAuthConfig
	>;

export type InternalConfigCatPlugin =
	BaseConfigCatPlugin<ConfigCatPluginOptions>;

export type ExternalConfigCatPlugin<T extends ConfigCatPluginOptions> =
	BaseConfigCatPlugin<T>;

export function configcat<const T extends ConfigCatPluginOptions>(
	// Safe: every ConfigCatPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ConfigCatPluginOptions & T = {} as ConfigCatPluginOptions &
		T,
): ExternalConfigCatPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'configcat',
		schema: ConfigCatSchema,
		options: options,
		hooks: options.hooks,
		endpoints: configcatEndpointsNested,
		webhooks: configcatWebhooks,
		webhookSchemas: configcatWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: configcatAuthConfig,
		endpointMeta: configcatEndpointMeta,
		endpointSchemas: configcatEndpointSchemas,
		pluginWebhookMatcher: matchConfigCatWebhook,
		pluginTenantWebhookMatcher: matchConfigCatTenantWebhook,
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
		keyBuilder: async (ctx: ConfigCatKeyBuilderContext, source) => {
			const tenantOptions: ConfigCatPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(
					() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
				);
				return secret?.trim() ?? '';
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveConfigCatTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('configcat', 'api_key');
			await resolveConfigCatTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalConfigCatPlugin;
}

export {
	CONFIGCAT_OPERATION_IDS,
	createConfigCatOperation,
	getConfigCatInputSchema,
	getConfigCatOutputSchema,
} from './endpoints';
export type {
	ConfigCatEndpointInputs,
	ConfigCatEndpointOutputs,
	ConfigCatJsonValue,
	ConfigCatOperationId,
} from './endpoints/types';
export {
	ConfigCatEndpointInputSchemas,
	ConfigCatEndpointOutputSchemas,
} from './endpoints/types';
export {
	CONFIGCAT_WEBHOOK_CONTENT,
	type ConfigCatConfigChangedEvent,
	clearConfigCatWebhookKeys,
	organizationIdOf,
	verifyConfigCatSignature,
} from './webhooks';
