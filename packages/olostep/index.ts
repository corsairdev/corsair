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
	olostepEndpointMeta as generatedEndpointMeta,
	olostepEndpointSchemas,
	olostepEndpointsNested,
} from './endpoints/catalog';
import type {
	OlostepEndpointInputs,
	OlostepEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OlostepSchema } from './schema';

export type OlostepPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an Olostep API key in your dashboard. */
	key?: string;
	hooks?: InternalOlostepPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof olostepEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const olostepAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OlostepContext = CorsairPluginContext<
	typeof OlostepSchema,
	OlostepPluginOptions,
	undefined,
	typeof olostepAuthConfig
>;

export type OlostepKeyBuilderContext = KeyBuilderContext<
	OlostepPluginOptions,
	typeof olostepAuthConfig
>;

export type OlostepBoundEndpoints = BindEndpoints<
	typeof olostepEndpointsNested
>;

export type OlostepEndpoints = {
	[Id in keyof OlostepEndpointOutputs]: CorsairEndpoint<
		OlostepContext,
		OlostepEndpointInputs[Id],
		OlostepEndpointOutputs[Id]
	>;
};

export { olostepEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const olostepEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof olostepEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOlostepPlugin<T extends OlostepPluginOptions> = CorsairPlugin<
	'olostep',
	typeof OlostepSchema,
	typeof olostepEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof olostepAuthConfig
>;

export type InternalOlostepPlugin = BaseOlostepPlugin<OlostepPluginOptions>;

export type ExternalOlostepPlugin<T extends OlostepPluginOptions> =
	BaseOlostepPlugin<T>;

export function olostep<const T extends OlostepPluginOptions>(
	// Safe: every OlostepPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OlostepPluginOptions & T = {} as OlostepPluginOptions & T,
): ExternalOlostepPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'olostep',
		schema: OlostepSchema,
		options: options,
		hooks: options.hooks,
		endpoints: olostepEndpointsNested,
		webhooks: {},
		authConfig: olostepAuthConfig,
		endpointMeta: olostepEndpointMeta,
		endpointSchemas: olostepEndpointSchemas,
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
		keyBuilder: async (ctx: OlostepKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('olostep', 'api_key');
			return storedKey;
		},
	} satisfies InternalOlostepPlugin;
}

export {
	createOlostepOperation,
	getOlostepInputSchema,
	getOlostepOutputSchema,
	OLOSTEP_OPERATION_IDS,
} from './endpoints';
export type {
	OlostepEndpointInputs,
	OlostepEndpointOutputs,
	OlostepJsonValue,
	OlostepOperationId,
} from './endpoints/types';
export {
	OlostepEndpointInputSchemas,
	OlostepEndpointOutputSchemas,
} from './endpoints/types';
