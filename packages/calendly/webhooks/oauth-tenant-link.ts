import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';

// Calendly's token response names the owner's organization URI, the same id
// matchCalendlyTenantWebhook reads from webhook payloads. A managed delivery
// may not forward the token body, so fall back to GET /users/me.
// https://developer.calendly.com/api-docs/calendly-o-auth/o-auth/post-oauth-refresh-token
export async function resolveCalendlyOAuthWebhookTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const organization = toExternalId(tokens.organization);
	if (organization) {
		return { linkType: 'organization', externalId: organization };
	}

	const accessToken = tokens.access_token;
	if (!accessToken) return null;

	try {
		const response = await fetch('https://api.calendly.com/users/me', {
			headers: { Authorization: `Bearer ${accessToken}` },
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) return null;
		const payload = (await response.json()) as {
			resource?: { current_organization?: string };
		};
		const fetched = toExternalId(payload.resource?.current_organization);
		return fetched ? { linkType: 'organization', externalId: fetched } : null;
	} catch {
		return null;
	}
}
