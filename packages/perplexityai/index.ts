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
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedAccessToken,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { NO_DEK_ERROR_PATTERN, tryGetStoredKey } from './client';
import { Chat } from './endpoints';
import {
	perplexityAiGeneratedEndpointMeta,
	perplexityAiGeneratedEndpointSchemas,
	perplexityAiGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import type {
	PerplexityAiEndpointInputs,
	PerplexityAiEndpointOutputs,
} from './endpoints/types';
import {
	PerplexityAiEndpointInputSchemas,
	PerplexityAiEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PerplexityAiSchema } from './schema';

export type PerplexityAiPluginOptions = {
	/**
	 * `managed` lets people sign in with Perplexity through Corsair Hub.
	 *
	 * `managed_pricing` runs chat completions on Corsair's Perplexity key,
	 * billed in Corsair credits for what each call cost. It runs `sonar`,
	 * `sonar-pro` and `sonar-reasoning-pro`, without streaming.
	 */
	authType?: PickAuth<'api_key' | 'managed' | 'managed_pricing'>;
	/** A Perplexity API key (`api_key` only: it never stands in for a sign-in). */
	key?: string;
	webhookSecret?: string;
	hooks?: InternalPerplexityAiPlugin['hooks'];
	webhookHooks?: InternalPerplexityAiPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof perplexityAiEndpointsNested>;
};

export type PerplexityAiContext = CorsairPluginContext<
	typeof PerplexityAiSchema,
	PerplexityAiPluginOptions
>;

export type PerplexityAiKeyBuilderContext =
	KeyBuilderContext<PerplexityAiPluginOptions>;

export type PerplexityAiBoundEndpoints = BindEndpoints<
	typeof perplexityAiEndpointsNested
>;

type PerplexityAiEndpoint<K extends keyof PerplexityAiEndpointOutputs> =
	CorsairEndpoint<
		PerplexityAiContext,
		PerplexityAiEndpointInputs[K],
		PerplexityAiEndpointOutputs[K]
	>;

export type PerplexityAiEndpoints = {
	chatCompletions: PerplexityAiEndpoint<'chatCompletions'>;
};

export type PerplexityAiWebhooks = Record<string, never>;

export type PerplexityAiBoundWebhooks = Record<string, never>;

// The rest of Perplexity's API is generated from its OpenAPI description
// (endpoints/generated); chat.completions is written by hand.
const perplexityAiEndpointsNested = {
	...perplexityAiGeneratedEndpointsNested,
	chat: {
		completions: Chat.completions,
	},
} as const;

const perplexityAiWebhooksNested = {} as const;

export const perplexityAiEndpointSchemas = {
	...perplexityAiGeneratedEndpointSchemas,
	'chat.completions': {
		input: PerplexityAiEndpointInputSchemas.chatCompletions,
		output: PerplexityAiEndpointOutputSchemas.chatCompletions,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof perplexityAiEndpointsNested
>;

const perplexityAiWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof perplexityAiWebhooksNested
	>;

const defaultAuthType: AuthTypes = 'api_key' as const;

// Short-lived keys Hub mints for Corsair's own Perplexity account, one per
// metered operation, cached until they expire.
const perplexityAiManagedPricingCache = createManagedPricingCredentialCache();

const perplexityAiEndpointMeta = {
	...perplexityAiGeneratedEndpointMeta,
	'chat.completions': {
		riskLevel: 'read',
		description:
			'Ask a Sonar model and get an answer with web sources. Perplexity has replaced Sonar with its Agent API and still answers these calls: for something new, use agent.ask. max_tokens is at least 16. Billed per token and request.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof perplexityAiEndpointsNested
>;

export const perplexityAiAuthConfig = {
	api_key: {
		account: ['tenant_external_id'] as const,
	},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BasePerplexityAiPlugin<T extends PerplexityAiPluginOptions> =
	CorsairPlugin<
		'perplexityai',
		typeof PerplexityAiSchema,
		typeof perplexityAiEndpointsNested,
		typeof perplexityAiWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalPerplexityAiPlugin =
	BasePerplexityAiPlugin<PerplexityAiPluginOptions>;

export type ExternalPerplexityAiPlugin<T extends PerplexityAiPluginOptions> =
	BasePerplexityAiPlugin<T>;

export function perplexityai<const T extends PerplexityAiPluginOptions>(
	incomingOptions: PerplexityAiPluginOptions &
		T = {} as PerplexityAiPluginOptions & T,
): ExternalPerplexityAiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	// managed_pricing runs on Corsair's key, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently and
	// the call billed to Corsair credits. The two can't both apply.
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"perplexityai: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Perplexity key. Drop `key`, or use authType 'api_key' to call Perplexity with your own key.",
		);
	}
	return {
		id: 'perplexityai',
		authConfig: perplexityAiAuthConfig,
		// For signing in through Corsair. The client is public: PKCE, no secret,
		// and a client id that is the address of a metadata document Hub hosts.
		oauthConfig: {
			providerName: 'Perplexity',
			authUrl: 'https://api.perplexity.ai/oauth/authorize',
			tokenUrl: 'https://api.perplexity.ai/oauth/token',
			// `offline_access` is what gives a refresh token.
			scopes: ['perplexity_api', 'offline_access'],
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: PerplexityAiSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: perplexityAiEndpointsNested,
		webhooks: perplexityAiWebhooksNested,
		endpointMeta: perplexityAiEndpointMeta,
		endpointSchemas: perplexityAiEndpointSchemas,
		webhookSchemas: perplexityAiWebhookSchemas,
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
		// (managed_pricing), or the stored Perplexity key. The plugin has no
		// webhooks; a webhook gets the configured or stored signing secret on
		// the customer's own account and nothing on Corsair's.
		keyBuilder: async (ctx: PerplexityAiKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				if (ctx.authType === 'api_key') {
					return (await ctx.keys.get_webhook_signature()) ?? '';
				}
				return '';
			}
			if (options.authType === 'managed' || ctx.authType === 'managed')
				return signInToken(ctx, options.authType);
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'perplexityai',
					cache: perplexityAiManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('perplexityai', 'api_key');
		},
	} satisfies InternalPerplexityAiPlugin;
}

/** The signed-in person's token, renewed when it has run out. A sign-in never falls back to an API key. */
async function signInToken(
	ctx: PerplexityAiKeyBuilderContext,
	configured: AuthTypes,
): Promise<string> {
	if (ctx.authType !== 'managed' || configured !== 'managed' || !ctx.keys)
		throw new AuthMissingError('perplexityai', 'managed');
	try {
		// Perplexity gives a new refresh token each time and ends the old access
		// token at once. Core renews once per account and saves the pair first.
		return await resolveManagedAccessToken(ctx, 'perplexityai');
	} catch (error) {
		// The account has no encryption key until someone connects it.
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message))
			throw new AuthMissingError('perplexityai', 'managed');
		throw error;
	}
}

export type {
	PerplexityAiOperationId,
	PerplexityAiOperationInputs,
	PerplexityAiOperationOutputs,
} from './endpoints/generated/operation-types';
export type {
	ChatCompletionsInput,
	ChatCompletionsResponse,
	PerplexityAiEndpointInputs,
	PerplexityAiEndpointOutputs,
} from './endpoints/types';
