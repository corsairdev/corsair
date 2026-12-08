import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export type AddressfinderAuth = { authorization: string; key?: string };

const TOKEN_URL = 'https://api.addressfinder.io/oauth/token';
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().int().min(1).max(3600),
});

async function fetchToken(clientId: string, clientSecret: string) {
	const response = await fetch(TOKEN_URL, {
		method: 'POST',
		redirect: 'manual',
		credentials: 'omit',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		signal: AbortSignal.timeout(20_000),
	});
	const token = response.ok
		? tokenSchema.safeParse(await response.json().catch(() => undefined)).data
		: undefined;
	if (!token) {
		const status = response.ok ? 502 : response.status;
		throw new ApiError(
			{ method: 'POST', url: '/oauth/token' },
			{ url: TOKEN_URL, ok: false, status, statusText: '', body: undefined },
			'Addressfinder rejected the client-credentials grant',
		);
	}
	return {
		authorization: `Bearer ${token.access_token}`,
		until: Date.now() + token.expires_in * 1000,
	};
}

export function createTokenResolver() {
	const cache = new Map<string, ReturnType<typeof fetchToken>>();

	return async (
		clientId: string,
		clientSecret: string,
		refresh = false,
	): Promise<string> => {
		const key = createHash('sha256')
			.update(JSON.stringify([clientId, clientSecret]))
			.digest('hex');
		const saved = cache.get(key);
		if (saved && !refresh) {
			const token = await saved;
			if (token.until > Date.now() + 30_000)
				return JSON.stringify({ authorization: token.authorization });
		}
		const newest = cache.get(key);
		const pending =
			newest && newest !== saved ? newest : fetchToken(clientId, clientSecret);
		if (!cache.has(key) && cache.size >= 128) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		cache.set(key, pending);
		try {
			const token = await pending;
			return JSON.stringify({ authorization: token.authorization });
		} catch (error) {
			if (cache.get(key) === pending) cache.delete(key);
			throw error;
		}
	};
}
