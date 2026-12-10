/** Stored per account next to the key: the Wufoo account subdomain the key belongs to. */
export const wufooAccountFields = ['subdomain'] as const;

/** Set by the key builder: the subdomain this call resolved, so the endpoint and any retry use it. */
export const requestSubdomain = Symbol('Wufoo request subdomain');

export type WufooAuthOptions = {
	/**
	 * The Wufoo account subdomain: `acme` for `acme.wufoo.com`.
	 * Applies to the default tenant only; every other tenant uses its stored subdomain.
	 */
	subdomain?: string;
};

export type WufooStoredKeys = {
	get_subdomain?: () => Promise<string | null | undefined>;
};

const SUBDOMAIN_ERROR =
	'Enter your Wufoo account subdomain, such as acme for acme.wufoo.com';

/** One DNS label: each Wufoo account is `<subdomain>.wufoo.com`. */
const WUFOO_SUBDOMAIN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/**
 * `acme`, `acme.wufoo.com` or `https://acme.wufoo.com/forms` → `https://acme.wufoo.com`.
 * Any other host is refused: the key travels in a header.
 */
export function wufooOrigin(subdomain: string): string {
	let host = subdomain.trim().toLowerCase();
	if (/^https:\/\//.test(host)) {
		// A malformed URL (a bad port) throws a TypeError that carries the
		// pasted text, which can hold credentials: answer the generic error.
		try {
			host = new URL(host).hostname;
		} catch {
			throw new Error(SUBDOMAIN_ERROR);
		}
		// A pasted URL names its host: only a Wufoo one is accepted, so
		// `https://intranet/` isn't read as the label `intranet`.
		if (!host.endsWith('.wufoo.com')) throw new Error(SUBDOMAIN_ERROR);
	}
	// Everything from the first slash on (a path), cut by index: a regex here
	// would backtrack over a long run of slashes (CodeQL js/polynomial-redos).
	const slash = host.indexOf('/');
	if (slash !== -1) host = host.slice(0, slash);
	const label = host.endsWith('.wufoo.com')
		? host.slice(0, -'.wufoo.com'.length)
		: host;
	if (!WUFOO_SUBDOMAIN.test(label)) throw new Error(SUBDOMAIN_ERROR);
	return `https://${label}.wufoo.com`;
}

async function storedSubdomain(
	keys?: WufooStoredKeys,
): Promise<string | undefined> {
	try {
		return (await keys?.get_subdomain?.()) ?? undefined;
	} catch (error) {
		// No DEK yet: the account has never stored anything, which is not a failure.
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** The stored subdomain; for the default tenant the `subdomain` option when nothing is stored. */
export async function subdomainFor(ctx: {
	options: WufooAuthOptions;
	keys?: WufooStoredKeys;
	tenantId?: string;
}): Promise<string | undefined> {
	const saved = await storedSubdomain(ctx.keys);
	if (ctx.tenantId && ctx.tenantId !== 'default') return saved;
	if (
		saved &&
		ctx.options.subdomain &&
		wufooOrigin(saved) !== wufooOrigin(ctx.options.subdomain)
	) {
		throw new Error(
			'The stored Wufoo credentials belong to a different account',
		);
	}
	return saved ?? ctx.options.subdomain;
}
