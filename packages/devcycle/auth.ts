import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

/** DevCycle accounts store nothing beside their API client credentials. */
export const devcycleAccountFields = [] as const;

/** DevCycle has one API host and one token endpoint, so there are no per-account options. */
export type DevCycleAuthOptions = Record<never, never>;

export type DevCycleStoredKeys = {
	[K in (typeof devcycleAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://api.devcycle.com';
/** DevCycle's Auth0 token endpoint and the Management API audience (https://docs.devcycle.com/management-api/). */
const TOKEN_URL = 'https://auth.devcycle.com/oauth/token';
const AUDIENCE = 'https://api.devcycle.com/';
/** Tokens last 24 hours (expires_in 86400, live 2026-12-08); renew a minute early. */
const RENEW_BEFORE_MS = 60_000;
const MAX_CACHED = 256;
/**
 * A 429 from the token endpoint is retried twice, after its Retry-After (or
 * 1 then 2 seconds). A longer Retry-After is not waited out: the 429 comes
 * back with it, so the rate-limit handler sees it.
 */
const TOKEN_RETRIES = 2;
const MAX_TOKEN_WAIT_MS = 10_000;

const tokenAnswer = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Token = { accessToken: string; expiresAt: number };

/**
 * Minted tokens, keyed by the client credentials they came from (in memory
 * only), so a token is only ever reused for the same client ID and secret.
 */
const tokens = new Map<string, Promise<Token>>();

/**
 * Splits the stored key into the API client ID and secret. The key is both
 * joined with a colon (DevCycle client IDs hold no colon).
 */
export function devcycleCredentials(key: string) {
	const divider = key.indexOf(':');
	if (divider < 1 || divider === key.length - 1) {
		throw new AuthMissingError(
			'devcycle',
			'api_key',
			'Join the DevCycle API client ID and client secret with a colon.',
		);
	}
	return {
		clientId: key.slice(0, divider),
		clientSecret: key.slice(divider + 1),
	};
}

/** Retry-After in milliseconds (seconds or an HTTP date). */
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value.trim()) * 1000;
	const at = Date.parse(value);
	return Number.isFinite(at) ? Math.max(at - Date.now(), 0) : undefined;
}

async function mint(key: string): Promise<Token> {
	for (let attempt = 0; ; attempt++) {
		const response = await exchange(key);
		if (response.status !== 429) return readToken(response);
		await response.body?.cancel().catch(() => undefined);
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (attempt < TOKEN_RETRIES && wait <= MAX_TOKEN_WAIT_MS) {
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		throw new ApiError(
			{ method: 'POST', url: TOKEN_URL },
			{
				ok: false,
				status: 429,
				statusText: response.statusText,
				url: TOKEN_URL,
				body: undefined,
			},
			'DevCycle token exchange is rate limited',
			{ retryAfter },
		);
	}
}

async function exchange(key: string): Promise<Response> {
	const { clientId, clientSecret } = devcycleCredentials(key);
	return fetch(TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			audience: AUDIENCE,
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the DevCycle token endpoint');
	});
}

async function readToken(response: Response): Promise<Token> {
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		// Auth0 answers 401 access_denied for an unknown client or a wrong
		// secret, 403 for a client that may not use this audience.
		if ([400, 401, 403].includes(response.status)) {
			throw new AuthMissingError(
				'devcycle',
				'api_key',
				`DevCycle refused the API client credentials (HTTP ${response.status}).`,
			);
		}
		throw new Error(
			`DevCycle token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenAnswer.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid DevCycle token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * An access token for the client credentials in `key`: the cached one while
 * it has more than a minute left, else a new one. Concurrent calls share one
 * exchange.
 */
export async function devcycleAccessToken(key: string): Promise<string> {
	devcycleCredentials(key);
	for (;;) {
		const cached = tokens.get(key);
		if (cached) {
			// A failed exchange fails every call that shares it; its owner
			// removes the entry, so a later call tries again.
			const token = await cached;
			if (token.expiresAt - RENEW_BEFORE_MS > Date.now()) {
				return token.accessToken;
			}
			// Another call already replaced the entry: use that one.
			if (tokens.get(key) !== cached) continue;
		}
		const next = mint(key);
		tokens.delete(key);
		tokens.set(key, next);
		if (tokens.size > MAX_CACHED) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		try {
			return (await next).accessToken;
		} catch (error) {
			if (tokens.get(key) === next) tokens.delete(key);
			throw error;
		}
	}
}

/** Drops the cached token for these credentials (DevCycle rejected it), so the next call mints a new one. */
export function forgetDevCycleToken(key: string) {
	tokens.delete(key);
}

/** Clears every cached token (tests). */
export function clearDevCycleTokens() {
	tokens.clear();
}

/** The base URL and Bearer header for one DevCycle Management API call. */
export async function resolveDevCycleTarget(
	ctx: {
		key: string;
		options: DevCycleAuthOptions;
		keys?: DevCycleStoredKeys;
	},
	_host?: string,
) {
	const { clientId, clientSecret } = devcycleCredentials(ctx.key);
	const token = await devcycleAccessToken(ctx.key);
	return {
		base: BASE_URL,
		headers: { Authorization: `Bearer ${token}` },
		query: {},
		// Every form of the credential, so none of them reaches an error message.
		secrets: [ctx.key, clientId, clientSecret, token],
	};
}
