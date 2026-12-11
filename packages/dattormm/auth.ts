import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { dattormmApiError, readDattoRmmBody } from './client';

const platformNames = [
	'pinotage',
	'merlot',
	'concord',
	'vidal',
	'zinfandel',
	'syrah',
] as const;
const platformSchema = z.enum(platformNames);
const origins = platformNames.map(
	(platform) => `https://${platform}-api.centrastage.net` as const,
);
export const dattormmAccountFields = [
	'api_access_key',
	'api_secret_key',
	'platform',
] as const;
export type DattoRmmCredentials = {
	apiAccessKey?: string;
	apiSecretKey?: string;
	platform?: z.infer<typeof platformSchema>;
};

type Keys = {
	[Field in (typeof dattormmAccountFields)[number] as `get_${Field}`]?: () => Promise<
		string | null | undefined
	>;
};

const tokenSchema = z.string().regex(/^[A-Za-z0-9._~+/=-]+$/);
const tokenResponse = z.object({
	access_token: tokenSchema,
	expires_in: z.number().positive(),
});
const originSchema = z.enum(origins);
const connection = z.object({ token: tokenSchema, origin: originSchema });
type Connection = z.infer<typeof connection> & { renewAt: number };

export function decodeDattoRmmConnection(key: string) {
	if (!key) throw new AuthMissingError('dattormm', 'api_access_key');
	try {
		return connection.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid Datto RMM platform connection');
	}
}

export async function stored(
	getter?: () => Promise<string | null | undefined>,
) {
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
		throw new Error('Could not reach Datto RMM authentication');
	});
	const body = await readDattoRmmBody(response).catch(() => undefined);
	if (!response.ok)
		throw dattormmApiError(
			{ url, method: init.method ?? 'GET' },
			response,
			body,
			sensitive,
		);
	return body;
}

async function connect(
	origin: z.infer<typeof originSchema>,
	apiAccessKey: string,
	apiSecretKey: string,
): Promise<Connection> {
	const tokenBody = await fetchAuth(
		`${origin}/auth/oauth/token`,
		{
			method: 'POST',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				accept: 'application/json',
				// Datto documents this public OAuth client in its C# and curl samples.
				// https://rmm.datto.com/help/API/Datto_RMM_APIv2_Example_Code.zip
				authorization: `Basic ${Buffer.from('public-client:public').toString('base64')}`,
			},
			body: new URLSearchParams({
				grant_type: 'password',
				username: apiAccessKey,
				password: apiSecretKey,
			}),
		},
		[apiAccessKey, apiSecretKey],
	);
	const exchanged = tokenResponse.safeParse(tokenBody);
	if (!exchanged.success)
		throw new Error(
			'Datto RMM token response is missing a valid access_token or expires_in',
		);
	const { access_token: token, expires_in: seconds } = exchanged.data;
	const lifetime = seconds * 1000;
	const renewAt = Date.now() + lifetime - Math.min(30_000, lifetime / 10);
	return { token, origin, renewAt };
}

export function createDattoRmmConnectionResolver() {
	const resolved = new WeakMap<Promise<Connection>, Connection>();
	const cache = new Map<
		string,
		{
			origin: string;
			apiAccessKey: string;
			apiSecretKey: string;
			pending: Promise<Connection>;
		}
	>();
	return {
		async resolve(tenant: string, options: DattoRmmCredentials, keys?: Keys) {
			const [platform, storedId, storedSecret] = await Promise.all([
				stored(keys?.get_platform),
				stored(keys?.get_api_access_key),
				stored(keys?.get_api_secret_key),
			]);
			const [apiAccessKey, apiSecretKey] =
				tenant === 'default' && !storedId && !storedSecret
					? [options.apiAccessKey, options.apiSecretKey]
					: [storedId, storedSecret];
			const parsedPlatform = platformSchema.safeParse(
				platform ?? (tenant === 'default' ? options.platform : undefined),
			);
			if (!parsedPlatform.success)
				throw new AuthMissingError(
					'dattormm',
					'platform',
					'Set the Datto RMM platform to pinotage, merlot, concord, vidal, zinfandel, or syrah.',
				);
			const origin =
				`https://${parsedPlatform.data}-api.centrastage.net` as const;
			if (!apiAccessKey?.trim() || !apiSecretKey?.trim())
				throw new AuthMissingError(
					'dattormm',
					'api_secret_key',
					'Set the Datto RMM API access key and API secret key together.',
				);

			let entry = cache.get(tenant);
			while (
				entry &&
				entry.origin === origin &&
				entry.apiAccessKey === apiAccessKey &&
				entry.apiSecretKey === apiSecretKey
			) {
				const found = await entry.pending;
				if (found.renewAt > Date.now())
					return JSON.stringify({
						token: found.token,
						origin: found.origin,
					});
				if (cache.get(tenant) === entry) break;
				entry = cache.get(tenant);
			}
			const pending = connect(origin, apiAccessKey, apiSecretKey);
			cache.delete(tenant);
			cache.set(tenant, { origin, apiAccessKey, apiSecretKey, pending });
			if (cache.size > 256) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const found = await pending;
				resolved.set(pending, found);
				return JSON.stringify({
					token: found.token,
					origin: found.origin,
				});
			} catch (error) {
				if (cache.get(tenant)?.pending === pending) cache.delete(tenant);
				throw error;
			}
		},
		async invalidate(tenant: string, rejected: string) {
			const entry = cache.get(tenant);
			if (entry && resolved.get(entry.pending)?.token === rejected)
				cache.delete(tenant);
		},
	};
}
