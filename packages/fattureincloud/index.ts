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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { FattureincloudSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const fattureincloudAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api-v2.fattureincloud.it/oauth/token';
const defaultAuthType = 'oauth_2' as const;
export type FattureincloudPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** The https address your webhook subscription sends to. */
	webhookSecret?: string;
	webhookHooks?: FattureincloudPlugin<FattureincloudPluginOptions>['webhookHooks'];
	hooks?: FattureincloudPlugin<FattureincloudPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FattureincloudContext = CorsairPluginContext<
	typeof FattureincloudSchema,
	FattureincloudPluginOptions,
	undefined,
	typeof fattureincloudAuthConfig
>;
export type FattureincloudBoundEndpoints = BindEndpoints<typeof endpoints>;

export type FattureincloudPlugin<T extends FattureincloudPluginOptions> =
	CorsairPlugin<
		'fattureincloud',
		typeof FattureincloudSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof fattureincloudAuthConfig
	>;

export { endpointSchemas as fattureincloudEndpointSchemas };

export function fattureincloud<const T extends FattureincloudPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: FattureincloudPluginOptions &
		T = {} as FattureincloudPluginOptions & T,
): FattureincloudPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fattureincloud',
		authConfig: fattureincloudAuthConfig,
		oauthConfig: {
			providerName: 'Fatture in Cloud',
			authUrl: 'https://api-v2.fattureincloud.it/oauth/authorize',
			tokenUrl: 'https://api-v2.fattureincloud.it/oauth/token',
			scopes: [
				'entity.clients:a',
				'entity.suppliers:a',
				'products:a',
				'issued_documents.invoices:a',
				'issued_documents.credit_notes:a',
				'issued_documents.receipts:a',
				'issued_documents.orders:a',
				'issued_documents.quotes:a',
				'issued_documents.proformas:a',
				'issued_documents.delivery_notes:a',
				'issued_documents.work_reports:a',
				'issued_documents.supplier_orders:a',
				'issued_documents.self_invoices:a',
				'received_documents:a',
				'stock:a',
				'receipts:a',
				'taxes:a',
				'archive:a',
				'cashbook:a',
				'settings:a',
				'emails:r',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: FattureincloudSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
			ctx: KeyBuilderContext<
				FattureincloudPluginOptions,
				typeof fattureincloudAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				// Hub checks the deliveries of a one-click sign-in itself.
				if (ctx.authType === 'managed' || options.authType === 'managed')
					return '';
				let saved: string | null | undefined;
				try {
					saved = await ctx.keys?.get_webhook_signature?.();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
				return (
					saved ??
					(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('fattureincloud', 'managed');
				return resolveManagedAccessToken(ctx, 'fattureincloud');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('fattureincloud', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'fattureincloud',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('fattureincloud', 'oauth_2');
		},
	};
}
