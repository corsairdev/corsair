import type {
	OAuth2IntegrationCredentials,
	OAuthConfig,
	TokenResponse,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';

const baseScope = 'https://api.ebay.com/oauth/api_scope';
const scopes = [
	baseScope,
	...[
		'commerce.notification.subscription',
		'sell.account',
		'sell.analytics.readonly',
		'commerce.identity.readonly',
		'sell.fulfillment',
		'sell.inventory',
		'sell.marketing',
		'sell.payment.dispute',
	].map((scope) => `${baseScope}/${scope}`),
];

export const ebayAccountFields = [
	'ebay_user_id',
	'ebay_destination_id',
] as const;
export type EbayRefundSigning = {
	/** Private PEM returned by the eBay Key Management API. */
	privateKey: string;
	/** Public key in JWE form returned alongside the private key. */
	publicKeyJwe: string;
};

export type EbayAuthOptions = {
	/** Application signing keypair used for EU and UK seller refunds. */
	refundSigning?: EbayRefundSigning;
	sandbox?: boolean;
	notificationEndpoint?: string;
	webhookSecret?: string;
	notificationClientId?: string;
	notificationClientSecret?: string;
};
export type EbayStoredKeys = object;

export function ebayOAuth(options: EbayAuthOptions): OAuthConfig {
	const environment = options.sandbox ? '.sandbox' : '';
	return {
		providerName: 'eBay',
		authUrl: `https://auth${environment}.ebay.com/oauth2/authorize`,
		tokenUrl: `https://api${environment}.ebay.com/identity/v1/oauth2/token`,
		tokenAuthMethod: 'basic',
		requiresRegisteredRedirect: true,
		scopes,
	};
}

export function resolveEbayTarget(
	ctx: { key: string; options: EbayAuthOptions },
	host?: string,
) {
	const gateway = host === 'apiz.ebay.com' ? 'apiz' : 'api';
	const environment = ctx.options.sandbox ? '.sandbox' : '';
	return {
		base: `https://${gateway}${environment}.ebay.com`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}

export async function getEbayApplicationToken(ctx: {
	options: EbayAuthOptions;
	keys?: object;
}): Promise<string> {
	const provided =
		ctx.options.notificationClientId && ctx.options.notificationClientSecret;
	const credentials = provided
		? {
				client_id: ctx.options.notificationClientId,
				client_secret: ctx.options.notificationClientSecret,
			}
		: ctx.keys && 'get_integration_credentials' in ctx.keys
			? await (
					ctx.keys
						.get_integration_credentials as () => Promise<OAuth2IntegrationCredentials>
				)()
			: {};
	if (!credentials.client_id || !credentials.client_secret) {
		throw new Error(
			'Configure eBay application credentials for notification verification',
		);
	}
	const options = {
		redirect: 'error',
		signal: AbortSignal.timeout(10_000),
	} as const;
	const oauth = await fetch(ebayOAuth(ctx.options).tokenUrl, {
		...options,
		method: 'POST',
		headers: {
			Authorization: `Basic ${Buffer.from(`${credentials.client_id}:${credentials.client_secret}`).toString('base64')}`,
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			scope: baseScope,
		}),
	});
	if (!oauth.ok)
		throw new Error(`eBay application authentication failed (${oauth.status})`);
	return z.object({ access_token: z.string().min(1) }).parse(await oauth.json())
		.access_token;
}

export async function resolveEbaySellerLink(
	options: EbayAuthOptions,
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	if (!tokens.access_token) return null;
	const environment = options.sandbox ? '.sandbox' : '';
	const response = await fetch(
		`https://apiz${environment}.ebay.com/commerce/identity/v1/user/`,
		{
			redirect: 'error',
			signal: AbortSignal.timeout(10_000),
			headers: { Authorization: `Bearer ${tokens.access_token}` },
		},
	);
	if (!response.ok) return null;
	const parsed = z
		.object({ userId: z.string().min(1) })
		.safeParse(await response.json());
	return parsed.success
		? { linkType: 'ebay_user_id', externalId: parsed.data.userId }
		: null;
}
