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
	checkvistEndpointSchemas,
	checkvistEndpointsNested,
	checkvistEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CheckvistEndpointInputs,
	CheckvistEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CheckvistSchema } from './schema';

export type CheckvistPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A Checkvist Remote API key. */
	key?: string;
	/** Username for the default HTTP Basic connection. */
	username?: string;
	hooks?: InternalCheckvistPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof checkvistEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const checkvistAuthConfig = {
	api_key: { account: ['username'] as const },
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type CheckvistContext = CorsairPluginContext<
	typeof CheckvistSchema,
	CheckvistPluginOptions,
	undefined,
	typeof checkvistAuthConfig
>;

export type CheckvistKeyBuilderContext = KeyBuilderContext<
	CheckvistPluginOptions,
	typeof checkvistAuthConfig
>;

export type CheckvistBoundEndpoints = BindEndpoints<
	typeof checkvistEndpointsNested
>;

export type CheckvistEndpoints = {
	[Id in keyof CheckvistEndpointOutputs]: CorsairEndpoint<
		CheckvistContext,
		CheckvistEndpointInputs[Id],
		CheckvistEndpointOutputs[Id]
	>;
};

export { checkvistEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const checkvistEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof checkvistEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCheckvistPlugin<T extends CheckvistPluginOptions> =
	CorsairPlugin<
		'checkvist',
		typeof CheckvistSchema,
		typeof checkvistEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof checkvistAuthConfig
	>;

export type InternalCheckvistPlugin =
	BaseCheckvistPlugin<CheckvistPluginOptions>;

export type ExternalCheckvistPlugin<T extends CheckvistPluginOptions> =
	BaseCheckvistPlugin<T>;

export function checkvist<const T extends CheckvistPluginOptions>(
	// Safe: every CheckvistPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CheckvistPluginOptions & T = {} as CheckvistPluginOptions &
		T,
): ExternalCheckvistPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'checkvist',
		schema: CheckvistSchema,
		options: options,
		hooks: options.hooks,
		endpoints: checkvistEndpointsNested,
		webhooks: {},
		oauthConfig: {
			providerName: 'Checkvist',
			authUrl: 'https://checkvist.com/oauth/authorize',
			tokenUrl: 'https://checkvist.com/oauth/token',
			scopes: ['read_write'],
			pkce: true,
			requiresRegisteredRedirect: true,
		},
		refreshOnUnauthorized: true,
		authConfig: checkvistAuthConfig,
		endpointMeta: checkvistEndpointMeta,
		endpointSchemas: checkvistEndpointSchemas,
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
		keyBuilder: async (ctx: CheckvistKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('checkvist', 'oauth_2');
				const raw = await getOAuthAccessToken(ctx, {
					plugin: 'checkvist',
					tokenUrl: 'https://checkvist.com/oauth/token',
				});
				const retryContext = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = retryContext._refreshAuth;
				if (refresh)
					retryContext._refreshAuth = async () => `Bearer ${await refresh()}`;
				return `Bearer ${raw}`;
			}
			const [storedKey, storedUsername] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_username()),
			]);
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			const key = storedKey || (isDefault ? options.key : undefined);
			const username =
				storedUsername || (isDefault ? options.username : undefined);
			if (!key || !username) throw new AuthMissingError('checkvist', 'api_key');
			if (username.includes(':'))
				throw new Error('A Checkvist Basic username cannot include a colon');
			return `Basic ${Buffer.from(`${username}:${key}`).toString('base64')}`;
		},
	} satisfies InternalCheckvistPlugin;
}

export {
	CHECKVIST_OPERATION_IDS,
	createCheckvistOperation,
	getCheckvistInputSchema,
	getCheckvistOutputSchema,
} from './endpoints';
export type {
	CheckvistEndpointInputs,
	CheckvistEndpointOutputs,
	CheckvistJsonValue,
	CheckvistOperationId,
} from './endpoints/types';
export {
	CheckvistEndpointInputSchemas,
	CheckvistEndpointOutputSchemas,
} from './endpoints/types';
