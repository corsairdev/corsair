import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';

// Called after OAuth to store the routing id on corsair_accounts.config.
export async function resolveScheduleonceOAuthWebhookTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const externalId = toExternalId(tokens.tenant_external_id);
	if (externalId) {
		return { linkType: 'tenant_external_id', externalId };
	}

	const accessToken = tokens.access_token;
	if (!accessToken) return null;

	return null;
}
