// Revoking a sign-in at the provider when its account is disconnected.
//
// Deleting a token here stops Corsair using it; it does not take back the
// access the person granted. Providers that publish an RFC 7009 revocation
// endpoint (`oauthConfig.revokeUrl`) can end the grant itself, which is what a
// person who presses Disconnect expects, and what Google's verification asks
// for (CASA).
//
// One catch: some providers end the whole grant for that login on that OAuth
// app, not one token. Google does: revoking Gmail's token also signs Drive and
// Calendar out for the same Google account. So a revoke is skipped while any
// account left on this instance, under any plugin with the same revocation
// endpoint, is still signed in as the same login. The last one to go revokes.

import type { Kysely } from 'kysely';
import type { CorsairKyselyDatabase } from '../../db/kysely/database';
import type { AccountConfig } from '../account-lookup';
import type { CorsairPlugin, OAuthConfig } from '../plugins';
import { decryptConfig, decryptDEK } from './encryption';

const REVOKE_TIMEOUT_MS = 10_000;

/** A row about to be deleted, read inside the disconnect's transaction. */
export type RevokableAccount = {
	id: string;
	tenantId: string;
	config: AccountConfig;
	dek?: string | null;
};

/** How the revokes of one disconnect went, counted per account. */
export type RevokeOutcome = {
	/** The provider ended the grant. */
	revoked: number;
	/** Not sent: another account here is still signed in as the same login. */
	shared: number;
	/** Sent and refused, or no answer: the grant may still stand. */
	failed: number;
	/** Nothing to send: no stored token. */
	noToken: number;
};

type Sealed = {
	account_ref?: string;
	access_token?: string;
	refresh_token?: string;
};

/**
 * Revocation endpoints a provider publishes once for every API it signs in
 * for, keyed by its token endpoint, so its plugins need not each declare it.
 * Google's is one for Gmail, Drive, Calendar, YouTube and the rest.
 */
const KNOWN_REVOKE_URLS: Record<string, string> = {
	'https://oauth2.googleapis.com/token': 'https://oauth2.googleapis.com/revoke',
};

/** The plugin's own `oauthConfig.revokeUrl`, else its provider's known one. */
export function revokeUrlOf(plugin: unknown): string | undefined {
	const oauth = (plugin as { oauthConfig?: OAuthConfig } | undefined)
		?.oauthConfig;
	const url =
		oauth?.revokeUrl ??
		(oauth?.tokenUrl ? KNOWN_REVOKE_URLS[oauth.tokenUrl] : undefined);
	return typeof url === 'string' && url ? url : undefined;
}

async function unseal(
	row: { config: AccountConfig; dek?: string | null },
	kek: string,
): Promise<Sealed> {
	if (!row.dek) return {};
	// Sealed field values are ciphertext strings; the column's own type is looser.
	const raw = (
		typeof row.config === 'string' ? JSON.parse(row.config) : row.config
	) as Record<string, string> | null;
	if (!raw) return {};
	try {
		return decryptConfig(raw, await decryptDEK(row.dek, kek)) as Sealed;
	} catch {
		return {};
	}
}

/**
 * The logins still signed in after the delete, among the plugins that share
 * `revokeUrl`: `ref` per tenant, plus tenants with an account whose login is
 * unknown (an account saved before logins were recorded could be any of them).
 */
async function stillSignedIn(
	db: Kysely<CorsairKyselyDatabase>,
	kek: string,
	plugins: readonly CorsairPlugin[],
	revokeUrl: string,
): Promise<{ refs: Set<string>; unknownTenants: Set<string> }> {
	const names = plugins
		.filter((p) => revokeUrlOf(p) === revokeUrl)
		.map((p) => p.id);
	const refs = new Set<string>();
	const unknownTenants = new Set<string>();
	if (names.length === 0) return { refs, unknownTenants };
	const rows = await db
		.selectFrom('corsair_accounts')
		.innerJoin(
			'corsair_integrations',
			'corsair_integrations.id',
			'corsair_accounts.integration_id',
		)
		.select([
			'corsair_accounts.tenant_id as tenantId',
			'corsair_accounts.config as config',
			'corsair_accounts.dek as dek',
		])
		.where('corsair_integrations.name', 'in', names)
		.execute();
	for (const row of rows) {
		const ref = (await unseal(row, kek)).account_ref;
		if (ref) refs.add(ref.toLowerCase());
		else unknownTenants.add(row.tenantId);
	}
	return { refs, unknownTenants };
}

/**
 * Revokes each deleted account's grant at the provider, best effort: a
 * failure is counted, never thrown, because the account is already gone here
 * and the person can still remove the grant in the provider's settings.
 * Call it after the delete has committed, so "still signed in" reads the
 * accounts that remain.
 */
export async function revokeDeleted(i: {
	db: Kysely<CorsairKyselyDatabase>;
	kek: string;
	plugins: readonly CorsairPlugin[];
	revokeUrl: string;
	deleted: RevokableAccount[];
	fetchImpl?: typeof fetch;
}): Promise<RevokeOutcome> {
	const outcome: RevokeOutcome = {
		revoked: 0,
		shared: 0,
		failed: 0,
		noToken: 0,
	};
	if (i.deleted.length === 0) return outcome;
	const left = await stillSignedIn(i.db, i.kek, i.plugins, i.revokeUrl);
	const doFetch = i.fetchImpl ?? fetch;
	for (const row of i.deleted) {
		const sealed = await unseal(row, i.kek);
		const ref = sealed.account_ref?.toLowerCase();
		const shared = ref
			? left.refs.has(ref)
			: // Unknown login: any account left beside it in its tenant could be the same one.
				left.unknownTenants.has(row.tenantId) || left.refs.size > 0;
		if (shared) {
			outcome.shared++;
			continue;
		}
		// The refresh token ends the grant; an access token alone may only end itself.
		const token = sealed.refresh_token || sealed.access_token;
		if (!token) {
			outcome.noToken++;
			continue;
		}
		try {
			const res = await doFetch(i.revokeUrl, {
				method: 'POST',
				headers: { 'content-type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams({ token }).toString(),
				signal: AbortSignal.timeout(REVOKE_TIMEOUT_MS),
			});
			// RFC 7009: 200 for a revoked token and for one already invalid. Google
			// answers 400 invalid_token for one it no longer knows: nothing is left.
			if (res.ok) outcome.revoked++;
			else if (
				res.status === 400 &&
				/invalid_token/.test(await res.text().catch(() => ''))
			)
				outcome.revoked++;
			else outcome.failed++;
		} catch {
			outcome.failed++;
		}
	}
	return outcome;
}
