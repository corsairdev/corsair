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
import type { ConvertapiRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	convertapiEndpointSchemas,
	convertapiEndpointsNested,
	convertapiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ConvertapiEndpointInputs,
	ConvertapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ConvertapiSchema } from './schema';

export type ConvertapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A ConvertAPI API token (or the master token), sent as a Bearer token (convertapi.com/a/authentication). */
	key?: string;
	/**
	 * Override the ConvertAPI API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	/**
	 * Pin the default tenant to one ConvertAPI data center: eu, uk, us, ca, as,
	 * jp or au (`<region>-v2.convertapi.com`). Other tenants use the `region`
	 * stored with their connected account. Unset: the nearest data center.
	 */
	region?: ConvertapiRegion;
	hooks?: InternalConvertapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof convertapiEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const convertapiAuthConfig = {
	// An optional `region` (eu, uk, us, ca, as, jp or au) pins the account's
	// requests to one data center; empty means the nearest one.
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type ConvertapiContext = CorsairPluginContext<
	typeof ConvertapiSchema,
	ConvertapiPluginOptions,
	undefined,
	typeof convertapiAuthConfig
>;

export type ConvertapiKeyBuilderContext = KeyBuilderContext<
	ConvertapiPluginOptions,
	typeof convertapiAuthConfig
>;

export type ConvertapiBoundEndpoints = BindEndpoints<
	typeof convertapiEndpointsNested
>;

export type ConvertapiEndpoints = {
	[Id in keyof ConvertapiEndpointOutputs]: CorsairEndpoint<
		ConvertapiContext,
		ConvertapiEndpointInputs[Id],
		ConvertapiEndpointOutputs[Id]
	>;
};

export { convertapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const convertapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof convertapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseConvertapiPlugin<T extends ConvertapiPluginOptions> =
	CorsairPlugin<
		'convertapi',
		typeof ConvertapiSchema,
		typeof convertapiEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof convertapiAuthConfig
	>;

export type InternalConvertapiPlugin =
	BaseConvertapiPlugin<ConvertapiPluginOptions>;

export type ExternalConvertapiPlugin<T extends ConvertapiPluginOptions> =
	BaseConvertapiPlugin<T>;

export function convertapi<const T extends ConvertapiPluginOptions>(
	// Safe: every ConvertapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ConvertapiPluginOptions & T = {} as ConvertapiPluginOptions &
		T,
): ExternalConvertapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'convertapi',
		schema: ConvertapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: convertapiEndpointsNested,
		webhooks: {},
		authConfig: convertapiAuthConfig,
		endpointMeta: convertapiEndpointMeta,
		endpointSchemas: convertapiEndpointSchemas,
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
		keyBuilder: async (ctx: ConvertapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('convertapi', 'api_key');
			return storedKey;
		},
	} satisfies InternalConvertapiPlugin;
}

export {
	CONVERTAPI_OPERATION_IDS,
	createConvertapiOperation,
	getConvertapiInputSchema,
	getConvertapiOutputSchema,
} from './endpoints';
export type {
	ConvertapiEndpointInputs,
	ConvertapiEndpointOutputs,
	ConvertapiJsonValue,
	ConvertapiOperationId,
} from './endpoints/types';
export {
	ConvertapiEndpointInputSchemas,
	ConvertapiEndpointOutputSchemas,
} from './endpoints/types';
