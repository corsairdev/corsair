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
	millionverifierEndpointMeta as generatedEndpointMeta,
	millionverifierEndpointSchemas,
	millionverifierEndpointsNested,
} from './endpoints/catalog';
import type {
	MillionVerifierEndpointInputs,
	MillionVerifierEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MillionVerifierSchema } from './schema';

export type MillionVerifierPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in MillionVerifier under Workspace Settings > API keys. */
	key?: string;
	hooks?: InternalMillionVerifierPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof millionverifierEndpointsNested>;
};

/**
 * One API key per connected account, sent in the query: `api` on the Single
 * API (api.millionverifier.com), `key` on the Bulk API
 * (bulkapi.millionverifier.com).
 */
export const millionverifierAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MillionVerifierContext = CorsairPluginContext<
	typeof MillionVerifierSchema,
	MillionVerifierPluginOptions,
	undefined,
	typeof millionverifierAuthConfig
>;

export type MillionVerifierKeyBuilderContext = KeyBuilderContext<
	MillionVerifierPluginOptions,
	typeof millionverifierAuthConfig
>;

export type MillionVerifierBoundEndpoints = BindEndpoints<
	typeof millionverifierEndpointsNested
>;

export type MillionVerifierEndpoints = {
	[Id in keyof MillionVerifierEndpointOutputs]: CorsairEndpoint<
		MillionVerifierContext,
		MillionVerifierEndpointInputs[Id],
		MillionVerifierEndpointOutputs[Id]
	>;
};

export { millionverifierEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const millionverifierEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof millionverifierEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMillionVerifierPlugin<T extends MillionVerifierPluginOptions> =
	CorsairPlugin<
		'millionverifier',
		typeof MillionVerifierSchema,
		typeof millionverifierEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof millionverifierAuthConfig
	>;

export type InternalMillionVerifierPlugin =
	BaseMillionVerifierPlugin<MillionVerifierPluginOptions>;

export type ExternalMillionVerifierPlugin<
	T extends MillionVerifierPluginOptions,
> = BaseMillionVerifierPlugin<T>;

export function millionverifier<const T extends MillionVerifierPluginOptions>(
	// Safe: every MillionVerifierPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MillionVerifierPluginOptions &
		T = {} as MillionVerifierPluginOptions & T,
): ExternalMillionVerifierPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'millionverifier',
		schema: MillionVerifierSchema,
		options: options,
		hooks: options.hooks,
		endpoints: millionverifierEndpointsNested,
		webhooks: {},
		authConfig: millionverifierAuthConfig,
		endpointMeta: millionverifierEndpointMeta,
		endpointSchemas: millionverifierEndpointSchemas,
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
		keyBuilder: async (ctx: MillionVerifierKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('millionverifier', 'api_key');
			return storedKey;
		},
	} satisfies InternalMillionVerifierPlugin;
}

export {
	createMillionVerifierOperation,
	getMillionVerifierInputSchema,
	getMillionVerifierOutputSchema,
	MILLIONVERIFIER_OPERATION_IDS,
} from './endpoints';
export type {
	MillionVerifierEndpointInputs,
	MillionVerifierEndpointOutputs,
	MillionVerifierJsonValue,
	MillionVerifierOperationId,
} from './endpoints/types';
export {
	MillionVerifierEndpointInputSchemas,
	MillionVerifierEndpointOutputSchemas,
} from './endpoints/types';
