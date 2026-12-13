import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// The response can contain success data or an error envelope. The operation
// schema determines the result type after decoding.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 25 * 1024 * 1024 : 16384;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	const text = Buffer.concat(chunks).toString('utf8');
	if (!response.ok) return text;
	try {
		return JSON.parse(text);
	} catch {
		return;
	}
}
export async function send(
	key: string,
	method: 'GET' | 'POST',
	path: string,
	// Each operation validates different fields before calling this shared transport.
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('apitemplate', 'api_key');
	const url = new URL('https://rest.apitemplate.io' + path);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (value !== undefined) url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('X-API-KEY', '' + key);
	let payload: object = args;
	if (method === 'POST' && path !== '/v2/merge-pdfs') {
		const { template_id, expiration, ...content } = args;
		url.searchParams.set('expiration', String(expiration));
		if (template_id !== undefined)
			url.searchParams.set('template_id', String(template_id));
		if (path === '/v2/create-pdf') {
			if (
				!args.data ||
				typeof args.data !== 'object' ||
				Array.isArray(args.data)
			)
				throw new Error('Expected template data');
			payload = args.data;
		} else payload = content;
	}
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(method === 'POST' ? 150000 : 30000),
				body: method === 'POST' ? JSON.stringify(payload) : undefined,
			});
		} catch {
			throw new Error('APITemplate connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			if (response.ok)
				throw new Error('APITemplate connection failed or timed out');
			// A failed diagnostic read must not hide the HTTP status or Retry-After.
			return undefined;
		});
		const failed =
			body !== null &&
			typeof body === 'object' &&
			(('error' in body && Boolean(body.error)) ||
				('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error(
				'APITemplate API response: ' + diagnosis(response.status),
			);
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			// Retry one short read throttle. Never replay a submission or a quota error.
			if (
				method === 'GET' &&
				attempt === 0 &&
				response.status === 429 &&
				typeof body === 'string' &&
				!/quota|daily|monthly|exhausted|credits|per day|per month/i.test(
					body,
				) &&
				(retry === null || (Number.isFinite(delay) && delay <= 5000))
			) {
				await new Promise((resolve) =>
					setTimeout(resolve, retry === null ? 1000 : Math.max(0, delay)),
				);
				continue;
			}
			const reason = diagnosis(response.status);
			throw new ApiError(
				{ method, url: path },
				{
					url: path,
					ok: false,
					status: response.status,
					statusText: reason,
					body: { error: reason },
				},
				`APITemplate ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}
