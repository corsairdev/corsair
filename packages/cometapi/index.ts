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
	cometapiEndpointSchemas,
	cometapiEndpointsNested,
	cometapiEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CometApiEndpointInputs,
	CometApiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CometApiSchema } from './schema';

export type CometApiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An API key from the CometAPI console. The API uses it as a bearer token. */
	key?: string;
	/**
	 * Override the CometAPI API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCometApiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cometapiEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const cometapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CometApiContext = CorsairPluginContext<
	typeof CometApiSchema,
	CometApiPluginOptions,
	undefined,
	typeof cometapiAuthConfig
>;

export type CometApiKeyBuilderContext = KeyBuilderContext<
	CometApiPluginOptions,
	typeof cometapiAuthConfig
>;

export type CometApiBoundEndpoints = BindEndpoints<
	typeof cometapiEndpointsNested
>;

export type CometApiEndpoints = {
	[Id in keyof CometApiEndpointOutputs]: CorsairEndpoint<
		CometApiContext,
		CometApiEndpointInputs[Id],
		CometApiEndpointOutputs[Id]
	>;
};

export { cometapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cometapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cometapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCometApiPlugin<T extends CometApiPluginOptions> = CorsairPlugin<
	'cometapi',
	typeof CometApiSchema,
	typeof cometapiEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof cometapiAuthConfig
>;

export type InternalCometApiPlugin = BaseCometApiPlugin<CometApiPluginOptions>;

export type ExternalCometApiPlugin<T extends CometApiPluginOptions> =
	BaseCometApiPlugin<T>;

export function cometapi<const T extends CometApiPluginOptions>(
	// Safe: every CometApiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CometApiPluginOptions & T = {} as CometApiPluginOptions & T,
): ExternalCometApiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'cometapi',
		schema: CometApiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cometapiEndpointsNested,
		webhooks: {},
		authConfig: cometapiAuthConfig,
		endpointMeta: cometapiEndpointMeta,
		endpointSchemas: cometapiEndpointSchemas,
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
		keyBuilder: async (ctx: CometApiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('cometapi', 'api_key');
			return storedKey;
		},
	} satisfies InternalCometApiPlugin;
}

export {
	COMETAPI_OPERATION_IDS,
	createCometApiOperation,
	getCometApiInputSchema,
	getCometApiOutputSchema,
} from './endpoints';
export type {
	CometApiEndpointInputs,
	CometApiEndpointOutputs,
	CometApiJsonValue,
	CometApiOperationId,
} from './endpoints/types';
export {
	CometApiEndpointInputSchemas,
	CometApiEndpointOutputSchemas,
} from './endpoints/types';
