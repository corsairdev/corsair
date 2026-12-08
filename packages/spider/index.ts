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
	spiderEndpointMeta as generatedEndpointMeta,
	spiderEndpointSchemas,
	spiderEndpointsNested,
} from './endpoints/catalog';
import type {
	SpiderEndpointInputs,
	SpiderEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SpiderSchema } from './schema';

export type SpiderPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key at spider.cloud/api-keys (it starts with sk-). It is shown once. */
	key?: string;
	hooks?: InternalSpiderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof spiderEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const spiderAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SpiderContext = CorsairPluginContext<
	typeof SpiderSchema,
	SpiderPluginOptions,
	undefined,
	typeof spiderAuthConfig
>;

export type SpiderKeyBuilderContext = KeyBuilderContext<
	SpiderPluginOptions,
	typeof spiderAuthConfig
>;

export type SpiderBoundEndpoints = BindEndpoints<typeof spiderEndpointsNested>;

export type SpiderEndpoints = {
	[Id in keyof SpiderEndpointOutputs]: CorsairEndpoint<
		SpiderContext,
		SpiderEndpointInputs[Id],
		SpiderEndpointOutputs[Id]
	>;
};

export { spiderEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const spiderEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof spiderEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSpiderPlugin<T extends SpiderPluginOptions> = CorsairPlugin<
	'spider',
	typeof SpiderSchema,
	typeof spiderEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof spiderAuthConfig
>;

export type InternalSpiderPlugin = BaseSpiderPlugin<SpiderPluginOptions>;

export type ExternalSpiderPlugin<T extends SpiderPluginOptions> =
	BaseSpiderPlugin<T>;

export function spider<const T extends SpiderPluginOptions>(
	// Safe: every SpiderPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SpiderPluginOptions & T = {} as SpiderPluginOptions & T,
): ExternalSpiderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'spider',
		schema: SpiderSchema,
		options: options,
		hooks: options.hooks,
		endpoints: spiderEndpointsNested,
		webhooks: {},
		authConfig: spiderAuthConfig,
		endpointMeta: spiderEndpointMeta,
		endpointSchemas: spiderEndpointSchemas,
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
		keyBuilder: async (ctx: SpiderKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('spider', 'api_key');
			return storedKey;
		},
	} satisfies InternalSpiderPlugin;
}

export {
	createSpiderOperation,
	getSpiderInputSchema,
	getSpiderOutputSchema,
	SPIDER_OPERATION_IDS,
} from './endpoints';
export type {
	SpiderEndpointInputs,
	SpiderEndpointOutputs,
	SpiderJsonValue,
	SpiderOperationId,
} from './endpoints/types';
export {
	SpiderEndpointInputSchemas,
	SpiderEndpointOutputSchemas,
} from './endpoints/types';
