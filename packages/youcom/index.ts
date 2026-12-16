import type {
	AuthTypes,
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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { YouSearch } from './endpoints';
import type {
	YoucomEndpointInputs,
	YoucomEndpointOutputs,
} from './endpoints/types';
import {
	YoucomEndpointInputSchemas,
	YoucomEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { YoucomSchema } from './schema';

export type YoucomPluginOptions = {
	/**
	 * `managed_pricing` runs searches on Corsair's You.com key, billed in
	 * Corsair credits per search. `livecrawl` needs your own key.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** You.com API key, sent as `X-API-Key`. */
	key?: string;
	hooks?: InternalYoucomPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof youcomEndpointsNested>;
};

export type YoucomContext = CorsairPluginContext<
	typeof YoucomSchema,
	YoucomPluginOptions
>;

export type YoucomKeyBuilderContext = KeyBuilderContext<YoucomPluginOptions>;

export type YoucomBoundEndpoints = BindEndpoints<typeof youcomEndpointsNested>;

type YoucomEndpoint<K extends keyof YoucomEndpointOutputs> = CorsairEndpoint<
	YoucomContext,
	YoucomEndpointInputs[K],
	YoucomEndpointOutputs[K]
>;

export type YoucomEndpoints = {
	youSearch: YoucomEndpoint<'youSearch'>;
};

const youcomEndpointsNested = {
	yousearch: {
		youSearch: YouSearch.youSearch,
	},
} as const;

export const youcomEndpointSchemas = {
	'yousearch.youSearch': {
		input: YoucomEndpointInputSchemas.youSearch,
		output: YoucomEndpointOutputSchemas.youSearch,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof youcomEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

// Short-lived keys Hub mints for Corsair's own You.com account, one per
// metered operation, cached until they expire.
const youcomManagedPricingCache = createManagedPricingCredentialCache();

const youcomEndpointMeta = {
	'yousearch.youSearch': {
		riskLevel: 'read',
		description:
			"Search the web using You.com's search API. Returns LLM-ready web results and news articles.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof youcomEndpointsNested>;

export const youcomAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseYoucomPlugin<T extends YoucomPluginOptions> = CorsairPlugin<
	'youcom',
	typeof YoucomSchema,
	typeof youcomEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalYoucomPlugin = BaseYoucomPlugin<YoucomPluginOptions>;

export type ExternalYoucomPlugin<T extends YoucomPluginOptions> =
	BaseYoucomPlugin<T>;

export function youcom<const T extends YoucomPluginOptions>(
	incomingOptions: YoucomPluginOptions & T = {} as YoucomPluginOptions & T,
): ExternalYoucomPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently and
	// the call billed to Corsair credits. The two can't both apply.
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"youcom: `key` can't be used with authType 'managed_pricing', which runs on Corsair's You.com key. Drop `key`, or use authType 'api_key' to call You.com with your own key.",
		);
	}
	return {
		id: 'youcom',
		authConfig: youcomAuthConfig,
		schema: YoucomSchema,
		options: options,
		hooks: options.hooks,
		endpoints: youcomEndpointsNested,
		webhooks: {},
		endpointMeta: youcomEndpointMeta,
		endpointSchemas: youcomEndpointSchemas,
		pluginWebhookMatcher: () => false,
		pluginTenantWebhookMatcher: () => null,
		oauthWebhookTenantLinkResolver: () => null,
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
		// (managed_pricing), or the stored You.com key. You.com has no webhooks,
		// so a webhook gets no key.
		keyBuilder: async (ctx: YoucomKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'youcom',
					cache: youcomManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('youcom', 'api_key');
		},
	} satisfies InternalYoucomPlugin;
}

export type {
	YoucomEndpointInputs,
	YoucomEndpointOutputs,
	YoucomNewsResult,
	YoucomSearchMetadata,
	YoucomWebResult,
	YouSearchRequest,
	YouSearchResponse,
} from './endpoints/types';
