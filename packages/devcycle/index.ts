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
import { AuthMissingError } from 'corsair/core';
import type { DevCycleAuthOptions } from './auth';
import { devcycleAccountFields, devcycleCredentials } from './auth';
import { tryGetStoredKey } from './client';
import {
	devcycleEndpointSchemas,
	devcycleEndpointsNested,
	devcycleEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DevCycleEndpointInputs,
	DevCycleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DevCycleSchema } from './schema';

export type DevCyclePluginOptions = DevCycleAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** API client credentials as "client_id:client_secret" (Organization Settings > API Authentication). */
	key?: string;
	hooks?: InternalDevCyclePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof devcycleEndpointsNested>;
};

/**
 * One API key per connected account: the API client ID and secret joined
 * with a colon. auth.ts exchanges them for a 24-hour access token and caches
 * it per credential.
 */
export const devcycleAuthConfig = {
	api_key: {
		account: devcycleAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type DevCycleContext = CorsairPluginContext<
	typeof DevCycleSchema,
	DevCyclePluginOptions,
	undefined,
	typeof devcycleAuthConfig
>;

export type DevCycleKeyBuilderContext = KeyBuilderContext<
	DevCyclePluginOptions,
	typeof devcycleAuthConfig
>;

export type DevCycleBoundEndpoints = BindEndpoints<
	typeof devcycleEndpointsNested
>;

export type DevCycleEndpoints = {
	[Id in keyof DevCycleEndpointOutputs]: CorsairEndpoint<
		DevCycleContext,
		DevCycleEndpointInputs[Id],
		DevCycleEndpointOutputs[Id]
	>;
};

export { devcycleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const devcycleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof devcycleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDevCyclePlugin<T extends DevCyclePluginOptions> = CorsairPlugin<
	'devcycle',
	typeof DevCycleSchema,
	typeof devcycleEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof devcycleAuthConfig
>;

export type InternalDevCyclePlugin = BaseDevCyclePlugin<DevCyclePluginOptions>;

export type ExternalDevCyclePlugin<T extends DevCyclePluginOptions> =
	BaseDevCyclePlugin<T>;

export function devcycle<const T extends DevCyclePluginOptions>(
	// Safe: every DevCyclePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DevCyclePluginOptions & T = {} as DevCyclePluginOptions & T,
): ExternalDevCyclePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'devcycle',
		schema: DevCycleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: devcycleEndpointsNested,
		webhooks: {},
		authConfig: devcycleAuthConfig,
		endpointMeta: devcycleEndpointMeta,
		endpointSchemas: devcycleEndpointSchemas,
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
		keyBuilder: async (ctx: DevCycleKeyBuilderContext, source) => {
			const tenantOptions: DevCyclePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key is not "client_id:client_secret";
				// the token exchange runs on the first request (auth.ts).
				devcycleCredentials(tenantOptions.key);
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('devcycle', 'api_key');
			devcycleCredentials(storedKey);
			return storedKey;
		},
	} satisfies InternalDevCyclePlugin;
}

export { clearDevCycleTokens, devcycleAccessToken } from './auth';
export {
	createDevCycleOperation,
	DEVCYCLE_OPERATION_IDS,
	getDevCycleInputSchema,
	getDevCycleOutputSchema,
} from './endpoints';
export type {
	DevCycleEndpointInputs,
	DevCycleEndpointOutputs,
	DevCycleJsonValue,
	DevCycleOperationId,
} from './endpoints/types';
export {
	DevCycleEndpointInputSchemas,
	DevCycleEndpointOutputSchemas,
} from './endpoints/types';
