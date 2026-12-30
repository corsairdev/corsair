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
	RevokeAccountContext,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	convexEndpointMeta,
	convexEndpointSchemas,
	convexEndpointsNested,
} from './endpoints';
import type {
	ConvexEndpointInputs,
	ConvexEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { deleteConvexToken } from './revoke';
import { ConvexSchema } from './schema';

export type ConvexPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * Plugin-wide credential sent as `Authorization: Bearer <key>` for Management
	 * API operations. This must be a Convex personal/team access token — Convex
	 * does not accept deploy keys as bearer credentials for the Management API,
	 * so an `api_key` connection should store an access token.
	 * Deployment-scoped operations send `Authorization: Convex <key>`: a deploy
	 * key from the `deployKey` input or the connection's `deploy_key`, and
	 * without one, this token.
	 * `managed` ignores it: a sign-in never uses someone else's token.
	 */
	key?: string;
	/**
	 * Deployment name (e.g. `acoustic-panther-728`) used to build the
	 * deployment-scoped REST API base URL (`https://<deployment>.convex.cloud`).
	 * Also resolvable per-account via the `subdomain` auth field.
	 */
	subdomain?: string;
	hooks?: InternalConvexPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof convexEndpointsNested>;
};

const defaultAuthType: AuthTypes = 'api_key' as const;

const CONVEX_OAUTH_AUTH_URL =
	'https://dashboard.convex.dev/oauth/authorize/team';
const CONVEX_OAUTH_TOKEN_URL = 'https://api.convex.dev/oauth/token';

/**
 * `managed`: people sign in through Corsair Hub, which holds the Convex OAuth
 * app. `oauth_2`: the same sign-in with your own Convex OAuth app. Both give a
 * team access token with no expiry and no refresh token.
 */
export const convexAuthConfig = {
	api_key: {
		account: ['subdomain', 'deploy_key'] as const,
	},
	oauth_2: {
		account: ['subdomain', 'deploy_key'] as const,
	},
	managed: {},
} as const satisfies PluginAuthConfig;

export type ConvexContext = CorsairPluginContext<
	typeof ConvexSchema,
	ConvexPluginOptions,
	undefined,
	typeof convexAuthConfig
>;

export type ConvexKeyBuilderContext = KeyBuilderContext<
	ConvexPluginOptions,
	typeof convexAuthConfig
>;

export type ConvexBoundEndpoints = BindEndpoints<typeof convexEndpointsNested>;

type ConvexEndpoint<K extends keyof ConvexEndpointOutputs> = CorsairEndpoint<
	ConvexContext,
	ConvexEndpointInputs[K],
	ConvexEndpointOutputs[K]
>;

/**
 * Explicit endpoint types keyed by operation name (not `typeof
 * convexEndpointsNested`) so handler files can reference them without
 * creating a circular type reference.
 */
export type ConvexEndpoints = {
	projectsList: ConvexEndpoint<'projectsList'>;
	projectGetById: ConvexEndpoint<'projectGetById'>;
	projectGetBySlug: ConvexEndpoint<'projectGetBySlug'>;
	projectCreate: ConvexEndpoint<'projectCreate'>;
	projectDelete: ConvexEndpoint<'projectDelete'>;
	deploymentsList: ConvexEndpoint<'deploymentsList'>;
	deploymentGet: ConvexEndpoint<'deploymentGet'>;
	deploymentCreate: ConvexEndpoint<'deploymentCreate'>;
	deploymentUpdate: ConvexEndpoint<'deploymentUpdate'>;
	deploymentDelete: ConvexEndpoint<'deploymentDelete'>;
	deployKeyCreate: ConvexEndpoint<'deployKeyCreate'>;
	deployKeysList: ConvexEndpoint<'deployKeysList'>;
	customDomainDelete: ConvexEndpoint<'customDomainDelete'>;
	tokenDetails: ConvexEndpoint<'tokenDetails'>;
	deploymentClassesList: ConvexEndpoint<'deploymentClassesList'>;
	deploymentRegionsList: ConvexEndpoint<'deploymentRegionsList'>;
	executeQueryBatch: ConvexEndpoint<'executeQueryBatch'>;
	queryTimestamp: ConvexEndpoint<'queryTimestamp'>;
	logStreamsList: ConvexEndpoint<'logStreamsList'>;
};
export type BaseConvexPlugin<T extends ConvexPluginOptions> = CorsairPlugin<
	'convex',
	typeof ConvexSchema,
	typeof convexEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType,
	typeof convexAuthConfig
>;

export type InternalConvexPlugin = BaseConvexPlugin<ConvexPluginOptions>;

export type ExternalConvexPlugin<T extends ConvexPluginOptions> =
	BaseConvexPlugin<T>;

export function convex<const T extends ConvexPluginOptions>(
	// Safe: every field of ConvexPluginOptions is optional, so {} is a valid value.
	// A narrower type is not practical because T is the caller's literal options type.
	incomingOptions: ConvexPluginOptions & T = {} as ConvexPluginOptions & T,
): ExternalConvexPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'convex',
		schema: ConvexSchema,
		options: options,
		authConfig: convexAuthConfig,
		oauthConfig: {
			providerName: 'Convex',
			authUrl: CONVEX_OAUTH_AUTH_URL,
			tokenUrl: CONVEX_OAUTH_TOKEN_URL,
			// Convex has no scopes: the person picks the team on its page.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		// Hub's sign-in made this token and it never expires, so a disconnect
		// deletes it. An `oauth_2` token may be one the person stored by hand and
		// uses elsewhere, and nothing records which, so it stays.
		revokeAccount: async (ctx: RevokeAccountContext, { signal }) =>
			options.authType === 'managed'
				? deleteConvexToken(ctx.key, signal)
				: 'noToken',
		hooks: options.hooks,
		endpoints: convexEndpointsNested,
		webhooks: {},
		endpointMeta: convexEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof convexEndpointsNested
		>,
		endpointSchemas:
			convexEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof convexEndpointsNested
			>,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		// NOTE: `ctx.key` is the Management API credential (`Bearer <key>`).
		// Deployment-scoped operations send `Convex <key>`: a deploy key supplied
		// per call via `deployKey` or stored on the connection as `deploy_key`,
		// and without one, `ctx.key`. A connection
		// that only has a deploy key (no access token) resolves to an empty
		// placeholder so the binding succeeds and deployment-scoped operations
		// can run; Management operations then fail with a clear error in the
		// request client instead of sending the deploy key as a bearer token.
		keyBuilder: async (ctx: ConvexKeyBuilderContext, source) => {
			// Corsair's Convex app issued the token. A missing connection never
			// falls back to the key option, which is someone's own token.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (source !== 'endpoint' || ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('convex', 'managed');
				try {
					return await resolveManagedAccessToken(ctx, 'convex');
				} catch (error) {
					// The account has no encryption key until someone connects it.
					if (error instanceof Error && /no dek found/i.test(error.message))
						throw new AuthMissingError('convex', 'managed');
					throw error;
				}
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const apiKey = await ctx.keys.get_api_key();
				if (apiKey) {
					return apiKey;
				}
				if (await ctx.keys.get_deploy_key()) {
					// Deploy-key-only connection: no bearer credential.
					return '';
				}
				throw new AuthMissingError('convex', 'api_key');
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				const token = await ctx.keys.get_access_token();
				if (token) {
					return token;
				}
				if (await ctx.keys.get_deploy_key()) {
					// Deploy-key-only connection: no bearer credential.
					return '';
				}
				throw new AuthMissingError('convex', 'oauth_2');
			}

			throw new AuthMissingError('convex', ctx.authType);
		},
	} satisfies InternalConvexPlugin;
}

export type {
	ConvexEndpointInputs,
	ConvexEndpointOutputs,
} from './endpoints/types';

export { convexEndpointSchemas, convexEndpointsNested };
