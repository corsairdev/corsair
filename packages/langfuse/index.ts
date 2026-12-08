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
import type { LangfuseAuthOptions } from './auth';
import {
	checkLangfuseStoredPairing,
	langfuseAccountFields,
	resolveLangfuseTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	langfuseEndpointMeta as generatedEndpointMeta,
	langfuseEndpointSchemas,
	langfuseEndpointsNested,
} from './endpoints/catalog';
import type {
	LangfuseEndpointInputs,
	LangfuseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LangfuseSchema } from './schema';
import {
	langfuseWebhookSchemas,
	langfuseWebhooks,
	matchLangfuseTenantWebhook,
	matchLangfuseWebhook,
} from './webhooks';

export type LangfusePluginOptions = LangfuseAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Langfuse public key and secret key joined with a colon. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalLangfusePlugin['hooks'];
	webhookHooks?: InternalLangfusePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof langfuseEndpointsNested>;
};

/**
 * One API key per connected account. The API uses the selected Langfuse environment so the account stores it
 * beside the key (auth.ts reads it).
 */
export const langfuseAuthConfig = {
	api_key: {
		account: langfuseAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type LangfuseContext = CorsairPluginContext<
	typeof LangfuseSchema,
	LangfusePluginOptions,
	undefined,
	typeof langfuseAuthConfig
>;

export type LangfuseKeyBuilderContext = KeyBuilderContext<
	LangfusePluginOptions,
	typeof langfuseAuthConfig
>;

export type LangfuseBoundEndpoints = BindEndpoints<
	typeof langfuseEndpointsNested
>;

export type LangfuseEndpoints = {
	[Id in keyof LangfuseEndpointOutputs]: CorsairEndpoint<
		LangfuseContext,
		LangfuseEndpointInputs[Id],
		LangfuseEndpointOutputs[Id]
	>;
};

export { langfuseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const langfuseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof langfuseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLangfusePlugin<T extends LangfusePluginOptions> = CorsairPlugin<
	'langfuse',
	typeof LangfuseSchema,
	typeof langfuseEndpointsNested,
	typeof langfuseWebhooks,
	T,
	typeof defaultAuthType,
	typeof langfuseAuthConfig
>;

export type InternalLangfusePlugin = BaseLangfusePlugin<LangfusePluginOptions>;

export type ExternalLangfusePlugin<T extends LangfusePluginOptions> =
	BaseLangfusePlugin<T>;

export function langfuse<const T extends LangfusePluginOptions>(
	// Safe: every LangfusePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LangfusePluginOptions & T = {} as LangfusePluginOptions & T,
): ExternalLangfusePlugin<T> {
	const options = {
		...incomingOptions,
		instanceUrl:
			incomingOptions.instanceUrl ??
			(incomingOptions.key ? 'https://cloud.langfuse.com' : undefined),
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'langfuse',
		schema: LangfuseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: langfuseEndpointsNested,
		webhooks: langfuseWebhooks,
		webhookSchemas: langfuseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: langfuseAuthConfig,
		endpointMeta: langfuseEndpointMeta,
		endpointSchemas: langfuseEndpointSchemas,
		pluginWebhookMatcher: matchLangfuseWebhook,
		pluginTenantWebhookMatcher: matchLangfuseTenantWebhook,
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
		keyBuilder: async (ctx: LangfuseKeyBuilderContext, source) => {
			const tenantOptions: LangfusePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('langfuse', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveLangfuseTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('langfuse', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkLangfuseStoredPairing(tenantOptions, ctx.keys);
			await resolveLangfuseTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalLangfusePlugin;
}

export {
	createLangfuseOperation,
	getLangfuseInputSchema,
	getLangfuseOutputSchema,
	LANGFUSE_OPERATION_IDS,
} from './endpoints';
export type {
	LangfuseEndpointInputs,
	LangfuseEndpointOutputs,
	LangfuseJsonValue,
	LangfuseOperationId,
} from './endpoints/types';
export {
	LangfuseEndpointInputSchemas,
	LangfuseEndpointOutputSchemas,
} from './endpoints/types';
