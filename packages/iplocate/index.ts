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
import { tryGetStoredKey } from './client';
import {
	iplocateEndpointMeta as generatedEndpointMeta,
	iplocateEndpointSchemas,
	iplocateEndpointsNested,
} from './endpoints/catalog';
import type {
	IPLocateEndpointInputs,
	IPLocateEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IPLocateSchema } from './schema';

export type IPLocatePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key for a standalone default tenant. Database-backed accounts use their stored key. */
	key?: string;
	/**
	 * Override the IPLocate API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalIPLocatePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof iplocateEndpointsNested>;
};

/** One API key per connected account, sent in the `apikey` query parameter. */
export const iplocateAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IPLocateContext = CorsairPluginContext<
	typeof IPLocateSchema,
	IPLocatePluginOptions,
	undefined,
	typeof iplocateAuthConfig
>;

export type IPLocateKeyBuilderContext = KeyBuilderContext<
	IPLocatePluginOptions,
	typeof iplocateAuthConfig
>;

export type IPLocateBoundEndpoints = BindEndpoints<
	typeof iplocateEndpointsNested
>;

export type IPLocateEndpoints = {
	[Id in keyof IPLocateEndpointOutputs]: CorsairEndpoint<
		IPLocateContext,
		IPLocateEndpointInputs[Id],
		IPLocateEndpointOutputs[Id]
	>;
};

export { iplocateEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const iplocateEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof iplocateEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIPLocatePlugin<T extends IPLocatePluginOptions> = CorsairPlugin<
	'iplocate',
	typeof IPLocateSchema,
	typeof iplocateEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof iplocateAuthConfig
>;

export type InternalIPLocatePlugin = BaseIPLocatePlugin<IPLocatePluginOptions>;

export type ExternalIPLocatePlugin<T extends IPLocatePluginOptions> =
	BaseIPLocatePlugin<T>;

export function iplocate<const T extends IPLocatePluginOptions>(
	// Safe: every IPLocatePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IPLocatePluginOptions & T = {} as IPLocatePluginOptions & T,
): ExternalIPLocatePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'iplocate',
		schema: IPLocateSchema,
		options: options,
		hooks: options.hooks,
		endpoints: iplocateEndpointsNested,
		webhooks: {},
		authConfig: iplocateAuthConfig,
		endpointMeta: iplocateEndpointMeta,
		endpointSchemas: iplocateEndpointSchemas,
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
		keyBuilder: async (ctx: IPLocateKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (!ctx.keys && ctx.tenantId === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('iplocate', 'api_key');
			return storedKey;
		},
	} satisfies InternalIPLocatePlugin;
}

export {
	createIPLocateOperation,
	getIPLocateInputSchema,
	getIPLocateOutputSchema,
	IPLOCATE_OPERATION_IDS,
} from './endpoints';
export type {
	IPLocateEndpointInputs,
	IPLocateEndpointOutputs,
	IPLocateJsonValue,
	IPLocateOperationId,
} from './endpoints/types';
export {
	IPLocateEndpointInputSchemas,
	IPLocateEndpointOutputSchemas,
} from './endpoints/types';
