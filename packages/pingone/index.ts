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
import type { PingOneAuthOptions } from './auth';
import { pingoneAccountFields, pingoneCredentials } from './auth';
import { tryGetStoredKey } from './client';
import {
	pingoneEndpointMeta as generatedEndpointMeta,
	pingoneEndpointSchemas,
	pingoneEndpointsNested,
} from './endpoints/catalog';
import type {
	PingOneEndpointInputs,
	PingOneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PingOneSchema } from './schema';

export type PingOnePluginOptions = PingOneAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Worker app credentials as "client_id:client_secret" (Applications > the worker app > Configuration). The worker app's roles decide what the plugin can reach. */
	key?: string;
	hooks?: InternalPingOnePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pingoneEndpointsNested>;
};

/**
 * One API key per connected account: the worker app's client ID and secret
 * joined with a colon. The account also stores the ID of the environment
 * that holds the worker app (environment_id) and its region (region: na,
 * ca, eu, au, sg or asia; na when unset). auth.ts exchanges the credentials
 * for a one-hour access token at that environment's token endpoint and
 * caches it per credential.
 */
export const pingoneAuthConfig = {
	api_key: {
		account: pingoneAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type PingOneContext = CorsairPluginContext<
	typeof PingOneSchema,
	PingOnePluginOptions,
	undefined,
	typeof pingoneAuthConfig
>;

export type PingOneKeyBuilderContext = KeyBuilderContext<
	PingOnePluginOptions,
	typeof pingoneAuthConfig
>;

export type PingOneBoundEndpoints = BindEndpoints<
	typeof pingoneEndpointsNested
>;

export type PingOneEndpoints = {
	[Id in keyof PingOneEndpointOutputs]: CorsairEndpoint<
		PingOneContext,
		PingOneEndpointInputs[Id],
		PingOneEndpointOutputs[Id]
	>;
};

export { pingoneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pingoneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pingoneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePingOnePlugin<T extends PingOnePluginOptions> = CorsairPlugin<
	'pingone',
	typeof PingOneSchema,
	typeof pingoneEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof pingoneAuthConfig
>;

export type InternalPingOnePlugin = BasePingOnePlugin<PingOnePluginOptions>;

export type ExternalPingOnePlugin<T extends PingOnePluginOptions> =
	BasePingOnePlugin<T>;

export function pingone<const T extends PingOnePluginOptions>(
	// Safe: every PingOnePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PingOnePluginOptions & T = {} as PingOnePluginOptions & T,
): ExternalPingOnePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pingone',
		schema: PingOneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pingoneEndpointsNested,
		webhooks: {},
		authConfig: pingoneAuthConfig,
		endpointMeta: pingoneEndpointMeta,
		endpointSchemas: pingoneEndpointSchemas,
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
		keyBuilder: async (ctx: PingOneKeyBuilderContext, source) => {
			const tenantOptions: PingOnePluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key is not "client_id:client_secret";
				// the token exchange runs on the first request (auth.ts).
				pingoneCredentials(tenantOptions.key);
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('pingone', 'api_key');
			pingoneCredentials(storedKey);
			return storedKey;
		},
	} satisfies InternalPingOnePlugin;
}

export {
	clearPingOneTokens,
	PINGONE_REGIONS,
	type PingOneRegion,
	pingoneAccessToken,
} from './auth';
export {
	createPingOneOperation,
	getPingOneInputSchema,
	getPingOneOutputSchema,
	PINGONE_OPERATION_IDS,
} from './endpoints';
export type {
	PingOneEndpointInputs,
	PingOneEndpointOutputs,
	PingOneJsonValue,
	PingOneOperationId,
} from './endpoints/types';
export {
	PingOneEndpointInputSchemas,
	PingOneEndpointOutputSchemas,
} from './endpoints/types';
