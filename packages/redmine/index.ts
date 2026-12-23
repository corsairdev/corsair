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
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { serverRoot } from './client';
import {
	redmineEndpointMeta,
	redmineEndpointSchemas,
	redmineEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RedmineSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const redmineAuthConfig = {
	api_key: { account: ['server'] },
	oauth_2: { account: ['server'] },
	managed: { account: ['server'] },
} as const satisfies PluginAuthConfig;
export type RedminePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	server?: string;
	scopes?: string[];
	hooks?: RedminePlugin<RedminePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof redmineEndpoints>;
};

export type RedmineContext = CorsairPluginContext<
	typeof RedmineSchema,
	RedminePluginOptions,
	undefined,
	typeof redmineAuthConfig
>;
export type RedmineBoundEndpoints = BindEndpoints<typeof redmineEndpoints>;

export type RedminePlugin<T extends RedminePluginOptions> = CorsairPlugin<
	'redmine',
	typeof RedmineSchema,
	typeof redmineEndpoints,
	{},
	T,
	'api_key',
	typeof redmineAuthConfig
>;

export { redmineEndpointSchemas };

export function redmine<const T extends RedminePluginOptions>(
	incoming: RedminePluginOptions & T = {} as RedminePluginOptions & T,
): RedminePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'redmine',
		authConfig: redmineAuthConfig,
		oauthConfig: options.server
			? {
					providerName: 'Redmine',
					authUrl: serverRoot(options.server) + '/oauth/authorize',
					tokenUrl: serverRoot(options.server) + '/oauth/token',
					tokenAuthMethod: 'body',
					requiresRegisteredRedirect: true,
					scopes: options.scopes ?? [
						'view_project',
						'search_project',
						'add_project',
						'edit_project',
						'close_project',
						'delete_project',
						'select_project_publicity',
						'select_project_modules',
						'view_members',
						'manage_members',
						'manage_versions',
						'add_subprojects',
						'view_issues',
						'add_issues',
						'edit_issues',
						'manage_issue_relations',
						'manage_subtasks',
						'set_issues_private',
						'add_issue_notes',
						'edit_issue_notes',
						'view_private_notes',
						'set_notes_private',
						'delete_issues',
						'view_issue_watchers',
						'add_issue_watchers',
						'delete_issue_watchers',
						'manage_categories',
						'view_time_entries',
						'log_time',
						'edit_time_entries',
						'log_time_for_other_users',
						'view_news',
						'manage_news',
						'view_files',
						'manage_files',
						'view_wiki_pages',
						'view_wiki_edits',
						'edit_wiki_pages',
						'delete_wiki_pages',
						'manage_related_issues',
						'admin',
					],
				}
			: undefined,
		schema: RedmineSchema,
		options,
		hooks: options.hooks,
		endpoints: redmineEndpoints,
		webhooks: {},
		endpointMeta: redmineEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof redmineEndpoints
		>,
		endpointSchemas: redmineEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<RedminePluginOptions, typeof redmineAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType !== (ctx.authType ?? 'api_key'))
				throw new AuthMissingError('redmine', options.authType);
			const fallback =
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				ctx.authType !== 'managed';
			const host =
				(await stored(() => ctx.keys?.get_server?.())) ??
				(fallback ? options.server : undefined);
			if (!host) throw new AuthMissingError('redmine', 'server');
			const server = serverRoot(host);
			const pack = (token: string, oauth = true) =>
				JSON.stringify({ server, token, oauth });
			if (!ctx.authType || ctx.authType === 'api_key') {
				const token =
					(await stored(() => ctx.keys?.get_api_key?.())) ??
					(fallback ? options.key : undefined);
				if (!token || /[^!-~]/.test(token))
					throw new AuthMissingError('redmine', 'api_key');
				return pack(token, false);
			}
			if (!ctx.keys) throw new AuthMissingError('redmine', 'oauth_2');
			if (
				ctx.authType === 'oauth_2' &&
				(!options.server || serverRoot(options.server) !== server)
			)
				throw new AuthMissingError('redmine', 'server');
			const token =
				ctx.authType === 'managed'
					? await resolveManagedAccessToken(ctx, 'redmine')
					: await getOAuthAccessToken(ctx, {
							plugin: 'redmine',
							tokenUrl: server + '/oauth/token',
							tokenAuthMethod: 'body',
						});
			const retry = ctx as { _refreshAuth?: () => Promise<string> };
			const refresh = retry._refreshAuth;
			if (refresh) retry._refreshAuth = async () => pack(await refresh());
			return pack(token);
		},
	};
}

export {
	redmineEndpointInputSchemas,
	redmineEndpointOutputSchemas,
} from './endpoints/types';
