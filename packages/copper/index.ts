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
import { tryGetStoredKey } from './client';
import {
	copperEndpointSchemas,
	copperEndpointsNested,
	copperEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CopperEndpointInputs,
	CopperEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CopperSchema } from './schema';
import {
	copperWebhookSchemas,
	copperWebhooksNested,
	matchCopperTenant,
	matchCopperWebhook,
} from './webhooks';

export type CopperPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The Copper API key and its owner email in key:email form. */
	key?: string;
	/**
	 * Copper uses api.copper.com/developer_api/v1.
	 */

	webhookSecret?: string;
	webhookHooks?: InternalCopperPlugin['webhookHooks'];
	hooks?: InternalCopperPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof copperEndpointsNested>;
};

/** One API key per connected account, sent in the `X-PW-AccessToken` header. */
export const copperAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CopperContext = CorsairPluginContext<
	typeof CopperSchema,
	CopperPluginOptions,
	undefined,
	typeof copperAuthConfig
>;

export type CopperKeyBuilderContext = KeyBuilderContext<
	CopperPluginOptions,
	typeof copperAuthConfig
>;

export type CopperBoundEndpoints = BindEndpoints<typeof copperEndpointsNested>;

export type CopperEndpoints = {
	[Id in keyof CopperEndpointOutputs]: CorsairEndpoint<
		CopperContext,
		CopperEndpointInputs[Id],
		CopperEndpointOutputs[Id]
	>;
};

export { copperEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const copperEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof copperEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCopperPlugin<T extends CopperPluginOptions> = CorsairPlugin<
	'copper',
	typeof CopperSchema,
	typeof copperEndpointsNested,
	typeof copperWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof copperAuthConfig
>;

export type InternalCopperPlugin = BaseCopperPlugin<CopperPluginOptions>;

export type ExternalCopperPlugin<T extends CopperPluginOptions> =
	BaseCopperPlugin<T>;

export function copper<const T extends CopperPluginOptions>(
	// Safe: every CopperPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CopperPluginOptions & T = {} as CopperPluginOptions & T,
): ExternalCopperPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'copper',
		schema: CopperSchema,
		options: options,
		hooks: options.hooks,
		endpoints: copperEndpointsNested,
		webhooks: copperWebhooksNested,
		webhookSchemas: copperWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: copperAuthConfig,
		endpointMeta: copperEndpointMeta,
		endpointSchemas: copperEndpointSchemas,
		pluginWebhookMatcher: matchCopperWebhook,
		pluginTenantWebhookMatcher: matchCopperTenant,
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
		keyBuilder: async (ctx: CopperKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook')
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('copper', 'api_key');
			return storedKey;
		},
	} satisfies InternalCopperPlugin;
}

export {
	COPPER_OPERATION_IDS,
	createCopperOperation,
	getCopperInputSchema,
	getCopperOutputSchema,
} from './endpoints';
export type {
	CopperEndpointInputs,
	CopperEndpointOutputs,
	CopperJsonValue,
	CopperOperationId,
} from './endpoints/types';
export {
	CopperEndpointInputSchemas,
	CopperEndpointOutputSchemas,
} from './endpoints/types';
