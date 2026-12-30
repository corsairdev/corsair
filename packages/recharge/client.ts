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
		throw new Error('Could not read stored Recharge credentials');
	}
}
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, string | boolean | number | undefined>;
	body?: unknown;
	empty?: number;
	allowNoContent?: boolean;
	allowOk?: boolean;
};

export async function send(key: string, request: Request): Promise<unknown> {
	if (!key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('recharge', 'api_key');
	const url = new URL('https://api.rechargeapps.com' + request.path);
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
				'X-Recharge-Access-Token': key,
				'X-Recharge-Version': 'v2',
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
						401: 'Check the API key',
						403: 'Access denied',
						404: 'Resource missing',
						402: 'Insufficient credits',
						422: 'Invalid parameters',
						429: 'Rate limit or quota reached',
					} as Record<number, string>
				)[status] ?? 'Request failed';
			// Never include paths, response text or status text that can echo caller data.
			throw new ApiError(
				{ url: 'https://api.rechargeapps.com', method },
				{
					url: 'https://api.rechargeapps.com',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'Recharge ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		if (
			response.status === 204 &&
			(request.empty === 204 || request.allowNoContent)
		)
			return { status: 204 };
		const receipt = request.empty === response.status;
		const reader = response.body?.getReader();
		if (!reader && receipt) return { status: response.status };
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
		const text = bytes.toString('utf8');
		if (receipt) {
			if (
				!size ||
				text.trim() === '{}' ||
				(request.allowOk && text.trim() === 'ok')
			)
				return { status: response.status };
			throw new Error();
		}
		return JSON.parse(text);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Recharge request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
