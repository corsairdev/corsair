import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

/**
 * Pipedream Connect calls take a Bearer access token minted from the
 * workspace's OAuth client (workspace settings > API > OAuth clients): a
 * client ID and secret exchanged at `POST /v1/oauth/token` with
 * `grant_type: client_credentials` (Pipedream's SDK, OauthTokensClient).
 * Each call also names the project environment (`x-pd-environment`):
 * `production` unless the account stores `development`, as Pipedream's SDK
 * does for client-secret logins.
 *
 * The key builder hands the transport the client credentials and the
 * environment as one JSON value, so a call never pairs one account's secret
 * with another's environment.
 */

/** Pipedream's token endpoint (cloud only). */
export const PIPEDREAM_TOKEN_URL = 'https://api.pipedream.com/v1/oauth/token';

export const PIPEDREAM_ENVIRONMENTS = ['production', 'development'] as const;
export type PipedreamEnvironment = (typeof PIPEDREAM_ENVIRONMENTS)[number];

/** A workspace OAuth client and the project environment its calls act in. */
export type PipedreamCredential = {
	clientId: string;
	clientSecret: string;
	environment: PipedreamEnvironment;
};

const envelope = z.object({
	clientId: z.string().min(1),
	clientSecret: z.string().min(1),
	environment: z.enum(PIPEDREAM_ENVIRONMENTS),
});

/**
 * The project environment a stored or option value names: `production` when
 * none is set. Anything else is refused rather than sent, so a typo never
 * reaches the production project by accident.
 */
export function pipedreamEnvironment(
	value: string | null | undefined,
): PipedreamEnvironment {
	const name = (value ?? '').trim().toLowerCase();
	if (name === '') return 'production';
	if ((PIPEDREAM_ENVIRONMENTS as readonly string[]).includes(name)) {
		return name as PipedreamEnvironment;
	}
	throw new AuthMissingError(
		'pipedream',
		'api_key',
		'Pipedream environment must be production or development.',
	);
}

/** The credential in a call's key: the key builder's JSON envelope. */
export function pipedreamCredential(key: string): PipedreamCredential {
	// `unknown` because the key is checked by the envelope schema next.
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		throw new AuthMissingError('pipedream', 'api_key');
	}
	const result = envelope.safeParse(parsed);
	if (!result.success) throw new AuthMissingError('pipedream', 'api_key');
	return result.data;
}

/** Every form of a credential, so none of them reaches an error message. */
export function credentialSecrets(credential: PipedreamCredential): string[] {
	return [credential.clientSecret, credential.clientId];
}

/** Pipedream's SDK renews a token two minutes before it expires; so does this. */
const RENEW_BEFORE_MS = 120_000;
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

const cacheKey = (credential: PipedreamCredential) =>
	`${credential.clientId}\u0000${credential.clientSecret}`;

/** Retry-After in milliseconds (seconds or an HTTP date). */
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value.trim()) * 1000;
	const at = Date.parse(value);
	return Number.isFinite(at) ? Math.max(at - Date.now(), 0) : undefined;
}

async function exchange(credential: PipedreamCredential): Promise<Response> {
	return fetch(PIPEDREAM_TOKEN_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/json',
			accept: 'application/json',
		},
		body: JSON.stringify({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Pipedream token endpoint');
	});
}

/**
 * The token endpoint's own words for a failure: an OAuth `error` and
 * `error_description`, the first `errors[]` entry, or `message`. Each is cut
 * to 200 characters and the client ID and secret are removed; the body is
 * never repeated whole.
 */
function tokenErrorReason(
	text: string,
	credential: PipedreamCredential,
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
		for (const secret of credentialSecrets(credential)) {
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
	if (typeof first === 'string') return words(first);
	if (typeof first === 'object' && first !== null) {
		return words((first as Record<string, unknown>).message);
	}
	return words(fields.message);
}

async function readToken(
	response: Response,
	credential: PipedreamCredential,
): Promise<Token> {
	if (!response.ok) {
		const reason = tokenErrorReason(
			await response.text().catch(() => ''),
			credential,
		);
		const said = reason
			? `HTTP ${response.status}: ${reason}`
			: `HTTP ${response.status}`;
		// 400 and 401 are a wrong or revoked client ID or secret; 403 a client
		// without access to the API.
		if ([400, 401, 403].includes(response.status)) {
			throw new AuthMissingError(
				'pipedream',
				'api_key',
				`Pipedream refused the OAuth client ID and secret (${said}).`,
			);
		}
		throw new Error(`Pipedream token request failed (${said})`);
	}
	const parsed = tokenAnswer.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Pipedream token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

async function mint(credential: PipedreamCredential): Promise<Token> {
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
			{ method: 'POST', url: PIPEDREAM_TOKEN_URL },
			{
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				url: PIPEDREAM_TOKEN_URL,
				body: undefined,
			},
			'Pipedream 429: the token endpoint is rate limited',
			{ retryAfter },
		);
	}
}

/**
 * An access token for these client credentials: the cached one while it has
 * more than two minutes left, else a new one. Concurrent calls share one
 * token request. `minted` says the token is new, so a refusal of it is not a
 * stale token.
 */
export async function pipedreamAccessToken(
	credential: PipedreamCredential,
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

/** Drops the cached token for these credentials (Pipedream refused it), so the next call mints a new one. */
export function forgetPipedreamToken(credential: PipedreamCredential): void {
	tokens.delete(cacheKey(credential));
}

/** Clears every cached token (tests). */
export function clearPipedreamTokens(): void {
	tokens.clear();
}
