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
//
// A provider whose sign-out is not RFC 7009 (HighLevel's app uninstall, say)
// gives its plugin a `revokeAccount` hook instead. Core runs it per account
// before the row is deleted, with a key from the plugin's own keyBuilder, so a
// managed or OAuth token is refreshed first like on any endpoint call.

import type { Kysely } from 'kysely';
import type { CorsairKyselyDatabase } from '../../db/kysely/database';
import type { AccountConfig } from '../account-lookup';
import type { CorsairPlugin, OAuthConfig } from '../plugins';
import { decryptConfig, decryptDEK } from './encryption';

const REVOKE_TIMEOUT_MS = 10_000;
/** Covers the key (which may refresh through Hub) and the provider's answer. */
const ACCOUNT_REVOKE_TIMEOUT_MS = 15_000;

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
	account_label?: string;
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
export function revokeUrlOf(
	plugin: { oauthConfig?: OAuthConfig } | undefined,
): string | undefined {
	const oauth = plugin?.oauthConfig;
	const url =
		oauth?.revokeUrl ??
		(oauth?.tokenUrl ? KNOWN_REVOKE_URLS[oauth.tokenUrl] : undefined);
	return typeof url === 'string' && url ? url : undefined;
}

// Who signed in, as far as the SDK can say: the account's ref, unless it is an
// id Corsair made up for an account whose login it never learned
// (oauth/index.ts names those `acct_…`). Null: the login is unknown.
const loginOf = (sealed: Sealed): string | null => {
	const ref = sealed.account_ref;
	return ref && !ref.startsWith('acct_') ? ref.toLowerCase() : null;
};

// Split, then look at each piece once: a label has no length limit, and one
// pattern for the whole address rescans a long label with no "@" in it.
const findEmail = (name: string): string | undefined =>
	name.split(/[\s<>()[\],;:"']+/).find((piece) => {
		const at = piece.indexOf('@');
		const dot = piece.lastIndexOf('.');
		return at > 0 && dot > at + 1 && dot < piece.length - 1;
	});

// The address the provider gave for the login, from the account's label or ref.
const emailOf = (sealed: Sealed): string | null => {
	for (const name of [sealed.account_label, sealed.account_ref]) {
		const email = name ? findEmail(name) : undefined;
		if (email) return email.toLowerCase();
	}
	return null;
};

type Login = { plugin: string; ref: string | null; email: string | null };

/**
 * Whether two accounts could be the same login. Through Hub, one Google account
 * is an email to Gmail, a permission id to Drive and a health user id to
 * Fitbit, so different refs tell two logins apart only within one plugin.
 * Across plugins the email decides, and without both it could be either.
 */
function couldBeSame(a: Login, b: Login): boolean {
	if (a.ref === null || b.ref === null || a.ref === b.ref) return true;
	if (a.email && b.email) return a.email === b.email;
	return a.plugin !== b.plugin;
}

/** A connect that names no account saves its tokens moments after its row. */
const CONNECT_SETTLE_MS = 10_000;

/**
 * A row nobody signed in to. Calling an app that has no account creates one
 * holding nothing (tenant-provision.ts), also right after a disconnect. One
 * touched just now may be a connect about to save its tokens, so it doesn't
 * count yet. Read from the stored config: `unseal` answers `{}` for an
 * unsealed row too.
 */
const neverSignedIn = (row: {
	config: AccountConfig;
	updatedAt: Date | string;
}): boolean => {
	const raw =
		typeof row.config === 'string' ? JSON.parse(row.config) : row.config;
	return (
		Object.keys(raw ?? {}).length === 0 &&
		Date.now() - new Date(row.updatedAt).getTime() > CONNECT_SETTLE_MS
	);
};

/** null: the row could not be decrypted, so whether it holds a token is unknown. */
async function unseal(
	row: { config: AccountConfig; dek?: string | null },
	kek: string,
): Promise<Sealed | null> {
	if (!row.dek) return {};
	// Field names are a plugin's own (runtime-defined), so the sealed map is
	// open, as account-lookup's SealedFields; typed per-plugin config is #2572.
	const raw = (
		typeof row.config === 'string' ? JSON.parse(row.config) : row.config
	) as Record<string, string> | null;
	if (!raw) return {};
	try {
		return decryptConfig(raw, await decryptDEK(row.dek, kek)) as Sealed;
	} catch {
		return null;
	}
}

/**
 * Whether any account left in the tenant, under a plugin with the same
 * revocation endpoint, could be signed in as `login`: one that is, or one whose
 * login is unknown (it could be any). An empty row is nobody's. Read right before each revoke, so a
 * connect that landed after the delete is seen. The tenant's accounts only:
 * they are few, each costs a decrypt, and a caller whose tenants (or projects)
 * can share one login checks those before asking, as Corsair Hub does.
 */
async function anotherCouldBe(
	db: Kysely<CorsairKyselyDatabase>,
	kek: string,
	plugins: readonly CorsairPlugin[],
	revokeUrl: string,
	tenantId: string,
	login: Login,
): Promise<boolean> {
	const names = plugins
		.filter((p) => revokeUrlOf(p) === revokeUrl)
		.map((p) => p.id);
	if (names.length === 0) return false;
	const rows = await db
		.selectFrom('corsair_accounts')
		.innerJoin(
			'corsair_integrations',
			'corsair_integrations.id',
			'corsair_accounts.integration_id',
		)
		.select([
			'corsair_accounts.config as config',
			'corsair_accounts.dek as dek',
			'corsair_accounts.updated_at as updatedAt',
			'corsair_integrations.name as plugin',
		])
		.where('corsair_integrations.name', 'in', names)
		.where('corsair_accounts.tenant_id', '=', tenantId)
		.execute();
	for (const row of rows) {
		if (neverSignedIn(row)) continue;
		const sealed = await unseal(row, kek);
		if (!sealed) return true;
		const other = {
			plugin: row.plugin,
			ref: loginOf(sealed),
			email: emailOf(sealed),
		};
		if (couldBeSame(login, other)) return true;
	}
	return false;
}

/**
 * Revokes each deleted account's grant at the provider, best effort: a
 * failure is counted, never thrown, because the account is already gone here
 * and the person can still remove the grant in the provider's settings.
 * Call it after the delete has committed, so the check reads the accounts
 * that remain.
 *
 * A grant is revoked only when the account's login is known and no account
 * left in its tenant under the same endpoint is, or could be, that login: the
 * provider may end the grant for every app signed in as it.
 *
 * With `lockConnects` (Postgres), each check and its request run in one
 * transaction holding the integration rows of every plugin under the
 * endpoint, the lock a connect takes before it writes an account: a connect
 * for the same login waits for the revoke instead of racing it, and the next
 * account's check sees it. Without it (SQLite has one writer) the check runs
 * right before each request.
 */
export async function revokeDeleted(i: {
	db: Kysely<CorsairKyselyDatabase>;
	kek: string;
	plugins: readonly CorsairPlugin[];
	revokeUrl: string;
	/** The plugin the deleted accounts belonged to. */
	plugin: string;
	deleted: RevokableAccount[];
	fetchImpl?: typeof fetch;
	lockConnects?: boolean;
}): Promise<RevokeOutcome> {
	const outcome: RevokeOutcome = {
		revoked: 0,
		shared: 0,
		failed: 0,
		noToken: 0,
	};
	const doFetch = i.fetchImpl ?? fetch;
	const group = i.plugins
		.filter((p) => revokeUrlOf(p) === i.revokeUrl)
		.map((p) => p.id);
	for (const row of i.deleted) {
		try {
			// The transaction is only for the lock. Without one (SQLite) the check
			// runs on the plain connection, so the request to the provider holds
			// nothing other queries wait on.
			const result =
				i.lockConnects && group.length > 0
					? await i.db.transaction().execute(async (trx) => {
							await trx
								.selectFrom('corsair_integrations')
								.select('id')
								.where('name', 'in', group)
								.forUpdate()
								.execute();
							return revokeOne(trx, row, i, doFetch);
						})
					: await revokeOne(i.db, row, i, doFetch);
			outcome[result]++;
		} catch {
			// A read or network failure after the delete committed: counted, never thrown.
			outcome.failed++;
		}
	}
	return outcome;
}

/** One deleted account: what became of its grant. */
async function revokeOne(
	db: Kysely<CorsairKyselyDatabase>,
	row: RevokableAccount,
	i: {
		kek: string;
		plugins: readonly CorsairPlugin[];
		revokeUrl: string;
		plugin: string;
	},
	doFetch: typeof fetch,
): Promise<keyof RevokeOutcome> {
	const sealed = await unseal(row, i.kek);
	if (!sealed) return 'failed';
	const ref = loginOf(sealed);
	// A login it can't name could be any connection's: never revoked.
	if (
		ref === null ||
		(await anotherCouldBe(db, i.kek, i.plugins, i.revokeUrl, row.tenantId, {
			plugin: i.plugin,
			ref,
			email: emailOf(sealed),
		}))
	) {
		return 'shared';
	}
	// The refresh token ends the grant; an access token alone may only end itself.
	const token = sealed.refresh_token || sealed.access_token;
	if (!token) return 'noToken';
	const res = await doFetch(i.revokeUrl, {
		method: 'POST',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({ token }).toString(),
		signal: AbortSignal.timeout(REVOKE_TIMEOUT_MS),
	});
	// RFC 7009: 200 for a revoked token and for one already invalid. Google
	// answers 400 invalid_token for one it no longer knows: nothing is left.
	if (res.ok) return 'revoked';
	if (
		res.status === 400 &&
		/invalid_token/.test(await res.text().catch(() => ''))
	)
		return 'revoked';
	return 'failed';
}

/** What a plugin's `revokeAccount` hook made of one account. */
export type AccountRevokeResult = keyof RevokeOutcome;

/**
 * Runs a plugin's `revokeAccount` for the account its client is held to:
 * builds the key the way an endpoint call does, then calls the hook.
 */
export type AccountRevokeHandle = (
	signal: AbortSignal,
) => Promise<AccountRevokeResult>;

/**
 * Kept beside a plugin's client object, not on it, as webhook subscriptions
 * are: nothing a script can enumerate reaches it, and signing out at the
 * provider is the disconnect's call alone.
 */
const accountRevokes = new WeakMap<object, AccountRevokeHandle>();

export function setAccountRevoke(
	pluginApi: object,
	handle: AccountRevokeHandle,
): void {
	accountRevokes.set(pluginApi, handle);
}

export function getAccountRevoke(
	pluginApi: object | undefined,
): AccountRevokeHandle | undefined {
	return pluginApi ? accountRevokes.get(pluginApi) : undefined;
}

/**
 * Runs one account's hook, best effort: a throw, an answer that isn't one of
 * the outcomes, or no answer within the timeout counts as `failed`.
 */
export async function runAccountRevoke(
	handle: AccountRevokeHandle,
	timeoutMs = ACCOUNT_REVOKE_TIMEOUT_MS,
): Promise<AccountRevokeResult> {
	const controller = new AbortController();
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timedOut = new Promise<'failed'>((resolve) => {
		timer = setTimeout(() => {
			controller.abort();
			resolve('failed');
		}, timeoutMs);
		timer.unref?.();
	});
	try {
		const result = await Promise.race([
			handle(controller.signal).catch(() => 'failed' as const),
			timedOut,
		]);
		// A plugin is typed to answer an outcome, but one built against an older
		// core, or plain JS, could answer anything.
		return typeof result === 'string' &&
			Object.prototype.hasOwnProperty.call(OUTCOME_KEYS, result)
			? result
			: 'failed';
	} finally {
		clearTimeout(timer);
	}
}

const OUTCOME_KEYS: Record<AccountRevokeResult, true> = {
	revoked: true,
	shared: true,
	failed: true,
	noToken: true,
};
