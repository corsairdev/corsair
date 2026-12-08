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
	accuweatherEndpointSchemas,
	accuweatherEndpointsNested,
	accuweatherEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AccuweatherEndpointInputs,
	AccuweatherEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AccuweatherSchema } from './schema';

export type AccuweatherPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from the AccuWeather developer dashboard. */
	key?: string;
	/**
	 * Override the AccuWeather API base URL, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalAccuweatherPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof accuweatherEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const accuweatherAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AccuweatherContext = CorsairPluginContext<
	typeof AccuweatherSchema,
	AccuweatherPluginOptions,
	undefined,
	typeof accuweatherAuthConfig
>;

export type AccuweatherKeyBuilderContext = KeyBuilderContext<
	AccuweatherPluginOptions,
	typeof accuweatherAuthConfig
>;

export type AccuweatherBoundEndpoints = BindEndpoints<
	typeof accuweatherEndpointsNested
>;

export type AccuweatherEndpoints = {
	[Id in keyof AccuweatherEndpointOutputs]: CorsairEndpoint<
		AccuweatherContext,
		AccuweatherEndpointInputs[Id],
		AccuweatherEndpointOutputs[Id]
	>;
};

export { accuweatherEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const accuweatherEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof accuweatherEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAccuweatherPlugin<T extends AccuweatherPluginOptions> =
	CorsairPlugin<
		'accuweather',
		typeof AccuweatherSchema,
		typeof accuweatherEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof accuweatherAuthConfig
	>;

export type InternalAccuweatherPlugin =
	BaseAccuweatherPlugin<AccuweatherPluginOptions>;

export type ExternalAccuweatherPlugin<T extends AccuweatherPluginOptions> =
	BaseAccuweatherPlugin<T>;

export function accuweather<const T extends AccuweatherPluginOptions>(
	// Safe: every AccuweatherPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AccuweatherPluginOptions &
		T = {} as AccuweatherPluginOptions & T,
): ExternalAccuweatherPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'accuweather',
		schema: AccuweatherSchema,
		options: options,
		hooks: options.hooks,
		endpoints: accuweatherEndpointsNested,
		webhooks: {},
		authConfig: accuweatherAuthConfig,
		endpointMeta: accuweatherEndpointMeta,
		endpointSchemas: accuweatherEndpointSchemas,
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
		keyBuilder: async (ctx: AccuweatherKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('accuweather', 'api_key');
			return storedKey;
		},
	} satisfies InternalAccuweatherPlugin;
}

export {
	ACCUWEATHER_OPERATION_IDS,
	createAccuweatherOperation,
	getAccuweatherInputSchema,
	getAccuweatherOutputSchema,
} from './endpoints';
export type {
	AccuweatherEndpointInputs,
	AccuweatherEndpointOutputs,
	AccuweatherJsonValue,
	AccuweatherOperationId,
} from './endpoints/types';
export {
	AccuweatherEndpointInputSchemas,
	AccuweatherEndpointOutputSchemas,
} from './endpoints/types';
