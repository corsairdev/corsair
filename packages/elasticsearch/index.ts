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
import type { ElasticsearchAuthOptions } from './auth';
import {
	checkElasticsearchStoredPairing,
	elasticsearchAccountFields,
	resolveElasticsearchTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	elasticsearchEndpointSchemas,
	elasticsearchEndpointsNested,
	elasticsearchEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ElasticsearchEndpointInputs,
	ElasticsearchEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ElasticsearchSchema } from './schema';
import {
	elasticsearchWebhookSchemas,
	elasticsearchWebhooks,
	matchElasticsearchWebhook,
} from './webhooks';

export type ElasticsearchPluginOptions = ElasticsearchAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Encoded Elasticsearch API key with scoped cluster and index privileges. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalElasticsearchPlugin['hooks'];
	webhookHooks?: InternalElasticsearchPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof elasticsearchEndpointsNested>;
};

/**
 * One API key per connected account. The Elasticsearch cluster origin is account configuration so the account stores it
 * beside the key (auth.ts reads it).
 */
export const elasticsearchAuthConfig = {
	api_key: {
		account: elasticsearchAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type ElasticsearchContext = CorsairPluginContext<
	typeof ElasticsearchSchema,
	ElasticsearchPluginOptions,
	undefined,
	typeof elasticsearchAuthConfig
>;

export type ElasticsearchKeyBuilderContext = KeyBuilderContext<
	ElasticsearchPluginOptions,
	typeof elasticsearchAuthConfig
>;

export type ElasticsearchBoundEndpoints = BindEndpoints<
	typeof elasticsearchEndpointsNested
>;

export type ElasticsearchEndpoints = {
	[Id in keyof ElasticsearchEndpointOutputs]: CorsairEndpoint<
		ElasticsearchContext,
		ElasticsearchEndpointInputs[Id],
		ElasticsearchEndpointOutputs[Id]
	>;
};

export { elasticsearchEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const elasticsearchEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof elasticsearchEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseElasticsearchPlugin<T extends ElasticsearchPluginOptions> =
	CorsairPlugin<
		'elasticsearch',
		typeof ElasticsearchSchema,
		typeof elasticsearchEndpointsNested,
		typeof elasticsearchWebhooks,
		T,
		typeof defaultAuthType,
		typeof elasticsearchAuthConfig
	>;

export type InternalElasticsearchPlugin =
	BaseElasticsearchPlugin<ElasticsearchPluginOptions>;

export type ExternalElasticsearchPlugin<T extends ElasticsearchPluginOptions> =
	BaseElasticsearchPlugin<T>;

export function elasticsearch<const T extends ElasticsearchPluginOptions>(
	// Safe: every ElasticsearchPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ElasticsearchPluginOptions &
		T = {} as ElasticsearchPluginOptions & T,
): ExternalElasticsearchPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'elasticsearch',
		schema: ElasticsearchSchema,
		options: options,
		hooks: options.hooks,
		endpoints: elasticsearchEndpointsNested,
		webhooks: elasticsearchWebhooks,
		webhookSchemas: elasticsearchWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: elasticsearchAuthConfig,
		endpointMeta: elasticsearchEndpointMeta,
		endpointSchemas: elasticsearchEndpointSchemas,
		pluginWebhookMatcher: matchElasticsearchWebhook,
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
		keyBuilder: async (ctx: ElasticsearchKeyBuilderContext, source) => {
			const tenantOptions: ElasticsearchPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('elasticsearch', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				if (!tenantOptions.instanceUrl) {
					throw new AuthMissingError(
						'elasticsearch',
						'api_key',
						'Set instanceUrl with the option API key.',
					);
				}
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveElasticsearchTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('elasticsearch', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkElasticsearchStoredPairing(tenantOptions, ctx.keys);
			await resolveElasticsearchTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalElasticsearchPlugin;
}

export {
	createElasticsearchOperation,
	ELASTICSEARCH_OPERATION_IDS,
	getElasticsearchInputSchema,
	getElasticsearchOutputSchema,
} from './endpoints';
export type {
	ElasticsearchEndpointInputs,
	ElasticsearchEndpointOutputs,
	ElasticsearchJsonValue,
	ElasticsearchOperationId,
} from './endpoints/types';
export {
	ElasticsearchEndpointInputSchemas,
	ElasticsearchEndpointOutputSchemas,
} from './endpoints/types';
