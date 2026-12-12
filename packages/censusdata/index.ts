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
	censusdataEndpointSchemas,
	censusdataEndpointsNested,
	censusdataEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CensusDataEndpointInputs,
	CensusDataEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CensusDataSchema } from './schema';

export type CensusDataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** CensusData API key from the censusdata.xyz playground. */
	key?: string;
	hooks?: InternalCensusDataPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof censusdataEndpointsNested>;
};

/** One API key per connected account, sent in the `X-API-Key` header. */
export const censusdataAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CensusDataContext = CorsairPluginContext<
	typeof CensusDataSchema,
	CensusDataPluginOptions,
	undefined,
	typeof censusdataAuthConfig
>;

export type CensusDataKeyBuilderContext = KeyBuilderContext<
	CensusDataPluginOptions,
	typeof censusdataAuthConfig
>;

export type CensusDataBoundEndpoints = BindEndpoints<
	typeof censusdataEndpointsNested
>;

export type CensusDataEndpoints = {
	[Id in keyof CensusDataEndpointOutputs]: CorsairEndpoint<
		CensusDataContext,
		CensusDataEndpointInputs[Id],
		CensusDataEndpointOutputs[Id]
	>;
};

export { censusdataEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const censusdataEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof censusdataEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCensusDataPlugin<T extends CensusDataPluginOptions> =
	CorsairPlugin<
		'censusdata',
		typeof CensusDataSchema,
		typeof censusdataEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof censusdataAuthConfig
	>;

export type InternalCensusDataPlugin =
	BaseCensusDataPlugin<CensusDataPluginOptions>;

export type ExternalCensusDataPlugin<T extends CensusDataPluginOptions> =
	BaseCensusDataPlugin<T>;

export function censusdata<const T extends CensusDataPluginOptions>(
	// Safe: every CensusDataPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CensusDataPluginOptions & T = {} as CensusDataPluginOptions &
		T,
): ExternalCensusDataPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'censusdata',
		schema: CensusDataSchema,
		options: options,
		hooks: options.hooks,
		endpoints: censusdataEndpointsNested,
		webhooks: {},
		authConfig: censusdataAuthConfig,
		endpointMeta: censusdataEndpointMeta,
		endpointSchemas: censusdataEndpointSchemas,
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
		keyBuilder: async (ctx: CensusDataKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (
				ctx.meteredOperationId &&
				!ctx.meteredOperationId.startsWith('queries.')
			)
				return '';
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('censusdata', 'api_key');
			return key;
		},
	} satisfies InternalCensusDataPlugin;
}

export {
	CENSUSDATA_OPERATION_IDS,
	createCensusDataOperation,
	getCensusDataInputSchema,
	getCensusDataOutputSchema,
} from './endpoints';
export type {
	CensusDataEndpointInputs,
	CensusDataEndpointOutputs,
	CensusDataJsonValue,
	CensusDataOperationId,
} from './endpoints/types';
export {
	CensusDataEndpointInputSchemas,
	CensusDataEndpointOutputSchemas,
} from './endpoints/types';
