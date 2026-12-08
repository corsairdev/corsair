import { createHmac, randomBytes } from 'node:crypto';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export type Credentials = { authKey: string; authSecret: string };
const responseSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
const tokens = new Map<string, { value: string; expires: number }>();
const pending = new Map<string, Promise<string>>();
const base = 'https://api2.transloadit.com';
const cacheKey = randomBytes(32);

function cacheId(credentials: Credentials) {
	return createHmac('sha256', cacheKey)
		.update(JSON.stringify([credentials.authKey, credentials.authSecret]))
		.digest('hex');
}
export function invalidateTransloaditToken(
	credentials: Credentials,
	bearer: string,
) {
	const id = cacheId(credentials);
	if (tokens.get(id)?.value === bearer) tokens.delete(id);
}
export async function getTransloaditToken(
	credentials: Credentials,
): Promise<string> {
	const id = cacheId(credentials);
	const stored = tokens.get(id);
	if (stored && stored.expires > Date.now()) return stored.value;
	const active = pending.get(id);
	if (active) return active;
	const issue = async () => {
		const basic = Buffer.from(
			`${credentials.authKey}:${credentials.authSecret}`,
		).toString('base64');
		const body = new URLSearchParams({
			grant_type: 'client_credentials',
			aud: 'api2',
		}).toString();
		try {
			const result = responseSchema.safeParse(
				await request(
					{
						BASE: base,
						VERSION: '1',
						WITH_CREDENTIALS: false,
						CREDENTIALS: 'omit',
						TIMEOUT: 30_000,
					},
					{
						method: 'POST',
						url: '/token',
						headers: { Authorization: `Basic ${basic}` },
						body,
						mediaType: 'application/x-www-form-urlencoded',
					},
				),
			);
			if (!result.success)
				throw new Error('Invalid Transloadit bearer token response');
			const { access_token, expires_in } = result.data;
			tokens.delete(id);
			if (tokens.size >= 128) {
				const first = tokens.keys().next().value;
				if (first) tokens.delete(first);
			}
			const lifetime = expires_in * 1000;
			tokens.set(id, {
				value: access_token,
				expires: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
			});
			return access_token;
		} catch (error) {
			if (error instanceof ApiError) {
				throw new ApiError(
					{ method: 'POST', url: '/token' },
					{
						url: `${base}/token`,
						ok: false,
						status: error.status,
						statusText: error.statusText,
						body: {},
					},
					`Transloadit token exchange failed (${error.status})`,
					{ retryAfter: error.retryAfter },
				);
			}
			throw error;
		}
	};
	const job = issue();
	pending.set(id, job);
	try {
		return await job;
	} finally {
		pending.delete(id);
	}
}
