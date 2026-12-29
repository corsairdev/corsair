import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { providerError, readBody } from './client';

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credential = {
	clientId: string;
	clientSecret: string;
	host: string;
	knowledgebase: string;
};
type Token = { accessToken: string; expiresAt: number };

async function mint(credential: Credential): Promise<Token> {
	const { clientId, clientSecret, host } = credential;
	const path = '/ewws/otoken';
	const response = await fetch(`https://${host}${path}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Agiloft token endpoint');
	});
	const raw = await readBody(response).catch(() => undefined);
	if (!response.ok) {
		throw providerError('POST', path, response, raw, [
			{ text: clientId, exact: false },
			{ text: clientSecret, exact: false },
		]);
	}
	const parsed = tokenResponse.safeParse(raw);
	if (!parsed.success) throw new AuthMissingError('agiloft', 'api_key');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

export function createTokenResolver() {
	const cache = new Map<string, { credential: string; next: Promise<Token> }>();
	return async function resolve(
		tenant: string,
		credential: Credential,
		rejected?: string,
	) {
		const fingerprint = JSON.stringify(credential);
		for (;;) {
			const cached = cache.get(tenant);
			if (!cached || cached.credential !== fingerprint) break;
			const token = await cached.next;
			if (cache.get(tenant) !== cached) continue;
			if (
				token.accessToken !== rejected &&
				token.expiresAt > Date.now() + 30_000
			) {
				return token.accessToken;
			}
			break;
		}
		const next = mint(credential);
		cache.delete(tenant);
		cache.set(tenant, { credential: fingerprint, next });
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
	};
}
