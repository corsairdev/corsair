import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		402: 'Insufficient credits',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
export function imageType(bytes: Buffer) {
	if (
		bytes.length >= 33 &&
		bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' &&
		bytes.subarray(-8).toString('hex') === '49454e44ae426082'
	)
		return 'image/png';
	if (
		bytes.length >= 12 &&
		bytes.subarray(0, 3).toString('hex') === 'ffd8ff' &&
		bytes.subarray(-2).toString('hex') === 'ffd9'
	)
		return 'image/jpeg';
	return undefined;
}
// The response can contain success data or an error envelope. The operation
// schema determines the result type after decoding.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 64 * 1024 * 1024 : 16384;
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
	const bytes = Buffer.concat(chunks);
	const mediaType = imageType(bytes);
	if (response.ok && mediaType)
		return { mediaType, base64: bytes.toString('base64') };
	// A non-image response is untrusted JSON. Check for an error before accessing fields.
	const error: unknown = JSON.parse(bytes.toString('utf8'));
	return error && typeof error === 'object' && 'error' in error
		? { error: true }
		: undefined;
}
export async function send(
	key: string,
	method: 'POST',
	path: string,
	// Each operation validates different fields before calling this shared transport.
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('slazzer', 'api_key');
	const url = new URL('https://api.slazzer.com' + path);
	const headers = new Headers({
		Accept: 'image/png, image/jpeg, application/json',
	});
	const form = new FormData();
	for (const [field, value] of Object.entries(args)) {
		if (value === undefined) continue;
		if (field === 'base64') {
			const bytes = Buffer.from(String(value), 'base64');
			const type = imageType(bytes);
			if (!type) throw new Error('Invalid Slazzer image');
			form.set(
				'source_image_file',
				new Blob([new Uint8Array(bytes)], { type }),
				type === 'image/png' ? 'image.png' : 'image.jpg',
			);
		} else form.set(field, String(value));
	}
	let response: Response;
	try {
		headers.set('API-KEY', '' + key);
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(180000),
			body: form,
		});
	} catch {
		throw new Error('Slazzer connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('Slazzer API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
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
			`Slazzer ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
