/**
 * Checkr runs production and staging apart, each with its own accounts and
 * API keys (docs.checkr.com/partners/getting-started): api.checkr.com and
 * api.checkr-staging.com. Every call of a plugin goes to one of them.
 */
export type CheckrEnvironment = 'production' | 'staging';

export const CHECKR_HOSTS: Readonly<Record<CheckrEnvironment, string>> = {
	production: 'https://api.checkr.com',
	staging: 'https://api.checkr-staging.com',
};

/** `production` or `staging` (any case, trimmed); anything else is an error. */
export function parseCheckrEnvironment(
	value: string | null | undefined,
): CheckrEnvironment | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (normalized === 'production' || normalized === 'staging')
		return normalized;
	throw new Error('Checkr environment must be "production" or "staging"');
}

/** The host for the plugin's environment, production unless `staging`. */
export function checkrApiBase(environment?: string): string {
	return CHECKR_HOSTS[parseCheckrEnvironment(environment) ?? 'production'];
}
