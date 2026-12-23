import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import type { SearchApiContext } from './context';
import {
	getAccount,
	getAnalytics,
	getEngine,
	getSearch,
	getSearchHtml,
	listEngines,
	listLocations,
	resolveLinks,
	runSearch,
} from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SearchApiSchema } from './schema';

export type { SearchApiContext };

export type SearchApiPluginOptions = {
	/** `managed_pricing` runs searches on Corsair's SearchAPI key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	key?: string;
	hooks?: InternalSearchApiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof searchapiEndpointsNested>;
};

export type SearchApiKeyBuilderContext =
	KeyBuilderContext<SearchApiPluginOptions>;

const searchapiEndpointsNested = {
	account: { get: getAccount, analytics: getAnalytics },
	engines: { list: listEngines, get: getEngine },
	links: { resolve: resolveLinks },
	locations: { list: listLocations },
	searches: { run: runSearch, get: getSearch, html: getSearchHtml },
} as const;

const searchapiWebhooksNested = {} as const;

export const searchapiEndpointSchemas = {
	'account.get': {
		input: Inputs['account.get'],
		output: Outputs['account.get'],
	},
	'account.analytics': {
		input: Inputs['account.analytics'],
		output: Outputs['account.analytics'],
	},
	'engines.list': {
		input: Inputs['engines.list'],
		output: Outputs['engines.list'],
	},
	'engines.get': {
		input: Inputs['engines.get'],
		output: Outputs['engines.get'],
	},
	'links.resolve': {
		input: Inputs['links.resolve'],
		output: Outputs['links.resolve'],
	},
	'locations.list': {
		input: Inputs['locations.list'],
		output: Outputs['locations.list'],
	},
	'searches.run': {
		input: Inputs['searches.run'],
		output: Outputs['searches.run'],
	},
	'searches.get': {
		input: Inputs['searches.get'],
		output: Outputs['searches.get'],
	},
	'searches.html': {
		input: Inputs['searches.html'],
		output: Outputs['searches.html'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof searchapiEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

const searchapiEndpointMeta = {
	'account.get': read('Read account usage and the hourly limit.'),
	'account.analytics': read(
		'Count your searches and their success rate, by engine and by day or hour.',
	),
	'engines.list': read(
		'Find a SearchAPI engine by what it does (tiktok comments, flights, app reviews). Uses no search.',
	),
	'engines.get': read(
		"Read one engine's parameters: which are required, their types, defaults and allowed values. Uses no search.",
	),
	'links.resolve': read(
		'Turn the link_token values Google and Brave results carry into the pages they point to. Uses no search.',
	),
	'locations.list': read('Look up Google locations by name.'),
	'searches.run': read(
		'Run a search on any of 411 SearchAPI engines: google, google_news, google_maps, google_flights, bing, youtube, amazon_search, tiktok_profile, instagram_profile, linkedin_jobs, chatgpt and more. Find the engine with engines.list and its parameters with engines.get. Returns organic results and every other section (answer box, AI overview, local results, profiles, prices). Uses one search. Results are not stored.',
	),
	'searches.get': read(
		'Read a cached search by id. Result rows are not stored.',
	),
	'searches.html': read(
		'Read cached search HTML by id. The HTML is not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof searchapiEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

const searchapiManagedPricingCache = createManagedPricingCredentialCache();

export const searchapiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseSearchApiPlugin<T extends SearchApiPluginOptions> =
	CorsairPlugin<
		'searchapi',
		typeof SearchApiSchema,
		typeof searchapiEndpointsNested,
		typeof searchapiWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalSearchApiPlugin =
	BaseSearchApiPlugin<SearchApiPluginOptions>;
export type ExternalSearchApiPlugin<T extends SearchApiPluginOptions> =
	BaseSearchApiPlugin<T>;

export function searchapi<const T extends SearchApiPluginOptions>(
	incomingOptions: SearchApiPluginOptions & T = {} as SearchApiPluginOptions &
		T,
): ExternalSearchApiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"searchapi: `key` can't be used with authType 'managed_pricing', which runs on Corsair's SearchAPI key. Drop `key`, or use authType 'api_key' to call SearchAPI with your own key.",
		);
	}
	return {
		id: 'searchapi',
		authConfig: searchapiAuthConfig,
		schema: SearchApiSchema,
		options,
		hooks: options.hooks,
		endpoints: searchapiEndpointsNested,
		webhooks: searchapiWebhooksNested,
		endpointMeta: searchapiEndpointMeta,
		endpointSchemas: searchapiEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SearchApiKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			// engines.list and engines.get read the list in this package, so they work before a key is saved.
			if (ctx.meteredOperationId?.startsWith('engines.')) return '';
			if (source === 'endpoint' && ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'searchapi',
					cache: searchapiManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('searchapi', 'api_key');
				return key;
			}
			return '';
		},
	} satisfies InternalSearchApiPlugin;
}
