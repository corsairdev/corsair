import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { z } from 'zod';

/**
 * Samsara runs separate clouds per region, each with its own API host,
 * dashboard, developer portal and app catalog
 * (developers.samsara.com/docs/multi-region-deployment-faq): US (also Mexico
 * and older Canada orgs), EU/UK and Canada. API calls and OAuth flows must
 * target the org's region.
 */
export type SamsaraRegion = 'us' | 'eu' | 'ca';

export const SAMSARA_HOSTS: Readonly<Record<SamsaraRegion, string>> = {
	us: 'https://api.samsara.com',
	eu: 'https://api.eu.samsara.com',
	ca: 'https://api.ca.samsara.com',
};

/** `us`, `eu` or `ca` (any case, trimmed); anything else is an error. */
export function parseSamsaraRegion(
	value: string | null | undefined,
): SamsaraRegion | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (normalized === 'us' || normalized === 'eu' || normalized === 'ca') {
		return normalized;
	}
	throw new Error('Samsara region must be "us", "eu" or "ca"');
}

export function samsaraApiBase(region: SamsaraRegion): string {
	return SAMSARA_HOSTS[region];
}

/** Where a Samsara admin approves a Marketplace app (developers.samsara.com/docs/oauth-20). */
export function samsaraAuthUrl(region: SamsaraRegion): string {
	return `${SAMSARA_HOSTS[region]}/oauth2/authorize`;
}

/** Code exchange and refresh, with HTTP Basic client authentication. */
export function samsaraTokenUrl(region: SamsaraRegion): string {
	return `${SAMSARA_HOSTS[region]}/oauth2/token`;
}

/**
 * The region of an OAuth app: the plugin's `region` option, else `us`. A
 * Samsara Marketplace app belongs to one region's developer portal, so every
 * OAuth tenant uses it (sign-in, exchange, refresh and API calls).
 */
export function samsaraAppRegionOf(options?: {
	region?: SamsaraRegion | string;
}): SamsaraRegion {
	return parseSamsaraRegion(options?.region) ?? 'us';
}

const meResponse = z.looseObject({
	data: z.looseObject({ id: z.union([z.string(), z.number()]) }),
});

/**
 * After OAuth, the org the app was installed in (`GET /me`, `data.id`):
 * deliveries name it in `X-Samsara-Org-Id`, so it becomes the account's
 * `org_id` link.
 */
export function createSamsaraTenantLinkResolver(region: SamsaraRegion) {
	return async (tokens: TokenResponse): Promise<WebhookTenantMatch | null> => {
		const accessToken = tokens.access_token;
		if (!accessToken) return null;
		try {
			const response = await fetch(`${samsaraApiBase(region)}/me`, {
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${accessToken}`,
				},
				redirect: 'error',
				signal: AbortSignal.timeout(10_000),
			});
			if (!response.ok) return null;
			const parsed = meResponse.safeParse(await response.json());
			if (!parsed.success) return null;
			const id = toExternalId(String(parsed.data.data.id));
			return id ? { linkType: 'org_id', externalId: id } : null;
		} catch {
			return null;
		}
	};
}
