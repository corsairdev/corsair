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
import type { LokaliseAuthOptions } from './auth';
import {
	checkLokaliseStoredPairing,
	lokaliseAccountFields,
	resolveLokaliseTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	lokaliseEndpointMeta as generatedEndpointMeta,
	lokaliseEndpointSchemas,
	lokaliseEndpointsNested,
} from './endpoints/catalog';
import type {
	LokaliseEndpointInputs,
	LokaliseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LokaliseSchema } from './schema';
import {
	lokaliseWebhookSchemas,
	lokaliseWebhooks,
	matchLokaliseTenantWebhook,
	matchLokaliseWebhook,
} from './webhooks';

export type LokalisePluginOptions = LokaliseAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Lokalise personal API token with the requested project rights. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalLokalisePlugin['hooks'];
	webhookHooks?: InternalLokalisePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lokaliseEndpointsNested>;
};

/**
 * One API key per connected account. The Lokalise API uses api.lokalise.com so the account stores it
 * beside the key (auth.ts reads it).
 */
export const lokaliseAuthConfig = {
	api_key: {
		account: lokaliseAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type LokaliseContext = CorsairPluginContext<
	typeof LokaliseSchema,
	LokalisePluginOptions,
	undefined,
	typeof lokaliseAuthConfig
>;

export type LokaliseKeyBuilderContext = KeyBuilderContext<
	LokalisePluginOptions,
	typeof lokaliseAuthConfig
>;

export type LokaliseBoundEndpoints = BindEndpoints<
	typeof lokaliseEndpointsNested
>;

export type LokaliseEndpoints = {
	[Id in keyof LokaliseEndpointOutputs]: CorsairEndpoint<
		LokaliseContext,
		LokaliseEndpointInputs[Id],
		LokaliseEndpointOutputs[Id]
	>;
};

export { lokaliseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lokaliseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lokaliseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLokalisePlugin<T extends LokalisePluginOptions> = CorsairPlugin<
	'lokalise',
	typeof LokaliseSchema,
	typeof lokaliseEndpointsNested,
	typeof lokaliseWebhooks,
	T,
	typeof defaultAuthType,
	typeof lokaliseAuthConfig
>;

export type InternalLokalisePlugin = BaseLokalisePlugin<LokalisePluginOptions>;

export type ExternalLokalisePlugin<T extends LokalisePluginOptions> =
	BaseLokalisePlugin<T>;

export function lokalise<const T extends LokalisePluginOptions>(
	// Safe: every LokalisePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LokalisePluginOptions & T = {} as LokalisePluginOptions & T,
): ExternalLokalisePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lokalise',
		schema: LokaliseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lokaliseEndpointsNested,
		webhooks: lokaliseWebhooks,
		webhookSchemas: lokaliseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: lokaliseAuthConfig,
		endpointMeta: lokaliseEndpointMeta,
		endpointSchemas: lokaliseEndpointSchemas,
		pluginWebhookMatcher: matchLokaliseWebhook,
		pluginTenantWebhookMatcher: matchLokaliseTenantWebhook,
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
		keyBuilder: async (ctx: LokaliseKeyBuilderContext, source) => {
			const tenantOptions: LokalisePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return secret ?? '';
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveLokaliseTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('lokalise', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkLokaliseStoredPairing(tenantOptions, ctx.keys);
			await resolveLokaliseTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalLokalisePlugin;
}

export {
	createLokaliseOperation,
	getLokaliseInputSchema,
	getLokaliseOutputSchema,
	LOKALISE_OPERATION_IDS,
} from './endpoints';
export type {
	LokaliseEndpointInputs,
	LokaliseEndpointOutputs,
	LokaliseJsonValue,
	LokaliseOperationId,
} from './endpoints/types';
export {
	LokaliseEndpointInputSchemas,
	LokaliseEndpointOutputSchemas,
} from './endpoints/types';
