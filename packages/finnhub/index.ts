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
	finnhubEndpointSchemas,
	finnhubEndpointsNested,
	finnhubEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FinnhubEndpointInputs,
	FinnhubEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FinnhubSchema } from './schema';

export type FinnhubPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the Finnhub dashboard. */
	key?: string;
	/**
	 * Override the Finnhub API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalFinnhubPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof finnhubEndpointsNested>;
};

/** One API key per connected account, sent in the `X-Finnhub-Token` header. */
export const finnhubAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FinnhubContext = CorsairPluginContext<
	typeof FinnhubSchema,
	FinnhubPluginOptions,
	undefined,
	typeof finnhubAuthConfig
>;

export type FinnhubKeyBuilderContext = KeyBuilderContext<
	FinnhubPluginOptions,
	typeof finnhubAuthConfig
>;

export type FinnhubBoundEndpoints = BindEndpoints<
	typeof finnhubEndpointsNested
>;

export type FinnhubEndpoints = {
	[Id in keyof FinnhubEndpointOutputs]: CorsairEndpoint<
		FinnhubContext,
		FinnhubEndpointInputs[Id],
		FinnhubEndpointOutputs[Id]
	>;
};

export { finnhubEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const finnhubEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof finnhubEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFinnhubPlugin<T extends FinnhubPluginOptions> = CorsairPlugin<
	'finnhub',
	typeof FinnhubSchema,
	typeof finnhubEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof finnhubAuthConfig
>;

export type InternalFinnhubPlugin = BaseFinnhubPlugin<FinnhubPluginOptions>;

export type ExternalFinnhubPlugin<T extends FinnhubPluginOptions> =
	BaseFinnhubPlugin<T>;

export function finnhub<const T extends FinnhubPluginOptions>(
	// Safe: every FinnhubPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FinnhubPluginOptions & T = {} as FinnhubPluginOptions & T,
): ExternalFinnhubPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'finnhub',
		schema: FinnhubSchema,
		options: options,
		hooks: options.hooks,
		endpoints: finnhubEndpointsNested,
		webhooks: {},
		authConfig: finnhubAuthConfig,
		endpointMeta: finnhubEndpointMeta,
		endpointSchemas: finnhubEndpointSchemas,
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
		keyBuilder: async (ctx: FinnhubKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('finnhub', 'api_key');
			return storedKey;
		},
	} satisfies InternalFinnhubPlugin;
}

export {
	createFinnhubOperation,
	FINNHUB_OPERATION_IDS,
	getFinnhubInputSchema,
	getFinnhubOutputSchema,
} from './endpoints';
export type {
	FinnhubEndpointInputs,
	FinnhubEndpointOutputs,
	FinnhubJsonValue,
	FinnhubOperationId,
} from './endpoints/types';
export {
	FinnhubEndpointInputSchemas,
	FinnhubEndpointOutputSchemas,
} from './endpoints/types';
