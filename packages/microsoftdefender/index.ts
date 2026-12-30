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
	microsoftdefenderEndpointMeta as generatedEndpointMeta,
	microsoftdefenderEndpointSchemas,
	microsoftdefenderEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftDefenderEndpointInputs,
	MicrosoftDefenderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftDefenderSchema } from './schema';

export type MicrosoftDefenderPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftDefenderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof microsoftdefenderEndpointsNested
	>;
};

export const microsoftdefenderAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftDefenderContext = CorsairPluginContext<
	typeof MicrosoftDefenderSchema,
	MicrosoftDefenderPluginOptions,
	undefined,
	typeof microsoftdefenderAuthConfig
>;

export type MicrosoftDefenderKeyBuilderContext = KeyBuilderContext<
	MicrosoftDefenderPluginOptions,
	typeof microsoftdefenderAuthConfig
>;

export type MicrosoftDefenderBoundEndpoints = BindEndpoints<
	typeof microsoftdefenderEndpointsNested
>;

export type MicrosoftDefenderEndpoints = {
	[Id in keyof MicrosoftDefenderEndpointOutputs]: CorsairEndpoint<
		MicrosoftDefenderContext,
		MicrosoftDefenderEndpointInputs[Id],
		MicrosoftDefenderEndpointOutputs[Id]
	>;
};

export { microsoftdefenderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftdefenderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftdefenderEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftDefenderPlugin<
	T extends MicrosoftDefenderPluginOptions,
> = CorsairPlugin<
	'microsoftdefender',
	typeof MicrosoftDefenderSchema,
	typeof microsoftdefenderEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftdefenderAuthConfig
>;

export type InternalMicrosoftDefenderPlugin =
	BaseMicrosoftDefenderPlugin<MicrosoftDefenderPluginOptions>;

export type ExternalMicrosoftDefenderPlugin<
	T extends MicrosoftDefenderPluginOptions,
> = BaseMicrosoftDefenderPlugin<T>;

export function microsoftdefender<
	const T extends MicrosoftDefenderPluginOptions,
>(
	// Safe: every MicrosoftDefenderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftDefenderPluginOptions &
		T = {} as MicrosoftDefenderPluginOptions & T,
): ExternalMicrosoftDefenderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftdefender',
		schema: MicrosoftDefenderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftdefenderEndpointsNested,
		webhooks: {},
		authConfig: microsoftdefenderAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: [
				'offline_access',
				'SecurityAlert.ReadWrite.All',
				'SecurityIncident.ReadWrite.All',
				'SecurityEvents.ReadWrite.All',
				'ThreatHunting.Read.All',
				'ThreatIntelligence.Read.All',
				'SecurityIdentitiesHealth.ReadWrite.All',
				'SecurityIdentitiesSensors.ReadWrite.All',
			],
		},
		endpointMeta: microsoftdefenderEndpointMeta,
		endpointSchemas: microsoftdefenderEndpointSchemas,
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
		keyBuilder: async (ctx: MicrosoftDefenderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftdefender',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsoftdefender',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('microsoftdefender', ctx.authType);
		},
	} satisfies InternalMicrosoftDefenderPlugin;
}

export {
	createMicrosoftDefenderOperation,
	getMicrosoftDefenderInputSchema,
	getMicrosoftDefenderOutputSchema,
	MICROSOFTDEFENDER_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftDefenderEndpointInputs,
	MicrosoftDefenderEndpointOutputs,
	MicrosoftDefenderJsonValue,
	MicrosoftDefenderOperationId,
} from './endpoints/types';
export {
	MicrosoftDefenderEndpointInputSchemas,
	MicrosoftDefenderEndpointOutputSchemas,
} from './endpoints/types';
