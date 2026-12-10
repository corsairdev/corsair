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
	sixtyfourEndpointMeta as generatedEndpointMeta,
	sixtyfourEndpointSchemas,
	sixtyfourEndpointsNested,
} from './endpoints/catalog';
import type {
	SixtyfourEndpointInputs,
	SixtyfourEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SixtyfourSchema } from './schema';
import {
	matchSixtyfourTenantWebhook,
	matchSixtyfourWebhook,
	protectSixtyfourWebhookHooks,
	sixtyfourWebhookSchemas,
	sixtyfourWebhooksNested,
} from './webhooks';

export type SixtyfourPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Sixtyfour API key from the team API Keys page. */
	key?: string;
	hooks?: InternalSixtyfourPlugin['hooks'];
	webhookHooks?: InternalSixtyfourPlugin['webhookHooks'];
	/** Webhook configuration's signing secret for the default tenant. */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sixtyfourEndpointsNested>;
};

/** One API key per connected account, sent in the `x-api-key` header. */
export const sixtyfourAuthConfig = {
	api_key: { account: ['webhook_routing_id'] },
} as const satisfies PluginAuthConfig;

export type SixtyfourContext = CorsairPluginContext<
	typeof SixtyfourSchema,
	SixtyfourPluginOptions,
	undefined,
	typeof sixtyfourAuthConfig
>;

export type SixtyfourKeyBuilderContext = KeyBuilderContext<
	SixtyfourPluginOptions,
	typeof sixtyfourAuthConfig
>;

export type SixtyfourBoundEndpoints = BindEndpoints<
	typeof sixtyfourEndpointsNested
>;

export type SixtyfourEndpoints = {
	[Id in keyof SixtyfourEndpointOutputs]: CorsairEndpoint<
		SixtyfourContext,
		SixtyfourEndpointInputs[Id],
		SixtyfourEndpointOutputs[Id]
	>;
};

export { sixtyfourEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sixtyfourEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sixtyfourEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSixtyfourPlugin<T extends SixtyfourPluginOptions> =
	CorsairPlugin<
		'sixtyfour',
		typeof SixtyfourSchema,
		typeof sixtyfourEndpointsNested,
		typeof sixtyfourWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof sixtyfourAuthConfig
	>;

export type InternalSixtyfourPlugin =
	BaseSixtyfourPlugin<SixtyfourPluginOptions>;

export type ExternalSixtyfourPlugin<T extends SixtyfourPluginOptions> =
	BaseSixtyfourPlugin<T>;

export function sixtyfour<const T extends SixtyfourPluginOptions>(
	// Safe: every SixtyfourPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SixtyfourPluginOptions & T = {} as SixtyfourPluginOptions &
		T,
): ExternalSixtyfourPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sixtyfour',
		schema: SixtyfourSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sixtyfourEndpointsNested,
		webhooks: sixtyfourWebhooksNested,
		webhookHooks: protectSixtyfourWebhookHooks(options.webhookHooks),
		webhookSchemas: sixtyfourWebhookSchemas,
		authConfig: sixtyfourAuthConfig,
		endpointMeta: sixtyfourEndpointMeta,
		endpointSchemas: sixtyfourEndpointSchemas,
		pluginWebhookMatcher: matchSixtyfourWebhook,
		pluginTenantWebhookMatcher: matchSixtyfourTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SixtyfourKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (storedKey) return storedKey;
			if (local?.key) return local.key;
			throw new AuthMissingError('sixtyfour', 'api_key');
		},
	} satisfies InternalSixtyfourPlugin;
}

export {
	createSixtyfourOperation,
	getSixtyfourInputSchema,
	getSixtyfourOutputSchema,
	SIXTYFOUR_OPERATION_IDS,
} from './endpoints';
export type {
	SixtyfourEndpointInputs,
	SixtyfourEndpointOutputs,
	SixtyfourJsonValue,
	SixtyfourOperationId,
} from './endpoints/types';
export {
	SixtyfourEndpointInputSchemas,
	SixtyfourEndpointOutputSchemas,
} from './endpoints/types';
