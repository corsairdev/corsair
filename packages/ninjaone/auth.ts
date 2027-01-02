import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { ninjaoneApiError, readNinjaOneBody } from './client';

const origins = {
	us: 'https://app.ninjarmm.com',
	us2: 'https://us2.ninjarmm.com',
	ca: 'https://ca.ninjarmm.com',
	eu: 'https://eu.ninjarmm.com',
	oc: 'https://oc.ninjarmm.com',
	jp: 'https://jp.ninjarmm.com',
	fed: 'https://fed.ninjarmm.com',
} as const;
const regionSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.enum(['us', 'us2', 'ca', 'eu', 'oc', 'jp', 'fed']));
export const ninjaoneAccountFields = [
	'client_id',
	'client_secret',
	'region',
	'webhook_account',
	'webhook_secret',
] as const;
export type NinjaOneCredentials = {
	clientId?: string;
	clientSecret?: string;
	region?: z.infer<typeof regionSchema>;
};

type Keys = {
	[Field in (typeof ninjaoneAccountFields)[number] as `get_${Field}`]?: () => Promise<
		string | null | undefined
	>;
};

const tokenSchema = z.string().regex(/^[A-Za-z0-9._~+/=-]+$/);
const tokenResponse = z.object({
	access_token: tokenSchema,
	expires_in: z.number().positive(),
});
const originSchema = z.enum(Object.values(origins));
const connection = z.object({ token: tokenSchema, origin: originSchema });
type Connection = z.infer<typeof connection> & { renewAt: number };

export function decodeNinjaOneConnection(key: string) {
	if (!key) throw new AuthMissingError('ninjaone', 'client_id');
	try {
		return connection.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid NinjaOne tenant connection');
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
		throw new Error('Could not reach NinjaOne authentication');
	});
	const body = await readNinjaOneBody(response).catch(() => undefined);
	if (response.ok) return body;
	const request = { url, method: init.method };
	const error = ninjaoneApiError(request, response, body, sensitive);
	// NinjaOne answers 404 for a client ID the region doesn't hold and 400 for
	// a pair it can't read. Callers tell refused credentials by a 401 and quote
	// its `reason`.
	if (![400, 401, 404].includes(response.status)) throw error;
	const fix =
		response.status === 404
			? 'NinjaOne has no such client ID in this region, so copy the ID again and use the region your NinjaOne address starts with (app means US)'
			: 'check the client ID, the client secret and the region';
	const reason = `${error.body.reason}: ${fix}`;
	throw new ApiError(
		request,
		{ url, status: 401, statusText: '', ok: false, body: { reason } },
		`NinjaOne refused the credentials. ${reason}`,
	);
}

async function connect(
	origin: z.infer<typeof originSchema>,
	clientId: string,
	clientSecret: string,
): Promise<Connection> {
	const tokenBody = await fetchAuth(
		`${origin}/oauth/token`,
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
			}),
		},
		[clientId, clientSecret],
	);
	const exchanged = tokenResponse.safeParse(tokenBody);
	if (!exchanged.success)
		throw new Error(
			'NinjaOne token response is missing a valid access_token or expires_in',
		);
	const { access_token: token, expires_in: seconds } = exchanged.data;
	const lifetime = seconds * 1000;
	const renewAt = Date.now() + lifetime - Math.min(30_000, lifetime / 10);
	return { token, origin, renewAt };
}

export function createNinjaOneConnectionResolver() {
	const resolved = new WeakMap<Promise<Connection>, Connection>();
	const cache = new Map<
		string,
		{
			origin: string;
			clientId: string;
			clientSecret: string;
			pending: Promise<Connection>;
		}
	>();
	return {
		async resolve(tenant: string, options: NinjaOneCredentials, keys?: Keys) {
			const [region, storedId, storedSecret] = await Promise.all([
				stored(keys?.get_region),
				stored(keys?.get_client_id),
				stored(keys?.get_client_secret),
			]);
			const useFactoryCredentials =
				tenant === 'default' && !storedId && !storedSecret;
			const [clientId, clientSecret] = useFactoryCredentials
				? [options.clientId, options.clientSecret]
				: [storedId, storedSecret];
			const parsedRegion = regionSchema.safeParse(
				region ?? options.region ?? (useFactoryCredentials ? 'us' : undefined),
			);
			if (!parsedRegion.success)
				throw new AuthMissingError(
					'ninjaone',
					'region',
					'Use the NinjaOne region us, us2, ca, eu, oc, jp, or fed.',
				);
			const origin = origins[parsedRegion.data];
			if (!clientId?.trim() || !clientSecret?.trim())
				throw new AuthMissingError(
					'ninjaone',
					'client_secret',
					'Set the service principal client ID and secret together.',
				);

			let entry = cache.get(tenant);
			while (
				entry &&
				entry.origin === origin &&
				entry.clientId === clientId &&
				entry.clientSecret === clientSecret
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
			const pending = connect(origin, clientId, clientSecret);
			cache.delete(tenant);
			cache.set(tenant, { origin, clientId, clientSecret, pending });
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
