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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	zendesksellEndpointMeta as generatedEndpointMeta,
	zendesksellEndpointSchemas,
	zendesksellEndpointsNested,
} from './endpoints/catalog';
import type {
	ZendeskSellEndpointInputs,
	ZendeskSellEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZendeskSellSchema } from './schema';

export type ZendeskSellPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Use a Zendesk Sell single-user access token. The API sends it as a Bearer token. */
	key?: string;
	/**
	 * Override the Zendesk Sell API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalZendeskSellPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zendesksellEndpointsNested>;
};

/** A single-user access token or OAuth access token, sent in the `Authorization` header. */
export const zendesksellAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type ZendeskSellContext = CorsairPluginContext<
	typeof ZendeskSellSchema,
	ZendeskSellPluginOptions,
	undefined,
	typeof zendesksellAuthConfig
>;

export type ZendeskSellKeyBuilderContext = KeyBuilderContext<
	ZendeskSellPluginOptions,
	typeof zendesksellAuthConfig
>;

export type ZendeskSellBoundEndpoints = BindEndpoints<
	typeof zendesksellEndpointsNested
>;

export type ZendeskSellEndpoints = {
	[Id in keyof ZendeskSellEndpointOutputs]: CorsairEndpoint<
		ZendeskSellContext,
		ZendeskSellEndpointInputs[Id],
		ZendeskSellEndpointOutputs[Id]
	>;
};

export { zendesksellEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zendesksellEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zendesksellEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZendeskSellPlugin<T extends ZendeskSellPluginOptions> =
	CorsairPlugin<
		'zendesksell',
		typeof ZendeskSellSchema,
		typeof zendesksellEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof zendesksellAuthConfig
	>;

export type InternalZendeskSellPlugin =
	BaseZendeskSellPlugin<ZendeskSellPluginOptions>;

export type ExternalZendeskSellPlugin<T extends ZendeskSellPluginOptions> =
	BaseZendeskSellPlugin<T>;

export function zendesksell<const T extends ZendeskSellPluginOptions>(
	// Safe: every ZendeskSellPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZendeskSellPluginOptions &
		T = {} as ZendeskSellPluginOptions & T,
): ExternalZendeskSellPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zendesksell',
		schema: ZendeskSellSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zendesksellEndpointsNested,
		webhooks: {},
		authConfig: zendesksellAuthConfig,
		oauthConfig: {
			providerName: 'Zendesk Sell',
			authUrl: 'https://api.getbase.com/oauth2/authorize',
			tokenUrl: 'https://api.getbase.com/oauth2/token',
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			scopes: ['read', 'write', 'profile'],
		},
		endpointMeta: zendesksellEndpointMeta,
		endpointSchemas: zendesksellEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: ZendeskSellKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'zendesksell',
					tokenUrl: 'https://api.getbase.com/oauth2/token',
					tokenAuthMethod: 'basic',
				});
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('zendesksell', 'api_key');
			return storedKey;
		},
	} satisfies InternalZendeskSellPlugin;
}

export {
	createZendeskSellOperation,
	getZendeskSellInputSchema,
	getZendeskSellOutputSchema,
	ZENDESKSELL_OPERATION_IDS,
} from './endpoints';
export type {
	ZendeskSellEndpointInputs,
	ZendeskSellEndpointOutputs,
	ZendeskSellJsonValue,
	ZendeskSellOperationId,
} from './endpoints/types';
export {
	ZendeskSellEndpointInputSchemas,
	ZendeskSellEndpointOutputSchemas,
} from './endpoints/types';
