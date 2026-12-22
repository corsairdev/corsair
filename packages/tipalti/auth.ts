import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Tipalti has two separate environments
 * (documentation.tipalti.com/reference/environments): the sandbox
 * (`api-sb.tipalti.com`, OAuth at `sso.sandbox.tipalti.com`) and production
 * (`api-p.tipalti.com`, OAuth at `sso.tipalti.com`). A Developer Hub app
 * belongs to one of them, and its client credentials never work in the other.
 */
export type TipaltiEnvironment = 'sandbox' | 'production';

/** `sandbox` or `production`/`prod`; production when left out. */
export function tipaltiEnvironment(value?: string | null): TipaltiEnvironment {
	const text = (value ?? '').trim().toLowerCase();
	if (text === '' || text === 'production' || text === 'prod') {
		return 'production';
	}
	if (text === 'sandbox') return 'sandbox';
	throw new Error('Invalid Tipalti environment: use sandbox or production');
}

/** The API host of one environment; routes start with /api/v1. */
export function tipaltiApiBase(environment: TipaltiEnvironment): string {
	return environment === 'sandbox'
		? 'https://api-sb.tipalti.com'
		: 'https://api-p.tipalti.com';
}

/** Tipalti's OAuth2 token endpoint per environment (Client credentials flow, "Step 1: Retrieve access token"). */
export function tipaltiTokenUrl(environment: TipaltiEnvironment): string {
	return environment === 'sandbox'
		? 'https://sso.sandbox.tipalti.com/connect/token'
		: 'https://sso.tipalti.com/connect/token';
}

/**
 * The resource word of each route's scope (documentation.tipalti.com/reference/access-scopes):
 * `tipalti.api.<resource>.read` for a GET, `.write` for anything else.
 */
const SCOPE_RESOURCES: Record<string, string> = {
	'custom-fields': 'custom-field',
	'gl-accounts': 'gl-account',
	'invoice-batches': 'invoice-batch',
	invoices: 'invoice',
	payees: 'payee',
	'payer-entities': 'payer-entity',
	'payment-batches': 'payment-batch',
	'payment-terms': 'payment-term',
	payments: 'payment',
	'tax-codes': 'tax-code',
};

/** The one scope a route needs, or undefined for a route outside the table. */
export function tipaltiScopeFor(
	method: string,
	path: string,
): string | undefined {
	const resource =
		SCOPE_RESOURCES[/^\/api\/v1\/([a-z-]+)/.exec(path)?.[1] ?? ''];
	if (!resource) return undefined;
	return `tipalti.api.${resource}.${method.toUpperCase() === 'GET' ? 'read' : 'write'}`;
}

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 60_000;

/** Tokens kept (one per tenant and scope); the oldest is dropped past this. */
const MAX_CACHED_TOKENS = 1024;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export type TipaltiClientCredential = {
	environment: TipaltiEnvironment;
	clientId: string;
	clientSecret: string;
	/** The scope to ask for; left out, the token request names none. */
	scope?: string;
};
type Token = { accessToken: string; expiresAt: number };

function sameClientCredential(
	a: TipaltiClientCredential,
	b: TipaltiClientCredential,
) {
	return (
		a.environment === b.environment &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret &&
		a.scope === b.scope
	);
}

/**
 * The OAuth server's reason (`{ error, error_description }`), without the
 * client values.
 */
function tokenErrorReason(
	text: string,
	credential: TipaltiClientCredential,
): { code?: string; reason?: string } {
	// `unknown` because the error body is untrusted JSON.
	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		return {};
	}
	if (typeof body !== 'object' || body === null) return {};
	const fields = body as Record<string, unknown>;
	const code =
		typeof fields.error === 'string' && /^[a-z_]{1,40}$/.test(fields.error)
			? fields.error
			: undefined;
	const parts = [fields.error, fields.error_description, fields.message].filter(
		(part): part is string => typeof part === 'string' && part.trim() !== '',
	);
	if (parts.length === 0) return { code };
	// Redacted before the length cap (CodeRabbit auth.ts:122): cut first, a
	// secret across the cut would leave its first characters behind.
	let reason = parts.join(': ');
	for (const value of [credential.clientSecret, credential.clientId]) {
		if (value) reason = reason.split(value).join('[REDACTED]');
	}
	return { code, reason: reason.slice(0, 300) };
}

/**
 * The client credentials grant: client ID, secret and scope go to
 * `POST /connect/token` as a form for a Bearer token that lasts `expires_in`
 * seconds (3600 in Tipalti's docs).
 */
async function mintToken(credential: TipaltiClientCredential): Promise<Token> {
	const form = new URLSearchParams({
		client_id: credential.clientId,
		client_secret: credential.clientSecret,
		grant_type: 'client_credentials',
	});
	if (credential.scope) form.set('scope', credential.scope);
	const response = await fetch(tipaltiTokenUrl(credential.environment), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: form,
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Tipalti token endpoint');
	});
	if (!response.ok) {
		const { code, reason } = tokenErrorReason(
			await response.text().catch(() => ''),
			credential,
		);
		const why = reason ? `: ${reason}` : '';
		if (code === 'invalid_scope' && credential.scope) {
			throw new AuthMissingError(
				'tipalti',
				'api_key',
				`Tipalti refused the ${credential.scope} scope (HTTP ${response.status}${why}). Add it to the app in the Tipalti Developer Hub.`,
			);
		}
		// A wrong, revoked or other-environment client: ask the account to connect again.
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError(
				'tipalti',
				'api_key',
				`Tipalti refused the client credentials (HTTP ${response.status}${why}). Connect the account again with a client ID and secret from the same environment.`,
			);
		}
		throw new Error(
			`Tipalti token exchange failed with HTTP ${response.status}${why}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Tipalti token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * Keeps one access token per tenant and scope and mints a new one a minute
 * before it expires or when the tenant's client credential changes.
 * Concurrent calls share one exchange; a failed exchange is removed so a later
 * call tries again.
 */
export function createTipaltiTokenResolver() {
	const cache = new Map<
		string,
		{
			credential: TipaltiClientCredential;
			next: Promise<Token>;
			token?: string;
		}
	>();
	/** Drops a token Tipalti answered 401 to, so the next call mints a new one (Y63). */
	function forget(accessToken: string) {
		for (const [slot, entry] of cache) {
			if (entry.token === accessToken) cache.delete(slot);
		}
	}
	async function resolve(
		tenant: string,
		credential: TipaltiClientCredential,
	): Promise<string> {
		const slot = `${tenant}\n${credential.scope ?? ''}`;
		for (;;) {
			const cached = cache.get(slot);
			if (cached && sameClientCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				// Another call may already have started the replacement: join it.
				if (cache.get(slot) !== cached) continue;
			}
			const entry: {
				credential: TipaltiClientCredential;
				next: Promise<Token>;
				token?: string;
			} = { credential, next: mintToken(credential) };
			cache.delete(slot);
			cache.set(slot, entry);
			if (cache.size > MAX_CACHED_TOKENS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const token = await entry.next;
				entry.token = token.accessToken;
				return token.accessToken;
			} catch (error) {
				if (cache.get(slot) === entry) cache.delete(slot);
				throw error;
			}
		}
	}
	return Object.assign(resolve, { forget });
}

/**
 * What a call carries in `ctx.key`, as JSON: the environment and the access
 * token. The key builder mints it; the client sends it as a Bearer token to
 * the environment's host.
 */
export type TipaltiCredential = {
	environment: TipaltiEnvironment;
	accessToken: string;
};

const credentialSchema = z
	.object({
		environment: z.enum(['sandbox', 'production']),
		accessToken: z.string().min(1),
	})
	.strict();

/** The key builder's credential, or a bare access token (tests, direct calls) for production. */
export function tipaltiCredentialOf(key: string): TipaltiCredential {
	if (!key.trim().startsWith('{')) {
		return { environment: 'production', accessToken: key };
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		throw new AuthMissingError('tipalti', 'api_key');
	}
	const result = credentialSchema.safeParse(parsed);
	if (!result.success) throw new AuthMissingError('tipalti', 'api_key');
	return result.data;
}

/** The account values the key builder reads, beside `api_key` (the client secret). */
export const tipaltiAccountFields = ['environment', 'client_id'] as const;

export type TipaltiAuthOptions = {
	/**
	 * `sandbox` (api-sb.tipalti.com) or `production` (the default), for every
	 * tenant. An account that stores another `environment` is refused rather
	 * than sent to the wrong host.
	 */
	environment?: 'sandbox' | 'production';
	/** The Developer Hub app's client ID (Client credentials flow). */
	clientId?: string;
	/** The Developer Hub app's client secret. */
	key?: string;
};

type Getter = () => Promise<string | null | undefined>;
export type TipaltiStoredKeys = {
	get_api_key?: Getter;
	get_environment?: Getter;
	get_client_id?: Getter;
};

const MISSING =
	'Store the Tipalti Developer Hub app client ID (client_id) and client secret (api_key).';

/** Shared by every plugin instance in the process. */
const tipaltiTokens = createTipaltiTokenResolver();

/**
 * A token Tipalti answered 401 to ("Client authentication failed": revoked,
 * or the app's secret rotated) leaves the cache, so the next call mints a new
 * one instead of reusing it until it expires (Y63). A 403 keeps it: "insufficient
 * permissions ... OAuth 2.0 scope is missing" (HTTP status codes), which a new
 * token for the same scope doesn't fix.
 */
export function forgetTipaltiToken(accessToken: string): void {
	tipaltiTokens.forget(accessToken);
}

/**
 * The credential one call takes: an access token for the route's scope (or
 * no scope for a call made outside an operation). The default tenant reads
 * the options when they set a client ID or secret (both come from options
 * then, so one app's ID is never paired with another's secret); every other
 * tenant, and a default tenant without option credentials, reads its stored
 * values (rule 13). The environment is the plugin option (every tenant) or
 * the account's stored value, and an account whose value disagrees with the
 * option is refused; the token request and the API call read the same one
 * (Y37).
 */
export async function resolveTipaltiCredential(
	tenant: string,
	options: TipaltiAuthOptions,
	keys: TipaltiStoredKeys | undefined,
	route: { method: string; path: string } | undefined,
	read: (getter?: Getter) => Promise<string | undefined>,
): Promise<TipaltiCredential> {
	// Options carry credentials for the default tenant only (rule 13).
	const local = tenant === 'default' ? options : undefined;
	let stored: string | undefined;
	let clientId: string | undefined;
	let clientSecret: string | undefined;
	if (local && (local.clientId?.trim() || local.key?.trim())) {
		clientId = local.clientId?.trim();
		clientSecret = local.key?.trim();
	} else {
		const values = await Promise.all([
			read(keys?.get_environment),
			read(keys?.get_client_id),
			read(keys?.get_api_key),
		]);
		stored = values[0]?.trim() || undefined;
		clientId = values[1]?.trim();
		clientSecret = values[2]?.trim();
	}
	if (!clientId || !clientSecret) {
		throw new AuthMissingError('tipalti', 'api_key', MISSING);
	}
	const configured = options.environment
		? tipaltiEnvironment(options.environment)
		: undefined;
	const env = tipaltiEnvironment(stored ?? configured);
	if (configured && env !== configured) {
		throw new Error(
			`Tipalti environment mismatch: the plugin is set to ${configured} but the account stores ${env}`,
		);
	}
	const scope = route ? tipaltiScopeFor(route.method, route.path) : undefined;
	return {
		environment: env,
		accessToken: await tipaltiTokens(tenant, {
			environment: env,
			clientId,
			clientSecret,
			scope,
		}),
	};
}
