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
import type { DynatraceAuthOptions } from './auth';
import {
	checkDynatraceStoredPairing,
	dynatraceAccountFields,
	dynatraceCallInstance,
	resolveDynatraceTarget,
	storedInstance,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	dynatraceEndpointSchemas,
	dynatraceEndpointsNested,
	dynatraceEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DynatraceEndpointInputs,
	DynatraceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DynatraceSchema } from './schema';
import {
	dynatraceWebhookSchemas,
	dynatraceWebhooks,
	matchDynatraceWebhook,
} from './webhooks';

export type DynatracePluginOptions = DynatraceAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Dynatrace Environment API token authorized for the requested operations. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalDynatracePlugin['hooks'];
	webhookHooks?: InternalDynatracePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dynatraceEndpointsNested>;
};

/**
 * One API key per connected account. The Dynatrace environment URL is account configuration so the account stores it
 * beside the key (auth.ts reads it).
 */
export const dynatraceAuthConfig = {
	api_key: {
		account: dynatraceAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type DynatraceContext = CorsairPluginContext<
	typeof DynatraceSchema,
	DynatracePluginOptions,
	undefined,
	typeof dynatraceAuthConfig
>;

export type DynatraceKeyBuilderContext = KeyBuilderContext<
	DynatracePluginOptions,
	typeof dynatraceAuthConfig
>;

type DynatraceCallKeyContext = DynatraceKeyBuilderContext & {
	[dynatraceCallInstance]?: string;
};

export type DynatraceBoundEndpoints = BindEndpoints<
	typeof dynatraceEndpointsNested
>;

export type DynatraceEndpoints = {
	[Id in keyof DynatraceEndpointOutputs]: CorsairEndpoint<
		DynatraceContext,
		DynatraceEndpointInputs[Id],
		DynatraceEndpointOutputs[Id]
	>;
};

export { dynatraceEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dynatraceEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dynatraceEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDynatracePlugin<T extends DynatracePluginOptions> =
	CorsairPlugin<
		'dynatrace',
		typeof DynatraceSchema,
		typeof dynatraceEndpointsNested,
		typeof dynatraceWebhooks,
		T,
		typeof defaultAuthType,
		typeof dynatraceAuthConfig
	>;

export type InternalDynatracePlugin =
	BaseDynatracePlugin<DynatracePluginOptions>;

export type ExternalDynatracePlugin<T extends DynatracePluginOptions> =
	BaseDynatracePlugin<T>;

export function dynatrace<const T extends DynatracePluginOptions>(
	// Safe: every DynatracePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DynatracePluginOptions & T = {} as DynatracePluginOptions &
		T,
): ExternalDynatracePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dynatrace',
		schema: DynatraceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dynatraceEndpointsNested,
		webhooks: dynatraceWebhooks,
		webhookSchemas: dynatraceWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: dynatraceAuthConfig,
		endpointMeta: dynatraceEndpointMeta,
		endpointSchemas: dynatraceEndpointSchemas,
		pluginWebhookMatcher: matchDynatraceWebhook,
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
		keyBuilder: async (ctx: DynatraceCallKeyContext, source) => {
			const tenantOptions: DynatracePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('dynatrace', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				if (!tenantOptions.instanceUrl) {
					throw new AuthMissingError(
						'dynatrace',
						'api_key',
						'Set instanceUrl with the option API key.',
					);
				}
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveDynatraceTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			// Concurrent getters share one account-row read in core.
			const [storedKey, instance] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				storedInstance(ctx.keys),
			]);
			if (!storedKey) throw new AuthMissingError('dynatrace', 'api_key');
			checkDynatraceStoredPairing(tenantOptions, instance);
			const target = await resolveDynatraceTarget({
				key: storedKey,
				options: { instanceUrl: instance },
			});
			ctx[dynatraceCallInstance] = target.base;
			return storedKey;
		},
	} satisfies InternalDynatracePlugin;
}

export {
	createDynatraceOperation,
	DYNATRACE_OPERATION_IDS,
	getDynatraceInputSchema,
	getDynatraceOutputSchema,
} from './endpoints';
export type {
	DynatraceEndpointInputs,
	DynatraceEndpointOutputs,
	DynatraceJsonValue,
	DynatraceOperationId,
} from './endpoints/types';
export {
	DynatraceEndpointInputSchemas,
	DynatraceEndpointOutputSchemas,
} from './endpoints/types';
