import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { z } from 'zod';

const shopInfo = z.object({
	shop: z.object({
		domain: z.string().regex(/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i),
	}),
});

/** The store a sign-in belongs to, which Judge.me's webhooks name as `shop_domain`. */
export async function resolveJudgeMeTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	if (!tokens.access_token) return null;
	const response = await fetch('https://api.judge.me/api/v1/shops/info', {
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${tokens.access_token}`,
		},
		redirect: 'error',
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) {
		throw new Error(
			`Judge.me store lookup failed (HTTP ${response.status}); webhooks for this account are refused until keys.set_shop_domain stores its myshopify.com domain`,
		);
	}
	const { shop } = shopInfo.parse(await response.json());
	return { linkType: 'shop_domain', externalId: shop.domain.toLowerCase() };
}
