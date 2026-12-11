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
import type { HoneycombAuthOptions } from './auth';
import { checkHoneycombStoredPairing, honeycombAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	honeycombEndpointMeta as generatedEndpointMeta,
	honeycombEndpointSchemas,
	honeycombEndpointsNested,
} from './endpoints/catalog';
import { honeycombOperations } from './endpoints/manifest';
import type {
	HoneycombEndpointInputs,
	HoneycombEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HoneycombSchema } from './schema';
import {
	honeycombWebhookSchemas,
	honeycombWebhooks,
	matchHoneycombWebhook,
} from './webhooks';

export type HoneycombPluginOptions = HoneycombAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The key for the requested Honeycomb API. Use configurationKey or managementKey when connecting both API versions. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalHoneycombPlugin['hooks'];
	webhookHooks?: InternalHoneycombPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof honeycombEndpointsNested>;
};

/**
 * One API key per connected account. Set the data residency region so the account stores it
 * beside the key (auth.ts reads it).
 */
export const honeycombAuthConfig = {
	api_key: {
		account: honeycombAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type HoneycombContext = CorsairPluginContext<
	typeof HoneycombSchema,
	HoneycombPluginOptions,
	undefined,
	typeof honeycombAuthConfig
>;

export type HoneycombKeyBuilderContext = KeyBuilderContext<
	HoneycombPluginOptions,
	typeof honeycombAuthConfig
>;

export type HoneycombBoundEndpoints = BindEndpoints<
	typeof honeycombEndpointsNested
>;

export type HoneycombEndpoints = {
	[Id in keyof HoneycombEndpointOutputs]: CorsairEndpoint<
		HoneycombContext,
		HoneycombEndpointInputs[Id],
		HoneycombEndpointOutputs[Id]
	>;
};

export { honeycombEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const honeycombEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof honeycombEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHoneycombPlugin<T extends HoneycombPluginOptions> =
	CorsairPlugin<
		'honeycomb',
		typeof HoneycombSchema,
		typeof honeycombEndpointsNested,
		typeof honeycombWebhooks,
		T,
		typeof defaultAuthType,
		typeof honeycombAuthConfig
	>;

export type InternalHoneycombPlugin =
	BaseHoneycombPlugin<HoneycombPluginOptions>;

export type ExternalHoneycombPlugin<T extends HoneycombPluginOptions> =
	BaseHoneycombPlugin<T>;

export function honeycomb<const T extends HoneycombPluginOptions>(
	// Safe: every HoneycombPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HoneycombPluginOptions & T = {} as HoneycombPluginOptions &
		T,
): ExternalHoneycombPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'honeycomb',
		schema: HoneycombSchema,
		options: options,
		hooks: options.hooks,
		endpoints: honeycombEndpointsNested,
		webhooks: honeycombWebhooks,
		webhookSchemas: honeycombWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: honeycombAuthConfig,
		endpointMeta: honeycombEndpointMeta,
		endpointSchemas: honeycombEndpointSchemas,
		pluginWebhookMatcher: matchHoneycombWebhook,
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
		keyBuilder: async (ctx: HoneycombKeyBuilderContext, source) => {
			const tenantOptions: HoneycombPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('honeycomb', 'webhook_signature');
				}
				return secret;
			}
			const operation = honeycombOperations.find(
				({ id }) => id === ctx.meteredOperationId,
			);
			const management = operation?.path.startsWith('/2/') ?? false;
			const provided =
				(management
					? tenantOptions.managementKey
					: tenantOptions.configurationKey) ?? tenantOptions.key;
			if (provided) return provided;
			await checkHoneycombStoredPairing(tenantOptions, ctx.keys);
			const specific = await tryGetStoredKey(() =>
				management
					? ctx.keys?.get_management_key?.()
					: ctx.keys?.get_configuration_key?.(),
			);
			const key =
				specific ?? (await tryGetStoredKey(() => ctx.keys.get_api_key()));
			if (!key) throw new AuthMissingError('honeycomb', 'api_key');
			return key;
		},
	} satisfies InternalHoneycombPlugin;
}

export {
	createHoneycombOperation,
	getHoneycombInputSchema,
	getHoneycombOutputSchema,
	HONEYCOMB_OPERATION_IDS,
} from './endpoints';
export type {
	HoneycombEndpointInputs,
	HoneycombEndpointOutputs,
	HoneycombJsonValue,
	HoneycombOperationId,
} from './endpoints/types';
export {
	HoneycombEndpointInputSchemas,
	HoneycombEndpointOutputSchemas,
} from './endpoints/types';
