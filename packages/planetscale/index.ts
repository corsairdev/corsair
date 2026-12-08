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
import type { PlanetScaleAuthOptions } from './auth';
import { planetscaleAccountFields, resolvePlanetScaleTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	planetscaleEndpointMeta as generatedEndpointMeta,
	planetscaleEndpointSchemas,
	planetscaleEndpointsNested,
} from './endpoints/catalog';
import type {
	PlanetScaleEndpointInputs,
	PlanetScaleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlanetScaleSchema } from './schema';
import {
	matchPlanetScaleTenant,
	matchPlanetScaleWebhook,
	planetscaleWebhookSchemas,
	planetscaleWebhooks,
} from './webhooks';

export type PlanetScalePluginOptions = PlanetScaleAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The service token credential in id:token format. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPlanetScalePlugin['hooks'];
	webhookHooks?: InternalPlanetScalePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof planetscaleEndpointsNested>;
};

/**
 * One API key per connected account. Send requests to the PlanetScale API v1 host. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const planetscaleAuthConfig = {
	api_key: {
		account: planetscaleAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type PlanetScaleContext = CorsairPluginContext<
	typeof PlanetScaleSchema,
	PlanetScalePluginOptions,
	undefined,
	typeof planetscaleAuthConfig
>;

export type PlanetScaleKeyBuilderContext = KeyBuilderContext<
	PlanetScalePluginOptions,
	typeof planetscaleAuthConfig
>;

export type PlanetScaleBoundEndpoints = BindEndpoints<
	typeof planetscaleEndpointsNested
>;

export type PlanetScaleEndpoints = {
	[Id in keyof PlanetScaleEndpointOutputs]: CorsairEndpoint<
		PlanetScaleContext,
		PlanetScaleEndpointInputs[Id],
		PlanetScaleEndpointOutputs[Id]
	>;
};

export { planetscaleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const planetscaleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof planetscaleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePlanetScalePlugin<T extends PlanetScalePluginOptions> =
	CorsairPlugin<
		'planetscale',
		typeof PlanetScaleSchema,
		typeof planetscaleEndpointsNested,
		typeof planetscaleWebhooks,
		T,
		typeof defaultAuthType,
		typeof planetscaleAuthConfig
	>;

export type InternalPlanetScalePlugin =
	BasePlanetScalePlugin<PlanetScalePluginOptions>;

export type ExternalPlanetScalePlugin<T extends PlanetScalePluginOptions> =
	BasePlanetScalePlugin<T>;

export function planetscale<const T extends PlanetScalePluginOptions>(
	// Safe: every PlanetScalePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PlanetScalePluginOptions &
		T = {} as PlanetScalePluginOptions & T,
): ExternalPlanetScalePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'planetscale',
		schema: PlanetScaleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: planetscaleEndpointsNested,
		webhooks: planetscaleWebhooks,
		webhookSchemas: planetscaleWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: planetscaleAuthConfig,
		endpointMeta: planetscaleEndpointMeta,
		endpointSchemas: planetscaleEndpointSchemas,
		pluginWebhookMatcher: matchPlanetScaleWebhook,
		pluginTenantWebhookMatcher: matchPlanetScaleTenant,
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
		keyBuilder: async (ctx: PlanetScaleKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if ((ctx.tenantId ?? 'default') === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('planetscale', 'webhook_signature');
				}
				return secret;
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolvePlanetScaleTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('planetscale', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await resolvePlanetScaleTarget({
				key: storedKey,
				options,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalPlanetScalePlugin;
}

export {
	createPlanetScaleOperation,
	getPlanetScaleInputSchema,
	getPlanetScaleOutputSchema,
	PLANETSCALE_OPERATION_IDS,
} from './endpoints';
export type {
	PlanetScaleEndpointInputs,
	PlanetScaleEndpointOutputs,
	PlanetScaleJsonValue,
	PlanetScaleOperationId,
} from './endpoints/types';
export {
	PlanetScaleEndpointInputSchemas,
	PlanetScaleEndpointOutputSchemas,
} from './endpoints/types';
