import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored CrowdStrike credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, string | boolean | number | string[] | undefined>;
	body?: unknown;
};

import { createHash } from 'node:crypto';
import { z } from 'zod';

const regions = new Map([
	['us-1', 'https://api.crowdstrike.com'],
	['us-2', 'https://api.us-2.crowdstrike.com'],
	['eu-1', 'https://api.eu-1.crowdstrike.com'],
	['us-gov-1', 'https://api.laggar.gcw.crowdstrike.com'],
]);
const cache = new Map<string, { token: string; expires: number }>();
function cacheId(...parts: string[]) {
	return createHash('sha256').update(JSON.stringify(parts)).digest('hex');
}
const pending = new Map<string, Promise<string>>();
async function getToken(base: string, clientId: string, secret: string) {
	const id = cacheId(base, clientId, secret);
	const saved = cache.get(id);
	const now = Date.now();
	if (saved && saved.expires > now) return saved.token;
	const existing = pending.get(id);
	if (existing) return existing;
	const exchange = requestToken(id, base, clientId, secret, now).finally(() =>
		pending.delete(id),
	);
	pending.set(id, exchange);
	return exchange;
}
async function requestToken(
	id: string,
	base: string,
	clientId: string,
	secret: string,
	now: number,
) {
	const url = base + '/oauth2/token';
	try {
		const response = await fetch(url, {
			method: 'POST',
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(20000),
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: secret,
			}).toString(),
		});
		if (!response.ok) {
			void response.body?.cancel().catch(() => {});
			const wait = response.headers.get('retry-after');
			const ms =
				wait === null
					? NaN
					: /^\d+$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait) - Date.now();
			throw new ApiError(
				{ url, method: 'POST' },
				{
					url,
					status: response.status,
					ok: false,
					statusText: 'Token exchange failed',
					body: {},
				},
				'Falcon token exchange failed',
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const data = z
			.object({
				access_token: z.string().regex(/^[!-~]+$/),
				expires_in: z.number().positive(),
			})
			.parse(await response.json());
		if (cache.size >= 128) cache.clear();
		cache.set(id, {
			token: data.access_token,
			expires: now + (data.expires_in - 60) * 1000,
		});
		return data.access_token;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('Falcon token exchange failed');
	}
}

export async function send(
	credentials: string,
	request: Request,
): Promise<unknown> {
	const [key, clientId, region] = credentials.split('\n');
	if (
		!key ||
		!/^[!-~]+$/.test(key) ||
		!clientId ||
		!/^[!-~]+$/.test(clientId) ||
		!region ||
		!/^[!-~]+$/.test(region)
	)
		throw new AuthMissingError('crowdstrike', 'api_key');
	const base = regions.get(region);
	if (!base) throw new AuthMissingError('crowdstrike', 'region');
	const url = new URL(base + request.path);
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	const token = await getToken(base, clientId, key);
	const method = request.method ?? 'GET';
	const caution =
		method === 'GET' ? '' : ' Check the account before resubmitting.';
	try {
		const response = await fetch(url.href, {
			method,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(method === 'GET' ? 30000 : 300000),
			headers: {
				Authorization: 'Bearer ' + token,
				...(request.body !== undefined
					? { 'Content-Type': 'application/json' }
					: {}),
			},
			body:
				request.body === undefined ? undefined : JSON.stringify(request.body),
		});
		if (!response.ok) {
			if (response.status === 401 || response.status === 403)
				cache.delete(cacheId(base, clientId, key));
			void response.body?.cancel().catch(() => {});
			const wait = response.headers.get('retry-after');
			const ms =
				wait === null
					? NaN
					: /^\d+(\.\d+)?$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait) - Date.now();
			const status = response.status;
			const reason =
				(
					{
						400: 'Invalid request',
						401: 'Check the credentials',
						403: 'Access denied',
						404: 'Resource missing',
						402: 'Insufficient credits',
						422: 'Invalid parameters',
						429: 'Rate limit or quota reached',
					} as Record<number, string>
				)[status] ?? 'Request failed';
			// Never include paths, response text or status text that can echo caller data.
			throw new ApiError(
				{ url: 'https://api.crowdstrike.com', method },
				{
					url: 'https://api.crowdstrike.com',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'CrowdStrike ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const reader = response.body?.getReader();
		if (!reader) throw new Error();
		const chunks: Uint8Array[] = [];
		let size = 0;
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 25 * 1024 * 1024) {
				void reader.cancel().catch(() => {});
				throw new Error();
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		if (!size) throw new Error();
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'CrowdStrike request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
