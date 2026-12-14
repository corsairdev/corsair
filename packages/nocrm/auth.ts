import type { PickAuth, PluginAuthConfig } from 'corsair/core';

/**
 * A noCRM account lives on its own host, https://<subdomain>.nocrm.io, so the
 * subdomain is an account-level credential field next to the API key.
 */
export const nocrmAuthConfig = {
	api_key: { account: ['subdomain'] as const },
} as const satisfies PluginAuthConfig;

/** The options endpoints read. Kept apart from the plugin options type so the
 * context does not pull the endpoint tree back into itself. */
export type NocrmContextOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account subdomain; overrides the one stored with the connection. */
	subdomain?: string;
	/**
	 * Public partner key of a registered noCRM integration. Only the partner
	 * routes (calls, email signatures) need it.
	 */
	partnerKey?: string;
};
