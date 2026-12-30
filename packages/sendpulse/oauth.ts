import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

const cache = new Map<string, { token: string; until: number }>();
const digest = (key: string) => createHash('sha256').update(key).digest('hex');
export function invalidate(key: string) {
	cache.delete(digest(key));
}
export async function access(key: string) {
	const hash = digest(key);
	const saved = cache.get(hash);
	if (saved && saved.until > Date.now()) return saved.token;
	const decoded = Buffer.from(key, 'base64').toString();
	const sep = decoded.indexOf(':');
	const path = '/oauth/access_token';
	const response = await fetch('https://api.sendpulse.com' + path, {
		method: 'POST',
		redirect: 'manual',
		headers: { 'Content-Type': 'application/json' },
		signal: AbortSignal.timeout(30000),
		body: JSON.stringify({
			grant_type: 'client_credentials',
			client_id: decoded.slice(0, sep),
			client_secret: decoded.slice(sep + 1),
		}),
	}).catch(() => {
		throw new Error('SendPulse authentication connection failed');
	});
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const wait = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		throw new ApiError(
			{ method: 'POST', url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: 'Authentication failed',
				body: {},
			},
			'SendPulse authentication failed',
			{ retryAfter: Number.isFinite(wait) ? Math.max(wait, 0) : undefined },
		);
	}
	const parsed = z
		.object({
			access_token: z.string().min(1),
			expires_in: z.number().positive(),
		})
		.safeParse(await response.json().catch(() => undefined));
	if (!parsed.success) throw new Error('Invalid SendPulse token response');
	const { access_token: token, expires_in } = parsed.data;
	if (cache.size >= 100) cache.clear();
	cache.set(hash, { token, until: Date.now() + expires_in * 1000 - 60000 });
	return token;
}
