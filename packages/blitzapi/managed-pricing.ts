/**
 * What changes when a call runs on Corsair's BlitzAPI key (authType
 * 'managed_pricing'). Hub leaves the refused operations unpriced, so it turns
 * them away before a key is minted; the checks here are the plugin's own
 * guard in case a price is ever added by mistake.
 */

/**
 * account.getKeyInfo reads the plan, quota and limits of the account behind
 * the key, and feedback.send writes to BlitzAPI as that account: under managed
 * pricing that is Corsair's account, not the caller's.
 */
const ACCOUNT_OPERATIONS: ReadonlySet<string> = new Set([
	'account.getKeyInfo',
	'feedback.send',
]);

export function refuseOnManagedPricing(id: string, managed: boolean): void {
	if (managed && ACCOUNT_OPERATIONS.has(id)) {
		throw new Error(
			`blitzapi: ${id} acts on the BlitzAPI account behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') for it.`,
		);
	}
}

/**
 * Corsair's record balance, reset date and rate-limit window, which BlitzAPI
 * puts in every `fair_usage`. `records_used` and `request_id` stay:
 * `records_used` is what Hub meters the call by.
 */
const ACCOUNT_USAGE_FIELDS = [
	'records_remaining',
	'next_reset_at',
	'rate_limit',
] as const;

// `unknown` because each operation's result has its own shape; only `fair_usage` is read.
export function withoutAccountUsage(result: unknown): unknown {
	if (typeof result !== 'object' || result === null || Array.isArray(result))
		return result;
	const fairUsage = (result as { fair_usage?: unknown }).fair_usage;
	if (
		typeof fairUsage !== 'object' ||
		fairUsage === null ||
		Array.isArray(fairUsage)
	)
		return result;
	const kept = Object.fromEntries(
		Object.entries(fairUsage).filter(
			([name]) => !(ACCOUNT_USAGE_FIELDS as readonly string[]).includes(name),
		),
	);
	return { ...result, fair_usage: kept };
}
