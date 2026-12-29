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
import { resolveManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	microsoftpurviewEndpointMeta as generatedEndpointMeta,
	microsoftpurviewEndpointSchemas,
	microsoftpurviewEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftPurviewEndpointInputs,
	MicrosoftPurviewEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftPurviewSchema } from './schema';

export type MicrosoftPurviewPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** An access token for Microsoft Graph. */
	key?: string;
	hooks?: InternalMicrosoftPurviewPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsoftpurviewEndpointsNested>;
};

/**
 * A Microsoft Graph token per connected account: pasted (`api_key`), or from a
 * sign-in through your own Entra app (`oauth_2`) or Corsair's (`managed`).
 */
export const microsoftpurviewAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftPurviewContext = CorsairPluginContext<
	typeof MicrosoftPurviewSchema,
	MicrosoftPurviewPluginOptions,
	undefined,
	typeof microsoftpurviewAuthConfig
>;

export type MicrosoftPurviewKeyBuilderContext = KeyBuilderContext<
	MicrosoftPurviewPluginOptions,
	typeof microsoftpurviewAuthConfig
>;

export type MicrosoftPurviewBoundEndpoints = BindEndpoints<
	typeof microsoftpurviewEndpointsNested
>;

export type MicrosoftPurviewEndpoints = {
	[Id in keyof MicrosoftPurviewEndpointOutputs]: CorsairEndpoint<
		MicrosoftPurviewContext,
		MicrosoftPurviewEndpointInputs[Id],
		MicrosoftPurviewEndpointOutputs[Id]
	>;
};

export { microsoftpurviewEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftpurviewEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftpurviewEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseMicrosoftPurviewPlugin<
	T extends MicrosoftPurviewPluginOptions,
> = CorsairPlugin<
	'microsoftpurview',
	typeof MicrosoftPurviewSchema,
	typeof microsoftpurviewEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftpurviewAuthConfig
>;

export type InternalMicrosoftPurviewPlugin =
	BaseMicrosoftPurviewPlugin<MicrosoftPurviewPluginOptions>;

export type ExternalMicrosoftPurviewPlugin<
	T extends MicrosoftPurviewPluginOptions,
> = BaseMicrosoftPurviewPlugin<T>;

export function microsoftpurview<const T extends MicrosoftPurviewPluginOptions>(
	// Safe: every MicrosoftPurviewPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftPurviewPluginOptions &
		T = {} as MicrosoftPurviewPluginOptions & T,
): ExternalMicrosoftPurviewPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftpurview',
		schema: MicrosoftPurviewSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftpurviewEndpointsNested,
		webhooks: {},
		authConfig: microsoftpurviewAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
			scopes: [
				'offline_access',
				'AuditLogsQuery.Read.All',
				'RecordsManagement.ReadWrite.All',
			],
			tokenAuthMethod: 'body',
		},
		endpointMeta: microsoftpurviewEndpointMeta,
		endpointSchemas: microsoftpurviewEndpointSchemas,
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
		keyBuilder: async (ctx: MicrosoftPurviewKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Core leaves ctx.authType out when it has no account storage.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys)
					throw new AuthMissingError('microsoftpurview', 'managed');
				return resolveManagedAccessToken(ctx, 'microsoftpurview');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(
					ctx as Parameters<typeof getOAuthAccessToken>[0],
					{
						plugin: 'microsoftpurview',
						tokenUrl:
							'https://login.microsoftonline.com/common/oauth2/v2.0/token',
						tokenAuthMethod: 'body',
					},
				);
			}
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('microsoftpurview', 'api_key');
			return storedKey;
		},
	} satisfies InternalMicrosoftPurviewPlugin;
}

export {
	createMicrosoftPurviewOperation,
	getMicrosoftPurviewInputSchema,
	getMicrosoftPurviewOutputSchema,
	MICROSOFTPURVIEW_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftPurviewEndpointInputs,
	MicrosoftPurviewEndpointOutputs,
	MicrosoftPurviewJsonValue,
	MicrosoftPurviewOperationId,
} from './endpoints/types';
export {
	MicrosoftPurviewEndpointInputSchemas,
	MicrosoftPurviewEndpointOutputSchemas,
} from './endpoints/types';
