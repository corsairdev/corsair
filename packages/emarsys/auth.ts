import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const EMARSYS_TOKEN_URL = 'https://auth.emarsys.net/oauth2/token';

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

function tokenUrl(value: string): URL {
	const url = URL.parse(value);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.port ||
		url.pathname !== '/oauth2/token' ||
		(url.hostname !== 'auth.emarsys.net' &&
			!/^[a-z0-9-]+\.accounts(?:\.ondemand\.com|\.cloud\.sap)$/.test(
				url.hostname,
			))
	) {
		throw new Error('Invalid SAP Emarsys token endpoint');
	}
	return url;
}

type Credentials = {
	clientId: string;
	clientSecret: string;
	tokenEndpoint: string;
};

async function exchange(credentials: Credentials, url: URL) {
	const { clientId, clientSecret } = credentials;
	const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
	const form = new URLSearchParams({ grant_type: 'client_credentials' });
	if (url.hostname !== 'auth.emarsys.net') form.set('token_format', 'jwt');
	let response: Response;
	try {
		response = await fetch(url.href, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
			headers: {
				Authorization: `Basic ${basic}`,
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: form,
		});
	} catch {
		throw new Error('SAP Emarsys token request failed');
	}
	const error = (status: number) =>
		new ApiError(
			{ method: 'POST', url: '/oauth2/token' },
			{ url: url.href, ok: false, status, statusText: '', body: undefined },
			'SAP Emarsys token request failed',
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

export function createTokenProvider() {
	const cache = new Map<string, Awaited<ReturnType<typeof exchange>>>();
	const pending = new Map<string, ReturnType<typeof exchange>>();
	// This ephemeral key prevents a cache address from exposing an unkeyed credential digest.
	const cacheKeySecret = randomBytes(32);
	return async (tenant: string, credentials: Credentials) => {
		const url = tokenUrl(credentials.tokenEndpoint);
		const key = createHmac('sha256', cacheKeySecret)
			.update(
				JSON.stringify([
					tenant,
					url.href,
					credentials.clientId,
					credentials.clientSecret,
				]),
			)
			.digest('hex');
		const cached = cache.get(key);
		if (cached && cached.expiresAt > Date.now() + 30_000) return cached.token;
		const current = pending.get(key);
		if (current) return (await current).token;
		const request = exchange(credentials, url);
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
