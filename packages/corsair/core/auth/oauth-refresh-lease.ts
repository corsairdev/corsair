import { randomUUID } from 'node:crypto';
import { OAUTH_REFRESH_TIMEOUT_MS } from './oauth-refresh-local';
import type { ManagedGrant } from './oauth-token-cache';
import { rotationFingerprint } from './oauth-token-cache';

// Allow time for Hub to forward the provider response and update its records.
export const HUB_REFRESH_TIMEOUT_MS = OAUTH_REFRESH_TIMEOUT_MS + 10_000;

export type RefreshClaim =
	| { lease: string; accountId: string }
	| {
			successor: {
				accountId: string;
				accessToken: string;
				refreshToken: string;
				expiresAt: string | null;
			};
	  };

type Waiting = { waitUntil: number };

export const accountIdentity = (id: string, ref?: string) =>
	JSON.stringify([id, ref ?? null]);

// The whole value is an opaque fence at commit. A later request can replace
// an abandoned lease after the HTTP deadline plus time to persist the response.
function leaseExpiry(lease: string): number {
	return Number(lease.split(':', 1)[0]);
}

export function inspectRefresh(
	kind: string,
	expected: ManagedGrant,
	id: string,
	config: Record<string, string>,
	waiting = false,
): RefreshClaim | Waiting {
	const accountId = accountIdentity(id, config.account_ref);
	if (
		expected.accountId !== accountId &&
		expected.accountId !== accountIdentity(id)
	) {
		throw new Error(`${kind} account changed during refresh`);
	}
	const accessToken = config.access_token ?? null;
	const refreshToken = config.refresh_token ?? null;
	const expiresAt = config.expires_at ?? null;
	const changed =
		accessToken !== expected.accessToken ||
		refreshToken !== expected.refreshToken;
	if (changed || (waiting && !config._oauth_lease)) {
		// A new login can reuse this row. Only a successful compare-and-save
		// proves that the current pair is the direct successor of this grant.
		if (
			accessToken &&
			refreshToken &&
			(!expiresAt || Number(expiresAt) > Date.now() / 1000) &&
			config._oauth_rotation ===
				rotationFingerprint(expected, { accessToken, refreshToken })
		) {
			return { successor: { accountId, accessToken, refreshToken, expiresAt } };
		}
		throw new Error(`${kind} credentials changed during refresh`);
	}
	const current = config._oauth_lease ?? '';
	const waitUntil = leaseExpiry(current);
	const failed = current.endsWith(':failed');
	const unknown = current.endsWith(':unknown');
	// A waiter shares the owner's outcome. Only a new request may try again.
	if (waiting && (failed || unknown || waitUntil <= Date.now()))
		throw new Error('OAuth refresh did not complete');
	if (waitUntil > Date.now() && !failed) {
		// The first request can still reach the provider. Let it settle before
		// sending the token again. If the provider did rotate it, that reply is
		// already lost and only its refusal can tell us to ask for a reconnect.
		if (unknown) throw new Error('OAuth refresh did not complete');
		return { waitUntil };
	}
	const lease = `${Date.now() + HUB_REFRESH_TIMEOUT_MS + 5_000}:${randomUUID()}`;
	return { lease, accountId };
}

export async function waitForRefresh(
	claim: RefreshClaim | Waiting,
	read: () => Promise<RefreshClaim | Waiting>,
): Promise<RefreshClaim> {
	const deadline = Date.now() + HUB_REFRESH_TIMEOUT_MS;
	let delay = 40;
	while ('waitUntil' in claim) {
		const remaining = Math.min(deadline, claim.waitUntil) - Date.now();
		if (remaining <= 0) throw new Error('OAuth refresh did not complete');
		await new Promise((resolve) =>
			setTimeout(resolve, Math.min(delay, remaining)),
		);
		delay = Math.min(1000, delay * 2);
		claim = await read();
	}
	return claim;
}
