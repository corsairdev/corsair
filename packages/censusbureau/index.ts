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
	censusbureauEndpointSchemas,
	censusbureauEndpointsNested,
	censusbureauEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CensusbureauEndpointInputs,
	CensusbureauEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CensusbureauSchema } from './schema';

export type CensusbureauPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Request a Census Data API key at https://api.census.gov/data/key_signup.html. */
	key?: string;
	hooks?: InternalCensusbureauPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof censusbureauEndpointsNested>;
};

/** One API key per connected account, sent in the `key` query parameter. */
export const censusbureauAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CensusbureauContext = CorsairPluginContext<
	typeof CensusbureauSchema,
	CensusbureauPluginOptions,
	undefined,
	typeof censusbureauAuthConfig
>;

export type CensusbureauKeyBuilderContext = KeyBuilderContext<
	CensusbureauPluginOptions,
	typeof censusbureauAuthConfig
>;

export type CensusbureauBoundEndpoints = BindEndpoints<
	typeof censusbureauEndpointsNested
>;

export type CensusbureauEndpoints = {
	[Id in keyof CensusbureauEndpointOutputs]: CorsairEndpoint<
		CensusbureauContext,
		CensusbureauEndpointInputs[Id],
		CensusbureauEndpointOutputs[Id]
	>;
};

export { censusbureauEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const censusbureauEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof censusbureauEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCensusbureauPlugin<T extends CensusbureauPluginOptions> =
	CorsairPlugin<
		'censusbureau',
		typeof CensusbureauSchema,
		typeof censusbureauEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof censusbureauAuthConfig
	>;

export type InternalCensusbureauPlugin =
	BaseCensusbureauPlugin<CensusbureauPluginOptions>;

export type ExternalCensusbureauPlugin<T extends CensusbureauPluginOptions> =
	BaseCensusbureauPlugin<T>;

export function censusbureau<const T extends CensusbureauPluginOptions>(
	// Safe: every CensusbureauPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CensusbureauPluginOptions &
		T = {} as CensusbureauPluginOptions & T,
): ExternalCensusbureauPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'censusbureau',
		schema: CensusbureauSchema,
		options: options,
		hooks: options.hooks,
		endpoints: censusbureauEndpointsNested,
		webhooks: {},
		authConfig: censusbureauAuthConfig,
		endpointMeta: censusbureauEndpointMeta,
		endpointSchemas: censusbureauEndpointSchemas,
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
		keyBuilder: async (ctx: CensusbureauKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.meteredOperationId && ctx.meteredOperationId !== 'datasets.query')
				return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('censusbureau', 'api_key');
			return storedKey;
		},
	} satisfies InternalCensusbureauPlugin;
}

export {
	CENSUSBUREAU_OPERATION_IDS,
	createCensusbureauOperation,
	getCensusbureauInputSchema,
	getCensusbureauOutputSchema,
} from './endpoints';
export type {
	CensusbureauEndpointInputs,
	CensusbureauEndpointOutputs,
	CensusbureauJsonValue,
	CensusbureauOperationId,
} from './endpoints/types';
export {
	CensusbureauEndpointInputSchemas,
	CensusbureauEndpointOutputSchemas,
} from './endpoints/types';
