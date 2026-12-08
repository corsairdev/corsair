import { createPrivateKey, randomUUID, sign } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { tryGetStoredKey } from './client';

export const oktaAccountFields = [
	'instance_url',
	'client_id',
	'private_key',
	'key_id',
	'oauth_scopes',
] as const;

export type OktaAuthOptions = {
	instanceUrl?: string;
	clientId?: string;
	privateKey?: string;
	keyId?: string;
	scopes?: readonly string[];
};

type StoredGetter = () => Promise<string | null | undefined>;
export type OktaStoredKeys = {
	[K in (typeof oktaAccountFields)[number] as `get_${K}`]?: StoredGetter;
};

const read = (get?: StoredGetter) => tryGetStoredKey(async () => get?.());

function authError(reason: string) {
	return new AuthMissingError('okta', 'api_key', reason);
}

function orgOrigin(input?: string) {
	const value = input?.trim();
	const url =
		value && URL.parse(value.includes('://') ? value : `https://${value}`);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		url.search ||
		url.hash ||
		url.pathname !== '/' ||
		!/^[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+$/i.test(url.hostname) ||
		!/[a-z]$/i.test(url.hostname)
	) {
		throw authError('Set the HTTPS origin of your Okta organization.');
	}
	return url.origin;
}

export async function checkOktaStoredPairing(
	options: OktaAuthOptions,
	keys?: OktaStoredKeys,
) {
	if (
		options.instanceUrl &&
		orgOrigin(options.instanceUrl) !==
			orgOrigin(await read(keys?.get_instance_url))
	) {
		throw authError(
			'The stored credential belongs to a different Okta organization.',
		);
	}
}

const boundPrefix = 'okta-bound:';
const invalidateByOptions = new WeakMap<
	OktaAuthOptions,
	(authorization: string) => void
>();
const bindingSchema = z.object({
	origin: z.string(),
	authorization: z.string(),
});

function bind(origin: string, key: string) {
	const authorization = !key || /^Bearer \S+$/.test(key) ? key : `SSWS ${key}`;
	return boundPrefix + JSON.stringify({ origin, authorization });
}

export async function resolveOktaTarget(
	ctx: { key: string; options: OktaAuthOptions; keys?: OktaStoredKeys },
	host?: string,
) {
	const encoded = ctx.key.startsWith(boundPrefix)
		? ctx.key.slice(boundPrefix.length)
		: undefined;
	const binding =
		encoded === undefined
			? {
					origin: orgOrigin(
						ctx.options.instanceUrl ?? (await read(ctx.keys?.get_instance_url)),
					),
					authorization: /^Bearer \S+$/.test(ctx.key)
						? ctx.key
						: `SSWS ${ctx.key}`,
				}
			: bindingSchema.parse(JSON.parse(encoded));
	const origin = new URL(orgOrigin(binding.origin));
	if (host === 'disasterRecovery') {
		if (!binding.authorization.startsWith('Bearer ')) {
			throw authError(
				'Okta Enhanced Disaster Recovery requires a scoped OAuth access token.',
			);
		}
		origin.hostname = `drapp.${origin.hostname}`;
	}
	return {
		base: origin.origin,
		headers: binding.authorization
			? { Authorization: binding.authorization }
			: ({} as Record<string, string>),
		query: {},
		secrets: [
			binding.authorization,
			binding.authorization.replace(/^(?:Bearer|SSWS) /, ''),
		],
	};
}

export function invalidateOktaToken(
	options: OktaAuthOptions,
	authorization?: string,
) {
	if (authorization?.startsWith('Bearer ')) {
		invalidateByOptions.get(options)?.(authorization.slice('Bearer '.length));
	}
}

type Credential = {
	origin: string;
	clientId: string;
	privateKey: string;
	kid: string;
	scope: string;
};
type Token = { accessToken: string; renewAt: number };
const tokenSchema = z.object({
	access_token: z.string().regex(/^\S+$/),
	expires_in: z.number().positive(),
	token_type: z.string().toLowerCase().pipe(z.literal('bearer')),
});

const encode = (value: object) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function assertion(credential: Credential, audience: string) {
	const now = Math.floor(Date.now() / 1000);
	const header = encode({ alg: 'RS256', typ: 'JWT', kid: credential.kid });
	const claims = encode({
		aud: audience,
		iss: credential.clientId,
		sub: credential.clientId,
		iat: now,
		exp: now + 300,
		jti: randomUUID(),
	});
	const unsigned = `${header}.${claims}`;
	try {
		const key = createPrivateKey(credential.privateKey);
		if (key.asymmetricKeyType !== 'rsa') throw new Error('RSA key required');
		return `${unsigned}.${sign('RSA-SHA256', Buffer.from(unsigned), key).toString('base64url')}`;
	} catch {
		throw authError('Set the service app RSA private key in PEM format.');
	}
}

async function mint(credential: Credential): Promise<Token> {
	const tokenUrl = `${credential.origin}/oauth2/v1/token`;
	const body = new URLSearchParams({
		grant_type: 'client_credentials',
		scope: credential.scope,
		client_assertion_type:
			'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
		client_assertion: assertion(credential, tokenUrl),
	});
	const response = await fetch(tokenUrl, {
		method: 'POST',
		headers: {
			accept: 'application/json',
			'content-type': 'application/x-www-form-urlencoded',
		},
		body: body.toString(),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Okta token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		if ([400, 401, 403].includes(response.status)) {
			throw authError(
				'Okta refused the service app assertion or its requested scopes.',
			);
		}
		const seconds = response.headers.get('retry-after');
		const retryAfter =
			seconds && /^\d+$/.test(seconds) ? Number(seconds) * 1000 : undefined;
		throw new ApiError(
			{ method: 'POST', url: '/oauth2/v1/token' },
			{
				url: tokenUrl,
				status: response.status,
				statusText: response.statusText,
				ok: false,
				body: undefined,
			},
			'Okta service app token exchange failed',
			{ retryAfter },
		);
	}
	const parsed = tokenSchema.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) {
		throw new Error(
			`Invalid Okta token response at ${parsed.error.issues[0]?.path.join('.') || 'body'}`,
		);
	}
	const lifetime = parsed.data.expires_in * 1000;
	return {
		accessToken: parsed.data.access_token,
		renewAt: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
	};
}

function sameCredential(a: Credential, b: Credential) {
	return (
		a.origin === b.origin &&
		a.clientId === b.clientId &&
		a.kid === b.kid &&
		a.privateKey === b.privateKey &&
		a.scope === b.scope
	);
}

export function createOktaTokenResolver() {
	const cache = new Map<
		string,
		{ credential: Credential; pending: Promise<Token>; accessToken?: string }
	>();
	const invalidate = (accessToken: string) => {
		for (const [key, entry] of cache) {
			if (entry.accessToken === accessToken) cache.delete(key);
		}
	};

	async function resolve(
		tenant: string,
		credential: Credential,
	): Promise<string> {
		const cacheKey = JSON.stringify([tenant, credential.scope]);
		const current = cache.get(cacheKey);
		if (current && sameCredential(current.credential, credential)) {
			const token = await current.pending;
			if (cache.get(cacheKey) !== current) return resolve(tenant, credential);
			if (token.renewAt > Date.now()) return token.accessToken;
		}
		const pending = mint(credential);
		cache.delete(cacheKey);
		const entry: {
			credential: Credential;
			pending: Promise<Token>;
			accessToken?: string;
		} = { credential, pending };
		cache.set(cacheKey, entry);
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			entry.accessToken = (await pending).accessToken;
			return entry.accessToken;
		} catch (error) {
			if (cache.get(cacheKey)?.pending === pending) cache.delete(cacheKey);
			throw error;
		}
	}

	return async (
		tenant: string,
		options: OktaAuthOptions & { key?: string },
		keys?: OktaStoredKeys & { get_api_key?: StoredGetter },
		defaultScopes: readonly string[] | false | null = ['okta.users.read'],
	) => {
		invalidateByOptions.set(options, invalidate);
		if (tenant !== undefined && tenant !== 'default') options = {};
		if (defaultScopes === null) {
			const origin =
				options.instanceUrl ?? (await read(keys?.get_instance_url));
			return bind(orgOrigin(origin), '');
		}
		const [
			storedOrigin,
			storedKey,
			storedClient,
			storedPrivateKey,
			storedKid,
			storedScope,
		] = await Promise.all([
			read(keys?.get_instance_url),
			read(keys?.get_api_key),
			read(keys?.get_client_id),
			read(keys?.get_private_key),
			read(keys?.get_key_id),
			read(keys?.get_oauth_scopes),
		]);
		if (defaultScopes === false) {
			const key = options.key ?? storedKey;
			if (!key || /^Bearer /i.test(key))
				throw authError('This operation requires an Okta SSWS token.');
			return bind(
				orgOrigin(options.key ? options.instanceUrl : storedOrigin),
				key,
			);
		}
		const useAppOptions = Boolean(
			options.clientId || options.privateKey || options.keyId || options.scopes,
		);
		if (useAppOptions || options.key) orgOrigin(options.instanceUrl);
		else if (
			options.instanceUrl &&
			orgOrigin(options.instanceUrl) !== orgOrigin(storedOrigin)
		) {
			throw authError(
				'The stored credential belongs to a different Okta organization.',
			);
		}
		const origin = orgOrigin(options.instanceUrl ?? storedOrigin);
		if (options.key && !useAppOptions) return bind(origin, options.key);
		const [clientId, privateKey, kid] = useAppOptions
			? [options.clientId, options.privateKey, options.keyId]
			: [storedClient, storedPrivateKey, storedKid];
		if (!useAppOptions && !clientId && !privateKey && !kid && storedKey)
			return bind(origin, storedKey);

		if (!clientId || !privateKey || !kid) {
			throw authError(
				'Set the SSWS token or the service app client ID, RSA private key and key ID.',
			);
		}
		const scopes =
			options.scopes ??
			(!useAppOptions ? storedScope?.trim().split(/\s+/) : undefined) ??
			defaultScopes;
		if (
			!scopes.length ||
			scopes.some(
				(scope) =>
					!/^okta\.[A-Za-z0-9.]+$/.test(scope) &&
					scope !== 'ssf.read' &&
					scope !== 'ssf.manage',
			)
		) {
			throw authError(
				'Set valid Okta Management API scopes for the service app.',
			);
		}
		const scope = [...new Set(scopes)].sort().join(' ');
		return bind(
			origin,
			`Bearer ${await resolve(tenant, { origin, clientId, privateKey, kid, scope })}`,
		);
	};
}
