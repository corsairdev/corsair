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
	getleadsioEndpointMeta as generatedEndpointMeta,
	getleadsioEndpointSchemas,
	getleadsioEndpointsNested,
} from './endpoints/catalog';
import type {
	GetleadsioEndpointInputs,
	GetleadsioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GetleadsioSchema } from './schema';

export type GetleadsioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a GetLeads API key in the account API Keys page. */
	key?: string;
	hooks?: InternalGetleadsioPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof getleadsioEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const getleadsioAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GetleadsioContext = CorsairPluginContext<
	typeof GetleadsioSchema,
	GetleadsioPluginOptions,
	undefined,
	typeof getleadsioAuthConfig
>;

export type GetleadsioKeyBuilderContext = KeyBuilderContext<
	GetleadsioPluginOptions,
	typeof getleadsioAuthConfig
>;

export type GetleadsioBoundEndpoints = BindEndpoints<
	typeof getleadsioEndpointsNested
>;

export type GetleadsioEndpoints = {
	[Id in keyof GetleadsioEndpointOutputs]: CorsairEndpoint<
		GetleadsioContext,
		GetleadsioEndpointInputs[Id],
		GetleadsioEndpointOutputs[Id]
	>;
};

export { getleadsioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const getleadsioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof getleadsioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGetleadsioPlugin<T extends GetleadsioPluginOptions> =
	CorsairPlugin<
		'getleadsio',
		typeof GetleadsioSchema,
		typeof getleadsioEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof getleadsioAuthConfig
	>;

export type InternalGetleadsioPlugin =
	BaseGetleadsioPlugin<GetleadsioPluginOptions>;

export type ExternalGetleadsioPlugin<T extends GetleadsioPluginOptions> =
	BaseGetleadsioPlugin<T>;

export function getleadsio<const T extends GetleadsioPluginOptions>(
	// Safe: every GetleadsioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GetleadsioPluginOptions & T = {} as GetleadsioPluginOptions &
		T,
): ExternalGetleadsioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'getleadsio',
		schema: GetleadsioSchema,
		options: options,
		hooks: options.hooks,
		endpoints: getleadsioEndpointsNested,
		webhooks: {},
		authConfig: getleadsioAuthConfig,
		endpointMeta: getleadsioEndpointMeta,
		endpointSchemas: getleadsioEndpointSchemas,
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
		keyBuilder: async (ctx: GetleadsioKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Older SDKs cannot distinguish an unscoped client from a selected account.
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined;
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('getleadsio', 'api_key');
			return key;
		},
	} satisfies InternalGetleadsioPlugin;
}

export {
	createGetleadsioOperation,
	GETLEADSIO_OPERATION_IDS,
	getGetleadsioInputSchema,
	getGetleadsioOutputSchema,
} from './endpoints';
export type {
	GetleadsioEndpointInputs,
	GetleadsioEndpointOutputs,
	GetleadsioJsonValue,
	GetleadsioOperationId,
} from './endpoints/types';
export {
	GetleadsioEndpointInputSchemas,
	GetleadsioEndpointOutputSchemas,
} from './endpoints/types';
