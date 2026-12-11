import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { readSophosCentralBody, sophoscentralApiError } from './client';

export const sophoscentralAccountFields = [
	'client_id',
	'client_secret',
] as const;
export type SophosCentralCredentials = {
	clientId?: string;
	clientSecret?: string;
};

type Keys = {
	[Field in (typeof sophoscentralAccountFields)[number] as `get_${Field}`]?: () => Promise<
		string | null | undefined
	>;
};

const tokenSchema = z.string().regex(/^[A-Za-z0-9._~+/=-]+$/);
const tokenResponse = z.object({
	access_token: tokenSchema,
	expires_in: z.number().positive(),
});
const originSchema = z
	.string()
	.regex(/^https:\/\/api-[a-z]{2}\d{2}\.central\.sophos\.com\/?$/);
const identity = z.object({
	id: z.uuid(),
	idType: z.literal('tenant'),
	apiHosts: z.object({ dataRegion: originSchema }),
});
const connection = z.object({
	token: tokenSchema,
	tenantId: z.uuid(),
	origin: originSchema,
});
type Connection = z.infer<typeof connection> & { renewAt: number };

export function decodeSophosCentralConnection(key: string) {
	if (!key) throw new AuthMissingError('sophoscentral', 'client_id');
	try {
		return connection.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid Sophos Central tenant connection');
	}
}

async function stored(getter?: () => Promise<string | null | undefined>) {
	try {
		return (await getter?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

async function fetchAuth(
	url: string,
	init: RequestInit & { method: 'GET' | 'POST' },
	sensitive: readonly string[],
) {
	const response = await fetch(url, {
		...init,
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach Sophos Central authentication');
	});
	const body = await readSophosCentralBody(response).catch(() => undefined);
	if (!response.ok)
		throw sophoscentralApiError(
			{ url, method: init.method ?? 'GET' },
			response,
			body,
			sensitive,
		);
	return body;
}

async function connect(
	clientId: string,
	clientSecret: string,
): Promise<Connection> {
	const credentials = [clientId, clientSecret];
	const tokenBody = await fetchAuth(
		'https://id.sophos.com/api/v2/oauth2/token',
		{
			method: 'POST',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				accept: 'application/json',
			},
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: clientId,
				client_secret: clientSecret,
				scope: 'token',
			}),
		},
		credentials,
	);
	const exchanged = tokenResponse.safeParse(tokenBody);
	if (!exchanged.success)
		throw new Error(
			'Sophos Central token response is missing a valid access_token or expires_in',
		);
	const { access_token: token, expires_in: seconds } = exchanged.data;
	const lifetime = seconds * 1000;
	const renewAt = Date.now() + lifetime - Math.min(30_000, lifetime / 10);
	const whoami = await fetchAuth(
		'https://api.central.sophos.com/whoami/v1',
		{
			method: 'GET',
			headers: { authorization: `Bearer ${token}`, accept: 'application/json' },
		},
		[...credentials, token],
	);
	const tenant = identity.safeParse(whoami);
	if (!tenant.success)
		throw new Error(
			'Sophos Central requires tenant credentials and an HTTPS Sophos regional API origin',
		);
	return {
		token,
		tenantId: tenant.data.id,
		origin: tenant.data.apiHosts.dataRegion,
		renewAt,
	};
}

export function createSophosCentralConnectionResolver() {
	const cache = new Map<
		string,
		{ clientId: string; clientSecret: string; pending: Promise<Connection> }
	>();

	return {
		async resolve(
			tenant: string,
			options: SophosCentralCredentials,
			keys?: Keys,
		) {
			const [storedId, storedSecret] = await Promise.all([
				stored(keys?.get_client_id),
				stored(keys?.get_client_secret),
			]);
			const [clientId, clientSecret] =
				tenant === 'default' && !storedId && !storedSecret
					? [options.clientId, options.clientSecret]
					: [storedId, storedSecret];
			if (!clientId?.trim() || !clientSecret?.trim())
				throw new AuthMissingError(
					'sophoscentral',
					'client_secret',
					'Set the service principal client ID and secret together.',
				);

			let entry = cache.get(tenant);
			while (
				entry &&
				entry.clientId === clientId &&
				entry.clientSecret === clientSecret
			) {
				const found = await entry.pending;
				if (found.renewAt > Date.now())
					return JSON.stringify({
						token: found.token,
						tenantId: found.tenantId,
						origin: found.origin,
					});
				if (cache.get(tenant) === entry) break;
				entry = cache.get(tenant);
			}
			const pending = connect(clientId, clientSecret);
			cache.delete(tenant);
			cache.set(tenant, { clientId, clientSecret, pending });
			if (cache.size > 256) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const found = await pending;
				return JSON.stringify({
					token: found.token,
					tenantId: found.tenantId,
					origin: found.origin,
				});
			} catch (error) {
				if (cache.get(tenant)?.pending === pending) cache.delete(tenant);
				throw error;
			}
		},
		async invalidate(tenant: string, rejected: string) {
			const entry = cache.get(tenant);
			const value = await entry?.pending.catch(() => undefined);
			if (cache.get(tenant) === entry && value?.token === rejected)
				cache.delete(tenant);
		},
	};
}
