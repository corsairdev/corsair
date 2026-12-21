import type { Kysely, Selectable } from 'kysely';
import type {
	CorsairDatabase,
	CorsairKyselyDatabase,
} from '../db/kysely/database';
import {
	decryptConfig,
	decryptDEK,
	encryptConfig,
	encryptDEK,
	generateDEK,
} from './auth/encryption';
import { generateUUID } from './utils';
import { tryGetCorsairInternal } from './utils/corsair-instance';

export type AccountConfig = Selectable<
	CorsairKyselyDatabase['corsair_accounts']
>['config'];

export type AccountLookupInput = {
	database: CorsairDatabase;
	integrationName: string;
	tenantId: string;
	ensureProvisioned?: () => Promise<void>;
	/** Strict selection by ref (2+ accounts and no ref throws). Absent = oldest. */
	account?: { ref?: string; kek: string; useDefault?: boolean };
};

export type IntegrationAccountRow = {
	id: string;
	config: AccountConfig;
	dek: string | null;
};

export type IntegrationAccountLookupResult = {
	integrationId: string;
	accountId: string;
	accountRef?: string;
	integration: IntegrationAccountRow;
	account: IntegrationAccountRow;
};

// The one ordering that defines "oldest" account.
function orderedAccountsQuery(
	db: Kysely<CorsairKyselyDatabase>,
	where: { tenantId: string; integrationId: string },
) {
	return db
		.selectFrom('corsair_accounts')
		.selectAll()
		.where('tenant_id', '=', where.tenantId)
		.where('integration_id', '=', where.integrationId)
		.orderBy('created_at', 'asc')
		.orderBy('id', 'asc');
}

export async function findAccountRow(
	db: Kysely<CorsairKyselyDatabase>,
	where: { tenantId: string; integrationId: string },
): Promise<Selectable<CorsairKyselyDatabase['corsair_accounts']> | undefined> {
	return orderedAccountsQuery(db, where).executeTakeFirst();
}

export async function resolveIntegrationAndAccount(
	input: AccountLookupInput,
): Promise<IntegrationAccountLookupResult> {
	let provisionAttempted = false;

	while (true) {
		const integration = await input.database.db
			.selectFrom('corsair_integrations')
			.selectAll()
			.where('name', '=', input.integrationName)
			.executeTakeFirst();

		if (!integration) {
			if (!provisionAttempted && input.ensureProvisioned) {
				provisionAttempted = true;
				await input.ensureProvisioned();
				continue;
			}

			throw new Error(
				`Integration "${input.integrationName}" not found. Make sure to create the integration first.`,
			);
		}

		const where = {
			tenantId: input.tenantId,
			integrationId: integration.id,
		};
		const account = input.account
			? await resolveAccount({
					db: input.database.db,
					kek: input.account.kek,
					...where,
					ref: input.account.ref,
					useDefault: input.account.useDefault,
				})
			: await findAccountRow(input.database.db, where);

		if (!account) {
			if (!provisionAttempted && input.ensureProvisioned) {
				provisionAttempted = true;
				await input.ensureProvisioned();
				continue;
			}

			throw new Error(
				`Account not found for tenant "${input.tenantId}" and integration "${input.integrationName}". Make sure to create the account first.`,
			);
		}

		return {
			integrationId: integration.id,
			accountId: account.id,
			// The full identity a name resolved to, when the lookup read it.
			...('ref' in account && account.ref ? { accountRef: account.ref } : {}),
			integration: {
				id: integration.id,
				config: integration.config,
				dek: integration.dek ?? null,
			},
			account: {
				id: account.id,
				config: account.config,
				dek: account.dek ?? null,
			},
		};
	}
}

export async function resolveIntegrationAccountIds(
	input: AccountLookupInput,
): Promise<{ integrationId: string; accountId: string; accountRef?: string }> {
	const { integrationId, accountId, accountRef } =
		await resolveIntegrationAndAccount(input);

	return { integrationId, accountId, ...(accountRef ? { accountRef } : {}) };
}

export type Account = {
	id: string;
	ref?: string;
	label?: string;
	/** The name the person gave it ("work"); `as` picks it by this too. */
	name?: string;
	/** What agents should know when choosing it ("use this one for sending"). */
	note?: string;
	/** Used when a call names no account. One per tenant and plugin. */
	isDefault?: boolean;
	config: AccountConfig;
	dek: string | null;
};

type AccountIdentityScope = {
	db: Kysely<CorsairKyselyDatabase>;
	kek: string;
	integrationId: string;
	tenantId: string;
};

type AccountIdentity = { id: string; label?: string };
export type AccountSummary = {
	id: string;
	ref?: string;
	label?: string;
	name?: string;
	note?: string;
	isDefault?: boolean;
};

export class AccountSelectionError extends Error {
	code: 'account_required' | 'account_not_found' | 'account_limit';
	accounts: AccountSummary[];

	constructor(
		code: AccountSelectionError['code'],
		message: string,
		accounts: AccountSelectionError['accounts'] = [],
	) {
		super(message);
		this.name = 'AccountSelectionError';
		this.code = code;
		this.accounts = accounts;
	}
}

// Field names come from each plugin's authConfig at runtime, so this matches
// encryptConfig/decryptConfig's open map. Typed per-plugin config: #2572.
type SealedFields = Record<string, string>;

function parseConfig(config: AccountConfig): SealedFields {
	if (typeof config === 'string') {
		try {
			return JSON.parse(config);
		} catch {
			return {};
		}
	}
	return (config as SealedFields | null) ?? {};
}

const toAccount = (r: {
	id: string;
	config: AccountConfig;
	dek?: string | null;
}): Account => ({ id: r.id, config: r.config, dek: r.dek ?? null });

/** Sealed config fields that say who an account is and how it is picked, beside its tokens. */
export const ACCOUNT_FIELDS = {
	ref: 'account_ref',
	label: 'account_label',
	name: 'account_name',
	note: 'account_note',
	isDefault: 'account_default',
} as const;

export type AccountIdentityFields = {
	ref?: string;
	label?: string;
	name?: string;
	note?: string;
	isDefault?: boolean;
};

export async function readIdentity(
	row: { config: AccountConfig; dek?: string | null },
	kek: string,
): Promise<AccountIdentityFields> {
	const config = parseConfig(row.config);
	// Field names are stored in the clear, so a row with none of them costs no decrypt.
	if (!row.dek || !Object.values(ACCOUNT_FIELDS).some((f) => config?.[f]))
		return {};
	try {
		const plain = decryptConfig(config, await decryptDEK(row.dek, kek));
		return {
			...(plain.account_ref ? { ref: plain.account_ref } : {}),
			...(plain.account_label ? { label: plain.account_label } : {}),
			...(plain.account_name ? { name: plain.account_name } : {}),
			...(plain.account_note ? { note: plain.account_note } : {}),
			...(plain.account_default === '1' ? { isDefault: true } : {}),
		};
	} catch {
		return {};
	}
}

/**
 * The short name an account also answers to: the part of an email before the
 * @ ("pranay" for pranay@corsair.dev, also inside "Pranay <pranay@corsair.dev>"),
 * or a handle without its @ ("corsairdev" for "@corsairdev"). Undefined when
 * the name has no shorter form, as "Account 2" or a GitHub login.
 *
 * It lets a caller name an account without writing an email address, which
 * some agent clients refuse to send.
 */
export function shortAccountName(name: string | undefined): string | undefined {
	if (!name) return undefined;
	// "Name <email>": the address between the last < and the > after it. Found
	// with indexOf, not a backtracking pattern, since a label can be any length.
	const open = name.lastIndexOf('<');
	const close = open >= 0 ? name.indexOf('>', open) : -1;
	const inner = close > open ? name.slice(open + 1, close) : '';
	const email = /^[^<>\s@]+@[^<>\s@]+$/.test(inner) ? inner : name.trim();
	if (/\s/.test(email)) return undefined;
	if (email.startsWith('@'))
		return email.length > 1 ? email.slice(1) : undefined;
	const at = email.indexOf('@');
	return at > 0 ? email.slice(0, at) : undefined;
}

/** What a caller wrote, as a short name compares: no leading @, any case. */
const shortWanted = (ref: string) => ref.replace(/^@/, '').toLowerCase();

const hasShortName = (names: (string | undefined)[], wanted: string): boolean =>
	names.some((n) => shortAccountName(n)?.toLowerCase() === wanted);

/**
 * Whether a row still answers to the name a caller chose it by: its id, its
 * ref, its label, or the short name of either. A reconnect with multi-account
 * off can hand a row to a different identity, and a client pinned to the old
 * one must not follow it.
 */
export async function answersTo(
	row: { id: string; config: AccountConfig; dek?: string | null },
	ref: string,
	kek: string,
): Promise<boolean> {
	if (row.id === ref) return true;
	const { ref: own, label, name } = await readIdentity(row, kek);
	const wanted = ref.toLowerCase();
	return (
		own === ref ||
		label?.toLowerCase() === wanted ||
		name?.toLowerCase() === wanted ||
		hasShortName([own, label], shortWanted(ref))
	);
}

/** The names one account answers to. Without a kek only its id can match. */
export async function accountNames(
	db: Kysely<CorsairKyselyDatabase>,
	id: string,
	kek: string | undefined,
): Promise<{ id: string; ref?: string; label?: string }> {
	const row = kek
		? await db
				.selectFrom('corsair_accounts')
				.select(['config', 'dek'])
				.where('id', '=', id)
				.executeTakeFirst()
		: undefined;
	return { id, ...(row && kek ? await readIdentity(row, kek) : {}) };
}

/** The lowest "Account N" no account uses, so a disconnect's gap is filled. */
export function nextAccountLabel(labels: (string | undefined)[]): string {
	// Compared as `as` matches: without regard to case, so "account 2" is taken too.
	const taken = new Set(labels.map((l) => l?.toLowerCase()));
	let n = 1;
	while (taken.has(`account ${n}`)) n++;
	return `Account ${n}`;
}

const withIdentity = (
	rows: { id: string; config: AccountConfig; dek?: string | null }[],
	kek: string,
): Promise<Account[]> =>
	Promise.all(
		rows.map(async (r) => ({
			...toAccount(r),
			...(await readIdentity(r, kek)),
		})),
	);

export async function listAccounts(
	i: AccountIdentityScope,
): Promise<Account[]> {
	return withIdentity(await orderedAccountsQuery(i.db, i).execute(), i.kek);
}

const displayName = (a: AccountSummary) => a.name ?? a.label ?? a.ref ?? a.id;
// What `as` takes in full (ref, else row id), with the label beside it when it differs.
const fullIdentity = (a: AccountSummary) => {
	const full = a.ref ?? a.id;
	return a.label && a.label !== full ? `${full} (${a.label})` : full;
};
const summarize = ({
	id,
	ref,
	label,
	name,
	note,
	isDefault,
}: AccountSummary): AccountSummary => ({
	id,
	ref,
	label,
	...(name ? { name } : {}),
	...(note ? { note } : {}),
	...(isDefault ? { isDefault } : {}),
});

/**
 * Account ids of a tenant's plugin, oldest first. Labels (which cost a
 * decrypt) are returned only when there are 2+ accounts to tell apart.
 */
export async function fanOutAccounts(i: {
	db: Kysely<CorsairKyselyDatabase>;
	kek: string;
	integrationName: string;
	tenantId: string;
}): Promise<{ id: string; label?: string }[]> {
	const integration = await i.db
		.selectFrom('corsair_integrations')
		.select('id')
		.where('name', '=', i.integrationName)
		.executeTakeFirst();
	if (!integration) return [];
	const ids = await i.db
		.selectFrom('corsair_accounts')
		.select('id')
		.where('tenant_id', '=', i.tenantId)
		.where('integration_id', '=', integration.id)
		.execute();
	if (ids.length < 2) return ids;
	const list = await listAccounts({
		db: i.db,
		kek: i.kek,
		integrationId: integration.id,
		tenantId: i.tenantId,
	});
	return list.map((a) => ({ id: a.id, label: a.name ?? a.label ?? a.ref }));
}

/** A tenant's accounts for a plugin, oldest first. Identity only, never credentials. */
export async function listAccountSummaries(i: {
	db: Kysely<CorsairKyselyDatabase>;
	kek: string;
	integrationName: string;
	tenantId: string;
}): Promise<AccountSummary[]> {
	const integration = await i.db
		.selectFrom('corsair_integrations')
		.select('id')
		.where('name', '=', i.integrationName)
		.executeTakeFirst();
	if (!integration) return [];
	const accounts = await listAccounts({
		db: i.db,
		kek: i.kek,
		integrationId: integration.id,
		tenantId: i.tenantId,
	});
	return accounts.map(summarize);
}

async function integrationName(
	db: Kysely<CorsairKyselyDatabase>,
	integrationId: string,
): Promise<string> {
	const row = await db
		.selectFrom('corsair_integrations')
		.select('name')
		.where('id', '=', integrationId)
		.executeTakeFirst();
	return row?.name ?? integrationId;
}

export async function resolveAccount(
	i: AccountIdentityScope & {
		ref?: string;
		/** false: no account named among several is refused even with a default (a read). */
		useDefault?: boolean;
	},
): Promise<Account | undefined> {
	const rows = await orderedAccountsQuery(i.db, i).execute();
	if (rows.length === 0) return undefined;
	if (!i.ref && rows.length === 1) return toAccount(rows[0]!);

	const byId = i.ref ? rows.find((r) => r.id === i.ref) : undefined;
	if (byId) return toAccount(byId);

	const accounts = await withIdentity(rows, i.kek);
	// Nothing named: the person's default, when they set one and the call may use it.
	if (!i.ref && i.useDefault !== false) {
		const chosen = accounts.filter((a) => a.isDefault);
		if (chosen.length === 1) return chosen[0];
	}
	const wanted = i.ref?.toLowerCase();
	const exact = i.ref ? accounts.find((a) => a.ref === i.ref) : undefined;
	if (exact) return exact;
	const byLabel = i.ref
		? accounts.filter((a) => a.label?.toLowerCase() === wanted)
		: [];
	if (byLabel.length === 1) return byLabel[0];
	// The name the person gave it: unique per tenant and plugin (updateAccount).
	const byName =
		i.ref && byLabel.length === 0
			? accounts.filter((a) => a.name?.toLowerCase() === wanted)
			: [];
	if (byName.length === 1) return byName[0];
	// Only when nothing matched in full: "pranay" for pranay@corsair.dev.
	const byShort =
		i.ref && byLabel.length === 0 && byName.length === 0
			? accounts.filter((a) =>
					hasShortName([a.ref, a.label], shortWanted(i.ref!)),
				)
			: [];
	if (byShort.length === 1) return byShort[0];

	const name = await integrationName(i.db, i.integrationId);
	if (byLabel.length > 1) {
		throw new AccountSelectionError(
			'account_required',
			`Label "${i.ref}" matches ${byLabel.length} accounts for "${name}" (tenant "${i.tenantId}"): ${byLabel.map((a) => a.ref ?? a.id).join(', ')}. Name one by its id.`,
			byLabel.map(summarize),
		);
	}
	if (byShort.length > 1) {
		throw new AccountSelectionError(
			'account_required',
			`"${i.ref}" matches ${byShort.length} accounts for "${name}" (tenant "${i.tenantId}"): ${byShort.map(fullIdentity).join(', ')}. Name one in full.`,
			byShort.map(summarize),
		);
	}
	const names = accounts.map(displayName).join(', ');
	const summary = accounts.map(summarize);
	if (!i.ref) {
		throw new AccountSelectionError(
			'account_required',
			`Plugin "${name}" has ${accounts.length} accounts for tenant "${i.tenantId}": ${names}. Name one with withTenant(tenantId, { accounts: { ${name}: "<account>" } }).`,
			summary,
		);
	}
	throw new AccountSelectionError(
		'account_not_found',
		`No account "${i.ref}" for "${name}" (tenant "${i.tenantId}"). Accounts: ${names}.`,
		summary,
	);
}

export const MAX_ACCOUNTS_PER_INTEGRATION = 5;

export async function upsertAccount(i: {
	database: CorsairDatabase;
	kek: string;
	integrationName: string;
	tenantId: string;
	identity?: AccountIdentity;
	/** Off: one account per tenant and plugin; a new identity replaces it. */
	allowMany: boolean;
	/** An identity with no label takes the next free "Account N". */
	nameNew?: boolean;
	/** Give the identity to this row (an unnamed account being reconnected). */
	rowId?: string;
	/** Every account the hub holds for this plugin and tenant, oldest first. */
	hubAccounts?: AccountIdentity[];
}): Promise<{ accountId: string; created: boolean }> {
	const { database, kek, tenantId } = i;
	return database.db.transaction().execute(async (trx) => {
		// Lock the integration row before the check-then-insert so this
		// cannot interleave with a concurrent disconnect (or another connect).
		let integrationQuery = trx
			.selectFrom('corsair_integrations')
			.select(['id'])
			.where('name', '=', i.integrationName);
		if (database.isPg === true) integrationQuery = integrationQuery.forUpdate();
		const integration = await integrationQuery.executeTakeFirst();
		if (!integration) {
			throw new Error(
				`Integration '${i.integrationName}' not found. Run setupCorsair first.`,
			);
		}

		// A named connect can re-seal an existing account's config. Read it
		// under the same row lock as token writes so naming an account cannot
		// restore a spent refresh token. SQLite already serializes writers.
		const rows = await orderedAccountsQuery(trx, {
			tenantId,
			integrationId: integration.id,
		})
			.$if(database.isPg === true && !!i.identity, (query) => query.forUpdate())
			.execute();

		if (!i.identity) {
			const row = rows[0];
			if (!row) return insertRow(trx, integration.id, tenantId, kek);
			// This connect's tokens are saved after this commits. Until then an empty row must look as new as one just
			// added, or a disconnect could take it for nobody's and end the sign-in (auth/revoke.ts, neverSignedIn).
			if (Object.keys(parseConfig(row.config)).length === 0) {
				await trx
					.updateTable('corsair_accounts')
					.set({ updated_at: new Date() })
					.where('id', '=', row.id)
					.execute();
			}
			return { accountId: row.id, created: false };
		}

		const known = await Promise.all(
			rows.map(async (r) => ({ row: r, ...(await readIdentity(r, kek)) })),
		);
		// Named inside the lock, so two adds at once can't both take "Account 2".
		const identity =
			i.identity.label === undefined && i.nameNew
				? {
						...i.identity,
						// A name someone gave an account is taken too: `as` checks labels first.
						label: nextAccountLabel(known.flatMap((k) => [k.label, k.name])),
					}
				: i.identity;
		if (i.rowId) {
			const requested = known.find((k) => k.row.id === i.rowId);
			if (!requested) {
				throw new AccountSelectionError(
					'account_not_found',
					`Account "${i.rowId}" is no longer connected for "${i.integrationName}" (tenant "${tenantId}").`,
				);
			}
			// Named by another reconnect since this one planned: keep that name
			// and the row's tokens rather than starting it clean.
			if (requested.ref) return { accountId: requested.row.id, created: false };
			await writeIdentity(trx, requested.row, identity, kek);
			return { accountId: requested.row.id, created: false };
		}

		// An unnamed row holding credentials predates account names, so it is the
		// first account the tenant connected. When that is another account, name
		// the row after it so the account being delivered is added beside it.
		// An empty row (left by setup) holds no account and is simply taken.
		const unnamed = known.filter((k) => !k.ref);
		const first = i.hubAccounts?.[0];
		if (
			unnamed.length === 1 &&
			Object.keys(parseConfig(unnamed[0]!.row.config)).length > 0 &&
			first &&
			first.id !== identity.id &&
			!known.some((k) => k.ref === first.id)
		) {
			await writeIdentity(trx, unnamed[0]!.row, first, kek);
			unnamed[0]!.ref = first.id;
			unnamed[0]!.label = first.label;
		}

		const same = known.find((k) => k.ref === identity.id);
		const target =
			same ?? known.find((k) => !k.ref) ?? (i.allowMany ? undefined : known[0]);
		if (target) {
			if (!same || (identity.label && target.label !== identity.label)) {
				// Another known identity taking the row starts it clean: its old
				// tokens belong to the account being replaced.
				const replacing = !same && target.ref !== undefined;
				await writeIdentity(trx, target.row, identity, kek, replacing);
			}
			return { accountId: target.row.id, created: false };
		}

		if (rows.length >= MAX_ACCOUNTS_PER_INTEGRATION) {
			throw new AccountSelectionError(
				'account_limit',
				`Account limit reached: tenant "${tenantId}" already has ${rows.length} accounts for "${i.integrationName}".`,
				known.map(({ row, ...identity }) =>
					summarize({ id: row.id, ...identity }),
				),
			);
		}
		return insertRow(trx, integration.id, tenantId, kek, identity);
	});
}

async function sealIdentity(
	dek: string,
	existing: SealedFields,
	identity: AccountIdentity,
) {
	const { account_label: _stale, ...kept } = existing;
	return encryptConfig(
		{
			...kept,
			account_ref: identity.id,
			...(identity.label ? { account_label: identity.label } : {}),
		},
		dek,
	);
}

async function writeIdentity(
	trx: Kysely<CorsairKyselyDatabase>,
	row: { id: string; config: AccountConfig; dek?: string | null },
	identity: AccountIdentity,
	kek: string,
	fresh = false,
) {
	const dek = row.dek ? await decryptDEK(row.dek, kek) : generateDEK();
	const stored = parseConfig(row.config);
	// A null-DEK row's config was never sealed, so its values are plaintext.
	const existing = fresh ? {} : row.dek ? decryptConfig(stored, dek) : stored;
	await trx
		.updateTable('corsair_accounts')
		.set({
			config: await sealIdentity(dek, existing, identity),
			dek: row.dek ?? (await encryptDEK(dek, kek)),
			updated_at: new Date(),
		})
		.where('id', '=', row.id)
		.execute();
}

/**
 * Sets or clears the fields a person chooses for an account (its name, the
 * note for agents, whether it is the default), keeping its tokens and
 * identity. `null` clears a field; `undefined` leaves it.
 *
 * The row is read again here, just before the write and (on Postgres) locked,
 * so a token refresh saved since the caller's read is kept rather than
 * overwritten with the older tokens.
 */
export async function writeAccountChoices(
	trx: Kysely<CorsairKyselyDatabase>,
	accountId: string,
	kek: string,
	patch: { name?: string | null; note?: string | null; isDefault?: boolean },
	opts: { lockRow?: boolean } = {},
): Promise<void> {
	const row = await trx
		.selectFrom('corsair_accounts')
		.select(['id', 'config', 'dek'])
		.where('id', '=', accountId)
		.$if(opts.lockRow === true, (q) => q.forUpdate())
		.executeTakeFirst();
	if (!row) throw new Error(`Account ${accountId} is gone`);
	const dek = row.dek ? await decryptDEK(row.dek, kek) : generateDEK();
	const stored = parseConfig(row.config);
	// A null-DEK row's config was never sealed, so its values are plaintext.
	const next: SealedFields = {
		...(row.dek ? decryptConfig(stored, dek) : stored),
	};
	const set = (field: string, value: string | null | undefined) => {
		if (value === undefined) return;
		if (value === null) delete next[field];
		else next[field] = value;
	};
	set(ACCOUNT_FIELDS.name, patch.name);
	set(ACCOUNT_FIELDS.note, patch.note);
	if (patch.isDefault !== undefined)
		set(ACCOUNT_FIELDS.isDefault, patch.isDefault ? '1' : null);
	await trx
		.updateTable('corsair_accounts')
		.set({
			config: encryptConfig(next, dek),
			dek: row.dek ?? (await encryptDEK(dek, kek)),
			updated_at: new Date(),
		})
		.where('id', '=', row.id)
		.execute();
}

/**
 * Whether `name` would pick another account than `self`: another's name, id,
 * ref, label, or short name. A name must pick its own account alone, or `as`
 * stops meaning one thing.
 */
export function nameTakenBy(
	accounts: AccountSummary[],
	self: string,
	name: string,
): AccountSummary | undefined {
	const wanted = name.toLowerCase();
	const short = shortWanted(name);
	return accounts.find(
		(a) =>
			a.id !== self &&
			(a.id.toLowerCase() === wanted ||
				a.ref?.toLowerCase() === wanted ||
				a.label?.toLowerCase() === wanted ||
				a.name?.toLowerCase() === wanted ||
				hasShortName([a.ref, a.label], short)),
	);
}

async function insertRow(
	trx: Kysely<CorsairKyselyDatabase>,
	integrationId: string,
	tenantId: string,
	kek: string,
	identity?: AccountIdentity,
) {
	const dek = generateDEK();
	const now = new Date();
	const id = generateUUID();
	await trx
		.insertInto('corsair_accounts')
		.values({
			id,
			created_at: now,
			updated_at: now,
			tenant_id: tenantId,
			integration_id: integrationId,
			config: identity ? await sealIdentity(dek, {}, identity) : {},
			dek: await encryptDEK(dek, kek),
		})
		.execute();
	return { accountId: id, created: true };
}

/**
 * Whether the handler can run as this account. A single-tenant client cannot be
 * bound to one: it always runs as the first `default` account (findAccountRow).
 */
export async function clientCanRunAs(
	corsair: { withTenant?: unknown },
	pluginId: string,
	accountId: string,
): Promise<boolean> {
	return clientCanRunAsOrThrow(corsair, pluginId, accountId).catch(() => false);
}

/** Like {@link clientCanRunAs}, but a failed lookup throws instead of reading as "another account". */
export async function clientCanRunAsOrThrow(
	corsair: { withTenant?: unknown },
	pluginId: string,
	accountId: string,
): Promise<boolean> {
	const database = tryGetCorsairInternal(corsair)?.database;
	if (corsair.withTenant || !database) return true;
	const first = await resolveIntegrationAccountIds({
		database,
		integrationName: pluginId,
		tenantId: 'default',
	});
	return first?.accountId === accountId;
}
