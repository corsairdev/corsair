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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { JudgeMeAuthOptions } from './auth';
import {
	checkJudgeMeStoredPairing,
	JUDGEME_AUTH_URL,
	JUDGEME_TOKEN_URL,
	judgemeAccountFields,
	resolveJudgeMeTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	judgemeEndpointMeta as generatedEndpointMeta,
	judgemeEndpointSchemas,
	judgemeEndpointsNested,
} from './endpoints/catalog';
import type {
	JudgeMeEndpointInputs,
	JudgeMeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JudgeMeSchema } from './schema';
import { resolveJudgeMeTenantLink } from './tenant-link';
import {
	judgemeWebhookSchemas,
	judgemeWebhooks,
	matchJudgeMeTenantWebhook,
	matchJudgeMeWebhook,
	protectJudgeMeWebhookHooks,
} from './webhooks';

export type JudgeMePluginOptions = JudgeMeAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Private Judge.me store token. */
	key?: string;
	/** Scopes for your own OAuth app. Hub sets the managed scopes. */
	scopes?: readonly string[];
	hooks?: InternalJudgeMePlugin['hooks'];
	webhookHooks?: InternalJudgeMePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof judgemeEndpointsNested>;
};

/**
 * A private token per connected account, or a sign-in with your own Judge.me
 * app (`oauth_2`) or Corsair's (`managed`). For a private token, the shop domain identifies the store associated with the token, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const judgemeAuthConfig = {
	api_key: {
		account: judgemeAccountFields,
	},
	oauth_2: { account: judgemeAccountFields },
	managed: { account: judgemeAccountFields },
} as const satisfies PluginAuthConfig;

export type JudgeMeContext = CorsairPluginContext<
	typeof JudgeMeSchema,
	JudgeMePluginOptions,
	undefined,
	typeof judgemeAuthConfig
>;

export type JudgeMeKeyBuilderContext = KeyBuilderContext<
	JudgeMePluginOptions,
	typeof judgemeAuthConfig
>;

export type JudgeMeBoundEndpoints = BindEndpoints<
	typeof judgemeEndpointsNested
>;

export type JudgeMeEndpoints = {
	[Id in keyof JudgeMeEndpointOutputs]: CorsairEndpoint<
		JudgeMeContext,
		JudgeMeEndpointInputs[Id],
		JudgeMeEndpointOutputs[Id]
	>;
};

export { judgemeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const judgemeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof judgemeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

/** Every scope an operation needs, from Judge.me's OpenAPI document. */
const OAUTH_SCOPES = [
	'read_shops',
	'write_shops',
	'read_settings',
	'read_widgets',
	'read_reviews',
	'write_reviews',
	'read_reviewers',
	'write_reviewers',
	'write_replies',
	'write_private_replies',
];

export type BaseJudgeMePlugin<T extends JudgeMePluginOptions> = CorsairPlugin<
	'judgeme',
	typeof JudgeMeSchema,
	typeof judgemeEndpointsNested,
	typeof judgemeWebhooks,
	T,
	typeof defaultAuthType,
	typeof judgemeAuthConfig
>;

export type InternalJudgeMePlugin = BaseJudgeMePlugin<JudgeMePluginOptions>;

export type ExternalJudgeMePlugin<T extends JudgeMePluginOptions> =
	BaseJudgeMePlugin<T>;

export function judgeme<const T extends JudgeMePluginOptions>(
	// Safe: every JudgeMePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JudgeMePluginOptions & T = {} as JudgeMePluginOptions & T,
): ExternalJudgeMePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'judgeme',
		schema: JudgeMeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: judgemeEndpointsNested,
		webhooks: judgemeWebhooks,
		webhookSchemas: judgemeWebhookSchemas,
		webhookHooks: protectJudgeMeWebhookHooks(options.webhookHooks),
		oauthConfig: {
			providerName: 'Judge.me',
			authUrl: JUDGEME_AUTH_URL,
			tokenUrl: JUDGEME_TOKEN_URL,
			tokenAuthMethod: 'body',
			scopes: [
				...(options.authType === 'managed'
					? OAUTH_SCOPES
					: (options.scopes ?? OAUTH_SCOPES)),
			],
		},
		authConfig: judgemeAuthConfig,
		endpointMeta: judgemeEndpointMeta,
		endpointSchemas: judgemeEndpointSchemas,
		pluginWebhookMatcher: matchJudgeMeWebhook,
		pluginTenantWebhookMatcher: matchJudgeMeTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveJudgeMeTenantLink,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: JudgeMeKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const localOptions = isDefaultTenant ? options : {};
			// Judge.me tokens have no expiry and come without a refresh token. A
			// sign-in never falls back to a private token from the options.
			const authType = ctx.authType ?? options.authType;
			if (authType === 'managed') {
				// Only Hub holds the app's secret, so nothing here can check a
				// webhook Hub didn't.
				if (source === 'webhook') return '';
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('judgeme', 'managed');
				return resolveManagedAccessToken(ctx, 'judgeme');
			}
			if (authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('judgeme', 'oauth_2');
				const { keys } = ctx;
				if (source === 'webhook') {
					// Judge.me signs an app's webhooks with the app's secret.
					const secret = await tryGetStoredKey(
						async () =>
							(await keys.get_integration_credentials()).client_secret,
					);
					if (!secret)
						throw new AuthMissingError('judgeme', 'webhook_signature');
					return secret;
				}
				return getOAuthAccessToken(ctx, {
					plugin: 'judgeme',
					tokenUrl: JUDGEME_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			const keys =
				ctx.authType === 'oauth_2' || ctx.authType === 'managed'
					? undefined
					: ctx.keys;
			if (source === 'webhook') {
				const signingKey =
					(!ctx.tenantId || ctx.tenantId === 'default'
						? options.key || undefined
						: undefined) ??
					(await tryGetStoredKey(async () => keys?.get_api_key()));
				if (!signingKey)
					throw new AuthMissingError('judgeme', 'webhook_signature');
				return signingKey;
			}
			if (isDefaultTenant && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveJudgeMeTarget({
					key: options.key,
					options,
					keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(async () => keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('judgeme', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkJudgeMeStoredPairing(localOptions, keys);
			await resolveJudgeMeTarget({ key: storedKey, options, keys });
			return storedKey;
		},
	} satisfies InternalJudgeMePlugin;
}

export {
	createJudgeMeOperation,
	getJudgeMeInputSchema,
	getJudgeMeOutputSchema,
	JUDGEME_OPERATION_IDS,
} from './endpoints';
export type {
	JudgeMeEndpointInputs,
	JudgeMeEndpointOutputs,
	JudgeMeJsonValue,
	JudgeMeOperationId,
} from './endpoints/types';
export {
	JudgeMeEndpointInputSchemas,
	JudgeMeEndpointOutputSchemas,
} from './endpoints/types';
