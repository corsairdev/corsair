import { AuthMissingError } from 'corsair/core';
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

async function mint(key: string): Promise<Token> {
	const { clientId, clientSecret } = devcycleCredentials(key);
	const response = await fetch(TOKEN_URL, {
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
			const token = await cached.catch(() => undefined);
			if (token && token.expiresAt - RENEW_BEFORE_MS > Date.now()) {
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

/** DevCycle has one host, so a stored key can never be sent elsewhere. */
export function checkDevCycleStoredPairing(
	_options: DevCycleAuthOptions,
	_keys?: DevCycleStoredKeys,
) {}
