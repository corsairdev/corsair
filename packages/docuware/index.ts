import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { cloudUrl, storedValue } from './client';
import {
	docuwareEndpointMeta,
	docuwareEndpointSchemas,
	docuwareEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocuWareSchema } from './schema';
import {
	docuwareWebhookSchemas,
	docuwareWebhooks,
	matchDocuWareTenant,
	matchDocuWareWebhook,
} from './webhooks';

export const docuwareAuthConfig = {
	oauth_2: {
		account: [
			'api_origin',
			'oauth_token_url',
			'webhook_org_id',
			'webhook_secret',
		] as const,
	},
} as const satisfies PluginAuthConfig;

type WebhookHooks = NonNullable<
	NonNullable<
		DocuWarePlugin<DocuWarePluginOptions>['webhookHooks']
	>['documents']
>;

export type DocuWarePluginOptions = {
	authType?: 'oauth_2';
	/** Existing bearer access token for standalone calls. */
	key?: string;
	/** The DocuWare Cloud origin, without the /DocuWare/Platform prefix. */
	origin?: string;
	/** Authorization URL from the DocuWare App Registration. */
	authorizeUrl?: string;
	/** Token URL from the DocuWare App Registration. */
	tokenUrl?: string;
	webhookOrganizationId?: string;
	webhookSecret?: string;
	webhookHooks?: {
		documents?: {
			stored?: Pick<NonNullable<WebhookHooks['stored']>, 'after'> & {
				before?: never;
			};
			indexChanged?: Pick<
				NonNullable<WebhookHooks['indexChanged']>,
				'after'
			> & { before?: never };
		};
	};
	hooks?: DocuWarePlugin<DocuWarePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docuwareEndpoints>;
};

export type DocuWareContext = CorsairPluginContext<
	typeof DocuWareSchema,
	DocuWarePluginOptions,
	undefined,
	typeof docuwareAuthConfig
>;
export type DocuWareBoundEndpoints = BindEndpoints<typeof docuwareEndpoints>;

export type DocuWarePlugin<T extends DocuWarePluginOptions> = CorsairPlugin<
	'docuware',
	typeof DocuWareSchema,
	typeof docuwareEndpoints,
	typeof docuwareWebhooks,
	T,
	'oauth_2',
	typeof docuwareAuthConfig
>;

export { docuwareEndpointSchemas };

export function docuware<const T extends DocuWarePluginOptions>(
	incoming: DocuWarePluginOptions & T = {} as DocuWarePluginOptions & T,
): DocuWarePlugin<T> {
	const options = { ...incoming, authType: 'oauth_2' as const };
	const hooks = options.webhookHooks?.documents;
	if (
		hooks?.stored?.before !== undefined ||
		hooks?.indexChanged?.before !== undefined
	) {
		throw new Error('DocuWare webhook hooks support only after callbacks');
	}
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'docuware',
		authConfig: docuwareAuthConfig,
		schema: DocuWareSchema,
		options,
		oauthConfig:
			options.authorizeUrl && options.tokenUrl
				? {
						providerName: 'DocuWare',
						authUrl: cloudUrl(options.authorizeUrl, true),
						tokenUrl: cloudUrl(options.tokenUrl, true),
						scopes: [
							'docuware.platform',
							'dwprofile',
							'openid',
							'offline_access',
						],
						tokenAuthMethod: 'body',
						requiresRegisteredRedirect: true,
						pkce: true,
					}
				: undefined,
		hooks: options.hooks,
		endpoints: docuwareEndpoints,
		webhooks: docuwareWebhooks,
		webhookSchemas: docuwareWebhookSchemas,
		webhookHooks: options.webhookHooks?.documents && {
			documents: {
				stored: { after: options.webhookHooks.documents.stored?.after },
				indexChanged: {
					after: options.webhookHooks.documents.indexChanged?.after,
				},
			},
		},
		pluginTenantWebhookMatcher: matchDocuWareTenant,
		endpointMeta: docuwareEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docuwareEndpoints
		>,
		endpointSchemas: docuwareEndpointSchemas,
		pluginWebhookMatcher: matchDocuWareWebhook,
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
			ctx: KeyBuilderContext<DocuWarePluginOptions, typeof docuwareAuthConfig>,
			source,
		) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const stored = await storedValue(() =>
					ctx.keys?.get_webhook_secret?.(),
				);
				return stored || local?.webhookSecret || '';
			}
			const savedUrl = await storedValue(() =>
				ctx.keys?.get_oauth_token_url?.(),
			);
			const tokenUrl = savedUrl || options.tokenUrl;
			const savedToken = await storedValue(() =>
				ctx.keys?.get_access_token?.(),
			);
			const refresh = await storedValue(() => ctx.keys?.get_refresh_token?.());
			if (tokenUrl && ctx.keys && refresh) {
				return getOAuthAccessToken(ctx, {
					plugin: 'docuware',
					tokenUrl: cloudUrl(tokenUrl, true),
					tokenAuthMethod: 'body',
				});
			}
			const token = savedToken || local?.key;
			if (!token) throw new AuthMissingError('docuware', 'oauth_2');
			return token;
		},
	};
}

export {
	docuwareEndpointInputSchemas,
	docuwareEndpointOutputSchemas,
} from './endpoints/types';
