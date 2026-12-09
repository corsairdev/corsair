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
	crawlbaseEndpointSchemas,
	crawlbaseEndpointsNested,
	crawlbaseEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CrawlbaseEndpointInputs,
	CrawlbaseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CrawlbaseSchema } from './schema';

export type CrawlbasePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Copy the Normal token from the Crawlbase console (crawlbase.com/console). It also renders JavaScript with javascript=true. */
	key?: string;
	hooks?: InternalCrawlbasePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof crawlbaseEndpointsNested>;
};

/**
 * One Crawlbase token (the Normal one) per connected account, sent as the
 * `token` query parameter, or in the path on the Crawler routes.
 */
export const crawlbaseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CrawlbaseContext = CorsairPluginContext<
	typeof CrawlbaseSchema,
	CrawlbasePluginOptions,
	undefined,
	typeof crawlbaseAuthConfig
>;

export type CrawlbaseKeyBuilderContext = KeyBuilderContext<
	CrawlbasePluginOptions,
	typeof crawlbaseAuthConfig
>;

export type CrawlbaseBoundEndpoints = BindEndpoints<
	typeof crawlbaseEndpointsNested
>;

export type CrawlbaseEndpoints = {
	[Id in keyof CrawlbaseEndpointOutputs]: CorsairEndpoint<
		CrawlbaseContext,
		CrawlbaseEndpointInputs[Id],
		CrawlbaseEndpointOutputs[Id]
	>;
};

export { crawlbaseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const crawlbaseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof crawlbaseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCrawlbasePlugin<T extends CrawlbasePluginOptions> =
	CorsairPlugin<
		'crawlbase',
		typeof CrawlbaseSchema,
		typeof crawlbaseEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof crawlbaseAuthConfig
	>;

export type InternalCrawlbasePlugin =
	BaseCrawlbasePlugin<CrawlbasePluginOptions>;

export type ExternalCrawlbasePlugin<T extends CrawlbasePluginOptions> =
	BaseCrawlbasePlugin<T>;

export function crawlbase<const T extends CrawlbasePluginOptions>(
	// Safe: every CrawlbasePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CrawlbasePluginOptions & T = {} as CrawlbasePluginOptions &
		T,
): ExternalCrawlbasePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'crawlbase',
		schema: CrawlbaseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: crawlbaseEndpointsNested,
		webhooks: {},
		authConfig: crawlbaseAuthConfig,
		endpointMeta: crawlbaseEndpointMeta,
		endpointSchemas: crawlbaseEndpointSchemas,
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
		keyBuilder: async (ctx: CrawlbaseKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The key option is the default tenant's; any other tenant uses the key it stored.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('crawlbase', 'api_key');
			return storedKey;
		},
	} satisfies InternalCrawlbasePlugin;
}

export {
	CRAWLBASE_OPERATION_IDS,
	createCrawlbaseOperation,
	getCrawlbaseInputSchema,
	getCrawlbaseOutputSchema,
} from './endpoints';
export type {
	CrawlbaseEndpointInputs,
	CrawlbaseEndpointOutputs,
	CrawlbaseJsonValue,
	CrawlbaseOperationId,
} from './endpoints/types';
export {
	CrawlbaseEndpointInputSchemas,
	CrawlbaseEndpointOutputSchemas,
} from './endpoints/types';
