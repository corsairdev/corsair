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
	datalegionEndpointSchemas,
	datalegionEndpointsNested,
	datalegionEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DatalegionEndpointInputs,
	DatalegionEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DatalegionSchema } from './schema';

export type DatalegionPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in the Data Legion dashboard with the scopes for your operations. */
	key?: string;
	hooks?: InternalDatalegionPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof datalegionEndpointsNested>;
};

/** One API key per connected account, sent in the `API-Key` header. */
export const datalegionAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DatalegionContext = CorsairPluginContext<
	typeof DatalegionSchema,
	DatalegionPluginOptions,
	undefined,
	typeof datalegionAuthConfig
>;

export type DatalegionKeyBuilderContext = KeyBuilderContext<
	DatalegionPluginOptions,
	typeof datalegionAuthConfig
>;

export type DatalegionBoundEndpoints = BindEndpoints<
	typeof datalegionEndpointsNested
>;

export type DatalegionEndpoints = {
	[Id in keyof DatalegionEndpointOutputs]: CorsairEndpoint<
		DatalegionContext,
		DatalegionEndpointInputs[Id],
		DatalegionEndpointOutputs[Id]
	>;
};

export { datalegionEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const datalegionEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof datalegionEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDatalegionPlugin<T extends DatalegionPluginOptions> =
	CorsairPlugin<
		'datalegion',
		typeof DatalegionSchema,
		typeof datalegionEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof datalegionAuthConfig
	>;

export type InternalDatalegionPlugin =
	BaseDatalegionPlugin<DatalegionPluginOptions>;

export type ExternalDatalegionPlugin<T extends DatalegionPluginOptions> =
	BaseDatalegionPlugin<T>;

export function datalegion<const T extends DatalegionPluginOptions>(
	// Safe: every DatalegionPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DatalegionPluginOptions & T = {} as DatalegionPluginOptions &
		T,
): ExternalDatalegionPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'datalegion',
		schema: DatalegionSchema,
		options: options,
		hooks: options.hooks,
		endpoints: datalegionEndpointsNested,
		webhooks: {},
		authConfig: datalegionAuthConfig,
		endpointMeta: datalegionEndpointMeta,
		endpointSchemas: datalegionEndpointSchemas,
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
		keyBuilder: async (ctx: DatalegionKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			// Older SDKs cannot identify an explicit account selection. Only
			// standalone clients can safely use the configured key in that case.
			const unscoped =
				'hasExplicitAccount' in ctx
					? ctx.hasExplicitAccount === false
					: !ctx.keys && !('database' in ctx && ctx.database);
			const fallback =
				unscoped && (ctx.tenantId ?? 'default') === 'default'
					? options.key
					: undefined;
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('datalegion', 'api_key');
			return key;
		},
	} satisfies InternalDatalegionPlugin;
}

export {
	createDatalegionOperation,
	DATALEGION_OPERATION_IDS,
	getDatalegionInputSchema,
	getDatalegionOutputSchema,
} from './endpoints';
export type {
	DatalegionEndpointInputs,
	DatalegionEndpointOutputs,
	DatalegionJsonValue,
	DatalegionOperationId,
} from './endpoints/types';
export {
	DatalegionEndpointInputSchemas,
	DatalegionEndpointOutputSchemas,
} from './endpoints/types';
