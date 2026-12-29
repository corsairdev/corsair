import type {
	BindEndpoints,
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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	patreonEndpointMeta,
	patreonEndpointSchemas,
	patreonEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PatreonSchema } from './schema';
import {
	authenticatedHooks,
	matches,
	patreonWebhookContract,
	schemas,
	webhooks,
} from './webhooks';

export const patreonAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.patreon.com/api/oauth2/token';
export const patreonScopes = [
	'identity',
	'identity[email]',
	'identity.memberships',
	'campaigns',
	'campaigns.members',
	'campaigns.members[email]',
	'campaigns.members.address',
	'campaigns.posts',
	'w:campaigns.webhook',
] as const;
type Scope =
	| (typeof patreonScopes)[number]
	| 'campaigns.lives'
	| 'w:campaigns.lives';

export type PatreonPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A creator's access token. */
	key?: string;
	webhookSecret?: string;
	/** Scopes for your own client's consent page, e.g. with early access to Live. Hub sets the managed scopes. */
	scopes?: readonly Scope[];
	webhookHooks?: PatreonPlugin<PatreonPluginOptions>['webhookHooks'];
	hooks?: PatreonPlugin<PatreonPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof patreonEndpoints>;
};

export type PatreonContext = CorsairPluginContext<
	typeof PatreonSchema,
	PatreonPluginOptions,
	undefined,
	typeof patreonAuthConfig
>;
export type PatreonBoundEndpoints = BindEndpoints<typeof patreonEndpoints>;
export type PatreonPlugin<T extends PatreonPluginOptions> = CorsairPlugin<
	'patreon',
	typeof PatreonSchema,
	typeof patreonEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof patreonAuthConfig
>;
export { patreonEndpointSchemas, patreonWebhookContract };
export {
	patreonEndpointInputSchemas,
	patreonEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function patreon<const T extends PatreonPluginOptions>(
	incoming: PatreonPluginOptions & T = {} as PatreonPluginOptions & T,
): PatreonPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'patreon',
		authConfig: patreonAuthConfig,
		oauthConfig: {
			providerName: 'Patreon',
			authUrl: 'https://www.patreon.com/oauth2/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [
				...(options.authType === 'managed'
					? patreonScopes
					: (options.scopes ?? patreonScopes)),
			],
		},
		schema: PatreonSchema,
		options,
		hooks: options.hooks,
		endpoints: patreonEndpoints,
		webhooks,
		webhookSchemas: schemas satisfies RequiredPluginWebhookSchemas<
			typeof webhooks
		>,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta: patreonEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof patreonEndpoints
		>,
		endpointSchemas:
			patreonEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof patreonEndpoints
			>,
		pluginWebhookMatcher: matches,
		webhookContract: patreonWebhookContract,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<PatreonPluginOptions, typeof patreonAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError('patreon', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (ctx.meteredOperationId?.startsWith('lives.'))
					throw new Error(
						"Corsair's Patreon client has no early access to Live. Connect your own client (authType 'oauth_2') to use these calls.",
					);
				if (!ctx.keys) throw new AuthMissingError('patreon', 'managed');
				return resolveManagedAccessToken(ctx, 'patreon');
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('patreon', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'patreon',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// A sign-in never falls back to a key from the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('patreon', options.authType);
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('patreon', 'api_key');
			return key;
		},
	};
}
