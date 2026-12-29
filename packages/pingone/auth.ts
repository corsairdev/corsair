import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { tryGetStoredKey } from './client';

/**
 * Values a connected account stores beside its worker app credentials: the
 * ID of the environment that holds the worker app (its token endpoint is
 * per environment) and the region the organization lives in.
 */
export const pingoneAccountFields = ['environment_id', 'region'] as const;

/**
 * PingOne regions and their top-level domains: the API is
 * https://api.pingone.<tld>/v1 and the token endpoint
 * https://auth.pingone.<tld>/<environment>/as/token
 * (https://docs.pingidentity.com/pingone/developer_tools/p1_ip_address_domain_reference.html).
 * asia serves existing customers only.
 */
export const PINGONE_REGIONS = {
	na: 'com',
	ca: 'ca',
	eu: 'eu',
	au: 'com.au',
	sg: 'sg',
	asia: 'asia',
} as const;

export type PingOneRegion = keyof typeof PINGONE_REGIONS;

export type PingOneAuthOptions = {
	/** The ID (UUID) of the environment that holds the worker app. Left out, the plugin reads the account's stored environment_id. */
	environmentId?: string;
	/** The organization's region: na (the default), ca, eu, au, sg or asia. Left out, the plugin reads the account's stored region. */
	region?: PingOneRegion;
};

export type PingOneStoredKeys = {
	[K in (typeof pingoneAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

/** Tokens last one hour (expires_in 3600, live 2026-12-09); renew a minute early. */
const RENEW_BEFORE_MS = 60_000;
const MAX_CACHED = 256;
/**
 * A 429 from the token endpoint is retried twice, after its Retry-After (or
 * 1 then 2 seconds). A longer Retry-After is not waited out: the 429 comes
 * back with it, so the rate-limit handler sees it.
 */
const TOKEN_RETRIES = 2;
const MAX_TOKEN_WAIT_MS = 10_000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const tokenAnswer = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Token = { accessToken: string; expiresAt: number };

/**
 * Minted tokens, keyed by the token endpoint and the credentials they came
 * from (in memory only), so a token is only ever reused for the same worker
 * app in the same environment and region.
 */
const tokens = new Map<string, Promise<Token>>();
/** The access token each settled exchange gave, so a 401 drops only the token PingOne rejected. */
const minted = new WeakMap<Promise<Token>, string>();

/**
 * Splits the stored key into the worker app's client ID and secret. The key
 * is both joined with a colon (PingOne client IDs are UUIDs).
 */
export function pingoneCredentials(key: string) {
	const divider = key.indexOf(':');
	if (divider < 1 || divider === key.length - 1) {
		throw new AuthMissingError(
			'pingone',
			'api_key',
			"Join the PingOne worker app's client ID and client secret with a colon.",
		);
	}
	return {
		clientId: key.slice(0, divider),
		clientSecret: key.slice(divider + 1),
	};
}

async function stored(read?: () => Promise<string | null | undefined>) {
	const value = read ? await tryGetStoredKey(read) : undefined;
	return value?.trim() || undefined;
}

/** The domain endings people copy from their console URL, read as the region they name. */
const REGION_ALIASES: Record<string, PingOneRegion> = {
	com: 'na',
	'com.au': 'au',
};

function isRegion(value: string): value is PingOneRegion {
	return Object.hasOwn(PINGONE_REGIONS, value);
}

/** The environment and region one call uses: the options, else the account's stored values. */
export async function pingoneTenant(
	options: PingOneAuthOptions,
	keys?: PingOneStoredKeys,
) {
	const environmentId =
		options.environmentId?.trim() || (await stored(keys?.get_environment_id));
	if (!environmentId || !UUID.test(environmentId)) {
		throw new AuthMissingError(
			'pingone',
			'api_key',
			'Set environmentId (or the stored environment_id) to the ID of the environment that holds the worker app.',
		);
	}
	const named = (
		options.region ??
		(await stored(keys?.get_region)) ??
		'na'
	).toLowerCase();
	const region = Object.hasOwn(REGION_ALIASES, named)
		? REGION_ALIASES[named]
		: named;
	if (region === undefined || !isRegion(region)) {
		throw new AuthMissingError(
			'pingone',
			'api_key',
			'Set region (or the stored region) to na, ca, eu, au, sg or asia.',
		);
	}
	return {
		environmentId: environmentId.toLowerCase(),
		tld: PINGONE_REGIONS[region],
	};
}

/** Retry-After in milliseconds (seconds or an HTTP date). */
function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value.trim()) * 1000;
	const at = Date.parse(value);
	return Number.isFinite(at) ? Math.max(at - Date.now(), 0) : undefined;
}

const tokenUrl = (tld: string, environmentId: string) =>
	`https://auth.pingone.${tld}/${environmentId}/as/token`;

async function mint(key: string, url: string): Promise<Token> {
	for (let attempt = 0; ; attempt++) {
		const response = await exchange(key, url);
		if (response.status !== 429) return readToken(response);
		await response.body?.cancel().catch(() => undefined);
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (attempt < TOKEN_RETRIES && wait <= MAX_TOKEN_WAIT_MS) {
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		throw new ApiError(
			{ method: 'POST', url },
			{
				ok: false,
				status: 429,
				statusText: response.statusText,
				url,
				body: undefined,
			},
			'PingOne token exchange is rate limited',
			{ retryAfter },
		);
	}
}

/** The client credentials grant with HTTP Basic client authentication, a worker app's default. */
async function exchange(key: string, url: string): Promise<Response> {
	const { clientId, clientSecret } = pingoneCredentials(key);
	const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
	return fetch(url, {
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
		throw new Error('Could not reach the PingOne token endpoint');
	});
}

async function readToken(response: Response): Promise<Token> {
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		// PingOne answers 401 invalid_client for an unknown client or a wrong
		// secret, 400 for a client that may not use client credentials or an
		// environment that does not hold it, 403 for a disabled app.
		if ([400, 401, 403, 404].includes(response.status)) {
			throw new AuthMissingError(
				'pingone',
				'api_key',
				`PingOne refused the worker app credentials for this environment and region (HTTP ${response.status}).`,
			);
		}
		throw new Error(
			`PingOne token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenAnswer.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid PingOne token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/**
 * An access token for the worker app in `key` from the token endpoint of its
 * environment: the cached one while it has more than a minute left, else a
 * new one. Concurrent calls share one exchange.
 */
export async function pingoneAccessToken(
	key: string,
	tenant: { environmentId: string; tld: string },
): Promise<string> {
	pingoneCredentials(key);
	const url = tokenUrl(tenant.tld, tenant.environmentId);
	const cacheKey = `${url} ${key}`;
	for (;;) {
		const cached = tokens.get(cacheKey);
		if (cached) {
			// A failed exchange fails every call that shares it; its owner
			// removes the entry, so a later call tries again.
			const token = await cached;
			if (token.expiresAt - RENEW_BEFORE_MS > Date.now()) {
				return token.accessToken;
			}
			// Another call already replaced the entry: use that one.
			if (tokens.get(cacheKey) !== cached) continue;
		}
		const next = mint(key, url);
		next.then(
			(token) => minted.set(next, token.accessToken),
			() => undefined,
		);
		tokens.delete(cacheKey);
		tokens.set(cacheKey, next);
		if (tokens.size > MAX_CACHED) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		try {
			return (await next).accessToken;
		} catch (error) {
			if (tokens.get(cacheKey) === next) tokens.delete(cacheKey);
			throw error;
		}
	}
}

/**
 * Drops the cached token PingOne rejected, so the next call mints a new one.
 * A token a concurrent call minted after the rejected one is kept. Without
 * `accessToken`, every cached token for these credentials goes.
 */
export function forgetPingOneToken(key: string, accessToken?: string) {
	for (const [cacheKey, entry] of [...tokens]) {
		if (!cacheKey.endsWith(` ${key}`)) continue;
		if (accessToken === undefined || minted.get(entry) === accessToken) {
			tokens.delete(cacheKey);
		}
	}
}

/** Clears every cached token (tests). */
export function clearPingOneTokens() {
	tokens.clear();
}

/** The base URL and Bearer header for one PingOne Platform API call, in the account's region. */
export async function resolvePingOneTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: PingOneAuthOptions;
		keys?: PingOneStoredKeys;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const { clientId, clientSecret } = pingoneCredentials(ctx.key);
	const tenant = await pingoneTenant(
		{ environmentId: options.environmentId, region: options.region },
		ctx.keys,
	);
	const token = await pingoneAccessToken(ctx.key, tenant);
	return {
		base: `https://api.pingone.${tenant.tld}/v1`,
		headers: { Authorization: `Bearer ${token}` },
		query: {},
		/** The token this call sends: a 401 drops only this one. */
		token,
		// Every form of the credential, so none of them reaches an error message.
		secrets: [ctx.key, clientId, clientSecret, token],
	};
}
