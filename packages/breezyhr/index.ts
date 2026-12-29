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
	breezyhrEndpointSchemas,
	breezyhrEndpointsNested,
	breezyhrEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BreezyHREndpointInputs,
	BreezyHREndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BreezyHRSchema } from './schema';
import {
	breezyhrWebhookSchemas,
	breezyhrWebhooksNested,
	matchBreezyHRTenant,
	matchBreezyHRWebhook,
} from './webhooks';

export type BreezyHRPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Breezy HR personal access token. */
	key?: string;
	/**
	 * Breezy HR uses api.breezy.hr/v3.
	 */

	webhookSecret?: string;
	webhookHooks?: InternalBreezyHRPlugin['webhookHooks'];
	hooks?: InternalBreezyHRPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof breezyhrEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const breezyhrAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BreezyHRContext = CorsairPluginContext<
	typeof BreezyHRSchema,
	BreezyHRPluginOptions,
	undefined,
	typeof breezyhrAuthConfig
>;

export type BreezyHRKeyBuilderContext = KeyBuilderContext<
	BreezyHRPluginOptions,
	typeof breezyhrAuthConfig
>;

export type BreezyHRBoundEndpoints = BindEndpoints<
	typeof breezyhrEndpointsNested
>;

export type BreezyHREndpoints = {
	[Id in keyof BreezyHREndpointOutputs]: CorsairEndpoint<
		BreezyHRContext,
		BreezyHREndpointInputs[Id],
		BreezyHREndpointOutputs[Id]
	>;
};

export { breezyhrEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const breezyhrEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof breezyhrEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBreezyHRPlugin<T extends BreezyHRPluginOptions> = CorsairPlugin<
	'breezyhr',
	typeof BreezyHRSchema,
	typeof breezyhrEndpointsNested,
	typeof breezyhrWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof breezyhrAuthConfig
>;

export type InternalBreezyHRPlugin = BaseBreezyHRPlugin<BreezyHRPluginOptions>;

export type ExternalBreezyHRPlugin<T extends BreezyHRPluginOptions> =
	BaseBreezyHRPlugin<T>;

export function breezyhr<const T extends BreezyHRPluginOptions>(
	// Safe: every BreezyHRPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BreezyHRPluginOptions & T = {} as BreezyHRPluginOptions & T,
): ExternalBreezyHRPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'breezyhr',
		schema: BreezyHRSchema,
		options: options,
		hooks: options.hooks,
		endpoints: breezyhrEndpointsNested,
		webhooks: breezyhrWebhooksNested,
		webhookSchemas: breezyhrWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: breezyhrAuthConfig,
		endpointMeta: breezyhrEndpointMeta,
		endpointSchemas: breezyhrEndpointSchemas,
		pluginWebhookMatcher: matchBreezyHRWebhook,
		pluginTenantWebhookMatcher: matchBreezyHRTenant,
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
		keyBuilder: async (ctx: BreezyHRKeyBuilderContext, source) => {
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
			if (!storedKey) throw new AuthMissingError('breezyhr', 'api_key');
			return storedKey;
		},
	} satisfies InternalBreezyHRPlugin;
}

export {
	BREEZYHR_OPERATION_IDS,
	createBreezyHROperation,
	getBreezyHRInputSchema,
	getBreezyHROutputSchema,
} from './endpoints';
export type {
	BreezyHREndpointInputs,
	BreezyHREndpointOutputs,
	BreezyHRJsonValue,
	BreezyHROperationId,
} from './endpoints/types';
export {
	BreezyHREndpointInputSchemas,
	BreezyHREndpointOutputSchemas,
} from './endpoints/types';
