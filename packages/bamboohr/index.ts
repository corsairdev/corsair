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
	bamboohrEndpointSchemas,
	bamboohrEndpointsNested,
	bamboohrEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BambooHREndpointInputs,
	BambooHREndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BambooHRSchema } from './schema';
import {
	bamboohrWebhookSchemas,
	bamboohrWebhooksNested,
	matchBambooHRWebhook,
} from './webhooks';

export type BambooHRPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An API key created from your BambooHR user menu. */
	key?: string;
	/**
	 * BambooHR authenticates API requests on your company subdomain.
	 */
	companyDomain?: string;
	webhookSecret?: string;
	webhookHooks?: InternalBambooHRPlugin['webhookHooks'];
	hooks?: InternalBambooHRPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bamboohrEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const bamboohrAuthConfig = {
	api_key: { account: ['company_domain'] as const },
} as const satisfies PluginAuthConfig;

export type BambooHRContext = CorsairPluginContext<
	typeof BambooHRSchema,
	BambooHRPluginOptions,
	undefined,
	typeof bamboohrAuthConfig
>;

export type BambooHRKeyBuilderContext = KeyBuilderContext<
	BambooHRPluginOptions,
	typeof bamboohrAuthConfig
>;

export type BambooHRBoundEndpoints = BindEndpoints<
	typeof bamboohrEndpointsNested
>;

export type BambooHREndpoints = {
	[Id in keyof BambooHREndpointOutputs]: CorsairEndpoint<
		BambooHRContext,
		BambooHREndpointInputs[Id],
		BambooHREndpointOutputs[Id]
	>;
};

export { bamboohrEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bamboohrEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bamboohrEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBambooHRPlugin<T extends BambooHRPluginOptions> = CorsairPlugin<
	'bamboohr',
	typeof BambooHRSchema,
	typeof bamboohrEndpointsNested,
	typeof bamboohrWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof bamboohrAuthConfig
>;

export type InternalBambooHRPlugin = BaseBambooHRPlugin<BambooHRPluginOptions>;

export type ExternalBambooHRPlugin<T extends BambooHRPluginOptions> =
	BaseBambooHRPlugin<T>;

export function bamboohr<const T extends BambooHRPluginOptions>(
	// Safe: every BambooHRPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BambooHRPluginOptions & T = {} as BambooHRPluginOptions & T,
): ExternalBambooHRPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'bamboohr',
		schema: BambooHRSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bamboohrEndpointsNested,
		webhooks: bamboohrWebhooksNested,
		webhookSchemas: bamboohrWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: bamboohrAuthConfig,
		endpointMeta: bamboohrEndpointMeta,
		endpointSchemas: bamboohrEndpointSchemas,
		pluginWebhookMatcher: matchBambooHRWebhook,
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
		keyBuilder: async (ctx: BambooHRKeyBuilderContext, source) => {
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
			// Concurrent getters share one account read in core. Bind the key and
			// its company together so the transport never resolves them separately.
			const [storedKey, companyDomain] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_company_domain?.()),
			]);
			if (!storedKey) throw new AuthMissingError('bamboohr', 'api_key');
			return companyDomain
				? JSON.stringify({ key: storedKey, companyDomain })
				: storedKey;
		},
	} satisfies InternalBambooHRPlugin;
}

export {
	BAMBOOHR_OPERATION_IDS,
	createBambooHROperation,
	getBambooHRInputSchema,
	getBambooHROutputSchema,
} from './endpoints';
export type {
	BambooHREndpointInputs,
	BambooHREndpointOutputs,
	BambooHRJsonValue,
	BambooHROperationId,
} from './endpoints/types';
export {
	BambooHREndpointInputSchemas,
	BambooHREndpointOutputSchemas,
} from './endpoints/types';
