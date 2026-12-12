/**
 * Operations that never run on Corsair's LeadMagic key (authType
 * 'managed_pricing'). They read or change the LeadMagic workspace behind the
 * key: its credit balance and usage, budgets, client workspaces and their
 * webhooks, delivery providers, suppression lists, and the batch and bulk
 * jobs every tenant on the shared key would see. Hub leaves them unpriced too,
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

export function isAccountOperation(id: string): boolean {
	return ACCOUNT_GROUPS.some((group) => id.startsWith(group));
}

export function refuseOnManagedPricing(id: string, authType: unknown): void {
	if (authType === 'managed_pricing' && isAccountOperation(id)) {
		throw new Error(
			`leadmagic: ${id} reads or changes the LeadMagic workspace behind the key, so it isn't available with authType 'managed_pricing'. Use your own key (authType 'api_key') for workspace, batch and bulk operations.`,
		);
	}
}
