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
	wealthboxEndpointMeta as generatedEndpointMeta,
	wealthboxEndpointSchemas,
	wealthboxEndpointsNested,
} from './endpoints/catalog';
import type {
	WealthboxEndpointInputs,
	WealthboxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WealthboxSchema } from './schema';

export type WealthboxPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Create an access token under Wealthbox Settings → Access Tokens. */
	key?: string;
	/**
	 * Override the Wealthbox API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalWealthboxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof wealthboxEndpointsNested>;
};

/** One API key per connected account, sent in the `ACCESS_TOKEN` header. */
export const wealthboxAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type WealthboxContext = CorsairPluginContext<
	typeof WealthboxSchema,
	WealthboxPluginOptions,
	undefined,
	typeof wealthboxAuthConfig
>;

export type WealthboxKeyBuilderContext = KeyBuilderContext<
	WealthboxPluginOptions,
	typeof wealthboxAuthConfig
>;

export type WealthboxBoundEndpoints = BindEndpoints<
	typeof wealthboxEndpointsNested
>;

export type WealthboxEndpoints = {
	[Id in keyof WealthboxEndpointOutputs]: CorsairEndpoint<
		WealthboxContext,
		WealthboxEndpointInputs[Id],
		WealthboxEndpointOutputs[Id]
	>;
};

export { wealthboxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const wealthboxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof wealthboxEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWealthboxPlugin<T extends WealthboxPluginOptions> =
	CorsairPlugin<
		'wealthbox',
		typeof WealthboxSchema,
		typeof wealthboxEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof wealthboxAuthConfig
	>;

export type InternalWealthboxPlugin =
	BaseWealthboxPlugin<WealthboxPluginOptions>;

export type ExternalWealthboxPlugin<T extends WealthboxPluginOptions> =
	BaseWealthboxPlugin<T>;

export function wealthbox<const T extends WealthboxPluginOptions>(
	// Safe: every WealthboxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WealthboxPluginOptions & T = {} as WealthboxPluginOptions &
		T,
): ExternalWealthboxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'wealthbox',
		schema: WealthboxSchema,
		options: options,
		hooks: options.hooks,
		endpoints: wealthboxEndpointsNested,
		webhooks: {},
		authConfig: wealthboxAuthConfig,
		oauthConfig: {
			providerName: 'Wealthbox',
			authUrl: 'https://app.crmworkspace.com/oauth/authorize',
			tokenUrl: 'https://app.crmworkspace.com/oauth/token',
			scopes: ['login', 'data'],
			requiresRegisteredRedirect: true,
		},
		endpointMeta: wealthboxEndpointMeta,
		endpointSchemas: wealthboxEndpointSchemas,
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
		keyBuilder: async (ctx: WealthboxKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'wealthbox',
					tokenUrl: 'https://app.crmworkspace.com/oauth/token',
				});
				const refreshable = ctx as WealthboxKeyBuilderContext & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = refreshable._refreshAuth;
				if (refresh) {
					refreshable._refreshAuth = async () =>
						JSON.stringify({ token: await refresh(), oauth: true });
				}
				return JSON.stringify({ token, oauth: true });
			}
			if ((ctx.tenantId ?? 'default') === 'default' && !ctx.keys && options.key)
				return JSON.stringify({ token: options.key, oauth: false });

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('wealthbox', 'api_key');
			return JSON.stringify({ token: storedKey, oauth: false });
		},
	} satisfies InternalWealthboxPlugin;
}

export {
	createWealthboxOperation,
	getWealthboxInputSchema,
	getWealthboxOutputSchema,
	WEALTHBOX_OPERATION_IDS,
} from './endpoints';
export type {
	WealthboxEndpointInputs,
	WealthboxEndpointOutputs,
	WealthboxJsonValue,
	WealthboxOperationId,
} from './endpoints/types';
export {
	WealthboxEndpointInputSchemas,
	WealthboxEndpointOutputSchemas,
} from './endpoints/types';
