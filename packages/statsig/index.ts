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
import type { StatsigAuthOptions } from './auth';
import {
	checkStatsigStoredPairing,
	resolveStatsigTarget,
	statsigAccountFields,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	statsigEndpointMeta as generatedEndpointMeta,
	statsigEndpointSchemas,
	statsigEndpointsNested,
} from './endpoints/catalog';
import type {
	StatsigEndpointInputs,
	StatsigEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { StatsigSchema } from './schema';
import {
	matchStatsigWebhook,
	protectStatsigEventHooks,
	statsigWebhookSchemas,
	statsigWebhooks,
} from './webhooks';

export type StatsigPluginOptions = StatsigAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Statsig Console API key with the requested project permissions. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalStatsigPlugin['hooks'];
	webhookHooks?: InternalStatsigPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof statsigEndpointsNested>;
};

/**
 * One API key per connected account. The Console API uses statsigapi.net so the account stores it
 * beside the key (auth.ts reads it).
 */
export const statsigAuthConfig = {
	api_key: {
		account: statsigAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type StatsigContext = CorsairPluginContext<
	typeof StatsigSchema,
	StatsigPluginOptions,
	undefined,
	typeof statsigAuthConfig
>;

export type StatsigKeyBuilderContext = KeyBuilderContext<
	StatsigPluginOptions,
	typeof statsigAuthConfig
>;

export type StatsigBoundEndpoints = BindEndpoints<
	typeof statsigEndpointsNested
>;

export type StatsigEndpoints = {
	[Id in keyof StatsigEndpointOutputs]: CorsairEndpoint<
		StatsigContext,
		StatsigEndpointInputs[Id],
		StatsigEndpointOutputs[Id]
	>;
};

export { statsigEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const statsigEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof statsigEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseStatsigPlugin<T extends StatsigPluginOptions> = CorsairPlugin<
	'statsig',
	typeof StatsigSchema,
	typeof statsigEndpointsNested,
	typeof statsigWebhooks,
	T,
	typeof defaultAuthType,
	typeof statsigAuthConfig
>;

export type InternalStatsigPlugin = BaseStatsigPlugin<StatsigPluginOptions>;

export type ExternalStatsigPlugin<T extends StatsigPluginOptions> =
	BaseStatsigPlugin<T>;

export function statsig<const T extends StatsigPluginOptions>(
	// Safe: every StatsigPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: StatsigPluginOptions & T = {} as StatsigPluginOptions & T,
): ExternalStatsigPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'statsig',
		schema: StatsigSchema,
		options: options,
		hooks: options.hooks,
		endpoints: statsigEndpointsNested,
		webhooks: statsigWebhooks,
		webhookSchemas: statsigWebhookSchemas,
		webhookHooks: protectStatsigEventHooks(options.webhookHooks),
		authConfig: statsigAuthConfig,
		endpointMeta: statsigEndpointMeta,
		endpointSchemas: statsigEndpointSchemas,
		pluginWebhookMatcher: matchStatsigWebhook,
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
		keyBuilder: async (ctx: StatsigKeyBuilderContext, source) => {
			const tenantOptions: StatsigPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('statsig', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveStatsigTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('statsig', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkStatsigStoredPairing(tenantOptions, ctx.keys);
			await resolveStatsigTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalStatsigPlugin;
}

export {
	createStatsigOperation,
	getStatsigInputSchema,
	getStatsigOutputSchema,
	STATSIG_OPERATION_IDS,
} from './endpoints';
export type {
	StatsigEndpointInputs,
	StatsigEndpointOutputs,
	StatsigJsonValue,
	StatsigOperationId,
} from './endpoints/types';
export {
	StatsigEndpointInputSchemas,
	StatsigEndpointOutputSchemas,
} from './endpoints/types';
