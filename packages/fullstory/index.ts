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
import type { FullstoryAuthOptions } from './auth';
import { fullstoryAccountFields, resolveFullstoryTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	fullstoryEndpointSchemas,
	fullstoryEndpointsNested,
	fullstoryEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FullstoryEndpointInputs,
	FullstoryEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FullstorySchema } from './schema';
import {
	fullstoryWebhookSchemas,
	fullstoryWebhooks,
	matchFullstoryTenant,
	matchFullstoryWebhook,
} from './webhooks';

export type FullstoryPluginOptions = FullstoryAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A Fullstory Server API key. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalFullstoryPlugin['hooks'];
	webhookHooks?: InternalFullstoryPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fullstoryEndpointsNested>;
};

/**
 * One API key per connected account. All requests use the Fullstory API origin. The key determines the data region. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const fullstoryAuthConfig = {
	api_key: {
		account: fullstoryAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type FullstoryContext = CorsairPluginContext<
	typeof FullstorySchema,
	FullstoryPluginOptions,
	undefined,
	typeof fullstoryAuthConfig
>;

export type FullstoryKeyBuilderContext = KeyBuilderContext<
	FullstoryPluginOptions,
	typeof fullstoryAuthConfig
>;

export type FullstoryBoundEndpoints = BindEndpoints<
	typeof fullstoryEndpointsNested
>;

export type FullstoryEndpoints = {
	[Id in keyof FullstoryEndpointOutputs]: CorsairEndpoint<
		FullstoryContext,
		FullstoryEndpointInputs[Id],
		FullstoryEndpointOutputs[Id]
	>;
};

export { fullstoryEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fullstoryEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fullstoryEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFullstoryPlugin<T extends FullstoryPluginOptions> =
	CorsairPlugin<
		'fullstory',
		typeof FullstorySchema,
		typeof fullstoryEndpointsNested,
		typeof fullstoryWebhooks,
		T,
		typeof defaultAuthType,
		typeof fullstoryAuthConfig
	>;

export type InternalFullstoryPlugin =
	BaseFullstoryPlugin<FullstoryPluginOptions>;

export type ExternalFullstoryPlugin<T extends FullstoryPluginOptions> =
	BaseFullstoryPlugin<T>;

export function fullstory<const T extends FullstoryPluginOptions>(
	// Safe: every FullstoryPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FullstoryPluginOptions & T = {} as FullstoryPluginOptions &
		T,
): ExternalFullstoryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fullstory',
		schema: FullstorySchema,
		options: options,
		hooks: options.hooks,
		endpoints: fullstoryEndpointsNested,
		webhooks: fullstoryWebhooks,
		webhookSchemas: fullstoryWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: fullstoryAuthConfig,
		endpointMeta: fullstoryEndpointMeta,
		endpointSchemas: fullstoryEndpointSchemas,
		pluginWebhookMatcher: matchFullstoryWebhook,
		pluginTenantWebhookMatcher: matchFullstoryTenant,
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
		keyBuilder: async (ctx: FullstoryKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if ((ctx.tenantId ?? 'default') === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('fullstory', 'webhook_signature');
				}
				return secret;
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveFullstoryTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('fullstory', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await resolveFullstoryTarget({ key: storedKey, options, keys: ctx.keys });
			return storedKey;
		},
	} satisfies InternalFullstoryPlugin;
}

export {
	createFullstoryOperation,
	FULLSTORY_OPERATION_IDS,
	getFullstoryInputSchema,
	getFullstoryOutputSchema,
} from './endpoints';
export type {
	FullstoryEndpointInputs,
	FullstoryEndpointOutputs,
	FullstoryJsonValue,
	FullstoryOperationId,
} from './endpoints/types';
export {
	FullstoryEndpointInputSchemas,
	FullstoryEndpointOutputSchemas,
} from './endpoints/types';
