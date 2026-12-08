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
import type { OktaAuthOptions } from './auth';
import { createOktaTokenResolver, oktaAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	oktaEndpointMeta as generatedEndpointMeta,
	oktaEndpointSchemas,
	oktaEndpointsNested,
} from './endpoints/catalog';
import { oktaOperationScopes } from './endpoints/scopes';
import type {
	OktaEndpointInputs,
	OktaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OktaSchema } from './schema';
import {
	matchOktaTenant,
	matchOktaWebhook,
	oktaWebhookSchemas,
	oktaWebhooks,
} from './webhooks';

export type OktaPluginOptions = OktaAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** An Okta SSWS API token. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalOktaPlugin['hooks'];
	webhookHooks?: InternalOktaPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof oktaEndpointsNested>;
};

/**
 * One API key per connected account. Set the HTTPS origin of the Okta organization. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const oktaAuthConfig = {
	api_key: {
		account: oktaAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type OktaContext = CorsairPluginContext<
	typeof OktaSchema,
	OktaPluginOptions,
	undefined,
	typeof oktaAuthConfig
>;

export type OktaKeyBuilderContext = KeyBuilderContext<
	OktaPluginOptions,
	typeof oktaAuthConfig
>;

export type OktaBoundEndpoints = BindEndpoints<typeof oktaEndpointsNested>;

export type OktaEndpoints = {
	[Id in keyof OktaEndpointOutputs]: CorsairEndpoint<
		OktaContext,
		OktaEndpointInputs[Id],
		OktaEndpointOutputs[Id]
	>;
};

export { oktaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const oktaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof oktaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOktaPlugin<T extends OktaPluginOptions> = CorsairPlugin<
	'okta',
	typeof OktaSchema,
	typeof oktaEndpointsNested,
	typeof oktaWebhooks,
	T,
	typeof defaultAuthType,
	typeof oktaAuthConfig
>;

export type InternalOktaPlugin = BaseOktaPlugin<OktaPluginOptions>;

export type ExternalOktaPlugin<T extends OktaPluginOptions> = BaseOktaPlugin<T>;

export function okta<const T extends OktaPluginOptions>(
	// Safe: every OktaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OktaPluginOptions & T = {} as OktaPluginOptions & T,
): ExternalOktaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createOktaTokenResolver();
	return {
		id: 'okta',
		schema: OktaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: oktaEndpointsNested,
		webhooks: oktaWebhooks,
		webhookSchemas: oktaWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: oktaAuthConfig,
		endpointMeta: oktaEndpointMeta,
		endpointSchemas: oktaEndpointSchemas,
		pluginWebhookMatcher: matchOktaWebhook,
		pluginTenantWebhookMatcher: matchOktaTenant,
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
		keyBuilder: async (ctx: OktaKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if ((ctx.tenantId ?? 'default') === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('okta', 'webhook_signature');
				}
				return secret;
			}
			return resolveToken(
				ctx.tenantId,
				options,
				ctx.keys,
				oktaOperationScopes[ctx.meteredOperationId ?? ''],
			);
		},
	} satisfies InternalOktaPlugin;
}

export {
	createOktaOperation,
	getOktaInputSchema,
	getOktaOutputSchema,
	OKTA_OPERATION_IDS,
} from './endpoints';
export type {
	OktaEndpointInputs,
	OktaEndpointOutputs,
	OktaJsonValue,
	OktaOperationId,
} from './endpoints/types';
export {
	OktaEndpointInputSchemas,
	OktaEndpointOutputSchemas,
} from './endpoints/types';
