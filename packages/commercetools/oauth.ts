import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { credentials } from './credentials';

const tokens = new Map<string, { expires: number; token: string }>();
const hash = (key: string) => createHash('sha256').update(key).digest('hex');
export function invalidate(key: string) {
	tokens.delete(hash(key));
}
export async function resolveAccess(key: string) {
	const id = hash(key);
	const cached = tokens.get(id);
	if (cached && cached.expires > Date.now()) return cached.token;
	tokens.delete(id);
	try {
		const [secret, clientId, region] = credentials.parse(JSON.parse(key));
		const url = 'https://auth.' + region + '.commercetools.com/oauth/token';
		const body = 'grant_type=client_credentials';
		const headers = {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization:
				'Basic ' + Buffer.from(clientId + ':' + secret).toString('base64'),
		};
		const response = await fetch(url, {
			method: 'POST',
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(20000),
			body,
			headers,
		});
		if (!response.ok) {
			void response.body?.cancel().catch(() => {});
			const wait = response.headers.get('retry-after');
			const millis =
				wait === null
					? NaN
					: /^\d+$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait) - Date.now();
			throw new ApiError(
				{ url: 'oauth', method: 'POST' },
				{
					url: 'oauth',
					status: response.status,
					statusText: 'Authentication failed',
					body: {},
					ok: false,
				},
				'Authentication failed',
				{
					retryAfter: Number.isFinite(millis) ? Math.max(0, millis) : undefined,
				},
			);
		}
		const data = z
			.object({
				access_token: z.string().regex(/^[!-~]+$/),
				expires_in: z.number().positive(),
			})
			.parse(await response.json());
		for (const [k, v] of tokens) if (v.expires <= Date.now()) tokens.delete(k);
		if (tokens.size >= 100) tokens.delete(tokens.keys().next().value ?? '');
		tokens.set(id, {
			expires: Date.now() + Math.min(3600, data.expires_in - 30) * 1000,
			token: data.access_token,
		});
		return data.access_token;
	} catch (err) {
		if (err instanceof ApiError) throw err;
		throw new Error('Unable to obtain access token');
	}
}
