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
import type { Site24x7Region } from './auth';
import { site24x7Region, stored } from './auth';
import {
	site24x7EndpointMeta as generatedEndpointMeta,
	site24x7EndpointSchemas,
	site24x7EndpointsNested,
} from './endpoints/catalog';
import type {
	Site24x7EndpointInputs,
	Site24x7EndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Site24x7Schema } from './schema';
import {
	matchSite24x7Tenant,
	matchSite24x7Webhook,
	site24x7WebhookSchemas,
	site24x7Webhooks,
} from './webhooks';

export type Site24x7PluginOptions = {
	region?: Site24x7Region;
	authType?: PickAuth<'oauth_2'>;
	hooks?: InternalSite24x7Plugin['hooks'];
	webhookHooks?: InternalSite24x7Plugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof site24x7EndpointsNested>;
};

/** Site24x7 OAuth tokens and webhook settings are per account. */
export const site24x7AuthConfig = {
	oauth_2: { account: ['webhook_name', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type Site24x7Context = CorsairPluginContext<
	typeof Site24x7Schema,
	Site24x7PluginOptions,
	undefined,
	typeof site24x7AuthConfig
>;

export type Site24x7KeyBuilderContext = KeyBuilderContext<
	Site24x7PluginOptions,
	typeof site24x7AuthConfig
>;

export type Site24x7BoundEndpoints = BindEndpoints<
	typeof site24x7EndpointsNested
>;

export type Site24x7Endpoints = {
	[Id in keyof Site24x7EndpointOutputs]: CorsairEndpoint<
		Site24x7Context,
		Site24x7EndpointInputs[Id],
		Site24x7EndpointOutputs[Id]
	>;
};

export { site24x7EndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const site24x7EndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof site24x7EndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseSite24x7Plugin<T extends Site24x7PluginOptions> = CorsairPlugin<
	'site24x7',
	typeof Site24x7Schema,
	typeof site24x7EndpointsNested,
	typeof site24x7Webhooks,
	T,
	typeof defaultAuthType,
	typeof site24x7AuthConfig
>;

export type InternalSite24x7Plugin = BaseSite24x7Plugin<Site24x7PluginOptions>;

export type ExternalSite24x7Plugin<T extends Site24x7PluginOptions> =
	BaseSite24x7Plugin<T>;

export function site24x7<const T extends Site24x7PluginOptions>(
	// Safe: every Site24x7PluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Site24x7PluginOptions & T = {} as Site24x7PluginOptions & T,
): ExternalSite24x7Plugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const region = site24x7Region(options.region);
	return {
		id: 'site24x7',
		schema: Site24x7Schema,
		options: options,
		hooks: options.hooks,
		endpoints: site24x7EndpointsNested,
		webhooks: site24x7Webhooks,
		webhookSchemas: site24x7WebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: site24x7AuthConfig,
		oauthConfig: {
			providerName: 'Site24x7',
			authUrl: `${region.accounts}/oauth/v2/auth`,
			tokenUrl: `${region.accounts}/oauth/v2/token`,
			scopes: [
				'Site24x7.Admin.Read,Site24x7.Admin.Create,Site24x7.Admin.Update,Site24x7.Admin.Delete,Site24x7.Reports.Read,Site24x7.Operations.Read',
			],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: site24x7EndpointMeta,
		endpointSchemas: site24x7EndpointSchemas,
		pluginWebhookMatcher: matchSite24x7Webhook,
		pluginTenantWebhookMatcher: matchSite24x7Tenant,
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
		keyBuilder: async (ctx: Site24x7KeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await stored(ctx.keys?.get_webhook_secret);
				if (!secret) throw new AuthMissingError('site24x7', 'webhook_secret');
				return secret;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'site24x7',
				tokenUrl: `${region.accounts}/oauth/v2/token`,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalSite24x7Plugin;
}

export {
	createSite24x7Operation,
	getSite24x7InputSchema,
	getSite24x7OutputSchema,
	SITE24X7_OPERATION_IDS,
} from './endpoints';
export type {
	Site24x7EndpointInputs,
	Site24x7EndpointOutputs,
	Site24x7JsonValue,
	Site24x7OperationId,
} from './endpoints/types';
export {
	Site24x7EndpointInputSchemas,
	Site24x7EndpointOutputSchemas,
} from './endpoints/types';
