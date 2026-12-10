import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * BILL has two environments with separate hosts and separate credentials
 * (developer.bill.com/docs/environmental-differences): the sandbox
 * (`gateway.stage.bill.com`, no real money movement) and production
 * (`gateway.prod.bill.com`). Credentials from one never work in the other.
 */
export type BillcomEnvironment = 'sandbox' | 'production';

/** `sandbox`/`stage` or `production`/`prod`; production when left out. */
export function billcomEnvironment(value?: string | null): BillcomEnvironment {
	const text = (value ?? '').trim().toLowerCase();
	if (text === '' || text === 'production' || text === 'prod') {
		return 'production';
	}
	if (text === 'sandbox' || text === 'stage') return 'sandbox';
	throw new Error('Invalid BILL environment: use sandbox or production');
}

/** The API gateway of one environment; routes start with /connect or /connect-events. */
export function billcomGatewayBase(environment: BillcomEnvironment): string {
	return environment === 'sandbox'
		? 'https://gateway.stage.bill.com'
		: 'https://gateway.prod.bill.com';
}

/**
 * BILL's OAuth token endpoint per environment
 * (developer.bill.com/docs/oauth-client-credentials, "Token generation URLs").
 */
export function billcomTokenUrl(environment: BillcomEnvironment): string {
	return environment === 'sandbox'
		? 'https://auth.stage.bill.com/authx/token'
		: 'https://auth.bill.com/authx/token';
}

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 60_000;

/** Tenants whose token or session is kept; the oldest is dropped past this. */
const MAX_CACHED_TENANTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export type BillcomClientCredential = {
	environment: BillcomEnvironment;
	clientId: string;
	clientSecret: string;
};
type Token = { accessToken: string; expiresAt: number };

function sameClientCredential(
	a: BillcomClientCredential,
	b: BillcomClientCredential,
) {
	return (
		a.environment === b.environment &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * BILL's reason for refusing a token request, without the client values. The
 * token endpoint documents `{ message: "AUTHX-102 invalid_client, details=Client
 * is invalid." }`; an OAuth-style `{ error, error_description }` is read too.
 */
function tokenErrorReason(
	text: string,
	credential: BillcomClientCredential,
): string | undefined {
	// `unknown` because the error body is untrusted JSON.
	let body: unknown;
	try {
		body = JSON.parse(text);
	} catch {
		return undefined;
	}
	if (typeof body !== 'object' || body === null) return undefined;
	const fields = body as Record<string, unknown>;
	const parts = [fields.message, fields.error, fields.error_description].filter(
		(part): part is string => typeof part === 'string' && part.trim() !== '',
	);
	if (parts.length === 0) return undefined;
	let reason = parts.join(': ').slice(0, 300);
	for (const value of [credential.clientSecret, credential.clientId]) {
		if (value) reason = reason.split(value).join('[REDACTED]');
	}
	return reason;
}

/**
 * The client credentials grant: the developer app's client ID and secret go to
 * `POST /authx/token` as a form (client_secret_post) for a Bearer token that
 * lasts `expires_in` seconds (3600 in BILL's docs).
 */
async function mintToken(credential: BillcomClientCredential): Promise<Token> {
	const response = await fetch(billcomTokenUrl(credential.environment), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the BILL token endpoint');
	});
	if (!response.ok) {
		const reason = tokenErrorReason(
			await response.text().catch(() => ''),
			credential,
		);
		const why = reason ? `: ${reason}` : '';
		// A wrong, revoked or other-environment client: ask the account to connect again.
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError(
				'billcom',
				'api_key',
				`BILL refused the client credentials (HTTP ${response.status}${why}). Connect the account again with a client ID and secret from the same environment.`,
			);
		}
		throw new Error(
			`BILL token exchange failed with HTTP ${response.status}${why}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid BILL token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

function remember<T>(cache: Map<string, T>, key: string, value: T) {
	cache.delete(key);
	cache.set(key, value);
	if (cache.size > MAX_CACHED_TENANTS) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
}

/**
 * Keeps one access token per tenant and mints a new one a minute before it
 * expires or when the tenant's client credential changes. Concurrent calls
 * share one exchange; a failed exchange is removed so a later call tries again.
 */
export function createBillcomTokenResolver() {
	const cache = new Map<
		string,
		{ credential: BillcomClientCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: BillcomClientCredential,
	): Promise<string> {
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameClientCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				// Another call may already have started the replacement: join it.
				if (cache.get(tenant) !== cached) continue;
			}
			const entry = { credential, next: mintToken(credential) };
			remember(cache, tenant, entry);
			try {
				return (await entry.next).accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}

/** A developer-key sign-in (`POST /v3/login`). */
export type BillcomSignIn = {
	environment: BillcomEnvironment;
	devKey: string;
	username: string;
	password: string;
	organizationId: string;
};

function sameSignIn(a: BillcomSignIn, b: BillcomSignIn) {
	return (
		a.environment === b.environment &&
		a.devKey === b.devKey &&
		a.username === b.username &&
		a.password === b.password &&
		a.organizationId === b.organizationId
	);
}

/**
 * BILL ends an API session after 35 minutes without a call
 * (developer.bill.com/docs/bill-keys-tokens). A session idle this long is
 * replaced before use rather than sent and refused.
 */
export const BILLCOM_SESSION_IDLE_MS = 30 * 60_000;

const loginResponse = z.object({ sessionId: z.string().min(1) }).passthrough();

const loginError = z.array(
	z.object({ code: z.string().optional(), message: z.string().optional() }),
);

async function signIn(credential: BillcomSignIn): Promise<string> {
	const response = await fetch(
		`${billcomGatewayBase(credential.environment)}/connect/v3/login`,
		{
			method: 'POST',
			headers: {
				'content-type': 'application/json',
				accept: 'application/json',
			},
			body: JSON.stringify({
				username: credential.username,
				password: credential.password,
				organizationId: credential.organizationId,
				devKey: credential.devKey,
			}),
			redirect: 'error',
			signal: AbortSignal.timeout(15_000),
		},
	).catch(() => {
		throw new Error('Could not reach the BILL sign-in endpoint');
	});
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const errors = loginError.safeParse(body);
		const first = errors.success ? errors.data[0] : undefined;
		const code = first?.code;
		// BILL's reason (`BDC_1101: ...`), without the sign-in values.
		let reason = [code, first?.message?.slice(0, 300)]
			.filter((part) => part !== undefined && part !== '')
			.join(': ');
		for (const value of [
			credential.password,
			credential.devKey,
			credential.username,
		]) {
			if (value) reason = reason.split(value).join('[REDACTED]');
		}
		const why = reason ? `: ${reason}` : '';
		// BDC_1101 wrong username/password, BDC_1102 wrong developer key: ask the
		// account to connect again. BDC_1144: the hourly sign-in limit (200).
		if (code === 'BDC_1101' || code === 'BDC_1102' || response.status === 401) {
			throw new AuthMissingError(
				'billcom',
				'api_key',
				`BILL refused the sign-in (HTTP ${response.status}${why}). Connect the account again with its developer key, username and password.`,
			);
		}
		throw new Error(`BILL sign-in failed with HTTP ${response.status}${why}`);
	}
	const parsed = loginResponse.safeParse(body);
	if (!parsed.success) throw new Error('Invalid BILL sign-in response');
	return parsed.data.sessionId;
}

type Session = {
	credential: BillcomSignIn;
	next: Promise<string>;
	lastUsed: number;
};

/**
 * Keeps one BILL API session per tenant. `session` signs in when there is no
 * session, the sign-in values changed or the session sat idle past
 * BILLCOM_SESSION_IDLE_MS; `renew` replaces a session BILL refused (BDC_1109),
 * unless another call already did; `touch` records a successful call.
 */
export function createBillcomSessionStore() {
	const cache = new Map<string, Session>();
	async function start(tenant: string, credential: BillcomSignIn) {
		const entry: Session = {
			credential,
			next: signIn(credential),
			lastUsed: Date.now(),
		};
		remember(cache, tenant, entry);
		try {
			return await entry.next;
		} catch (error) {
			if (cache.get(tenant) === entry) cache.delete(tenant);
			throw error;
		}
	}
	return {
		async session(tenant: string, credential: BillcomSignIn): Promise<string> {
			const cached = cache.get(tenant);
			if (
				cached &&
				sameSignIn(cached.credential, credential) &&
				Date.now() - cached.lastUsed < BILLCOM_SESSION_IDLE_MS
			) {
				return cached.next;
			}
			return start(tenant, credential);
		},
		async renew(tenant: string, refused: string): Promise<string | undefined> {
			const cached = cache.get(tenant);
			if (!cached) return undefined;
			const current = await cached.next.catch(() => undefined);
			if (current !== undefined && current !== refused) return current;
			return start(tenant, cached.credential);
		},
		touch(tenant: string) {
			const cached = cache.get(tenant);
			if (cached) cached.lastUsed = Date.now();
		},
	};
}

/** Shared by every plugin instance in the process, so a session is reused across calls. */
export const billcomSessions = createBillcomSessionStore();

/**
 * What a call carries in `ctx.key`, as JSON: the environment and the
 * credential its route takes. The key builder mints it; the client sends the
 * matching headers.
 */
export type BillcomCredential = {
	environment: BillcomEnvironment;
	/** OAuth access token: every `/connect/v3` route except sign-in sessions. */
	accessToken?: string;
	/** Developer-key session: the webhooks API and `/connect/v3/login/*`. */
	session?: { tenant: string; devKey: string; sessionId: string };
	/** Spend & Expense API token: the webhooks API for Spend & Expense events. */
	spendToken?: string;
};

const credentialSchema = z
	.object({
		environment: z.enum(['sandbox', 'production']),
		accessToken: z.string().min(1).optional(),
		session: z
			.object({
				tenant: z.string(),
				devKey: z.string().min(1),
				sessionId: z.string().min(1),
			})
			.strict()
			.optional(),
		spendToken: z.string().min(1).optional(),
	})
	.strict();

/** The key builder's credential, or a bare access token (tests, direct calls) for production. */
export function billcomCredentialOf(key: string): BillcomCredential {
	if (!key.trim().startsWith('{')) {
		return { environment: 'production', accessToken: key };
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		throw new AuthMissingError('billcom', 'api_key');
	}
	const result = credentialSchema.safeParse(parsed);
	if (!result.success) throw new AuthMissingError('billcom', 'api_key');
	return result.data;
}

/** Every secret in a credential, scrubbed from errors. */
export function billcomSecretsOf(credential: BillcomCredential): string[] {
	return [
		credential.accessToken,
		credential.session?.sessionId,
		credential.session?.devKey,
		credential.spendToken,
	].filter(
		(value): value is string => typeof value === 'string' && value.length > 0,
	);
}

/**
 * Which credential a route takes (developer.bill.com/docs/bill-keys-tokens,
 * /docs/oauth-client-credentials): OAuth client credentials cover AP, AR,
 * organization and Spend & Expense routes but not the webhooks API, which takes
 * a developer-key session (organization events) or a Spend & Expense API token
 * (Spend & Expense events). `/connect/v3/login/*` reads the session itself.
 */
export function billcomRouteAuth(path: string): 'oauth' | 'session' | 'events' {
	if (path.startsWith('/connect-events/')) return 'events';
	if (path.startsWith('/connect/v3/login/')) return 'session';
	return 'oauth';
}

/** The account values the key builder reads, beside `api_key` (the OAuth client secret). */
export const billcomAccountFields = [
	'environment',
	'client_id',
	'dev_key',
	'username',
	'password',
	'organization_id',
	'spend_api_token',
	'spend_company_id',
] as const;

export type BillcomAuthOptions = {
	/** `sandbox` (gateway.stage.bill.com) or `production` (the default). */
	environment?: 'sandbox' | 'production';
	/** The developer app's client ID (BILL web app: profile icon > Connected apps > Create app). */
	clientId?: string;
	/** The developer app's client secret (same as `key`). */
	key?: string;
	/** Developer key, for the webhooks API (OAuth does not cover it). */
	devKey?: string;
	/** BILL sign-in email, for the webhooks API. */
	username?: string;
	/** BILL sign-in password, for the webhooks API. */
	password?: string;
	/** BILL organization ID (`008…`), for the webhooks API. */
	organizationId?: string;
	/** Spend & Expense API token, for Spend & Expense webhook subscriptions. */
	spendApiToken?: string;
};

type Getter = () => Promise<string | null | undefined>;
export type BillcomStoredKeys = {
	get_api_key?: Getter;
	get_environment?: Getter;
	get_client_id?: Getter;
	get_dev_key?: Getter;
	get_username?: Getter;
	get_password?: Getter;
	get_organization_id?: Getter;
	get_spend_api_token?: Getter;
};

type Values = {
	environment?: string;
	clientId?: string;
	clientSecret?: string;
	devKey?: string;
	username?: string;
	password?: string;
	organizationId?: string;
	spendApiToken?: string;
};

const OPTION_FIELDS = [
	'clientId',
	'key',
	'devKey',
	'username',
	'password',
	'organizationId',
	'spendApiToken',
] as const;

/**
 * The default tenant's options when it sets any credential there (all of
 * them come from options then, so one login is never paired with another
 * login's values); every other tenant, and a default tenant without option
 * credentials, reads its stored values (rule 13).
 */
async function valuesFor(
	local: BillcomAuthOptions | undefined,
	keys: BillcomStoredKeys | undefined,
	read: (getter?: Getter) => Promise<string | undefined>,
): Promise<Values> {
	if (local && OPTION_FIELDS.some((field) => local[field]?.trim())) {
		return {
			environment: local.environment,
			clientId: local.clientId?.trim(),
			clientSecret: local.key?.trim(),
			devKey: local.devKey?.trim(),
			username: local.username?.trim(),
			password: local.password,
			organizationId: local.organizationId?.trim(),
			spendApiToken: local.spendApiToken?.trim(),
		};
	}
	const [
		environment,
		clientId,
		clientSecret,
		devKey,
		username,
		password,
		organizationId,
		spendApiToken,
	] = await Promise.all([
		read(keys?.get_environment),
		read(keys?.get_client_id),
		read(keys?.get_api_key),
		read(keys?.get_dev_key),
		read(keys?.get_username),
		read(keys?.get_password),
		read(keys?.get_organization_id),
		read(keys?.get_spend_api_token),
	]);
	return {
		environment: environment ?? local?.environment,
		clientId: clientId?.trim(),
		clientSecret: clientSecret?.trim(),
		devKey: devKey?.trim(),
		username: username?.trim(),
		password: password ?? undefined,
		organizationId: organizationId?.trim(),
		spendApiToken: spendApiToken?.trim(),
	};
}

/** Shared by every plugin instance in the process. */
const billcomTokens = createBillcomTokenResolver();

const MISSING_OAUTH =
	'Store the BILL developer app client ID (client_id) and client secret (api_key).';
const MISSING_EVENTS =
	'The BILL webhooks API does not take OAuth: store dev_key, username, password and organization_id (or spend_api_token for Spend & Expense events).';
const MISSING_SESSION =
	'This route reads a BILL sign-in session: store dev_key, username, password and organization_id.';

/**
 * The credential one call takes, minted only for its route: an OAuth token
 * for `/connect/v3`, a developer-key session (or the Spend & Expense token)
 * for the webhooks API. `path` is unknown for a call made outside an
 * operation: then OAuth.
 */
export async function resolveBillcomCredential(
	tenant: string,
	local: BillcomAuthOptions | undefined,
	keys: BillcomStoredKeys | undefined,
	path: string | undefined,
	read: (getter?: Getter) => Promise<string | undefined>,
): Promise<BillcomCredential> {
	const values = await valuesFor(local, keys, read);
	const environment = billcomEnvironment(values.environment);
	const route = path ? billcomRouteAuth(path) : 'oauth';
	if (route === 'oauth') {
		if (!values.clientId || !values.clientSecret) {
			throw new AuthMissingError('billcom', 'api_key', MISSING_OAUTH);
		}
		return {
			environment,
			accessToken: await billcomTokens(tenant, {
				environment,
				clientId: values.clientId,
				clientSecret: values.clientSecret,
			}),
		};
	}
	if (
		values.devKey &&
		values.username &&
		values.password &&
		values.organizationId
	) {
		const sessionId = await billcomSessions.session(tenant, {
			environment,
			devKey: values.devKey,
			username: values.username,
			password: values.password,
			organizationId: values.organizationId,
		});
		return {
			environment,
			session: { tenant, devKey: values.devKey, sessionId },
		};
	}
	if (route === 'events' && values.spendApiToken) {
		return { environment, spendToken: values.spendApiToken };
	}
	throw new AuthMissingError(
		'billcom',
		'api_key',
		route === 'events' ? MISSING_EVENTS : MISSING_SESSION,
	);
}

/** The headers a credential sends. */
export function billcomAuthHeaders(
	credential: BillcomCredential,
): Record<string, string> {
	if (credential.session) {
		return {
			devKey: credential.session.devKey,
			sessionId: credential.session.sessionId,
		};
	}
	if (credential.accessToken) {
		return { Authorization: `Bearer ${credential.accessToken}` };
	}
	if (credential.spendToken) return { apiToken: credential.spendToken };
	throw new AuthMissingError('billcom', 'api_key');
}
