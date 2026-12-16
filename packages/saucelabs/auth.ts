import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

/**
 * Values a connected account stores beside its username and access key.
 * region is the account's data center (us-west-1, us-east-4, eu-central-1 or
 * asia-south-2): an account only exists in one, and calls to another fail.
 */
export const saucelabsAccountFields = ['region'] as const;

/** Sauce Labs' data centers and their API hosts (https://docs.saucelabs.com/dev/api/). */
export const SAUCE_LABS_REGIONS = {
	'us-west-1': 'https://api.us-west-1.saucelabs.com',
	'us-east-4': 'https://api.us-east-4.saucelabs.com',
	'eu-central-1': 'https://api.eu-central-1.saucelabs.com',
	'asia-south-2': 'https://api.asia-south-2.saucelabs.com',
} as const;

export type SauceLabsRegion = keyof typeof SAUCE_LABS_REGIONS;

export type SauceLabsAuthOptions = {
	/**
	 * The data center of the Sauce Labs account (the region picker in the
	 * Sauce Labs app). Defaults to us-west-1.
	 */
	region?: SauceLabsRegion;
};

export type SauceLabsStoredKeys = {
	[K in (typeof saucelabsAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

function isRegion(value: string): value is SauceLabsRegion {
	return Object.hasOwn(SAUCE_LABS_REGIONS, value);
}

async function stored(read?: () => Promise<string | null | undefined>) {
	const value = read ? await tryGetStoredKey(read) : undefined;
	return value?.trim() || undefined;
}

/**
 * Splits the stored key into the Sauce Labs username and access key. The key
 * holds both joined with a colon, like an HTTP Basic credential.
 */
function credentials(key: string) {
	const divider = key.indexOf(':');
	if (divider < 1 || divider === key.length - 1) {
		throw new AuthMissingError(
			'saucelabs',
			'api_key',
			'Join the Sauce Labs username and access key with a colon.',
		);
	}
	return { username: key.slice(0, divider), accessKey: key.slice(divider + 1) };
}

/** The data center host and Basic auth header for one Sauce Labs call. */
export async function resolveSauceLabsTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: SauceLabsAuthOptions;
		keys?: SauceLabsStoredKeys;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const { accessKey } = credentials(ctx.key);
	const region =
		options.region ?? (await stored(ctx.keys?.get_region)) ?? 'us-west-1';
	if (!isRegion(region)) {
		throw new AuthMissingError(
			'saucelabs',
			'api_key',
			`Set region to one of ${Object.keys(SAUCE_LABS_REGIONS).join(', ')}.`,
		);
	}
	const encoded = Buffer.from(ctx.key).toString('base64');
	return {
		base: SAUCE_LABS_REGIONS[region],
		headers: { Authorization: `Basic ${encoded}` },
		query: {},
		// Every form of the credential, so none of them reaches an error message.
		secrets: [ctx.key, encoded, accessKey],
	};
}
