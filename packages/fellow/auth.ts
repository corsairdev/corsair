/** Stored per account next to the key: the Fellow workspace subdomain the key belongs to. */
export const fellowAccountFields = ['subdomain'] as const;

/** Set by the key builder: the subdomain this call resolved, so the endpoint and any retry use it. */
export const requestSubdomain = Symbol('Fellow request subdomain');

export type FellowAuthOptions = {
	/**
	 * The Fellow workspace subdomain: `acme` for `acme.fellow.app`.
	 * Applies to the default tenant only; every other tenant uses its stored subdomain.
	 */
	subdomain?: string;
};

export type FellowStoredKeys = {
	get_subdomain?: () => Promise<string | null | undefined>;
};

const SUBDOMAIN_ERROR =
	'Enter your Fellow workspace subdomain, such as acme for acme.fellow.app';

/** One DNS label: each Fellow workspace is `<subdomain>.fellow.app`. */
const FELLOW_SUBDOMAIN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/**
 * `acme`, `acme.fellow.app` or `https://acme.fellow.app/notes` → `https://acme.fellow.app`.
 * Any other host is refused: the key travels in a header.
 */
export function fellowOrigin(subdomain: string): string {
	let host = subdomain.trim().toLowerCase();
	if (/^https:\/\//.test(host)) {
		// A malformed URL (a bad port) throws a TypeError that carries the
		// pasted text, which can hold credentials: answer the generic error.
		try {
			host = new URL(host).hostname;
		} catch {
			throw new Error(SUBDOMAIN_ERROR);
		}
		// A pasted URL names its host: only a Fellow one is accepted, so
		// `https://intranet/` isn't read as the label `intranet`.
		if (!host.endsWith('.fellow.app')) throw new Error(SUBDOMAIN_ERROR);
	}
	// Everything from the first slash on (a path), cut by index: a regex here
	// would backtrack over a long run of slashes (CodeQL js/polynomial-redos).
	const slash = host.indexOf('/');
	if (slash !== -1) host = host.slice(0, slash);
	const label = host.endsWith('.fellow.app')
		? host.slice(0, -'.fellow.app'.length)
		: host;
	if (!FELLOW_SUBDOMAIN.test(label)) throw new Error(SUBDOMAIN_ERROR);
	return `https://${label}.fellow.app`;
}

async function storedSubdomain(
	keys?: FellowStoredKeys,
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
	options: FellowAuthOptions;
	keys?: FellowStoredKeys;
	tenantId?: string;
}): Promise<string | undefined> {
	const saved = await storedSubdomain(ctx.keys);
	if (ctx.tenantId && ctx.tenantId !== 'default') return saved;
	if (
		saved &&
		ctx.options.subdomain &&
		fellowOrigin(saved) !== fellowOrigin(ctx.options.subdomain)
	) {
		throw new Error(
			'The stored Fellow credentials belong to a different workspace',
		);
	}
	return saved ?? ctx.options.subdomain;
}
