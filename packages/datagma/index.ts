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
	datagmaEndpointSchemas,
	datagmaEndpointsNested,
	datagmaEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DatagmaEndpointInputs,
	DatagmaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DatagmaSchema } from './schema';

export type DatagmaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from Datagma’s API settings. */
	key?: string;
	hooks?: InternalDatagmaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof datagmaEndpointsNested>;
};

/** One API key per connected account, sent in the `apiId` query parameter. */
export const datagmaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DatagmaContext = CorsairPluginContext<
	typeof DatagmaSchema,
	DatagmaPluginOptions,
	undefined,
	typeof datagmaAuthConfig
>;

export type DatagmaKeyBuilderContext = KeyBuilderContext<
	DatagmaPluginOptions,
	typeof datagmaAuthConfig
>;

export type DatagmaBoundEndpoints = BindEndpoints<
	typeof datagmaEndpointsNested
>;

export type DatagmaEndpoints = {
	[Id in keyof DatagmaEndpointOutputs]: CorsairEndpoint<
		DatagmaContext,
		DatagmaEndpointInputs[Id],
		DatagmaEndpointOutputs[Id]
	>;
};

export { datagmaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const datagmaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof datagmaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDatagmaPlugin<T extends DatagmaPluginOptions> = CorsairPlugin<
	'datagma',
	typeof DatagmaSchema,
	typeof datagmaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof datagmaAuthConfig
>;

export type InternalDatagmaPlugin = BaseDatagmaPlugin<DatagmaPluginOptions>;

export type ExternalDatagmaPlugin<T extends DatagmaPluginOptions> =
	BaseDatagmaPlugin<T>;

export function datagma<const T extends DatagmaPluginOptions>(
	// Safe: every DatagmaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DatagmaPluginOptions & T = {} as DatagmaPluginOptions & T,
): ExternalDatagmaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'datagma',
		schema: DatagmaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: datagmaEndpointsNested,
		webhooks: {},
		authConfig: datagmaAuthConfig,
		endpointMeta: datagmaEndpointMeta,
		endpointSchemas: datagmaEndpointSchemas,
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
		keyBuilder: async (ctx: DatagmaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('datagma', 'api_key');
			return storedKey;
		},
	} satisfies InternalDatagmaPlugin;
}

export {
	createDatagmaOperation,
	DATAGMA_OPERATION_IDS,
	getDatagmaInputSchema,
	getDatagmaOutputSchema,
} from './endpoints';
export type {
	DatagmaEndpointInputs,
	DatagmaEndpointOutputs,
	DatagmaJsonValue,
	DatagmaOperationId,
} from './endpoints/types';
export {
	DatagmaEndpointInputSchemas,
	DatagmaEndpointOutputSchemas,
} from './endpoints/types';
