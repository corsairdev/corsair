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
	'api_domain',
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
	/** Supplies app credentials for this tenant when no OAuth credentials are stored. */
	getNotificationCredentials?: (
		tenantId: string,
	) => Promise<{ clientId: string; clientSecret: string } | undefined>;
};

const tenantOrigins: Readonly<Partial<Record<string, EbayAuthOptions>>> = {
	'https://api.ebay.com': { sandbox: false },
	'https://api.sandbox.ebay.com': { sandbox: true },
};

export type EbayStoredKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

type EbayConnection = {
	tenantId?: string;
	options: EbayAuthOptions;
	keys?: EbayStoredKeys;
};

export async function resolveEbayConnection(
	ctx: EbayConnection,
): Promise<EbayAuthOptions> {
	if ((ctx.tenantId ?? 'default') === 'default') return ctx.options;
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	});
	const origin = stored?.trim().replace(/\/+$/, '');
	if (!origin) return {};
	const connection = tenantOrigins[origin];
	if (!Object.hasOwn(tenantOrigins, origin) || !connection)
		throw new Error('Use a documented eBay API origin');
	return connection;
}

export async function getEbayWebhookToken(ctx: {
	tenantId?: string;
	options: Pick<EbayAuthOptions, 'webhookSecret'>;
	keys?: { get_webhook_signature?: () => Promise<string | null | undefined> };
}): Promise<string | undefined> {
	const configured =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.webhookSecret
			: undefined;
	if (configured?.trim()) return configured;
	return (
		(await ctx.keys?.get_webhook_signature?.().catch((error: unknown) => {
			if (error instanceof Error && /no dek found/i.test(error.message))
				return undefined;
			throw error;
		})) ?? undefined
	);
}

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

export async function resolveEbayTarget(
	ctx: EbayConnection & { key: string },
	host?: string,
) {
	const gateway = host === 'apiz.ebay.com' ? 'apiz' : 'api';
	const connection = await resolveEbayConnection(ctx);
	const environment = connection.sandbox ? '.sandbox' : '';
	return {
		base: `https://${gateway}${environment}.ebay.com`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}

export async function getEbayApplicationToken(
	ctx: EbayConnection & { keys?: EbayStoredKeys & object },
): Promise<string> {
	const connection = await resolveEbayConnection(ctx);
	const provided =
		connection.notificationClientId && connection.notificationClientSecret;
	let credentials = provided
		? {
				client_id: connection.notificationClientId,
				client_secret: connection.notificationClientSecret,
			}
		: ctx.keys && 'get_integration_credentials' in ctx.keys
			? await (
					ctx.keys
						.get_integration_credentials as () => Promise<OAuth2IntegrationCredentials>
				)()
			: {};
	if (!credentials.client_id || !credentials.client_secret) {
		const configured = await ctx.options.getNotificationCredentials?.(
			ctx.tenantId ?? 'default',
		);
		if (configured)
			credentials = {
				client_id: configured.clientId,
				client_secret: configured.clientSecret,
			};
	}
	if (!credentials.client_id || !credentials.client_secret) {
		throw new Error(
			'Configure eBay application credentials for notification verification',
		);
	}
	const options = {
		redirect: 'error',
		signal: AbortSignal.timeout(10_000),
	} as const;
	const oauth = await fetch(ebayOAuth(connection).tokenUrl, {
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
