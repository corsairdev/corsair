// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type AccountInputs = {
	'account.getBalance': Record<string, never>;
	'account.whoami': Record<string, never>;
};
export type AccountOutputs = {
	'account.getBalance': SocialfetchResult<{
		balance?: number | null;
		payg?: number | null;
		paygSpendable?: number | null;
		graceDebtCredits?: number | null;
		refillState?:
			| 'healthy'
			| 'grace'
			| 'exhausted'
			| (string & {})
			| null
			| null;
		billingAlert?:
			| 'none'
			| 'payment_action_required'
			| 'suspended'
			| (string & {})
			| null;
		subscriptionIncludedRemaining?: number | null;
		subscriptionIncludedTotal?: number | null;
		subscription?: {
			tier?: string | null;
			status?: string | null;
			periodEnd?: string | null;
		} | null;
		collectionStatus?:
			| 'current'
			| 'base_past_due'
			| 'suspended'
			| (string & {})
			| null;
	}>;
	'account.whoami': SocialfetchResult<{
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
		} | null;
		workspace?: {
			id?: string | null;
			name?: string | null;
			role?: string | null;
			isPersonal?: boolean | null;
		} | null;
	}>;
};
