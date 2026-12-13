import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(_body: unknown, status: number) {
	if (
		_body &&
		typeof _body === 'object' &&
		'error' in _body &&
		_body.error &&
		typeof _body.error === 'object' &&
		'error_code' in _body.error
	) {
		switch (_body.error.error_code) {
			case 900:
				return 'Invalid API token';
			case 600:
				return 'Invalid audio URL';
			case 500:
				return 'Invalid audio file';
			case 400:
				return 'Audio file too large';
			case 300:
				return 'Fingerprinting failed';
		}
	}
	return (
		(
			{
				400: 'Invalid request',
				401: 'Invalid credentials',
				403: 'Access denied',
				404: 'Resource not found',
				429: 'Rate limit or quota exceeded',
			} as Record<number, string>
		)[status] ?? 'Unexpected HTTP response'
	);
}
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
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export async function send(
	key: string,
	method: 'POST',
	path: string,
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('audd', 'api_key');
	const url = new URL('https://api.audd.io' + path);
	const headers = new Headers({ Accept: 'application/json' });
	const form = new FormData();
	for (const [field, value] of Object.entries(args))
		if (value !== undefined) form.set(field, String(value));
	let response: Response;
	try {
		form.set('api_token', key);
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
			body: form,
		});
	} catch {
		throw new Error('AudD connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('AudD API response: ' + diagnosis(body, response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(body, response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`AudD ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
