import type { OAuthConfig } from 'corsair/core';

const baseScope = 'https://api.ebay.com/oauth/api_scope';
const scopes = [
	baseScope,
	...[
		'commerce.notification.subscription',
		'sell.account',
		'sell.analytics.readonly',
		'sell.finances',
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
export type EbayAuthOptions = {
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
