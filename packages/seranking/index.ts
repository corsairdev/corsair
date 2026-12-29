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
	serankingEndpointMeta as generatedEndpointMeta,
	serankingEndpointSchemas,
	serankingEndpointsNested,
} from './endpoints/catalog';
import type {
	SeRankingEndpointInputs,
	SeRankingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SeRankingSchema } from './schema';

export type SeRankingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create a Data API key on the API dashboard (online.seranking.com/admin.api.html). It is a UUID, sent as `Authorization: Token <key>`. */
	key?: string;
	hooks?: InternalSeRankingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof serankingEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const serankingAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SeRankingContext = CorsairPluginContext<
	typeof SeRankingSchema,
	SeRankingPluginOptions,
	undefined,
	typeof serankingAuthConfig
>;

export type SeRankingKeyBuilderContext = KeyBuilderContext<
	SeRankingPluginOptions,
	typeof serankingAuthConfig
>;

export type SeRankingBoundEndpoints = BindEndpoints<
	typeof serankingEndpointsNested
>;

export type SeRankingEndpoints = {
	[Id in keyof SeRankingEndpointOutputs]: CorsairEndpoint<
		SeRankingContext,
		SeRankingEndpointInputs[Id],
		SeRankingEndpointOutputs[Id]
	>;
};

export { serankingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const serankingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof serankingEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSeRankingPlugin<T extends SeRankingPluginOptions> =
	CorsairPlugin<
		'seranking',
		typeof SeRankingSchema,
		typeof serankingEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof serankingAuthConfig
	>;

export type InternalSeRankingPlugin =
	BaseSeRankingPlugin<SeRankingPluginOptions>;

export type ExternalSeRankingPlugin<T extends SeRankingPluginOptions> =
	BaseSeRankingPlugin<T>;

export function seranking<const T extends SeRankingPluginOptions>(
	// Safe: every SeRankingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SeRankingPluginOptions & T = {} as SeRankingPluginOptions &
		T,
): ExternalSeRankingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'seranking',
		schema: SeRankingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: serankingEndpointsNested,
		webhooks: {},
		authConfig: serankingAuthConfig,
		endpointMeta: serankingEndpointMeta,
		endpointSchemas: serankingEndpointSchemas,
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
		keyBuilder: async (ctx: SeRankingKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('seranking', 'api_key');
			return storedKey;
		},
	} satisfies InternalSeRankingPlugin;
}

export {
	createSeRankingOperation,
	getSeRankingInputSchema,
	getSeRankingOutputSchema,
	SERANKING_OPERATION_IDS,
} from './endpoints';
export type {
	SeRankingEndpointInputs,
	SeRankingEndpointOutputs,
	SeRankingJsonValue,
	SeRankingOperationId,
} from './endpoints/types';
export {
	SeRankingEndpointInputSchemas,
	SeRankingEndpointOutputSchemas,
} from './endpoints/types';
