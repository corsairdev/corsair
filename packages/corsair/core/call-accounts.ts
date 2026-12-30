import { AsyncLocalStorage } from 'node:async_hooks';

// One endpoint call resolves an account it was not told by name once, and its
// token and its stored data both use that account. Without this, a default
// moved while the provider answered (or a second account added) could give
// the call one account's key and file its result under another. The next
// call resolves again, so it sees the change.
//
// A call also says whether a default account may stand in for a name: only a
// call that changes something does. A read that names no account among several
// is refused, so it reads every account (Corsair Cloud asks each in turn) and
// keeps the shape a saved script expects, default or not.

// Per database (by its Kysely instance): a call from one Corsair into another
// with its own database must not reuse an account id the other one holds.
type CallScope = {
	accounts: WeakMap<object, Map<string, string>>;
	useDefault: boolean;
};

const callAccounts = new AsyncLocalStorage<CallScope>();

/**
 * Runs `fn` as one call; a nested call shares its outer call's accounts and
 * rule. `useDefault`: whether the call may go to a default account (a write).
 */
export function withCallAccounts<T>(
	fn: () => Promise<T>,
	opts: { useDefault: boolean } = { useDefault: true },
): Promise<T> {
	return callAccounts.getStore()
		? fn()
		: callAccounts.run(
				{ accounts: new Map(), useDefault: opts.useDefault },
				fn,
			);
}

/** Whether an account lookup in this call may take the default. Outside a call, yes. */
export function callUsesDefault(): boolean {
	return callAccounts.getStore()?.useDefault ?? true;
}

const keyOf = (tenantId: string, integrationName: string) =>
	`${tenantId}\u0000${integrationName}`;

/** The account this call already resolved for the tenant's plugin, if any. */
export function callAccount(
	db: object,
	tenantId: string,
	integrationName: string,
): string | undefined {
	return callAccounts
		.getStore()
		?.accounts.get(db)
		?.get(keyOf(tenantId, integrationName));
}

/** Remembers the account this call resolved; outside a call it does nothing. */
export function rememberCallAccount(
	db: object,
	tenantId: string,
	integrationName: string,
	accountId: string,
): void {
	const scope = callAccounts.getStore();
	if (!scope) return;
	let byKey = scope.accounts.get(db);
	if (!byKey) {
		byKey = new Map();
		scope.accounts.set(db, byKey);
	}
	byKey.set(keyOf(tenantId, integrationName), accountId);
}
