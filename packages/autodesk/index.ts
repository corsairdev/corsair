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
import {
	autodeskEndpointSchemas,
	autodeskEndpointsNested,
	autodeskEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AutodeskEndpointInputs,
	AutodeskEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AutodeskSchema } from './schema';
import type { AutodeskWebhookHooks } from './webhooks';
import {
	autodeskWebhookSchemas,
	autodeskWebhooks,
	matchAutodeskTenant,
	matchAutodeskWebhook,
} from './webhooks';

export type AutodeskPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** An Autodesk Platform Services bearer token. */
	key?: string;
	hooks?: InternalAutodeskPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	webhookHooks?: AutodeskWebhookHooks;

	permissions?: PluginPermissionsConfig<typeof autodeskEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const autodeskAuthConfig = {
	api_key: { account: ['webhook_account', 'webhook_secret'] },
	oauth_2: { account: ['webhook_account', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type AutodeskContext = CorsairPluginContext<
	typeof AutodeskSchema,
	AutodeskPluginOptions,
	undefined,
	typeof autodeskAuthConfig
>;

export type AutodeskKeyBuilderContext = KeyBuilderContext<
	AutodeskPluginOptions,
	typeof autodeskAuthConfig
>;

export type AutodeskBoundEndpoints = BindEndpoints<
	typeof autodeskEndpointsNested
>;

export type AutodeskEndpoints = {
	[Id in keyof AutodeskEndpointOutputs]: CorsairEndpoint<
		AutodeskContext,
		AutodeskEndpointInputs[Id],
		AutodeskEndpointOutputs[Id]
	>;
};

export { autodeskEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const autodeskEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof autodeskEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAutodeskPlugin<T extends AutodeskPluginOptions> = CorsairPlugin<
	'autodesk',
	typeof AutodeskSchema,
	typeof autodeskEndpointsNested,
	typeof autodeskWebhooks,
	T,
	typeof defaultAuthType,
	typeof autodeskAuthConfig
>;

export type InternalAutodeskPlugin = BaseAutodeskPlugin<AutodeskPluginOptions>;

export type ExternalAutodeskPlugin<T extends AutodeskPluginOptions> =
	BaseAutodeskPlugin<T>;

export function autodesk<const T extends AutodeskPluginOptions>(
	// Safe: every AutodeskPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AutodeskPluginOptions & T = {} as AutodeskPluginOptions & T,
): ExternalAutodeskPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'autodesk',
		schema: AutodeskSchema,
		options: options,
		hooks: options.hooks,
		endpoints: autodeskEndpointsNested,
		webhooks: autodeskWebhooks,
		webhookSchemas: autodeskWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			data: {
				folderAdded: { after: options.webhookHooks.data?.folderAdded?.after },
				versionModified: {
					after: options.webhookHooks.data?.versionModified?.after,
				},
			},
		},
		authConfig: autodeskAuthConfig,
		oauthConfig: {
			providerName: 'Autodesk Platform Services',
			authUrl: 'https://developer.api.autodesk.com/authentication/v2/authorize',
			tokenUrl: 'https://developer.api.autodesk.com/authentication/v2/token',
			scopes: ['data:read', 'data:write', 'data:create', 'data:search'],
			tokenAuthMethod: 'basic',
		},
		endpointMeta: autodeskEndpointMeta,
		endpointSchemas: autodeskEndpointSchemas,
		pluginWebhookMatcher: matchAutodeskWebhook,
		pluginTenantWebhookMatcher: matchAutodeskTenant,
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
		keyBuilder: async (ctx: AutodeskKeyBuilderContext, source) => {
			if (source === 'webhook') {
				try {
					return (await ctx.keys.get_webhook_secret()) ?? '';
				} catch (error) {
					if (error instanceof Error && /no dek found/i.test(error.message))
						return '';
					throw error;
				}
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(
					ctx as Parameters<typeof getOAuthAccessToken>[0],
					{
						plugin: 'autodesk',
						tokenUrl:
							'https://developer.api.autodesk.com/authentication/v2/token',
						tokenAuthMethod: 'basic',
					},
				);
			}
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const token =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('autodesk', 'api_key');
			return token;
		},
	} satisfies InternalAutodeskPlugin;
}

export {
	AUTODESK_OPERATION_IDS,
	createAutodeskOperation,
	getAutodeskInputSchema,
	getAutodeskOutputSchema,
} from './endpoints';
export type {
	AutodeskEndpointInputs,
	AutodeskEndpointOutputs,
	AutodeskJsonValue,
	AutodeskOperationId,
} from './endpoints/types';
export {
	AutodeskEndpointInputSchemas,
	AutodeskEndpointOutputSchemas,
} from './endpoints/types';
