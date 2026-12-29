import { createHubConnectSession } from '../../hub/connect';
import type { HubConnectSessionInput } from '../../hub/types';
import type { CorsairInternalConfig } from '..';
import type { AccountConfig } from '../account-lookup';
import {
	AccountSelectionError,
	listAccounts,
	nameTakenBy,
	readIdentity,
	resolveAccount,
	writeAccountChoices,
} from '../account-lookup';
import { createIntegrationKeyManager } from '../auth/key-manager';
import {
	getPluginAuthStatusForTenant,
	mapPluginAuthStatusToConnectionState,
} from '../auth/plugin-auth-status';
import type { RevokableAccount, RevokeOutcome } from '../auth/revoke';
import {
	getAccountRevoke,
	revokeDeleted,
	revokeUrlOf,
	runAccountRevoke,
} from '../auth/revoke';
import {
	DEFAULT_CONNECT_LINK_TTL_MS,
	encodeOAuthState,
	signState,
} from '../auth/state';
import { BASE_AUTH_FIELDS } from '../auth/types';
import { buildCorsairClient } from '../client';
import { hasManualConnectConfig } from '../config/manual-connect';
import { ConnectError, resolveConnectLink } from '../connect';
import type { AuthTypes } from '../constants';
import { enrichPermissionWithApprovalUrl } from '../permissions';
import type { CorsairPlugin, OAuthConfig } from '../plugins';
import { requireCorsairPlugin } from '../utils/corsair-instance';
import { badRequest, ManagementApiError, notFound } from './errors';
import type {
	ConnectionStatus,
	ConnectLink,
	CreateConnectLinkInput,
	CreateTenantInput,
	DisconnectInput,
	DisconnectResult,
	ManagementOk,
	OAuthCallbackInput,
	OAuthCallbackResult,
	PermissionRecord,
	PluginInfo,
	ResolvedConnectLink,
	Tenant,
	UpdateAccountInput,
	UpdateAccountResult,
} from './types';

// ─────────────────────────────────────────────────────────────────────────────
// Core operations for the management control plane.
//
// These pure functions are the single source of truth. Both the HTTP handler
// and the in-process `corsair.manage.*` namespace dispatch into the same ops,
// so HTTP and in-process callers see identical behavior.
// ─────────────────────────────────────────────────────────────────────────────

// ── plugin describe ────────────────────────────────────────────────────────

function findPlugin(
	internal: CorsairInternalConfig,
	pluginId: string,
): CorsairPlugin {
	return requireCorsairPlugin(internal, pluginId, (message) =>
		notFound(message),
	);
}

type PluginCredState = {
	configured: boolean;
	missingFields: string[];
};

async function getIntegrationCredState(
	plugin: CorsairPlugin,
	internal: CorsairInternalConfig,
): Promise<PluginCredState> {
	const authType = (plugin.options as { authType?: AuthTypes } | undefined)
		?.authType;
	if (!authType || !internal.database || !internal.kek) {
		return { configured: false, missingFields: [] };
	}

	const km = createIntegrationKeyManager({
		authType,
		integrationName: plugin.id,
		kek: internal.kek,
		database: internal.database,
	});

	const fieldNames = BASE_AUTH_FIELDS[authType]
		.integration as readonly string[];
	// `IntegrationKeyManagerFor<AuthTypes>` is a public type whose accessors are
	// generated per-auth-type via template literals; indexing it with a runtime
	// `get_${field}` string isn't expressible in TS without a structural shim,
	// and exposing a public `Record<string, ...>` interface would weaken the
	// stricter type used elsewhere. The unknown→record double cast is local to
	// this loop and bounded by `BASE_AUTH_FIELDS[authType].integration`.
	const kmAny = km as unknown as Record<string, () => Promise<string | null>>;
	// If the integration row or DEK hasn't been seeded yet (setupCorsair not
	// run), the underlying getter throws. Treat that as "all fields missing"
	// so /plugins and /connection-status stay 200 on a fresh install.
	let values: Array<string | null>;
	try {
		values = await Promise.all(fieldNames.map((f) => kmAny[`get_${f}`]!()));
	} catch {
		values = fieldNames.map(() => null);
	}
	const missingFields = fieldNames.filter((_, i) => values[i] == null);

	// For OAuth2, "configured" means client_id + client_secret are present.
	// redirect_url is treated as optional. For non-OAuth types, configured
	// means every required field is present.
	let configured: boolean;
	if (authType === 'oauth_2') {
		configured =
			!missingFields.includes('client_id') &&
			!missingFields.includes('client_secret');
	} else {
		configured = missingFields.length === 0;
	}

	return { configured, missingFields };
}

export async function describePlugin(
	plugin: CorsairPlugin,
	internal: CorsairInternalConfig,
): Promise<PluginInfo> {
	const authType =
		(plugin.options as { authType?: AuthTypes } | undefined)?.authType ?? null;
	const oauthConfig = (plugin as { oauthConfig?: OAuthConfig }).oauthConfig;
	const { configured, missingFields } = await getIntegrationCredState(
		plugin,
		internal,
	);

	return {
		id: plugin.id,
		authType,
		configured,
		missingFields,
		oauth: oauthConfig
			? {
					providerName: oauthConfig.providerName,
					scopes: oauthConfig.scopes,
					requiresRegisteredRedirect: !!oauthConfig.requiresRegisteredRedirect,
				}
			: null,
	};
}

// ── ok ─────────────────────────────────────────────────────────────────────

export function ok(): ManagementOk {
	return { ok: true };
}

// ── plugins ────────────────────────────────────────────────────────────────

export async function listPlugins(
	internal: CorsairInternalConfig,
): Promise<PluginInfo[]> {
	return Promise.all(internal.plugins.map((p) => describePlugin(p, internal)));
}

export async function getPlugin(
	internal: CorsairInternalConfig,
	pluginId: string,
): Promise<PluginInfo> {
	const plugin = findPlugin(internal, pluginId);
	return describePlugin(plugin, internal);
}

// ── tenants ────────────────────────────────────────────────────────────────

// Identity is sealed, so without a kek the account lists without ref/label.
async function tenantAccount(
	internal: CorsairInternalConfig,
	r: {
		accountId: string;
		config: AccountConfig;
		dek?: string | null;
		integrationName: string;
	},
): Promise<Tenant['accounts'][number]> {
	const identity = internal.kek ? await readIdentity(r, internal.kek) : {};
	return {
		integrationName: r.integrationName,
		accountId: r.accountId,
		...identity,
		hasCredentials: !!r.dek,
	};
}

async function listAccountSummariesForTenant(
	internal: CorsairInternalConfig,
	tenantId: string,
): Promise<Tenant['accounts']> {
	if (!internal.database) return [];

	const rows = await internal.database.db
		.selectFrom('corsair_accounts as a')
		.innerJoin('corsair_integrations as i', 'i.id', 'a.integration_id')
		.select([
			'a.id as accountId',
			'a.config as config',
			'a.dek as dek',
			'i.name as integrationName',
		])
		.where('a.tenant_id', '=', tenantId)
		.orderBy('a.created_at', 'asc')
		.orderBy('a.id', 'asc')
		.execute();

	return Promise.all(rows.map((r) => tenantAccount(internal, r)));
}

export async function describeTenant(
	internal: CorsairInternalConfig,
	tenantId: string,
): Promise<Tenant> {
	const accounts = await listAccountSummariesForTenant(internal, tenantId);
	const connectedPlugins = [
		...new Set(
			accounts.filter((a) => a.hasCredentials).map((a) => a.integrationName),
		),
	];
	return { id: tenantId, accounts, connectedPlugins };
}

export async function listTenants(
	internal: CorsairInternalConfig,
): Promise<Tenant[]> {
	// Single grouped JOIN, assembled in memory. Previously this fanned out one
	// `describeTenant` query per tenant, which N+1'd dashboards with many
	// tenants (51 queries at 50 tenants). Now: one query, bounded cost.
	const tenants = new Map<string, Tenant>();
	tenants.set('default', { id: 'default', accounts: [], connectedPlugins: [] });

	if (internal.database) {
		const rows = await internal.database.db
			.selectFrom('corsair_accounts as a')
			.innerJoin('corsair_integrations as i', 'i.id', 'a.integration_id')
			.select([
				'a.tenant_id',
				'a.id as accountId',
				'a.config as config',
				'a.dek as dek',
				'i.name as integrationName',
			])
			.orderBy('a.created_at', 'asc')
			.orderBy('a.id', 'asc')
			.execute();
		const summaries = await Promise.all(
			rows.map((r) => tenantAccount(internal, r)),
		);

		for (const [i, r] of rows.entries()) {
			const tenantId = r.tenant_id;
			if (!tenantId) continue;
			let t = tenants.get(tenantId);
			if (!t) {
				t = { id: tenantId, accounts: [], connectedPlugins: [] };
				tenants.set(tenantId, t);
			}
			const hasCredentials = !!r.dek;
			t.accounts.push(summaries[i]!);
			if (hasCredentials && !t.connectedPlugins.includes(r.integrationName)) {
				t.connectedPlugins.push(r.integrationName);
			}
		}
	}

	return [...tenants.values()];
}

export async function getTenant(
	internal: CorsairInternalConfig,
	id: string,
): Promise<Tenant> {
	if (!id) throw badRequest('Tenant id must be a non-empty string');
	return describeTenant(internal, id);
}

export async function createTenant(
	internal: CorsairInternalConfig,
	input: CreateTenantInput,
): Promise<Tenant> {
	const id = input?.id?.trim();
	if (!id) {
		throw badRequest('Tenant id is required', {
			missingFields: ['id'],
		});
	}
	// Implicit tenant model: no row written. Materializes when first
	// account is linked. We just describe and return.
	return describeTenant(internal, id);
}

// ── connection status ──────────────────────────────────────────────────────

export async function getConnectionStatus(
	internal: CorsairInternalConfig,
	tenantId: string | undefined,
): Promise<ConnectionStatus> {
	const effectiveTenantId = tenantId?.trim() || 'default';
	const result: ConnectionStatus = {};

	const authStatuses = await getPluginAuthStatusForTenant(
		internal,
		effectiveTenantId,
	);

	for (const status of authStatuses) {
		result[status.plugin] = mapPluginAuthStatusToConnectionState(status);
	}

	for (const plugin of internal.plugins) {
		if (!(plugin.id in result)) {
			const authType = (plugin.options as { authType?: AuthTypes } | undefined)
				?.authType;
			if (!authType || !internal.database || !internal.kek) {
				result[plugin.id] = 'missing_credentials';
			} else {
				result[plugin.id] = 'not_connected';
			}
		}
	}

	return result;
}

const MAX_NAME = 60;
const MAX_NOTE = 280;

function choiceString(
	// unknown: straight from a request body (JSON), checked here before use.
	value: unknown,
	field: 'name' | 'note',
	max: number,
): string | null | undefined {
	if (value === undefined || value === null) return value as undefined | null;
	if (typeof value !== 'string')
		throw badRequest(`${field} must be a string or null`);
	const trimmed = value.trim();
	// An empty name or note clears it, as null does.
	if (!trimmed) return null;
	if (trimmed.length > max)
		throw badRequest(`${field} is longer than ${max} characters`);
	// A name is written in `{ as }`: one line, no control characters. A note
	// may run over several lines (\n, \r\n) and hold tabs, nothing else unprintable.
	const controls =
		field === 'name'
			? /[\u0000-\u001f\u007f]/
			: /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
	if (controls.test(trimmed))
		throw badRequest(`${field} has a control character`);
	return field === 'note' ? trimmed.replace(/\r\n?/g, '\n') : trimmed;
}

/**
 * Names an account, gives agents a note about it, or makes it the one a call
 * with no account goes to. A name must pick this account alone: one another
 * account already answers to (its name, id, address or short name) is refused
 * with 409. Setting a default clears it on the tenant's other accounts of the
 * plugin. Answers with the account as it now reads.
 */
export async function updateAccount(
	internal: CorsairInternalConfig,
	input: UpdateAccountInput,
): Promise<UpdateAccountResult> {
	const rawPlugin = input?.plugin;
	if (typeof rawPlugin !== 'string' || !rawPlugin.trim()) {
		throw badRequest('plugin is required', { missingFields: ['plugin'] });
	}
	const plugin = rawPlugin.trim();
	findPlugin(internal, plugin);
	const rawTenantId = input?.tenantId;
	// A tenant given as anything but a string is refused, not read as the default tenant.
	if (rawTenantId != null && typeof rawTenantId !== 'string') {
		throw badRequest('tenantId must be a string');
	}
	const tenantId = rawTenantId?.trim() || 'default';
	const account = typeof input.account === 'string' ? input.account.trim() : '';
	if (!account)
		throw badRequest('account is required', { missingFields: ['account'] });
	const name = choiceString(input.name, 'name', MAX_NAME);
	const note = choiceString(input.note, 'note', MAX_NOTE);
	if (input.default !== undefined && typeof input.default !== 'boolean') {
		throw badRequest('default must be true or false');
	}
	if (name === undefined && note === undefined && input.default === undefined) {
		throw badRequest('nothing to change: give name, note or default');
	}
	if (!internal.database)
		throw notFound(`No account "${account}" for "${plugin}"`);
	// Names and notes are sealed with the account's own key.
	if (!internal.kek) throw badRequest('accounts can be named only with a kek');
	const kek = internal.kek;

	const db = internal.database.db;
	const integration = await db
		.selectFrom('corsair_integrations')
		.select(['id'])
		.where('name', '=', plugin)
		.executeTakeFirst();
	if (!integration) throw notFound(`No account "${account}" for "${plugin}"`);

	return db.transaction().execute(async (trx) => {
		// The same lock connect and disconnect take, so two edits can't both set a default.
		if (internal.database?.isPg === true) {
			await trx
				.selectFrom('corsair_integrations')
				.select('id')
				.where('name', '=', plugin)
				.forUpdate()
				.execute();
		}
		const scope = { db: trx, kek, integrationId: integration.id, tenantId };
		let target: Awaited<ReturnType<typeof resolveAccount>>;
		try {
			target = await resolveAccount({ ...scope, ref: account });
		} catch (error) {
			if (!(error instanceof AccountSelectionError)) throw error;
			if (error.code === 'account_required') throw badRequest(error.message);
			throw notFound(error.message);
		}
		if (!target) throw notFound(`No account "${account}" for "${plugin}"`);
		const all = await listAccounts(scope);
		if (name) {
			const other = nameTakenBy(all, target.id, name);
			if (other) {
				throw new ManagementApiError(
					409,
					'name_taken',
					`"${name}" already picks another ${plugin} account (${other.name ?? other.label ?? other.ref ?? other.id}). Choose another name.`,
				);
			}
		}
		// Each row is read again and locked as it is written, so a token refresh
		// saved meanwhile survives the edit.
		const lockRow = internal.database?.isPg === true;
		await writeAccountChoices(
			trx,
			target.id,
			kek,
			{ name, note, isDefault: input.default },
			{ lockRow },
		);
		if (input.default === true) {
			for (const other of all) {
				if (other.id !== target.id && other.isDefault) {
					await writeAccountChoices(
						trx,
						other.id,
						kek,
						{ isDefault: false },
						{ lockRow },
					);
				}
			}
		}
		const after = (await listAccounts(scope)).find((a) => a.id === target.id);
		return {
			ok: true as const,
			account: {
				id: target.id,
				...(after?.ref ? { ref: after.ref } : {}),
				...(after?.label ? { label: after.label } : {}),
				...(after?.name ? { name: after.name } : {}),
				...(after?.note ? { note: after.note } : {}),
				...(after?.isDefault ? { isDefault: true } : {}),
			},
		};
	});
}

/**
 * Removes a tenant's stored connection for a plugin: deletes the account row
 * (the encrypted credentials) and its account-scoped entities and events in one
 * transaction. The approval queue (`corsair_permissions`) is left alone — it has
 * its own `(tenant_id, plugin)` lifecycle and expiry. Idempotent: a missing
 * connection resolves to `{ disconnected: false }` rather than an error, so
 * callers can revoke blindly.
 */
export async function disconnectConnection(
	internal: CorsairInternalConfig,
	input: DisconnectInput,
): Promise<DisconnectResult> {
	const rawPlugin = input?.plugin;
	if (typeof rawPlugin !== 'string' || !rawPlugin.trim()) {
		throw badRequest('plugin is required', { missingFields: ['plugin'] });
	}
	const plugin = rawPlugin.trim();
	const pluginDef = findPlugin(internal, plugin); // 404 for an unknown plugin
	const rawTenantId = input?.tenantId;
	if (rawTenantId != null && typeof rawTenantId !== 'string') {
		throw badRequest('tenantId must be a string');
	}
	const tenantId = rawTenantId?.trim() || 'default';
	const rawAccount = input?.account;
	if (
		rawAccount !== undefined &&
		(typeof rawAccount !== 'string' || !rawAccount.trim())
	) {
		throw badRequest('account must be a non-empty string');
	}
	const account = rawAccount?.trim();
	if (!internal.database) return { ok: true, disconnected: false };

	const db = internal.database.db;
	const integration = await db
		.selectFrom('corsair_integrations')
		.select(['id'])
		.where('name', '=', plugin)
		.executeTakeFirst();
	if (!integration) return { ok: true, disconnected: false };

	// Serialize with the account writers (ensureAccount / ensureIntegrationAccountRow)
	// by locking the integration row first inside the transaction. All three
	// operations take the same lock before they read-then-write accounts, so a
	// connect and a disconnect cannot interleave and leave live credentials behind.
	// On SQLite the single-writer model provides the same guarantee without a lock.
	let disconnected = false;
	// A plugin's own sign-out hook replaces the RFC 7009 path. It runs before
	// the delete, outside its transaction: the key comes from the row, and a
	// refresh saved while getting it must not wait on the lock held below.
	const revokeUrl =
		input.revoke === true && !pluginDef.revokeAccount
			? revokeUrlOf(pluginDef)
			: undefined;
	const signOut =
		input.revoke === true && pluginDef.revokeAccount && internal.kek
			? await signOutAccounts(
					internal,
					pluginDef,
					integration.id,
					tenantId,
					account,
				)
			: undefined;
	let deleted: RevokableAccount[] = [];
	await db.transaction().execute(async (trx) => {
		if (internal.database?.isPg === true) {
			await trx
				.selectFrom('corsair_integrations')
				.select('id')
				.where('name', '=', plugin)
				.forUpdate()
				.execute();
		}

		let accountId: string | undefined;
		if (account !== undefined && signOut) {
			// The account the hook signed out, not the name looked up again: a
			// rename while the hook ran could point the name at another account.
			accountId = signOut.ids[0];
			if (!accountId) return;
		} else if (account !== undefined) {
			try {
				accountId = (
					await resolveAccount({
						db: trx,
						kek: internal.kek,
						integrationId: integration.id,
						tenantId,
						ref: account,
					})
				)?.id;
			} catch (error) {
				if (!(error instanceof AccountSelectionError)) throw error;
				// An ambiguous label must not look like "nothing to disconnect".
				if (error.code === 'account_required') throw badRequest(error.message);
			}
			if (!accountId) return;
		}

		const accountsForPair = trx
			.selectFrom('corsair_accounts')
			.select('id')
			.where('tenant_id', '=', tenantId)
			.where('integration_id', '=', integration.id)
			.$if(!!accountId, (q) => q.where('id', '=', accountId as string));
		// Read before the delete: the tokens to revoke go with the rows.
		if (revokeUrl) {
			deleted = await trx
				.selectFrom('corsair_accounts')
				.select(['id', 'tenant_id as tenantId', 'config', 'dek'])
				.where('tenant_id', '=', tenantId)
				.where('integration_id', '=', integration.id)
				.$if(!!accountId, (q) => q.where('id', '=', accountId as string))
				.execute();
		}
		await trx
			.deleteFrom('corsair_events')
			.where('account_id', 'in', accountsForPair)
			.execute();
		await trx
			.deleteFrom('corsair_entities')
			.where('account_id', 'in', accountsForPair)
			.execute();
		const removed = await trx
			.deleteFrom('corsair_accounts')
			.where('tenant_id', '=', tenantId)
			.where('integration_id', '=', integration.id)
			.$if(!!accountId, (q) => q.where('id', '=', accountId as string))
			.executeTakeFirst();
		disconnected = (removed.numDeletedRows ?? 0n) > 0n;
	});

	if (signOut?.outcome) {
		return { ok: true, disconnected, revoke: signOut.outcome };
	}
	// After the commit, so "still signed in" sees only the accounts that remain.
	if (revokeUrl && disconnected && internal.kek) {
		const revoke = await revokeDeleted({
			db,
			kek: internal.kek,
			plugins: internal.plugins,
			revokeUrl,
			plugin,
			deleted,
			lockConnects: internal.database.isPg === true,
		});
		return { ok: true, disconnected, revoke };
	}
	return { ok: true, disconnected };
}

/**
 * Runs the plugin's `revokeAccount` for each account the disconnect is about
 * to remove, each through a client held to that account, so the key is the
 * one an endpoint call would get (refreshed through Hub or the token endpoint
 * when needed). Returns the accounts it chose, so a named disconnect deletes
 * that same row, and how each sign-out went (none when there were no
 * accounts). An ambiguous name is refused with 400 and an unknown one
 * disconnects nothing; a failed lookup throws, so nothing is deleted unsigned.
 * A hook that throws or hangs counts as failed. Runs
 * before the delete, so an account connected between the two (only when no
 * account is named) is removed without being signed out.
 */
async function signOutAccounts(
	internal: CorsairInternalConfig,
	pluginDef: CorsairPlugin,
	integrationId: string,
	tenantId: string,
	account: string | undefined,
): Promise<{ ids: string[]; outcome?: RevokeOutcome } | undefined> {
	const database = internal.database;
	if (!database) return undefined;
	let ids: string[];
	try {
		if (account !== undefined) {
			const found = await resolveAccount({
				db: database.db,
				kek: internal.kek,
				integrationId,
				tenantId,
				ref: account,
			});
			ids = found ? [found.id] : [];
		} else {
			const rows = await database.db
				.selectFrom('corsair_accounts')
				.select('id')
				.where('tenant_id', '=', tenantId)
				.where('integration_id', '=', integrationId)
				.execute();
			ids = rows.map((r) => r.id);
		}
	} catch (error) {
		// Settled here, not looked up again by the delete: a rename meanwhile
		// could make the name match an account that was never signed out.
		if (error instanceof AccountSelectionError) {
			if (error.code === 'account_required') throw badRequest(error.message);
			return { ids: [] };
		}
		// Anything else fails the disconnect before it deletes: removing accounts
		// it couldn't sign out, and saying nothing about it, would leave grants behind.
		throw error;
	}
	if (ids.length === 0) return { ids };

	const outcome: RevokeOutcome = {
		revoked: 0,
		shared: 0,
		failed: 0,
		noToken: 0,
	};
	const results = await Promise.all(
		ids.map(async (id) => {
			try {
				// Only this plugin, held to this account; no connect links, since
				// nobody is there to open one.
				// Cast: CorsairClient<[plugin]> is keyed by the plugin's literal id,
				// which a CorsairPlugin from the instance's list doesn't carry, so
				// the plugin's api object is read by name.
				const client = buildCorsairClient([pluginDef], {
					database,
					tenantId,
					kek: internal.kek,
					// For data-at-rest encryption and the account mode. Without its
					// database, a row deleted meanwhile is not provisioned again.
					internalConfig: { ...internal, database: undefined },
					manualConfig: internal.manual,
					hubConfig: internal.hub,
					accounts: { [pluginDef.id]: id },
					connectLinks: false,
				}) as unknown as Record<string, object | undefined>;
				const handle = getAccountRevoke(client[pluginDef.id]);
				return handle ? await runAccountRevoke(handle) : 'failed';
			} catch {
				return 'failed' as const;
			}
		}),
	);
	for (const result of results) outcome[result]++;
	return { ids, outcome };
}

// ── permissions ────────────────────────────────────────────────────────────

export async function getPermission(
	internal: CorsairInternalConfig,
	id: string,
): Promise<PermissionRecord> {
	if (!internal.database) {
		throw notFound(`Permission '${id}' not found`);
	}
	const record = await internal.database.db
		.selectFrom('corsair_permissions')
		.selectAll()
		.where('id', '=', id)
		.executeTakeFirst();
	if (!record) throw notFound(`Permission '${id}' not found`);
	return enrichPermissionWithApprovalUrl(internal, record);
}

// ── connect / OAuth ────────────────────────────────────────────────────────

function assertOAuthConfigured(plugin: CorsairPlugin): void {
	const cfg = (plugin as { oauthConfig?: OAuthConfig }).oauthConfig;
	if (!cfg) {
		throw badRequest(`Plugin '${plugin.id}' has no oauthConfig`);
	}
}

function requireManualConfig(
	internal: CorsairInternalConfig,
): NonNullable<CorsairInternalConfig['manual']> {
	if (!internal.manual) {
		throw new ManagementApiError(
			500,
			'connect_not_configured',
			'createCorsair was not given manual config. Set { manual: { baseUrl, redirectUri } } to enable manual connect routes.',
		);
	}
	return internal.manual;
}

function requireManualConnectConfig(
	internal: CorsairInternalConfig,
): NonNullable<CorsairInternalConfig['manual']> & {
	baseUrl: string;
	redirectUri: string;
} {
	const manual = requireManualConfig(internal);
	if (!manual.baseUrl?.trim() || !manual.redirectUri?.trim()) {
		throw new ManagementApiError(
			500,
			'connect_not_configured',
			'Manual connect requires manual.baseUrl and manual.redirectUri. Use hub for hosted connect, or set both URLs for manual OAuth.',
		);
	}
	return manual as NonNullable<CorsairInternalConfig['manual']> & {
		baseUrl: string;
		redirectUri: string;
	};
}

function assertConnectModeConfigured(internal: CorsairInternalConfig): void {
	const hasHub = Boolean(internal.hub);
	const hasManualConnect = hasManualConnectConfig(internal.manual);
	if (!hasHub && !hasManualConnect) {
		throw new ManagementApiError(
			500,
			'connect_not_configured',
			'createCorsair was not given connect config. Set hub: { ... } for Hub mode, or manual: { baseUrl, redirectUri } for manual connect.',
		);
	}
}

function requireDatabaseForConnect(internal: CorsairInternalConfig): void {
	if (!internal.database || !internal.kek) {
		throw new ManagementApiError(
			500,
			'database_not_configured',
			'A database and kek are required to issue connect links.',
		);
	}
}

async function createManualConnectLink(
	internal: CorsairInternalConfig,
	input: CreateConnectLinkInput,
): Promise<ConnectLink> {
	const pluginId = input?.plugin?.trim();
	if (!pluginId) {
		throw badRequest('Plugin id is required', { missingFields: ['plugin'] });
	}
	const tenantId = input.tenantId?.trim() || 'default';

	const plugin = findPlugin(internal, pluginId);
	assertOAuthConfigured(plugin);
	const manual = requireManualConnectConfig(internal);
	requireDatabaseForConnect(internal);

	// Surface unset client creds as data, matching /plugins behavior.
	const cred = await getIntegrationCredState(plugin, internal);
	if (!cred.configured) {
		throw new ManagementApiError(
			400,
			'missing_credentials',
			`Plugin '${pluginId}' is missing OAuth client credentials`,
			{ missingFields: cred.missingFields },
		);
	}

	const state = signState(encodeOAuthState(pluginId, tenantId), internal.kek);
	let url: URL;
	try {
		url = new URL(manual.baseUrl);
	} catch {
		throw new ManagementApiError(
			500,
			'connect_misconfigured',
			'manual.baseUrl is not a valid URL. Set a full URL including protocol (e.g. https://app.example.com/connect).',
		);
	}
	url.searchParams.set('state', state);

	return {
		connectUrl: url.toString(),
		expiresAt: new Date(Date.now() + DEFAULT_CONNECT_LINK_TTL_MS).toISOString(),
		tenantId,
	};
}

async function createHubModeConnectLink(
	corsair: unknown,
	internal: CorsairInternalConfig,
	input: CreateConnectLinkInput,
): Promise<ConnectLink> {
	requireDatabaseForConnect(internal);

	const tenantId = input.tenantId?.trim() || 'default';

	const connectInput: HubConnectSessionInput = {
		tenantId,
		oauthMode: input.oauthMode,
	};

	const pluginId = input.plugin?.trim();
	if (pluginId) {
		connectInput.plugin = pluginId;
	}
	const providerName = input.providerName?.trim();
	if (providerName) {
		connectInput.providerName = providerName;
	}

	const session = await createHubConnectSession(corsair, connectInput);
	return {
		connectUrl: session.connectUrl,
		expiresAt: session.expiresAt,
		tenantId,
	};
}

export async function createConnectLink(
	corsair: unknown,
	internal: CorsairInternalConfig,
	input: CreateConnectLinkInput,
): Promise<ConnectLink> {
	assertConnectModeConfigured(internal);

	if (internal.hub) {
		return createHubModeConnectLink(corsair, internal, input);
	}

	return createManualConnectLink(internal, input);
}

export async function resolveConnect(
	// `unknown` matches the underlying `resolveConnectLink` signature — the
	// existing OAuth utilities read the CORSAIR_INTERNAL symbol and never
	// touch the public client shape. See managementHandler for the same
	// rationale.
	corsair: unknown,
	internal: CorsairInternalConfig,
	state: string,
): Promise<ResolvedConnectLink> {
	if (internal.hub && !hasManualConnectConfig(internal.manual)) {
		throw new ManagementApiError(
			400,
			'hub_mode',
			'resolve is not used with hub config. Redirect users to connectUrl from createLink.',
		);
	}

	const trimmed = state?.trim();
	if (!trimmed) {
		throw badRequest('state is required', { missingFields: ['state'] });
	}
	// Guard up front so a missing connect block returns the same
	// `connect_not_configured` code as the other connect routes, rather than
	// falling through to a generic resolve_failed when resolveConnectLink
	// throws on a missing redirectUri.
	requireManualConnectConfig(internal);
	try {
		return await resolveConnectLink(corsair, trimmed);
	} catch (err) {
		if (err instanceof ConnectError) {
			switch (err.code) {
				case 'invalid_state':
					throw badRequest('Invalid or expired state');
				case 'client_id_not_configured':
					throw new ManagementApiError(
						400,
						'missing_credentials',
						'OAuth client_id is not configured for this plugin',
						{ missingFields: ['client_id'] },
					);
				case 'no_redirect_uri':
					// Already guarded above via requireManualConfig; fall through.
					break;
			}
		}
		// Unknown causes surface as a generic resolve_failed — never the raw
		// upstream message, which could include details we don't want echoed.
		throw new ManagementApiError(
			500,
			'resolve_failed',
			'Could not resolve connect link. Check server logs for details.',
		);
	}
}

export async function completeOAuthCallback(
	// `unknown` matches the underlying `processOAuthCallback` signature — see
	// resolveConnect / managementHandler for the same rationale.
	corsair: unknown,
	internal: CorsairInternalConfig,
	input: OAuthCallbackInput,
): Promise<OAuthCallbackResult> {
	if (internal.hub && !hasManualConnectConfig(internal.manual)) {
		throw new ManagementApiError(
			400,
			'hub_mode',
			'oauthCallback is not used with hub config. Hub delivers tokens to your deliveryUrl.',
		);
	}

	const code = input?.code?.trim();
	const state = input?.state?.trim();
	const missing: string[] = [];
	if (!code) missing.push('code');
	if (!state) missing.push('state');
	if (missing.length) {
		throw badRequest('Missing required fields', { missingFields: missing });
	}

	const manual = requireManualConnectConfig(internal);

	// Lazy import to avoid a management → oauth → core import cycle at module
	// load. By call time the oauth module is fully resolved. The type-only
	// import below is erased and contributes no cycle.
	const { processOAuthCallback } = await import('../../oauth');
	type OAuthCallbackErrorShape = import('../../oauth').OAuthCallbackError;

	try {
		return await processOAuthCallback(corsair, {
			code: code!,
			state: state!,
			redirectUri: manual.redirectUri,
			callbackParams: input.callbackParams,
		});
	} catch (err) {
		// Class identity check via `name` so we don't have to import the class
		// value statically and reintroduce the cycle.
		if (err instanceof Error && err.name === 'OAuthCallbackError') {
			const oauthErr = err as OAuthCallbackErrorShape;
			switch (oauthErr.code) {
				case 'invalid_state':
					throw badRequest('Invalid or expired state');
				case 'credentials_not_configured':
					throw new ManagementApiError(
						400,
						'missing_credentials',
						'OAuth client credentials are not configured for this plugin',
						{ missingFields: ['client_id', 'client_secret'] },
					);
				// Ours, not the provider's: the message names only the plugin
				// and the caller's own tenant and account.
				case 'account_required':
				case 'account_unnamed':
				case 'account_limit':
					throw new ManagementApiError(400, oauthErr.code, oauthErr.message);
				case 'account_not_found':
					throw new ManagementApiError(404, oauthErr.code, oauthErr.message);
			}
		}
		// Unknown causes surface as a generic 502 — provider responses stay
		// on the server. processOAuthCallback wraps the OAuth provider's raw
		// response inside its thrown Error, so the message may carry
		// provider-specific details we don't want to echo to clients.
		throw new ManagementApiError(
			502,
			'oauth_callback_failed',
			'OAuth callback did not complete. Check server logs for details.',
		);
	}
}

export async function getPermissionByToken(
	internal: CorsairInternalConfig,
	token: string,
): Promise<PermissionRecord> {
	// Token is a short-lived authorization credential — never echo it back in
	// error messages or response bodies where it could end up in logs.
	if (!internal.database) {
		throw notFound('Permission not found');
	}
	const record = await internal.database.db
		.selectFrom('corsair_permissions')
		.selectAll()
		.where('token', '=', token)
		.executeTakeFirst();
	if (!record) {
		throw notFound('Permission not found');
	}
	return enrichPermissionWithApprovalUrl(internal, record);
}

export async function lookupPermission(
	internal: CorsairInternalConfig,
	input: { id: string } | { token: string },
): Promise<PermissionRecord> {
	if ('id' in input) {
		return getPermission(internal, input.id);
	}
	return getPermissionByToken(internal, input.token);
}
