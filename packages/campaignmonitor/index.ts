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
} from 'corsair/core';
import {
	AuthMissingError,
	getOAuthAccessToken,
	ReconnectRequiredError,
} from 'corsair/core';
import {
	campaignmonitorEndpointMeta,
	campaignmonitorEndpointSchemas,
	campaignmonitorEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CampaignMonitorSchema } from './schema';
export const campaignmonitorAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.createsend.com/oauth/token';
export const campaignmonitorScopes = [
	'ViewReports',
	'ViewSubscribersInReports',
	'Automation',
	'ManageLists',
	'ImportSubscribers',
	'CreateCampaigns',
	'SendCampaigns',
	'ManageTemplates',
	'AdministerAccount',
] as const;
type Scope = (typeof campaignmonitorScopes)[number];
export type CampaignMonitorPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	scopes?: readonly [Scope, ...Scope[]];
	hooks?: CampaignMonitorPlugin<CampaignMonitorPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof campaignmonitorEndpoints>;
};
function config(options: CampaignMonitorPluginOptions) {
	// Core joins entries with spaces. Campaign Monitor uses a single comma-separated list.
	return {
		providerName: 'Campaign Monitor',
		authUrl: 'https://api.createsend.com/oauth',
		authParams: { type: 'web_server' },
		tokenUrl,
		tokenAuthMethod: 'body' as const,
		requiresRegisteredRedirect: true,
		scopes: [(options.scopes ?? ['ViewReports']).join(',')],
	};
}

export type CampaignMonitorContext = CorsairPluginContext<
	typeof CampaignMonitorSchema,
	CampaignMonitorPluginOptions,
	undefined,
	typeof campaignmonitorAuthConfig
>;
export type CampaignMonitorBoundEndpoints = BindEndpoints<
	typeof campaignmonitorEndpoints
>;
export type CampaignMonitorPlugin<T extends CampaignMonitorPluginOptions> =
	CorsairPlugin<
		'campaignmonitor',
		typeof CampaignMonitorSchema,
		typeof campaignmonitorEndpoints,
		{},
		T,
		'api_key',
		typeof campaignmonitorAuthConfig
	>;
export { campaignmonitorEndpointSchemas };
export {
	campaignmonitorEndpointInputSchemas,
	campaignmonitorEndpointOutputSchemas,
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

export function campaignmonitor<const T extends CampaignMonitorPluginOptions>(
	incoming: CampaignMonitorPluginOptions &
		T = {} as CampaignMonitorPluginOptions & T,
): CampaignMonitorPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'campaignmonitor',
		authConfig: campaignmonitorAuthConfig,
		oauthConfig: config(options),
		schema: CampaignMonitorSchema,
		options,
		hooks: options.hooks,
		endpoints: campaignmonitorEndpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		endpointMeta:
			campaignmonitorEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof campaignmonitorEndpoints
			>,
		endpointSchemas:
			campaignmonitorEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof campaignmonitorEndpoints
			>,

		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				CampaignMonitorPluginOptions,
				typeof campaignmonitorAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('campaignmonitor', 'oauth_2');
				// A refresh can reject with any provider or Hub error. Core needs
				// Hub's scoped reconnect details, but not its free-form message.
				const sanitize = (err: unknown): never => {
					if (err instanceof AuthMissingError) throw err;
					if (err instanceof ReconnectRequiredError) {
						throw new ReconnectRequiredError({
							connectUrl: err.connectUrl,
							plugin: err.plugin,
							tenantId: err.tenantId,
							reason: err.reason,
						});
					}
					throw new Error('Campaign Monitor OAuth refresh failed');
				};
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'campaignmonitor',
					tokenUrl,
					tokenAuthMethod: 'body',
				}).catch(sanitize);
				// Refresh failures may carry the provider's error code or JSON parser excerpts.
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const force = retry._refreshAuth;
				if (force) retry._refreshAuth = () => force().catch(sanitize);
				return token;
			}
			if (options.authType === 'oauth_2')
				throw new AuthMissingError('campaignmonitor', 'oauth_2');
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || !/^[!-9;-~]+$/.test(key))
				throw new AuthMissingError('campaignmonitor', 'api_key');
			return 'Basic ' + Buffer.from(key + ':').toString('base64');
		},
	};
}
