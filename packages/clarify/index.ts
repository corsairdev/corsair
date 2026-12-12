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
import { tryGetStoredKey } from './client';
import {
	clarifyEndpointSchemas,
	clarifyEndpointsNested,
	clarifyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ClarifyEndpointInputs,
	ClarifyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ClarifySchema } from './schema';
import type { ClarifyWorkflowHook } from './webhooks';
import {
	clarifyWebhookSchemas,
	clarifyWebhooks,
	matchClarifyTenant,
	matchClarifyWorkflow,
} from './webhooks';

const authOrigin = 'https://auth1.clarify.ai';
const tokenUrl = authOrigin + '/oauth2/token';
const accountSettings = ['workspace_slug', 'workflow_secret'] as const;

export type ClarifyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Create a Personal or Workspace API key in Clarify Settings, API Keys. */
	key?: string;
	/** The workspace slug shown in the Clarify URL. */
	workspace?: string;
	workflowSecret?: string;
	webhookHooks?: { workflows?: { received?: { after?: ClarifyWorkflowHook } } };
	/**
	 * Override the Clarify API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalClarifyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clarifyEndpointsNested>;
};

/** Workspace routing and workflow verification settings per connection. */
export const clarifyAuthConfig = {
	api_key: { account: accountSettings },
	oauth_2: { account: accountSettings },
} as const satisfies PluginAuthConfig;

export type ClarifyContext = CorsairPluginContext<
	typeof ClarifySchema,
	ClarifyPluginOptions,
	undefined,
	typeof clarifyAuthConfig
>;

export type ClarifyKeyBuilderContext = KeyBuilderContext<
	ClarifyPluginOptions,
	typeof clarifyAuthConfig
>;

export type ClarifyBoundEndpoints = BindEndpoints<
	typeof clarifyEndpointsNested
>;

export type ClarifyEndpoints = {
	[Id in keyof ClarifyEndpointOutputs]: CorsairEndpoint<
		ClarifyContext,
		ClarifyEndpointInputs[Id],
		ClarifyEndpointOutputs[Id]
	>;
};

export { clarifyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const clarifyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof clarifyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseClarifyPlugin<T extends ClarifyPluginOptions> = CorsairPlugin<
	'clarify',
	typeof ClarifySchema,
	typeof clarifyEndpointsNested,
	typeof clarifyWebhooks,
	T,
	typeof defaultAuthType,
	typeof clarifyAuthConfig
>;

export type InternalClarifyPlugin = BaseClarifyPlugin<ClarifyPluginOptions>;

export type ExternalClarifyPlugin<T extends ClarifyPluginOptions> =
	BaseClarifyPlugin<T>;

export function clarify<const T extends ClarifyPluginOptions>(
	// Safe: every ClarifyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ClarifyPluginOptions & T = {} as ClarifyPluginOptions & T,
): ExternalClarifyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'clarify',
		schema: ClarifySchema,
		options: options,
		hooks: options.hooks,
		endpoints: clarifyEndpointsNested,
		webhooks: clarifyWebhooks,
		webhookSchemas: clarifyWebhookSchemas,
		webhookHooks: options.webhookHooks?.workflows?.received?.after
			? {
					workflows: {
						received: { after: options.webhookHooks.workflows.received.after },
					},
				}
			: undefined,
		oauthConfig: {
			providerName: 'Clarify',
			authUrl: authOrigin + '/oauth2/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['openid', 'profile', 'email', 'offline_access'],
		},
		authConfig: clarifyAuthConfig,
		endpointMeta: clarifyEndpointMeta,
		endpointSchemas: clarifyEndpointSchemas,
		pluginWebhookMatcher: matchClarifyWorkflow,
		pluginTenantWebhookMatcher: matchClarifyTenant,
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
		keyBuilder: async (ctx: ClarifyKeyBuilderContext, source) => {
			const fallback = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				const [workspace, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys?.get_workspace_slug?.()),
					tryGetStoredKey(() => ctx.keys?.get_workflow_secret?.()),
				]);
				return JSON.stringify({
					workspace: workspace || fallback?.workspace,
					secret: secret || fallback?.workflowSecret,
				});
			}
			if (ctx.authType === 'oauth_2') {
				const storedAccess = await tryGetStoredKey(() =>
					ctx.keys?.get_access_token?.(),
				);
				const storedRefresh = await tryGetStoredKey(() =>
					ctx.keys?.get_refresh_token?.(),
				);
				if (ctx.keys && (storedAccess || storedRefresh)) {
					return getOAuthAccessToken(ctx, {
						plugin: 'clarify',
						tokenUrl,
						tokenAuthMethod: 'body',
					});
				}
			} else {
				const storedKey = await tryGetStoredKey(() =>
					ctx.keys?.get_api_key?.(),
				);
				if (storedKey) return storedKey;
			}
			if (fallback?.key) return fallback.key;
			throw new AuthMissingError('clarify', ctx.authType ?? 'api_key');
		},
	} satisfies InternalClarifyPlugin;
}

export {
	CLARIFY_OPERATION_IDS,
	createClarifyOperation,
	getClarifyInputSchema,
	getClarifyOutputSchema,
} from './endpoints';
export type {
	ClarifyEndpointInputs,
	ClarifyEndpointOutputs,
	ClarifyJsonValue,
	ClarifyOperationId,
} from './endpoints/types';
export {
	ClarifyEndpointInputSchemas,
	ClarifyEndpointOutputSchemas,
} from './endpoints/types';
