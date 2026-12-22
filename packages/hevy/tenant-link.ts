import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { HEVY_API_BASE } from './client';

/**
 * The account's Hevy user id, which app webhooks carry as `userId`. Hevy's
 * code exchange returns it as `user_id`. When the tokens arrive without it,
 * `GET /v1/user/info` answers the same id (it needs the `read-profile` scope).
 */
export async function resolveHevyTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const fromToken = toExternalId(tokens.user_id);
	if (fromToken) return { linkType: 'hevy_user_id', externalId: fromToken };
	if (!tokens.access_token) return null;
	const response = await fetch(`${HEVY_API_BASE}/v1/user/info`, {
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${tokens.access_token}`,
		},
		signal: AbortSignal.timeout(10_000),
	});
	if (!response.ok) {
		throw new Error(
			`Hevy user lookup failed (HTTP ${response.status}); workout events for this account are not delivered until keys.set_hevy_user_id stores its user id`,
		);
	}
	// `unknown` because the profile is untrusted JSON: toExternalId checks the id.
	const body = (await response.json()) as { data?: { id?: unknown } };
	const id = toExternalId(body.data?.id);
	return id ? { linkType: 'hevy_user_id', externalId: id } : null;
}
