// One cache per plugin instance. The digest prevents the map from retaining client secrets.
import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

const url = 'https://api.podbean.com/v1/oauth/token';
const token = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.coerce.number().positive(),
});
async function exchange(app: string, secret: string, podcast?: string) {
	const body = new URLSearchParams({ grant_type: 'client_credentials' });
	if (podcast) body.set('podcast_id', podcast);
	try {
		const response = await fetch(url, {
			method: 'POST',
			redirect: 'manual',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
				'User-Agent': 'Corsair/1.0',
				Accept: 'application/json',
				Authorization:
					'Basic ' + Buffer.from(app + ':' + secret).toString('base64'),
			},
			body,
			signal: AbortSignal.timeout(15000),
		});
		if (!response.ok) {
			await response.body?.cancel().catch(() => {});
			const status = response.status;
			if ([400, 401, 403].includes(status))
				throw new AuthMissingError('podbean', 'api_key');
			const delay = Number(response.headers.get('retry-after'));
			throw new ApiError(
				{ method: 'POST', url: 'oauth/token' },
				{
					status,
					statusText: 'Request failed',
					ok: false,
					url: 'oauth/token',
					body: null,
				},
				'Podbean token endpoint failed (' + status + ')',
				{
					retryAfter:
						Number.isFinite(delay) && delay > 0 ? delay * 1000 : undefined,
				},
			);
		}
		return token.parse(await response.json());
	} catch (e) {
		if (e instanceof ApiError || e instanceof AuthMissingError) throw e;
		throw new Error('Podbean token exchange failed');
	}
}
export function credentials() {
	type Grant = { token: string; until: number };
	const cache = new Map<string, Grant>();
	const pending = new Map<string, Promise<Grant>>();
	return async function access(
		app: string,
		secret: string,
		podcast?: string,
		refused?: string,
		invalidateOnly = false,
	) {
		const id = createHash('sha256')
			.update(JSON.stringify([app, secret, podcast]))
			.digest('hex');
		const stored = cache.get(id);
		if (invalidateOnly) {
			if (stored?.token === refused) cache.delete(id);
			return '';
		}
		if (stored && stored.token !== refused && stored.until > Date.now())
			return stored.token;
		if (stored) cache.delete(id);
		let work = pending.get(id);
		if (!work) {
			work = exchange(app, secret, podcast)
				.then((result) => {
					const grant = {
						token: result.access_token,
						until: Date.now() + result.expires_in * 1000 - 30000,
					};
					if (cache.size >= 128) cache.delete(cache.keys().next().value!);
					cache.set(id, grant);
					return grant;
				})
				.finally(() => pending.delete(id));
			pending.set(id, work);
		}
		return (await work).token;
	};
}
