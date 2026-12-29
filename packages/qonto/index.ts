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
import { QontoSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const qontoAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const oauthConfig = {
	providerName: 'Qonto',
	authUrl: 'https://oauth.qonto.com/oauth2/auth',
	tokenUrl: 'https://oauth.qonto.com/oauth2/token',
	scopes: [
		'offline_access',
		'organization.read',
		'membership.read',
		'user_organization.read',
		'subscription.read',
		'team.read',
		'attachment.read',
		'attachment.write',
		'client.read',
		'client.write',
		'client_invoices.read',
		'client_invoice.write',
		'einvoicing.read',
		'product.read',
		'product.write',
		'supplier_invoice.read',
		'supplier_invoice.write',
		'cash_flow_category.read',
		'cash_flow_category.write',
		'payment_link.read',
		'payment_link.write',
		'request_transfers.write',
		'card.read',
		'terminal.read',
		'sepa_direct_debit.read',
		'webhook',
	],
	requiresRegisteredRedirect: true,
	tokenAuthMethod: 'body',
} as const;
const tokenUrl = 'https://oauth.qonto.com/oauth2/token';
const defaultAuthType = 'oauth_2' as const;
export type QontoPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	/** The secret that webhookSubscriptions.create returns. */
	webhookSecret?: string;
	webhookHooks?: QontoPlugin<QontoPluginOptions>['webhookHooks'];
	/** Scopes to ask for besides the standard ones, such as payment.write. Your Qonto app needs them too. */
	extraScopes?: readonly string[];
	hooks?: QontoPlugin<QontoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type QontoContext = CorsairPluginContext<
	typeof QontoSchema,
	QontoPluginOptions,
	undefined,
	typeof qontoAuthConfig
>;
export type QontoBoundEndpoints = BindEndpoints<typeof endpoints>;

export type QontoPlugin<T extends QontoPluginOptions> = CorsairPlugin<
	'qonto',
	typeof QontoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof qontoAuthConfig
>;

export { endpointSchemas as qontoEndpointSchemas };

export function qonto<const T extends QontoPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: QontoPluginOptions & T = {} as QontoPluginOptions & T,
): QontoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'qonto',
		authConfig: qontoAuthConfig,
		oauthConfig: {
			...oauthConfig,
			scopes: [
				...new Set([...oauthConfig.scopes, ...(options.extraScopes ?? [])]),
			],
		},
		schema: QontoSchema,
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
			ctx: KeyBuilderContext<QontoPluginOptions, typeof qontoAuthConfig>,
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
					throw new AuthMissingError('qonto', 'managed');
				return resolveManagedAccessToken(ctx, 'qonto');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('qonto', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'qonto',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('qonto', 'oauth_2');
		},
	};
}
