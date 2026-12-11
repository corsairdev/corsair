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
	salesmsgEndpointMeta as generatedEndpointMeta,
	salesmsgEndpointSchemas,
	salesmsgEndpointsNested,
} from './endpoints/catalog';
import type {
	SalesmsgEndpointInputs,
	SalesmsgEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SalesmsgSchema } from './schema';

export type SalesmsgPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Create a scoped PAT from Salesmsg Settings, or connect an OAuth application. */
	key?: string;
	/** Salesmsg scopes to request for a newly authorized OAuth account. */
	oauthScopes?: readonly string[];
	/**
	 * Override the Salesmsg API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalSalesmsgPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof salesmsgEndpointsNested>;
};

/** PATs and OAuth access tokens are sent as bearer tokens. */
export const salesmsgAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type SalesmsgContext = CorsairPluginContext<
	typeof SalesmsgSchema,
	SalesmsgPluginOptions,
	undefined,
	typeof salesmsgAuthConfig
>;

export type SalesmsgKeyBuilderContext = KeyBuilderContext<
	SalesmsgPluginOptions,
	typeof salesmsgAuthConfig
>;

export type SalesmsgBoundEndpoints = BindEndpoints<
	typeof salesmsgEndpointsNested
>;

export type SalesmsgEndpoints = {
	[Id in keyof SalesmsgEndpointOutputs]: CorsairEndpoint<
		SalesmsgContext,
		SalesmsgEndpointInputs[Id],
		SalesmsgEndpointOutputs[Id]
	>;
};

export { salesmsgEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const salesmsgEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof salesmsgEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSalesmsgPlugin<T extends SalesmsgPluginOptions> = CorsairPlugin<
	'salesmsg',
	typeof SalesmsgSchema,
	typeof salesmsgEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof salesmsgAuthConfig
>;

export type InternalSalesmsgPlugin = BaseSalesmsgPlugin<SalesmsgPluginOptions>;

export type ExternalSalesmsgPlugin<T extends SalesmsgPluginOptions> =
	BaseSalesmsgPlugin<T>;

export function salesmsg<const T extends SalesmsgPluginOptions>(
	// Safe: every SalesmsgPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SalesmsgPluginOptions & T = {} as SalesmsgPluginOptions & T,
): ExternalSalesmsgPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'salesmsg',
		schema: SalesmsgSchema,
		options: options,
		hooks: options.hooks,
		endpoints: salesmsgEndpointsNested,
		webhooks: {},
		authConfig: salesmsgAuthConfig,
		oauthConfig: {
			providerName: 'Salesmsg',
			authUrl: 'https://app.salesmessage.com/auth/oauth',
			tokenUrl: 'https://api.salesmessage.com/pub/v2.3/oauth/token',
			requiresRegisteredRedirect: true,
			scopes: [...(options.oauthScopes ?? ['contacts:read'])],
		},
		endpointMeta: salesmsgEndpointMeta,
		endpointSchemas: salesmsgEndpointSchemas,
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
		keyBuilder: async (ctx: SalesmsgKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'salesmsg',
					tokenUrl: 'https://api.salesmessage.com/pub/v2.3/oauth/token/refresh',
					bodyFormat: 'json',
				});
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('salesmsg', 'api_key');
			return storedKey;
		},
	} satisfies InternalSalesmsgPlugin;
}

export {
	createSalesmsgOperation,
	getSalesmsgInputSchema,
	getSalesmsgOutputSchema,
	SALESMSG_OPERATION_IDS,
} from './endpoints';
export type {
	SalesmsgEndpointInputs,
	SalesmsgEndpointOutputs,
	SalesmsgJsonValue,
	SalesmsgOperationId,
} from './endpoints/types';
export {
	SalesmsgEndpointInputSchemas,
	SalesmsgEndpointOutputSchemas,
} from './endpoints/types';
