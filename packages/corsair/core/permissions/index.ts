import { AsyncLocalStorage } from 'node:async_hooks';
import { randomBytes } from 'node:crypto';
import { v4 as uuidv4 } from 'uuid';
import type { CorsairPermission } from '../../db';
import type { CorsairDatabase } from '../../db/kysely/database';
import type {
	EndpointMetaEntry,
	EndpointRiskLevel,
	PermissionMode,
	PermissionPolicy,
} from '../plugins';
import type { ApprovalClaim } from './claim';
import {
	CLAIM_ABANDONED_MS,
	claimApproval,
	retireApproval,
	takeApproval,
} from './claim';
import { PermissionRequiredError } from './errors/permission-required';

// ─────────────────────────────────────────────────────────────────────────────
// Permission Mode Scope
// ─────────────────────────────────────────────────────────────────────────────

/** Per-account modes: plugin id → account (its id, ref or label) → mode. */
export type AccountModes = Record<string, Record<string, PermissionMode>>;

export type PluginModes = Record<string, PermissionMode>;

/**
 * A caller's mode: one for every call, or a default with modes per plugin and
 * per account.
 */
export type ModeScope =
	| PermissionMode
	| { mode?: PermissionMode; plugins?: PluginModes; accounts?: AccountModes };

/** The names an account answers to, any of which a mode can be keyed by. */
export type AccountNames = { id: string; ref?: string; label?: string };

type ScopeEntry = {
	mode?: PermissionMode;
	plugins?: PluginModes;
	accounts?: AccountModes;
};

/**
 * The modes the caller set for the current call, outermost first. Applies to
 * every endpoint call inside the scope, including plugins that carry no mode
 * of their own, and composes with one that does.
 */
const modeScope = new AsyncLocalStorage<ScopeEntry[]>();

// A scalar works only because PERMISSION_MATRIX is monotonic in this order at
// every risk level.
const STRICTNESS: Record<PermissionMode, number> = {
	open: 0,
	cautious: 1,
	strict: 2,
	readonly: 3,
};

/**
 * Thrown when a write or destructive operation is attempted inside a
 * {@link runReadonly} scope. Aborts the whole script so the agent must retry with
 * read-only operations only — no permission record is created.
 */
export class ReadonlyForbiddenError extends Error {
	readonly endpointPath: string;
	readonly riskLevel: EndpointRiskLevel;

	constructor(endpointPath: string, riskLevel: EndpointRiskLevel) {
		super(
			`Action '${endpointPath}' is a '${riskLevel}' operation and is forbidden in readonly mode. ` +
				'Only read operations are permitted — rewrite the script to avoid write/destructive actions.',
		);
		this.name = 'ReadonlyForbiddenError';
		this.endpointPath = endpointPath;
		this.riskLevel = riskLevel;
	}
}

/** Whichever of the two forbids more. */
export function stricterMode(
	a: PermissionMode | undefined,
	b: PermissionMode | undefined,
): PermissionMode | undefined {
	if (a === undefined) return b;
	if (b === undefined) return a;
	return STRICTNESS[a] >= STRICTNESS[b] ? a : b;
}

/**
 * The mode keyed to this account by its id or ref. Never by label: a label
 * can be a display name its owner renames, which must not pick up a mode.
 */
export function accountMode(
	modes: Record<string, PermissionMode> | undefined,
	names: AccountNames | undefined,
): PermissionMode | undefined {
	if (!modes || !names) return undefined;
	let found: PermissionMode | undefined;
	for (const [key, mode] of Object.entries(modes)) {
		if (key === names.id || key === names.ref)
			found = stricterMode(found, mode);
	}
	return found;
}

/** The strictest of a set of modes. */
export function strictestMode(
	modes: Record<string, PermissionMode> | undefined,
	floor?: PermissionMode,
): PermissionMode | undefined {
	return Object.values(modes ?? {}).reduce<PermissionMode | undefined>(
		stricterMode,
		floor,
	);
}

function own<T>(
	map: Record<string, T> | undefined,
	key: string,
): T | undefined {
	return map && Object.hasOwn(map, key) ? map[key] : undefined;
}

// A plugin's mode stands in for the default on its calls, and an account's
// own mode stands in for its plugin's. Without the account, the strictest
// mode any of its accounts could get.
function entryMode(
	entry: ScopeEntry,
	plugin: string | undefined,
	names: AccountNames | undefined,
): PermissionMode | undefined {
	if (plugin) {
		const base = own(entry.plugins, plugin) ?? entry.mode;
		const accounts = own(entry.accounts, plugin);
		if (names) return accountMode(accounts, names) ?? base;
		return strictestMode(accounts, base);
	}
	return Object.values(entry.accounts ?? {})
		.flatMap((m) => Object.values(m))
		.concat(Object.values(entry.plugins ?? {}))
		.reduce<PermissionMode | undefined>(stricterMode, entry.mode);
}

/**
 * Runs `fn` under `scope`. Nesting never widens: each call takes the stricter
 * of what every open scope gives its account.
 */
export function runWithMode<T>(scope: ModeScope, fn: () => T): T {
	const entry = typeof scope === 'string' ? { mode: scope } : scope;
	return modeScope.run([...(modeScope.getStore() ?? []), entry], fn);
}

/**
 * The mode in effect for the current async context, if any. Given the plugin
 * and the account a call is for, that account's own mode counts; without
 * them, the strictest any account could get.
 */
export function activeMode(
	plugin?: string,
	names?: AccountNames,
): PermissionMode | undefined {
	return (modeScope.getStore() ?? []).reduce<PermissionMode | undefined>(
		(mode, entry) => stricterMode(mode, entryMode(entry, plugin, names)),
		undefined,
	);
}

/** Whether an open scope sets a mode for some account of this plugin. */
export function hasAccountModes(plugin: string): boolean {
	return (modeScope.getStore() ?? []).some(
		(e) => Object.keys(e.accounts?.[plugin] ?? {}).length > 0,
	);
}

/** The open scopes, outermost first, for a server to run the same call under. */
export function currentModeScopes(): ModeScope[] {
	return [...(modeScope.getStore() ?? [])];
}

/**
 * Runs `fn` in a scope where every Corsair endpoint call is forced to read-only.
 * Any write/destructive endpoint invoked within (including in nested async calls)
 * throws {@link ReadonlyForbiddenError}.
 */
export function runReadonly<T>(fn: () => T): T {
	return runWithMode('readonly', fn);
}

/** Whether the current async context is inside a {@link runReadonly} scope. */
export function isReadonlyScopeActive(
	plugin?: string,
	names?: AccountNames,
): boolean {
	return activeMode(plugin, names) === 'readonly';
}

/**
 * Guard invoked by the endpoint binding layer before any endpoint runs. When a
 * read-only scope is active and the endpoint is not a `read` operation, throws
 * {@link ReadonlyForbiddenError}. No-op otherwise.
 */
export function assertReadonlyAllowed(
	endpointPath: string,
	riskLevel: EndpointRiskLevel,
	plugin?: string,
	names?: AccountNames,
): void {
	if (isReadonlyScopeActive(plugin, names) && riskLevel !== 'read') {
		throw new ReadonlyForbiddenError(endpointPath, riskLevel);
	}
}

/**
 * Guard for paths that reach data without the endpoint binding layer: the
 * entity store and the cloud entity proxy. Neither records approval state, so
 * anything short of `allow` is refused rather than held.
 */
export function assertModeAllows(
	endpointPath: string,
	riskLevel: EndpointRiskLevel,
	plugin?: string,
	names?: AccountNames,
): void {
	assertReadonlyAllowed(endpointPath, riskLevel, plugin, names);
	const mode = activeMode(plugin, names);
	if (mode === undefined || evaluatePermission(riskLevel, mode) === 'allow') {
		return;
	}
	throw new PermissionRequiredError(
		`Action '${endpointPath}' is a '${riskLevel}' operation and permission mode '${mode}' does not allow it. The entity store cannot wait for approval.`,
		'policy',
	);
}

// ─────────────────────────────────────────────────────────────────────────────
// Permission Matrix
// ─────────────────────────────────────────────────────────────────────────────

const PERMISSION_MATRIX: Record<
	PermissionMode,
	Record<EndpointRiskLevel, PermissionPolicy>
> = {
	open: { read: 'allow', write: 'allow', destructive: 'allow' },
	cautious: { read: 'allow', write: 'allow', destructive: 'require_approval' },
	strict: { read: 'allow', write: 'require_approval', destructive: 'deny' },
	readonly: { read: 'allow', write: 'deny', destructive: 'deny' },
};

// allow < require_approval < deny.
const POLICY_RANK: Record<PermissionPolicy, number> = {
	allow: 0,
	require_approval: 1,
	deny: 2,
};

/** Whichever of the two forbids more. */
export function stricterPolicy(
	a: PermissionPolicy | undefined,
	b: PermissionPolicy,
): PermissionPolicy {
	if (a === undefined) return b;
	return POLICY_RANK[a] >= POLICY_RANK[b] ? a : b;
}

/** Resolves the effective permission policy for an endpoint. The override (from permissions.overrides) takes precedence. */
export function evaluatePermission(
	riskLevel: EndpointRiskLevel,
	mode: PermissionMode,
	override?: PermissionPolicy,
): PermissionPolicy {
	if (override !== undefined) return override;
	return PERMISSION_MATRIX[mode][riskLevel];
}

// ─────────────────────────────────────────────────────────────────────────────
// Duration Parsing
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_DURATION_MS = 10 * 60 * 1_000;
const UNIT_MS: Record<string, number> = {
	d: 86_400_000,
	h: 3_600_000,
	m: 60_000,
	s: 1_000,
};

/**
 * Parses a duration string ('30s', '10m', '1h', '2h30m', '1d') into milliseconds.
 * Only a full duration string is accepted. Anything else ('1.5h', '500ms', '')
 * falls back to 10 minutes. A valid '0s' returns 0.
 * A non-string (a number or null from an untyped caller) also falls back, matching
 * the old regex, which stringified its input instead of returning 0 or throwing.
 */
export function parseDurationMs(duration: string): number {
	const raw: unknown = duration;
	if (typeof raw !== 'string' || raw.length === 0) return DEFAULT_DURATION_MS;

	let total = 0;
	let i = 0;
	while (i < raw.length) {
		const start = i;
		while (i < raw.length) {
			const code = raw.charCodeAt(i);
			if (code < 48 || code > 57) break;
			i++;
		}
		if (i === start || i === raw.length) return DEFAULT_DURATION_MS;
		const unit = UNIT_MS[raw.charAt(i)];
		if (unit === undefined) return DEFAULT_DURATION_MS;
		const value = Number.parseInt(raw.slice(start, i), 10);
		if (!Number.isFinite(value)) return DEFAULT_DURATION_MS;
		total += value * unit;
		if (!Number.isFinite(total)) return DEFAULT_DURATION_MS;
		i++;
	}
	return total;
}

// ─────────────────────────────────────────────────────────────────────────────
// Permissions Namespace
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The `corsair.permissions` namespace available at the root of every corsair instance.
 * Provides methods for querying and transitioning permission records.
 *
 * Status transitions exposed here are intentionally limited to safe, non-escalating states.
 * Setting a record to 'approved' (which grants execution) is deliberately excluded —
 * that must happen through the out-of-band review flow.
 */
export type CorsairPermissionsNamespace = {
	/**
	 * Fetches a single permission record by its ID.
	 * Returns undefined if no record exists or if no database is configured.
	 */
	find_by_permission_id(id: string): Promise<CorsairPermission | undefined>;
	/**
	 * Fetches a single permission record by its token.
	 * The token is the public-facing handle embedded in review URLs.
	 * Returns undefined if no record exists or if no database is configured.
	 */
	find_by_token(token: string): Promise<CorsairPermission | undefined>;
	/**
	 * Takes an approved record for the call about to run, marking it 'executing'.
	 * Returns false when the record is not 'approved' or has expired, which
	 * includes another call having taken it first: don't run the endpoint then.
	 */
	set_executing(id: string): Promise<boolean>;
	/**
	 * Marks the permission as 'completed'. Call this after the endpoint has finished
	 * executing successfully.
	 */
	set_completed(id: string): Promise<void>;
};

/**
 * Builds the `corsair.permissions` namespace for a given database instance.
 * Returns no-op stubs when no database is configured.
 */
export function buildPermissionsNamespace(
	db: CorsairDatabase | undefined,
): CorsairPermissionsNamespace {
	return {
		async find_by_permission_id(id: string) {
			if (!db) return undefined;
			return db.db
				.selectFrom('corsair_permissions')
				.selectAll()
				.where('id', '=', id)
				.executeTakeFirst();
		},
		async find_by_token(token: string) {
			if (!db) return undefined;
			return db.db
				.selectFrom('corsair_permissions')
				.selectAll()
				.where('token', '=', token)
				.executeTakeFirst();
		},
		async set_executing(id: string) {
			if (!db) return false;
			return takeApproval(db, id);
		},
		async set_completed(id: string) {
			if (!db) return;
			await db.db
				.updateTable('corsair_permissions')
				.set({ status: 'completed', updated_at: new Date() })
				.where('id', '=', id)
				.execute();
		},
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Permission Guard
// ─────────────────────────────────────────────────────────────────────────────

export type EnforcePermissionOptions = {
	pluginId: string;
	endpointPath: string;
	/** unknown: caller-supplied args vary per endpoint — not statically knowable here */
	args: unknown;
	mode: PermissionMode;
	override?: PermissionPolicy;
	riskLevel: EndpointRiskLevel;
	meta?: EndpointMetaEntry;
	/** Required to create an approval record. Without a DB, 'require_approval' falls back to deny. */
	db?: CorsairDatabase;
	timeoutMs?: number;
	/** Tenant ID for multi-tenant instances. Stored on the record so executePermission can scope correctly. Defaults to 'default'. */
	tenantId?: string;
	/** executePermission has already taken the approval for this call. */
	approvalHeld?: boolean;
	/** The plugin's provider can ask the person itself, so records of those questions are left out here. */
	providerApprovals?: boolean;
	/**
	 * Controls whether the call blocks until the user approves or denies.
	 * - `'synchronous'`  → polls the DB every 500 ms; returns 'allow' on approval, 'blocked' on denial/timeout.
	 * - `'asynchronous'` → returns 'blocked' immediately after creating the pending record.
	 * - A no-arg function → called per-request, return value selects the mode dynamically.
	 * Defaults to `'asynchronous'`.
	 */
	approvalMode?:
		| 'synchronous'
		| 'asynchronous'
		| (() => 'synchronous' | 'asynchronous');
	/** Prints the approval token to the console. Set only when no approval link or message carries it. */
	logToken?: boolean;
};

export type EnforcePermissionResult = {
	result: 'allow' | 'blocked';
	/**
	 * Why the call was blocked. Only present when result === 'blocked'.
	 * `'used'`: the approval exists, and another identical call has it.
	 */
	reason?: 'denied' | 'policy' | 'timeout' | 'pending' | 'used';
	/** Permission record ID. Present when a pending approval record exists. */
	id?: string;
	/** Permission token (the value embedded in review URLs). Present when a pending approval record exists. */
	token?: string;
	/** ISO8601 expiry for pending approval records. Present when token is present. */
	expiresAt?: string;
	/**
	 * The approval this call runs on, already taken so no other call can use it.
	 * The endpoint binding layer completes or settles it. Only present when an
	 * 'approved' record was found and the call is allowed through.
	 */
	claim?: ApprovalClaim;
};

/** Lets the call through on this approval, unless another call has taken it. */
async function allowOnApproval(
	db: CorsairDatabase,
	permissionId: string,
	expiresAt: string,
): Promise<EnforcePermissionResult> {
	if (expiresAt <= new Date().toISOString()) {
		return { result: 'blocked', reason: 'timeout' };
	}
	const claim = await claimApproval(db, permissionId);
	return claim
		? { result: 'allow', claim }
		: { result: 'blocked', reason: 'used' };
}

/**
 * Polls a corsair_permissions row every 500 ms until it reaches a terminal state or the
 * deadline is exceeded. Used by synchronous approval mode so the MCP tool call blocks
 * transparently until the user acts in the UI.
 */
async function pollUntilResolved(
	db: CorsairDatabase,
	permissionId: string,
	timeoutMs: number,
): Promise<EnforcePermissionResult> {
	const deadline = Date.now() + timeoutMs;
	while (Date.now() < deadline) {
		const record = await db.db
			.selectFrom('corsair_permissions')
			.select(['id', 'status', 'expires_at'])
			.where('id', '=', permissionId)
			.executeTakeFirst();

		if (!record) return { result: 'blocked', reason: 'pending' };

		if (record.status === 'approved') {
			return allowOnApproval(db, permissionId, record.expires_at);
		}

		// An identical call, or executePermission, got to the approval first.
		if (record.status === 'executing' || record.status === 'completed') {
			return { result: 'blocked', reason: 'used' };
		}

		if (record.status === 'denied') {
			return { result: 'blocked', reason: 'denied' };
		}

		if (record.status === 'expired' || record.status === 'failed') {
			return { result: 'blocked', reason: 'timeout' };
		}

		await new Promise<void>((resolve) => setTimeout(resolve, 500));
	}
	return { result: 'blocked', reason: 'timeout' };
}

/**
 * Evaluates the permission policy and returns whether the action is allowed.
 *
 * Lifecycle:
 * - `'allow'`            → policy permits, caller proceeds normally
 * - `'deny'`             → blocked by policy mode; no DB record created
 * - `'require_approval'` → checks for an existing matching permission record first:
 *     - `pending`  (not expired) → already waiting for approval, returns 'blocked'
 *     - `approved` (not expired) → takes the record (now 'executing') and returns 'allow' with
 *                                  its claim; a caller that finds it already taken is 'blocked'
 *     - `executing`              → another call is running on it, returns 'blocked'
 *     - otherwise               → creates a new 'pending' record, returns 'blocked'
 *
 * Falls back to deny if no database is configured.
 * When `approvalMode` is `'synchronous'`, pending records are polled until resolved rather
 * than returning 'blocked' immediately.
 */
export async function enforcePermission(
	opts: EnforcePermissionOptions,
): Promise<EnforcePermissionResult> {
	const policy = evaluatePermission(opts.riskLevel, opts.mode, opts.override);
	if (policy === 'allow') return { result: 'allow' };
	if (policy === 'require_approval' && opts.approvalHeld) {
		return { result: 'allow' };
	}

	const irreversibleNote = opts.meta?.irreversible ? ' (irreversible)' : '';
	const description = opts.meta?.description
		? `${opts.meta.description}${irreversibleNote}`
		: `${opts.pluginId}.${opts.endpointPath}${irreversibleNote}`;

	if (policy === 'deny' || !opts.db) {
		console.log(
			`[corsair/${opts.pluginId}] '${opts.endpointPath}' blocked — denied by permission mode '${opts.mode}'.`,
			`\n  Action: ${description}`,
			`\n  To allow this, widen the permission mode in force for this call.`,
		);
		return { result: 'blocked', reason: 'policy' };
	}

	const approvalMode =
		typeof opts.approvalMode === 'function'
			? opts.approvalMode()
			: opts.approvalMode;
	// A synchronous call waits here, before any link or message is made.
	const logToken = opts.logToken || approvalMode === 'synchronous';
	const howToDecide = logToken
		? 'Use the token to approve or deny this request.'
		: 'Use the approval link, or look the request up by its permission ID.';
	const argsJson = JSON.stringify(opts.args);
	const now = new Date().toISOString();
	const tenantId = opts.tenantId ?? 'default';

	// Check for an existing, non-expired permission record for this plugin + endpoint + args + tenant.
	// A running call counts past its expiry: expiry bounds the wait for a decision, not the call.
	const records = opts.db.db
		.selectFrom('corsair_permissions')
		.selectAll()
		.where('plugin', '=', opts.pluginId)
		.where('endpoint', '=', opts.endpointPath)
		.where('args', '=', argsJson)
		.where('tenant_id', '=', tenantId)
		.where((eb) =>
			eb.or([eb('expires_at', '>', now), eb('status', '=', 'executing')]),
		)
		.where('status', 'in', ['pending', 'approved', 'executing']);
	// A yes to the provider's own question is one account's, and no answer to
	// ours. Only databases of such plugins have the column.
	const existing = await (opts.providerApprovals
		? records.where('provider_request', 'is', null)
		: records
	)
		.orderBy('created_at', 'desc')
		.limit(1)
		.executeTakeFirst();

	// A call that died holding its approval would block identical ones for good.
	// After a while they ask for a new approval, and the old one is closed first.
	const abandoned =
		existing?.status === 'executing' &&
		Date.now() - new Date(existing.updated_at).getTime() >= CLAIM_ABANDONED_MS;
	if (abandoned && !(await retireApproval(opts.db, existing.id))) {
		// That call ended just now, or another has the approval. Either way its
		// result comes first, and asking again decides on what it left.
		return { result: 'blocked', reason: 'used' };
	}

	if (existing && !abandoned) {
		if (existing.status === 'approved') {
			return allowOnApproval(opts.db, existing.id, existing.expires_at);
		}

		if (existing.status === 'executing') {
			return { result: 'blocked', reason: 'used' };
		}

		// status === 'pending': already waiting for approval, don't create a duplicate
		console.log(
			`[corsair/${opts.pluginId}] '${opts.endpointPath}' blocked — approval already pending.`,
			`\n  Action: ${description}`,
			`\n  Permission ID: ${existing.id}`,
			`\n  ${howToDecide}`,
		);
		if (approvalMode === 'synchronous') {
			return pollUntilResolved(
				opts.db,
				existing.id,
				opts.timeoutMs ?? 10 * 60 * 1_000,
			);
		}
		return {
			result: 'blocked',
			reason: 'pending',
			id: existing.id,
			token: existing.token,
			expiresAt: existing.expires_at,
		};
	}

	// No existing actionable record — create a new pending approval request.
	// A timeout of 0 (parseDurationMs('0s')) would insert a row that is already
	// expired, so the next call inserts another. Block without writing.
	const timeoutMs = opts.timeoutMs ?? 10 * 60 * 1_000;
	if (!(timeoutMs > 0)) {
		console.log(
			`[corsair/${opts.pluginId}] '${opts.endpointPath}' blocked — approval timeout is ${timeoutMs}ms.`,
			`\n  Action: ${description}`,
		);
		return { result: 'blocked', reason: 'timeout' };
	}

	const id = uuidv4();
	const token = randomBytes(32).toString('hex');
	const expiresAt = new Date(Date.now() + timeoutMs).toISOString();

	await opts.db.db
		.insertInto('corsair_permissions')
		.values({
			id,
			created_at: new Date(),
			updated_at: new Date(),
			token,
			plugin: opts.pluginId,
			endpoint: opts.endpointPath,
			args: argsJson,
			tenant_id: tenantId,
			status: 'pending',
			expires_at: expiresAt,
		})
		.execute();

	console.log(
		`[corsair/${opts.pluginId}] '${opts.endpointPath}' blocked — approval required.`,
		`\n  Action: ${description}`,
		`\n  Permission ID:    ${id}`,
		...(logToken ? [`\n  Permission token: ${token}`] : []),
		`\n  Expires at:       ${expiresAt}`,
		`\n  ${howToDecide}`,
	);

	if (approvalMode === 'synchronous') {
		return pollUntilResolved(opts.db, id, timeoutMs);
	}

	return {
		result: 'blocked',
		reason: 'pending',
		id,
		token,
		expiresAt: expiresAt,
	};
}

export type {
	ApprovalConfigForMessage,
	CorsairPermissionsOptions,
} from './approval-message';
export {
	APPROVAL_SETUP_HINT,
	approvalTokenIsDelivered,
	buildManualApprovalUrl,
	enrichPermissionWithApprovalUrl,
	formatDefaultApprovalMessage,
	resolveApprovalUrl,
	resolveAsyncApprovalMessage,
	usesManualApprovalConfig,
} from './approval-message';
export type { ApprovalClaim, HeldCall } from './claim';
export { runHeldCall, takeHeldCall } from './claim';
export { PermissionRequiredError } from './errors/permission-required';
export type {
	ProviderApprovalAnswer,
	ProviderApprovalChoice,
	ProviderApprovalRequest,
} from './errors/provider-approval';
export {
	asProviderApproval,
	isRefusal,
	ProviderApprovalRequiredError,
} from './errors/provider-approval';
export {
	answersIn,
	holdForProvider,
	providerDecision,
	readProviderRequest,
	shownRequest,
	withChoice,
} from './provider-approval';
