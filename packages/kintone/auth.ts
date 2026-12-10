/** Stored per account next to the key: the Kintone hostname the key belongs to. */
export const kintoneAccountFields = ['domain'] as const;

/** Set by the key builder: the domain this call resolved, so the endpoint and any retry use it. */
export const requestDomain = Symbol('Kintone request domain');

export type KintoneAuthOptions = {
	/**
	 * The Kintone hostname, such as `acme.kintone.com` or `acme.cybozu.com`.
	 * Applies to the default tenant only; every other tenant uses its stored domain.
	 */
	domain?: string;
};

export type KintoneStoredKeys = {
	get_domain?: () => Promise<string | null | undefined>;
};

/** Kintone runs on kintone.com (US), cybozu.com (Japan) and cybozu.cn (China), each subdomain one customer. */
const KINTONE_HOST =
	/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(?:kintone\.com|cybozu\.com|cybozu\.cn)$/;

/**
 * `acme.kintone.com`, `https://acme.kintone.com/` or `https://acme.kintone.com/k/1/` →
 * `https://acme.kintone.com`. Any other host is refused: the key travels in a header.
 */
export function kintoneOrigin(domain: string): string {
	let host = domain.trim().toLowerCase();
	if (/^https:\/\//.test(host)) host = new URL(host).hostname;
	// Everything from the first slash on (a path), cut by index: a regex here
	// would backtrack over a long run of slashes (CodeQL js/polynomial-redos).
	const slash = host.indexOf('/');
	if (slash !== -1) host = host.slice(0, slash);
	if (!KINTONE_HOST.test(host)) {
		throw new Error(
			'Enter your Kintone hostname, such as acme.kintone.com or acme.cybozu.com',
		);
	}
	return `https://${host}`;
}

async function storedDomain(
	keys?: KintoneStoredKeys,
): Promise<string | undefined> {
	try {
		return (await keys?.get_domain?.()) ?? undefined;
	} catch (error) {
		// No DEK yet: the account has never stored anything, which is not a failure.
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** The stored domain; for the default tenant the `domain` option when nothing is stored. */
export async function domainFor(ctx: {
	options: KintoneAuthOptions;
	keys?: KintoneStoredKeys;
	tenantId?: string;
}): Promise<string | undefined> {
	const saved = await storedDomain(ctx.keys);
	if (ctx.tenantId && ctx.tenantId !== 'default') return saved;
	if (
		saved &&
		ctx.options.domain &&
		kintoneOrigin(saved) !== kintoneOrigin(ctx.options.domain)
	) {
		throw new Error(
			'The stored Kintone credentials belong to a different domain',
		);
	}
	return saved ?? ctx.options.domain;
}

/**
 * Kintone takes API tokens (several, comma-separated, for a call that reads
 * other apps) in `X-Cybozu-API-Token`, and a `login:password` pair base64-encoded
 * in `X-Cybozu-Authorization`. Tokens never contain a colon.
 */
export function kintoneAuthHeaders(key: string): Record<string, string> {
	if (key.includes(':')) {
		return {
			'X-Cybozu-Authorization': Buffer.from(key, 'utf8').toString('base64'),
		};
	}
	return { 'X-Cybozu-API-Token': key };
}
