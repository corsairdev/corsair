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
import type { InfluxdbAuthOptions } from './auth';
import {
	checkInfluxdbStoredPairing,
	influxdbAccountFields,
	resolveInfluxdbTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	influxdbEndpointMeta as generatedEndpointMeta,
	influxdbEndpointSchemas,
	influxdbEndpointsNested,
} from './endpoints/catalog';
import type {
	InfluxdbEndpointInputs,
	InfluxdbEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { InfluxdbSchema } from './schema';
import {
	influxdbWebhookSchemas,
	influxdbWebhooksNested,
	matchInfluxdbTenantWebhook,
	matchInfluxdbWebhook,
} from './webhooks';

export type InfluxdbPluginOptions = InfluxdbAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** InfluxDB API token with access to the selected organization and resources. */
	key?: string;
	/**
	 * The bearer token configured on the InfluxDB HTTP notification endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	/** The InfluxDB notification endpoint ID bound to this connection. */
	webhookEndpointId?: string;
	hooks?: InternalInfluxdbPlugin['hooks'];
	webhookHooks?: InternalInfluxdbPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof influxdbEndpointsNested>;
};

/**
 * One API key per connected account. The token is tied to the configured instance address. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const influxdbAuthConfig = {
	api_key: {
		account: influxdbAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type InfluxdbContext = CorsairPluginContext<
	typeof InfluxdbSchema,
	InfluxdbPluginOptions,
	undefined,
	typeof influxdbAuthConfig
>;

export type InfluxdbKeyBuilderContext = KeyBuilderContext<
	InfluxdbPluginOptions,
	typeof influxdbAuthConfig
>;

export type InfluxdbBoundEndpoints = BindEndpoints<
	typeof influxdbEndpointsNested
>;

export type InfluxdbEndpoints = {
	[Id in keyof InfluxdbEndpointOutputs]: CorsairEndpoint<
		InfluxdbContext,
		InfluxdbEndpointInputs[Id],
		InfluxdbEndpointOutputs[Id]
	>;
};

export { influxdbEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const influxdbEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof influxdbEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseInfluxdbPlugin<T extends InfluxdbPluginOptions> = CorsairPlugin<
	'influxdb',
	typeof InfluxdbSchema,
	typeof influxdbEndpointsNested,
	typeof influxdbWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof influxdbAuthConfig
>;

export type InternalInfluxdbPlugin = BaseInfluxdbPlugin<InfluxdbPluginOptions>;

export type ExternalInfluxdbPlugin<T extends InfluxdbPluginOptions> =
	BaseInfluxdbPlugin<T>;

export function influxdb<const T extends InfluxdbPluginOptions>(
	// Safe: every InfluxdbPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: InfluxdbPluginOptions & T = {} as InfluxdbPluginOptions & T,
): ExternalInfluxdbPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'influxdb',
		schema: InfluxdbSchema,
		options: options,
		hooks: options.hooks,
		endpoints: influxdbEndpointsNested,
		webhooks: influxdbWebhooksNested,
		webhookSchemas: influxdbWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: influxdbAuthConfig,
		endpointMeta: influxdbEndpointMeta,
		endpointSchemas: influxdbEndpointSchemas,
		pluginWebhookMatcher: matchInfluxdbWebhook,
		pluginTenantWebhookMatcher: matchInfluxdbTenantWebhook,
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
		keyBuilder: async (ctx: InfluxdbKeyBuilderContext, source) => {
			const tenantOptions: InfluxdbPluginOptions =
				ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('influxdb', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				if (!tenantOptions.instanceUrl?.trim())
					throw new AuthMissingError(
						'influxdb',
						'api_key',
						'Set instanceUrl with the configured InfluxDB token',
					);
				const { base } = await resolveInfluxdbTarget({
					key: tenantOptions.key,
					options: tenantOptions,
				});
				(ctx as Record<string, unknown>).resolvedInfluxdbBase = base;
				return tenantOptions.key;
			}

			const readOrigin = () =>
				resolveInfluxdbTarget({ key: '', options: {}, keys: ctx.keys });
			const before = await readOrigin();
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('influxdb', 'api_key');
			const after = await readOrigin();
			if (before.base !== after.base) {
				throw new AuthMissingError(
					'influxdb',
					'api_key',
					'The stored InfluxDB instance changed during credential resolution',
				);
			}
			await checkInfluxdbStoredPairing(tenantOptions, {
				get_instance_url: async () => before.base,
			});
			(ctx as Record<string, unknown>).resolvedInfluxdbBase = before.base;
			return storedKey;
		},
	} satisfies InternalInfluxdbPlugin;
}

export {
	createInfluxdbOperation,
	getInfluxdbInputSchema,
	getInfluxdbOutputSchema,
	INFLUXDB_OPERATION_IDS,
} from './endpoints';
export type {
	InfluxdbEndpointInputs,
	InfluxdbEndpointOutputs,
	InfluxdbJsonValue,
	InfluxdbOperationId,
} from './endpoints/types';
export {
	InfluxdbEndpointInputSchemas,
	InfluxdbEndpointOutputSchemas,
} from './endpoints/types';
export type { InfluxdbNotification } from './webhooks';
