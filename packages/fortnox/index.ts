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
	fortnoxEndpointSchemas,
	fortnoxEndpointsNested,
	fortnoxEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FortnoxEndpointInputs,
	FortnoxEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FortnoxSchema } from './schema';

export type FortnoxPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** FORTNOX OAuth access token. */
	key?: string;

	hooks?: InternalFortnoxPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fortnoxEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const fortnoxAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type FortnoxContext = CorsairPluginContext<
	typeof FortnoxSchema,
	FortnoxPluginOptions,
	undefined,
	typeof fortnoxAuthConfig
>;

export type FortnoxKeyBuilderContext = KeyBuilderContext<
	FortnoxPluginOptions,
	typeof fortnoxAuthConfig
>;

export type FortnoxBoundEndpoints = BindEndpoints<
	typeof fortnoxEndpointsNested
>;

export type FortnoxEndpoints = {
	[Id in keyof FortnoxEndpointOutputs]: CorsairEndpoint<
		FortnoxContext,
		FortnoxEndpointInputs[Id],
		FortnoxEndpointOutputs[Id]
	>;
};

export { fortnoxEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const fortnoxEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof fortnoxEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseFortnoxPlugin<T extends FortnoxPluginOptions> = CorsairPlugin<
	'fortnox',
	typeof FortnoxSchema,
	typeof fortnoxEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof fortnoxAuthConfig
>;

export type InternalFortnoxPlugin = BaseFortnoxPlugin<FortnoxPluginOptions>;

export type ExternalFortnoxPlugin<T extends FortnoxPluginOptions> =
	BaseFortnoxPlugin<T>;

export function fortnox<const T extends FortnoxPluginOptions>(
	// Safe: every FortnoxPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FortnoxPluginOptions & T = {} as FortnoxPluginOptions & T,
): ExternalFortnoxPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'fortnox',
		schema: FortnoxSchema,
		options: options,
		hooks: options.hooks,
		endpoints: fortnoxEndpointsNested,
		webhooks: {},
		authConfig: fortnoxAuthConfig,
		oauthConfig: {
			providerName: 'FORTNOX',
			authUrl: 'https://apps.fortnox.se/oauth-v1/auth',
			tokenUrl: 'https://apps.fortnox.se/oauth-v1/token',
			tokenAuthMethod: 'basic',

			requiresRegisteredRedirect: true,
			scopes: [
				[
					'bookkeeping',
					'customer',
					'supplier',
					'article',
					'invoice',
					'supplierinvoice',
					'payment',
					'order',
					'offer',
					'companyinformation',
					'settings',
					'costcenter',
					'project',
					'currency',
				].join(' '),
			],
		},
		endpointMeta: fortnoxEndpointMeta,
		endpointSchemas: fortnoxEndpointSchemas,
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
		keyBuilder: async (ctx: FortnoxKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedToken = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token?.(),
			);
			const refreshToken = await tryGetStoredKey(() =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (!refreshToken) {
				if (storedToken) {
					const expiresAt = await tryGetStoredKey(() =>
						ctx.keys?.get_expires_at?.(),
					);
					if (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						return storedToken;
					throw new AuthMissingError('fortnox', 'oauth_2');
				}
				const key =
					storedToken ||
					((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
				if (key) return key;
				throw new AuthMissingError('fortnox', 'oauth_2');
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'fortnox',
				tokenUrl: 'https://apps.fortnox.se/oauth-v1/token',
				tokenAuthMethod: 'basic',
			});
		},
	} satisfies InternalFortnoxPlugin;
}

export {
	createFortnoxOperation,
	FORTNOX_OPERATION_IDS,
	getFortnoxInputSchema,
	getFortnoxOutputSchema,
} from './endpoints';
export type {
	FortnoxEndpointInputs,
	FortnoxEndpointOutputs,
	FortnoxJsonValue,
	FortnoxOperationId,
} from './endpoints/types';
export {
	FortnoxEndpointInputSchemas,
	FortnoxEndpointOutputSchemas,
} from './endpoints/types';
