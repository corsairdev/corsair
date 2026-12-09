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
import type { QuickNodeAuthOptions } from './auth';
import { quicknodeAccountFields, resolveQuickNodeTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	quicknodeEndpointMeta as generatedEndpointMeta,
	quicknodeEndpointSchemas,
	quicknodeEndpointsNested,
} from './endpoints/catalog';
import type {
	QuickNodeEndpointInputs,
	QuickNodeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { QuickNodeSchema } from './schema';
import {
	matchQuickNodeWebhook,
	quicknodeWebhookSchemas,
	quicknodeWebhooks,
} from './webhooks';

export type QuickNodePluginOptions = QuickNodeAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A QuickNode API key (dashboard > API Keys), with the applications it needs enabled (Admin, Streams, Webhooks, Key-Value Store, SQL, IPFS). */
	key?: string;
	/**
	 * The secret Streams and Webhooks deliveries are signed with (their security
	 * token: a random string of at least 32 characters); several separated by
	 * whitespace while one is rotated, the first one sent. Left out, the plugin
	 * reads the account's stored webhook_signature. Serves the default tenant
	 * only.
	 */
	webhookSecret?: string;
	hooks?: InternalQuickNodePlugin['hooks'];
	webhookHooks?: InternalQuickNodePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof quicknodeEndpointsNested>;
};

/**
 * One API key per connected account. The account also stores the secret its
 * Streams and Webhooks deliveries are signed with (webhook_signature): the
 * plugin sends it as their security token and verifies deliveries against it.
 */
export const quicknodeAuthConfig = {
	api_key: {
		account: quicknodeAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type QuickNodeContext = CorsairPluginContext<
	typeof QuickNodeSchema,
	QuickNodePluginOptions,
	undefined,
	typeof quicknodeAuthConfig
>;

export type QuickNodeKeyBuilderContext = KeyBuilderContext<
	QuickNodePluginOptions,
	typeof quicknodeAuthConfig
>;

export type QuickNodeBoundEndpoints = BindEndpoints<
	typeof quicknodeEndpointsNested
>;

export type QuickNodeEndpoints = {
	[Id in keyof QuickNodeEndpointOutputs]: CorsairEndpoint<
		QuickNodeContext,
		QuickNodeEndpointInputs[Id],
		QuickNodeEndpointOutputs[Id]
	>;
};

export { quicknodeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const quicknodeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof quicknodeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseQuickNodePlugin<T extends QuickNodePluginOptions> =
	CorsairPlugin<
		'quicknode',
		typeof QuickNodeSchema,
		typeof quicknodeEndpointsNested,
		typeof quicknodeWebhooks,
		T,
		typeof defaultAuthType,
		typeof quicknodeAuthConfig
	>;

export type InternalQuickNodePlugin =
	BaseQuickNodePlugin<QuickNodePluginOptions>;

export type ExternalQuickNodePlugin<T extends QuickNodePluginOptions> =
	BaseQuickNodePlugin<T>;

export function quicknode<const T extends QuickNodePluginOptions>(
	// Safe: every QuickNodePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: QuickNodePluginOptions & T = {} as QuickNodePluginOptions &
		T,
): ExternalQuickNodePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'quicknode',
		schema: QuickNodeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: quicknodeEndpointsNested,
		webhooks: quicknodeWebhooks,
		webhookSchemas: quicknodeWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: quicknodeAuthConfig,
		endpointMeta: quicknodeEndpointMeta,
		endpointSchemas: quicknodeEndpointSchemas,
		pluginWebhookMatcher: matchQuickNodeWebhook,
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
		keyBuilder: async (ctx: QuickNodeKeyBuilderContext, source) => {
			const tenantOptions: QuickNodePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('quicknode', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveQuickNodeTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('quicknode', 'api_key');
			await resolveQuickNodeTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalQuickNodePlugin;
}

export {
	createQuickNodeOperation,
	getQuickNodeInputSchema,
	getQuickNodeOutputSchema,
	QUICKNODE_OPERATION_IDS,
} from './endpoints';
export type {
	QuickNodeEndpointInputs,
	QuickNodeEndpointOutputs,
	QuickNodeJsonValue,
	QuickNodeOperationId,
} from './endpoints/types';
export {
	QuickNodeEndpointInputSchemas,
	QuickNodeEndpointOutputSchemas,
} from './endpoints/types';
export { verifyQuickNodeSignature } from './webhooks';
