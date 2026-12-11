import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const products = {
	airtime: 'topups',
	giftCards: 'giftcards',
	utilities: 'utilities',
} as const;
export type ReloadlyProduct = keyof typeof products;
export type ReloadlyCredentials = {
	clientId: string;
	clientSecret: string;
	sandbox: boolean;
};

const responseSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
type Token = { value: string; expiresAt: number };
type Entry = { token?: Token; inFlight?: Promise<Token> };
const cache = new Map<string, Entry>();
const maxCacheEntries = 256;

export function audienceFor(
	product: ReloadlyProduct,
	sandbox: boolean,
): string {
	return `https://${products[product]}${sandbox ? '-sandbox' : ''}.reloadly.com`;
}

export function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	const seconds = Number(value);
	const delay = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

async function mint(
	credentials: ReloadlyCredentials,
	audience: string,
): Promise<Token> {
	const response = await fetch('https://auth.reloadly.com/oauth/token', {
		method: 'POST',
		redirect: 'error',
		signal: AbortSignal.timeout(25_000),
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({
			client_id: credentials.clientId,
			client_secret: credentials.clientSecret,
			grant_type: 'client_credentials',
			audience,
		}),
	}).catch(() => {
		throw new Error('Could not reach Reloadly’s OAuth token service');
	});
	if (!response.ok) {
		const url = 'https://auth.reloadly.com/oauth/token';
		throw new ApiError(
			{ method: 'POST', url },
			{
				url,
				status: response.status,
				statusText: 'OAuth token request failed',
				body: undefined,
				ok: false,
			},
			'Reloadly OAuth token request failed',
			{ retryAfter: retryAfterMs(response.headers.get('Retry-After')) },
		);
	}
	const body: unknown = await response.json().catch(() => undefined);
	const parsed = responseSchema.safeParse(body);
	if (!parsed.success)
		throw new Error('Reloadly returned an invalid OAuth token response');
	const ttl = parsed.data.expires_in * 1000;
	return {
		value: parsed.data.access_token,
		expiresAt: Date.now() + ttl - Math.min(ttl * 0.1, 30_000),
	};
}

function cacheKey(credentials: ReloadlyCredentials, audience: string): string {
	return createHash('sha256')
		.update(
			JSON.stringify([
				credentials.clientId,
				credentials.clientSecret,
				audience,
			]),
		)
		.digest('hex');
}

export function invalidateAccessToken(
	credentials: ReloadlyCredentials,
	audience: string,
	rejected: string,
): void {
	const key = cacheKey(credentials, audience);
	const entry = cache.get(key);
	if (entry?.token?.value !== rejected) return;
	if (entry.inFlight) entry.token = undefined;
	else cache.delete(key);
}

export async function accessToken(
	credentials: ReloadlyCredentials,
	audience: string,
) {
	const key = cacheKey(credentials, audience);
	let entry = cache.get(key);
	if (entry?.token && entry.token.expiresAt > Date.now())
		return entry.token.value;
	if (entry?.inFlight) return (await entry.inFlight).value;
	if (!entry) {
		if (cache.size >= maxCacheEntries) {
			for (const [previousKey, previous] of cache) {
				if (!previous.inFlight) {
					cache.delete(previousKey);
					break;
				}
			}
		}
		// If every slot is already refreshing, this caller can acquire its token
		// without leaving another persistent cache entry behind.
		if (cache.size >= maxCacheEntries)
			return (await mint(credentials, audience)).value;
		entry = {};
		cache.set(key, entry);
	}
	const current = entry;
	const pending = mint(credentials, audience);
	current.inFlight = pending;
	try {
		current.token = await pending;
		return current.token.value;
	} catch (error) {
		if (cache.get(key) === current) cache.delete(key);
		throw error;
	} finally {
		current.inFlight = undefined;
	}
}
