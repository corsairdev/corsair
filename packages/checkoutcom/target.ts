import { AuthMissingError } from 'corsair/core';

/**
 * Checkout.com's API hosts (the spec's `servers`): each account has its own
 * base URL with its unique prefix, `https://{prefix}.api.checkout.com`, and
 * `https://{prefix}.api.sandbox.checkout.com` for sandbox keys. Accounts
 * from before prefixes use the plain hosts.
 */
export const CHECKOUT_COM_API_BASE = 'https://api.checkout.com';
export const CHECKOUT_COM_SANDBOX_BASE = 'https://api.sandbox.checkout.com';

/**
 * Routes the spec serves from Checkout.com's other hosts (as the official Node
 * SDK does): balances, transfers, the Forward API and its secrets, and
 * sub-entity files. These hosts take no account prefix.
 */
const OTHER_HOSTS = ['balances', 'transfers', 'forward', 'files'] as const;

export type CheckoutComCallContext = {
	/** The secret API key (`sk_...` or `sk_sbox_...`). */
	key: string;
	tenantId?: string;
	options: { prefix?: string };
	keys?: { get_prefix?: () => Promise<string | null | undefined> };
};

/** The account's unique prefix: 8 or so lowercase letters and digits (Dashboard > Developers). */
const PREFIX = /^[a-z0-9]{1,32}$/;

async function prefixOf(
	ctx: CheckoutComCallContext,
): Promise<string | undefined> {
	if ((ctx.tenantId ?? 'default') === 'default' && ctx.options.prefix) {
		return ctx.options.prefix;
	}
	try {
		return (await ctx.keys?.get_prefix?.()) ?? undefined;
	} catch {
		return undefined;
	}
}

/**
 * The base URL and headers of a call: the secret key as a Bearer token, on
 * the sandbox host for a `sk_sbox_` key and the live host otherwise, with the
 * account's prefix in front; `bases` are the other hosts, sandbox or live alike.
 */
export async function checkoutComTarget(ctx: CheckoutComCallContext): Promise<{
	base: string;
	bases: Record<string, string>;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('checkoutcom', 'api_key');
	const sandbox =
		ctx.key.startsWith('sk_sbox_') || ctx.key.startsWith('sk_test_');
	const host = sandbox ? 'api.sandbox.checkout.com' : 'api.checkout.com';
	const prefix = (await prefixOf(ctx))?.trim().toLowerCase();
	if (prefix && !PREFIX.test(prefix)) {
		throw new Error(
			'The Checkout.com account prefix must be the letters and digits shown in the Dashboard (Developers > Overview)',
		);
	}
	return {
		base: `https://${prefix ? `${prefix}.` : ''}${host}`,
		bases: Object.fromEntries(
			OTHER_HOSTS.map((name) => [
				name,
				`https://${name}.${sandbox ? 'sandbox.' : ''}checkout.com`,
			]),
		),
		headers: { Authorization: `Bearer ${ctx.key}` },
		secrets: [ctx.key],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Checkout.com's error body: `{ request_id, error_type, error_codes: [...] }`
 * (a 422 lists the fields: `amount_required`, `currency_invalid`), or
 * `{ message }` on some routes. The reason is the error type and its codes
 * (Y10, Y51).
 */
// `unknown` because the body is untrusted provider JSON.
export function checkoutComVendorReason(body: unknown): string | undefined {
	if (!isRecord(body)) return undefined;
	const codes = Array.isArray(body.error_codes)
		? body.error_codes
				.filter((code): code is string => typeof code === 'string')
				.slice(0, 10)
		: [];
	const type =
		typeof body.error_type === 'string' ? body.error_type : undefined;
	const message =
		typeof body.message === 'string' && body.message.trim()
			? body.message.trim()
			: undefined;
	const parts = [
		message,
		type,
		codes.length > 0 ? codes.join(', ') : undefined,
	].filter(Boolean);
	return parts.length > 0 ? parts.join(': ') : undefined;
}

/** Checkout.com sends a standard Retry-After on 429; the client reads it. */
export function checkoutComRetryAfterMs(_headers: Headers): number | undefined {
	return undefined;
}
