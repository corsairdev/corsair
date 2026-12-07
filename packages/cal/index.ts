import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { calOAuthConfig, createCalOAuthKeyBuilder } from './auth';
import {
	calEndpointMeta,
	calEndpointSchemas,
	calEndpointsNested,
} from './endpoints/catalog';
import type { CalEndpointInputs, CalEndpointOutputs } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CalSchema } from './schema';
import { calWebhookSchemas, calWebhooksNested } from './webhooks';
import { matchCalTenantWebhook } from './webhooks/tenant-matcher';
import type { CalWebhookOutputs } from './webhooks/types';
import { signatureHeader } from './webhooks/types';

export { calEndpointSchemas };
export type CalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	/** Request a nonempty subset of the scopes registered on the Cal OAuth client. */
	oauthScopes?: readonly string[];
	/** Use a public Cal OAuth client with PKCE and no client secret. */
	oauthPublicClient?: boolean;
	hooks?: InternalCalPlugin['hooks'];
	webhookHooks?: InternalCalPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof calEndpointsNested>;
};

const account = ['organization_id', 'user_id'] as const;
export const calAuthConfig = {
	api_key: { account },
	oauth_2: { account },
	managed: { account },
} as const satisfies PluginAuthConfig;

export type CalContext = CorsairPluginContext<
	typeof CalSchema,
	CalPluginOptions,
	undefined,
	typeof calAuthConfig
>;
export type CalKeyBuilderContext = KeyBuilderContext<
	CalPluginOptions,
	typeof calAuthConfig
>;
export type CalBoundEndpoints = BindEndpoints<typeof calEndpointsNested>;
export type CalBoundWebhooks = BindWebhooks<typeof calWebhooksNested>;

export type CalEndpoints = {
	[K in keyof CalEndpointInputs & keyof CalEndpointOutputs]: CorsairEndpoint<
		CalContext,
		CalEndpointInputs[K],
		CalEndpointOutputs[K]
	>;
};

export type CalWebhooks = {
	[K in keyof CalWebhookOutputs]: CorsairWebhook<
		CalContext,
		CalWebhookOutputs[K],
		CalWebhookOutputs[K]
	>;
};

const defaultAuthType = 'api_key' as const;
export type BaseCalPlugin<T extends CalPluginOptions> = CorsairPlugin<
	'cal',
	typeof CalSchema,
	typeof calEndpointsNested,
	typeof calWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof calAuthConfig
>;
export type InternalCalPlugin = BaseCalPlugin<CalPluginOptions>;
export type ExternalCalPlugin<T extends CalPluginOptions> = BaseCalPlugin<T>;

export function cal<const T extends CalPluginOptions>(
	incomingOptions: CalPluginOptions & T = {} as CalPluginOptions & T,
): ExternalCalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	const oauthKey = createCalOAuthKeyBuilder(options);
	if (
		options.oauthScopes &&
		(!options.oauthScopes.length ||
			options.oauthScopes.some((scope) => !/^[A-Z][A-Z0-9_]*$/.test(scope)))
	) {
		throw new Error('Supply a nonempty list of registered Cal OAuth scopes');
	}

	return {
		id: 'cal',
		authConfig: calAuthConfig,
		oauthConfig: {
			...calOAuthConfig,
			scopes: [...(options.oauthScopes ?? calOAuthConfig.scopes)],
			pkce: options.oauthPublicClient,
		},
		schema: CalSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: calEndpointsNested,
		webhooks: calWebhooksNested,
		endpointMeta: calEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof calEndpointsNested
		>,
		endpointSchemas: calEndpointSchemas,
		webhookSchemas: calWebhookSchemas,
		pluginWebhookMatcher: (request) =>
			signatureHeader(request.headers) !== undefined,
		pluginTenantWebhookMatcher: matchCalTenantWebhook,
		errorHandlers: {
			...builtIn,
			...custom,
			DEFAULT: customFallback ?? fallback,
		},
		keyBuilder: async (ctx, source) => {
			if (source === 'webhook') {
				const secret =
					options.webhookSecret || (await ctx.keys?.get_webhook_signature());
				if (!secret)
					throw new Error(
						'[auth-missing:cal:webhook_signature]: Cal webhook signature is missing',
					);
				return secret;
			}
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2') return oauthKey(ctx);
			// Hub holds Corsair's Cal client and refreshes the token.
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'cal');
			const key = await ctx.keys?.get_api_key();
			if (!key) throw new AuthMissingError('cal', 'api_key');
			return key;
		},
	} satisfies InternalCalPlugin;
}

export {
	CAL_DEFAULT_OAUTH_SCOPES,
	CAL_OAUTH_AUTHORIZE_URL,
	CAL_OAUTH_TOKEN_URL,
	calOAuthConfig,
	createCalAuthorization,
	exchangeCalAuthorizationCode,
} from './auth';
export type {
	CalOperationId,
	CalOperationInputs,
	CalOperationOutputs,
} from './endpoints/operation-types';
export type * from './endpoints/types';
export { calWebhookTriggers } from './webhooks/triggers';
export type {
	BookingCancelledEvent,
	BookingCreatedEvent,
	BookingRescheduledEvent,
	CalWebhookEvent,
	CalWebhookOutputs,
	CalWebhookPayload,
	MeetingEndedEvent,
	MeetingStartedEvent,
	PingEvent,
} from './webhooks/types';
export { createCalMatch } from './webhooks/types';
