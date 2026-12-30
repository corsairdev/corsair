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
	powerbiEndpointMeta as generatedEndpointMeta,
	powerbiEndpointSchemas,
	powerbiEndpointsNested,
} from './endpoints/catalog';
import type {
	PowerBiEndpointInputs,
	PowerBiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PowerBiSchema } from './schema';

export type PowerBiPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalPowerBiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof powerbiEndpointsNested>;
};

export const powerbiAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type PowerBiContext = CorsairPluginContext<
	typeof PowerBiSchema,
	PowerBiPluginOptions,
	undefined,
	typeof powerbiAuthConfig
>;

export type PowerBiKeyBuilderContext = KeyBuilderContext<
	PowerBiPluginOptions,
	typeof powerbiAuthConfig
>;

export type PowerBiBoundEndpoints = BindEndpoints<
	typeof powerbiEndpointsNested
>;

export type PowerBiEndpoints = {
	[Id in keyof PowerBiEndpointOutputs]: CorsairEndpoint<
		PowerBiContext,
		PowerBiEndpointInputs[Id],
		PowerBiEndpointOutputs[Id]
	>;
};

export { powerbiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const powerbiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof powerbiEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BasePowerBiPlugin<T extends PowerBiPluginOptions> = CorsairPlugin<
	'powerbi',
	typeof PowerBiSchema,
	typeof powerbiEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof powerbiAuthConfig
>;

export type InternalPowerBiPlugin = BasePowerBiPlugin<PowerBiPluginOptions>;

export type ExternalPowerBiPlugin<T extends PowerBiPluginOptions> =
	BasePowerBiPlugin<T>;

export function powerbi<const T extends PowerBiPluginOptions>(
	// Safe: every PowerBiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PowerBiPluginOptions & T = {} as PowerBiPluginOptions & T,
): ExternalPowerBiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'powerbi',
		schema: PowerBiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: powerbiEndpointsNested,
		webhooks: {},
		authConfig: powerbiAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: [
				'offline_access',
				'https://analysis.windows.net/powerbi/api/Workspace.ReadWrite.All',
				'https://analysis.windows.net/powerbi/api/Dataset.ReadWrite.All',
				'https://analysis.windows.net/powerbi/api/Report.ReadWrite.All',
				'https://analysis.windows.net/powerbi/api/Dashboard.ReadWrite.All',
				'https://analysis.windows.net/powerbi/api/Dataflow.ReadWrite.All',
				'https://analysis.windows.net/powerbi/api/Content.Create',
			],
		},
		endpointMeta: powerbiEndpointMeta,
		endpointSchemas: powerbiEndpointSchemas,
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
		keyBuilder: async (ctx: PowerBiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, { plugin: 'powerbi', tokenUrl });
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'powerbi',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('powerbi', ctx.authType);
		},
	} satisfies InternalPowerBiPlugin;
}

export {
	createPowerBiOperation,
	getPowerBiInputSchema,
	getPowerBiOutputSchema,
	POWERBI_OPERATION_IDS,
} from './endpoints';
export type {
	PowerBiEndpointInputs,
	PowerBiEndpointOutputs,
	PowerBiJsonValue,
	PowerBiOperationId,
} from './endpoints/types';
export {
	PowerBiEndpointInputSchemas,
	PowerBiEndpointOutputSchemas,
} from './endpoints/types';
