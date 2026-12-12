import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { Crawl, Extract, Map, Search } from './endpoints';
import type {
	TavilyEndpointInputs,
	TavilyEndpointOutputs,
} from './endpoints/types';
import {
	TavilyEndpointInputSchemas,
	TavilyEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TavilySchema } from './schema';
import { matchTavilyTenantWebhook } from './webhooks/tenant-matcher';

export type TavilyPluginOptions = {
	/**
	 * `managed_pricing` runs calls on Corsair's Tavily key, billed in Corsair
	 * credits for the Tavily credits each call used.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Tavily API key, sent as a Bearer token. */
	key?: string;
	hooks?: InternalTavilyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tavilyEndpointsNested>;
};

export type TavilyContext = CorsairPluginContext<
	typeof TavilySchema,
	TavilyPluginOptions
>;

export type TavilyKeyBuilderContext = KeyBuilderContext<TavilyPluginOptions>;

export type TavilyBoundEndpoints = BindEndpoints<typeof tavilyEndpointsNested>;

type TavilyEndpoint<
	K extends keyof TavilyEndpointOutputs,
	Input,
> = CorsairEndpoint<TavilyContext, Input, TavilyEndpointOutputs[K]>;

export type TavilyEndpoints = {
	search: TavilyEndpoint<'search', TavilyEndpointInputs['search']>;
	extract: TavilyEndpoint<'extract', TavilyEndpointInputs['extract']>;
	crawl: TavilyEndpoint<'crawl', TavilyEndpointInputs['crawl']>;
	map: TavilyEndpoint<'map', TavilyEndpointInputs['map']>;
};

const tavilyEndpointsNested = {
	search: {
		search: Search.search,
	},
	extract: {
		extract: Extract.extract,
	},
	crawl: {
		crawl: Crawl.crawl,
	},
	map: {
		map: Map.map,
	},
} as const;

export const tavilyEndpointSchemas = {
	'search.search': {
		input: TavilyEndpointInputSchemas.search,
		output: TavilyEndpointOutputSchemas.search,
	},
	'extract.extract': {
		input: TavilyEndpointInputSchemas.extract,
		output: TavilyEndpointOutputSchemas.extract,
	},
	'crawl.crawl': {
		input: TavilyEndpointInputSchemas.crawl,
		output: TavilyEndpointOutputSchemas.crawl,
	},
	'map.map': {
		input: TavilyEndpointInputSchemas.map,
		output: TavilyEndpointOutputSchemas.map,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof tavilyEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

// Short-lived keys Hub mints for Corsair's own Tavily account, one per
// metered operation, cached until they expire.
const tavilyManagedPricingCache = createManagedPricingCredentialCache();

const tavilyEndpointMeta = {
	'search.search': {
		riskLevel: 'read',
		description: 'Search the web using Tavily',
	},
	'extract.extract': {
		riskLevel: 'read',
		description: 'Extract content from one or more URLs',
	},
	'crawl.crawl': {
		riskLevel: 'read',
		description: 'Crawl a website starting from a root URL',
	},
	'map.map': {
		riskLevel: 'read',
		description: 'Map all URLs on a website starting from a root URL',
	},
} satisfies RequiredPluginEndpointMeta<typeof tavilyEndpointsNested>;

export type BaseTavilyPlugin<T extends TavilyPluginOptions> = CorsairPlugin<
	'tavily',
	typeof TavilySchema,
	typeof tavilyEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalTavilyPlugin = BaseTavilyPlugin<TavilyPluginOptions>;

export type ExternalTavilyPlugin<T extends TavilyPluginOptions> =
	BaseTavilyPlugin<T>;

export function tavily<const T extends TavilyPluginOptions>(
	incomingOptions: TavilyPluginOptions & T = {} as TavilyPluginOptions & T,
): ExternalTavilyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently and
	// the call billed to Corsair credits. The two can't both apply.
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"tavily: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Tavily key. Drop `key`, or use authType 'api_key' to call Tavily with your own key.",
		);
	}
	return {
		id: 'tavily',
		schema: TavilySchema,
		options: options,
		hooks: options.hooks,
		endpoints: tavilyEndpointsNested,
		webhooks: {},
		endpointMeta: tavilyEndpointMeta,
		endpointSchemas: tavilyEndpointSchemas,
		pluginWebhookMatcher: () => false,
		pluginTenantWebhookMatcher: matchTavilyTenantWebhook,
		errorHandlers: (() => {
			// The caller's handlers go before the built-in catch-all, so a
			// caller-specific handler is checked before DEFAULT matches everything.
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		// Returns the explicit option, a key Hub mints on Corsair's account
		// (managed_pricing), or the stored Tavily key. Tavily has no webhooks, so
		// a webhook gets no key.
		keyBuilder: async (ctx: TavilyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'tavily',
					cache: tavilyManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('tavily', 'api_key');
		},
	} satisfies InternalTavilyPlugin;
}

export type {
	TavilyCrawlRequest,
	TavilyCrawlResponse,
	TavilyEndpointInputs,
	TavilyEndpointOutputs,
	TavilyExtractRequest,
	TavilyExtractResponse,
	TavilyMapRequest,
	TavilyMapResponse,
	TavilySearchRequest,
	TavilySearchResponse,
} from './endpoints/types';
