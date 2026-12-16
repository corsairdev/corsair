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
	opencageEndpointMeta as generatedEndpointMeta,
	opencageEndpointSchemas,
	opencageEndpointsNested,
} from './endpoints/catalog';
import type {
	OpenCageEndpointInputs,
	OpenCageEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OpenCageSchema } from './schema';

export type OpenCagePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Open the Geocoding API tab in the OpenCage dashboard to find your API key. */
	key?: string;
	/**
	 * Override the OpenCage API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalOpenCagePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof opencageEndpointsNested>;
};

/** One API key per connected account, sent in the `key` query parameter. */
export const opencageAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OpenCageContext = CorsairPluginContext<
	typeof OpenCageSchema,
	OpenCagePluginOptions,
	undefined,
	typeof opencageAuthConfig
>;

export type OpenCageKeyBuilderContext = KeyBuilderContext<
	OpenCagePluginOptions,
	typeof opencageAuthConfig
>;

export type OpenCageBoundEndpoints = BindEndpoints<
	typeof opencageEndpointsNested
>;

export type OpenCageEndpoints = {
	[Id in keyof OpenCageEndpointOutputs]: CorsairEndpoint<
		OpenCageContext,
		OpenCageEndpointInputs[Id],
		OpenCageEndpointOutputs[Id]
	>;
};

export { opencageEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const opencageEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof opencageEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOpenCagePlugin<T extends OpenCagePluginOptions> = CorsairPlugin<
	'opencage',
	typeof OpenCageSchema,
	typeof opencageEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof opencageAuthConfig
>;

export type InternalOpenCagePlugin = BaseOpenCagePlugin<OpenCagePluginOptions>;

export type ExternalOpenCagePlugin<T extends OpenCagePluginOptions> =
	BaseOpenCagePlugin<T>;

export function opencage<const T extends OpenCagePluginOptions>(
	// Safe: every OpenCagePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OpenCagePluginOptions & T = {} as OpenCagePluginOptions & T,
): ExternalOpenCagePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'opencage',
		schema: OpenCageSchema,
		options: options,
		hooks: options.hooks,
		endpoints: opencageEndpointsNested,
		webhooks: {},
		authConfig: opencageAuthConfig,
		endpointMeta: opencageEndpointMeta,
		endpointSchemas: opencageEndpointSchemas,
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
		keyBuilder: async (ctx: OpenCageKeyBuilderContext, source) => {
			if (source !== 'endpoint' || ctx.meteredOperationId === 'health.ping')
				return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('opencage', 'api_key');
			return storedKey;
		},
	} satisfies InternalOpenCagePlugin;
}

export {
	createOpenCageOperation,
	getOpenCageInputSchema,
	getOpenCageOutputSchema,
	OPENCAGE_OPERATION_IDS,
} from './endpoints';
export type {
	OpenCageEndpointInputs,
	OpenCageEndpointOutputs,
	OpenCageJsonValue,
	OpenCageOperationId,
} from './endpoints/types';
export {
	OpenCageEndpointInputSchemas,
	OpenCageEndpointOutputSchemas,
} from './endpoints/types';
