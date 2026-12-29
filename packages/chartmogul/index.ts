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
import type { ChartMogulAuthOptions } from './auth';
import { chartmogulAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	chartmogulEndpointSchemas,
	chartmogulEndpointsNested,
	chartmogulEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ChartMogulEndpointInputs,
	ChartMogulEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ChartMogulSchema } from './schema';

export type ChartMogulPluginOptions = ChartMogulAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** ChartMogul API key. */
	key?: string;
	hooks?: InternalChartMogulPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof chartmogulEndpointsNested>;
};

/**
 * One API key per connected account. Each API key grants access to its ChartMogul account, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const chartmogulAuthConfig = {
	api_key: {
		account: chartmogulAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type ChartMogulContext = CorsairPluginContext<
	typeof ChartMogulSchema,
	ChartMogulPluginOptions,
	undefined,
	typeof chartmogulAuthConfig
>;

export type ChartMogulKeyBuilderContext = KeyBuilderContext<
	ChartMogulPluginOptions,
	typeof chartmogulAuthConfig
>;

export type ChartMogulBoundEndpoints = BindEndpoints<
	typeof chartmogulEndpointsNested
>;

export type ChartMogulEndpoints = {
	[Id in keyof ChartMogulEndpointOutputs]: CorsairEndpoint<
		ChartMogulContext,
		ChartMogulEndpointInputs[Id],
		ChartMogulEndpointOutputs[Id]
	>;
};

export { chartmogulEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const chartmogulEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof chartmogulEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseChartMogulPlugin<T extends ChartMogulPluginOptions> =
	CorsairPlugin<
		'chartmogul',
		typeof ChartMogulSchema,
		typeof chartmogulEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof chartmogulAuthConfig
	>;

export type InternalChartMogulPlugin =
	BaseChartMogulPlugin<ChartMogulPluginOptions>;

export type ExternalChartMogulPlugin<T extends ChartMogulPluginOptions> =
	BaseChartMogulPlugin<T>;

export function chartmogul<const T extends ChartMogulPluginOptions>(
	// Safe: every ChartMogulPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ChartMogulPluginOptions & T = {} as ChartMogulPluginOptions &
		T,
): ExternalChartMogulPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'chartmogul',
		schema: ChartMogulSchema,
		options: options,
		hooks: options.hooks,
		endpoints: chartmogulEndpointsNested,
		webhooks: {},
		authConfig: chartmogulAuthConfig,
		endpointMeta: chartmogulEndpointMeta,
		endpointSchemas: chartmogulEndpointSchemas,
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
		keyBuilder: async (ctx: ChartMogulKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('chartmogul', 'api_key');
			return storedKey;
		},
	} satisfies InternalChartMogulPlugin;
}

export {
	CHARTMOGUL_OPERATION_IDS,
	createChartMogulOperation,
	getChartMogulInputSchema,
	getChartMogulOutputSchema,
} from './endpoints';
export type {
	ChartMogulEndpointInputs,
	ChartMogulEndpointOutputs,
	ChartMogulJsonValue,
	ChartMogulOperationId,
} from './endpoints/types';
export {
	ChartMogulEndpointInputSchemas,
	ChartMogulEndpointOutputSchemas,
} from './endpoints/types';
