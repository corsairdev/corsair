import { AuthMissingError } from 'corsair/core';

/**
 * Alpaca's Trading API hosts (docs.alpaca.markets/us/docs/authentication):
 * a paper account trades on `paper-api`, a live account on `api`. Each set
 * of keys belongs to one of them; a paper key is refused on the live host.
 */
export const ALPACA_TRADING_HOSTS = {
	paper: 'https://paper-api.alpaca.markets',
	live: 'https://api.alpaca.markets',
} as const;

/** The Market Data API host, the same for paper and live keys. */
export const ALPACA_DATA_BASE = 'https://data.alpaca.markets';

/** The default host (paper): the error rebuild's base when none is known. */
export const ALPACA_API_BASE = ALPACA_TRADING_HOSTS.paper;

export type AlpacaEnvironment = keyof typeof ALPACA_TRADING_HOSTS;

export function parseAlpacaEnvironment(
	value: unknown,
): AlpacaEnvironment | undefined {
	return value === 'paper' || value === 'live' ? value : undefined;
}

export type AlpacaCallContext = {
	/** `<key id>:<secret key>`, joined by the key builder. */
	key: string;
	tenantId?: string;
	options: { environment?: AlpacaEnvironment };
	keys?: { get_environment?: () => Promise<string | null | undefined> };
};

/**
 * The account's environment. The default tenant may set the `environment`
 * option; every other account stores its own (Y22, Y37). Unset means paper,
 * so a call never reaches a live account unless someone said so.
 */
export async function alpacaEnvironment(
	ctx: AlpacaCallContext,
): Promise<AlpacaEnvironment> {
	if ((ctx.tenantId ?? 'default') === 'default' && ctx.options.environment) {
		return ctx.options.environment;
	}
	try {
		return (
			parseAlpacaEnvironment(await ctx.keys?.get_environment?.()) ?? 'paper'
		);
	} catch {
		return 'paper';
	}
}

/**
 * The base URLs and headers of a call: the key id and secret key in
 * `APCA-API-KEY-ID` / `APCA-API-SECRET-KEY` (the legacy header form every
 * Trading API account has), the trading host for the account's environment,
 * and the Market Data API host for market data routes.
 */
export async function alpacaTarget(ctx: AlpacaCallContext): Promise<{
	base: string;
	bases: Record<string, string>;
	headers: Record<string, string>;
	secrets: string[];
}> {
	const split = ctx.key.indexOf(':');
	const keyId = split > 0 ? ctx.key.slice(0, split) : '';
	const secret = split > 0 ? ctx.key.slice(split + 1) : '';
	if (!keyId || !secret) throw new AuthMissingError('alpaca', 'api_key');
	const environment = await alpacaEnvironment(ctx);
	return {
		base: ALPACA_TRADING_HOSTS[environment],
		bases: { data: ALPACA_DATA_BASE },
		headers: { 'APCA-API-KEY-ID': keyId, 'APCA-API-SECRET-KEY': secret },
		secrets: [keyId, secret],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because each field is untrusted provider JSON.
function textOf(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/**
 * Alpaca's error bodies (the spec's `Error`, `LocateError` and travel rule
 * errors): `{ code, message }` with a numeric code such as `40310000` or a
 * string code (`invalid_input`), or `{ error_code, message }`. The reason is
 * the message, then the code (Y10, Y51). A 403 on an order says why it was
 * refused ("insufficient buying power"), which is the reason the agent needs.
 */
// `unknown` because the body is untrusted provider JSON.
export function alpacaVendorReason(body: unknown): string | undefined {
	if (!isRecord(body)) return undefined;
	const message = textOf(body.message);
	if (!message) return undefined;
	const code =
		typeof body.code === 'number' || typeof body.code === 'string'
			? body.code
			: textOf(body.error_code);
	return code === undefined || code === '' ? message : `${message} (${code})`;
}

/**
 * The wait a 429 asks for: Alpaca sends no Retry-After, but
 * `X-RateLimit-Reset` is the Unix time the quota refills (the spec's
 * `ratelimit_reset` header). Trading API and Basic market data allow 200
 * requests a minute.
 */
export function alpacaRetryAfterMs(headers: Headers): number | undefined {
	const reset = Number(headers.get('x-ratelimit-reset'));
	if (!Number.isFinite(reset) || reset <= 0) return undefined;
	return Math.max(0, reset * 1000 - Date.now());
}
