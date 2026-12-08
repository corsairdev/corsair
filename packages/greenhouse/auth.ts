import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

const TOKEN_URL = 'https://auth.greenhouse.io/token';
const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credential = { clientId: string; clientSecret: string; userId?: string };
type Token = { accessToken: string; expiresAt: number };

async function mint(credential: Credential): Promise<Token> {
	const { clientId, clientSecret, userId } = credential;
	const form = new URLSearchParams({ grant_type: 'client_credentials' });
	if (userId !== undefined) {
		if (!/^\d+$/.test(userId))
			throw new Error('Greenhouse userId must be numeric');
		form.set('sub', userId);
	}
	const response = await fetch(TOKEN_URL, {
		method: 'POST',
		headers: {
			authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: form,
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Greenhouse token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		if (response.status === 400 || response.status === 401) {
			throw new AuthMissingError('greenhouse', 'api_key');
		}
		throw new Error(
			`Greenhouse token exchange failed with HTTP ${response.status}`,
		);
	}
	const parsed = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!parsed.success) throw new Error('Invalid Greenhouse token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

export function createHarvestTokenResolver() {
	const cache = new Map<
		string,
		{ credential: Credential; next: Promise<Token> }
	>();
	return async function resolve(
		tenant: string,
		credential: Credential,
	): Promise<string> {
		const cached = cache.get(tenant);
		if (
			cached &&
			cached.credential.clientId === credential.clientId &&
			cached.credential.clientSecret === credential.clientSecret &&
			cached.credential.userId === credential.userId
		) {
			const token = await cached.next;
			if (token.expiresAt > Date.now() + 30_000) return token.accessToken;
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
	};
}
