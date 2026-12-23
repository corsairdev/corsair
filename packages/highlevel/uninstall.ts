import { highlevelTokenClaims } from './location-token';

/**
 * Disconnecting a HighLevel account uninstalls Corsair's app from it, as
 * HighLevel's Marketplace review requires: "When an external app is
 * disconnected, the app must trigger the HighLevel Uninstall API."
 * https://marketplace.gohighlevel.com/docs/ghl/marketplace/uninstall-application/
 *
 * The token says what to uninstall from: a sub-account (Location) token
 * uninstalls from that sub-account only; an agency (Company) token uninstalls
 * from the agency and every sub-account it installed into. Needs `oauth.write`.
 */

const BASE = 'https://services.leadconnectorhq.com';
const UNINSTALL_API_VERSION = 'v3';
const UNINSTALL_REASON = 'Disconnected in Corsair by the user';

export type HighLevelUninstallResult = 'revoked' | 'failed' | 'noToken';

/**
 * Uninstalls the app the token was issued to from the token's agency or
 * sub-account. `'noToken'` when there is no app install to end: no key, or a
 * Private Integration Token / API key (not a JWT). Never throws for a refusal,
 * and never puts the token in a message.
 */
export async function uninstallHighLevelApp(
	key: string | undefined,
	signal?: AbortSignal,
): Promise<HighLevelUninstallResult> {
	if (!key) return 'noToken';
	const claims = highlevelTokenClaims(key);
	if (!claims) return 'noToken';
	const { authClass, authClassId, appId } = claims;
	// An OAuth token without the claims HighLevel's call needs can't be
	// uninstalled from here; the person can still remove the app in HighLevel.
	if (!appId || !authClassId) return 'failed';
	const target =
		authClass === 'Company'
			? { companyId: authClassId }
			: authClass === 'Location'
				? { locationId: authClassId }
				: undefined;
	if (!target) return 'failed';
	// HighLevel refuses an uninstall made with the app's own token without a
	// reason: 400 "Reason is required when uninstalling the application as a
	// developer." Its docs list `reason` as optional; the API does not.
	const body = { ...target, reason: UNINSTALL_REASON };

	const response = await fetch(
		`${BASE}/marketplace/app/${encodeURIComponent(appId)}/installations`,
		{
			method: 'DELETE',
			headers: {
				Authorization: `Bearer ${key}`,
				Accept: 'application/json',
				'Content-Type': 'application/json',
				Version: UNINSTALL_API_VERSION,
			},
			body: JSON.stringify(body),
			...(signal ? { signal } : {}),
		},
	);
	if (!response.ok) return 'failed';
	// HighLevel answers { success: true }; a 2xx that says otherwise didn't uninstall.
	// `unknown` because the body is the provider's JSON, possibly empty.
	const answer: unknown = await response.json().catch(() => null);
	const success =
		typeof answer === 'object' && answer !== null
			? (answer as { success?: unknown }).success
			: undefined;
	return success === false ? 'failed' : 'revoked';
}
