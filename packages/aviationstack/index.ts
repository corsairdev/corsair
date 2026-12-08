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
	aviationstackEndpointSchemas,
	aviationstackEndpointsNested,
	aviationstackEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AviationstackEndpointInputs,
	AviationstackEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AviationstackSchema } from './schema';

export type AviationstackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the API access key from the Aviationstack dashboard. */
	key?: string;
	/**
	 * Override the Aviationstack API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalAviationstackPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aviationstackEndpointsNested>;
};

/** One API key per connected account, sent in the `access_key` query parameter. */
export const aviationstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AviationstackContext = CorsairPluginContext<
	typeof AviationstackSchema,
	AviationstackPluginOptions,
	undefined,
	typeof aviationstackAuthConfig
>;

export type AviationstackKeyBuilderContext = KeyBuilderContext<
	AviationstackPluginOptions,
	typeof aviationstackAuthConfig
>;

export type AviationstackBoundEndpoints = BindEndpoints<
	typeof aviationstackEndpointsNested
>;

export type AviationstackEndpoints = {
	[Id in keyof AviationstackEndpointOutputs]: CorsairEndpoint<
		AviationstackContext,
		AviationstackEndpointInputs[Id],
		AviationstackEndpointOutputs[Id]
	>;
};

export { aviationstackEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aviationstackEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aviationstackEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAviationstackPlugin<T extends AviationstackPluginOptions> =
	CorsairPlugin<
		'aviationstack',
		typeof AviationstackSchema,
		typeof aviationstackEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof aviationstackAuthConfig
	>;

export type InternalAviationstackPlugin =
	BaseAviationstackPlugin<AviationstackPluginOptions>;

export type ExternalAviationstackPlugin<T extends AviationstackPluginOptions> =
	BaseAviationstackPlugin<T>;

export function aviationstack<const T extends AviationstackPluginOptions>(
	// Safe: every AviationstackPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AviationstackPluginOptions &
		T = {} as AviationstackPluginOptions & T,
): ExternalAviationstackPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aviationstack',
		schema: AviationstackSchema,
		options: options,
		hooks: options.hooks,
		endpoints: aviationstackEndpointsNested,
		webhooks: {},
		authConfig: aviationstackAuthConfig,
		endpointMeta: aviationstackEndpointMeta,
		endpointSchemas: aviationstackEndpointSchemas,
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
		keyBuilder: async (ctx: AviationstackKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('aviationstack', 'api_key');
			return storedKey;
		},
	} satisfies InternalAviationstackPlugin;
}

export {
	AVIATIONSTACK_OPERATION_IDS,
	createAviationstackOperation,
	getAviationstackInputSchema,
	getAviationstackOutputSchema,
} from './endpoints';
export type {
	AviationstackEndpointInputs,
	AviationstackEndpointOutputs,
	AviationstackJsonValue,
	AviationstackOperationId,
} from './endpoints/types';
export {
	AviationstackEndpointInputSchemas,
	AviationstackEndpointOutputSchemas,
} from './endpoints/types';
