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
import {
	jiraservicemanagementEndpointMeta,
	jiraservicemanagementEndpointSchemas,
	jiraservicemanagementEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { JiraServiceManagementSchema } from './schema';
import {
	authenticatedHooks,
	jiraservicemanagementWebhookContract,
	matches,
	schemas,
	webhooks,
} from './webhooks';

export const jiraservicemanagementAuthConfig = {
	oauth_2: { account: ['cloud_id'] },
} as const satisfies PluginAuthConfig;

const tokenUrl = 'https://auth.atlassian.com/oauth/token';
export const jiraservicemanagementScopes = [
	'read:servicedesk-request',
	'write:servicedesk-request',
	'manage:servicedesk-customer',
	'read:jira-work',
	'offline_access',
] as const;
export type JiraServiceManagementPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	cloudId?: string;
	scopes?: readonly (typeof jiraservicemanagementScopes)[number][];
	webhookSecret?: string;
	webhookHooks?: JiraServiceManagementPlugin<JiraServiceManagementPluginOptions>['webhookHooks'];
	hooks?: JiraServiceManagementPlugin<JiraServiceManagementPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jiraservicemanagementEndpoints>;
};

export type JiraServiceManagementContext = CorsairPluginContext<
	typeof JiraServiceManagementSchema,
	JiraServiceManagementPluginOptions,
	undefined,
	typeof jiraservicemanagementAuthConfig
>;
export type JiraServiceManagementBoundEndpoints = BindEndpoints<
	typeof jiraservicemanagementEndpoints
>;
export type JiraServiceManagementPlugin<
	T extends JiraServiceManagementPluginOptions,
> = CorsairPlugin<
	'jiraservicemanagement',
	typeof JiraServiceManagementSchema,
	typeof jiraservicemanagementEndpoints,
	typeof webhooks,
	T,
	'oauth_2',
	typeof jiraservicemanagementAuthConfig
>;
export {
	jiraservicemanagementEndpointSchemas,
	jiraservicemanagementWebhookContract,
};
export {
	jiraservicemanagementEndpointInputSchemas,
	jiraservicemanagementEndpointOutputSchemas,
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

export function jiraservicemanagement<
	const T extends JiraServiceManagementPluginOptions,
>(
	incoming: JiraServiceManagementPluginOptions &
		T = {} as JiraServiceManagementPluginOptions & T,
): JiraServiceManagementPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'jiraservicemanagement',
		authConfig: jiraservicemanagementAuthConfig,
		oauthConfig: {
			providerName: 'Jira Service Management',
			authUrl: 'https://auth.atlassian.com/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [...(options.scopes ?? jiraservicemanagementScopes)],
			authParams: { audience: 'api.atlassian.com', prompt: 'consent' },
		},
		schema: JiraServiceManagementSchema,
		options,
		hooks: options.hooks,
		endpoints: jiraservicemanagementEndpoints,
		webhooks,
		webhookSchemas: schemas satisfies RequiredPluginWebhookSchemas<
			typeof webhooks
		>,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		endpointMeta:
			jiraservicemanagementEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof jiraservicemanagementEndpoints
			>,
		endpointSchemas:
			jiraservicemanagementEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof jiraservicemanagementEndpoints
			>,
		pluginWebhookMatcher: matches,
		webhookContract: jiraservicemanagementWebhookContract,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				JiraServiceManagementPluginOptions,
				typeof jiraservicemanagementAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature())) ??
					(fallback ? options.webhookSecret : undefined);
				if (!secret?.trim())
					throw new AuthMissingError(
						'jiraservicemanagement',
						'webhook_signature',
					);
				return secret;
			}
			if (source !== 'endpoint') return '';

			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('jiraservicemanagement', 'oauth_2');
			const readSite = async () =>
				(await stored(() => ctx.keys.get_cloud_id())) ??
				(fallback ? options.cloudId : undefined);
			const cloudId = await readSite();
			// Concurrent getters on the SDK key manager share one account read.
			// Check the exact site and token pair before dispatch or a 401 retry.
			const assertCurrent = async (expectedToken?: string) => {
				const [site, access] = await Promise.all([
					readSite(),
					ctx.keys.get_access_token(),
				]);
				if (
					site !== cloudId ||
					(expectedToken !== undefined && access !== expectedToken)
				)
					throw new Error(
						'Jira Service Management connection changed. Retry with the current account.',
					);
			};
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'jiraservicemanagement',
				tokenUrl,
				bodyFormat: 'json',
			});
			await assertCurrent(token);
			const refreshContext = ctx as { _refreshAuth?: () => Promise<string> };
			const refresh = refreshContext._refreshAuth;
			if (refresh) {
				// Grant-aware SDKs validate the original grant and can recognize a
				// concurrent rotation. Older SDKs cannot distinguish it from a reconnect.
				const keys = ctx.keys;
				const guarded =
					'saveManagedTokens' in keys &&
					typeof keys.saveManagedTokens === 'function' &&
					(('getByoRefreshContext' in keys &&
						typeof keys.getByoRefreshContext === 'function') ||
						('claimOAuthRefresh' in keys &&
							typeof keys.claimOAuthRefresh === 'function'));
				refreshContext._refreshAuth = async () => {
					await assertCurrent(guarded ? undefined : token);
					const fresh = await refresh();
					await assertCurrent(fresh);
					return JSON.stringify({ token: fresh, cloudId });
				};
			}
			return JSON.stringify({ token, cloudId });
		},
	};
}
