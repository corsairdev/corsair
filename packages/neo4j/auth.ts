import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

/**
 * Neo4j has two HTTP APIs, each with its own login:
 *
 * - The Aura API (api.neo4j.io) manages Aura itself: instances, projects,
 *   users, GraphQL APIs, agents. It takes a Bearer token minted from an Aura
 *   API client ID and secret (Aura console > Account settings > API keys).
 * - The Query API runs Cypher on one database server: an Aura instance
 *   (`https://<id>.databases.neo4j.io`) or a self-managed Neo4j 5.19+ server.
 *   It takes the database user's name and password (HTTP Basic).
 *
 * The key builder hands the transport one of these as JSON, so a call never
 * mixes one account's credentials with another's.
 */

/** The Aura API token endpoint (https://neo4j.com/docs/aura/api/authentication/). */
export const NEO4J_TOKEN_URL = 'https://api.neo4j.io/oauth/token';

/** Operations served by the account's database server (the Query API), not api.neo4j.io. */
export const NEO4J_QUERY_OPERATIONS: ReadonlySet<string> = new Set([
	'query.discover',
	'query.read',
	'query.run',
	'transactions.begin',
	'transactions.run',
	'transactions.commit',
	'transactions.rollback',
]);

export function isNeo4jQueryOperation(id: string): boolean {
	return NEO4J_QUERY_OPERATIONS.has(id);
}

/** Aura API client credentials. */
export type Neo4jAuraCredential = {
	api: 'aura';
	clientId: string;
	clientSecret: string;
};

/** A database server and its user, for the Query API. */
export type Neo4jQueryCredential = {
	api: 'query';
	url: string;
	username: string;
	password: string;
};

/** An Aura API access token passed as the key itself (direct calls with a token minted elsewhere). */
export type Neo4jTokenCredential = { api: 'token'; token: string };

export type Neo4jCredential =
	| Neo4jAuraCredential
	| Neo4jQueryCredential
	| Neo4jTokenCredential;

const envelope = z.discriminatedUnion('api', [
	z.object({
		api: z.literal('aura'),
		clientId: z.string().min(1),
		clientSecret: z.string().min(1),
	}),
	z.object({
		api: z.literal('query'),
		url: z.string().min(1),
		username: z.string().min(1),
		password: z.string().min(1),
	}),
]);

/**
 * The credential in a call's key: the key builder's JSON envelope, or a bare
 * value, which is an Aura API access token.
 */
export function neo4jCredential(key: string): Neo4jCredential {
	if (!key.startsWith('{')) return { api: 'token', token: key };
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		throw new AuthMissingError('neo4j', 'api_key');
	}
	const result = envelope.safeParse(parsed);
	if (!result.success) throw new AuthMissingError('neo4j', 'api_key');
	return result.data;
}

/** Every form of a credential, so none of them reaches an error message. */
export function credentialSecrets(credential: Neo4jCredential): string[] {
	switch (credential.api) {
		case 'aura':
			return [credential.clientId, credential.clientSecret];
		case 'query':
			return [
				credential.password,
				// `neo4j` is the default user and the default database's name: Neo4j's
				// own word, so the scrub leaves it in "internal graph 0 (neo4j)".
				...(credential.username === 'neo4j' ? [] : [credential.username]),
				Buffer.from(`${credential.username}:${credential.password}`).toString(
					'base64',
				),
			];
		case 'token':
			return [credential.token];
	}
}

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * The Query API base of a database server: `https://<id>.databases.neo4j.io`
 * for Aura, `https://graph.acmegraph.dev:7473` for a self-managed server. Aura's
 * credentials file gives the instance as `neo4j+s://<id>.databases.neo4j.io`;
 * that host serves the Query API over https, so a `neo4j+s://` or `bolt+s://`
 * address without a port is read as that https URL. The password travels in
 * a header: plain http only to this machine.
 */
export function neo4jQueryBase(value: string): string {
	let url: URL;
	try {
		url = new URL(value.trim());
	} catch {
		throw new Error(
			'Neo4j query_url must be an absolute URL, like https://<instance id>.databases.neo4j.io',
		);
	}
	if (['neo4j+s:', 'bolt+s:'].includes(url.protocol) && !url.port) {
		url = new URL(`https://${url.hostname}${url.pathname}`);
	}
	if (url.username || url.password || url.search || url.hash) {
		throw new Error(
			'Neo4j query_url cannot include a user, password, query or fragment',
		);
	}
	const loopback = LOOPBACK.has(url.hostname);
	if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
		throw new Error(
			'Neo4j query_url must be an https URL (plain http only for localhost); a self-managed server serves https on port 7473 when enabled',
		);
	}
	return url.href.replace(/\/+$/, '');
}

/** Tokens last an hour (expires_in 3600); renew a minute early. */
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
 * Neo4j asks clients to reuse a token for its hour instead of minting one per
 * call ("Excessive token requests may cause ... rate-limiting").
 */
const tokens = new Map<string, Promise<Token>>();

const cacheKey = (credential: Neo4jAuraCredential) =>
	`${credential.clientId}\u0000${credential.clientSecret}`;

/** Retry-After in milliseconds (seconds or an HTTP date). */
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value.trim()) * 1000;
	const at = Date.parse(value);
	return Number.isFinite(at) ? Math.max(at - Date.now(), 0) : undefined;
}

async function exchange(credential: Neo4jAuraCredential): Promise<Response> {
	const basic = Buffer.from(
		`${credential.clientId}:${credential.clientSecret}`,
	).toString('base64');
	return fetch(NEO4J_TOKEN_URL, {
		method: 'POST',
		headers: {
			authorization: `Basic ${basic}`,
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({ grant_type: 'client_credentials' }),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Neo4j Aura token endpoint');
	});
}

/**
 * Neo4j's reason for each token failure, from the Aura API authentication
 * page; used when the answer names none itself.
 */
const TOKEN_FAILURES: Readonly<Record<number, string>> = {
	401: 'the provided credentials are invalid, expired, or revoked',
	403: 'the request body is invalid',
	404: 'the request body is missing',
};

/**
 * The token endpoint's own words for a failure: an OAuth `error` and
 * `error_description`, or the first Aura `errors[].message`. Each is cut to
 * 200 characters and the client ID and secret are removed; the body is never
 * repeated whole.
 */
function tokenErrorReason(
	text: string,
	credential: Neo4jAuraCredential,
): string | undefined {
	// `unknown` because the body is untrusted provider JSON, narrowed below.
	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		return undefined;
	}
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	// `unknown` because each field is checked before it is read.
	const fields = body as Record<string, unknown>;
	const words = (value: unknown): string | undefined => {
		if (typeof value !== 'string' || value.trim().length === 0)
			return undefined;
		let said = value.trim().slice(0, 200);
		for (const secret of [credential.clientSecret, credential.clientId]) {
			said = said.split(secret).join('[REDACTED]');
		}
		return said;
	};
	const code = words(fields.error);
	const description = words(fields.error_description);
	if (code || description) {
		return code && description
			? `${code}: ${description}`
			: (code ?? description);
	}
	const first = Array.isArray(fields.errors) ? fields.errors[0] : undefined;
	if (typeof first === 'object' && first !== null) {
		return words((first as Record<string, unknown>).message);
	}
	return words(fields.message);
}

async function readToken(
	response: Response,
	credential: Neo4jAuraCredential,
): Promise<Token> {
	if (!response.ok) {
		const reason =
			tokenErrorReason(await response.text().catch(() => ''), credential) ??
			TOKEN_FAILURES[response.status];
		const said = reason
			? `HTTP ${response.status}: ${reason}`
			: `HTTP ${response.status}`;
		// 400, 403 and 404 describe a malformed request, which a missing or
		// garbled client ID or secret also produces.
		if ([400, 401, 403, 404].includes(response.status)) {
			throw new AuthMissingError(
				'neo4j',
				'api_key',
				`Neo4j refused the Aura API client ID and secret (${said}).`,
			);
		}
		throw new Error(`Neo4j Aura token request failed (${said})`);
	}
	const parsed = tokenAnswer.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Neo4j Aura token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

async function mint(credential: Neo4jAuraCredential): Promise<Token> {
	for (let attempt = 0; ; attempt++) {
		const response = await exchange(credential);
		if (response.status !== 429) return readToken(response, credential);
		await response.body?.cancel().catch(() => undefined);
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (attempt < TOKEN_RETRIES && wait <= MAX_TOKEN_WAIT_MS) {
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		throw new ApiError(
			{ method: 'POST', url: NEO4J_TOKEN_URL },
			{
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				url: NEO4J_TOKEN_URL,
				body: undefined,
			},
			'Neo4j 429: the Aura token endpoint is rate limited',
			{ retryAfter },
		);
	}
}

/**
 * An Aura API access token for these client credentials: the cached one
 * while it has more than a minute left, else a new one. Concurrent calls
 * share one token request. `minted` says the token is new, so a refusal of
 * it is not a stale token.
 */
export async function neo4jAccessToken(
	credential: Neo4jAuraCredential,
): Promise<{ token: string; minted: boolean }> {
	const key = cacheKey(credential);
	for (;;) {
		const cached = tokens.get(key);
		if (cached) {
			// A failed request fails every call that shares it; its owner
			// removes the entry, so a later call tries again.
			const token = await cached;
			if (token.expiresAt - RENEW_BEFORE_MS > Date.now()) {
				return { token: token.accessToken, minted: false };
			}
			// Another call already replaced the entry: use that one.
			if (tokens.get(key) !== cached) continue;
		}
		const next = mint(credential);
		tokens.delete(key);
		tokens.set(key, next);
		if (tokens.size > MAX_CACHED) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		try {
			return { token: (await next).accessToken, minted: true };
		} catch (error) {
			if (tokens.get(key) === next) tokens.delete(key);
			throw error;
		}
	}
}

/** Drops the cached token for these credentials (Aura refused it), so the next call mints a new one. */
export function forgetNeo4jToken(credential: Neo4jAuraCredential): void {
	tokens.delete(cacheKey(credential));
}

/** Clears every cached token (tests). */
export function clearNeo4jTokens(): void {
	tokens.clear();
}
