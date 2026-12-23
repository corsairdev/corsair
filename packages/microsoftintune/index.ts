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
	microsoftintuneEndpointMeta as generatedEndpointMeta,
	microsoftintuneEndpointSchemas,
	microsoftintuneEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftIntuneEndpointInputs,
	MicrosoftIntuneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftIntuneSchema } from './schema';

export type MicrosoftIntunePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for short-lived runs by the default tenant. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftIntunePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsoftintuneEndpointsNested>;
};

export const microsoftintuneAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftIntuneContext = CorsairPluginContext<
	typeof MicrosoftIntuneSchema,
	MicrosoftIntunePluginOptions,
	undefined,
	typeof microsoftintuneAuthConfig
>;

export type MicrosoftIntuneKeyBuilderContext = KeyBuilderContext<
	MicrosoftIntunePluginOptions,
	typeof microsoftintuneAuthConfig
>;

export type MicrosoftIntuneBoundEndpoints = BindEndpoints<
	typeof microsoftintuneEndpointsNested
>;

export type MicrosoftIntuneEndpoints = {
	[Id in keyof MicrosoftIntuneEndpointOutputs]: CorsairEndpoint<
		MicrosoftIntuneContext,
		MicrosoftIntuneEndpointInputs[Id],
		MicrosoftIntuneEndpointOutputs[Id]
	>;
};

export { microsoftintuneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftintuneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftintuneEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftIntunePlugin<T extends MicrosoftIntunePluginOptions> =
	CorsairPlugin<
		'microsoftintune',
		typeof MicrosoftIntuneSchema,
		typeof microsoftintuneEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof microsoftintuneAuthConfig
	>;

export type InternalMicrosoftIntunePlugin =
	BaseMicrosoftIntunePlugin<MicrosoftIntunePluginOptions>;

export type ExternalMicrosoftIntunePlugin<
	T extends MicrosoftIntunePluginOptions,
> = BaseMicrosoftIntunePlugin<T>;

export function microsoftintune<const T extends MicrosoftIntunePluginOptions>(
	// Safe: every MicrosoftIntunePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftIntunePluginOptions &
		T = {} as MicrosoftIntunePluginOptions & T,
): ExternalMicrosoftIntunePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftintune',
		schema: MicrosoftIntuneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftintuneEndpointsNested,
		webhooks: {},
		authConfig: microsoftintuneAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: [
				'offline_access',
				'DeviceManagementManagedDevices.ReadWrite.All',
				'DeviceManagementConfiguration.ReadWrite.All',
				'DeviceManagementApps.ReadWrite.All',
				'DeviceManagementServiceConfig.ReadWrite.All',
				'DeviceManagementManagedDevices.PrivilegedOperations.All',
			],
		},
		endpointMeta: microsoftintuneEndpointMeta,
		endpointSchemas: microsoftintuneEndpointSchemas,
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
		keyBuilder: async (ctx: MicrosoftIntuneKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftintune',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsoftintune',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError(
				'microsoftintune',
				ctx.authType ?? 'oauth_2',
				ctx.authType ? undefined : 'Connect an OAuth account for this tenant.',
			);
		},
	} satisfies InternalMicrosoftIntunePlugin;
}

export {
	createMicrosoftIntuneOperation,
	getMicrosoftIntuneInputSchema,
	getMicrosoftIntuneOutputSchema,
	MICROSOFTINTUNE_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftIntuneEndpointInputs,
	MicrosoftIntuneEndpointOutputs,
	MicrosoftIntuneJsonValue,
	MicrosoftIntuneOperationId,
} from './endpoints/types';
export {
	MicrosoftIntuneEndpointInputSchemas,
	MicrosoftIntuneEndpointOutputSchemas,
} from './endpoints/types';
