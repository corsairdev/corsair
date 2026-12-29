import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { tryGetStoredKey } from './client';

export const auth0AccountFields = [
	'instance_url',
	'client_id',
	'client_secret',
] as const;

export type Auth0AuthOptions = {
	/** Tenant domain or HTTPS origin from the Auth0 dashboard. */
	instanceUrl?: string;
	clientId?: string;
	clientSecret?: string;
};

export function auth0UsesFactoryCredentials(tenantId?: string): boolean {
	return tenantId === undefined || tenantId === 'default';
}

type StoredGetter = () => Promise<string | null | undefined>;
export type Auth0StoredKeys = {
	[K in (typeof auth0AccountFields)[number] as `get_${K}`]?: StoredGetter;
};

function tenantOrigin(input: string): string {
	const url = URL.parse(input.includes('://') ? input : `https://${input}`);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.port ||
		!['/', '/api/v2', '/api/v2/'].includes(url.pathname)
	) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'Use the HTTPS origin of the Auth0 tenant.',
		);
	}
	return url.origin;
}

async function storedInstance(keys?: Auth0StoredKeys) {
	return keys?.get_instance_url
		? (await tryGetStoredKey(keys.get_instance_url))?.trim()
		: undefined;
}

async function resolveTenant(
	options: Auth0AuthOptions,
	keys?: Auth0StoredKeys,
) {
	const host = options.instanceUrl?.trim() || (await storedInstance(keys));
	if (!host) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'Set the Auth0 tenant domain.',
		);
	}
	return tenantOrigin(host);
}

export async function resolveAuth0Target(
	ctx: {
		key: string;
		options: Auth0AuthOptions;
		keys?: Auth0StoredKeys;
		tenantId?: string;
	},
	_host?: string,
) {
	const options: Auth0AuthOptions = auth0UsesFactoryCredentials(ctx.tenantId)
		? ctx.options
		: {};
	return {
		base: `${await resolveTenant(options, ctx.keys)}/api/v2`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkAuth0StoredPairing(
	options: Auth0AuthOptions,
	keys?: Auth0StoredKeys,
) {
	const override = options.instanceUrl?.trim();
	if (!override) return;
	const stored = await storedInstance(keys);
	if (!stored || tenantOrigin(stored) !== tenantOrigin(override)) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'The stored token belongs to a different Auth0 tenant.',
		);
	}
}

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credential = { origin: string; clientId: string; clientSecret: string };
type Token = { accessToken: string; renewAt: number };

async function mint({
	origin,
	clientId,
	clientSecret,
}: Credential): Promise<Token> {
	const response = await fetch(`${origin}/oauth/token`, {
		method: 'POST',
		headers: { 'content-type': 'application/json', accept: 'application/json' },
		body: JSON.stringify({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
			audience: `${origin}/api/v2/`,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Auth0 token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		if ([400, 401, 403].includes(response.status)) {
			throw new AuthMissingError(
				'auth0',
				'api_key',
				'Auth0 refused the client credentials. Check the application grant for the Management API.',
			);
		}
		if (response.status === 429) {
			const retry = response.headers.get('Retry-After');
			const duration =
				retry && /^\d+$/.test(retry)
					? Number(retry) * 1000
					: retry
						? Date.parse(retry) - Date.now()
						: undefined;
			throw new ApiError(
				{ method: 'POST', url: '/oauth/token' },
				{
					ok: false,
					status: 429,
					statusText: response.statusText,
					url: `${origin}/oauth/token`,
					body: undefined,
				},
				'Auth0 token exchange is rate limited',
				{
					retryAfter:
						duration !== undefined && Number.isFinite(duration)
							? Math.max(duration, 0)
							: undefined,
				},
			);
		}
		throw new Error(`Auth0 token exchange failed with HTTP ${response.status}`);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) {
		const field = parsed.error.issues[0]?.path.join('.') || 'body';
		throw new Error(`Invalid Auth0 token response at ${field}`);
	}
	const life = parsed.data.expires_in * 1000;
	return {
		accessToken: parsed.data.access_token,
		renewAt: Date.now() + life - Math.min(30_000, life / 10),
	};
}

export function createAuth0TokenResolver() {
	const cache = new Map<
		string,
		{ credential: Credential; next: Promise<Token> }
	>();

	async function resolve(
		tenant: string,
		credential: Credential,
	): Promise<string> {
		const current = cache.get(tenant);
		if (
			current &&
			current.credential.origin === credential.origin &&
			current.credential.clientId === credential.clientId &&
			current.credential.clientSecret === credential.clientSecret
		) {
			const token = await current.next;
			if (token.renewAt > Date.now()) return token.accessToken;
			if (cache.get(tenant) !== current) return resolve(tenant, credential);
		}
		const next = mint(credential);
		cache.delete(tenant);
		cache.set(tenant, { credential, next });
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			return (await next).accessToken;
		} catch (error) {
			if (cache.get(tenant)?.next === next) cache.delete(tenant);
			throw error;
		}
	}

	return async (
		tenant: string,
		factoryOptions: Auth0AuthOptions & { key?: string },
		keys?: Auth0StoredKeys & { get_api_key?: StoredGetter },
	) => {
		const options: typeof factoryOptions = auth0UsesFactoryCredentials(tenant)
			? factoryOptions
			: {};
		const explicit = Boolean(
			options.clientId?.trim() || options.clientSecret?.trim(),
		);
		if ((explicit || options.key) && !options.instanceUrl?.trim()) {
			throw new AuthMissingError(
				'auth0',
				'api_key',
				'Set instanceUrl with explicit Auth0 credentials.',
			);
		}
		if (!explicit && options.key) {
			await resolveTenant(options, keys);
			return options.key;
		}
		const [clientId, clientSecret, token] = explicit
			? [options.clientId, options.clientSecret, undefined]
			: await Promise.all([
					tryGetStoredKey(async () => keys?.get_client_id?.()),
					tryGetStoredKey(async () => keys?.get_client_secret?.()),
					tryGetStoredKey(async () => keys?.get_api_key?.()),
				]);
		if (!explicit) await checkAuth0StoredPairing(options, keys);
		if (clientId && clientSecret) {
			const origin = await resolveTenant(options, keys);
			return resolve(tenant, { origin, clientId, clientSecret });
		}
		if (!explicit && token) {
			await resolveTenant(options, keys);
			return token;
		}
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'Set both the Auth0 client ID and client secret.',
		);
	};
}
