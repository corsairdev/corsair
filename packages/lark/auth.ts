import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Lark (international) and Feishu (mainland China) are separate platforms with
 * the same API on different hosts (open.larksuite.com/document "API call
 * guide"; open.feishu.cn for Feishu). An app, its tokens and its users belong
 * to one of them.
 */
export const LARK_REGIONS = ['lark', 'feishu'] as const;
export type LarkRegion = (typeof LARK_REGIONS)[number];

const HOSTS: Record<LarkRegion, { api: string; accounts: string }> = {
	lark: {
		api: 'https://open.larksuite.com',
		accounts: 'https://accounts.larksuite.com',
	},
	feishu: {
		api: 'https://open.feishu.cn',
		accounts: 'https://accounts.feishu.cn',
	},
};

/** The API host of a region. */
export function larkApiBase(region: LarkRegion): string {
	return HOSTS[region].api;
}

/** Custom apps mint a tenant_access_token here (auth-v3/auth/tenant_access_token_internal). */
export function larkTenantTokenUrl(region: LarkRegion): string {
	return `${HOSTS[region].api}/open-apis/auth/v3/tenant_access_token/internal`;
}

/** The sign-in page users are sent to (common-capabilities/sso/api/obtain-oauth-code). */
export function larkAuthorizeUrl(region: LarkRegion): string {
	return `${HOSTS[region].accounts}/open-apis/authen/v1/authorize`;
}

/** The OAuth token endpoint: code exchange and refresh (authentication-management/access-token). */
export function larkOAuthTokenUrl(region: LarkRegion): string {
	return `${HOSTS[region].api}/open-apis/authen/v2/oauth/token`;
}

// `unknown` because a stored or configured region is free text until checked.
export function isLarkRegion(value: unknown): value is LarkRegion {
	return value === 'lark' || value === 'feishu';
}

/**
 * A region from an option or a stored field: undefined when unset, an error
 * when set to anything but `lark` or `feishu` (a typo must not silently send
 * a Feishu organization's credentials to the Lark host).
 */
export function parseLarkRegion(
	value: string | undefined,
	where: string,
): LarkRegion | undefined {
	const text = value?.trim().toLowerCase();
	if (!text) return undefined;
	if (isLarkRegion(text)) return text;
	throw new Error(`Lark ${where} must be "lark" or "feishu"`);
}

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** What the region lookup reads from an endpoint or key-builder context. */
export type LarkRegionSource = {
	tenantId?: string;
	options: {
		authType?: string;
		region?: string;
		appId?: string;
		key?: string;
	};
	keys?: object;
};

/** A stored account field, when the account's key manager has it. */
async function storedField(
	keys: object | undefined,
	field: string,
): Promise<string | undefined> {
	if (!keys) return undefined;
	// `unknown` because the getter set depends on the account's auth type.
	const read = (keys as Record<string, unknown>)[`get_${field}`];
	if (typeof read !== 'function') return undefined;
	return tryGetStoredKey(() => read.call(keys) as Promise<string | null>);
}

/**
 * The region a call goes to; sign-in, token exchange, refresh and API calls
 * all read it here, so they never disagree:
 * - `oauth_2`: the plugin's `region` option. One Lark app serves every
 *   tenant, and an app lives in one region.
 * - `api_key`: each account is its own custom app. The default tenant's
 *   options when they hold the credential (`appId`, `key`); else the
 *   account's stored `region`, else the option.
 * `lark` when nothing says.
 */
export async function larkRegionFor(
	source: LarkRegionSource,
): Promise<LarkRegion> {
	const option = parseLarkRegion(source.options.region, 'region option');
	if (source.options.authType === 'oauth_2') return option ?? 'lark';
	const isDefault = (source.tenantId ?? 'default') === 'default';
	if (isDefault && (source.options.appId || source.options.key)) {
		return option ?? 'lark';
	}
	const stored = parseLarkRegion(
		await storedField(source.keys, 'region'),
		'account region',
	);
	return stored ?? option ?? 'lark';
}

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 5 * 60_000;

/** How many tenants keep a cached token; the oldest goes first. */
const MAX_CACHED_TENANTS = 256;

/** Lark's code for "request trigger frequency limit" (server-docs rate limits). */
export const LARK_RATE_LIMIT_CODE = 99991400;

/**
 * Codes that mean a frequency limit, whatever the HTTP status: 99991400 (the
 * gateway), 230020 "This operation triggers the frequency limit" and 232019
 * "The request has been rate limited" (Messenger, HTTP 400), and 190004
 * "method rate limited", 190005 "app rate limited" and 190010 "current
 * operation rate limited" (Calendar, HTTP 429).
 */
export const LARK_RATE_LIMIT_CODES: ReadonlySet<number> = new Set([
	LARK_RATE_LIMIT_CODE,
	230020,
	232019,
	190004,
	190005,
	190010,
]);

const tokenResponse = z.object({
	code: z.number(),
	msg: z.string().optional(),
	tenant_access_token: z.string().min(1).optional(),
	expire: z.number().positive().optional(),
});

export type LarkAppCredential = {
	appId: string;
	appSecret: string;
	region: LarkRegion;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(a: LarkAppCredential, b: LarkAppCredential): boolean {
	return (
		a.appId === b.appId && a.appSecret === b.appSecret && a.region === b.region
	);
}

/**
 * Tokens Lark refused (99991663 "tenant token invalid", 99991677 "token
 * expire") before their stated expiry, for example after the App Secret was
 * reset. The resolver mints a new token instead of reusing one listed here.
 */
const rejectedTokens = new Set<string>();

/** Marks a tenant token Lark refused, so the next call mints a new one. */
export function forgetLarkTenantToken(token: string): void {
	if (!token.startsWith('t-')) return;
	rejectedTokens.add(token);
	if (rejectedTokens.size > MAX_CACHED_TENANTS) {
		const oldest = rejectedTokens.values().next().value;
		if (oldest !== undefined) rejectedTokens.delete(oldest);
	}
}

/**
 * Tenant-token codes that new credentials fix (server-docs common error
 * codes): 10003 "invalid parameter" (a malformed App ID), 10005 "app id
 * unauthorized", 10015 "wrong app secret" and 99991543 "app_id or app_secret
 * does not exist". Any other refusal, such as 10014 "app unauthorized" (the
 * app is deactivated), needs a change in the Developer Console instead.
 */
const RECONNECT_CODES: ReadonlySet<number> = new Set([
	10003, 10005, 10015, 99991543,
]);

/**
 * The error for a refused exchange, with Lark's `msg` and `code`
 * (`Lark token exchange 400: wrong app secret (code 10015)`). A code that new
 * credentials fix raises `AuthMissingError` with that message, so core asks
 * the account to connect again; anything else is a plain error. The App ID
 * and App Secret never appear in it, even if Lark quotes one back.
 */
function exchangeFailure(
	status: number,
	code: number | undefined,
	msg: string | undefined,
	credential: LarkAppCredential,
): Error {
	let reason = (msg ?? '').replace(/\s+/g, ' ').trim().slice(0, 300);
	for (const secret of [credential.appSecret, credential.appId]) {
		if (secret) reason = reason.split(secret).join('[REDACTED]');
	}
	const message = `Lark token exchange ${status}: ${reason || 'refused'}${code === undefined ? '' : ` (code ${code})`}`;
	if (code !== undefined && RECONNECT_CODES.has(code)) {
		return new AuthMissingError('lark', 'api_key', message, {
			connectUrl: null,
			tenantId: null,
		});
	}
	if (code === 10014) {
		return new Error(
			`${message}. The app must be enabled in the Lark Developer Console`,
		);
	}
	return new Error(message);
}

/**
 * The custom-app exchange (auth-v3/auth/tenant_access_token_internal): a JSON
 * POST of `app_id` and `app_secret`; Lark answers `{ code, msg,
 * tenant_access_token, expire }` with `expire` in seconds (two hours at most).
 * A non-zero code is a refusal, kept with Lark's reason (`exchangeFailure`);
 * the rate limit says when to try again.
 */
async function mint(credential: LarkAppCredential): Promise<Token> {
	const response = await fetch(larkTenantTokenUrl(credential.region), {
		method: 'POST',
		headers: {
			'content-type': 'application/json; charset=utf-8',
			accept: 'application/json',
		},
		body: JSON.stringify({
			app_id: credential.appId,
			app_secret: credential.appSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Lark token endpoint');
	});
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (response.status === 429 || parsed.data?.code === LARK_RATE_LIMIT_CODE) {
		const wait = response.headers.get('x-ogw-ratelimit-reset');
		throw new Error(
			`Lark token exchange was rate limited${parsed.data?.msg ? ` (${parsed.data.msg.slice(0, 200)})` : ''}${wait && /^\d+$/.test(wait) ? `; retry after ${wait} seconds` : ''}`,
		);
	}
	if (!parsed.success) {
		throw new Error(
			response.status >= 500
				? `Lark token exchange failed with HTTP ${response.status}`
				: `Lark token exchange ${response.status}: the answer was not Lark's JSON`,
		);
	}
	const { code, msg, tenant_access_token: token, expire } = parsed.data;
	if (code !== 0) {
		throw exchangeFailure(response.status, code, msg, credential);
	}
	if (!response.ok || !token || !expire) {
		throw new Error(
			`Lark token exchange ${response.status}: no tenant_access_token in the answer`,
		);
	}
	return { accessToken: token, expiresAt: Date.now() + expire * 1000 };
}

/**
 * Keeps one tenant_access_token per tenant, minted from that tenant's App ID
 * and App Secret, and mints a new one five minutes before it expires, when
 * the credential or region changes, or when Lark refused it. Concurrent calls
 * share one exchange: the pending exchange is published before it is awaited,
 * a call that finds it waits for the same result (and the same failure), and
 * a call that resumes to find another call has replaced the entry joins that
 * one. A failed exchange is removed, so a later call tries again.
 */
export function createLarkTokenResolver() {
	const cache = new Map<
		string,
		{ credential: LarkAppCredential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: LarkAppCredential,
	): Promise<string> {
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				// Rejects with the shared exchange's own error when it fails.
				const token = await cached.next;
				if (
					token.expiresAt > Date.now() + REFRESH_MARGIN_MS &&
					!rejectedTokens.has(token.accessToken)
				) {
					return token.accessToken;
				}
				// Near expiry or refused. Another call may have published the
				// replacement while this one waited: join it.
				if (cache.get(tenant) !== cached) continue;
			}
			// No await between the look-up above and this write, so the entry
			// replaced here is the one just checked.
			const entry = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				return (await entry.next).accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}

/** Attempts of the sign-in lookup below: one, and two more after a 429 or 5xx. */
const OPEN_ID_ATTEMPTS = 3;

/** `unknown` because the answer is untrusted provider JSON, narrowed below. */
function userInfoOf(value: unknown): {
	code?: number;
	msg?: string;
	openId?: string;
} {
	const body =
		typeof value === 'object' && value !== null
			? (value as Record<string, unknown>)
			: {};
	const data =
		typeof body.data === 'object' && body.data !== null
			? (body.data as Record<string, unknown>)
			: {};
	return {
		code: typeof body.code === 'number' ? body.code : undefined,
		msg: typeof body.msg === 'string' ? body.msg : undefined,
		openId:
			typeof data.open_id === 'string' &&
			/^ou_[A-Za-z0-9_-]{1,64}$/.test(data.open_id)
				? data.open_id
				: undefined,
	};
}

/**
 * At `oauth_2` sign-in: the signed-in user's `open_id` (authen/v1/user_info,
 * the plugin's users.getMe), stored as the account's `open_id` link. Events
 * from that user's calendar watches and Drive subscriptions name the user by
 * it, and reach their tenant through it (Y96, Y104). A 429, a rate-limit code
 * or a 5xx is tried again twice (after 1 s, then 2 s); any other failure
 * throws, naming it, so the connection log says the user's events can't be
 * routed until they connect again.
 */
export async function resolveLarkOAuthTenantLink(
	tokens: TokenResponse,
	region: LarkRegion,
	wait: (ms: number) => Promise<void> = (ms) =>
		new Promise((resolve) => setTimeout(resolve, ms)),
): Promise<WebhookTenantMatch> {
	const token =
		typeof tokens.access_token === 'string' ? tokens.access_token : '';
	if (!token) {
		throw new Error(
			"Lark sign-in: no access token came back, so the user's open_id was not stored; their calendar and Drive events can't be routed to this tenant.",
		);
	}
	let failure = 'no answer';
	for (let attempt = 1; attempt <= OPEN_ID_ATTEMPTS; attempt++) {
		const response = await fetch(
			`${larkApiBase(region)}/open-apis/authen/v1/user_info`,
			{ headers: { Authorization: `Bearer ${token}` }, redirect: 'error' },
		);
		const info = userInfoOf(await response.json().catch(() => undefined));
		if (response.ok && info.code === 0 && info.openId) {
			return { linkType: 'open_id', externalId: info.openId };
		}
		const reason = info.msg?.split(token).join('[REDACTED]');
		failure = `HTTP ${response.status}${info.code !== undefined ? `, code ${info.code}` : ''}${reason ? `: ${reason}` : ''}`;
		const passing =
			response.status === 429 ||
			response.status >= 500 ||
			(info.code !== undefined && LARK_RATE_LIMIT_CODES.has(info.code));
		if (!passing || attempt === OPEN_ID_ATTEMPTS) break;
		await wait(1000 * 2 ** (attempt - 1));
	}
	throw new Error(
		`Lark sign-in: could not read the user's open_id (${failure}). Their calendar and Drive events can't be routed to this tenant until they connect again.`,
	);
}
