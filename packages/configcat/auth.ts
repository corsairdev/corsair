import { AuthMissingError } from 'corsair/core';

/**
 * Values a connected account stores beside its API credentials. organization_id
 * (from organizations.list) routes webhook deliveries to the account: each
 * delivery names its organization in the dashboard URL.
 */
export const configcatAccountFields = [
	'webhook_signature',
	'organization_id',
] as const;

/** ConfigCat has one API host and no per-account options. */
export type ConfigCatAuthOptions = Record<never, never>;

export type ConfigCatStoredKeys = {
	[K in (typeof configcatAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://api.configcat.com';

/**
 * Splits the stored key into ConfigCat's Public API user name and password.
 * The key is both joined with a colon, like an HTTP Basic credential.
 */
function credentials(key: string) {
	const divider = key.indexOf(':');
	if (divider < 1 || divider === key.length - 1) {
		throw new AuthMissingError(
			'configcat',
			'api_key',
			'Join the ConfigCat Public API user name and password with a colon.',
		);
	}
	return { user: key.slice(0, divider), password: key.slice(divider + 1) };
}

/** The base URL and Basic auth header for one ConfigCat Public Management API call. */
export async function resolveConfigCatTarget(
	ctx: {
		key: string;
		options: ConfigCatAuthOptions;
		keys?: ConfigCatStoredKeys;
	},
	_host?: string,
) {
	const { user, password } = credentials(ctx.key);
	const encoded = Buffer.from(ctx.key).toString('base64');
	return {
		base: BASE_URL,
		headers: { Authorization: `Basic ${encoded}` },
		query: {},
		// Every form of the credential, so none of them reaches an error message.
		secrets: [ctx.key, encoded, user, password],
	};
}
