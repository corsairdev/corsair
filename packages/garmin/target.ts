import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/**
 * Garmin Connect Personal API hosts (the spec's `servers`): Garmin Connect
 * accounts in China live on the `.cn` host, every other account on `.com`.
 */
export const GARMIN_HOSTS = {
	global: 'https://personal.connectapi.garmin.com',
	china: 'https://personal.connectapi.garmin.cn',
} as const;

export type GarminRegion = keyof typeof GARMIN_HOSTS;

/** The token endpoint, on the account's host (Garmin's client, constants.py TOKEN_PATH). */
export const GARMIN_TOKEN_PATH =
	'/personalapitoken-service/personal-api/personal-api-key/token';

/** Unused for API calls; kept so the error rebuild has a default base. */
export const GARMIN_API_BASE = GARMIN_HOSTS.global;

export function parseGarminRegion(value: unknown): GarminRegion | undefined {
	return value === 'global' || value === 'china' ? value : undefined;
}

export type GarminCallContext = {
	/** The account's Personal API key (sent only to the token endpoint). */
	key: string;
	tenantId?: string;
	options: { region?: GarminRegion };
	keys?: { get_region?: () => Promise<string | null | undefined> };
};

type CachedToken = {
	apiKey: string;
	base: string;
	token: string;
	expiresAt: number;
};

/**
 * Bearer tokens by tenant. A token lasts 24 hours (or until the key expires);
 * it is minted again an hour before its `exp`, as Garmin's client does
 * (auth.py `_BEARER_TOKEN_REFRESH_WINDOW_SECONDS`). Entries are keyed by
 * tenant and hold the key they came from, so a changed key mints a new one
 * (no hash of the key: rule 19). The cache keeps at most 1,000 tenants and
 * drops the oldest (X40).
 */
const tokens = new Map<string, CachedToken>();
/** Token exchanges in flight, by tenant, host and key. */
const minting = new Map<string, Promise<CachedToken>>();
const MAX_TOKENS = 1_000;
const REFRESH_WINDOW_MS = 60 * 60 * 1000;

function tenantOf(ctx: Pick<GarminCallContext, 'tenantId'>): string {
	return ctx.tenantId ?? 'default';
}

async function regionOf(ctx: GarminCallContext): Promise<GarminRegion> {
	// The default tenant may set it as an option; every other account stores its own (rule 13).
	if (tenantOf(ctx) === 'default' && ctx.options.region)
		return ctx.options.region;
	try {
		const stored = await ctx.keys?.get_region?.();
		return parseGarminRegion(stored) ?? 'global';
	} catch (error) {
		// No region stored (an account without a data key yet) means global; any
		// other storage failure is surfaced, since guessing `.com` for a China
		// account would send its key to the wrong host.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return 'global';
		throw error;
	}
}

/** The `exp` claim of the JWT the token endpoint returns, in ms (Garmin's client, auth.py `_jwt_expiration`). */
function expiryOf(token: string): number | undefined {
	try {
		const payload = JSON.parse(
			Buffer.from(token.split('.')[1] ?? '', 'base64url').toString('utf8'),
		) as { exp?: unknown };
		return typeof payload.exp === 'number' ? payload.exp * 1000 : undefined;
	} catch {
		return undefined;
	}
}

/**
 * A failed token exchange, with Garmin's reason and status (Y75); never the key.
 * It is an ApiError because callers tell a refused key (401) from a fault by
 * that class: any other error reads as the plugin breaking, and the person is
 * never asked for a new key. `reason` is what they are shown.
 */
export class GarminTokenError extends ApiError {
	constructor(message: string, status: number, reason = message) {
		super(
			{ method: 'POST', url: GARMIN_TOKEN_PATH },
			{
				url: GARMIN_TOKEN_PATH,
				ok: false,
				status,
				statusText: '',
				body: { error: { message: reason } },
			},
			message,
		);
	}
}

const NO_ANSWER = 504;
const BAD_ANSWER = 502;

async function mintToken(base: string, apiKey: string): Promise<CachedToken> {
	let response: Response;
	try {
		response = await fetch(`${base}${GARMIN_TOKEN_PATH}`, {
			method: 'POST',
			headers: { Accept: '*/*', Authorization: `ApiKey ${apiKey}` },
			signal: AbortSignal.timeout(30_000),
		});
	} catch (error) {
		// fetch's own error can quote the header (a key with a line break): a new
		// error, no cause, the key and its pieces scrubbed.
		const name =
			error instanceof Error || error instanceof DOMException ? error.name : '';
		if (name === 'TimeoutError' || name === 'AbortError') {
			throw new GarminTokenError(
				'Garmin token exchange got no answer in 30 seconds',
				NO_ANSWER,
			);
		}
		let detail = error instanceof Error ? error.message : String(error);
		for (const piece of [apiKey, ...apiKey.split(/[\r\n]+/)].sort(
			(a, b) => b.length - a.length,
		)) {
			if (piece.trim().length >= 4)
				detail = detail.split(piece).join('[REDACTED]');
		}
		throw new GarminTokenError(
			`Garmin token exchange could not be sent: ${detail.slice(0, 200)}`,
			BAD_ANSWER,
		);
	}
	const text = (await response.text()).trim();
	if (!response.ok) {
		// `unknown` because the error body is untrusted JSON or text.
		let body: unknown = text || garminErrorBodyFromHeaders(response.headers);
		try {
			body = JSON.parse(text);
		} catch {
			// Not JSON: keep the text or the header reason.
		}
		const reason =
			garminVendorReason(body) ??
			(typeof body === 'string' && body && !body.startsWith('<')
				? body.slice(0, 200)
				: undefined);
		const said = (reason ?? 'the Personal API key was refused').replaceAll(
			apiKey,
			'[REDACTED]',
		);
		throw new GarminTokenError(
			`Garmin token exchange ${response.status}: ${said}. Create a new key at https://connect.garmin.com/app/settings/personalApiToken if it expired or was deleted.`,
			response.status,
			response.status === 401 || response.status === 403
				? `${said}. A Garmin key expires or can be deleted: make a new one in Garmin Connect`
				: said,
		);
	}
	const expiresAt = expiryOf(text);
	if (!text || expiresAt === undefined) {
		throw new GarminTokenError(
			'Garmin token exchange returned no JWT with an exp claim',
			BAD_ANSWER,
		);
	}
	return { apiKey, base, token: text, expiresAt };
}

/** The account's host and a Bearer token minted from its Personal API key. */
export async function garminTarget(ctx: GarminCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('garmin', 'api_key');
	const base = GARMIN_HOSTS[await regionOf(ctx)];
	const tenant = tenantOf(ctx);
	let cached = tokens.get(tenant);
	if (
		!cached ||
		cached.apiKey !== ctx.key ||
		cached.base !== base ||
		cached.expiresAt - Date.now() <= REFRESH_WINDOW_MS
	) {
		// Calls that start together for one tenant share one exchange; a failed
		// one is dropped so the next call tries again.
		const flightKey = `${tenant}\n${base}\n${ctx.key}`;
		let flight = minting.get(flightKey);
		if (!flight) {
			flight = mintToken(base, ctx.key).finally(() =>
				minting.delete(flightKey),
			);
			minting.set(flightKey, flight);
		}
		cached = await flight;
		tokens.delete(tenant);
		if (tokens.size >= MAX_TOKENS) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		tokens.set(tenant, cached);
	}
	return {
		base,
		headers: { Authorization: `Bearer ${cached.token}` },
		secrets: [ctx.key, cached.token],
	};
}

/** Drops the tenant's token so the next call mints a new one (after a 401). */
export function garminForgetToken(
	ctx: Pick<GarminCallContext, 'tenantId'>,
): void {
	tokens.delete(tenantOf(ctx));
}

/** For tests: forget every cached token. */
export function resetGarminTokens(): void {
	tokens.clear();
	minting.clear();
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Garmin's error bodies (no-key probe, 12-10): `{"error":"Authentication
 * missing","status":400}`; the reason is `error` (or `message`), with the
 * status code Garmin puts in the body.
 */
// `unknown` because the body is untrusted provider JSON.
export function garminVendorReason(body: unknown): string | undefined {
	if (!isRecord(body)) return undefined;
	const oauth =
		typeof body.error_description === 'string' && body.error_description.trim()
			? `${body.error_description.trim()}${typeof body.error === 'string' ? ` (${body.error})` : ''}`
			: undefined;
	if (oauth) return oauth;
	const text =
		typeof body.error === 'string' && body.error.trim()
			? body.error.trim()
			: typeof body.message === 'string' && body.message.trim()
				? body.message.trim()
				: undefined;
	return text;
}

/**
 * A 401 from Garmin has no body; the reason is in `WWW-Authenticate`
 * (probe 12-10: `Bearer error="invalid_token", error_description="Token is
 * not active"`), read as an OAuth-style `{ error, error_description }`.
 */
export function garminErrorBodyFromHeaders(headers: Headers): unknown {
	const value = headers.get('www-authenticate');
	if (!value) return undefined;
	const field = (name: string) =>
		new RegExp(`${name}="([^"]{1,200})"`).exec(value)?.[1];
	const error = field('error');
	const description = field('error_description');
	return error || description
		? {
				...(error ? { error } : {}),
				...(description ? { error_description: description } : {}),
			}
		: undefined;
}

/** Garmin documents no rate-limit headers; a Retry-After is honoured when sent. */
export function garminRetryAfterMs(_headers: Headers): number | undefined {
	return undefined;
}
