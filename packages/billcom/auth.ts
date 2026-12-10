import { createHash } from 'node:crypto';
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
	// Redacted before the length cap: cut first, a secret across the cut would
	// leave its first characters behind (CodeRabbit tipalti auth.ts:122).
	let reason = parts.join(': ');
	for (const value of [credential.clientSecret, credential.clientId]) {
		if (value) reason = reason.split(value).join('[REDACTED]');
	}
	return reason.slice(0, 300);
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
		{
			credential: BillcomClientCredential;
			next: Promise<Token>;
			token?: string;
		}
	>();
	/** Drops a token BILL refused (401), so the next call mints a new one (Y63). */
	function forget(accessToken: string) {
		for (const [tenant, entry] of cache) {
			if (entry.token === accessToken) cache.delete(tenant);
		}
	}
	async function resolve(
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
			const entry: {
				credential: BillcomClientCredential;
				next: Promise<Token>;
				token?: string;
			} = { credential, next: mintToken(credential) };
			remember(cache, tenant, entry);
			try {
				const token = await entry.next;
				entry.token = token.accessToken;
				return token.accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	}
	return Object.assign(resolve, { forget });
}

/** A developer-key sign-in (`POST /v3/login`). */
export type BillcomSignIn = {
	environment: BillcomEnvironment;
	devKey: string;
	username: string;
	password: string;
	organizationId: string;
};

/**
 * The session cache slot of a tenant's sign-in: the tenant name and a digest
 * of the sign-in values. Hub runs many corsair instances in one process and
 * the cache is process-wide, so two instances that use the same tenant name
 * with different sign-ins get different slots, and a renewal never hands one
 * instance's session to the other.
 */
export function billcomSessionSlot(
	tenant: string,
	credential: BillcomSignIn,
): string {
	const digest = createHash('sha256')
		.update(
			JSON.stringify([
				credential.environment,
				credential.devKey,
				credential.username,
				credential.password,
				credential.organizationId,
			]),
		)
		.digest('hex')
		.slice(0, 16);
	return `${tenant}#${digest}`;
}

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
		let reason = [code, first?.message]
			.filter((part) => part !== undefined && part !== '')
			.join(': ');
		for (const value of [
			credential.password,
			credential.devKey,
			credential.username,
		]) {
			if (value) reason = reason.split(value).join('[REDACTED]');
		}
		// Capped after redaction, so no secret is cut in half.
		reason = reason.slice(0, 300);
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
 * Keeps one BILL API session per sign-in slot (billcomSessionSlot: the
 * tenant and its sign-in values). `session` signs in when there is no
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
	/** A route that takes no credential (the two health checks). */
	anonymous?: true;
	/**
	 * A webhooks API route whose credential depends on the call's input
	 * (AP/AR or Spend & Expense events): the operation resolves it, so the
	 * key builder signs in for nothing (auth.ts `billcomEventsProduct`).
	 */
	deferred?: true;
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
		anonymous: z.literal(true).optional(),
		deferred: z.literal(true).optional(),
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

export type BillcomRouteAuth = 'oauth' | 'session' | 'events' | 'none';

/**
 * Routes whose credential is not the OAuth access token, by method and path
 * (Y65: per route, never by path prefix). Each comes from the route's own
 * reference page:
 * - the webhooks API takes a developer-key session (AP/AR events) or the
 *   Spend & Expense `apiToken` (Spend & Expense events), not OAuth
 *   (developer.bill.com/docs/bill-keys-tokens);
 * - `/login/session` and `/login/organizations` read the sign-in session;
 * - `/login/enterprise-organizations` "requires an `Authorization` bearer
 *   token. It does not accept `sessionId` and `devKey`";
 * - the two health checks document no credential (both answer 200 without
 *   one).
 */
export const BILLCOM_ROUTE_AUTH: Readonly<Record<string, BillcomRouteAuth>> = {
	'GET /connect/v3/health': 'none',
	'GET /connect-events/v3/health': 'none',
	'GET /connect/v3/login/enterprise-organizations': 'oauth',
	'GET /connect/v3/login/session': 'session',
	'GET /connect/v3/login/organizations': 'session',
	'GET /connect-events/v3/events/catalog': 'events',
	'GET /connect-events/v3/events/subscription/{subscriptionId}': 'events',
	'POST /connect-events/v3/events/subscription/{subscriptionId}/event/{eventId}':
		'events',
	'GET /connect-events/v3/subscriptions': 'events',
	'POST /connect-events/v3/subscriptions': 'events',
	'GET /connect-events/v3/subscriptions/{subscriptionId}': 'events',
	'PUT /connect-events/v3/subscriptions/{subscriptionId}': 'events',
	'PATCH /connect-events/v3/subscriptions/{subscriptionId}': 'events',
	'DELETE /connect-events/v3/subscriptions/{subscriptionId}': 'events',
	'POST /connect-events/v3/subscriptions/{subscriptionId}/security_key':
		'events',
	'POST /connect-events/v3/subscriptions/{subscriptionId}/test': 'events',
};

/** The credential one route takes; every route not listed takes OAuth. */
export function billcomRouteAuth(
	method: string,
	path: string,
): BillcomRouteAuth {
	return BILLCOM_ROUTE_AUTH[`${method} ${path}`] ?? 'oauth';
}

/** Which product a webhooks API call is for: AP/AR events or Spend & Expense events. */
export type BillcomEventsProduct = 'ap_ar' | 'spend';

/**
 * The product of a webhooks API call: the `product` input when given, else
 * the event types the body names (`events[].type`, or `eventType` on a test
 * event): all `spend.*` is Spend & Expense, none is AP/AR. A body that mixes
 * both is refused, because BILL authenticates them with different
 * credentials ("When you create a subscription ... for a Spend & Expense
 * event, the `apiToken` header value is required").
 */
// `unknown` because the input is the operation's validated fields, any shape.
export function billcomEventsProduct(
	input: Record<string, unknown>,
): BillcomEventsProduct | undefined {
	const types: string[] = [];
	if (Array.isArray(input.events)) {
		for (const event of input.events) {
			if (typeof event === 'object' && event !== null) {
				const type = (event as Record<string, unknown>).type;
				if (typeof type === 'string') types.push(type);
			}
		}
	}
	if (typeof input.eventType === 'string') types.push(input.eventType);
	const spend = types.filter((type) => type.startsWith('spend.')).length;
	if (spend > 0 && spend < types.length) {
		throw new Error(
			'A BILL subscription takes Spend & Expense events (spend.*) or AP/AR events, not both: BILL authenticates them with different credentials. Create one subscription for each.',
		);
	}
	const fromBody: BillcomEventsProduct | undefined =
		types.length === 0 ? undefined : spend > 0 ? 'spend' : 'ap_ar';
	const given = input.product;
	if (given === 'ap_ar' || given === 'spend') {
		if (fromBody && fromBody !== given) {
			throw new Error(
				`product is ${given}, but the events are ${fromBody === 'spend' ? 'Spend & Expense (spend.*)' : 'AP/AR'} events.`,
			);
		}
		return given;
	}
	return fromBody;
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

/**
 * A token BILL answered 401 to (revoked, or the app's secret rotated) leaves
 * the cache, so the next call mints a new one instead of reusing it until it
 * expires (Y63).
 */
export function forgetBillcomToken(accessToken: string): void {
	billcomTokens.forget(accessToken);
}

const MISSING_OAUTH =
	'Store the BILL developer app client ID (client_id) and client secret (api_key).';
const MISSING_EVENTS =
	'The BILL webhooks API does not take OAuth: store dev_key, username, password and organization_id (or spend_api_token for Spend & Expense events).';
const MISSING_AP_AR =
	'AP/AR webhook subscriptions take a BILL developer-key sign-in: store dev_key, username, password and organization_id.';
const MISSING_SPEND =
	'Spend & Expense webhook subscriptions take the Spend & Expense API token: store spend_api_token.';
const MISSING_SESSION =
	'This route reads a BILL sign-in session: store dev_key, username, password and organization_id.';

/** What one call needs: its route's credential, and for the webhooks API the product. */
export type BillcomCallAuth = {
	auth: BillcomRouteAuth;
	product?: BillcomEventsProduct;
	/** Key builder only: check a webhooks API credential exists, mint nothing. */
	defer?: boolean;
};

function hasSignIn(values: Values): values is Values & {
	devKey: string;
	username: string;
	password: string;
	organizationId: string;
} {
	return Boolean(
		values.devKey &&
			values.username &&
			values.password &&
			values.organizationId,
	);
}

/**
 * The credential one call takes, minted only for its route: an OAuth token,
 * a developer-key session, the Spend & Expense token, or none. On the
 * webhooks API the product decides: Spend & Expense takes `apiToken`, AP/AR
 * the session; with no product given, the session when a sign-in is stored,
 * else the token.
 */
export async function resolveBillcomCredential(
	tenant: string,
	local: BillcomAuthOptions | undefined,
	keys: BillcomStoredKeys | undefined,
	call: BillcomCallAuth,
	read: (getter?: Getter) => Promise<string | undefined>,
): Promise<BillcomCredential> {
	const values = await valuesFor(local, keys, read);
	const environment = billcomEnvironment(values.environment);
	if (call.auth === 'none') return { environment, anonymous: true };
	if (call.auth === 'oauth') {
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
	if (call.auth === 'events') {
		const spendToken = values.spendApiToken;
		if (!hasSignIn(values) && !spendToken) {
			throw new AuthMissingError('billcom', 'api_key', MISSING_EVENTS);
		}
		if (call.defer) return { environment, deferred: true };
		if (call.product === 'spend' || (!call.product && !hasSignIn(values))) {
			if (!spendToken) {
				throw new AuthMissingError('billcom', 'api_key', MISSING_SPEND);
			}
			return { environment, spendToken };
		}
	}
	if (!hasSignIn(values)) {
		throw new AuthMissingError(
			'billcom',
			'api_key',
			call.auth === 'events' ? MISSING_AP_AR : MISSING_SESSION,
		);
	}
	const signIn: BillcomSignIn = {
		environment,
		devKey: values.devKey,
		username: values.username,
		password: values.password,
		organizationId: values.organizationId,
	};
	// The slot, not the bare tenant name, names the session from here on
	// (renew, touch): it belongs to this sign-in only.
	const slot = billcomSessionSlot(tenant, signIn);
	const sessionId = await billcomSessions.session(slot, signIn);
	return {
		environment,
		session: { tenant: slot, devKey: values.devKey, sessionId },
	};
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
	if (credential.anonymous) return {};
	throw new AuthMissingError('billcom', 'api_key');
}
