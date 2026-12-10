import { AsyncLocalStorage } from 'node:async_hooks';

// One endpoint call resolves an account it was not told by name once, and its
// token and its stored data both use that account. Without this, a default
// moved while the provider answered (or a second account added) could give
// the call one account's key and file its result under another. The next
// call resolves again, so it sees the change.

const callAccounts = new AsyncLocalStorage<Map<string, string>>();

/** Runs `fn` as one call; a nested call shares its outer call's accounts. */
export function withCallAccounts<T>(fn: () => Promise<T>): Promise<T> {
	return callAccounts.getStore() ? fn() : callAccounts.run(new Map(), fn);
}

const keyOf = (tenantId: string, integrationName: string) =>
	`${tenantId}\u0000${integrationName}`;

/** The account this call already resolved for the tenant's plugin, if any. */
export function callAccount(
	tenantId: string,
	integrationName: string,
): string | undefined {
	return callAccounts.getStore()?.get(keyOf(tenantId, integrationName));
}

/** Remembers the account this call resolved; outside a call it does nothing. */
export function rememberCallAccount(
	tenantId: string,
	integrationName: string,
	accountId: string,
): void {
	callAccounts.getStore()?.set(keyOf(tenantId, integrationName), accountId);
}
