import { reencryptSealedAccountData } from '../../db/data-at-rest';
import type { CorsairDatabase } from '../../db/kysely/database';
import type { AccountConfig } from '../account-lookup';
import { answersTo, findAccountRow, resolveAccount } from '../account-lookup';
import {
	callAccount,
	callUsesDefault,
	rememberCallAccount,
} from '../call-accounts';
import type { AuthTypes } from '../constants';
import {
	decryptConfig,
	decryptDEK,
	decryptWithDEK,
	encryptConfig,
	encryptDEK,
	encryptWithDEK,
	generateDEK,
	reEncryptConfig,
} from './encryption';
import {
	inspectRefresh,
	accountIdentity as managedIdentity,
	waitForRefresh,
} from './oauth-refresh-lease';
import type { ManagedGrant, RefreshedTokens } from './oauth-token-cache';
import { rotationFingerprint } from './oauth-token-cache';
import { singleFlight } from './single-flight';
import type {
	AccountKeyContext,
	AccountKeyManagerFor,
	IntegrationKeyContext,
	IntegrationKeyManagerFor,
	OAuth2IntegrationCredentials,
} from './types';
import { BASE_AUTH_FIELDS } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// Field Accessor Generator
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates getter and setter functions for a list of field names.
 * Each field gets a `get_<field>` and `set_<field>` method that
 * uses the supplied storage callbacks.
 */
function createFieldAccessors(
	getDecryptedConfig: () => Promise<Record<string, string>>,
	updateConfig: (updates: Record<string, string | null>) => Promise<void>,
	fields: readonly string[],
): Record<string, (...args: unknown[]) => Promise<unknown>> {
	const accessors: Record<string, (...args: unknown[]) => Promise<unknown>> =
		{};

	for (const field of fields) {
		accessors[`get_${field}`] = async () => {
			const config = await getDecryptedConfig();
			return config[field] ?? null;
		};

		accessors[`set_${field}`] = async (value: unknown) => {
			const normalized = [null, undefined, ''].includes(value as null)
				? null
				: (value as string);
			await updateConfig({ [field]: normalized });
		};
	}

	return accessors;
}

/** Each verification owns its fields, including any tokens the plugin sets. */
export function createMemoryAccountKeyManager<
	T extends 'api_key' | 'bot_token',
>(
	fields: readonly string[],
	credentials: readonly [string, string][],
): AccountKeyManagerFor<T> {
	const values: Record<string, string> = Object.create(null);
	for (const [field, value] of credentials) values[field] = value;
	const noDek = async (): Promise<never> => {
		throw new Error('An in-memory check has no stored data key');
	};
	return {
		...createFieldAccessors(
			async () => values,
			async (updates) => {
				for (const [field, value] of Object.entries(updates)) {
					if (value === null) delete values[field];
					else values[field] = value;
				}
			},
			fields,
		),
		get_dek: noDek,
		issue_new_dek: noDek,
	} as AccountKeyManagerFor<T>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Config Parsing
// ─────────────────────────────────────────────────────────────────────────────

const parseConfig = (config: unknown): Record<string, unknown> => {
	if (!config) return {};
	if (typeof config === 'string') {
		try {
			return JSON.parse(config);
		} catch {
			return {};
		}
	}
	return config as Record<string, unknown>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Integration Key Manager Factory
// ─────────────────────────────────────────────────────────────────────────────

export type IntegrationKeyManagerOptions<T extends AuthTypes> = {
	authType: T;
	integrationName: string;
	kek: string;
	database: CorsairDatabase;
	/** Extra integration-level fields from plugin authConfig */
	extraIntegrationFields?: readonly string[];
};

/**
 * Creates an integration-level key manager for the given auth type.
 * The returned manager has auto-generated getters/setters for all fields
 * (base fields for the auth type + any extra fields from plugin authConfig).
 */
export function createIntegrationKeyManager<T extends AuthTypes>(
	options: IntegrationKeyManagerOptions<T>,
): IntegrationKeyManagerFor<T> {
	const {
		authType,
		integrationName,
		kek,
		database,
		extraIntegrationFields = [],
	} = options;

	// Merge base + extra fields
	const allFields = [
		...BASE_AUTH_FIELDS[authType].integration,
		...extraIntegrationFields,
	];

	// Create cached integration lookup
	let cachedIntegration: {
		id: string;
		config: Record<string, unknown>;
		dek: string | null;
	} | null = null;

	const ctx: IntegrationKeyContext = {
		kek,
		integrationName,

		getIntegration: async () => {
			if (cachedIntegration) return cachedIntegration;

			const integration = await database.db
				.selectFrom('corsair_integrations')
				.selectAll()
				.where('name', '=', integrationName)
				.executeTakeFirst();

			if (!integration) {
				throw new Error(
					`Integration "${integrationName}" not found. Make sure to create the integration first.`,
				);
			}

			cachedIntegration = {
				id: integration.id,
				config: parseConfig(integration.config),
				dek: integration.dek ?? null,
			};

			return cachedIntegration;
		},

		updateIntegration: async (data) => {
			const integration = await ctx.getIntegration();
			await database.db
				.updateTable('corsair_integrations')
				.set({
					...(data.config !== undefined ? { config: data.config } : {}),
					...(data.dek !== undefined ? { dek: data.dek } : {}),
					updated_at: new Date(),
				})
				.where('id', '=', integration.id)
				.execute();

			// Invalidate cache
			cachedIntegration = null;
		},
	};

	// DEK cache
	let cachedDek: string | null = null;

	const getDecryptedDek = async (): Promise<string> => {
		if (cachedDek) return cachedDek;

		const integration = await ctx.getIntegration();
		if (!integration.dek) {
			throw new Error(
				`No DEK found for integration "${integrationName}". Initialize the integration first.`,
			);
		}

		cachedDek = await decryptDEK(integration.dek, kek);
		return cachedDek;
	};

	const getDecryptedConfig = async (): Promise<Record<string, string>> => {
		const integration = await ctx.getIntegration();
		const dek = await getDecryptedDek();
		const config = integration.config as Record<string, string>;

		if (!config || Object.keys(config).length === 0) {
			return {};
		}

		return decryptConfig(config, dek);
	};

	// Serialize config writes: each setter does a read-merge-write of the whole
	// encrypted blob, so parallel setters (e.g. Promise.all([set_a, set_b]))
	// read the same base and the last write silently drops the other's field.
	// Per-instance serialization only — writers in other instances/processes
	// can still race; row-level merge or optimistic locking is the full fix.
	let configWriteChain: Promise<void> = Promise.resolve();
	const updateConfig = (
		updates: Record<string, string | null>,
	): Promise<void> => {
		const run = configWriteChain.then(() => doUpdateConfig(updates));
		configWriteChain = run.catch(() => {});
		return run;
	};

	const doUpdateConfig = async (
		updates: Record<string, string | null>,
	): Promise<void> => {
		const dek = await getDecryptedDek();
		let currentConfig: Record<string, string>;
		try {
			currentConfig = await getDecryptedConfig();
		} catch (err) {
			console.error(
				`[corsair] Failed to decrypt config for integration "${integrationName}", starting fresh:`,
				err,
			);
			currentConfig = {};
		}

		const newConfig = { ...currentConfig };
		for (const [key, value] of Object.entries(updates)) {
			if (value === null) {
				delete newConfig[key];
			} else {
				newConfig[key] = value;
			}
		}

		const encryptedConfig = encryptConfig(newConfig, dek);
		await ctx.updateIntegration({ config: encryptedConfig });
	};

	// Build the key manager
	const manager = {
		get_dek: getDecryptedDek,

		issue_new_dek: async () => {
			const integration = await ctx.getIntegration();
			const newDek = generateDEK();

			// If there's an existing DEK, re-encrypt config; otherwise start fresh
			let newConfig: Record<string, string> = {};
			if (integration.dek) {
				const oldDek = await decryptDEK(integration.dek, kek);
				const config = integration.config as Record<string, string>;
				if (config && Object.keys(config).length > 0) {
					newConfig = reEncryptConfig(config, oldDek, newDek);
				}
			}

			const encryptedNewDek = await encryptDEK(newDek, kek);

			await ctx.updateIntegration({
				config: newConfig,
				dek: encryptedNewDek,
			});

			cachedDek = newDek;
			return newDek;
		},

		// Auto-generated field accessors
		...createFieldAccessors(getDecryptedConfig, updateConfig, allFields),
	};

	return manager as IntegrationKeyManagerFor<T>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Account Key Manager Factory
// ─────────────────────────────────────────────────────────────────────────────

/** Someone signed in again on this account while the old login was still being set up. */
export class OAuthLoginChangedError extends Error {
	constructor() {
		super('OAuth login changed during webhook link resolution');
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'OAuthLoginChangedError';
	}
}

export type AccountKeyManagerOptions<T extends AuthTypes> = {
	authType: T;
	integrationName: string;
	tenantId: string;
	kek: string;
	database: CorsairDatabase;
	/** Extra account-level fields from plugin authConfig */
	extraAccountFields?: readonly string[];
	ensureProvisioned?: () => Promise<void>;
	/** Only write a resolved webhook identity while its grant is current. */
	expectedLogin?: string;
	/** Names the sign-in whose tokens this manager saves. Refreshes keep the name. */
	login?: string;
	/** Scope to one named account. Absent = the default (oldest) account. */
	account?: {
		ref?: string;
		/** Named delivery must still own this row and provider ref at commit. */
		deliveryRowId?: string;
		/**
		 * The full identity `ref` first resolved to, shared with the client's
		 * entity resolver so whichever binds first binds both.
		 */
		binding?: AccountBinding;
	};
};

/** The identity a bound account name first resolved to: set once, read by every consumer of one client. */
export type AccountBinding = { ref?: string };

/**
 * Creates an account-level key manager for the given auth type.
 * The returned manager has auto-generated getters/setters for all fields
 * (base fields for the auth type + any extra fields from plugin authConfig).
 * OAuth2 account managers also include `get_integration_credentials`.
 */
export function createAccountKeyManager<T extends AuthTypes>(
	options: AccountKeyManagerOptions<T>,
): AccountKeyManagerFor<T> {
	const {
		authType,
		integrationName,
		tenantId,
		kek,
		database,
		extraAccountFields = [],
		ensureProvisioned,
		account: scope,
	} = options;

	// Merge base + extra fields
	const allFields = [
		...BASE_AUTH_FIELDS[authType].account,
		...extraAccountFields,
	];

	// Not cached across calls: the /call route keeps one manager per (instance,
	// tenant) alive for the whole process, and a tenant's token is rewritten
	// out-of-band on reconnect / Hub delivery. A cached row served a revoked token.

	// Cache for integration lookup
	let cachedIntegration: {
		id: string;
		config: Record<string, unknown>;
		dek: string | null;
	} | null = null;

	// Once a ref resolves its row id is pinned; the row is still re-read each call.
	let pinnedAccountId: string | undefined;
	// The full identity the scope's name first resolved to. A short name or a
	// label can fit another login after a reconnect, so later calls check this.
	// Shared with the client's entity resolver when it passes one.
	const binding: AccountBinding = scope?.binding ?? {};

	const getIntegration = async () => {
		if (cachedIntegration) return cachedIntegration;

		let provisionAttempted = false;

		while (true) {
			const integration = await database.db
				.selectFrom('corsair_integrations')
				.selectAll()
				.where('name', '=', integrationName)
				.executeTakeFirst();

			if (!integration) {
				if (!provisionAttempted && ensureProvisioned) {
					provisionAttempted = true;
					await ensureProvisioned();
					continue;
				}

				throw new Error(
					`Integration "${integrationName}" not found. Make sure to create the integration first.`,
				);
			}

			cachedIntegration = {
				id: integration.id,
				config: parseConfig(integration.config),
				dek: integration.dek ?? null,
			};

			return cachedIntegration;
		}
	};

	type AccountRow = Awaited<ReturnType<AccountKeyContext['getAccount']>>;
	let accountRead: Promise<AccountRow> | undefined;
	const readAccount = async (): Promise<AccountRow> => {
		let provisionAttempted = false;

		while (true) {
			const integration = await getIntegration();

			const where = { tenantId, integrationId: integration.id };
			let account:
				| { id: string; config: AccountConfig; dek?: string | null }
				| undefined;
			if (!scope) {
				account = await findAccountRow(database.db, where);
			} else {
				if (pinnedAccountId) {
					account = await database.db
						.selectFrom('corsair_accounts')
						.selectAll()
						.where('id', '=', pinnedAccountId)
						.where('tenant_id', '=', tenantId)
						.executeTakeFirst();
					if (
						!account ||
						(scope.ref &&
							!(await answersTo(account, binding.ref ?? scope.ref, kek)))
					) {
						account = undefined;
						pinnedAccountId = undefined;
					}
				}
				// No account named: within one call, the account this call already
				// resolved (call-accounts.ts), so its key and its data match.
				const sameCall = !scope.ref
					? callAccount(database.db, tenantId, integrationName)
					: undefined;
				if (!account && sameCall) {
					account = await database.db
						.selectFrom('corsair_accounts')
						.selectAll()
						.where('id', '=', sameCall)
						.where('tenant_id', '=', tenantId)
						.executeTakeFirst();
				}
				if (!account) {
					// Once bound, by the identity it bound to: never a replacement that only shares the name.
					const asked = binding.ref ?? scope.ref;
					account = await resolveAccount({
						db: database.db,
						kek,
						...where,
						ref: asked,
						useDefault: callUsesDefault(),
					});
					// The entity resolver may have bound first while this lookup was in
					// flight: follow its binding rather than keep a different account.
					if (account && scope.ref && binding.ref && binding.ref !== asked) {
						account = await resolveAccount({
							db: database.db,
							kek,
							...where,
							ref: binding.ref,
						});
					}
					if (account && !scope.ref)
						rememberCallAccount(
							database.db,
							tenantId,
							integrationName,
							account.id,
						);
					if (account && scope.ref) {
						pinnedAccountId = account.id;
						binding.ref ??= (account as { ref?: string }).ref ?? scope.ref;
					}
				}
			}

			if (!account) {
				if (!provisionAttempted && ensureProvisioned) {
					provisionAttempted = true;
					await ensureProvisioned();
					continue;
				}

				throw new Error(
					`Account not found for tenant "${tenantId}" and integration "${integrationName}". Make sure to create the account first.`,
				);
			}

			return {
				id: account.id,
				config: parseConfig(account.config),
				dek: account.dek ?? null,
			};
		}
	};

	const ctx: Omit<AccountKeyContext, 'updateAccount'> = {
		kek,
		integrationName,
		tenantId,

		getIntegration,

		getAccount: () => {
			// Concurrent callers share the read in flight; a settled read is never
			// reused, so a rotated DEK or token is seen by the next call.
			if (accountRead) return accountRead;
			const read = readAccount().finally(() => {
				if (accountRead === read) accountRead = undefined;
			});
			accountRead = read;
			return read;
		},
	};

	// DEK cache keyed to its encrypted source: since the row is re-read each call,
	// a DEK rotated out-of-band must re-decrypt, not reuse a stale key.
	let cachedDek: string | null = null;
	let cachedDekSource: string | null = null;
	let cachedIntegrationDek: string | null = null;

	const dekOf = async (account: AccountRow): Promise<string> => {
		if (!account.dek) {
			throw new Error(
				`No DEK found for account (tenant: "${tenantId}", integration: "${integrationName}"). Initialize the account first.`,
			);
		}

		if (cachedDek && cachedDekSource === account.dek) return cachedDek;

		cachedDek = await decryptDEK(account.dek, kek);
		cachedDekSource = account.dek;
		return cachedDek;
	};

	// In single-account mode a reconnect can give the same row to a
	// different provider login. Labels and other preferences can change
	// without changing that login.
	const oauthKind = authType === 'managed' ? 'Managed' : 'OAuth';
	const getManagedAccountId = async () => {
		const account = await ctx.getAccount();
		const ref = account.config.account_ref;
		return managedIdentity(
			account.id,
			typeof ref === 'string'
				? decryptWithDEK(ref, await dekOf(account))
				: undefined,
		);
	};

	const getDecryptedDek = async (): Promise<string> =>
		dekOf(await ctx.getAccount());

	const getDecryptedIntegrationDek = async (): Promise<string> => {
		if (cachedIntegrationDek) return cachedIntegrationDek;

		const integration = await ctx.getIntegration();
		if (!integration.dek) {
			throw new Error(
				`No DEK found for integration "${integrationName}". Initialize the integration first.`,
			);
		}

		cachedIntegrationDek = await decryptDEK(integration.dek, kek);
		return cachedIntegrationDek;
	};

	const getDecryptedConfig = async (): Promise<Record<string, string>> => {
		const account = await ctx.getAccount();
		const dek = await dekOf(account);
		const config = account.config as Record<string, string>;

		if (!config || Object.keys(config).length === 0) {
			return {};
		}

		return decryptConfig(config, dek);
	};

	const getDecryptedIntegrationConfig = async (): Promise<
		Record<string, string>
	> => {
		const integration = await ctx.getIntegration();
		const dek = await getDecryptedIntegrationDek();
		const config = integration.config as Record<string, string>;

		if (!config || Object.keys(config).length === 0) {
			return {};
		}

		return decryptConfig(config, dek);
	};

	// Serialize config writes — same lost-update hazard as the integration
	// manager above (this is what silently dropped Outlook's refreshed token
	// when its keyBuilder persisted via Promise.all).
	let configWriteChain: Promise<void> = Promise.resolve();
	/** Fields to write, or a function of what the locked row holds now. */
	type ConfigChange =
		| Record<string, string | null>
		| ((current: Record<string, string>) => Record<string, string | null>);

	const updateConfig = (
		change: ConfigChange,
		expectedGrant?: ManagedGrant,
	): Promise<void> => {
		const run = configWriteChain.then(() =>
			doUpdateConfig(change, expectedGrant),
		);
		configWriteChain = run.catch(() => {});
		return run;
	};

	// The short claim and the token commit take the same row lock as other
	// config writes. Provider I/O and waiting on another worker happen outside.
	const lockAccount = async (trx: CorsairDatabase['db'], id: string) => {
		// Touching the row first takes its write lock on Postgres (SQLite has
		// one writer anyway) with SQL both accept, unlike FOR UPDATE.
		await trx
			.updateTable('corsair_accounts')
			.set({ updated_at: new Date() })
			.where('id', '=', id)
			.execute();
		return trx
			.selectFrom('corsair_accounts')
			.selectAll()
			.where('id', '=', id)
			.executeTakeFirst();
	};

	const claimOAuthRefresh = async (expected: ManagedGrant) => {
		const located = await readAccount();
		const inspect = async (account: AccountRow, waiting: boolean) => {
			const dek = await dekOf(account);
			const config = decryptConfig(
				account.config as Record<string, string>,
				dek,
			);
			return inspectRefresh(oauthKind, expected, account.id, config, waiting);
		};
		const claim = await database.db.transaction().execute(async (trx) => {
			const locked = await lockAccount(trx, located.id);
			if (!locked)
				throw new Error(`${oauthKind} account changed during refresh`);
			const account = {
				id: locked.id,
				config: parseConfig(locked.config),
				dek: locked.dek ?? null,
			};
			const result = await inspect(account, false);
			if ('lease' in result) {
				const config = {
					...account.config,
					_oauth_lease: encryptWithDEK(result.lease, await dekOf(account)),
				};
				await trx
					.updateTable('corsair_accounts')
					.set({ config })
					.where('id', '=', account.id)
					.execute();
			}
			return result;
		});
		accountRead = undefined;
		return waitForRefresh(claim, async () =>
			inspect(await readAccount(), true),
		);
	};

	const doUpdateConfig = async (
		change: ConfigChange,
		expectedGrant?: ManagedGrant,
	): Promise<void> => {
		// Read the row ONCE and derive both the DEK and the current config from that
		// same snapshot. Reading them via two separate getAccount() calls lets a DEK
		// rotation land between them, so we'd re-encrypt with a DEK that no longer
		// matches the row — the next read then fails to decrypt and the catch below
		// discards the config. One read keeps DEK and config consistent. A write
		// reads fresh, never a shared read that may predate another writer's commit.
		const located = await readAccount();
		// The row is read again and written in one transaction holding its lock: a
		// name, note or default saved meanwhile (writeAccountChoices, which locks the
		// row too) is kept, never replaced by an older copy.
		const stale = await database.db.transaction().execute(async (trx) => {
			const locked = await lockAccount(trx, located.id);
			if (!locked && expectedGrant) {
				throw new Error(`${oauthKind} credentials changed during refresh`);
			}
			const account = locked ?? located;
			if (!account.dek) {
				throw new Error(
					`No DEK found for account (tenant: "${tenantId}", integration: "${integrationName}"). Initialize the account first.`,
				);
			}
			const dek = await decryptDEK(account.dek, kek);
			let currentConfig: Record<string, string>;
			try {
				// Read straight from the table, the config may still be its JSON text.
				const config = (
					typeof account.config === 'string'
						? JSON.parse(account.config)
						: account.config
				) as Record<string, string>;
				currentConfig =
					!config || Object.keys(config).length === 0
						? {}
						: decryptConfig(config, dek);
			} catch (err) {
				console.error(
					`[corsair] Failed to decrypt config for account (tenant: "${tenantId}", integration: "${integrationName}"), starting fresh:`,
					err,
				);
				currentConfig = {};
			}

			let updates =
				typeof change === 'function' ? change(currentConfig) : change;

			// A profile lookup can finish after a reconnect. Compare under the
			// same row lock as the write, never against the earlier lookup.
			if (
				options.expectedLogin !== undefined &&
				(!locked || currentConfig._oauth_login !== options.expectedLogin)
			) {
				throw new OAuthLoginChangedError();
			}
			if (
				scope?.deliveryRowId &&
				(locked?.id !== scope.deliveryRowId ||
					currentConfig.account_ref !== scope.ref)
			) {
				throw new Error(`${oauthKind} account changed during delivery`);
			}
			if (
				expectedGrant?.accountId !== undefined &&
				managedIdentity(account.id, currentConfig.account_ref) !==
					expectedGrant.accountId
			) {
				// Adding a second login can give an unnamed first account its
				// provider ref. Accept only the same row with the original grant.
				const namedExisting =
					managedIdentity(account.id) === expectedGrant.accountId &&
					(currentConfig.access_token ?? null) === expectedGrant.accessToken &&
					currentConfig.refresh_token === expectedGrant.refreshToken;
				if (!namedExisting)
					throw new Error(`${oauthKind} account changed during refresh`);
			}
			// Compare under the lock. A different refresh token belongs to
			// a new grant and must never be replaced by this response.
			if (
				expectedGrant &&
				currentConfig.refresh_token !== expectedGrant.refreshToken
			) {
				throw new Error(`${oauthKind} credentials changed during refresh`);
			}
			// Expiry allows takeover. Only a replaced lease fences a completed
			// exchange, since a slow commit can outlive its own lease.
			if (
				expectedGrant?.lease &&
				expectedGrant.lease !== currentConfig._oauth_lease
			) {
				throw new Error(
					`${oauthKind} credentials changed during refresh or lease replaced`,
				);
			}
			const markingFailure = '_oauth_lease' in updates;
			const accessChanged =
				!markingFailure &&
				expectedGrant !== undefined &&
				(currentConfig.access_token ?? null) !== expectedGrant.accessToken;
			if (accessChanged) {
				// Even when access was cleared, the retained refresh token was
				// spent. Save only its replacement, never the late access token.
				updates = updates.refresh_token
					? { refresh_token: updates.refresh_token }
					: {};
			}

			// A setter or delivery can change access without changing the
			// refresh token. Keep its owner until the token changes or commits.
			if (
				(authType === 'oauth_2' || authType === 'managed') &&
				(accessChanged ||
					'access_token' in updates ||
					'refresh_token' in updates)
			) {
				if (
					expectedGrant ||
					('refresh_token' in updates &&
						updates.refresh_token !== currentConfig.refresh_token)
				) {
					updates._oauth_lease = null;
				}
				updates._oauth_rotation =
					expectedGrant && !accessChanged && updates.access_token
						? rotationFingerprint(expectedGrant, {
								accessToken: updates.access_token,
								refreshToken:
									updates.refresh_token ?? expectedGrant.refreshToken,
							})
						: null;
			}

			const newConfig = { ...currentConfig };
			for (const [key, value] of Object.entries(updates)) {
				if (value === null) {
					delete newConfig[key];
				} else {
					newConfig[key] = value;
				}
			}

			await trx
				.updateTable('corsair_accounts')
				.set({ config: encryptConfig(newConfig, dek), updated_at: new Date() })
				.where('id', '=', account.id)
				.execute();
			return accessChanged;
		});
		// A read already in flight started before this write.
		accountRead = undefined;
		// Reject only after committing the retained token's rotation.
		if (stale)
			throw new Error(`${oauthKind} credentials changed during refresh`);
	};

	// Build the key manager
	const manager: Record<string, unknown> = {
		get_dek: getDecryptedDek,

		issue_new_dek: async () => {
			const { id } = await readAccount();
			const newDek = generateDEK();
			const encryptedNewDek = await encryptDEK(newDek, kek);

			// A claim, token save or another rotation may have committed since
			// the lookup. Re-seal the current config and data under one lock.
			await database.db.transaction().execute(async (trx) => {
				const row = await lockAccount(trx, id);
				if (!row) throw new Error('Account changed during key rotation');
				const config = parseConfig(row.config) as Record<string, string>;
				let sealed: Record<string, string>;
				if (row.dek) {
					const oldDek = await decryptDEK(row.dek, kek);
					sealed = reEncryptConfig(config, oldDek, newDek);
					await reencryptSealedAccountData(trx, id, oldDek, newDek);
				} else {
					sealed = encryptConfig(config, newDek);
				}
				await trx
					.updateTable('corsair_accounts')
					.set({ config: sealed, dek: encryptedNewDek, updated_at: new Date() })
					.where('id', '=', id)
					.execute();
			});
			accountRead = undefined;
			cachedDek = newDek;
			cachedDekSource = encryptedNewDek;
			return newDek;
		},

		single_flight: async <R>(name: string, run: () => Promise<R>) =>
			singleFlight(database, `${name}:${(await ctx.getAccount()).id}`, run),

		// Auto-generated field accessors
		...createFieldAccessors(getDecryptedConfig, updateConfig, allFields),
	};

	if (authType === 'managed' || authType === 'oauth_2') {
		manager.claimOAuthRefresh = claimOAuthRefresh;
		// 'failed': the exchange was refused, so the next request may try again.
		// 'unknown': no reply arrived, so the next request waits for the lease.
		manager.failOAuthRefresh = (
			expected: ManagedGrant,
			outcome: 'failed' | 'unknown' = 'failed',
		) =>
			updateConfig({ _oauth_lease: `${expected.lease}:${outcome}` }, expected);
		manager.getManagedAccountId = getManagedAccountId;
		// A rotated refresh token must commit with the access token it belongs to.
		manager.saveManagedTokens = function (
			this: { set_expires_at: typeof manager.set_expires_at },
			tokens: RefreshedTokens,
			expiresAt?: string,
			expectedGrant?: ManagedGrant,
		) {
			// Timely and Gumroad wrap the manager with a no-op expiry setter.
			// Keep their non-expiring credentials out of scheduled renewal.
			const saveExpiry =
				!this || this.set_expires_at === manager.set_expires_at;
			return updateConfig(
				(current) => ({
					access_token: tokens.access_token,
					...(expiresAt && saveExpiry ? { expires_at: expiresAt } : {}),
					// The last sign-in's expiry says nothing about a new token that
					// has none and can't be renewed: once it passed, the person would
					// be asked to sign in again. With a refresh token it stays, as a
					// time to renew does no harm.
					...(!expiresAt &&
					saveExpiry &&
					!expectedGrant &&
					!tokens.refresh_token &&
					!current.refresh_token
						? { expires_at: null }
						: {}),
					...(tokens.refresh_token
						? { refresh_token: tokens.refresh_token }
						: {}),
					...(tokens.scope ? { scope: tokens.scope } : {}),
					// Only a refresh compares the grant it replaces. The rest are sign-ins.
					...(expectedGrant ? {} : { _oauth_login: options.login ?? null }),
				}),
				expectedGrant,
			);
		};
	}

	// Add OAuth2-specific get_integration_credentials method
	if (authType === 'oauth_2') {
		manager.get_integration_credentials =
			async (): Promise<OAuth2IntegrationCredentials> => {
				const config = await getDecryptedIntegrationConfig();

				return {
					// Pass extension integration fields through (e.g. gmail's
					// topic_id/pubsub_audience) — subscribe capabilities read them.
					...config,
					client_id: config.client_id || null,
					client_secret: config.client_secret || null,
					redirect_url: config.redirect_url ?? null,
				};
			};
	}

	return manager as AccountKeyManagerFor<T>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Initialization Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Initializes an integration with a new DEK.
 * Call this when creating a new integration or when setting up encryption for the first time.
 */
export async function initializeIntegrationDEK(
	database: CorsairDatabase,
	integrationName: string,
	kek: string,
): Promise<string> {
	const integration = await database.db
		.selectFrom('corsair_integrations')
		.selectAll()
		.where('name', '=', integrationName)
		.executeTakeFirst();

	if (!integration) {
		throw new Error(`Integration "${integrationName}" not found.`);
	}

	const dek = generateDEK();
	const encryptedDek = await encryptDEK(dek, kek);

	await database.db
		.updateTable('corsair_integrations')
		.set({
			dek: encryptedDek,
			updated_at: new Date(),
		})
		.where('id', '=', integration.id)
		.execute();

	return dek;
}

/**
 * Initializes an account with a new DEK.
 * Call this when creating a new account or when setting up encryption for the first time.
 */
export async function initializeAccountDEK(
	database: CorsairDatabase,
	integrationName: string,
	tenantId: string,
	kek: string,
): Promise<string> {
	const integration = await database.db
		.selectFrom('corsair_integrations')
		.selectAll()
		.where('name', '=', integrationName)
		.executeTakeFirst();

	if (!integration) {
		throw new Error(`Integration "${integrationName}" not found.`);
	}

	const account = await findAccountRow(database.db, {
		tenantId,
		integrationId: integration.id,
	});

	if (!account) {
		throw new Error(
			`Account not found for tenant "${tenantId}" and integration "${integrationName}".`,
		);
	}

	const dek = generateDEK();
	const encryptedDek = await encryptDEK(dek, kek);

	await database.db
		.updateTable('corsair_accounts')
		.set({
			dek: encryptedDek,
			updated_at: new Date(),
		})
		.where('id', '=', account.id)
		.execute();

	return dek;
}
