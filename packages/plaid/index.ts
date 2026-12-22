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
import type { PlaidAuthOptions } from './auth';
import {
	checkPlaidStoredPairing,
	plaidAccountFields,
	resolvePlaidTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	plaidEndpointMeta as generatedEndpointMeta,
	plaidEndpointSchemas,
	plaidEndpointsNested,
} from './endpoints/catalog';
import type {
	PlaidEndpointInputs,
	PlaidEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PlaidSchema } from './schema';
import {
	matchPlaidTenant,
	matchPlaidWebhook,
	plaidWebhookSchemas,
	plaidWebhooks,
} from './webhooks';

export type PlaidPluginOptions = PlaidAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The Plaid client ID and environment secret in client_id:secret format. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalPlaidPlugin['hooks'];
	webhookHooks?: InternalPlaidPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof plaidEndpointsNested>;
};

/**
 * One API key per connected account. Sandbox is the default environment. Select Production for approved production credentials. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const plaidAuthConfig = {
	api_key: {
		account: plaidAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type PlaidContext = CorsairPluginContext<
	typeof PlaidSchema,
	PlaidPluginOptions,
	undefined,
	typeof plaidAuthConfig
>;

export type PlaidKeyBuilderContext = KeyBuilderContext<
	PlaidPluginOptions,
	typeof plaidAuthConfig
>;

export type PlaidBoundEndpoints = BindEndpoints<typeof plaidEndpointsNested>;

export type PlaidEndpoints = {
	[Id in keyof PlaidEndpointOutputs]: CorsairEndpoint<
		PlaidContext,
		PlaidEndpointInputs[Id],
		PlaidEndpointOutputs[Id]
	>;
};

export { plaidEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const plaidEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof plaidEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePlaidPlugin<T extends PlaidPluginOptions> = CorsairPlugin<
	'plaid',
	typeof PlaidSchema,
	typeof plaidEndpointsNested,
	typeof plaidWebhooks,
	T,
	typeof defaultAuthType,
	typeof plaidAuthConfig
>;

export type InternalPlaidPlugin = BasePlaidPlugin<PlaidPluginOptions>;

export type ExternalPlaidPlugin<T extends PlaidPluginOptions> =
	BasePlaidPlugin<T>;

export function plaid<const T extends PlaidPluginOptions>(
	// Safe: every PlaidPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PlaidPluginOptions & T = {} as PlaidPluginOptions & T,
): ExternalPlaidPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'plaid',
		schema: PlaidSchema,
		options: options,
		hooks: options.hooks,
		endpoints: plaidEndpointsNested,
		webhooks: plaidWebhooks,
		webhookSchemas: plaidWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: plaidAuthConfig,
		endpointMeta: plaidEndpointMeta,
		endpointSchemas: plaidEndpointSchemas,
		pluginWebhookMatcher: matchPlaidWebhook,
		pluginTenantWebhookMatcher: matchPlaidTenant,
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
		keyBuilder: async (ctx: PlaidKeyBuilderContext) => {
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolvePlaidTarget({ key: options.key, options, keys: ctx.keys });
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('plaid', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkPlaidStoredPairing(
				(ctx.tenantId ?? 'default') === 'default' ? options : {},
				ctx.keys,
			);
			await resolvePlaidTarget({
				key: storedKey,
				tenantId: ctx.tenantId,
				options,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalPlaidPlugin;
}

export {
	createPlaidOperation,
	getPlaidInputSchema,
	getPlaidOutputSchema,
	PLAID_OPERATION_IDS,
} from './endpoints';
export type {
	PlaidEndpointInputs,
	PlaidEndpointOutputs,
	PlaidJsonValue,
	PlaidOperationId,
} from './endpoints/types';
export {
	PlaidEndpointInputSchemas,
	PlaidEndpointOutputSchemas,
} from './endpoints/types';
