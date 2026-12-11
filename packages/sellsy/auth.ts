import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const SELLSY_TOKEN_URL = 'https://login.sellsy.com/oauth2/access-tokens';

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credentials = {
	clientId: string;
	clientSecret: string;
};

async function exchange(credentials: Credentials) {
	const { clientId, clientSecret } = credentials;
	let response: Response;
	try {
		response = await fetch(SELLSY_TOKEN_URL, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				grant_type: 'client_credentials',
				client_id: clientId,
				client_secret: clientSecret,
			}),
		});
	} catch {
		throw new Error('Sellsy token request failed');
	}
	const error = (status: number) =>
		new ApiError(
			{ method: 'POST', url: '/oauth2/access-tokens' },
			{
				url: SELLSY_TOKEN_URL,
				ok: false,
				status,
				statusText: '',
				body: undefined,
			},
			'Sellsy token request failed',
		);
	if (!response.ok) throw error(response.status);
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw error(502);
	return {
		token: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

const rejectByOptions = new WeakMap<object, (token: string) => void>();

/** Invalidate only the credential that received a 401. */
export function rejectSellsyToken(
	options: object | undefined,
	token: string,
): void {
	if (options) rejectByOptions.get(options)?.(token);
}

export function createTokenProvider(options: object) {
	const cache = new Map<string, Awaited<ReturnType<typeof exchange>>>();
	const pending = new Map<string, ReturnType<typeof exchange>>();
	// This ephemeral key prevents a cache address from exposing an unkeyed credential digest.
	const cacheKeySecret = randomBytes(32);
	rejectByOptions.set(options, (token) => {
		for (const [key, entry] of cache)
			if (entry.token === token) cache.delete(key);
	});
	return async (tenant: string, credentials: Credentials) => {
		const key = createHmac('sha256', cacheKeySecret)
			.update(
				JSON.stringify([
					tenant,
					credentials.clientId,
					credentials.clientSecret,
				]),
			)
			.digest('hex');
		const cached = cache.get(key);
		if (cached && cached.expiresAt > Date.now() + 30_000) return cached.token;
		const current = pending.get(key);
		if (current) return (await current).token;
		const request = exchange(credentials);
		pending.set(key, request);
		try {
			const result = await request;
			cache.delete(key);
			const oldest = cache.keys().next().value;
			if (cache.size >= 256 && oldest !== undefined) cache.delete(oldest);
			cache.set(key, result);
			return result.token;
		} finally {
			pending.delete(key);
		}
	};
}
