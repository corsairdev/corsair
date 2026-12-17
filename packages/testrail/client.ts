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
		throw new Error('Could not read stored TestRail credentials');
	}
}
// Routes have different query and body types, validated by their own input schemas.
export type Request = {
	path: string;
	method?: 'POST' | 'DELETE' | 'PATCH' | 'PUT';
	query?: Record<string, unknown>;
	body?: unknown;
	receipt?: number;
	text?: boolean;
	plain?: boolean;
};

// The caller selects the schema that validates the decoded, untrusted response.
export async function send(pair: string, request: Request): Promise<unknown> {
	const [second, key, email] = pair.split('\n');
	if (!email || !second || !key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('testrail', 'api_key');
	if (!/^https:\/\/[a-z0-9.\-]+(?::\d+)?(?:\/[a-zA-Z0-9_-]+)*$/.test(second))
		throw new AuthMissingError('testrail', 'api_key');
	const url = new URL(second + request.path);
	const params = new URLSearchParams();
	for (const [name, value] of Object.entries(request.query ?? {}))
		if (value !== undefined)
			params.append(
				name,
				Array.isArray(value)
					? value.join(',')
					: typeof value === 'boolean'
						? String(Number(value))
						: String(value),
			);
	const method = request.method ?? 'GET';
	const caution =
		method === 'GET' ? '' : ' Check the account before resubmitting.';
	try {
		const response = await fetch(
			url.href + (params.size ? '&' + params.toString() : ''),
			{
				method,
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(method === 'GET' ? 30000 : 300000),
				headers: {
					Authorization:
						'Basic ' + Buffer.from(email + ':' + key).toString('base64'),
					...(request.body !== undefined
						? {
								'Content-Type': request.plain
									? 'text/plain'
									: 'application/json',
							}
						: {}),
				},
				body:
					request.body === undefined
						? undefined
						: request.plain
							? String(request.body)
							: JSON.stringify(request.body),
			},
		);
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
				{ url: '/', method },
				{
					url: '/',
					status,
					statusText: reason,
					body: { error: reason },
					ok: false,
				},
				'TestRail ' + status + ' ' + reason + caution,
				{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
			);
		}
		const reader = response.body?.getReader();
		if (request.receipt === response.status)
			return { httpStatus: response.status };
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
		if (request.text) {
			const text = bytes.toString('utf8');
			if (!text.trim() || /^[\s]*[<{[]/.test(text)) throw new Error();
			return { text };
		}
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'TestRail request failed or response was unreadable (25 MiB limit).' +
				caution,
		);
	}
}
