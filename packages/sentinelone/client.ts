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
		throw new Error('Could not read stored SentinelOne credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, string | boolean | number | undefined>;
	body?: unknown;
};

export async function send(
	credentials: string,
	request: Request,
): Promise<unknown> {
	const [key, baseUrl] = credentials.split('\n');
	if (
		!key ||
		!/^[!-~]+$/.test(key) ||
		!baseUrl ||
		!/^[!-~]+$/.test(baseUrl) ||
		!/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.sentinelone\.net$/.test(
			baseUrl,
		)
	)
		throw new AuthMissingError('sentinelone', 'api_key');

	const url = new URL(baseUrl + request.path);
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined) url.searchParams.set(name, String(value));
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
				Authorization: 'ApiToken ' + key,
				...(request.body !== undefined
					? { 'Content-Type': 'application/json' }
					: {}),
			},
			body:
				request.body === undefined ? undefined : JSON.stringify(request.body),
		});
		if (!response.ok) {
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
				{ url: 'https://us1.sentinelone.net', method },
				{
					url: 'https://us1.sentinelone.net',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'SentinelOne ' + status + ' ' + reason + caution,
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
		// Recover the original digits before a rounded ID can be used in a filter.
		return JSON.parse(
			bytes.toString('utf8'),
			(_key, value: unknown, context?: { source?: string }) => {
				if (
					typeof value === 'number' &&
					Number.isInteger(value) &&
					!Number.isSafeInteger(value)
				) {
					if (!context?.source)
						throw new Error('Cannot decode an unsafe integer');
					return context.source;
				}
				return value;
			},
		);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'SentinelOne request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
