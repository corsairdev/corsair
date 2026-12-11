/**
 * Stored per account next to the key: the Odoo server's address and, for a
 * server that hosts several databases, the database name.
 */
export const odooAccountFields = ['url', 'database'] as const;

/** Set by the key builder: the server and database this call resolved, so the endpoint and any retry use them. */
export const requestTarget = Symbol('Odoo request target');

export type OdooTarget = {
	/** `https://acme.odoo.com`: scheme and host only. */
	origin: string;
	database?: string;
};

export type OdooAuthOptions = {
	/**
	 * The Odoo server, such as `https://acme.odoo.com` or `erp.example.com`.
	 * Applies to the default tenant only; every other tenant uses its stored `url`.
	 */
	url?: string;
	/**
	 * The database name, sent as `X-Odoo-Database`. Needed only when the server
	 * hosts several databases (an odoo.com address picks its own). Default
	 * tenant only; every other tenant uses its stored `database`.
	 */
	database?: string;
};

export type OdooStoredKeys = {
	get_url?: () => Promise<string | null | undefined>;
	get_database?: () => Promise<string | null | undefined>;
};

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * `acme.odoo.com`, `https://acme.odoo.com/` or `https://acme.odoo.com/odoo/contacts` →
 * `https://acme.odoo.com`. The key travels in a header, so only https is
 * accepted (plain http only for this machine, a local server or proxy), and
 * an address with a user name or password in it is refused.
 */
export function odooOrigin(address: string): string {
	const trimmed = address.trim();
	let url: URL;
	try {
		url = new URL(
			/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`,
		);
	} catch {
		throw new Error(
			'Enter your Odoo address, such as https://acme.odoo.com or erp.example.com',
		);
	}
	if (url.username || url.password) {
		throw new Error('The Odoo address cannot include a user name or password');
	}
	const loopback = LOOPBACK.has(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'The Odoo address must use https (plain http only for localhost)',
		);
	}
	if (!url.hostname) {
		throw new Error(
			'Enter your Odoo address, such as https://acme.odoo.com or erp.example.com',
		);
	}
	return url.origin;
}

/** Odoo's own rule for database names (odoo/service/db.py DBNAME_PATTERN). */
const DATABASE_NAME = /^[a-zA-Z0-9][a-zA-Z0-9_.-]+$/;

/** A database name as Odoo accepts it; anything else (a header break, a space) is refused. */
export function odooDatabase(name: string | undefined): string | undefined {
	const trimmed = name?.trim();
	if (!trimmed) return undefined;
	if (!DATABASE_NAME.test(trimmed)) {
		throw new Error(
			'The Odoo database name may hold only letters, digits, _, . and -',
		);
	}
	return trimmed;
}

async function stored(
	getter: (() => Promise<string | null | undefined>) | undefined,
): Promise<string | undefined> {
	try {
		return (await getter?.())?.trim() || undefined;
	} catch (error) {
		// No DEK yet: the account has never stored anything, which is not a failure.
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/**
 * The account's stored server and database. A named tenant uses only what it
 * stored; the default tenant falls back to the `url` and `database` options
 * when nothing is stored, and a stored value that disagrees with an option
 * is refused rather than guessed between.
 */
export async function targetFor(ctx: {
	options: OdooAuthOptions;
	keys?: OdooStoredKeys;
	tenantId?: string;
}): Promise<OdooTarget | undefined> {
	const [savedUrl, savedDatabase] = await Promise.all([
		stored(ctx.keys?.get_url),
		stored(ctx.keys?.get_database),
	]);
	if (ctx.tenantId && ctx.tenantId !== 'default') {
		if (!savedUrl) return undefined;
		return {
			origin: odooOrigin(savedUrl),
			database: odooDatabase(savedDatabase),
		};
	}
	const optionUrl = ctx.options.url?.trim() || undefined;
	const optionDatabase = ctx.options.database?.trim() || undefined;
	if (savedUrl && optionUrl && odooOrigin(savedUrl) !== odooOrigin(optionUrl)) {
		throw new Error('The stored Odoo credentials belong to a different server');
	}
	if (savedDatabase && optionDatabase && savedDatabase !== optionDatabase) {
		throw new Error(
			'The stored Odoo credentials belong to a different database',
		);
	}
	const url = savedUrl ?? optionUrl;
	if (!url) return undefined;
	return {
		origin: odooOrigin(url),
		database: odooDatabase(savedDatabase ?? optionDatabase),
	};
}
