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
import {
	TEAMLEADER_OAUTH_AUTH_URL,
	TEAMLEADER_OAUTH_TOKEN_URL,
} from './client';
import {
	teamleaderEndpointMeta as generatedEndpointMeta,
	teamleaderEndpointSchemas,
	teamleaderEndpointsNested,
} from './endpoints/catalog';
import type {
	TeamleaderEndpointInputs,
	TeamleaderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TeamleaderSchema } from './schema';

export type TeamleaderPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/**
	 * A Teamleader Focus OAuth access token, used as is for the default tenant
	 * (it lasts about an hour). Leave it out to use the connected account's
	 * token, which the plugin refreshes.
	 */
	key?: string;
	hooks?: InternalTeamleaderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof teamleaderEndpointsNested>;
};

/**
 * One OAuth connection per account, through an integration registered on the
 * Teamleader Marketplace; calls send `Authorization: Bearer <access token>`.
 */
export const teamleaderAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type TeamleaderContext = CorsairPluginContext<
	typeof TeamleaderSchema,
	TeamleaderPluginOptions,
	undefined,
	typeof teamleaderAuthConfig
>;

export type TeamleaderKeyBuilderContext = KeyBuilderContext<
	TeamleaderPluginOptions,
	typeof teamleaderAuthConfig
>;

export type TeamleaderBoundEndpoints = BindEndpoints<
	typeof teamleaderEndpointsNested
>;

export type TeamleaderEndpoints = {
	[Id in keyof TeamleaderEndpointOutputs]: CorsairEndpoint<
		TeamleaderContext,
		TeamleaderEndpointInputs[Id],
		TeamleaderEndpointOutputs[Id]
	>;
};

export { teamleaderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const teamleaderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof teamleaderEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseTeamleaderPlugin<T extends TeamleaderPluginOptions> =
	CorsairPlugin<
		'teamleader',
		typeof TeamleaderSchema,
		typeof teamleaderEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof teamleaderAuthConfig
	>;

export type InternalTeamleaderPlugin =
	BaseTeamleaderPlugin<TeamleaderPluginOptions>;

export type ExternalTeamleaderPlugin<T extends TeamleaderPluginOptions> =
	BaseTeamleaderPlugin<T>;

export function teamleader<const T extends TeamleaderPluginOptions>(
	// Safe: every TeamleaderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TeamleaderPluginOptions & T = {} as TeamleaderPluginOptions &
		T,
): ExternalTeamleaderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'teamleader',
		schema: TeamleaderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: teamleaderEndpointsNested,
		webhooks: {},
		authConfig: teamleaderAuthConfig,
		oauthConfig: {
			providerName: 'Teamleader Focus',
			authUrl: TEAMLEADER_OAUTH_AUTH_URL,
			tokenUrl: TEAMLEADER_OAUTH_TOKEN_URL,
			// Teamleader takes no scope parameter: the integration's scopes are
			// picked on its Marketplace settings page.
			scopes: [],
			tokenAuthMethod: 'body',
			// Only redirect URIs listed on the integration are accepted.
			requiresRegisteredRedirect: true,
		},
		endpointMeta: teamleaderEndpointMeta,
		endpointSchemas: teamleaderEndpointSchemas,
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
		keyBuilder: async (ctx: TeamleaderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The token option is the default tenant's; another tenant uses its own connection.
			if (options.key && ctx.tenantId === 'default') return options.key;
			if (!ctx.keys || ctx.authType !== 'oauth_2') {
				throw new AuthMissingError('teamleader', 'oauth_2');
			}
			// Refresh tokens work once: core stores the new pair after each refresh
			// and shares one refresh between concurrent calls.
			return getOAuthAccessToken(ctx, {
				plugin: 'teamleader',
				tokenUrl: TEAMLEADER_OAUTH_TOKEN_URL,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalTeamleaderPlugin;
}

export {
	TEAMLEADER_API_BASE,
	TEAMLEADER_OAUTH_AUTH_URL,
	TEAMLEADER_OAUTH_TOKEN_URL,
} from './client';
export {
	createTeamleaderOperation,
	getTeamleaderInputSchema,
	getTeamleaderOutputSchema,
	TEAMLEADER_OPERATION_IDS,
} from './endpoints';
export type {
	TeamleaderEndpointInputs,
	TeamleaderEndpointOutputs,
	TeamleaderJsonValue,
	TeamleaderOperationId,
} from './endpoints/types';
export {
	TeamleaderEndpointInputSchemas,
	TeamleaderEndpointOutputSchemas,
} from './endpoints/types';
