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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import {
	microsoftplannerEndpointMeta as generatedEndpointMeta,
	microsoftplannerEndpointSchemas,
	microsoftplannerEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftPlannerEndpointInputs,
	MicrosoftPlannerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftPlannerSchema } from './schema';

export type MicrosoftPlannerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftPlannerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsoftplannerEndpointsNested>;
};

export const microsoftplannerAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftPlannerContext = CorsairPluginContext<
	typeof MicrosoftPlannerSchema,
	MicrosoftPlannerPluginOptions,
	undefined,
	typeof microsoftplannerAuthConfig
>;

export type MicrosoftPlannerKeyBuilderContext = KeyBuilderContext<
	MicrosoftPlannerPluginOptions,
	typeof microsoftplannerAuthConfig
>;

export type MicrosoftPlannerBoundEndpoints = BindEndpoints<
	typeof microsoftplannerEndpointsNested
>;

export type MicrosoftPlannerEndpoints = {
	[Id in keyof MicrosoftPlannerEndpointOutputs]: CorsairEndpoint<
		MicrosoftPlannerContext,
		MicrosoftPlannerEndpointInputs[Id],
		MicrosoftPlannerEndpointOutputs[Id]
	>;
};

export { microsoftplannerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftplannerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftplannerEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftPlannerPlugin<
	T extends MicrosoftPlannerPluginOptions,
> = CorsairPlugin<
	'microsoftplanner',
	typeof MicrosoftPlannerSchema,
	typeof microsoftplannerEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftplannerAuthConfig
>;

export type InternalMicrosoftPlannerPlugin =
	BaseMicrosoftPlannerPlugin<MicrosoftPlannerPluginOptions>;

export type ExternalMicrosoftPlannerPlugin<
	T extends MicrosoftPlannerPluginOptions,
> = BaseMicrosoftPlannerPlugin<T>;

export function microsoftplanner<const T extends MicrosoftPlannerPluginOptions>(
	// Safe: every MicrosoftPlannerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftPlannerPluginOptions &
		T = {} as MicrosoftPlannerPluginOptions & T,
): ExternalMicrosoftPlannerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftplanner',
		schema: MicrosoftPlannerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftplannerEndpointsNested,
		webhooks: {},
		authConfig: microsoftplannerAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: ['offline_access', 'Tasks.ReadWrite'],
		},
		endpointMeta: microsoftplannerEndpointMeta,
		endpointSchemas: microsoftplannerEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: MicrosoftPlannerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftplanner',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsoftplanner',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('microsoftplanner', ctx.authType);
		},
	} satisfies InternalMicrosoftPlannerPlugin;
}

export {
	createMicrosoftPlannerOperation,
	getMicrosoftPlannerInputSchema,
	getMicrosoftPlannerOutputSchema,
	MICROSOFTPLANNER_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftPlannerEndpointInputs,
	MicrosoftPlannerEndpointOutputs,
	MicrosoftPlannerJsonValue,
	MicrosoftPlannerOperationId,
} from './endpoints/types';
export {
	MicrosoftPlannerEndpointInputSchemas,
	MicrosoftPlannerEndpointOutputSchemas,
} from './endpoints/types';
