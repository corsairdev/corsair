/**
 * Operations that never run on Corsair's LeadMagic key (authType
 * 'managed_pricing'). They read or change the LeadMagic workspace behind the
 * key: its credit balance and usage, budgets, client workspaces and their
 * webhooks, delivery providers, suppression lists, and the batch and bulk
 * jobs every tenant on the shared key would see. jobs.exportSearch is refused
 * too: it returns a CSV of up to 5,000 jobs, each charged, with no
 * credits_consumed for Hub to meter by. Hub leaves them unpriced too,
 * so it refuses them before a key is minted; this check is the plugin's own
 * guard in case a price is ever added by mistake.
 */
const ACCOUNT_GROUPS = [
	'analytics.',
	'batches.',
	'budgets.',
	'bulkJobs.',
	'campaigns.',
	'clientWebhooks.',
	'clients.',
	'credits.',
	'providers.',
	'suppressionLists.',
] as const;

/** A call whose cost can't be read from its result. */
const UNMETERED_OPERATIONS: ReadonlySet<string> = new Set([
	'jobs.exportSearch',
]);

export function isAccountOperation(id: string): boolean {
	return ACCOUNT_GROUPS.some((group) => id.startsWith(group));
}

export function isRefusedOnManagedPricing(id: string): boolean {
	return isAccountOperation(id) || UNMETERED_OPERATIONS.has(id);
}

export function refuseOnManagedPricing(
	id: string,
	authType: string | undefined,
): void {
	if (authType !== 'managed_pricing') return;
	if (isAccountOperation(id)) {
		throw new Error(
			`leadmagic: ${id} reads or changes the LeadMagic workspace behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') for workspace, batch and bulk operations.`,
		);
	}
	if (UNMETERED_OPERATIONS.has(id)) {
		throw new Error(
			`leadmagic: ${id} returns a file without the credits it used, so it can't be billed with authType 'managed_pricing'. Use jobs.search, or your own key (authType 'api_key').`,
		);
	}
}
